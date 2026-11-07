-- ============================================================================
-- UnaCPNS Database Schema & Security Definer RPCs
-- Sesuai PRD UnaCPNS v1.0 & KepmenPAN-RB 321/2024
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. ENUMS
DO $$ BEGIN
  CREATE TYPE subtest_type AS ENUM ('TWK', 'TIU', 'TKP');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE formation_type AS ENUM ('UMUM', 'CUMLAUDE', 'DISABILITAS', 'PAPUA');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE app_role AS ENUM ('user', 'editor', 'reviewer', 'admin');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE content_status AS ENUM ('draft', 'review', 'published', 'archived');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

-- 2. PROFILES
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users ON DELETE CASCADE,
  full_name text NOT NULL,
  role app_role NOT NULL DEFAULT 'user',
  target_formation formation_type DEFAULT 'UMUM',
  target_instansi text,
  target_score int DEFAULT 450,
  exam_date date,
  plan text NOT NULL DEFAULT 'free',
  pro_until timestamptz,
  created_at timestamptz DEFAULT now()
);

-- Trigger auto create profile on auth.users insert
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, role, target_formation)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)),
    'user',
    'UMUM'
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 3. PASSING GRADE RULES
CREATE TABLE IF NOT EXISTS passing_grade_rules (
  formation formation_type PRIMARY KEY,
  min_twk int,
  min_tiu int,
  min_tkp int,
  min_total int,
  duration_minutes int NOT NULL DEFAULT 100,
  updated_at timestamptz DEFAULT now()
);

-- 4. TOPICS
CREATE TABLE IF NOT EXISTS topics (
  id serial PRIMARY KEY,
  subtest subtest_type NOT NULL,
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  sort_order int DEFAULT 0
);

-- 5. QUESTIONS (TANPA KUNCI & PEMBAHASAN UNTUK ANTI-LEAK)
CREATE TABLE IF NOT EXISTS questions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  subtest subtest_type NOT NULL,
  topic_id int REFERENCES topics(id),
  body_md text NOT NULL,
  image_url text,
  difficulty smallint CHECK (difficulty BETWEEN 1 AND 5) DEFAULT 3,
  status content_status NOT NULL DEFAULT 'draft',
  source text,
  license_note text,
  text_hash text,
  version int NOT NULL DEFAULT 1,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS question_options (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  question_id uuid NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
  label char(1) NOT NULL CHECK (label IN ('A','B','C','D','E')),
  body_md text NOT NULL,
  image_url text,
  UNIQUE (question_id, label)
);

-- 6. QUESTION KEYS & EXPLANATIONS (TERPISAH, NO DIRECT SELECT FOR USERS)
CREATE TABLE IF NOT EXISTS question_keys (
  option_id uuid PRIMARY KEY REFERENCES question_options(id) ON DELETE CASCADE,
  question_id uuid NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
  score_weight smallint NOT NULL CHECK (score_weight BETWEEN 0 AND 5)
);

CREATE TABLE IF NOT EXISTS question_explanations (
  question_id uuid PRIMARY KEY REFERENCES questions(id) ON DELETE CASCADE,
  explanation_md text NOT NULL,
  shortcut_md text
);

-- 7. TRYOUT PACKAGES
CREATE TABLE IF NOT EXISTS tryout_packages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  is_premium boolean DEFAULT false,
  status content_status DEFAULT 'draft',
  release_at timestamptz DEFAULT now(),
  shuffle_options boolean DEFAULT false,
  total_questions int DEFAULT 110,
  duration_minutes int DEFAULT 100,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS package_questions (
  package_id uuid REFERENCES tryout_packages(id) ON DELETE CASCADE,
  question_id uuid REFERENCES questions(id) ON DELETE CASCADE,
  question_number smallint NOT NULL,
  PRIMARY KEY (package_id, question_number),
  UNIQUE (package_id, question_id)
);

