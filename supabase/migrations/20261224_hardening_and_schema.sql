-- ============================================================================
-- UnaCPNS Security Hardening & Complete PRD Schema Migration (2026-12-24)
-- Follows Supabase Postgres Best Practices (RLS, SECURITY DEFINER search_path,
-- proper indexing, anti-privilege-escalation triggers, missing PRD tables/RPCs)
-- ============================================================================

-- 1. Extensions (idempotent)
CREATE EXTENSION IF NOT EXISTS pg_trgm;

-- 2. Helper function: include 'reviewer' in staff check
CREATE OR REPLACE FUNCTION public.is_staff()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid()
      AND role IN ('admin', 'editor', 'reviewer')
  );
$$;

CREATE OR REPLACE FUNCTION public.is_admin_or_editor()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT public.is_staff();
$$;

-- 3. Prevent self-escalation on profiles (block regular users from mutating role/plan/pro_until)
CREATE OR REPLACE FUNCTION public.guard_profile_sensitive_columns()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF (NEW.role IS DISTINCT FROM OLD.role
      OR NEW.plan IS DISTINCT FROM OLD.plan
      OR NEW.pro_until IS DISTINCT FROM OLD.pro_until) THEN
    -- Allow service_role or existing admin only
    IF current_setting('request.jwt.claim.role', true) IS DISTINCT FROM 'service_role'
       AND NOT EXISTS (
         SELECT 1 FROM public.profiles
         WHERE id = auth.uid() AND role = 'admin'
       ) THEN
      RAISE EXCEPTION 'Forbidden: cannot modify protected profile fields (role, plan, pro_until)';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_guard_profile_sensitive_columns ON public.profiles;
CREATE TRIGGER trg_guard_profile_sensitive_columns
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.guard_profile_sensitive_columns();

-- Tighten profiles SELECT to authenticated users only
DROP POLICY IF EXISTS "Public profiles are viewable by everyone" ON public.profiles;
DROP POLICY IF EXISTS "Profiles viewable by authenticated users" ON public.profiles;
CREATE POLICY "Profiles viewable by authenticated users"
  ON public.profiles FOR SELECT
  TO authenticated
  USING (true);

-- 4. Enable RLS on ai_usage (previously omitted)
ALTER TABLE public.ai_usage ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users read own ai_usage" ON public.ai_usage;
CREATE POLICY "Users read own ai_usage"
  ON public.ai_usage FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id OR public.is_staff());

DROP POLICY IF EXISTS "Users insert own ai_usage" ON public.ai_usage;
CREATE POLICY "Users insert own ai_usage"
  ON public.ai_usage FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- 5. Lock down direct client writes on tryout_sessions & tryout_answers
-- Scoring/status/expires_at MUST only be mutated via SECURITY DEFINER RPCs
DROP POLICY IF EXISTS "Users can update own sessions" ON public.tryout_sessions;
DROP POLICY IF EXISTS "Users can insert own answers" ON public.tryout_answers;
DROP POLICY IF EXISTS "Users can update own answers" ON public.tryout_answers;

CREATE POLICY "Staff manage tryout_sessions"
  ON public.tryout_sessions FOR ALL
  TO authenticated
  USING (public.is_staff())
  WITH CHECK (public.is_staff());

