-- ============================================================================
-- UnaCPNS: Admin RLS Policies & Helper RPCs
-- ============================================================================

-- Helper function: check if authenticated user is admin or editor
CREATE OR REPLACE FUNCTION is_admin_or_editor()
RETURNS boolean
LANGUAGE sql
SECURITY DEFINER
STABLE
AS $$
  SELECT EXISTS (
    SELECT 1 FROM profiles
    WHERE id = auth.uid() AND role IN ('admin', 'editor')
  );
$$;

-- 1. Questions
CREATE POLICY "Admins manage questions" ON questions
  FOR ALL USING (is_admin_or_editor());

-- 2. Question Options
CREATE POLICY "Admins manage question options" ON question_options
  FOR ALL USING (is_admin_or_editor());

-- 3. Question Keys (Admins can manage; regular participants still have NO SELECT policy)
CREATE POLICY "Admins manage question keys" ON question_keys
  FOR ALL USING (is_admin_or_editor());

-- 4. Question Explanations
CREATE POLICY "Admins manage question explanations" ON question_explanations
  FOR ALL USING (is_admin_or_editor());

-- 5. Tryout Packages & Package Questions
CREATE POLICY "Admins manage packages" ON tryout_packages
  FOR ALL USING (is_admin_or_editor());

CREATE POLICY "Admins manage package questions" ON package_questions
  FOR ALL USING (is_admin_or_editor());

-- 6. Chapters, Materials & Flashcards
CREATE POLICY "Admins manage chapters" ON chapters
  FOR ALL USING (is_admin_or_editor());

CREATE POLICY "Admins manage materials" ON materials
  FOR ALL USING (is_admin_or_editor());

CREATE POLICY "Admins manage flashcards" ON flashcards
  FOR ALL USING (is_admin_or_editor());

-- ============================================================================
-- RPC: admin_create_question (Atomic transaction for creating question with keys)
-- ============================================================================
CREATE OR REPLACE FUNCTION admin_create_question(
  p_subtest subtest_type,
  p_topic_id int,
  p_body_md text,
  p_options jsonb, -- array of { label: 'A', body_md: '...', weight: 0..5 }
  p_explanation_md text,
  p_shortcut_md text DEFAULT NULL,
  p_package_id uuid DEFAULT NULL,
  p_question_number int DEFAULT NULL
)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_q_id uuid := gen_random_uuid();
  v_opt jsonb;
  v_opt_id uuid;
BEGIN
  IF NOT is_admin_or_editor() THEN
    RAISE EXCEPTION 'Unauthorized: Only admin or editor can create questions';
  END IF;

  INSERT INTO questions (id, subtest, topic_id, body_md, status)
  VALUES (v_q_id, p_subtest, p_topic_id, p_body_md, 'published');

  FOR v_opt IN SELECT * FROM jsonb_array_elements(p_options)
  LOOP
    v_opt_id := gen_random_uuid();
    INSERT INTO question_options (id, question_id, label, body_md)
    VALUES (v_opt_id, v_q_id, (v_opt->>'label')::char, v_opt->>'body_md');

    INSERT INTO question_keys (option_id, question_id, score_weight)
    VALUES (v_opt_id, v_q_id, COALESCE((v_opt->>'weight')::smallint, 0));
  END LOOP;

  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md)
  VALUES (v_q_id, p_explanation_md, p_shortcut_md);

  IF p_package_id IS NOT NULL AND p_question_number IS NOT NULL THEN
    INSERT INTO package_questions (package_id, question_id, question_number)
    VALUES (p_package_id, v_q_id, p_question_number);
  END IF;

  RETURN v_q_id;
END;
$$;