-- 8. SESSIONS & ANSWERS
CREATE TABLE IF NOT EXISTS tryout_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  package_id uuid NOT NULL REFERENCES tryout_packages(id) ON DELETE CASCADE,
  formation_used formation_type NOT NULL DEFAULT 'UMUM',
  attempt_no int NOT NULL DEFAULT 1,
  started_at timestamptz DEFAULT now(),
  expires_at timestamptz NOT NULL,
  finished_at timestamptz,
  status text NOT NULL DEFAULT 'ONGOING' CHECK (status IN ('ONGOING','COMPLETED')),
  score_twk int,
  score_tiu int,
  score_tkp int,
  total_score int,
  is_passed boolean
);

CREATE UNIQUE INDEX IF NOT EXISTS one_active_session 
  ON tryout_sessions(user_id, package_id) 
  WHERE status = 'ONGOING';

CREATE TABLE IF NOT EXISTS tryout_answers (
  session_id uuid REFERENCES tryout_sessions(id) ON DELETE CASCADE,
  question_id uuid REFERENCES questions(id) ON DELETE CASCADE,
  selected_option_id uuid REFERENCES question_options(id),
  is_doubtful boolean DEFAULT false,
  client_seq bigint NOT NULL DEFAULT 0,
  updated_at timestamptz DEFAULT now(),
  PRIMARY KEY (session_id, question_id)
);

-- 9. BOOKMARKS & ACTIVITY
CREATE TABLE IF NOT EXISTS bookmarks (
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  question_id uuid REFERENCES questions(id) ON DELETE CASCADE,
  note text,
  created_at timestamptz DEFAULT now(),
  PRIMARY KEY (user_id, question_id)
);

CREATE TABLE IF NOT EXISTS ai_usage (
  id bigserial PRIMARY KEY,
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  kind text,
  tokens int,
  created_at timestamptz DEFAULT now()
);

-- 10. CHAPTERS & MATERIALS (LMS)
CREATE TABLE IF NOT EXISTS chapters (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  topic_id int NOT NULL REFERENCES topics(id) ON DELETE CASCADE,
  title text NOT NULL,
  slug text NOT NULL,
  summary text,
  sort_order int DEFAULT 0,
  est_minutes int DEFAULT 10,
  is_premium boolean DEFAULT false,
  status content_status DEFAULT 'draft',
  UNIQUE (topic_id, slug)
);

CREATE TABLE IF NOT EXISTS materials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  chapter_id uuid NOT NULL REFERENCES chapters(id) ON DELETE CASCADE,
  version int NOT NULL DEFAULT 1,
  blocks jsonb NOT NULL,
  sources jsonb DEFAULT '[]',
  ai_assisted boolean DEFAULT true,
  published_at timestamptz,
  status content_status DEFAULT 'published'
);

CREATE TABLE IF NOT EXISTS flashcards (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  chapter_id uuid REFERENCES chapters(id) ON DELETE CASCADE,
  front_md text NOT NULL,
  back_md text NOT NULL,
  status content_status DEFAULT 'published'
);

CREATE TABLE IF NOT EXISTS user_chapter_progress (
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  chapter_id uuid REFERENCES chapters(id) ON DELETE CASCADE,
  percent smallint DEFAULT 0,
  completed_at timestamptz,
  last_block int DEFAULT 0,
  PRIMARY KEY (user_id, chapter_id)
);

CREATE TABLE IF NOT EXISTS user_flashcard_state (
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  flashcard_id uuid REFERENCES flashcards(id) ON DELETE CASCADE,
  ease real DEFAULT 2.5,
  interval_days int DEFAULT 0,
  due_at timestamptz DEFAULT now(),
  PRIMARY KEY (user_id, flashcard_id)
);

