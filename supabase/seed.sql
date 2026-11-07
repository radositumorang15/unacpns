-- ============================================================================
-- Seed Data: Sample Soal SKD (TWK, TIU, TKP) untuk Tryout Akbar #1
-- ============================================================================

DO $$
DECLARE
  pkg_id uuid := '11111111-1111-1111-1111-111111111111';
  q1_id uuid := gen_random_uuid();
  q2_id uuid := gen_random_uuid();
  q3_id uuid := gen_random_uuid();
  q4_id uuid := gen_random_uuid();
  q5_id uuid := gen_random_uuid();
  q6_id uuid := gen_random_uuid();
  q7_id uuid := gen_random_uuid();
  q8_id uuid := gen_random_uuid();
  q9_id uuid := gen_random_uuid();
  q10_id uuid := gen_random_uuid();

  -- Options IDs
  o1_a uuid := gen_random_uuid(); o1_b uuid := gen_random_uuid(); o1_c uuid := gen_random_uuid(); o1_d uuid := gen_random_uuid(); o1_e uuid := gen_random_uuid();
  o2_a uuid := gen_random_uuid(); o2_b uuid := gen_random_uuid(); o2_c uuid := gen_random_uuid(); o2_d uuid := gen_random_uuid(); o2_e uuid := gen_random_uuid();
  o3_a uuid := gen_random_uuid(); o3_b uuid := gen_random_uuid(); o3_c uuid := gen_random_uuid(); o3_d uuid := gen_random_uuid(); o3_e uuid := gen_random_uuid();
  o4_a uuid := gen_random_uuid(); o4_b uuid := gen_random_uuid(); o4_c uuid := gen_random_uuid(); o4_d uuid := gen_random_uuid(); o4_e uuid := gen_random_uuid();
  o5_a uuid := gen_random_uuid(); o5_b uuid := gen_random_uuid(); o5_c uuid := gen_random_uuid(); o5_d uuid := gen_random_uuid(); o5_e uuid := gen_random_uuid();
  o6_a uuid := gen_random_uuid(); o6_b uuid := gen_random_uuid(); o6_c uuid := gen_random_uuid(); o6_d uuid := gen_random_uuid(); o6_e uuid := gen_random_uuid();
  o7_a uuid := gen_random_uuid(); o7_b uuid := gen_random_uuid(); o7_c uuid := gen_random_uuid(); o7_d uuid := gen_random_uuid(); o7_e uuid := gen_random_uuid();
  o8_a uuid := gen_random_uuid(); o8_b uuid := gen_random_uuid(); o8_c uuid := gen_random_uuid(); o8_d uuid := gen_random_uuid(); o8_e uuid := gen_random_uuid();
  o9_a uuid := gen_random_uuid(); o9_b uuid := gen_random_uuid(); o9_c uuid := gen_random_uuid(); o9_d uuid := gen_random_uuid(); o9_e uuid := gen_random_uuid();
  o10_a uuid := gen_random_uuid(); o10_b uuid := gen_random_uuid(); o10_c uuid := gen_random_uuid(); o10_d uuid := gen_random_uuid(); o10_e uuid := gen_random_uuid();

  t_twk_nas int; t_twk_pil int; t_twk_bela int;
  t_tiu_verb int; t_tiu_num int; t_tiu_cerita int; t_tiu_fig int;
  t_tkp_pel int; t_tkp_prof int; t_tkp_jej int;
