-- ============================================================================
-- UnaCPNS: RPC Function to Batch Import Questions & Set Admin Policies
-- Run this in Supabase SQL Editor:
-- ============================================================================

-- 1. Helper function: check if authenticated user is admin or editor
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

-- 2. Allow Admins to manage questions, options, keys, explanations, and packages
DROP POLICY IF EXISTS "Admins manage questions" ON questions;
CREATE POLICY "Admins manage questions" ON questions
  FOR ALL USING (is_admin_or_editor());

DROP POLICY IF EXISTS "Admins manage question options" ON question_options;
CREATE POLICY "Admins manage question options" ON question_options
  FOR ALL USING (is_admin_or_editor());

DROP POLICY IF EXISTS "Admins manage question keys" ON question_keys;
CREATE POLICY "Admins manage question keys" ON question_keys
  FOR ALL USING (is_admin_or_editor());

DROP POLICY IF EXISTS "Admins manage question explanations" ON question_explanations;
CREATE POLICY "Admins manage question explanations" ON question_explanations
  FOR ALL USING (is_admin_or_editor());

DROP POLICY IF EXISTS "Admins manage packages" ON tryout_packages;
CREATE POLICY "Admins manage packages" ON tryout_packages
  FOR ALL USING (is_admin_or_editor());

DROP POLICY IF EXISTS "Admins manage package questions" ON package_questions;
CREATE POLICY "Admins manage package questions" ON package_questions
  FOR ALL USING (is_admin_or_editor());

-- 3. Batch Question Importer (Atomic Transaction with Security Definer)
CREATE OR REPLACE FUNCTION public.import_questions_batch(p_items jsonb)
RETURNS int
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_item jsonb;
  v_opt jsonb;
  v_q_id uuid;
  v_opt_id uuid;
  v_count int := 0;
  v_subtest subtest_type;
  v_topic_id int;
  v_body text;
  v_exp text;
  v_shortcut text;
  v_pkg_id uuid;
  v_q_num smallint;
BEGIN
  FOR v_item IN SELECT * FROM jsonb_array_elements(p_items)
  LOOP
    v_q_id := gen_random_uuid();
    v_subtest := (v_item->>'subtest')::subtest_type;
    v_topic_id := COALESCE((v_item->>'topic_id')::int, 1);
    v_body := v_item->>'body_md';
    v_exp := COALESCE(v_item->>'explanation_md', '');
    v_shortcut := v_item->>'shortcut_md';

    -- Insert Question
    INSERT INTO questions (id, subtest, topic_id, body_md, status)
    VALUES (v_q_id, v_subtest, v_topic_id, v_body, 'published');

    -- Insert Options and Keys
    FOR v_opt IN SELECT * FROM jsonb_array_elements(v_item->'options')
    LOOP
      v_opt_id := gen_random_uuid();
      INSERT INTO question_options (id, question_id, label, body_md)
      VALUES (v_opt_id, v_q_id, (v_opt->>'label')::char, v_opt->>'body_md');

      INSERT INTO question_keys (option_id, question_id, score_weight)
      VALUES (v_opt_id, v_q_id, COALESCE((v_opt->>'weight')::smallint, 0));
    END LOOP;

    -- Insert Explanation
    INSERT INTO question_explanations (question_id, explanation_md, shortcut_md)
    VALUES (v_q_id, v_exp, v_shortcut);

    -- Attach to Package if specified
    IF (v_item->>'package_id') IS NOT NULL AND (v_item->>'question_number') IS NOT NULL THEN
      v_pkg_id := (v_item->>'package_id')::uuid;
      v_q_num := (v_item->>'question_number')::smallint;

      INSERT INTO package_questions (package_id, question_id, question_number)
      VALUES (v_pkg_id, v_q_id, v_q_num)
      ON CONFLICT (package_id, question_number) DO UPDATE
      SET question_id = EXCLUDED.question_id;
    END IF;

    v_count := v_count + 1;
  END LOOP;

  RETURN v_count;
END;
$$;