-- ============================================================================
-- RLS POLICIES
-- ============================================================================
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE passing_grade_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE topics ENABLE ROW LEVEL SECURITY;
ALTER TABLE questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE question_options ENABLE ROW LEVEL SECURITY;
ALTER TABLE question_keys ENABLE ROW LEVEL SECURITY;
ALTER TABLE question_explanations ENABLE ROW LEVEL SECURITY;
ALTER TABLE tryout_packages ENABLE ROW LEVEL SECURITY;
ALTER TABLE package_questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE tryout_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE tryout_answers ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookmarks ENABLE ROW LEVEL SECURITY;
ALTER TABLE chapters ENABLE ROW LEVEL SECURITY;
ALTER TABLE materials ENABLE ROW LEVEL SECURITY;
ALTER TABLE flashcards ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_chapter_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_flashcard_state ENABLE ROW LEVEL SECURITY;

-- Profiles: select own or public
CREATE POLICY "Profiles are readable by authenticated users" ON profiles
  FOR SELECT USING (true);
CREATE POLICY "Users can update own profile" ON profiles
  FOR UPDATE USING (auth.uid() = id);

-- Passing grade: read-only for public
CREATE POLICY "Passing grade readable by all" ON passing_grade_rules
  FOR SELECT USING (true);

-- Topics: read-only for all
CREATE POLICY "Topics readable by all" ON topics
  FOR SELECT USING (true);

-- Questions & options: readable if published
CREATE POLICY "Questions readable if published" ON questions
  FOR SELECT USING (status = 'published');
CREATE POLICY "Question options readable" ON question_options
  FOR SELECT USING (true);

-- STRICT ISOLATION: Question Keys & Explanations have NO SELECT policy for authenticated!
-- They are only accessed via SECURITY DEFINER functions below!

-- Tryout Packages: published readable
CREATE POLICY "Packages readable if published" ON tryout_packages
  FOR SELECT USING (status = 'published');
CREATE POLICY "Package questions readable" ON package_questions
  FOR SELECT USING (true);

-- Sessions: only owner can read and write
CREATE POLICY "Users read own sessions" ON tryout_sessions
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users insert own sessions" ON tryout_sessions
  FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users update own sessions" ON tryout_sessions
  FOR UPDATE USING (auth.uid() = user_id);

-- Answers: only session owner
CREATE POLICY "Users read own answers" ON tryout_answers
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM tryout_sessions WHERE id = tryout_answers.session_id AND user_id = auth.uid())
  );
CREATE POLICY "Users insert own answers" ON tryout_answers
  FOR INSERT WITH CHECK (
    EXISTS (SELECT 1 FROM tryout_sessions WHERE id = tryout_answers.session_id AND user_id = auth.uid())
  );
CREATE POLICY "Users update own answers" ON tryout_answers
  FOR UPDATE USING (
    EXISTS (SELECT 1 FROM tryout_sessions WHERE id = tryout_answers.session_id AND user_id = auth.uid())
  );

-- Bookmarks: user only
CREATE POLICY "Users manage own bookmarks" ON bookmarks
  FOR ALL USING (auth.uid() = user_id);

-- Materials & Chapters
CREATE POLICY "Chapters readable if published" ON chapters
  FOR SELECT USING (status = 'published');
CREATE POLICY "Materials readable if published" ON materials
  FOR SELECT USING (status = 'published');
CREATE POLICY "Flashcards readable if published" ON flashcards
  FOR SELECT USING (status = 'published');
CREATE POLICY "User chapter progress" ON user_chapter_progress
  FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "User flashcard state" ON user_flashcard_state
  FOR ALL USING (auth.uid() = user_id);


-- ============================================================================
-- RPC FUNCTIONS (SECURITY DEFINER)
-- ============================================================================

-- 1. start_session
CREATE OR REPLACE FUNCTION start_session(p_package_id uuid, p_formation formation_type DEFAULT 'UMUM')
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user_id uuid := auth.uid();
  v_session record;
  v_duration int;
  v_expires_at timestamptz;
  v_attempt int := 1;
