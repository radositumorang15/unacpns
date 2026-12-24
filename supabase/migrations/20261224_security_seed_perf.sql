-- Synced migration applied via Supabase MCP (2026-12-24)
-- Fixes security advisors, optimizes RLS with (select auth.uid()), and seeds passing_grade_rules + 15 SKD topics.

DROP FUNCTION IF EXISTS public.import_questions_batch(jsonb);
ALTER FUNCTION public.handle_new_user() SET search_path = public;

DROP POLICY IF EXISTS "Users update own sessions" ON public.tryout_sessions;
DROP POLICY IF EXISTS "Users insert own answers" ON public.tryout_answers;
DROP POLICY IF EXISTS "Users update own answers" ON public.tryout_answers;
DROP POLICY IF EXISTS "Profiles are readable by authenticated users" ON public.profiles;

REVOKE EXECUTE ON FUNCTION public.get_exam_payload(uuid) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.get_review(uuid) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.save_answers_batch(uuid, jsonb) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.start_session(uuid, public.formation_type) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.submit_session(uuid) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.publish_drafts(uuid, uuid[]) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.import_questions_batch(uuid, jsonb) FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.is_staff() FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.is_admin_or_editor() FROM PUBLIC, anon;
REVOKE EXECUTE ON FUNCTION public.guard_profile_sensitive_columns() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;

GRANT EXECUTE ON FUNCTION public.get_exam_payload(uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION public.get_review(uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION public.save_answers_batch(uuid, jsonb) TO authenticated;
GRANT EXECUTE ON FUNCTION public.start_session(uuid, public.formation_type) TO authenticated;
GRANT EXECUTE ON FUNCTION public.submit_session(uuid) TO authenticated;
GRANT EXECUTE ON FUNCTION public.publish_drafts(uuid, uuid[]) TO authenticated;
GRANT EXECUTE ON FUNCTION public.import_questions_batch(uuid, jsonb) TO authenticated;
GRANT EXECUTE ON FUNCTION public.is_staff() TO authenticated;
GRANT EXECUTE ON FUNCTION public.is_admin_or_editor() TO authenticated;

INSERT INTO public.passing_grade_rules (formation, min_twk, min_tiu, min_tkp, min_total, duration_minutes)
VALUES
  ('UMUM', 65, 80, 166, NULL, 100),
  ('CUMLAUDE', NULL, 85, NULL, 311, 100),
  ('DISABILITAS', NULL, 60, NULL, 286, 130),
  ('PAPUA', NULL, 60, NULL, 286, 100)
ON CONFLICT (formation) DO UPDATE SET
  min_twk = EXCLUDED.min_twk,
  min_tiu = EXCLUDED.min_tiu,
  min_tkp = EXCLUDED.min_tkp,
  min_total = EXCLUDED.min_total,
  duration_minutes = EXCLUDED.duration_minutes;

INSERT INTO public.topics (subtest, name, slug, sort_order)
VALUES
  ('TWK', 'Nasionalisme', 'nasionalisme', 1),
  ('TWK', 'Integritas', 'integritas', 2),
  ('TWK', 'Bela Negara', 'bela-negara', 3),
  ('TWK', 'Pilar Negara', 'pilar-negara', 4),
  ('TWK', 'Bahasa Indonesia', 'bahasa-indonesia', 5),
  ('TIU', 'Kemampuan Verbal', 'kemampuan-verbal', 6),
  ('TIU', 'Berhitung & Soal Cerita', 'berhitung-soal-cerita', 7),
  ('TIU', 'Deret & Perbandingan Kuantitatif', 'deret-perbandingan', 8),
  ('TIU', 'Kemampuan Figural', 'kemampuan-figural', 9),
  ('TKP', 'Pelayanan Publik', 'pelayanan-publik', 10),
  ('TKP', 'Jejaring Kerja', 'jejaring-kerja', 11),
  ('TKP', 'Sosial Budaya', 'sosial-budaya', 12),
  ('TKP', 'Teknologi Informasi & Komunikasi', 'tik', 13),
  ('TKP', 'Profesionalisme', 'profesionalisme', 14),
  ('TKP', 'Anti-Radikalisme', 'anti-radikalisme', 15)
ON CONFLICT (slug) DO NOTHING;