-- 6. Harden import_questions_batch RPC with explicit staff authorization check
CREATE OR REPLACE FUNCTION public.import_questions_batch(
  p_package_id uuid,
  p_questions jsonb
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_item jsonb;
  v_q_id uuid;
  v_opt_id uuid;
  v_opt jsonb;
  v_count int := 0;
BEGIN
  IF NOT public.is_staff() THEN
    RAISE EXCEPTION 'Forbidden: only admin/editor/reviewer can import questions';
  END IF;

  FOR v_item IN SELECT * FROM jsonb_array_elements(p_questions)
  LOOP
    INSERT INTO public.questions (subtest, body_md, difficulty, status, created_by)
    VALUES (
      (v_item->>'subtest')::public.subtest_type,
      v_item->>'body_md',
      COALESCE((v_item->>'difficulty')::smallint, 3),
      COALESCE((v_item->>'status')::public.content_status, 'published'),
      auth.uid()
    )
    RETURNING id INTO v_q_id;

    FOR v_opt IN SELECT * FROM jsonb_array_elements(v_item->'options')
    LOOP
      INSERT INTO public.question_options (question_id, label, body_md)
      VALUES (v_q_id, (v_opt->>'label')::char(1), v_opt->>'body_md')
      RETURNING id INTO v_opt_id;

      INSERT INTO public.question_keys (option_id, question_id, score_weight)
      VALUES (v_opt_id, v_q_id, COALESCE((v_opt->>'weight')::smallint, 0));
    END LOOP;

    IF v_item->>'explanation_md' IS NOT NULL THEN
      INSERT INTO public.question_explanations (question_id, explanation_md, shortcut_md)
      VALUES (v_q_id, v_item->>'explanation_md', v_item->>'shortcut_md');
    END IF;

    IF p_package_id IS NOT NULL AND (v_item->>'number') IS NOT NULL THEN
      INSERT INTO public.package_questions (package_id, question_id, question_number)
      VALUES (p_package_id, v_q_id, (v_item->>'number')::smallint)
      ON CONFLICT (package_id, question_number)
      DO UPDATE SET question_id = EXCLUDED.question_id;
    END IF;

    v_count := v_count + 1;
  END LOOP;

  RETURN jsonb_build_object('imported', v_count);
END;
$$;

-- 7. Missing PRD Tables (Section 8 & 17.7)

CREATE TABLE IF NOT EXISTS public.import_jobs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  file_path text NOT NULL,
  file_sha256 text NOT NULL,
  subtest public.subtest_type,
  package_id uuid REFERENCES public.tryout_packages ON DELETE SET NULL,
  key_mode text DEFAULT 'embedded',
  status text NOT NULL DEFAULT 'queued' CHECK (status IN ('queued','processing','review','done','failed')),
  total_pages int DEFAULT 0,
  done_pages int DEFAULT 0,
  detected_questions int DEFAULT 0,
  tokens_used bigint DEFAULT 0,
  source_name text,
  license_confirmed boolean NOT NULL DEFAULT false,
  error text,
  created_by uuid NOT NULL REFERENCES public.profiles ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.question_drafts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id uuid NOT NULL REFERENCES public.import_jobs ON DELETE CASCADE,
  page_no int,
  number_in_source int,
  payload jsonb NOT NULL,
  confidence real DEFAULT 0.85,
  issues jsonb NOT NULL DEFAULT '[]'::jsonb,
  state text NOT NULL DEFAULT 'needs_review' CHECK (state IN ('ready','needs_review','accepted','rejected','published')),
  published_question_id uuid REFERENCES public.questions ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.knowledge_sources (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  kind text NOT NULL DEFAULT 'regulasi',
  license_note text NOT NULL,
  file_path text,
  status text NOT NULL DEFAULT 'ready',
  chunk_count int NOT NULL DEFAULT 0,
  created_by uuid REFERENCES public.profiles ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.knowledge_chunks (
  id bigserial PRIMARY KEY,
  source_id uuid NOT NULL REFERENCES public.knowledge_sources ON DELETE CASCADE,
  content text NOT NULL,
  meta jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.ai_generation_runs (
  id bigserial PRIMARY KEY,
  kind text NOT NULL,
  chapter_id uuid REFERENCES public.chapters ON DELETE SET NULL,
  model text NOT NULL,
  input_tokens int NOT NULL DEFAULT 0,
  output_tokens int NOT NULL DEFAULT 0,
  cost_usd numeric(10,4) NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'done',
  error text,
  created_by uuid REFERENCES public.profiles ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.audit_logs (
  id bigserial PRIMARY KEY,
  actor_id uuid REFERENCES public.profiles ON DELETE SET NULL,
  action text NOT NULL,
  entity text NOT NULL,
  entity_id text,
  diff jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.chapter_quiz_questions (
  chapter_id uuid NOT NULL REFERENCES public.chapters ON DELETE CASCADE,
  question_id uuid NOT NULL REFERENCES public.questions ON DELETE CASCADE,
  sort_order smallint NOT NULL DEFAULT 0,
  PRIMARY KEY (chapter_id, question_id)
);

CREATE TABLE IF NOT EXISTS public.user_notes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles ON DELETE CASCADE,
  chapter_id text NOT NULL,
  block_index int DEFAULT 0,
  note text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.content_reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES public.profiles ON DELETE SET NULL,
  target_type text NOT NULL,
  target_id text NOT NULL,
  reason text NOT NULL,
  note text,
  status text NOT NULL DEFAULT 'open' CHECK (status IN ('open','resolved','rejected')),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.user_topic_stats (
  user_id uuid NOT NULL REFERENCES public.profiles ON DELETE CASCADE,
  subtest public.subtest_type NOT NULL,
  topic_name text NOT NULL,
  total_answered int NOT NULL DEFAULT 0,
  total_correct int NOT NULL DEFAULT 0,
  accuracy numeric(5,2) NOT NULL DEFAULT 0,
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, subtest, topic_name)
);

-- 8. Performance Indexes (PRD Section 8)
CREATE INDEX IF NOT EXISTS idx_tryout_answers_session_id ON public.tryout_answers(session_id);
CREATE INDEX IF NOT EXISTS idx_tryout_sessions_user_status ON public.tryout_sessions(user_id, status);
CREATE INDEX IF NOT EXISTS idx_tryout_sessions_leaderboard
  ON public.tryout_sessions(package_id, is_passed DESC, total_score DESC, score_tkp DESC, score_tiu DESC, score_twk DESC)
  WHERE status = 'COMPLETED' AND attempt_no = 1;
CREATE INDEX IF NOT EXISTS idx_questions_subtest_topic_status ON public.questions(subtest, topic_id, status);
CREATE INDEX IF NOT EXISTS idx_questions_body_trgm ON public.questions USING gin (body_md gin_trgm_ops);
CREATE INDEX IF NOT EXISTS idx_question_drafts_job_state ON public.question_drafts(job_id, state);
CREATE INDEX IF NOT EXISTS idx_import_jobs_sha256 ON public.import_jobs(file_sha256);
CREATE INDEX IF NOT EXISTS idx_audit_logs_created_at ON public.audit_logs(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_content_reports_status ON public.content_reports(status, created_at DESC);

-- 9. RLS on all new tables
ALTER TABLE public.import_jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.question_drafts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.knowledge_sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.knowledge_chunks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_generation_runs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chapter_quiz_questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.content_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_topic_stats ENABLE ROW LEVEL SECURITY;

-- Staff-only tables
CREATE POLICY "Staff manage import_jobs" ON public.import_jobs FOR ALL TO authenticated USING (public.is_staff()) WITH CHECK (public.is_staff());
CREATE POLICY "Staff manage question_drafts" ON public.question_drafts FOR ALL TO authenticated USING (public.is_staff()) WITH CHECK (public.is_staff());
CREATE POLICY "Staff manage knowledge_sources" ON public.knowledge_sources FOR ALL TO authenticated USING (public.is_staff()) WITH CHECK (public.is_staff());
CREATE POLICY "Staff manage knowledge_chunks" ON public.knowledge_chunks FOR ALL TO authenticated USING (public.is_staff()) WITH CHECK (public.is_staff());
CREATE POLICY "Staff manage ai_generation_runs" ON public.ai_generation_runs FOR ALL TO authenticated USING (public.is_staff()) WITH CHECK (public.is_staff());
CREATE POLICY "Staff read audit_logs" ON public.audit_logs FOR SELECT TO authenticated USING (public.is_staff());
CREATE POLICY "Staff insert audit_logs" ON public.audit_logs FOR INSERT TO authenticated WITH CHECK (public.is_staff());

-- Participant-accessible tables
CREATE POLICY "Authenticated read chapter_quiz_questions" ON public.chapter_quiz_questions FOR SELECT TO authenticated USING (true);
CREATE POLICY "Staff manage chapter_quiz_questions" ON public.chapter_quiz_questions FOR ALL TO authenticated USING (public.is_staff()) WITH CHECK (public.is_staff());
CREATE POLICY "Users manage own notes" ON public.user_notes FOR ALL TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users create content_reports" ON public.content_reports FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users read own or staff read all content_reports" ON public.content_reports FOR SELECT TO authenticated USING (auth.uid() = user_id OR public.is_staff());
CREATE POLICY "Staff update content_reports" ON public.content_reports FOR UPDATE TO authenticated USING (public.is_staff()) WITH CHECK (public.is_staff());
CREATE POLICY "Users read own topic stats" ON public.user_topic_stats FOR SELECT TO authenticated USING (auth.uid() = user_id OR public.is_staff());

-- 10. RPC: publish_drafts(p_job_id, p_draft_ids)
CREATE OR REPLACE FUNCTION public.publish_drafts(
  p_job_id uuid,
  p_draft_ids uuid[]
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_draft record;
  v_q_id uuid;
  v_opt_id uuid;
  v_opt jsonb;
  v_subtest text;
  v_weights int[];
  v_published int := 0;
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role IN ('admin', 'reviewer')
  ) THEN
    RAISE EXCEPTION 'Forbidden: only reviewer or admin can publish drafts';
  END IF;

  FOR v_draft IN
    SELECT * FROM public.question_drafts
    WHERE job_id = p_job_id
      AND id = ANY(p_draft_ids)
      AND state IN ('ready', 'accepted')
  LOOP
    v_subtest := UPPER(COALESCE(v_draft.payload->>'subtest', 'TIU'));

    -- Validate TKP weights (must contain unique 1..5)
    IF v_subtest = 'TKP' THEN
      SELECT array_agg((o->>'weight')::int ORDER BY (o->>'weight')::int)
      INTO v_weights
      FROM jsonb_array_elements(v_draft.payload->'options') AS o;
      IF v_weights IS DISTINCT FROM ARRAY[1,2,3,4,5] THEN
        RAISE EXCEPTION 'Draft % invalid TKP weights: must be unique 1..5', v_draft.id;
      END IF;
    END IF;

    INSERT INTO public.questions (subtest, body_md, difficulty, status, created_by)
    VALUES (
      v_subtest::public.subtest_type,
      v_draft.payload->>'body_md',
      COALESCE((v_draft.payload->>'difficulty')::smallint, 3),
      'published',
      auth.uid()
    )
    RETURNING id INTO v_q_id;

    FOR v_opt IN SELECT * FROM jsonb_array_elements(v_draft.payload->'options')
    LOOP
      INSERT INTO public.question_options (question_id, label, body_md)
      VALUES (v_q_id, (v_opt->>'label')::char(1), v_opt->>'body_md')
      RETURNING id INTO v_opt_id;

      INSERT INTO public.question_keys (option_id, question_id, score_weight)
      VALUES (v_opt_id, v_q_id, COALESCE((v_opt->>'weight')::smallint, 0));
    END LOOP;

    IF v_draft.payload->>'explanation_md' IS NOT NULL THEN
      INSERT INTO public.question_explanations (question_id, explanation_md, shortcut_md)
      VALUES (v_q_id, v_draft.payload->>'explanation_md', v_draft.payload->>'shortcut_md');
    END IF;

    UPDATE public.question_drafts
    SET state = 'published', published_question_id = v_q_id
    WHERE id = v_draft.id;

    v_published := v_published + 1;
  END LOOP;

  INSERT INTO public.audit_logs (actor_id, action, entity, entity_id, diff)
  VALUES (auth.uid(), 'publish_drafts', 'import_jobs', p_job_id::text, jsonb_build_object('published_count', v_published));

  RETURN jsonb_build_object('published', v_published);
END;
$$;