BEGIN
  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'Not authenticated';
  END IF;

  -- Cek sesi aktif yang sedang ONGOING
  SELECT * INTO v_session FROM tryout_sessions
  WHERE user_id = v_user_id AND package_id = p_package_id AND status = 'ONGOING'
  LIMIT 1;

  IF FOUND THEN
    -- Kembalikan sesi yang sudah ada
    RETURN jsonb_build_object(
      'session_id', v_session.id,
      'expires_at', v_session.expires_at,
      'status', v_session.status,
      'is_resume', true
    );
  END IF;

  -- Ambil durasi dari passing_grade_rules atau default 100
  SELECT COALESCE(duration_minutes, 100) INTO v_duration
  FROM passing_grade_rules WHERE formation = p_formation;
  IF v_duration IS NULL THEN v_duration := 100; END IF;

  v_expires_at := now() + (v_duration || ' minutes')::interval;

  -- Hitung nomor attempt
  SELECT COALESCE(MAX(attempt_no), 0) + 1 INTO v_attempt
  FROM tryout_sessions WHERE user_id = v_user_id AND package_id = p_package_id;

  INSERT INTO tryout_sessions (user_id, package_id, formation_used, attempt_no, started_at, expires_at, status)
  VALUES (v_user_id, p_package_id, p_formation, v_attempt, now(), v_expires_at, 'ONGOING')
  RETURNING * INTO v_session;

  RETURN jsonb_build_object(
    'session_id', v_session.id,
    'expires_at', v_session.expires_at,
    'status', v_session.status,
    'is_resume', false
  );
END;
$$;


-- 2. get_exam_payload (MENGAMBIL SOAL TANPA KUNCI/PEMBAHASAN)
CREATE OR REPLACE FUNCTION get_exam_payload(p_session_id uuid)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user_id uuid := auth.uid();
  v_session record;
  v_result jsonb;
BEGIN
  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'Not authenticated';
  END IF;

  SELECT * INTO v_session FROM tryout_sessions
  WHERE id = p_session_id AND user_id = v_user_id;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Session not found or not owned by user';
  END IF;

  -- Ambil soal dan opsi yang disusun berurutan nomor 1-110
  SELECT jsonb_agg(
    jsonb_build_object(
      'id', q.id,
      'number', pq.question_number,
      'subtest', q.subtest,
      'topic_name', COALESCE(t.name, ''),
      'body_md', q.body_md,
      'image_url', q.image_url,
      'options', (
        SELECT jsonb_agg(
          jsonb_build_object(
            'id', qo.id,
            'label', qo.label,
            'body_md', qo.body_md,
            'image_url', qo.image_url
          ) ORDER BY qo.label
        )
        FROM question_options qo
        WHERE qo.question_id = q.id
      )
    ) ORDER BY pq.question_number
  ) INTO v_result
  FROM package_questions pq
  JOIN questions q ON q.id = pq.question_id
  LEFT JOIN topics t ON t.id = q.topic_id
  WHERE pq.package_id = v_session.package_id;

  RETURN jsonb_build_object(
    'session_id', v_session.id,
    'formation', v_session.formation_used,
    'expires_at', v_session.expires_at,
    'server_now', now(),
    'status', v_session.status,
    'questions', COALESCE(v_result, '[]'::jsonb)
  );
END;
$$;


-- 3. save_answers_batch (MENYIMPAN BATCH JAWABAN SECARA OPTIMIS)
CREATE OR REPLACE FUNCTION save_answers_batch(p_session_id uuid, p_answers jsonb)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user_id uuid := auth.uid();
  v_session record;
  v_item jsonb;
  v_count int := 0;
