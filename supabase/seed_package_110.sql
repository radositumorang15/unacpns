-- ============================================================================
-- UnaCPNS: 110 Soal Simulasi CAT Resmi BKN Sesuai KepmenPAN-RB 321/2024
-- 30 TWK (No 1-30), 35 TIU (No 31-65), 45 TKP (No 66-110)
-- ============================================================================

DO $$
DECLARE
  v_pkg_id uuid := '11111111-1111-1111-1111-111111111111';
  v_q_id uuid;
  v_o_a uuid; v_o_b uuid; v_o_c uuid; v_o_d uuid; v_o_e uuid;
BEGIN
  -- Pastikan paket 11111111-1111-1111-1111-111111111111 ada
  INSERT INTO tryout_packages (id, title, description, is_premium, status, total_questions, duration_minutes)
  VALUES (v_pkg_id, 'Tryout Akbar Nasional SKD CPNS 2026 #1', 'Simulasi resmi CAT 110 soal berstandar BKN.', false, 'published', 110, 100)
  ON CONFLICT (id) DO UPDATE SET status = 'published';

  -- Soal No. 1 (TWK - Topik 4)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TWK', 4, 'Nilai yang terkandung dalam sila ketiga Pancasila adalah ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Persatuan dan kesatuan bangsa'),
    (v_o_b, v_q_id, 'B', 'Musyawarah dan mufakat'),
    (v_o_c, v_q_id, 'C', 'Keadilan bagi seluruh rakyat'),
    (v_o_d, v_q_id, 'D', 'Keyakinan kepada Tuhan'),
    (v_o_e, v_q_id, 'E', 'Penghormatan terhadap martabat manusia');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 5),
    (v_o_b, v_q_id, 0),
    (v_o_c, v_q_id, 0),
    (v_o_d, v_q_id, 0),
    (v_o_e, v_q_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Sila ketiga, Persatuan Indonesia, menekankan persatuan dan kesatuan bangsa.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 1)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 2 (TWK - Topik 4)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TWK', 4, 'Rumusan final Pancasila yang kita gunakan sekarang disahkan oleh ... pada 18 Agustus 1945.', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'BPUPKI'),
    (v_o_b, v_q_id, 'B', 'PPKI'),
    (v_o_c, v_q_id, 'C', 'KNIP'),
    (v_o_d, v_q_id, 'D', 'Panitia Sembilan'),
    (v_o_e, v_q_id, 'E', 'DPR');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 0),
    (v_o_b, v_q_id, 5),
    (v_o_c, v_q_id, 0),
    (v_o_d, v_q_id, 0),
    (v_o_e, v_q_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Rumusan final Pancasila disahkan PPKI bersama UUD 1945 pada 18 Agustus 1945.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 2)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 3 (TWK - Topik 4)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TWK', 4, 'Lambang sila kelima Pancasila pada Garuda Pancasila adalah ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Bintang'),
    (v_o_b, v_q_id, 'B', 'Rantai'),
    (v_o_c, v_q_id, 'C', 'Pohon beringin'),
    (v_o_d, v_q_id, 'D', 'Kepala banteng'),
    (v_o_e, v_q_id, 'E', 'Padi dan kapas');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 0),
    (v_o_b, v_q_id, 0),
    (v_o_c, v_q_id, 0),
    (v_o_d, v_q_id, 0),
    (v_o_e, v_q_id, 5);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Padi dan kapas melambangkan sila kelima, Keadilan sosial bagi seluruh rakyat Indonesia.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 3)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 4 (TWK - Topik 4)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TWK', 4, 'Pohon beringin pada lambang Garuda Pancasila melambangkan sila ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Ketuhanan Yang Maha Esa'),
    (v_o_b, v_q_id, 'B', 'Kemanusiaan yang adil dan beradab'),
    (v_o_c, v_q_id, 'C', 'Persatuan Indonesia'),
    (v_o_d, v_q_id, 'D', 'Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan'),
    (v_o_e, v_q_id, 'E', 'Keadilan sosial bagi seluruh rakyat Indonesia');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 0),
    (v_o_b, v_q_id, 0),
    (v_o_c, v_q_id, 5),
    (v_o_d, v_q_id, 0),
    (v_o_e, v_q_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Pohon beringin melambangkan sila ketiga, Persatuan Indonesia.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 4)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 5 (TWK - Topik 4)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TWK', 4, 'Pancasila sebagai ideologi terbuka berarti ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Nilai dasarnya boleh diganti sesuai kebutuhan kelompok'),
    (v_o_b, v_q_id, 'B', 'Pancasila dapat ditafsirkan sepenuhnya sesuai kepentingan penguasa'),
    (v_o_c, v_q_id, 'C', 'Pancasila tidak boleh dijabarkan ke dalam peraturan'),
    (v_o_d, v_q_id, 'D', 'Nilai dasarnya tetap, tetapi penjabaran dan pelaksanaannya dapat disesuaikan dengan perkembangan zaman'),
    (v_o_e, v_q_id, 'E', 'Pancasila hanya berlaku bagi pegawai negeri');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 0),
    (v_o_b, v_q_id, 0),
    (v_o_c, v_q_id, 0),
    (v_o_d, v_q_id, 5),
    (v_o_e, v_q_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Ideologi terbuka: nilai dasar bersifat tetap, sedangkan nilai instrumental dan praksisnya dapat berkembang mengikuti zaman.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 5)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 6 (TWK - Topik 4)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TWK', 4, 'Hari Lahir Pancasila diperingati setiap tanggal ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', '17 Agustus'),
    (v_o_b, v_q_id, 'B', '18 Agustus'),
    (v_o_c, v_q_id, 'C', '28 Oktober'),
    (v_o_d, v_q_id, 'D', '22 Juni'),
    (v_o_e, v_q_id, 'E', '1 Juni');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 0),
    (v_o_b, v_q_id, 0),
    (v_o_c, v_q_id, 0),
    (v_o_d, v_q_id, 0),
    (v_o_e, v_q_id, 5);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Hari Lahir Pancasila ditetapkan 1 Juni, merujuk pidato Soekarno di sidang BPUPKI 1 Juni 1945.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 6)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 7 (TWK - Topik 4)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TWK', 4, 'UUD 1945 telah mengalami perubahan (amandemen) sebanyak ... kali pada tahun 1999-2002.', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', '2'),
    (v_o_b, v_q_id, 'B', '3'),
    (v_o_c, v_q_id, 'C', '4'),
    (v_o_d, v_q_id, 'D', '5'),
    (v_o_e, v_q_id, 'E', '6');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 0),
    (v_o_b, v_q_id, 0),
    (v_o_c, v_q_id, 5),
    (v_o_d, v_q_id, 0),
    (v_o_e, v_q_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'UUD 1945 diamandemen empat kali (1999, 2000, 2001, 2002).', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 7)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 8 (TWK - Topik 4)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TWK', 4, 'Menurut Pasal 1 ayat (2) UUD 1945, kedaulatan berada di tangan ... dan dilaksanakan menurut Undang-Undang Dasar.', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Presiden'),
    (v_o_b, v_q_id, 'B', 'MPR'),
    (v_o_c, v_q_id, 'C', 'DPR'),
    (v_o_d, v_q_id, 'D', 'Rakyat'),
    (v_o_e, v_q_id, 'E', 'Mahkamah Agung');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 0),
    (v_o_b, v_q_id, 0),
    (v_o_c, v_q_id, 0),
    (v_o_d, v_q_id, 5),
    (v_o_e, v_q_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Pasal 1 ayat (2): kedaulatan berada di tangan rakyat dan dilaksanakan menurut UUD.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 8)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 9 (TWK - Topik 4)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TWK', 4, 'Ketentuan bahwa Indonesia adalah negara hukum tercantum dalam UUD 1945 Pasal ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Pasal 1 ayat (1)'),
    (v_o_b, v_q_id, 'B', 'Pasal 1 ayat (2)'),
    (v_o_c, v_q_id, 'C', 'Pasal 1 ayat (3)'),
    (v_o_d, v_q_id, 'D', 'Pasal 2 ayat (1)'),
    (v_o_e, v_q_id, 'E', 'Pasal 3 ayat (1)');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 0),
    (v_o_b, v_q_id, 0),
    (v_o_c, v_q_id, 5),
    (v_o_d, v_q_id, 0),
    (v_o_e, v_q_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Pasal 1 ayat (3) UUD 1945: Negara Indonesia adalah negara hukum.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 9)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 10 (TWK - Topik 4)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TWK', 4, 'Prinsip bahwa perekonomian disusun sebagai usaha bersama berdasar asas kekeluargaan terdapat dalam Pasal ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Pasal 27'),
    (v_o_b, v_q_id, 'B', 'Pasal 29'),
    (v_o_c, v_q_id, 'C', 'Pasal 31'),
    (v_o_d, v_q_id, 'D', 'Pasal 33'),
    (v_o_e, v_q_id, 'E', 'Pasal 34');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 0),
    (v_o_b, v_q_id, 0),
    (v_o_c, v_q_id, 0),
    (v_o_d, v_q_id, 5),
    (v_o_e, v_q_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Pasal 33 ayat (1) UUD 1945 mengatur asas kekeluargaan dalam perekonomian.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 10)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 11 (TWK - Topik 4)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TWK', 4, 'Hak setiap warga negara untuk mendapat pendidikan diatur secara khusus dalam Pasal ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Pasal 27'),
    (v_o_b, v_q_id, 'B', 'Pasal 29'),
    (v_o_c, v_q_id, 'C', 'Pasal 30'),
    (v_o_d, v_q_id, 'D', 'Pasal 32'),
    (v_o_e, v_q_id, 'E', 'Pasal 31');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 0),
    (v_o_b, v_q_id, 0),
    (v_o_c, v_q_id, 0),
    (v_o_d, v_q_id, 0),
    (v_o_e, v_q_id, 5);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Pasal 31 ayat (1) UUD 1945: setiap warga negara berhak mendapat pendidikan.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 11)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 12 (TWK - Topik 4)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TWK', 4, 'Hak dan kewajiban warga negara ikut serta dalam usaha pertahanan dan keamanan negara diatur dalam Pasal ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Pasal 28'),
    (v_o_b, v_q_id, 'B', 'Pasal 29'),
    (v_o_c, v_q_id, 'C', 'Pasal 30'),
    (v_o_d, v_q_id, 'D', 'Pasal 31'),
    (v_o_e, v_q_id, 'E', 'Pasal 32');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 0),
    (v_o_b, v_q_id, 0),
    (v_o_c, v_q_id, 5),
    (v_o_d, v_q_id, 0),
    (v_o_e, v_q_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Pasal 30 UUD 1945 mengatur usaha pertahanan dan keamanan negara.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 12)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 13 (TWK - Topik 4)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TWK', 4, 'Lembaga negara yang berwenang menguji undang-undang terhadap UUD 1945 adalah ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Mahkamah Agung'),
    (v_o_b, v_q_id, 'B', 'Mahkamah Konstitusi'),
    (v_o_c, v_q_id, 'C', 'Komisi Yudisial'),
    (v_o_d, v_q_id, 'D', 'Badan Pemeriksa Keuangan'),
    (v_o_e, v_q_id, 'E', 'Dewan Perwakilan Daerah');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 0),
    (v_o_b, v_q_id, 5),
    (v_o_c, v_q_id, 0),
    (v_o_d, v_q_id, 0),
    (v_o_e, v_q_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Pengujian UU terhadap UUD 1945 adalah kewenangan Mahkamah Konstitusi.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 13)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 14 (TWK - Topik 4)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TWK', 4, 'Lembaga yang bertugas memeriksa pengelolaan dan tanggung jawab keuangan negara adalah ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Dewan Perwakilan Rakyat'),
    (v_o_b, v_q_id, 'B', 'Dewan Perwakilan Daerah'),
    (v_o_c, v_q_id, 'C', 'Mahkamah Agung'),
    (v_o_d, v_q_id, 'D', 'Komisi Yudisial'),
    (v_o_e, v_q_id, 'E', 'Badan Pemeriksa Keuangan (BPK)');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 0),
    (v_o_b, v_q_id, 0),
    (v_o_c, v_q_id, 0),
    (v_o_d, v_q_id, 0),
    (v_o_e, v_q_id, 5);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Pasal 23E UUD 1945 memberi tugas pemeriksaan keuangan negara kepada BPK.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 14)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 15 (TWK - Topik 4)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TWK', 4, 'Menurut UUD 1945 hasil amandemen, MPR terdiri atas anggota DPR dan anggota ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'DPD'),
    (v_o_b, v_q_id, 'B', 'DPRD'),
    (v_o_c, v_q_id, 'C', 'Mahkamah Konstitusi'),
    (v_o_d, v_q_id, 'D', 'Badan Pemeriksa Keuangan'),
    (v_o_e, v_q_id, 'E', 'Dewan Pertimbangan Presiden');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 5),
    (v_o_b, v_q_id, 0),
    (v_o_c, v_q_id, 0),
    (v_o_d, v_q_id, 0),
    (v_o_e, v_q_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Pasal 2 ayat (1): MPR terdiri atas anggota DPR dan anggota DPD.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 15)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 16 (TWK - Topik 4)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TWK', 4, 'Presiden dan Wakil Presiden memegang jabatan selama ... tahun dan dapat dipilih kembali dalam jabatan yang sama hanya untuk satu kali masa jabatan.', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', '4 tahun'),
    (v_o_b, v_q_id, 'B', '5 tahun'),
    (v_o_c, v_q_id, 'C', '6 tahun'),
    (v_o_d, v_q_id, 'D', '7 tahun'),
    (v_o_e, v_q_id, 'E', '10 tahun');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 0),
    (v_o_b, v_q_id, 5),
    (v_o_c, v_q_id, 0),
    (v_o_d, v_q_id, 0),
    (v_o_e, v_q_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Pasal 7 UUD 1945: masa jabatan lima tahun, dapat dipilih kembali satu kali.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 16)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 17 (TWK - Topik 4)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TWK', 4, 'Semboyan Bhinneka Tunggal Ika diambil dari kitab Sutasoma karya ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Mpu Prapanca'),
    (v_o_b, v_q_id, 'B', 'Mpu Tantular'),
    (v_o_c, v_q_id, 'C', 'Mpu Sindok'),
    (v_o_d, v_q_id, 'D', 'Mpu Kanwa'),
    (v_o_e, v_q_id, 'E', 'Mpu Gandring');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 0),
    (v_o_b, v_q_id, 5),
    (v_o_c, v_q_id, 0),
    (v_o_d, v_q_id, 0),
    (v_o_e, v_q_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Kitab Sutasoma ditulis Mpu Tantular pada masa Majapahit.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 17)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 18 (TWK - Topik 4)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TWK', 4, 'Urusan pemerintahan yang menjadi kewenangan absolut Pemerintah Pusat adalah ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Pengelolaan pasar daerah'),
    (v_o_b, v_q_id, 'B', 'Pelayanan kesehatan dasar'),
    (v_o_c, v_q_id, 'C', 'Politik luar negeri'),
    (v_o_d, v_q_id, 'D', 'Pengelolaan transportasi daerah'),
    (v_o_e, v_q_id, 'E', 'Pendidikan dasar');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 0),
    (v_o_b, v_q_id, 0),
    (v_o_c, v_q_id, 5),
    (v_o_d, v_q_id, 0),
    (v_o_e, v_q_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Urusan absolut pusat: politik luar negeri, pertahanan, keamanan, yustisi, moneter dan fiskal nasional, serta agama.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 18)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 19 (TWK - Topik 4)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TWK', 4, 'Menurut Pasal 1 ayat (1) UUD 1945, bentuk negara Indonesia adalah ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Federasi'),
    (v_o_b, v_q_id, 'B', 'Serikat'),
    (v_o_c, v_q_id, 'C', 'Monarki konstitusional'),
    (v_o_d, v_q_id, 'D', 'Kesatuan yang berbentuk republik'),
    (v_o_e, v_q_id, 'E', 'Persemakmuran');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 0),
    (v_o_b, v_q_id, 0),
    (v_o_c, v_q_id, 0),
    (v_o_d, v_q_id, 5),
    (v_o_e, v_q_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Pasal 1 ayat (1): Negara Indonesia ialah Negara Kesatuan yang berbentuk Republik.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 19)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 20 (TWK - Topik 1)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TWK', 1, 'Hasil utama Kongres Pemuda II pada 27-28 Oktober 1928 adalah ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Proklamasi Kemerdekaan'),
    (v_o_b, v_q_id, 'B', 'Piagam Jakarta'),
    (v_o_c, v_q_id, 'C', 'Dekrit Presiden'),
    (v_o_d, v_q_id, 'D', 'Trikora'),
    (v_o_e, v_q_id, 'E', 'Sumpah Pemuda');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 0),
    (v_o_b, v_q_id, 0),
    (v_o_c, v_q_id, 0),
    (v_o_d, v_q_id, 0),
    (v_o_e, v_q_id, 5);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Kongres Pemuda II melahirkan Sumpah Pemuda: satu tanah air, satu bangsa, satu bahasa.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 20)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 21 (TWK - Topik 1)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TWK', 1, 'Naskah proklamasi kemerdekaan yang dibacakan pada 17 Agustus 1945 diketik oleh ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Sayuti Melik'),
    (v_o_b, v_q_id, 'B', 'Ahmad Soebardjo'),
    (v_o_c, v_q_id, 'C', 'Sukarni'),
    (v_o_d, v_q_id, 'D', 'Wikana'),
    (v_o_e, v_q_id, 'E', 'Fatmawati');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 5),
    (v_o_b, v_q_id, 0),
    (v_o_c, v_q_id, 0),
    (v_o_d, v_q_id, 0),
    (v_o_e, v_q_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Teks proklamasi diketik oleh Sayuti Melik.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 21)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 22 (TWK - Topik 1)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TWK', 1, 'Golongan muda membawa Soekarno dan Hatta ke Rengasdengklok dengan tujuan ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Mendesak agar proklamasi segera dilaksanakan tanpa menunggu janji Jepang'),
    (v_o_b, v_q_id, 'B', 'Menyerahkan keduanya kepada Sekutu'),
    (v_o_c, v_q_id, 'C', 'Menyusun rumusan Pancasila'),
    (v_o_d, v_q_id, 'D', 'Membentuk PPKI'),
    (v_o_e, v_q_id, 'E', 'Melindungi keduanya dari wabah penyakit');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 5),
    (v_o_b, v_q_id, 0),
    (v_o_c, v_q_id, 0),
    (v_o_d, v_q_id, 0),
    (v_o_e, v_q_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Peristiwa Rengasdengklok bertujuan mendesak Soekarno-Hatta segera memproklamasikan kemerdekaan.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 22)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 23 (TWK - Topik 1)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TWK', 1, 'Hari Pahlawan 10 November diperingati untuk mengenang pertempuran di ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Ambarawa'),
    (v_o_b, v_q_id, 'B', 'Surabaya'),
    (v_o_c, v_q_id, 'C', 'Bandung'),
    (v_o_d, v_q_id, 'D', 'Medan'),
    (v_o_e, v_q_id, 'E', 'Makassar');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 0),
    (v_o_b, v_q_id, 5),
    (v_o_c, v_q_id, 0),
    (v_o_d, v_q_id, 0),
    (v_o_e, v_q_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Hari Pahlawan mengenang pertempuran 10 November 1945 di Surabaya.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 23)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 24 (TWK - Topik 1)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TWK', 1, 'Organisasi yang berdirinya pada 20 Mei 1908 dijadikan dasar Hari Kebangkitan Nasional adalah ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Sarekat Islam'),
    (v_o_b, v_q_id, 'B', 'Indische Partij'),
    (v_o_c, v_q_id, 'C', 'Budi Utomo'),
    (v_o_d, v_q_id, 'D', 'Taman Siswa'),
    (v_o_e, v_q_id, 'E', 'Perhimpunan Indonesia');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 0),
    (v_o_b, v_q_id, 0),
    (v_o_c, v_q_id, 5),
    (v_o_d, v_q_id, 0),
    (v_o_e, v_q_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Budi Utomo berdiri 20 Mei 1908.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 24)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 25 (TWK - Topik 1)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TWK', 1, 'Sikap yang mencerminkan nasionalisme dalam kehidupan sehari-hari adalah ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Menyebarkan berita yang belum terbukti untuk menyudutkan pemerintah'),
    (v_o_b, v_q_id, 'B', 'Membeli barang impor semata karena gengsi'),
    (v_o_c, v_q_id, 'C', 'Meremehkan bahasa daerah dan bahasa Indonesia'),
    (v_o_d, v_q_id, 'D', 'Mencintai produk dalam negeri dan menggunakan bahasa Indonesia dengan baik'),
    (v_o_e, v_q_id, 'E', 'Menolak bekerja sama dengan warga yang berbeda suku');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 0),
    (v_o_b, v_q_id, 0),
    (v_o_c, v_q_id, 0),
    (v_o_d, v_q_id, 5),
    (v_o_e, v_q_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Menghargai produk dan bahasa sendiri adalah wujud nasionalisme.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 25)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 26 (TWK - Topik 3)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TWK', 3, 'Bentuk bela negara yang paling tepat bagi PNS dalam tugas sehari-hari adalah ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Melaksanakan tugas dengan disiplin, jujur, dan melayani masyarakat secara profesional'),
    (v_o_b, v_q_id, 'B', 'Menjauhi pekerjaan yang berat'),
    (v_o_c, v_q_id, 'C', 'Menghindari kerja sama dengan instansi lain'),
    (v_o_d, v_q_id, 'D', 'Membatasi pelayanan hanya untuk kelompok tertentu'),
    (v_o_e, v_q_id, 'E', 'Menunggu perintah tanpa inisiatif');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 5),
    (v_o_b, v_q_id, 0),
    (v_o_c, v_q_id, 0),
    (v_o_d, v_q_id, 0),
    (v_o_e, v_q_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Bela negara bagi PNS diwujudkan lewat pelaksanaan tugas yang disiplin, jujur, dan profesional.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 26)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 27 (TWK - Topik 2)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TWK', 2, 'Perilaku yang mencerminkan integritas adalah ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Menerima hadiah dari pihak yang berurusan agar urusan lancar'),
    (v_o_b, v_q_id, 'B', 'Mengubah laporan agar terlihat berhasil'),
    (v_o_c, v_q_id, 'C', 'Bekerja sesuai aturan meskipun tidak diawasi'),
    (v_o_d, v_q_id, 'D', 'Mengikuti keputusan mayoritas tanpa mempertimbangkan aturan'),
    (v_o_e, v_q_id, 'E', 'Menyembunyikan kesalahan rekan agar solid');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 0),
    (v_o_b, v_q_id, 0),
    (v_o_c, v_q_id, 5),
    (v_o_d, v_q_id, 0),
    (v_o_e, v_q_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Integritas: konsisten bersikap jujur dan taat aturan, dengan atau tanpa pengawasan.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 27)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 28 (TWK - Topik 4)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TWK', 4, 'Menurut Pasal 28I ayat (1) UUD 1945, hak yang tidak dapat dikurangi dalam keadaan apa pun adalah ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Hak atas kepemilikan tanah'),
    (v_o_b, v_q_id, 'B', 'Hak berserikat'),
    (v_o_c, v_q_id, 'C', 'Hak memperoleh pendidikan tinggi'),
    (v_o_d, v_q_id, 'D', 'Hak untuk hidup'),
    (v_o_e, v_q_id, 'E', 'Hak memilih dalam pemilu');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 0),
    (v_o_b, v_q_id, 0),
    (v_o_c, v_q_id, 0),
    (v_o_d, v_q_id, 5),
    (v_o_e, v_q_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Hak untuk hidup termasuk hak yang tidak dapat dikurangi dalam keadaan apa pun menurut Pasal 28I ayat (1).', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 28)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 29 (TWK - Topik 4)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TWK', 4, 'Pasal 22E ayat (1) UUD 1945 menyatakan pemilihan umum dilaksanakan secara ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Langsung, umum, bebas, rahasia, jujur, dan adil'),
    (v_o_b, v_q_id, 'B', 'Terbuka, tertutup, jujur, dan adil'),
    (v_o_c, v_q_id, 'C', 'Langsung, tidak langsung, jujur, dan adil'),
    (v_o_d, v_q_id, 'D', 'Umum, terbatas, bebas, dan rahasia'),
    (v_o_e, v_q_id, 'E', 'Perwakilan, bebas, rahasia, dan adil');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 5),
    (v_o_b, v_q_id, 0),
    (v_o_c, v_q_id, 0),
    (v_o_d, v_q_id, 0),
    (v_o_e, v_q_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Asas pemilu: luber dan jurdil.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 29)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 30 (TWK - Topik 4)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TWK', 4, 'Kekuasaan kehakiman dilakukan oleh Mahkamah Agung dan badan peradilan di bawahnya serta oleh ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Komisi Pemberantasan Korupsi'),
    (v_o_b, v_q_id, 'B', 'Komisi Yudisial'),
    (v_o_c, v_q_id, 'C', 'Badan Pemeriksa Keuangan'),
    (v_o_d, v_q_id, 'D', 'Mahkamah Konstitusi'),
    (v_o_e, v_q_id, 'E', 'Kejaksaan Agung');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 0),
    (v_o_b, v_q_id, 0),
    (v_o_c, v_q_id, 0),
    (v_o_d, v_q_id, 5),
    (v_o_e, v_q_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Pasal 24 ayat (2) UUD 1945 menyebut MA, badan peradilan di bawahnya, dan MK.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 30)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 31 (TIU - Topik 7)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TIU', 7, 'Tentukan angka selanjutnya dari deret berikut: 37, 49, 61, 73, 85, ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', '109'),
    (v_o_b, v_q_id, 'B', '85'),
    (v_o_c, v_q_id, 'C', '97'),
    (v_o_d, v_q_id, 'D', '96'),
    (v_o_e, v_q_id, 'E', '98');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 0),
    (v_o_b, v_q_id, 0),
    (v_o_c, v_q_id, 5),
    (v_o_d, v_q_id, 0),
    (v_o_e, v_q_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Beda tiap suku tetap 12. Angka berikutnya = 85 + 12 = 97.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 31)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 32 (TIU - Topik 7)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TIU', 7, 'Tentukan angka selanjutnya dari deret berikut: 39, 45, 51, 57, 63, ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', '70'),
    (v_o_b, v_q_id, 'B', '69'),
    (v_o_c, v_q_id, 'C', '63'),
    (v_o_d, v_q_id, 'D', '68'),
    (v_o_e, v_q_id, 'E', '75');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 0),
    (v_o_b, v_q_id, 5),
    (v_o_c, v_q_id, 0),
    (v_o_d, v_q_id, 0),
    (v_o_e, v_q_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Beda tiap suku tetap 6. Angka berikutnya = 63 + 6 = 69.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 32)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 33 (TIU - Topik 7)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TIU', 7, 'Tentukan angka selanjutnya dari deret berikut: 36, 42, 48, 54, 60, ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', '60'),
    (v_o_b, v_q_id, 'B', '67'),
    (v_o_c, v_q_id, 'C', '65'),
    (v_o_d, v_q_id, 'D', '72'),
    (v_o_e, v_q_id, 'E', '66');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 0),
    (v_o_b, v_q_id, 0),
    (v_o_c, v_q_id, 0),
    (v_o_d, v_q_id, 0),
    (v_o_e, v_q_id, 5);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Beda tiap suku tetap 6. Angka berikutnya = 60 + 6 = 66.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 33)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 34 (TIU - Topik 7)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TIU', 7, 'Tentukan angka selanjutnya dari deret berikut: 5, 11, 17, 23, 29, ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', '34'),
    (v_o_b, v_q_id, 'B', '36'),
    (v_o_c, v_q_id, 'C', '35'),
    (v_o_d, v_q_id, 'D', '29'),
    (v_o_e, v_q_id, 'E', '41');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 0),
    (v_o_b, v_q_id, 0),
    (v_o_c, v_q_id, 5),
    (v_o_d, v_q_id, 0),
    (v_o_e, v_q_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Beda tiap suku tetap 6. Angka berikutnya = 29 + 6 = 35.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 34)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 35 (TIU - Topik 7)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TIU', 7, 'Tentukan angka selanjutnya dari deret berikut: 19, 31, 43, 55, 67, ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', '78'),
    (v_o_b, v_q_id, 'B', '79'),
    (v_o_c, v_q_id, 'C', '67'),
    (v_o_d, v_q_id, 'D', '80'),
    (v_o_e, v_q_id, 'E', '91');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 0),
    (v_o_b, v_q_id, 5),
    (v_o_c, v_q_id, 0),
    (v_o_d, v_q_id, 0),
    (v_o_e, v_q_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Beda tiap suku tetap 12. Angka berikutnya = 67 + 12 = 79.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 35)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 36 (TIU - Topik 7)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TIU', 7, 'Tentukan angka selanjutnya dari deret berikut: 5, 17, 29, 41, 53, ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', '66'),
    (v_o_b, v_q_id, 'B', '53'),
    (v_o_c, v_q_id, 'C', '65'),
    (v_o_d, v_q_id, 'D', '77'),
    (v_o_e, v_q_id, 'E', '64');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 0),
    (v_o_b, v_q_id, 0),
    (v_o_c, v_q_id, 5),
    (v_o_d, v_q_id, 0),
    (v_o_e, v_q_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Beda tiap suku tetap 12. Angka berikutnya = 53 + 12 = 65.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 36)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 37 (TIU - Topik 7)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TIU', 7, 'Tentukan angka selanjutnya dari deret berikut: 40, 48, 56, 64, 72, ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', '72'),
    (v_o_b, v_q_id, 'B', '81'),
    (v_o_c, v_q_id, 'C', '88'),
    (v_o_d, v_q_id, 'D', '80'),
    (v_o_e, v_q_id, 'E', '79');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 0),
    (v_o_b, v_q_id, 0),
    (v_o_c, v_q_id, 0),
    (v_o_d, v_q_id, 5),
    (v_o_e, v_q_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Beda tiap suku tetap 8. Angka berikutnya = 72 + 8 = 80.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 37)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 38 (TIU - Topik 7)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TIU', 7, 'Tentukan angka selanjutnya dari deret berikut: 40, 44, 48, 52, 56, ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', '61'),
    (v_o_b, v_q_id, 'B', '56'),
    (v_o_c, v_q_id, 'C', '59'),
    (v_o_d, v_q_id, 'D', '60'),
    (v_o_e, v_q_id, 'E', '64');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 0),
    (v_o_b, v_q_id, 0),
    (v_o_c, v_q_id, 0),
    (v_o_d, v_q_id, 5),
    (v_o_e, v_q_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Beda tiap suku tetap 4. Angka berikutnya = 56 + 4 = 60.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 38)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 39 (TIU - Topik 7)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TIU', 7, 'Tentukan angka selanjutnya dari deret berikut: 40, 50, 60, 70, 80, ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', '89'),
    (v_o_b, v_q_id, 'B', '100'),
    (v_o_c, v_q_id, 'C', '80'),
    (v_o_d, v_q_id, 'D', '91'),
    (v_o_e, v_q_id, 'E', '90');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 0),
    (v_o_b, v_q_id, 0),
    (v_o_c, v_q_id, 0),
    (v_o_d, v_q_id, 0),
    (v_o_e, v_q_id, 5);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Beda tiap suku tetap 10. Angka berikutnya = 80 + 10 = 90.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 39)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 40 (TIU - Topik 7)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TIU', 7, 'Tentukan angka selanjutnya dari deret berikut: 14, 18, 22, 26, 30, ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', '38'),
    (v_o_b, v_q_id, 'B', '30'),
    (v_o_c, v_q_id, 'C', '33'),
    (v_o_d, v_q_id, 'D', '35'),
    (v_o_e, v_q_id, 'E', '34');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 0),
    (v_o_b, v_q_id, 0),
    (v_o_c, v_q_id, 0),
    (v_o_d, v_q_id, 0),
    (v_o_e, v_q_id, 5);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Beda tiap suku tetap 4. Angka berikutnya = 30 + 4 = 34.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 40)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 41 (TIU - Topik 7)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TIU', 7, 'Tentukan angka selanjutnya dari deret berikut: 1, 7, 13, 19, 25, ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', '31'),
    (v_o_b, v_q_id, 'B', '37'),
    (v_o_c, v_q_id, 'C', '32'),
    (v_o_d, v_q_id, 'D', '30'),
    (v_o_e, v_q_id, 'E', '25');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 5),
    (v_o_b, v_q_id, 0),
    (v_o_c, v_q_id, 0),
    (v_o_d, v_q_id, 0),
    (v_o_e, v_q_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Beda tiap suku tetap 6. Angka berikutnya = 25 + 6 = 31.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 41)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 42 (TIU - Topik 7)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TIU', 7, 'Tentukan angka selanjutnya dari deret berikut: 37, 46, 55, 64, 73, ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', '81'),
    (v_o_b, v_q_id, 'B', '83'),
    (v_o_c, v_q_id, 'C', '91'),
    (v_o_d, v_q_id, 'D', '73'),
    (v_o_e, v_q_id, 'E', '82');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 0),
    (v_o_b, v_q_id, 0),
    (v_o_c, v_q_id, 0),
    (v_o_d, v_q_id, 0),
    (v_o_e, v_q_id, 5);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Beda tiap suku tetap 9. Angka berikutnya = 73 + 9 = 82.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 42)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 43 (TIU - Topik 7)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TIU', 7, 'Tentukan angka selanjutnya dari deret berikut: 1, 3, 5, 7, 9, ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', '12'),
    (v_o_b, v_q_id, 'B', '11'),
    (v_o_c, v_q_id, 'C', '9'),
    (v_o_d, v_q_id, 'D', '10'),
    (v_o_e, v_q_id, 'E', '13');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 0),
    (v_o_b, v_q_id, 5),
    (v_o_c, v_q_id, 0),
    (v_o_d, v_q_id, 0),
    (v_o_e, v_q_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Beda tiap suku tetap 2. Angka berikutnya = 9 + 2 = 11.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 43)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 44 (TIU - Topik 7)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TIU', 7, 'Tentukan angka selanjutnya dari deret berikut: 11, 20, 29, 38, 47, ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', '47'),
    (v_o_b, v_q_id, 'B', '56'),
    (v_o_c, v_q_id, 'C', '55'),
    (v_o_d, v_q_id, 'D', '65'),
    (v_o_e, v_q_id, 'E', '57');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 0),
    (v_o_b, v_q_id, 5),
    (v_o_c, v_q_id, 0),
    (v_o_d, v_q_id, 0),
    (v_o_e, v_q_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Beda tiap suku tetap 9. Angka berikutnya = 47 + 9 = 56.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 44)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 45 (TIU - Topik 7)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TIU', 7, 'Tentukan angka selanjutnya dari deret berikut: 29, 31, 33, 35, 37, ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', '40'),
    (v_o_b, v_q_id, 'B', '41'),
    (v_o_c, v_q_id, 'C', '37'),
    (v_o_d, v_q_id, 'D', '38'),
    (v_o_e, v_q_id, 'E', '39');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 0),
    (v_o_b, v_q_id, 0),
    (v_o_c, v_q_id, 0),
    (v_o_d, v_q_id, 0),
    (v_o_e, v_q_id, 5);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Beda tiap suku tetap 2. Angka berikutnya = 37 + 2 = 39.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 45)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 46 (TIU - Topik 7)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TIU', 7, 'Tentukan angka selanjutnya dari deret berikut: 22, 28, 34, 40, 46, ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', '53'),
    (v_o_b, v_q_id, 'B', '46'),
    (v_o_c, v_q_id, 'C', '58'),
    (v_o_d, v_q_id, 'D', '52'),
    (v_o_e, v_q_id, 'E', '51');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 0),
    (v_o_b, v_q_id, 0),
    (v_o_c, v_q_id, 0),
    (v_o_d, v_q_id, 5),
    (v_o_e, v_q_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Beda tiap suku tetap 6. Angka berikutnya = 46 + 6 = 52.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 46)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 47 (TIU - Topik 7)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TIU', 7, 'Tentukan angka selanjutnya dari deret berikut: 23, 28, 33, 38, 43, ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', '53'),
    (v_o_b, v_q_id, 'B', '49'),
    (v_o_c, v_q_id, 'C', '43'),
    (v_o_d, v_q_id, 'D', '48'),
    (v_o_e, v_q_id, 'E', '47');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 0),
    (v_o_b, v_q_id, 0),
    (v_o_c, v_q_id, 0),
    (v_o_d, v_q_id, 5),
    (v_o_e, v_q_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Beda tiap suku tetap 5. Angka berikutnya = 43 + 5 = 48.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 47)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 48 (TIU - Topik 7)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TIU', 7, 'Tentukan angka selanjutnya dari deret berikut: 14, 22, 30, 38, 46, ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', '62'),
    (v_o_b, v_q_id, 'B', '54'),
    (v_o_c, v_q_id, 'C', '55'),
    (v_o_d, v_q_id, 'D', '46'),
    (v_o_e, v_q_id, 'E', '53');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 0),
    (v_o_b, v_q_id, 5),
    (v_o_c, v_q_id, 0),
    (v_o_d, v_q_id, 0),
    (v_o_e, v_q_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Beda tiap suku tetap 8. Angka berikutnya = 46 + 8 = 54.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 48)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 49 (TIU - Topik 7)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TIU', 7, 'Tentukan angka selanjutnya dari deret berikut: 20, 30, 40, 50, 60, ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', '71'),
    (v_o_b, v_q_id, 'B', '60'),
    (v_o_c, v_q_id, 'C', '80'),
    (v_o_d, v_q_id, 'D', '70'),
    (v_o_e, v_q_id, 'E', '69');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 0),
    (v_o_b, v_q_id, 0),
    (v_o_c, v_q_id, 0),
    (v_o_d, v_q_id, 5),
    (v_o_e, v_q_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Beda tiap suku tetap 10. Angka berikutnya = 60 + 10 = 70.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 49)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 50 (TIU - Topik 7)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TIU', 7, 'Tentukan angka selanjutnya dari deret berikut: 40, 51, 62, 73, 84, ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', '94'),
    (v_o_b, v_q_id, 'B', '106'),
    (v_o_c, v_q_id, 'C', '84'),
    (v_o_d, v_q_id, 'D', '96'),
    (v_o_e, v_q_id, 'E', '95');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 0),
    (v_o_b, v_q_id, 0),
    (v_o_c, v_q_id, 0),
    (v_o_d, v_q_id, 0),
    (v_o_e, v_q_id, 5);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Beda tiap suku tetap 11. Angka berikutnya = 84 + 11 = 95.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 50)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 51 (TIU - Topik 7)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TIU', 7, 'Tentukan angka selanjutnya dari deret berikut: 17, 28, 39, 50, 61, ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', '83'),
    (v_o_b, v_q_id, 'B', '61'),
    (v_o_c, v_q_id, 'C', '73'),
    (v_o_d, v_q_id, 'D', '72'),
    (v_o_e, v_q_id, 'E', '71');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 0),
    (v_o_b, v_q_id, 0),
    (v_o_c, v_q_id, 0),
    (v_o_d, v_q_id, 5),
    (v_o_e, v_q_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Beda tiap suku tetap 11. Angka berikutnya = 61 + 11 = 72.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 51)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 52 (TIU - Topik 7)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TIU', 7, 'Tentukan angka selanjutnya dari deret berikut: 13, 23, 33, 43, 53, ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', '64'),
    (v_o_b, v_q_id, 'B', '53'),
    (v_o_c, v_q_id, 'C', '62'),
    (v_o_d, v_q_id, 'D', '63'),
    (v_o_e, v_q_id, 'E', '73');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 0),
    (v_o_b, v_q_id, 0),
    (v_o_c, v_q_id, 0),
    (v_o_d, v_q_id, 5),
    (v_o_e, v_q_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Beda tiap suku tetap 10. Angka berikutnya = 53 + 10 = 63.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 52)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 53 (TIU - Topik 7)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TIU', 7, 'Tentukan angka selanjutnya dari deret berikut: 18, 30, 42, 54, 66, ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', '77'),
    (v_o_b, v_q_id, 'B', '79'),
    (v_o_c, v_q_id, 'C', '78'),
    (v_o_d, v_q_id, 'D', '90'),
    (v_o_e, v_q_id, 'E', '66');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 0),
    (v_o_b, v_q_id, 0),
    (v_o_c, v_q_id, 5),
    (v_o_d, v_q_id, 0),
    (v_o_e, v_q_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Beda tiap suku tetap 12. Angka berikutnya = 66 + 12 = 78.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 53)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 54 (TIU - Topik 7)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TIU', 7, 'Tentukan angka selanjutnya dari deret berikut: 27, 39, 51, 63, 75, ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', '99'),
    (v_o_b, v_q_id, 'B', '75'),
    (v_o_c, v_q_id, 'C', '86'),
    (v_o_d, v_q_id, 'D', '88'),
    (v_o_e, v_q_id, 'E', '87');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 0),
    (v_o_b, v_q_id, 0),
    (v_o_c, v_q_id, 0),
    (v_o_d, v_q_id, 0),
    (v_o_e, v_q_id, 5);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Beda tiap suku tetap 12. Angka berikutnya = 75 + 12 = 87.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 54)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 55 (TIU - Topik 7)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TIU', 7, 'Tentukan angka selanjutnya dari deret berikut: 10, 17, 24, 31, 38, ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', '44'),
    (v_o_b, v_q_id, 'B', '52'),
    (v_o_c, v_q_id, 'C', '45'),
    (v_o_d, v_q_id, 'D', '46'),
    (v_o_e, v_q_id, 'E', '38');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 0),
    (v_o_b, v_q_id, 0),
    (v_o_c, v_q_id, 5),
    (v_o_d, v_q_id, 0),
    (v_o_e, v_q_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Beda tiap suku tetap 7. Angka berikutnya = 38 + 7 = 45.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 55)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 56 (TIU - Topik 7)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TIU', 7, 'Tentukan angka selanjutnya dari deret berikut: 9, 18, 36, 72, 144, ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', '290'),
    (v_o_b, v_q_id, 'B', '306'),
    (v_o_c, v_q_id, 'C', '432'),
    (v_o_d, v_q_id, 'D', '288'),
    (v_o_e, v_q_id, 'E', '286');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 0),
    (v_o_b, v_q_id, 0),
    (v_o_c, v_q_id, 0),
    (v_o_d, v_q_id, 5),
    (v_o_e, v_q_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Setiap suku dikalikan 2. Angka berikutnya = 144 x 2 = 288.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 56)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 57 (TIU - Topik 7)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TIU', 7, 'Tentukan angka selanjutnya dari deret berikut: 7, 14, 28, 56, 112, ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', '224'),
    (v_o_b, v_q_id, 'B', '238'),
    (v_o_c, v_q_id, 'C', '336'),
    (v_o_d, v_q_id, 'D', '226'),
    (v_o_e, v_q_id, 'E', '222');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 5),
    (v_o_b, v_q_id, 0),
    (v_o_c, v_q_id, 0),
    (v_o_d, v_q_id, 0),
    (v_o_e, v_q_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Setiap suku dikalikan 2. Angka berikutnya = 112 x 2 = 224.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 57)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 58 (TIU - Topik 7)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TIU', 7, 'Tentukan angka selanjutnya dari deret berikut: 2, 6, 18, 54, 162, ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', '486'),
    (v_o_b, v_q_id, 'B', '489'),
    (v_o_c, v_q_id, 'C', '483'),
    (v_o_d, v_q_id, 'D', '648'),
    (v_o_e, v_q_id, 'E', '492');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 5),
    (v_o_b, v_q_id, 0),
    (v_o_c, v_q_id, 0),
    (v_o_d, v_q_id, 0),
    (v_o_e, v_q_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Setiap suku dikalikan 3. Angka berikutnya = 162 x 3 = 486.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 58)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 59 (TIU - Topik 7)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TIU', 7, 'Tentukan angka selanjutnya dari deret berikut: 4, 12, 36, 108, 324, ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', '972'),
    (v_o_b, v_q_id, 'B', '975'),
    (v_o_c, v_q_id, 'C', '984'),
    (v_o_d, v_q_id, 'D', '1296'),
    (v_o_e, v_q_id, 'E', '969');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 5),
    (v_o_b, v_q_id, 0),
    (v_o_c, v_q_id, 0),
    (v_o_d, v_q_id, 0),
    (v_o_e, v_q_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Setiap suku dikalikan 3. Angka berikutnya = 324 x 3 = 972.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 59)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 60 (TIU - Topik 7)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TIU', 7, 'Tentukan angka selanjutnya dari deret berikut: 3, 12, 48, 192, 768, ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', '3840'),
    (v_o_b, v_q_id, 'B', '3084'),
    (v_o_c, v_q_id, 'C', '3076'),
    (v_o_d, v_q_id, 'D', '3068'),
    (v_o_e, v_q_id, 'E', '3072');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 0),
    (v_o_b, v_q_id, 0),
    (v_o_c, v_q_id, 0),
    (v_o_d, v_q_id, 0),
    (v_o_e, v_q_id, 5);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Setiap suku dikalikan 4. Angka berikutnya = 768 x 4 = 3072.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 60)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 61 (TIU - Topik 7)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TIU', 7, 'Tentukan angka selanjutnya dari deret berikut: 7, 21, 63, 189, 567, ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', '1698'),
    (v_o_b, v_q_id, 'B', '1722'),
    (v_o_c, v_q_id, 'C', '2268'),
    (v_o_d, v_q_id, 'D', '1701'),
    (v_o_e, v_q_id, 'E', '1704');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 0),
    (v_o_b, v_q_id, 0),
    (v_o_c, v_q_id, 0),
    (v_o_d, v_q_id, 5),
    (v_o_e, v_q_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Setiap suku dikalikan 3. Angka berikutnya = 567 x 3 = 1701.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 61)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 62 (TIU - Topik 7)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TIU', 7, 'Tentukan angka selanjutnya dari deret berikut: 7, 28, 112, 448, 1792, ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', '7172'),
    (v_o_b, v_q_id, 'B', '7164'),
    (v_o_c, v_q_id, 'C', '8960'),
    (v_o_d, v_q_id, 'D', '7196'),
    (v_o_e, v_q_id, 'E', '7168');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 0),
    (v_o_b, v_q_id, 0),
    (v_o_c, v_q_id, 0),
    (v_o_d, v_q_id, 0),
    (v_o_e, v_q_id, 5);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Setiap suku dikalikan 4. Angka berikutnya = 1792 x 4 = 7168.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 62)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 63 (TIU - Topik 7)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TIU', 7, 'Tentukan angka selanjutnya dari deret berikut: 6, 24, 96, 384, 1536, ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', '6148'),
    (v_o_b, v_q_id, 'B', '7680'),
    (v_o_c, v_q_id, 'C', '6168'),
    (v_o_d, v_q_id, 'D', '6144'),
    (v_o_e, v_q_id, 'E', '6140');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 0),
    (v_o_b, v_q_id, 0),
    (v_o_c, v_q_id, 0),
    (v_o_d, v_q_id, 5),
    (v_o_e, v_q_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Setiap suku dikalikan 4. Angka berikutnya = 1536 x 4 = 6144.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 63)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 64 (TIU - Topik 7)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TIU', 7, 'Tentukan angka selanjutnya dari deret berikut: 4, 16, 64, 256, 1024, ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', '4096'),
    (v_o_b, v_q_id, 'B', '4100'),
    (v_o_c, v_q_id, 'C', '5120'),
    (v_o_d, v_q_id, 'D', '4092'),
    (v_o_e, v_q_id, 'E', '4112');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 5),
    (v_o_b, v_q_id, 0),
    (v_o_c, v_q_id, 0),
    (v_o_d, v_q_id, 0),
    (v_o_e, v_q_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Setiap suku dikalikan 4. Angka berikutnya = 1024 x 4 = 4096.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 64)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 65 (TIU - Topik 7)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TIU', 7, 'Tentukan angka selanjutnya dari deret berikut: 3, 6, 12, 24, 48, ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', '94'),
    (v_o_b, v_q_id, 'B', '102'),
    (v_o_c, v_q_id, 'C', '144'),
    (v_o_d, v_q_id, 'D', '96'),
    (v_o_e, v_q_id, 'E', '98');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 0),
    (v_o_b, v_q_id, 0),
    (v_o_c, v_q_id, 0),
    (v_o_d, v_q_id, 5),
    (v_o_e, v_q_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Setiap suku dikalikan 2. Angka berikutnya = 48 x 2 = 96.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 65)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 66 (TKP - Topik 10)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TKP', 10, 'Anda petugas loket. Antrean panjang dan seorang warga marah karena menunggu lama. Sikap Anda ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Tetap bekerja tanpa menanggapi kemarahan warga'),
    (v_o_b, v_q_id, 'B', 'Membalas dengan nada tinggi agar warga diam'),
    (v_o_c, v_q_id, 'C', 'Meminta maaf, menjelaskan kendala, lalu mempercepat pelayanan tanpa melanggar prosedur'),
    (v_o_d, v_q_id, 'D', 'Meminta maaf dan meminta warga bersabar karena semua mendapat giliran'),
    (v_o_e, v_q_id, 'E', 'Meminta atasan menangani warga tersebut');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 2),
    (v_o_b, v_q_id, 1),
    (v_o_c, v_q_id, 5),
    (v_o_d, v_q_id, 4),
    (v_o_e, v_q_id, 3);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Skor 5 untuk jawaban: Meminta maaf, menjelaskan kendala, lalu mempercepat pelayanan tanpa melanggar prosedur. Skor 1-5 menilai kesesuaian sikap dengan pelayanan publik, integritas, dan profesionalisme.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 66)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 67 (TKP - Topik 10)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TKP', 10, 'Seorang warga menanyakan layanan yang bukan kewenangan unit Anda. Anda ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Menyarankan warga bertanya ke bagian informasi'),
    (v_o_b, v_q_id, 'B', 'Menolak melayani tanpa penjelasan'),
    (v_o_c, v_q_id, 'C', 'Mengatakan tidak tahu'),
    (v_o_d, v_q_id, 'D', 'Menjelaskan bahwa itu bukan kewenangan unit, lalu mengarahkan ke loket atau instansi yang tepat beserta persyaratannya'),
    (v_o_e, v_q_id, 'E', 'Memberi tahu instansi yang tepat tanpa penjelasan persyaratan');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 3),
    (v_o_b, v_q_id, 1),
    (v_o_c, v_q_id, 2),
    (v_o_d, v_q_id, 5),
    (v_o_e, v_q_id, 4);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Skor 5 untuk jawaban: Menjelaskan bahwa itu bukan kewenangan unit, lalu mengarahkan ke loket atau instansi yang tepat beserta persyaratannya. Skor 1-5 menilai kesesuaian sikap dengan pelayanan publik, integritas, dan profesionalisme.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 67)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 68 (TKP - Topik 10)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TKP', 10, 'Setelah Anda membantu urusannya, seorang warga menyodorkan uang sebagai tanda terima kasih. Anda ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Menerima dan menyimpannya untuk diri sendiri'),
    (v_o_b, v_q_id, 'B', 'Menerima dan membaginya dengan rekan satu unit'),
    (v_o_c, v_q_id, 'C', 'Menerima karena sulit menolak, lalu segera melaporkannya ke unit pengendali gratifikasi'),
    (v_o_d, v_q_id, 'D', 'Menolak tanpa memberi penjelasan apa pun'),
    (v_o_e, v_q_id, 'E', 'Menolak dengan sopan dan menjelaskan bahwa pelayanan tidak dipungut biaya serta tidak boleh menerima gratifikasi');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 1),
    (v_o_b, v_q_id, 2),
    (v_o_c, v_q_id, 4),
    (v_o_d, v_q_id, 3),
    (v_o_e, v_q_id, 5);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Skor 5 untuk jawaban: Menolak dengan sopan dan menjelaskan bahwa pelayanan tidak dipungut biaya serta tidak boleh menerima gratifikasi. Skor 1-5 menilai kesesuaian sikap dengan pelayanan publik, integritas, dan profesionalisme.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 68)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 69 (TKP - Topik 10)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TKP', 10, 'Sistem layanan online error saat warga mengurus berkas yang batas waktunya hari ini. Anda ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Menenangkan warga, mencatat keluhannya, menawarkan alternatif sesuai prosedur, dan melaporkan gangguan ke tim IT'),
    (v_o_b, v_q_id, 'B', 'Mengatakan bahwa gangguan sistem bukan urusan Anda'),
    (v_o_c, v_q_id, 'C', 'Mengabaikan keluhan warga'),
    (v_o_d, v_q_id, 'D', 'Melaporkan ke tim IT dan meminta warga menunggu'),
    (v_o_e, v_q_id, 'E', 'Meminta warga kembali keesokan harinya');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 5),
    (v_o_b, v_q_id, 2),
    (v_o_c, v_q_id, 1),
    (v_o_d, v_q_id, 4),
    (v_o_e, v_q_id, 3);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Skor 5 untuk jawaban: Menenangkan warga, mencatat keluhannya, menawarkan alternatif sesuai prosedur, dan melaporkan gangguan ke tim IT. Skor 1-5 menilai kesesuaian sikap dengan pelayanan publik, integritas, dan profesionalisme.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 69)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 70 (TKP - Topik 10)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TKP', 10, 'Seorang penyandang disabilitas kesulitan naik ke lantai dua tempat layanan berada. Anda ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Meminta ia pulang'),
    (v_o_b, v_q_id, 'B', 'Memindahkan layanan ke lantai dasar atau mendampinginya sesuai SOP hingga urusannya selesai'),
    (v_o_c, v_q_id, 'C', 'Menunjukkan jalur lift atau jalan yang bisa ditempuh'),
    (v_o_d, v_q_id, 'D', 'Meminta rekan membantu membawanya ke lantai dua'),
    (v_o_e, v_q_id, 'E', 'Meminta ia datang lain waktu bersama pendamping');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 1),
    (v_o_b, v_q_id, 5),
    (v_o_c, v_q_id, 3),
    (v_o_d, v_q_id, 4),
    (v_o_e, v_q_id, 2);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Skor 5 untuk jawaban: Memindahkan layanan ke lantai dasar atau mendampinginya sesuai SOP hingga urusannya selesai. Skor 1-5 menilai kesesuaian sikap dengan pelayanan publik, integritas, dan profesionalisme.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 70)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 71 (TKP - Topik 11)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TKP', 11, 'Anda dan rekan berbeda pendapat soal pembagian tugas dan suasana mulai memanas. Anda ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Mengajak berdiskusi dengan tenang untuk mencari kesepakatan sesuai kemampuan dan beban masing-masing, dan melibatkan atasan bila perlu'),
    (v_o_b, v_q_id, 'B', 'Diam dan mengerjakan bagian sendiri'),
    (v_o_c, v_q_id, 'C', 'Mengeluh kepada rekan lain'),
    (v_o_d, v_q_id, 'D', 'Menolak bekerja sama'),
    (v_o_e, v_q_id, 'E', 'Menyampaikan pendapat lalu mengikuti keputusan pimpinan');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 5),
    (v_o_b, v_q_id, 3),
    (v_o_c, v_q_id, 2),
    (v_o_d, v_q_id, 1),
    (v_o_e, v_q_id, 4);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Skor 5 untuk jawaban: Mengajak berdiskusi dengan tenang untuk mencari kesepakatan sesuai kemampuan dan beban masing-masing, dan melibatkan atasan bila perlu. Skor 1-5 menilai kesesuaian sikap dengan pelayanan publik, integritas, dan profesionalisme.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 71)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 72 (TKP - Topik 11)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TKP', 11, 'Rekan satu tim sering tidak mengerjakan bagiannya sehingga target tim terancam. Anda ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Mengerjakan bagiannya diam-diam'),
    (v_o_b, v_q_id, 'B', 'Menyindir rekan tersebut di depan tim'),
    (v_o_c, v_q_id, 'C', 'Membiarkan target tidak tercapai'),
    (v_o_d, v_q_id, 'D', 'Menawarkan bantuan tanpa menegur'),
    (v_o_e, v_q_id, 'E', 'Menegurnya secara pribadi dengan baik, menawarkan bantuan, dan melapor ke atasan bila tidak ada perubahan');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 3),
    (v_o_b, v_q_id, 2),
    (v_o_c, v_q_id, 1),
    (v_o_d, v_q_id, 4),
    (v_o_e, v_q_id, 5);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Skor 5 untuk jawaban: Menegurnya secara pribadi dengan baik, menawarkan bantuan, dan melapor ke atasan bila tidak ada perubahan. Skor 1-5 menilai kesesuaian sikap dengan pelayanan publik, integritas, dan profesionalisme.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 72)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 73 (TKP - Topik 11)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TKP', 11, 'Seorang rekan baru kesulitan beradaptasi dengan sistem kerja di unit Anda. Anda ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Menyarankannya membaca SOP sendiri'),
    (v_o_b, v_q_id, 'B', 'Menertawakan kesalahannya bersama rekan lain'),
    (v_o_c, v_q_id, 'C', 'Membiarkannya belajar sendiri'),
    (v_o_d, v_q_id, 'D', 'Mendampinginya dan membagikan panduan atau pengalaman kerja yang dibutuhkan'),
    (v_o_e, v_q_id, 'E', 'Menjawab pertanyaannya bila ia bertanya');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 3),
    (v_o_b, v_q_id, 1),
    (v_o_c, v_q_id, 2),
    (v_o_d, v_q_id, 5),
    (v_o_e, v_q_id, 4);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Skor 5 untuk jawaban: Mendampinginya dan membagikan panduan atau pengalaman kerja yang dibutuhkan. Skor 1-5 menilai kesesuaian sikap dengan pelayanan publik, integritas, dan profesionalisme.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 73)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 74 (TKP - Topik 11)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TKP', 11, 'Anda harus presentasi di rapat lintas unit, tetapi data dari unit lain belum lengkap. Anda ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Presentasi dengan data seadanya tanpa menyebut kekurangannya'),
    (v_o_b, v_q_id, 'B', 'Menghubungi unit terkait lalu menunggu sampai data lengkap'),
    (v_o_c, v_q_id, 'C', 'Meminta rapat ditunda tanpa mencoba melengkapi data'),
    (v_o_d, v_q_id, 'D', 'Mengarang data agar presentasi tampak lengkap'),
    (v_o_e, v_q_id, 'E', 'Menghubungi unit terkait untuk melengkapi data, dan bila belum lengkap, menyampaikan data yang ada secara jujur beserta kekurangannya');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 3),
    (v_o_b, v_q_id, 4),
    (v_o_c, v_q_id, 2),
    (v_o_d, v_q_id, 1),
    (v_o_e, v_q_id, 5);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Skor 5 untuk jawaban: Menghubungi unit terkait untuk melengkapi data, dan bila belum lengkap, menyampaikan data yang ada secara jujur beserta kekurangannya. Skor 1-5 menilai kesesuaian sikap dengan pelayanan publik, integritas, dan profesionalisme.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 74)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 75 (TKP - Topik 11)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TKP', 11, 'Anda mendengar rekan menyebarkan kabar yang belum tentu benar tentang rekan lain. Anda ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Mengingatkan agar tidak menyebarkan kabar yang belum jelas dan membantu mengklarifikasi kepada pihak terkait'),
    (v_o_b, v_q_id, 'B', 'Menyarankan rekan yang dibicarakan agar waspada'),
    (v_o_c, v_q_id, 'C', 'Mengingatkan rekan tersebut agar berhenti'),
    (v_o_d, v_q_id, 'D', 'Ikut menyebarkan kabar tersebut'),
    (v_o_e, v_q_id, 'E', 'Membiarkannya karena bukan urusan Anda');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 5),
    (v_o_b, v_q_id, 3),
    (v_o_c, v_q_id, 4),
    (v_o_d, v_q_id, 1),
    (v_o_e, v_q_id, 2);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Skor 5 untuk jawaban: Mengingatkan agar tidak menyebarkan kabar yang belum jelas dan membantu mengklarifikasi kepada pihak terkait. Skor 1-5 menilai kesesuaian sikap dengan pelayanan publik, integritas, dan profesionalisme.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 75)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 76 (TKP - Topik 12)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TKP', 12, 'Seorang rekan menjalankan ibadah pada jam istirahat dan kegiatannya bersamaan dengan jadwal makan siang tim. Anda ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Menyindir rekan tersebut'),
    (v_o_b, v_q_id, 'B', 'Menunggu hingga rekan selesai tanpa berkomentar'),
    (v_o_c, v_q_id, 'C', 'Meminta rekan mempercepat ibadahnya'),
    (v_o_d, v_q_id, 'D', 'Makan siang tanpa memedulikan rekan'),
    (v_o_e, v_q_id, 'E', 'Menghormati dan menyesuaikan jadwal agar tidak mengganggu ibadah rekan');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 1),
    (v_o_b, v_q_id, 4),
    (v_o_c, v_q_id, 3),
    (v_o_d, v_q_id, 2),
    (v_o_e, v_q_id, 5);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Skor 5 untuk jawaban: Menghormati dan menyesuaikan jadwal agar tidak mengganggu ibadah rekan. Skor 1-5 menilai kesesuaian sikap dengan pelayanan publik, integritas, dan profesionalisme.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 76)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 77 (TKP - Topik 12)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TKP', 12, 'Seorang rekan bercanda menyinggung suku rekan lain yang tampak tersinggung. Anda ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Ikut tertawa'),
    (v_o_b, v_q_id, 'B', 'Menegur rekan dengan sopan bahwa candaan itu dapat menyinggung, lalu menemui rekan yang tersinggung untuk menenangkan'),
    (v_o_c, v_q_id, 'C', 'Menegur rekan tersebut setelah suasana reda'),
    (v_o_d, v_q_id, 'D', 'Mengalihkan pembicaraan'),
    (v_o_e, v_q_id, 'E', 'Diam saja');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 1),
    (v_o_b, v_q_id, 5),
    (v_o_c, v_q_id, 4),
    (v_o_d, v_q_id, 3),
    (v_o_e, v_q_id, 2);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Skor 5 untuk jawaban: Menegur rekan dengan sopan bahwa candaan itu dapat menyinggung, lalu menemui rekan yang tersinggung untuk menenangkan. Skor 1-5 menilai kesesuaian sikap dengan pelayanan publik, integritas, dan profesionalisme.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 77)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 78 (TKP - Topik 12)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TKP', 12, 'Anda ditugaskan di daerah yang adatnya berbeda dan warga menyambut dengan tradisi yang belum Anda kenal. Anda ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Menganggap tradisi itu ketinggalan zaman'),
    (v_o_b, v_q_id, 'B', 'Hadir sebentar dan segera pergi'),
    (v_o_c, v_q_id, 'C', 'Mengikuti tanpa bertanya'),
    (v_o_d, v_q_id, 'D', 'Menolak karena belum mengerti'),
    (v_o_e, v_q_id, 'E', 'Mengikuti dengan hormat dan bertanya kepada tokoh setempat untuk memahami maknanya');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 1),
    (v_o_b, v_q_id, 3),
    (v_o_c, v_q_id, 4),
    (v_o_d, v_q_id, 2),
    (v_o_e, v_q_id, 5);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Skor 5 untuk jawaban: Mengikuti dengan hormat dan bertanya kepada tokoh setempat untuk memahami maknanya. Skor 1-5 menilai kesesuaian sikap dengan pelayanan publik, integritas, dan profesionalisme.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 78)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 79 (TKP - Topik 12)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TKP', 12, 'Di grup WhatsApp kantor beredar pesan bernada SARA yang provokatif. Anda ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Keluar dari grup'),
    (v_o_b, v_q_id, 'B', 'Tidak meneruskan, mengingatkan anggota dengan sopan, dan melaporkan sesuai aturan'),
    (v_o_c, v_q_id, 'C', 'Tidak meneruskan dan meminta admin menghapus pesan'),
    (v_o_d, v_q_id, 'D', 'Membiarkan saja'),
    (v_o_e, v_q_id, 'E', 'Meneruskan pesan ke grup lain');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 3),
    (v_o_b, v_q_id, 5),
    (v_o_c, v_q_id, 4),
    (v_o_d, v_q_id, 2),
    (v_o_e, v_q_id, 1);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Skor 5 untuk jawaban: Tidak meneruskan, mengingatkan anggota dengan sopan, dan melaporkan sesuai aturan. Skor 1-5 menilai kesesuaian sikap dengan pelayanan publik, integritas, dan profesionalisme.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 79)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 80 (TKP - Topik 12)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TKP', 12, 'Warga desa menolak program pemerintah karena bertentangan dengan kebiasaan setempat. Anda ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Meninggalkan desa tersebut'),
    (v_o_b, v_q_id, 'B', 'Melaporkan penolakan kepada atasan tanpa upaya lain'),
    (v_o_c, v_q_id, 'C', 'Melakukan pendekatan dialogis dengan tokoh masyarakat dan menjelaskan manfaat program sambil menghormati kebiasaan setempat'),
    (v_o_d, v_q_id, 'D', 'Menjelaskan manfaat program kepada warga secara umum'),
    (v_o_e, v_q_id, 'E', 'Memaksa warga mengikuti program');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 1),
    (v_o_b, v_q_id, 3),
    (v_o_c, v_q_id, 5),
    (v_o_d, v_q_id, 4),
    (v_o_e, v_q_id, 2);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Skor 5 untuk jawaban: Melakukan pendekatan dialogis dengan tokoh masyarakat dan menjelaskan manfaat program sambil menghormati kebiasaan setempat. Skor 1-5 menilai kesesuaian sikap dengan pelayanan publik, integritas, dan profesionalisme.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 80)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 81 (TKP - Topik 13)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TKP', 13, 'Anda menerima email berisi tautan yang meminta data login akun kantor. Anda ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Tidak mengeklik tautan, melaporkannya ke tim keamanan informasi, lalu menghapus email'),
    (v_o_b, v_q_id, 'B', 'Mengeklik tautan tetapi tidak mengisi data'),
    (v_o_c, v_q_id, 'C', 'Menanyakan kepada rekan apakah email itu asli'),
    (v_o_d, v_q_id, 'D', 'Tidak mengeklik tautan dan menghapus email'),
    (v_o_e, v_q_id, 'E', 'Mengisi data login sesuai permintaan');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 5),
    (v_o_b, v_q_id, 2),
    (v_o_c, v_q_id, 3),
    (v_o_d, v_q_id, 4),
    (v_o_e, v_q_id, 1);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Skor 5 untuk jawaban: Tidak mengeklik tautan, melaporkannya ke tim keamanan informasi, lalu menghapus email. Skor 1-5 menilai kesesuaian sikap dengan pelayanan publik, integritas, dan profesionalisme.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 81)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 82 (TKP - Topik 13)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TKP', 13, 'Kantor mewajibkan aplikasi baru yang belum Anda kuasai. Anda ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Meminta rekan mengerjakan tugas yang memakai aplikasi tersebut'),
    (v_o_b, v_q_id, 'B', 'Tetap memakai cara lama'),
    (v_o_c, v_q_id, 'C', 'Mempelajarinya sedikit demi sedikit saat dibutuhkan'),
    (v_o_d, v_q_id, 'D', 'Menolak memakai aplikasi baru'),
    (v_o_e, v_q_id, 'E', 'Mempelajari panduan atau pelatihan dan bertanya kepada yang menguasai sampai terampil');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 3),
    (v_o_b, v_q_id, 2),
    (v_o_c, v_q_id, 4),
    (v_o_d, v_q_id, 1),
    (v_o_e, v_q_id, 5);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Skor 5 untuk jawaban: Mempelajari panduan atau pelatihan dan bertanya kepada yang menguasai sampai terampil. Skor 1-5 menilai kesesuaian sikap dengan pelayanan publik, integritas, dan profesionalisme.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 82)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 83 (TKP - Topik 13)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TKP', 13, 'Anda menemukan dokumen berisi data pribadi warga tercecer di meja rekan yang pulang. Anda ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Menyebarkan isinya kepada rekan lain'),
    (v_o_b, v_q_id, 'B', 'Mengamankan dokumen, mengembalikannya kepada pemiliknya atau melapor ke atasan agar tidak disalahgunakan'),
    (v_o_c, v_q_id, 'C', 'Memotret dokumen untuk berjaga-jaga'),
    (v_o_d, v_q_id, 'D', 'Membiarkan dokumen karena bukan milik Anda'),
    (v_o_e, v_q_id, 'E', 'Menyimpan dokumen di laci Anda sampai rekan datang');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 1),
    (v_o_b, v_q_id, 5),
    (v_o_c, v_q_id, 2),
    (v_o_d, v_q_id, 3),
    (v_o_e, v_q_id, 4);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Skor 5 untuk jawaban: Mengamankan dokumen, mengembalikannya kepada pemiliknya atau melapor ke atasan agar tidak disalahgunakan. Skor 1-5 menilai kesesuaian sikap dengan pelayanan publik, integritas, dan profesionalisme.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 83)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 84 (TKP - Topik 13)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TKP', 13, 'Rekan menyarankan menyimpan dokumen rahasia kantor di penyimpanan awan pribadi agar mudah diakses. Anda ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Setuju dan segera memindahkan semua dokumen'),
    (v_o_b, v_q_id, 'B', 'Menyimpannya di dua tempat sekaligus'),
    (v_o_c, v_q_id, 'C', 'Menolak tanpa menjelaskan alasan'),
    (v_o_d, v_q_id, 'D', 'Mencoba dahulu dengan dokumen yang tidak terlalu rahasia'),
    (v_o_e, v_q_id, 'E', 'Menolak dan tetap memakai sarana resmi sesuai kebijakan, sambil mengingatkan risikonya');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 1),
    (v_o_b, v_q_id, 2),
    (v_o_c, v_q_id, 4),
    (v_o_d, v_q_id, 3),
    (v_o_e, v_q_id, 5);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Skor 5 untuk jawaban: Menolak dan tetap memakai sarana resmi sesuai kebijakan, sambil mengingatkan risikonya. Skor 1-5 menilai kesesuaian sikap dengan pelayanan publik, integritas, dan profesionalisme.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 84)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 85 (TKP - Topik 13)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TKP', 13, 'Anda diminta menyusun laporan dari data yang sangat banyak dengan tenggat dekat. Anda ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Meminta perpanjangan tenggat tanpa mulai mengerjakan'),
    (v_o_b, v_q_id, 'B', 'Membagi pekerjaan ke rekan tanpa koordinasi'),
    (v_o_c, v_q_id, 'C', 'Mengerjakan manual dengan menambah jam kerja'),
    (v_o_d, v_q_id, 'D', 'Mengabaikan sebagian data agar cepat selesai'),
    (v_o_e, v_q_id, 'E', 'Memanfaatkan perangkat lunak pengolah data untuk mengotomatisasi pekerjaan lalu memeriksa hasilnya');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 2),
    (v_o_b, v_q_id, 3),
    (v_o_c, v_q_id, 4),
    (v_o_d, v_q_id, 1),
    (v_o_e, v_q_id, 5);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Skor 5 untuk jawaban: Memanfaatkan perangkat lunak pengolah data untuk mengotomatisasi pekerjaan lalu memeriksa hasilnya. Skor 1-5 menilai kesesuaian sikap dengan pelayanan publik, integritas, dan profesionalisme.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 85)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 86 (TKP - Topik 14)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TKP', 14, 'Atasan memberi perintah yang menurut Anda bertentangan dengan peraturan. Anda ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Melaksanakan tanpa bertanya'),
    (v_o_b, v_q_id, 'B', 'Menanyakan dasar aturan perintah tersebut'),
    (v_o_c, v_q_id, 'C', 'Melaksanakan sambil mencatat bahwa itu perintah atasan'),
    (v_o_d, v_q_id, 'D', 'Menolak mentah-mentah di depan rekan'),
    (v_o_e, v_q_id, 'E', 'Menyampaikan dengan sopan bahwa perintah itu bertentangan dengan aturan dan menawarkan alternatif yang sesuai aturan');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 2),
    (v_o_b, v_q_id, 4),
    (v_o_c, v_q_id, 3),
    (v_o_d, v_q_id, 1),
    (v_o_e, v_q_id, 5);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Skor 5 untuk jawaban: Menyampaikan dengan sopan bahwa perintah itu bertentangan dengan aturan dan menawarkan alternatif yang sesuai aturan. Skor 1-5 menilai kesesuaian sikap dengan pelayanan publik, integritas, dan profesionalisme.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 86)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 87 (TKP - Topik 14)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TKP', 14, 'Anda menyadari ada kesalahan data pada laporan yang sudah dikirim ke pimpinan. Anda ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Menunggu sampai ada yang menyadari kesalahannya'),
    (v_o_b, v_q_id, 'B', 'Memperbaiki data dan mengirim revisi tanpa memberi tahu atasan'),
    (v_o_c, v_q_id, 'C', 'Segera melapor ke atasan, memperbaiki data, dan mengirim laporan revisi'),
    (v_o_d, v_q_id, 'D', 'Menyembunyikan kesalahan tersebut'),
    (v_o_e, v_q_id, 'E', 'Menyalahkan sumber data');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 3),
    (v_o_b, v_q_id, 4),
    (v_o_c, v_q_id, 5),
    (v_o_d, v_q_id, 1),
    (v_o_e, v_q_id, 2);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Skor 5 untuk jawaban: Segera melapor ke atasan, memperbaiki data, dan mengirim laporan revisi. Skor 1-5 menilai kesesuaian sikap dengan pelayanan publik, integritas, dan profesionalisme.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 87)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 88 (TKP - Topik 14)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TKP', 14, 'Pekerjaan menumpuk menjelang tenggat dan rekan mengajak Anda pulang lebih awal. Anda ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Pulang dan meminta perpanjangan tenggat esok hari'),
    (v_o_b, v_q_id, 'B', 'Menolak ajakan dan menyelesaikan pekerjaan sampai larut'),
    (v_o_c, v_q_id, 'C', 'Menyelesaikan separuh lalu pulang'),
    (v_o_d, v_q_id, 'D', 'Pulang bersama rekan tanpa memberi kabar'),
    (v_o_e, v_q_id, 'E', 'Menyelesaikan pekerjaan prioritas lebih dulu, mengatur waktu, dan meminta bantuan bila perlu');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 2),
    (v_o_b, v_q_id, 4),
    (v_o_c, v_q_id, 3),
    (v_o_d, v_q_id, 1),
    (v_o_e, v_q_id, 5);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Skor 5 untuk jawaban: Menyelesaikan pekerjaan prioritas lebih dulu, mengatur waktu, dan meminta bantuan bila perlu. Skor 1-5 menilai kesesuaian sikap dengan pelayanan publik, integritas, dan profesionalisme.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 88)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 89 (TKP - Topik 14)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TKP', 14, 'Vendor yang sedang mengikuti pengadaan di unit Anda menawarkan proyek pribadi berimbalan besar. Anda ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Menolak tanpa melaporkan'),
    (v_o_b, v_q_id, 'B', 'Menerima dengan syarat tidak memengaruhi hasil pengadaan'),
    (v_o_c, v_q_id, 'C', 'Menolak karena ada konflik kepentingan dan melaporkannya kepada atasan atau unit pengawas'),
    (v_o_d, v_q_id, 'D', 'Menerima dan membantu vendor dalam pengadaan'),
    (v_o_e, v_q_id, 'E', 'Menunda jawaban sampai pengadaan selesai');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 4),
    (v_o_b, v_q_id, 2),
    (v_o_c, v_q_id, 5),
    (v_o_d, v_q_id, 1),
    (v_o_e, v_q_id, 3);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Skor 5 untuk jawaban: Menolak karena ada konflik kepentingan dan melaporkannya kepada atasan atau unit pengawas. Skor 1-5 menilai kesesuaian sikap dengan pelayanan publik, integritas, dan profesionalisme.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 89)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 90 (TKP - Topik 14)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TKP', 14, 'Atasan mengkritik hasil kerja Anda di depan rekan-rekan. Anda ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Diam dan mengerjakan ulang tanpa bertanya'),
    (v_o_b, v_q_id, 'B', 'Menerima kritik, mengevaluasi diri, memperbaiki pekerjaan, lalu menanyakan masukan lebih rinci secara pribadi'),
    (v_o_c, v_q_id, 'C', 'Mengeluhkan atasan kepada rekan lain'),
    (v_o_d, v_q_id, 'D', 'Membela diri di depan rekan-rekan'),
    (v_o_e, v_q_id, 'E', 'Menerima kritik dan memperbaiki pekerjaan');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 3),
    (v_o_b, v_q_id, 5),
    (v_o_c, v_q_id, 1),
    (v_o_d, v_q_id, 2),
    (v_o_e, v_q_id, 4);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Skor 5 untuk jawaban: Menerima kritik, mengevaluasi diri, memperbaiki pekerjaan, lalu menanyakan masukan lebih rinci secara pribadi. Skor 1-5 menilai kesesuaian sikap dengan pelayanan publik, integritas, dan profesionalisme.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 90)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 91 (TKP - Topik 14)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TKP', 14, 'Anda diminta menggantikan rekan yang cuti dengan tugas yang belum pernah Anda kerjakan. Anda ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Menolak karena bukan tugas Anda'),
    (v_o_b, v_q_id, 'B', 'Mempelajari tugasnya, bertanya kepada rekan atau atasan, lalu mengerjakannya sebaik mungkin'),
    (v_o_c, v_q_id, 'C', 'Menunggu rekan kembali dari cuti'),
    (v_o_d, v_q_id, 'D', 'Mengerjakan sebisanya berdasarkan catatan rekan'),
    (v_o_e, v_q_id, 'E', 'Mengerjakan asal selesai tanpa memeriksa');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 2),
    (v_o_b, v_q_id, 5),
    (v_o_c, v_q_id, 3),
    (v_o_d, v_q_id, 4),
    (v_o_e, v_q_id, 1);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Skor 5 untuk jawaban: Mempelajari tugasnya, bertanya kepada rekan atau atasan, lalu mengerjakannya sebaik mungkin. Skor 1-5 menilai kesesuaian sikap dengan pelayanan publik, integritas, dan profesionalisme.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 91)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 92 (TKP - Topik 15)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TKP', 15, 'Teman Anda mengajak ke kelompok yang menganggap Pancasila dan pemerintah sebagai musuh yang harus dilawan dengan kekerasan. Anda ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Menolak ajakan dan menjauhi teman tersebut'),
    (v_o_b, v_q_id, 'B', 'Bergabung dengan kelompok tersebut'),
    (v_o_c, v_q_id, 'C', 'Menolak ajakan tanpa memberi alasan'),
    (v_o_d, v_q_id, 'D', 'Menolak ajakan, menyampaikan pandangan Anda dengan argumen, dan melapor ke pihak berwenang bila ada indikasi kekerasan'),
    (v_o_e, v_q_id, 'E', 'Ikut hadir sekali untuk melihat saja');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 4),
    (v_o_b, v_q_id, 1),
    (v_o_c, v_q_id, 3),
    (v_o_d, v_q_id, 5),
    (v_o_e, v_q_id, 2);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Skor 5 untuk jawaban: Menolak ajakan, menyampaikan pandangan Anda dengan argumen, dan melapor ke pihak berwenang bila ada indikasi kekerasan. Skor 1-5 menilai kesesuaian sikap dengan pelayanan publik, integritas, dan profesionalisme.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 92)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 93 (TKP - Topik 15)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TKP', 15, 'Di media sosial Anda menemukan konten yang mengajak membenci kelompok tertentu. Anda ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Tidak menyebarkan dan melaporkan konten ke platform'),
    (v_o_b, v_q_id, 'B', 'Membalas dengan komentar kasar'),
    (v_o_c, v_q_id, 'C', 'Membagikan ulang konten tersebut'),
    (v_o_d, v_q_id, 'D', 'Tidak menyebarkannya, melaporkan konten ke platform, dan mengedukasi orang di sekitar Anda'),
    (v_o_e, v_q_id, 'E', 'Mengabaikannya saja');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 4),
    (v_o_b, v_q_id, 2),
    (v_o_c, v_q_id, 1),
    (v_o_d, v_q_id, 5),
    (v_o_e, v_q_id, 3);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Skor 5 untuk jawaban: Tidak menyebarkannya, melaporkan konten ke platform, dan mengedukasi orang di sekitar Anda. Skor 1-5 menilai kesesuaian sikap dengan pelayanan publik, integritas, dan profesionalisme.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 93)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 94 (TKP - Topik 15)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TKP', 15, 'Rekan kerja menolak mengikuti upacara bendera tanpa alasan jelas dan mengajak orang lain ikut menolak. Anda ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Membiarkannya karena itu urusan pribadinya'),
    (v_o_b, v_q_id, 'B', 'Ikut tidak mengikuti upacara'),
    (v_o_c, v_q_id, 'C', 'Mengingatkan pentingnya upacara sebagai penghormatan kepada negara dan melapor ke atasan bila ajakan berlanjut'),
    (v_o_d, v_q_id, 'D', 'Mengingatkan rekan tersebut secara pribadi'),
    (v_o_e, v_q_id, 'E', 'Tetap mengikuti upacara tanpa menanggapi');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 2),
    (v_o_b, v_q_id, 1),
    (v_o_c, v_q_id, 5),
    (v_o_d, v_q_id, 4),
    (v_o_e, v_q_id, 3);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Skor 5 untuk jawaban: Mengingatkan pentingnya upacara sebagai penghormatan kepada negara dan melapor ke atasan bila ajakan berlanjut. Skor 1-5 menilai kesesuaian sikap dengan pelayanan publik, integritas, dan profesionalisme.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 94)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 95 (TKP - Topik 15)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TKP', 15, 'Warga di lingkungan Anda membahas isu yang belum jelas kebenarannya dan memecah belah warga. Anda ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Menyebarkan isu tersebut ke warga lain'),
    (v_o_b, v_q_id, 'B', 'Menunggu isu mereda dengan sendirinya'),
    (v_o_c, v_q_id, 'C', 'Ikut membahas tanpa memeriksa kebenarannya'),
    (v_o_d, v_q_id, 'D', 'Memeriksa kebenarannya dari sumber resmi lalu meluruskan dengan sopan'),
    (v_o_e, v_q_id, 'E', 'Meminta warga tidak menyebarkan isu tersebut');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 1),
    (v_o_b, v_q_id, 3),
    (v_o_c, v_q_id, 2),
    (v_o_d, v_q_id, 5),
    (v_o_e, v_q_id, 4);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Skor 5 untuk jawaban: Memeriksa kebenarannya dari sumber resmi lalu meluruskan dengan sopan. Skor 1-5 menilai kesesuaian sikap dengan pelayanan publik, integritas, dan profesionalisme.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 95)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 96 (TKP - Topik 10)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TKP', 10, 'Saat Anda bertugas di loket pelayanan Kantor Pelayanan Terpadu Satu Pintu, datang seorang pemohon lanjut usia yang mengeluhkan persyaratan administrasi yang menurutnya berbelit-belit dan memakan waktu. Sikap Anda yang paling tepat adalah ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Mengarahkan warga tersebut ke bagian pengaduan masyarakat agar dilayani oleh petugas khusus'),
    (v_o_b, v_q_id, 'B', 'Meminta warga tersebut tenang dan menjelaskan persyaratan yang harus dipenuhi sesuai daftar di papan pengumuman'),
    (v_o_c, v_q_id, 'C', 'Mendengarkan keluhannya dengan empati, menjelaskan dasar aturan persyaratan secara jelas dan sopan, serta membantunya melengkapi berkas sesuai prosedur resmi'),
    (v_o_d, v_q_id, 'D', 'Tetap memproses berkas seadanya tanpa banyak bicara agar antrean berikutnya tidak tertunda'),
    (v_o_e, v_q_id, 'E', 'Menegur warga tersebut karena menghambat antrean dan memintanya pulang jika berkas belum lengkap');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 3),
    (v_o_b, v_q_id, 4),
    (v_o_c, v_q_id, 5),
    (v_o_d, v_q_id, 2),
    (v_o_e, v_q_id, 1);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Aspek Pelayanan Publik: Pilihan dengan skor tertinggi (5) adalah ''Mendengarkan keluhannya dengan empati, menjelaskan dasar aturan persyaratan secara jelas dan sopan, serta membantunya melengkapi berkas sesuai prosedur resmi'' karena menunjukkan sikap proaktif, solutif, berintegritas, dan sesuai dengan core values ASN BerAKHLAK.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 96)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 97 (TKP - Topik 11)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TKP', 11, 'Unit kerja Anda di Kantor Wilayah Kementerian Hukum dan HAM ditugaskan melaksanakan proyek lintas sektoral bersama perguruan tinggi negeri setempat, namun terdapat perbedaan standar pelaporan yang menghambat sinkronisasi data. Sikap Anda adalah ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Tetap menggunakan format unit sendiri karena sudah terbiasa dan meminta pihak perguruan tinggi negeri setempat yang menyesuaikan diri'),
    (v_o_b, v_q_id, 'B', 'Menunda pengiriman data sampai pihak perguruan tinggi negeri setempat bersedia mengikuti format standar dari unit Anda'),
    (v_o_c, v_q_id, 'C', 'Menginisiasi rapat koordinasi bersama perwakilan perguruan tinggi negeri setempat untuk menyepakati format jembatan (standar bersama) yang mengakomodasi regulasi kedua pihak'),
    (v_o_d, v_q_id, 'D', 'Mempelajari format pelaporan dari perguruan tinggi negeri setempat lalu menyesuaikan sebagian data unit Anda agar proyek tetap berjalan'),
    (v_o_e, v_q_id, 'E', 'Melaporkan perbedaan tersebut kepada pimpinan agar pimpinan yang memutuskan format mana yang dipakai');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 2),
    (v_o_b, v_q_id, 1),
    (v_o_c, v_q_id, 5),
    (v_o_d, v_q_id, 4),
    (v_o_e, v_q_id, 3);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Aspek Jejaring Kerja: Pilihan dengan skor tertinggi (5) adalah ''Menginisiasi rapat koordinasi bersama perwakilan perguruan tinggi negeri setempat untuk menyepakati format jembatan (standar bersama) yang mengakomodasi regulasi kedua pihak'' karena menunjukkan sikap proaktif, solutif, berintegritas, dan sesuai dengan core values ASN BerAKHLAK.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 97)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 98 (TKP - Topik 12)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TKP', 12, 'Anda baru saja dipindahtugaskan ke Kantor Pelayanan Perbendaharaan Negara di wilayah yang masyarakatnya memiliki tradisi adat dan bahasa lokal yang sangat berbeda dengan daerah asal Anda. Sikap Anda adalah ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Menghormati adat istiadat setempat dan bertanya kepada rekan kerja asli daerah tersebut apabila ada hal yang belum dipahami'),
    (v_o_b, v_q_id, 'B', 'Bersikap biasa saja dan fokus menyelesaikan pekerjaan di dalam kantor sesuai aturan kedinasan'),
    (v_o_c, v_q_id, 'C', 'Mengajukan permohonan mutasi kembali ke daerah asal karena merasa sulit menyesuaikan diri dengan budaya setempat'),
    (v_o_d, v_q_id, 'D', 'Aktif mempelajari nilai budaya dan sapaan bahasa lokal setempat, menghormati kearifan lokal, serta berbaur secara santun demi mendukung efektivitas pelayanan'),
    (v_o_e, v_q_id, 'E', 'Hanya bergaul dengan sesama pegawai pendatang yang memiliki latar belakang budaya serupa');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 4),
    (v_o_b, v_q_id, 3),
    (v_o_c, v_q_id, 1),
    (v_o_d, v_q_id, 5),
    (v_o_e, v_q_id, 2);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Aspek Sosial Budaya: Pilihan dengan skor tertinggi (5) adalah ''Aktif mempelajari nilai budaya dan sapaan bahasa lokal setempat, menghormati kearifan lokal, serta berbaur secara santun demi mendukung efektivitas pelayanan'' karena menunjukkan sikap proaktif, solutif, berintegritas, dan sesuai dengan core values ASN BerAKHLAK.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 98)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 99 (TKP - Topik 13)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TKP', 13, 'Instansi Anda di Balai Besar Pelatihan Vokasi baru saja menerapkan sistem informasi manajemen berbasis digital untuk menggantikan pelaporan manual, sementara beberapa pegawai senior kesulitan menggunakannya. Sikap Anda ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Menguasai sistem baru tersebut dengan cepat, membuat panduan ringkas yang mudah dipahami, dan berinisiatif mendampingi rekan senior agar transformasi digital berjalan lancar'),
    (v_o_b, v_q_id, 'B', 'Fokus mengoperasikan sistem tersebut untuk menyelesaikan tugas pribadi Anda tepat waktu'),
    (v_o_c, v_q_id, 'C', 'Mempelajari fitur-fitur sistem baru hingga mahir dan siap membantu rekan kerja apabila mereka meminta bantuan'),
    (v_o_d, v_q_id, 'D', 'Ikut mengeluhkan kerumitan sistem baru karena menambah beban adaptasi di unit kerja'),
    (v_o_e, v_q_id, 'E', 'Tetap membuat catatan manual sebagai cadangan utama karena ragu rekan lain bisa memakai sistem baru');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 5),
    (v_o_b, v_q_id, 3),
    (v_o_c, v_q_id, 4),
    (v_o_d, v_q_id, 1),
    (v_o_e, v_q_id, 2);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Aspek TIK: Pilihan dengan skor tertinggi (5) adalah ''Menguasai sistem baru tersebut dengan cepat, membuat panduan ringkas yang mudah dipahami, dan berinisiatif mendampingi rekan senior agar transformasi digital berjalan lancar'' karena menunjukkan sikap proaktif, solutif, berintegritas, dan sesuai dengan core values ASN BerAKHLAK.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 99)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 100 (TKP - Topik 14)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TKP', 14, 'Anda sedang menyelesaikan laporan krusial di Badan Perencanaan Pembangunan Daerah yang harus diserahkan sore ini, namun secara mendadak pimpinan menugaskan Anda mewakili unit dalam rapat penting bersama divisi teknologi informasi pusat. Sikap Anda ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Menghadiri rapat dan membiarkan laporan diserahkan melewati tenggat waktu yang ditentukan'),
    (v_o_b, v_q_id, 'B', 'Menolak tugas menghadiri rapat karena merasa bukan tanggung jawab utama Anda hari itu'),
    (v_o_c, v_q_id, 'C', 'Meminta izin kepada pimpinan untuk menyelesaikan laporan terlebih dahulu dan menyusul ke ruang rapat terlambat'),
    (v_o_d, v_q_id, 'D', 'Memetakan prioritas dengan cepat, mendelegasikan/berkoordinasi dengan rekan tepercaya untuk finalisasi teknis laporan di bawah supervisi Anda, serta menghadiri rapat dengan persiapan matang'),
    (v_o_e, v_q_id, 'E', 'Menyelesaikan laporan secepat mungkin sebelum jam rapat dimulai meskipun harus bekerja ekstra ketat');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 2),
    (v_o_b, v_q_id, 1),
    (v_o_c, v_q_id, 3),
    (v_o_d, v_q_id, 5),
    (v_o_e, v_q_id, 4);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Aspek Profesionalisme: Pilihan dengan skor tertinggi (5) adalah ''Memetakan prioritas dengan cepat, mendelegasikan/berkoordinasi dengan rekan tepercaya untuk finalisasi teknis laporan di bawah supervisi Anda, serta menghadiri rapat dengan persiapan matang'' karena menunjukkan sikap proaktif, solutif, berintegritas, dan sesuai dengan core values ASN BerAKHLAK.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 100)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 101 (TKP - Topik 15)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TKP', 15, 'Di lingkungan kerja Rumah Sakit Umum Pusat, Anda mendapati seorang pegawai baru sering membagikan tautan artikel dan video yang mendiskreditkan ideologi Pancasila serta mengajak menolak konstitusi negara. Sikap Anda ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Melaporkan langsung kepada atasan tanpa berbicara terlebih dahulu dengan pegawai yang bersangkutan'),
    (v_o_b, v_q_id, 'B', 'Menolak narasi tersebut, melakukan pendekatan dialogis yang santun untuk meluruskan pemahaman kebangsaan, serta melaporkan temuan secara berjenjang kepada atasan/pejabat berwenang sesuai mekanisme pembinaan ASN'),
    (v_o_c, v_q_id, 'C', 'Ikut meneruskan tautan tersebut ke grup lain tanpa memverifikasi dampaknya terhadap keutuhan berbangsa'),
    (v_o_d, v_q_id, 'D', 'Menegur pegawai tersebut secara pribadi agar tidak menyebarkan konten yang bertentangan dengan sumpah jabatan ASN'),
    (v_o_e, v_q_id, 'E', 'Mengabaikan pesan-pesan tersebut selama pegawai itu masih mengerjakan tugas teknis kantornya');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 3),
    (v_o_b, v_q_id, 5),
    (v_o_c, v_q_id, 1),
    (v_o_d, v_q_id, 4),
    (v_o_e, v_q_id, 2);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Aspek Anti Radikalisme: Pilihan dengan skor tertinggi (5) adalah ''Menolak narasi tersebut, melakukan pendekatan dialogis yang santun untuk meluruskan pemahaman kebangsaan, serta melaporkan temuan secara berjenjang kepada atasan/pejabat berwenang sesuai mekanisme pembinaan ASN'' karena menunjukkan sikap proaktif, solutif, berintegritas, dan sesuai dengan core values ASN BerAKHLAK.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 101)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 102 (TKP - Topik 10)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TKP', 10, 'Menjelang jam istirahat siang di Dinas Pendidikan dan Kebudayaan, masih terdapat seorang mahasiswa peneliti yang baru tiba dari daerah terpencil untuk mengurus dokumen penting yang mendesak. Tindakan Anda adalah ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Menutup loket tepat waktu karena jam istirahat adalah hak pegawai dan meminta warga datang besok pagi'),
    (v_o_b, v_q_id, 'B', 'Menunda waktu istirahat sejenak untuk melayani warga tersebut hingga tuntas sesuai SOP agar ia tidak perlu bolak-balik dari tempat jauh'),
    (v_o_c, v_q_id, 'C', 'berkoordinasi dengan rekan piket pengganti agar dokumen warga tersebut segera diproses tanpa harus menunggu lama'),
    (v_o_d, v_q_id, 'D', 'Meminta warga tersebut menunggu dengan sopan di ruang tunggu sampai jam istirahat selesai'),
    (v_o_e, v_q_id, 'E', 'Menerima berkasnya terlebih dahulu lalu memintanya kembali keesokan harinya untuk mengambil hasil');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 1),
    (v_o_b, v_q_id, 5),
    (v_o_c, v_q_id, 4),
    (v_o_d, v_q_id, 3),
    (v_o_e, v_q_id, 2);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Aspek Pelayanan Publik: Pilihan dengan skor tertinggi (5) adalah ''Menunda waktu istirahat sejenak untuk melayani warga tersebut hingga tuntas sesuai SOP agar ia tidak perlu bolak-balik dari tempat jauh'' karena menunjukkan sikap proaktif, solutif, berintegritas, dan sesuai dengan core values ASN BerAKHLAK.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 102)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 103 (TKP - Topik 11)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TKP', 11, 'Anda tergabung dalam tim gugus tugas di Dinas Kependudukan dan Pencatatan Sipil bersama rekan dari tim auditor internal yang memiliki gaya komunikasi sangat lugas dan terkadang terkesan mendominasi diskusi. Respons Anda adalah ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Mengikuti alur diskusinya selama tujuannya baik bagi pencapaian target tim gugus tugas'),
    (v_o_b, v_q_id, 'B', 'Menolak satu kelompok lagi dengannya karena merasa gaya komunikasinya tidak nyaman bagi tim'),
    (v_o_c, v_q_id, 'C', 'Mengurangi bicara di dalam rapat dan hanya mengerjakan tugas yang menjadi porsi bagian Anda saja'),
    (v_o_d, v_q_id, 'D', 'Menghargai keterbukaannya, tetap menyimak poin-poin substantif yang disampaikan, dan mengemukakan gagasan secara objektif berbasis data untuk memperkaya keputusan tim'),
    (v_o_e, v_q_id, 'E', 'Menyampaikan pendapat Anda secara tertulis melalui ketua tim agar tidak terjadi perdebatan langsung di ruang rapat');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 4),
    (v_o_b, v_q_id, 1),
    (v_o_c, v_q_id, 2),
    (v_o_d, v_q_id, 5),
    (v_o_e, v_q_id, 3);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Aspek Jejaring Kerja: Pilihan dengan skor tertinggi (5) adalah ''Menghargai keterbukaannya, tetap menyimak poin-poin substantif yang disampaikan, dan mengemukakan gagasan secara objektif berbasis data untuk memperkaya keputusan tim'' karena menunjukkan sikap proaktif, solutif, berintegritas, dan sesuai dengan core values ASN BerAKHLAK.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 103)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 104 (TKP - Topik 12)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TKP', 12, 'Saat rapat persiapan kegiatan di Badan Kepegawaian Daerah, muncul usulan konsumsi dan jadwal acara yang kurang memperhatikan kebutuhan rekan kerja dari latar belakang agama/kepercayaan tertentu. Tindakan Anda ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Mengingatkan panitia secara santun agar menyesuaikan jadwal untuk waktu ibadah serta menyediakan pilihan konsumsi yang inklusif bagi seluruh pegawai'),
    (v_o_b, v_q_id, 'B', 'Menyarankan kepada ketua panitia agar menanyakan preferensi masing-masing peserta rapat terlebih dahulu'),
    (v_o_c, v_q_id, 'C', 'Diam saja karena Anda bukan ketua panitia penyelenggara acara tersebut'),
    (v_o_d, v_q_id, 'D', 'Mengikuti keputusan mayoritas anggota rapat sambil berharap rekan yang bersangkutan memakluminya'),
    (v_o_e, v_q_id, 'E', 'Menganggap hal tersebut sepele dan meminta semua pegawai menyesuaikan diri tanpa terkecuali');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 5),
    (v_o_b, v_q_id, 4),
    (v_o_c, v_q_id, 2),
    (v_o_d, v_q_id, 3),
    (v_o_e, v_q_id, 1);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Aspek Sosial Budaya: Pilihan dengan skor tertinggi (5) adalah ''Mengingatkan panitia secara santun agar menyesuaikan jadwal untuk waktu ibadah serta menyediakan pilihan konsumsi yang inklusif bagi seluruh pegawai'' karena menunjukkan sikap proaktif, solutif, berintegritas, dan sesuai dengan core values ASN BerAKHLAK.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 104)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 105 (TKP - Topik 13)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TKP', 13, 'Saat mengolah basis data warga penyandang disabilitas fisik di komputer Sekretariat Daerah Kabupaten, muncul notifikasi pembaruan keamanan sistem dan peringatan adanya upaya akses mencurigakan dari jaringan luar. Tindakan Anda ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Membagikan tangkapan layar peringatan internal tersebut ke media sosial pribadi untuk bertanya kepada warganet'),
    (v_o_b, v_q_id, 'B', 'Menutup jendela peringatan tersebut agar tidak mengganggu layar kerja yang sedang dibuka'),
    (v_o_c, v_q_id, 'C', 'Mengganti kata sandi akun Anda sendiri lalu melanjutkan pekerjaan seperti biasa'),
    (v_o_d, v_q_id, 'D', 'Segera mengamankan akses data, memutus koneksi yang mencurigakan sesuai protokol siber, menjalankan pembaruan keamanan resmi, dan melapor ke tim CSIRT/IT instansi'),
    (v_o_e, v_q_id, 'E', 'Melaporkan peringatan tersebut kepada tim IT instansi dan menunggu mereka melakukan pemeriksaan');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 1),
    (v_o_b, v_q_id, 2),
    (v_o_c, v_q_id, 3),
    (v_o_d, v_q_id, 5),
    (v_o_e, v_q_id, 4);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Aspek TIK: Pilihan dengan skor tertinggi (5) adalah ''Segera mengamankan akses data, memutus koneksi yang mencurigakan sesuai protokol siber, menjalankan pembaruan keamanan resmi, dan melapor ke tim CSIRT/IT instansi'' karena menunjukkan sikap proaktif, solutif, berintegritas, dan sesuai dengan core values ASN BerAKHLAK.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 105)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 106 (TKP - Topik 14)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TKP', 14, 'Dalam evaluasi triwulanan di Kantor Pertanahan (BPN), program pelayanan kepada perwakilan masyarakat desa yang Anda koordinatori dinilai belum mencapai target indikator kinerja utama (IKU). Respons Anda ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Mempelajari catatan evaluasi pimpinan dan berkomitmen bekerja lebih giat pada triwulan berikutnya'),
    (v_o_b, v_q_id, 'B', 'Menerima hasil evaluasi secara terbuka, melakukan analisis akar masalah berbasis data, dan menyusun rencana aksi perbaikan yang terukur bersama tim'),
    (v_o_c, v_q_id, 'C', 'Merasa kecewa karena sudah bekerja keras namun hasilnya masih dinilai kurang maksimal'),
    (v_o_d, v_q_id, 'D', 'Menyalahkan anggota tim dan pihak instansi vertikal terkait yang dianggap kurang mendukung pelaksanaan program'),
    (v_o_e, v_q_id, 'E', 'Menjelaskan kepada pimpinan mengenai berbagai kendala eksternal di lapangan yang menyebabkan target meleset');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 4),
    (v_o_b, v_q_id, 5),
    (v_o_c, v_q_id, 2),
    (v_o_d, v_q_id, 1),
    (v_o_e, v_q_id, 3);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Aspek Profesionalisme: Pilihan dengan skor tertinggi (5) adalah ''Menerima hasil evaluasi secara terbuka, melakukan analisis akar masalah berbasis data, dan menyusun rencana aksi perbaikan yang terukur bersama tim'' karena menunjukkan sikap proaktif, solutif, berintegritas, dan sesuai dengan core values ASN BerAKHLAK.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 106)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 107 (TKP - Topik 15)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TKP', 15, 'Saat berinteraksi dengan tokoh pemuda setempat dalam forum kemasyarakatan yang difasilitasi Inspektorat Jenderal Kementerian, muncul provokasi dari oknum tertentu yang menyalahkan kelompok minoritas atas masalah ekonomi daerah. Tindakan Anda ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Membiarkan perdebatan panas berlangsung karena menganggap itu bagian dari kebebasan berpendapat'),
    (v_o_b, v_q_id, 'B', 'Mengingatkan peserta forum agar fokus membahas agenda utama kegiatan dan menghindari ujaran kebencian'),
    (v_o_c, v_q_id, 'C', 'Menenangkan suasana secara bijak, memaparkan data objektif terkait permasalahan ekonomi, serta mengajak warga menjaga persatuan dan tidak terprovokasi isu sektarian'),
    (v_o_d, v_q_id, 'D', 'Diam saja dan segera menutup acara lebih cepat dari jadwal semula'),
    (v_o_e, v_q_id, 'E', 'Meminta aparat keamanan atau tokoh setempat untuk menghentikan pembicaraan oknum tersebut');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 1),
    (v_o_b, v_q_id, 4),
    (v_o_c, v_q_id, 5),
    (v_o_d, v_q_id, 2),
    (v_o_e, v_q_id, 3);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Aspek Anti Radikalisme: Pilihan dengan skor tertinggi (5) adalah ''Menenangkan suasana secara bijak, memaparkan data objektif terkait permasalahan ekonomi, serta mengajak warga menjaga persatuan dan tidak terprovokasi isu sektarian'' karena menunjukkan sikap proaktif, solutif, berintegritas, dan sesuai dengan core values ASN BerAKHLAK.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 107)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 108 (TKP - Topik 10)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TKP', 10, 'Di Kantor Pelayanan Pajak Pratama, Anda mendapati sistem antrean elektronik mengalami gangguan teknis sementara ruang tunggu sudah dipenuhi ibu rumah tangga yang membawa balita. Langkah yang Anda ambil adalah ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Menunggu instruksi dari kepala seksi sebelum mengambil tindakan apa pun di loket'),
    (v_o_b, v_q_id, 'B', 'Segera mengumumkan kendala secara sopan kepada warga, menerapkan sistem antrean manual yang tertib sebagai solusi sementara, dan berkoordinasi dengan teknisi IT'),
    (v_o_c, v_q_id, 'C', 'Menghentikan seluruh pelayanan sampai sistem antrean elektronik kembali normal sepenuhnya'),
    (v_o_d, v_q_id, 'D', 'Memanggil warga satu per satu seingat urutan kedatangan sambil menunggu teknisi datang'),
    (v_o_e, v_q_id, 'E', 'Melaporkan kerusakan ke bagian teknisi dan meminta para warga bersabar menunggu perbaikan sistem');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 2),
    (v_o_b, v_q_id, 5),
    (v_o_c, v_q_id, 1),
    (v_o_d, v_q_id, 3),
    (v_o_e, v_q_id, 4);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Aspek Pelayanan Publik: Pilihan dengan skor tertinggi (5) adalah ''Segera mengumumkan kendala secara sopan kepada warga, menerapkan sistem antrean manual yang tertib sebagai solusi sementara, dan berkoordinasi dengan teknisi IT'' karena menunjukkan sikap proaktif, solutif, berintegritas, dan sesuai dengan core values ASN BerAKHLAK.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 108)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 109 (TKP - Topik 11)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TKP', 11, 'Dalam penyusunan program kolaborasi di Kantor Kementerian Agama Kabupaten, rekan dari lembaga layanan publik mitra terlambat menyerahkan draf modul yang menjadi prasyarat tahapan kerja Anda. Apa yang Anda lakukan?', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Mengingatkan rekan tersebut dengan sopan mengenai batas waktu pengumpulan draf agar jadwal tidak mundur'),
    (v_o_b, v_q_id, 'B', 'Menghubungi rekan tersebut secara komunikatif untuk menanyakan kendalanya, menawarkan bantuan teknis pada bagian yang bisa dipercepat, dan menyusun langkah mitigasi jadwal'),
    (v_o_c, v_q_id, 'C', 'Melaporkan keterlambatan rekan tersebut langsung kepada atasan agar diberikan teguran'),
    (v_o_d, v_q_id, 'D', 'Mengerjakan bagian lain terlebih dahulu sambil menunggu rekan tersebut menyelesaikan draf modulnya'),
    (v_o_e, v_q_id, 'E', 'Membiarkan pekerjaan terhenti karena keterlambatan tersebut sepenuhnya merupakan kesalahan pihak lembaga layanan publik mitra');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 4),
    (v_o_b, v_q_id, 5),
    (v_o_c, v_q_id, 2),
    (v_o_d, v_q_id, 3),
    (v_o_e, v_q_id, 1);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Aspek Jejaring Kerja: Pilihan dengan skor tertinggi (5) adalah ''Menghubungi rekan tersebut secara komunikatif untuk menanyakan kendalanya, menawarkan bantuan teknis pada bagian yang bisa dipercepat, dan menyusun langkah mitigasi jadwal'' karena menunjukkan sikap proaktif, solutif, berintegritas, dan sesuai dengan core values ASN BerAKHLAK.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 109)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

  -- Soal No. 110 (TKP - Topik 12)
  v_q_id := gen_random_uuid();
  v_o_a := gen_random_uuid(); v_o_b := gen_random_uuid(); v_o_c := gen_random_uuid(); v_o_d := gen_random_uuid(); v_o_e := gen_random_uuid();
  INSERT INTO questions (id, subtest, topic_id, body_md, status) VALUES (v_q_id, 'TKP', 12, 'Dalam kegiatan sosialisasi program Kantor Imigrasi Kelas I kepada mahasiswa peneliti, terjadi kesalahpahaman akibat perbedaan istilah bahasa daerah dan kebiasaan komunikasi. Langkah Anda adalah ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (v_o_a, v_q_id, 'A', 'Mengklarifikasi maksud pernyataan Anda menggunakan bahasa Indonesia yang lebih sederhana dan perlahan'),
    (v_o_b, v_q_id, 'B', 'Menyalahkan warga karena salah menangkap maksud penjelasan resmi dari petugas'),
    (v_o_c, v_q_id, 'C', 'Meminta maaf dengan rendah hati, melibatkan tokoh masyarakat atau rekan lokal untuk membantu menjembatani komunikasi, dan menyederhanakan penjelasan secara santun'),
    (v_o_d, v_q_id, 'D', 'Meminta rekan kerja yang berasal dari daerah tersebut untuk mengambil alih seluruh jalannya sosialisasi'),
    (v_o_e, v_q_id, 'E', 'Mengakhiri sesi tanya jawab lebih cepat agar kesalahpahaman tidak semakin meluas');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (v_o_a, v_q_id, 4),
    (v_o_b, v_q_id, 1),
    (v_o_c, v_q_id, 5),
    (v_o_d, v_q_id, 3),
    (v_o_e, v_q_id, 2);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES (v_q_id, 'Aspek Sosial Budaya: Pilihan dengan skor tertinggi (5) adalah ''Meminta maaf dengan rendah hati, melibatkan tokoh masyarakat atau rekan lokal untuk membantu menjembatani komunikasi, dan menyederhanakan penjelasan secara santun'' karena menunjukkan sikap proaktif, solutif, berintegritas, dan sesuai dengan core values ASN BerAKHLAK.', 'Trik Cepat: Pahami kata kunci inti dan eliminasi opsi yang menyimpang.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (v_pkg_id, v_q_id, 110)
    ON CONFLICT (package_id, question_number) DO UPDATE SET question_id = v_q_id;

END $$;