BEGIN
  SELECT id INTO t_twk_nas FROM topics WHERE slug = 'nasionalisme';
  SELECT id INTO t_twk_pil FROM topics WHERE slug = 'pilar-negara';
  SELECT id INTO t_twk_bela FROM topics WHERE slug = 'bela-negara';
  SELECT id INTO t_tiu_verb FROM topics WHERE slug = 'kemampuan-verbal';
  SELECT id INTO t_tiu_num FROM topics WHERE slug = 'kemampuan-numerik';
  SELECT id INTO t_tiu_cerita FROM topics WHERE slug = 'berhitung-soal-cerita';
  SELECT id INTO t_tiu_fig FROM topics WHERE slug = 'kemampuan-figural';
  SELECT id INTO t_tkp_pel FROM topics WHERE slug = 'pelayanan-publik';
  SELECT id INTO t_tkp_prof FROM topics WHERE slug = 'profesionalisme';
  SELECT id INTO t_tkp_jej FROM topics WHERE slug = 'jejaring-kerja';

  -- SOAL 1: TWK Nasionalisme
  INSERT INTO questions (id, subtest, topic_id, body_md, status)
  VALUES (q1_id, 'TWK', t_twk_nas, 'Peran penting generasi muda dalam mempertahankan rasa nasionalisme di era globalisasi adalah melalui...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (o1_a, q1_id, 'A', 'Menolak semua bentuk kebudayaan asing yang masuk ke Indonesia'),
    (o1_b, q1_id, 'B', 'Menyaring budaya asing dengan berpegang teguh pada nilai-nilai Pancasila dan kearifan lokal'),
    (o1_c, q1_id, 'C', 'Mengutamakan produk luar negeri karena kualitasnya lebih terjamin'),
    (o1_d, q1_id, 'D', 'Mengisolasi diri dari perkembangan teknologi digital dunia'),
    (o1_e, q1_id, 'E', 'Mempelajari bahasa asing tanpa melestarikan bahasa daerah');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (o1_a, q1_id, 0), (o1_b, q1_id, 5), (o1_c, q1_id, 0), (o1_d, q1_id, 0), (o1_e, q1_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES
    (q1_id, 'Sikap nasionalisme di era keterbukaan informasi menuntut sikap selektif dan terbuka dengan menjadikan Pancasila sebagai filter utama.', 'Konsep: Filterisasi Budaya Pancasila.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (pkg_id, q1_id, 1);

  -- SOAL 2: TWK Pilar Negara
  INSERT INTO questions (id, subtest, topic_id, body_md, status)
  VALUES (q2_id, 'TWK', t_twk_pil, 'Berdasarkan UUD NRI Tahun 1945 Pasal 1 ayat (2), kedaulatan berada di tangan rakyat dan dilaksanakan menurut...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (o2_a, q2_id, 'A', 'Majelis Permusyawaratan Rakyat (MPR)'),
    (o2_b, q2_id, 'B', 'Presiden dan Dewan Perwakilan Rakyat'),
    (o2_c, q2_id, 'C', 'Undang-Undang Dasar'),
    (o2_d, q2_id, 'D', 'Mahkamah Konstitusi'),
    (o2_e, q2_id, 'E', 'Kehendak mayoritas partai politik pemenang pemilu');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (o2_a, q2_id, 0), (o2_b, q2_id, 0), (o2_c, q2_id, 5), (o2_d, q2_id, 0), (o2_e, q2_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES
    (q2_id, 'Setelah amandemen UUD 1945, bunyi Pasal 1 ayat (2) adalah: "Kedaulatan berada di tangan rakyat dan dilaksanakan menurut Undang-Undang Dasar."', 'Hafalan UUD: Pasal 1 ayat 2 = menurut UUD.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (pkg_id, q2_id, 2);

  -- SOAL 3: TWK Bela Negara
  INSERT INTO questions (id, subtest, topic_id, body_md, status)
  VALUES (q3_id, 'TWK', t_twk_bela, 'Salah satu wujud partisipasi warga negara dalam upaya bela negara yang paling mendasar bagi seorang ASN adalah...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (o3_a, q3_id, 'A', 'Mengikuti wajib militer di perbatasan negara'),
    (o3_b, q3_id, 'B', 'Menjalankan tugas kedinasan secara profesional, jujur, dan berintegritas tinggi'),
    (o3_c, q3_id, 'C', 'Memberikan donasi finansial kepada organisasi militer'),
    (o3_d, q3_id, 'D', 'Mengkritik kebijakan pemerintah di media sosial tanpa verifikasi fakta'),
    (o3_e, q3_id, 'E', 'Membuat kelompok pengamanan swakarsa');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (o3_a, q3_id, 0), (o3_b, q3_id, 5), (o3_c, q3_id, 0), (o3_d, q3_id, 0), (o3_e, q3_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES
    (q3_id, 'Bagi ASN, pengabdian sesuai dengan profesi dan integritas pelayanan publik adalah bentuk nyata pelaksanaan nilai bela negara.', 'Bela Negara ASN = Integritas & Pelayanan Profesional.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (pkg_id, q3_id, 3);

  -- SOAL 4: TIU Verbal Analogi
  INSERT INTO questions (id, subtest, topic_id, body_md, status)
  VALUES (q4_id, 'TIU', t_tiu_verb, 'KERTAS : PENA = ... : ...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (o4_a, q4_id, 'A', 'Dinding : Kuas'),
    (o4_b, q4_id, 'B', 'Kanvas : Cat air'),
    (o4_c, q4_id, 'C', 'Papan tulis : Spidol'),
    (o4_d, q4_id, 'D', 'Buku : Majalah'),
    (o4_e, q4_id, 'E', 'Meja : Kursi');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (o4_a, q4_id, 0), (o4_b, q4_id, 0), (o4_c, q4_id, 5), (o4_d, q4_id, 0), (o4_e, q4_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES
    (q4_id, 'Hubungan analogi: KERTAS adalah media tempat menulis menggunakan alat PENA. Hubungan setara: PAPAN TULIS adalah media tempat menulis menggunakan alat SPIDOL.', 'Pola: Media : Alat tulis.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (pkg_id, q4_id, 4);

  -- SOAL 5: TIU Numerik Deret
  INSERT INTO questions (id, subtest, topic_id, body_md, status)
  VALUES (q5_id, 'TIU', t_tiu_num, 'Tentukan kelanjutan dari deret bilangan berikut:\n\n$$4,\\ 7,\\ 12,\\ 19,\\ 28,\\ ...$$', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (o5_a, q5_id, 'A', '37'),
    (o5_b, q5_id, 'B', '38'),
    (o5_c, q5_id, 'C', '39'),
    (o5_d, q5_id, 'D', '40'),
    (o5_e, q5_id, 'E', '41');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (o5_a, q5_id, 0), (o5_b, q5_id, 0), (o5_c, q5_id, 5), (o5_d, q5_id, 0), (o5_e, q5_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES
    (q5_id, 'Pola selisih antar suku adalah bilangan ganjil berurutan:\n- 7 - 4 = +3\n- 12 - 7 = +5\n- 19 - 12 = +7\n- 28 - 19 = +9\n- Selanjutnya: 28 + 11 = 39.', 'Trik: Selisih +3, +5, +7, +9, +11.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (pkg_id, q5_id, 5);

  -- SOAL 6: TIU Soal Cerita
  INSERT INTO questions (id, subtest, topic_id, body_md, status)
  VALUES (q6_id, 'TIU', t_tiu_cerita, 'Sebuah mobil melaju dengan kecepatan rata-rata $60\\text{ km/jam}$ selama $2\\text{ jam } 30\\text{ menit}$. Jarak yang ditempuh mobil tersebut adalah...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (o6_a, q6_id, 'A', '120 km'),
    (o6_b, q6_id, 'B', '140 km'),
    (o6_c, q6_id, 'C', '150 km'),
    (o6_d, q6_id, 'D', '160 km'),
    (o6_e, q6_id, 'E', '180 km');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (o6_a, q6_id, 0), (o6_b, q6_id, 0), (o6_c, q6_id, 5), (o6_d, q6_id, 0), (o6_e, q6_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES
    (q6_id, 'Rumus: $s = v \\times t$.\n$t = 2,5\\text{ jam}$.\n$s = 60 \\times 2,5 = 150\\text{ km}$.', 'Jarak = 60 x 2,5 = 150 km.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (pkg_id, q6_id, 6);

  -- SOAL 7: TIU Figural
  INSERT INTO questions (id, subtest, topic_id, body_md, status)
  VALUES (q7_id, 'TIU', t_tiu_fig, 'Manakah di antara gambar di bawah ini yang melengkapi pola perputaran searah jarum jam sebesar $90^\\circ$ secara konsisten?', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (o7_a, q7_id, 'A', 'Gambar berorientasi ke arah utara dengan titik hitam di sudut kanan atas'),
    (o7_b, q7_id, 'B', 'Gambar berorientasi ke arah timur dengan titik hitam di sudut kanan bawah'),
    (o7_c, q7_id, 'C', 'Gambar berorientasi ke arah selatan dengan titik hitam di sudut kiri bawah'),
    (o7_d, q7_id, 'D', 'Gambar berorientasi ke arah barat dengan titik hitam di sudut kiri atas'),
    (o7_e, q7_id, 'E', 'Gambar kembali ke bentuk awal tanpa rotasi');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (o7_a, q7_id, 0), (o7_b, q7_id, 0), (o7_c, q7_id, 5), (o7_d, q7_id, 0), (o7_e, q7_id, 0);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES
    (q7_id, 'Pola rotasi mengikuti perputaran sudut 90 derajat searah jarum jam dari Timur menuju Selatan.', 'Cek rotasi 90 derajat searah jarum jam.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (pkg_id, q7_id, 7);

  -- SOAL 8: TKP Pelayanan Publik
  INSERT INTO questions (id, subtest, topic_id, body_md, status)
  VALUES (q8_id, 'TKP', t_tkp_pel, 'Anda adalah petugas pelayanan loket perizinan. Seorang warga datang dengan nada marah dan mengeluh bahwa berkasnya belum selesai padahal sudah melewati estimasi waktu. Tindakan Anda adalah...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (o8_a, q8_id, 'A', 'Mendengarkan keluhan dengan tenang, meminta maaf atas keterlambatan, segera memeriksa status berkas di sistem, dan memberikan kepastian penyelesaian yang jelas'),
    (o8_b, q8_id, 'B', 'Meminta warga tersebut tenang dan menyuruhnya menunggu sampai petugas penanggung jawab berkas datang'),
    (o8_c, q8_id, 'C', 'Menjelaskan bahwa keterlambatan bukan kesalahan Anda melainkan kendala sistem kantor'),
    (o8_d, q8_id, 'D', 'Memanggil pihak keamanan untuk menertibkan warga tersebut agar tidak mengganggu antrean lain'),
    (o8_e, q8_id, 'E', 'Membiarkan warga tersebut melampiaskan kemarahannya terlebih dahulu tanpa memberikan jawaban konkret');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (o8_a, q8_id, 5), (o8_b, q8_id, 4), (o8_c, q8_id, 3), (o8_d, q8_id, 2), (o8_e, q8_id, 1);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES
    (q8_id, 'Pelayanan publik prima: Tenang, empati, solusi proaktif, dan berikan kepastian.', 'Kunci TKP: Skor 5 selalu proaktif dan bertanggung jawab.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (pkg_id, q8_id, 8);

  -- SOAL 9: TKP Profesionalisme
  INSERT INTO questions (id, subtest, topic_id, body_md, status)
  VALUES (q9_id, 'TKP', t_tkp_prof, 'Menjelang jam pulang kerja, atasan Anda memberikan tugas penting dan mendesak yang harus diserahkan kepada pimpinan besok pagi pukul 08.00. Anda telah memiliki janji makan malam keluarga. Sikap Anda...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (o9_a, q9_id, 'A', 'Menyelesaikan tugas kantor terlebih dahulu hingga tuntas lembur, sambil memberi kabar dan pengertian secara baik-baik kepada keluarga'),
    (o9_b, q9_id, 'B', 'Membawa pulang tugas tersebut dan mengerjakannya larut malam setelah acara keluarga selesai'),
    (o9_c, q9_id, 'C', 'Menolak secara halus penugasan karena jam kerja formal kantor telah berakhir'),
    (o9_d, q9_id, 'D', 'Meminta rekan kerja lain yang masih di kantor untuk menggantikan tugas tersebut'),
    (o9_e, q9_id, 'E', 'Menerima tugas namun mengerjakannya secara terburu-buru besok pagi sebelum pukul 08.00');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (o9_a, q9_id, 5), (o9_b, q9_id, 4), (o9_c, q9_id, 1), (o9_d, q9_id, 3), (o9_e, q9_id, 2);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES
    (q9_id, 'Profesionalisme ASN: Tanggung jawab tugas kedinasan mendesak diprioritaskan dengan komunikasi yang matang.', 'Komitmen tugas kedinasan mendesak.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (pkg_id, q9_id, 9);

  -- SOAL 10: TKP Jejaring Kerja & TIK
  INSERT INTO questions (id, subtest, topic_id, body_md, status)
  VALUES (q10_id, 'TKP', t_tkp_jej, 'Instansi Anda mulai mengimplementasikan aplikasi manajemen arsip digital baru. Beberapa rekan senior merasa kesulitan dan enggan beralih dari pencatatan manual. Sikap Anda...', 'published');
  INSERT INTO question_options (id, question_id, label, body_md) VALUES
    (o10_a, q10_id, 'A', 'Membantu membimbing dan mendampingi rekan kerja senior secara sabar serta menunjukkan kemudahan menggunakan aplikasi baru'),
    (o10_b, q10_id, 'B', 'Fokus mengerjakan tugas sendiri dengan aplikasi baru agar kinerja pribadi tetap optimal'),
    (o10_c, q10_id, 'C', 'Menyarankan atasan untuk membiarkan rekan senior tetap memakai metode manual saja'),
    (o10_d, q10_id, 'D', 'Mengeluhkan lambatnya adaptasi rekan kerja kepada pimpinan unit kerja'),
    (o10_e, q10_id, 'E', 'Mengerjakan seluruh pekerjaan rekan senior tersebut agar target unit tercapai');
  INSERT INTO question_keys (option_id, question_id, score_weight) VALUES
    (o10_a, q10_id, 5), (o10_b, q10_id, 3), (o10_c, q10_id, 2), (o10_d, q10_id, 1), (o10_e, q10_id, 4);
  INSERT INTO question_explanations (question_id, explanation_md, shortcut_md) VALUES
    (q10_id, 'Jejaring kerja & adaptasi teknologi: Kolaboratif, saling mendukung rekan kerja untuk mencapai tujuan organisasi bersama.', 'Kolaborasi bimbingan rekan kerja.');
  INSERT INTO package_questions (package_id, question_id, question_number) VALUES (pkg_id, q10_id, 10);

END $$;