BEGIN
  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'Not authenticated';
  END IF;

  SELECT * INTO v_session FROM tryout_sessions
  WHERE id = p_session_id AND user_id = v_user_id;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Session not found';
  END IF;

  IF v_session.status = 'COMPLETED' THEN
    RETURN jsonb_build_object('success', false, 'message', 'Session is already completed');
  END IF;

  -- Grace period 10 detik dari expires_at
  IF now() > (v_session.expires_at + interval '10 seconds') THEN
    RETURN jsonb_build_object('success', false, 'message', 'Session expired');
  END IF;

  FOR v_item IN SELECT * FROM jsonb_array_elements(p_answers)
  LOOP
    INSERT INTO tryout_answers (
      session_id,
      question_id,
      selected_option_id,
      is_doubtful,
      client_seq,
      updated_at
    )
    VALUES (
      p_session_id,
      (v_item->>'question_id')::uuid,
      CASE WHEN (v_item->>'selected_option_id') IS NULL OR (v_item->>'selected_option_id') = '' 
           THEN NULL ELSE (v_item->>'selected_option_id')::uuid END,
      COALESCE((v_item->>'is_doubtful')::boolean, false),
      COALESCE((v_item->>'client_seq')::bigint, 0),
      now()
    )
    ON CONFLICT (session_id, question_id) DO UPDATE
    SET
      selected_option_id = EXCLUDED.selected_option_id,
      is_doubtful = EXCLUDED.is_doubtful,
      client_seq = EXCLUDED.client_seq,
      updated_at = now()
    WHERE tryout_answers.client_seq <= EXCLUDED.client_seq;

    v_count := v_count + 1;
  END LOOP;

  RETURN jsonb_build_object('success', true, 'saved_count', v_count);
END;
$$;


-- 4. submit_session (PENGHITUNGAN SKOR RESMI SERVER-SIDE & EVALUASI PG)
CREATE OR REPLACE FUNCTION submit_session(p_session_id uuid)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user_id uuid := auth.uid();
  v_session record;
  v_pg record;
  v_score_twk int := 0;
  v_score_tiu int := 0;
  v_score_tkp int := 0;
  v_total_score int := 0;
  v_is_passed boolean := false;
BEGIN
  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'Not authenticated';
  END IF;

  SELECT * INTO v_session FROM tryout_sessions
  WHERE id = p_session_id AND user_id = v_user_id;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Session not found';
  END IF;

  -- Jika sudah COMPLETED, kembalikan hasil yang tersimpan (idempoten)
  IF v_session.status = 'COMPLETED' THEN
    RETURN jsonb_build_object(
      'session_id', v_session.id,
      'score_twk', v_session.score_twk,
      'score_tiu', v_session.score_tiu,
      'score_tkp', v_session.score_tkp,
      'total_score', v_session.total_score,
      'is_passed', v_session.is_passed,
      'already_completed', true
    );
  END IF;

  -- 1. Hitung TWK (soal subtest = 'TWK', benar = 5, salah/kosong = 0)
  SELECT COALESCE(SUM(qk.score_weight), 0) INTO v_score_twk
  FROM tryout_answers ta
  JOIN questions q ON q.id = ta.question_id
  JOIN question_keys qk ON qk.option_id = ta.selected_option_id
  WHERE ta.session_id = p_session_id AND q.subtest = 'TWK';

  -- 2. Hitung TIU (soal subtest = 'TIU', benar = 5, salah/kosong = 0)
  SELECT COALESCE(SUM(qk.score_weight), 0) INTO v_score_tiu
  FROM tryout_answers ta
  JOIN questions q ON q.id = ta.question_id
  JOIN question_keys qk ON qk.option_id = ta.selected_option_id
  WHERE ta.session_id = p_session_id AND q.subtest = 'TIU';

  -- 3. Hitung TKP (soal subtest = 'TKP', opsi bernilai 1-5, tidak dijawab = 0)
  SELECT COALESCE(SUM(qk.score_weight), 0) INTO v_score_tkp
  FROM tryout_answers ta
  JOIN questions q ON q.id = ta.question_id
  JOIN question_keys qk ON qk.option_id = ta.selected_option_id
  WHERE ta.session_id = p_session_id AND q.subtest = 'TKP';

  v_total_score := v_score_twk + v_score_tiu + v_score_tkp;

  -- 4. Evaluasi Passing Grade berdasarkan Formasi
  SELECT * INTO v_pg FROM passing_grade_rules WHERE formation = v_session.formation_used;

  IF v_session.formation_used = 'UMUM' THEN
    v_is_passed := (v_score_twk >= COALESCE(v_pg.min_twk, 65))
               AND (v_score_tiu >= COALESCE(v_pg.min_tiu, 80))
               AND (v_score_tkp >= COALESCE(v_pg.min_tkp, 166));
  ELSIF v_session.formation_used = 'CUMLAUDE' THEN
    v_is_passed := (v_total_score >= COALESCE(v_pg.min_total, 311))
               AND (v_score_tiu >= COALESCE(v_pg.min_tiu, 85));
  ELSIF v_session.formation_used = 'DISABILITAS' OR v_session.formation_used = 'PAPUA' THEN
    v_is_passed := (v_total_score >= COALESCE(v_pg.min_total, 286))
               AND (v_score_tiu >= COALESCE(v_pg.min_tiu, 60));
  ELSE
    v_is_passed := (v_score_twk >= 65) AND (v_score_tiu >= 80) AND (v_score_tkp >= 166);
  END IF;

  -- 5. Update Sesi menjadi COMPLETED
  UPDATE tryout_sessions
  SET
    status = 'COMPLETED',
    finished_at = now(),
    score_twk = v_score_twk,
    score_tiu = v_score_tiu,
    score_tkp = v_score_tkp,
    total_score = v_total_score,
    is_passed = v_is_passed
  WHERE id = p_session_id;

  RETURN jsonb_build_object(
    'session_id', p_session_id,
    'score_twk', v_score_twk,
    'score_tiu', v_score_tiu,
    'score_tkp', v_score_tkp,
    'total_score', v_total_score,
    'is_passed', v_is_passed,
    'already_completed', false
  );
END;
$$;


-- 5. get_review (PEMBAHASAN HANYA BISA DIAKSES JIKA SESI SUDAH COMPLETED)
CREATE OR REPLACE FUNCTION get_review(p_session_id uuid)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_user_id uuid := auth.uid();
  v_session record;
  v_items jsonb;
BEGIN
  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'Not authenticated';
  END IF;

  SELECT * INTO v_session FROM tryout_sessions
  WHERE id = p_session_id AND user_id = v_user_id;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Session not found';
  END IF;

  IF v_session.status != 'COMPLETED' THEN
    RAISE EXCEPTION 'Cannot review incomplete session';
  END IF;

  SELECT jsonb_agg(
    jsonb_build_object(
      'question_id', q.id,
      'number', pq.question_number,
      'subtest', q.subtest,
      'topic_name', COALESCE(t.name, ''),
      'body_md', q.body_md,
      'image_url', q.image_url,
      'selected_option_id', ta.selected_option_id,
      'is_doubtful', COALESCE(ta.is_doubtful, false),
      'user_score', COALESCE(user_qk.score_weight, 0),
      'is_correct', CASE WHEN q.subtest = 'TKP' THEN COALESCE(user_qk.score_weight, 0) = 5
                         ELSE COALESCE(user_qk.score_weight, 0) = 5 END,
      'explanation_md', COALESCE(qe.explanation_md, ''),
      'shortcut_md', COALESCE(qe.shortcut_md, ''),
      'options', (
        SELECT jsonb_agg(
          jsonb_build_object(
            'id', qo.id,
            'label', qo.label,
            'body_md', qo.body_md,
            'image_url', qo.image_url,
            'score_weight', COALESCE(qk.score_weight, 0)
          ) ORDER BY qo.label
        )
        FROM question_options qo
        LEFT JOIN question_keys qk ON qk.option_id = qo.id
        WHERE qo.question_id = q.id
      )
    ) ORDER BY pq.question_number
  ) INTO v_items
  FROM package_questions pq
  JOIN questions q ON q.id = pq.question_id
  LEFT JOIN topics t ON t.id = q.topic_id
  LEFT JOIN tryout_answers ta ON ta.session_id = p_session_id AND ta.question_id = q.id
  LEFT JOIN question_keys user_qk ON user_qk.option_id = ta.selected_option_id
  LEFT JOIN question_explanations qe ON qe.question_id = q.id
  WHERE pq.package_id = v_session.package_id;

  RETURN jsonb_build_object(
    'session_id', v_session.id,
    'formation', v_session.formation_used,
    'score_twk', v_session.score_twk,
    'score_tiu', v_session.score_tiu,
    'score_tkp', v_session.score_tkp,
    'total_score', v_session.total_score,
    'is_passed', v_session.is_passed,
    'items', COALESCE(v_items, '[]'::jsonb)
  );
END;
$$;


-- ============================================================================
-- SEED DATA AWAL (Passing Grade, 15 Topik & Paket Tryout Sample)
-- ============================================================================

-- 1. Passing Grade Rules (KepmenPAN-RB 321/2024)
INSERT INTO passing_grade_rules (formation, min_twk, min_tiu, min_tkp, min_total, duration_minutes)
VALUES
  ('UMUM', 65, 80, 166, NULL, 100),
  ('CUMLAUDE', NULL, 85, NULL, 311, 100),
  ('DISABILITAS', NULL, 60, NULL, 286, 130),
  ('PAPUA', NULL, 60, NULL, 286, 100)
ON CONFLICT (formation) DO UPDATE
SET min_twk = EXCLUDED.min_twk, min_tiu = EXCLUDED.min_tiu, min_tkp = EXCLUDED.min_tkp, min_total = EXCLUDED.min_total;

-- 2. 15 Topik Resmi
INSERT INTO topics (subtest, name, slug, sort_order)
VALUES
  -- TWK (5)
  ('TWK', 'Nasionalisme', 'nasionalisme', 1),
  ('TWK', 'Integritas', 'integritas', 2),
  ('TWK', 'Bela Negara', 'bela-negara', 3),
  ('TWK', 'Pilar Negara', 'pilar-negara', 4),
  ('TWK', 'Bahasa Indonesia', 'bahasa-indonesia', 5),
  -- TIU (4)
  ('TIU', 'Kemampuan Verbal (Analogi & Silogisme)', 'kemampuan-verbal', 6),
  ('TIU', 'Kemampuan Numerik & Deret Angka', 'kemampuan-numerik', 7),
  ('TIU', 'Berhitung & Soal Cerita Aljabar', 'berhitung-soal-cerita', 8),
  ('TIU', 'Kemampuan Figural (Rotasi & Pola)', 'kemampuan-figural', 9),
  -- TKP (6)
  ('TKP', 'Pelayanan Publik', 'pelayanan-publik', 10),
  ('TKP', 'Jejaring Kerja', 'jejaring-kerja', 11),
  ('TKP', 'Sosial Budaya', 'sosial-budaya', 12),
  ('TKP', 'Teknologi Informasi & Komunikasi (TIK)', 'tik', 13),
  ('TKP', 'Profesionalisme', 'profesionalisme', 14),
  ('TKP', 'Anti-Radikalisme', 'anti-radikalisme', 15)
ON CONFLICT (slug) DO NOTHING;

-- 3. Paket Tryout Perdana "Tryout Akbar Nasional SKD CPNS 2026"
INSERT INTO tryout_packages (id, title, description, is_premium, status, total_questions, duration_minutes)
VALUES (
  '11111111-1111-1111-1111-111111111111',
  'Tryout Akbar Nasional SKD CPNS 2026 #1',
  'Simulasi CAT 110 soal resmi sesuai standar KepmenPAN-RB 321/2024. Dilengkapi dengan penilaian real-time, passing grade per formasi, dan pembahasan mendalam.',
  false,
  'published',
  110,
  100
)
ON CONFLICT (id) DO NOTHING;

