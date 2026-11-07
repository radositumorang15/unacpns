# PRD UnaCPNS — Platform Belajar & Tryout CAT CPNS Berbasis AI

Versi 1.0 · 7 November 2026 · Stack: Next.js (App Router) + Supabase · Dokumen pendamping: DESIGN.md

## 1. Ringkasan Produk

**UnaCPNS** adalah aplikasi web responsif (mobile-first, PWA) untuk belajar dan tryout SKD CPNS yang meniru pengalaman CAT BKN. Pembeda utama: (1) simulasi CAT 110 soal dengan timer server-side dan penilaian resmi per formasi, (2) AI Tutor **UnaBot** dengan scanner foto soal, (3) rekomendasi latihan berbasis sub-topik terlemah, (4) **panel admin dengan impor soal dari PDF secara otomatis** maupun input manual.

**Tujuan bisnis**

- Menjadi platform tryout SKD dengan pengalaman paling mendekati CAT BKN asli.
- Konversi Free → Pro (Pejuang NIP Pro) minimal 5% dari pengguna aktif bulanan.
- Mempercepat produksi konten: 1 paket tryout (110 soal) dapat diimpor dan dipublikasikan admin dalam kurang dari 45 menit.

**Metrik keberhasilan (KPI)**

| Metrik | Target 3 bulan setelah rilis |
| --- | --- |
| Tryout selesai per pengguna aktif / bulan | ≥ 2 |
| Retensi D30 | ≥ 25% |
| Akurasi parsing PDF (soal tanpa koreksi manual) | ≥ 85% |
| Waktu review admin per soal hasil impor | ≤ 20 detik |
| Kegagalan simpan jawaban (setelah retry) | < 0,1% |
| LCP halaman utama (4G) | < 2,5 detik |

## 2. Persona & Peran

| Peran | Deskripsi | Hak akses |
| --- | --- | --- |
| **Peserta (Free)** | Pelamar CPNS, mobile-first | Materi dasar, tryout gratis, kuota AI terbatas |
| **Peserta Pro** | Pejuang NIP Pro | Semua tryout akbar, AI Tutor/Scanner dengan kuota besar, pembahasan lengkap, unduh PDF |
| **Editor** | Penyusun konten | Kelola soal, materi, draf impor; tidak bisa publish |
| **Reviewer** | Penjamin mutu | Menyetujui draf dan menerbitkan soal/paket |
| **Admin** | Pengelola penuh | Semua akses, user, pembayaran, pengaturan sistem |

## 3. Ruang Lingkup

**MVP (Fase 1–2):** auth + onboarding, materi, tryout CAT, penilaian, rapor, bookmark, admin bank soal (manual + impor PDF), paket, langganan.

**Fase 3:** AI Tutor/Scanner, rekomendasi latihan, leaderboard, drill mode.

**Fase 4:** notifikasi belajar, perbandingan instansi, analitik admin lanjutan, PWA offline untuk materi.

**Di luar ruang lingkup:** aplikasi native, live class/video streaming, forum komunitas, tes SKB.

## 4. Aturan Domain SKD (Dikonfigurasi, Bukan Hardcode)

Struktur ujian: **110 soal, 100 menit** (130 menit untuk disabilitas netra), skor maksimal **550**.

| Subtes | Soal | Nomor | Skor soal | Maks |
| --- | --- | --- | --- | --- |
| TWK | 30 | 1–30 | Benar 5, salah/kosong 0 | 150 |
| TIU | 35 | 31–65 | Benar 5, salah/kosong 0 | 175 |
| TKP | 45 | 66–110 | Opsi 1–5, kosong 0 | 225 |

**Passing grade disimpan di tabel `passing_grade_rules`**, bukan di kode, agar admin dapat memperbarui saat regulasi periode seleksi berubah. Nilai awal (mengacu KepmenPAN-RB 321/2024, wajib diverifikasi ulang sebelum rilis dan setiap periode seleksi):

| Formasi | Syarat lulus |
| --- | --- |
| Umum & Penjaga Tahanan | TWK ≥ 65 DAN TIU ≥ 80 DAN TKP ≥ 166 |
| Lulusan Terbaik (Cumlaude) & Diaspora | Total ≥ 311 DAN TIU ≥ 85 |
| Disabilitas & Putra/Putri Papua | Total ≥ 286 DAN TIU ≥ 60 |

**Tie-breaker peringkat:** status lulus → total → TKP → TIU → TWK (semuanya menurun).

## 5. Kebutuhan Fungsional — Sisi Peserta

Prioritas: **P0** wajib MVP, **P1** fase 3, **P2** fase 4.

### 5.1 Autentikasi & Onboarding (P0)

- **FR-A1** Login Google OAuth, magic link, atau email+password (Supabase Auth).
- **FR-A2** Wizard 3 langkah: formasi target, instansi/jabatan impian, target skor (slider). Formasi menentukan aturan passing grade.
- **FR-A3** Halaman `/welcome` dengan tombol slide-to-start dan tombol Lewati.

### 5.2 Dashboard (P0)

- **FR-D1** Banner UnaBot (input cepat, tombol kamera dan mic).
- **FR-D2** Kartu hero Simulasi CAT: tampilkan sesi aktif (sisa waktu) atau tombol mulai.
- **FR-D3** Hitung mundur hari tes dan grafik target vs skor terakhir.
- **FR-D4** Rekomendasi latihan: sub-topik dengan akurasi terendah dari 3 tryout terakhir (P1).

### 5.3 Materi & Bank Latihan (P0)

- **FR-M1** Daftar kartu pastel per subtes/topik dengan filter pill (Semua, TWK, TIU, TKP, Tryout Akbar, Terpopuler).
- **FR-M2** Ruang baca materi: Markdown + KaTeX, tabel jembatan keledai, kuis mikro 5 soal di akhir bab.
- **FR-M3** Drill/Mini Quiz per topik (misal 15 soal TIU Figural, 12 menit) (P1).
- **FR-M4** Konten gratis vs Pro ditandai badge; konten Pro menampilkan pratinjau.

### 5.4 Mesin Tryout CAT (P0)

- **FR-T1** Navigasi grid 110 nomor: hijau (dijawab), kuning (ragu), abu/merah (kosong), filter per subtes.
- **FR-T2** Timer berbasis `expires_at` dari server; sinkronisasi offset jam saat load; auto-submit saat habis.
- **FR-T3** Jawaban tersimpan optimistis ke state lokal (Zustand + IndexedDB), lalu disinkronkan ke server dalam batch dengan retry eksponensial; indikator status sinkron (Tersimpan/Menyimpan/Offline).
- **FR-T4** Satu sesi aktif per pengguna per paket; refresh/pindah perangkat melanjutkan sesi.
- **FR-T5** Ukuran teks A-/A/A+, zoom gambar figural, shortcut keyboard A–E, N/P untuk lanjut/kembali, R untuk ragu.
- **FR-T6** Mode fokus penuh tanpa maskot, sidebar, atau animasi (lihat DESIGN.md).
- **FR-T7** Modal konfirmasi selesai berisi ringkasan: terjawab, ragu, kosong.
- **FR-T8** Deteksi pindah tab/keluar fullscreen dicatat (peringatan lunak, bukan pembatalan).

### 5.5 Hasil, Pembahasan, Leaderboard (P0/P1)

- **FR-R1** Rapor: skor per subtes, status lulus sesuai formasi, bar ambang, radar chart 15 sub-topik, waktu per subtes.
- **FR-R2** Pembahasan per soal baru terbuka setelah sesi selesai. TKP menampilkan nilai tiap opsi (5 sampai 1).
- **FR-R3** Leaderboard per paket dengan tie-breaker resmi; hanya percobaan pertama yang masuk peringkat (P1).
- **FR-R4** Unduh PDF pembahasan (Pro) (P1).

### 5.6 Perpustakaan & Profil (P0)

- **FR-L1** My Library: counter Tryout Dikerjakan dan Soal Tersimpan, toggle Riwayat/Tersimpan, bookmark soal dengan catatan.
- **FR-P1** Profil: kartu identitas, 3 kotak statistik (Paket Tryout, Lulus PG, Skor Tertinggi), banner upgrade, pengaturan formasi, notifikasi, bantuan, sign out.

### 5.7 AI Tutor & Scanner UnaBot (P1)

- **FR-AI1** Tanya teks, foto soal (kamera/unggah), dan suara (speech-to-text browser).
- **FR-AI2** Scanner: viewfinder, crop box, progress bar; OCR + penyelesaian oleh model vision.
- **FR-AI3** Keluaran TIU: Cara Konsep dan Cara Cepat. TKP: alasan tiap opsi bernilai 1–5. TWK: dasar pasal/konsep dan jembatan keledai.
- **FR-AI4** Kuota per paket (Free 5/hari, Pro 100/hari), streaming respons, simpan ke Library.
- **FR-AI5** Guardrail: hanya topik SKD/CPNS; tolak prompt di luar konteks; rate limit per user dan IP.

### 5.8 Langganan (P0)

- **FR-S1** Paket Free/Pro (bulanan, 3 bulanan, tahunan) via Midtrans atau Xendit (VA, e-wallet, QRIS) dengan webhook terverifikasi tanda tangan.
- **FR-S2** Akses Pro diberikan otomatis setelah webhook sukses; kedaluwarsa dihitung oleh pg\_cron.

## 6. Kebutuhan Fungsional — Panel Admin (`/admin`)

Akses hanya untuk peran editor/reviewer/admin (middleware + RLS). Semua aksi tulis dicatat di `audit_logs`.

### 6.1 Modul Admin

| Modul | Fitur |
| --- | --- |
| Dashboard | Pengguna aktif, tryout hari ini, pendapatan, soal berstatus draf, tingkat error sinkron jawaban |
| Bank Soal | Tabel dengan filter subtes/topik/status/tingkat kesulitan; edit massal; duplikat; arsip |
| Editor Soal Manual | Form + pratinjau langsung (lihat 6.2) |
| Impor PDF | Unggah, antrean, review berdampingan (lihat 6.3) |
| Paket Tryout | Susun paket dari bank soal; validator komposisi 30/35/45; acak urutan opsional; jadwal rilis |
| Materi (CMS) | Editor Markdown + KaTeX, unggah gambar, urutan bab, status draf/terbit |
| Pengguna | Cari, ubah peran, reset kuota AI, beri akses Pro manual |
| Pembayaran | Daftar transaksi, status webhook, refund manual |
| Analitik Soal | Tingkat benar per soal, daya beda, soal bermasalah (benar < 10% atau > 95%) |
| Pengaturan | Passing grade, kuota AI, durasi, banner, feature flag |
| Audit Log | Siapa mengubah apa dan kapan |

### 6.2 Input Soal Manual

- **FR-AD1** Form: paket (opsional), subtes, topik, nomor, teks soal (Markdown+KaTeX), gambar soal, 5 opsi (teks/gambar), pembahasan, tingkat kesulitan, tag.
- **FR-AD2** Mode bobot otomatis: TWK/TIU → pilih 1 kunci (bobot 5, lainnya 0); TKP → tarik-urut 5 opsi ke bobot 5–1 (setiap bobot dipakai sekali).
- **FR-AD3** Validasi sebelum simpan: 5 opsi lengkap, aturan bobot terpenuhi, teks tidak kosong, deteksi duplikat (kemiripan trigram ≥ 0,85 dengan soal lain).
- **FR-AD4** Tempel cepat: tempel teks soal+opsi dari clipboard, sistem memisahkan opsi A–E otomatis.
- **FR-AD5** Unggah gambar dengan kompresi otomatis ke WebP dan penyimpanan di Supabase Storage.
- **FR-AD6** Alur status: Draf → Review → Terbit → Arsip. Soal Terbit yang sudah dipakai sesi tidak dapat diubah kuncinya (buat versi baru).

### 6.3 Impor Soal dari PDF Otomatis (Inti)

**Alur pengguna:** Unggah PDF → pilih subtes/paket/mode kunci jawaban → sistem memproses di latar belakang → admin membuka layar review (PDF di kiri, draf soal di kanan) → perbaiki → Setujui → Terbit.

**Pipeline pemrosesan (asinkron):**

1. **Unggah & hash.** File ke Storage bucket privat `imports/`; hitung SHA-256. Jika hash sudah pernah diproses, tawarkan memakai hasil lama (hemat biaya).
2. **Klasifikasi halaman.** Ekstrak teks per halaman. Halaman dengan teks bersih diproses jalur teks; halaman hasil scan atau sarat gambar/rumus diproses jalur vision (rasterisasi 150–200 dpi).
3. **Segmentasi soal.** Model LLM (Claude API) dengan structured output (JSON schema) memisahkan soal per halaman: nomor, wacana, teks soal, opsi A–E, bounding box gambar, indikasi kunci.
4. **Ekstraksi gambar.** Gambar figural dan opsi bergambar dipotong berdasarkan bounding box, dikonversi WebP, diunggah ke Storage, ditautkan ke draf.
5. **Pemetaan kunci & bobot.** Tiga mode: (a) kunci ada di PDF/lembar kunci terpisah, (b) admin unggah PDF kunci, (c) kosong, ditandai Perlu Kunci. Untuk TKP, parser mencari bobot per opsi di pembahasan; bila tidak ada, ditandai Perlu Bobot.
6. **Validasi otomatis.** Aturan: jumlah opsi = 5, bobot sesuai subtes, nomor berurutan tanpa celah, teks tidak terpotong, gambar terikat. Setiap draf memperoleh `confidence` (0–1) dan daftar `issues`.
7. **Penyimpanan ke staging** `question_drafts` (bukan langsung ke bank soal). Soal dengan confidence tinggi dan tanpa issue ditandai Siap; sisanya Perlu Review.
8. **Review & terbit.** Admin menyetujui satu per satu atau massal untuk yang Siap; hanya setelah itu draf dipindah ke `questions` oleh fungsi `publish_drafts`.

**Kebutuhan teknis impor**

- Pemrosesan per halaman berjalan paralel (maks 4 job bersamaan per file) lewat antrean (pgmq/Supabase Queues) dan worker Edge Function atau job runner terpisah. Jangan memproses PDF di dalam request Next.js.
- Progres real-time di UI via Supabase Realtime pada tabel `import_jobs` (persen, halaman selesai, jumlah soal terdeteksi).
- Idempoten dan dapat dilanjutkan: kegagalan satu halaman tidak menggagalkan job; ada tombol Ulangi halaman.
- Batas: 25 MB, 150 halaman per file; PDF terenkripsi ditolak dengan pesan jelas.
- Tampilkan estimasi biaya token sebelum job besar dijalankan; catat penggunaan per job.
- Konten PDF adalah data tidak tepercaya: abaikan instruksi di dalam dokumen (anti prompt injection), output model wajib lolos validasi skema sebelum disimpan, dan sanitasi HTML/Markdown sebelum ditampilkan.
- Pastikan admin hanya mengimpor materi yang berhak digunakan (hak cipta): tambahkan kolom sumber/lisensi dan centang pernyataan sebelum unggah.

**Layar review:** panel kiri PDF dengan sorotan area soal aktif; panel kanan form draf (komponen sama dengan editor manual); badge confidence; tombol Terima, Perbaiki, Buang, Gabung dengan soal sebelumnya, Pisah; pintasan keyboard J/K untuk pindah draf dan Enter untuk terima.

## 7. Arsitektur Sistem

```text
Browser (PWA)
  Next.js App Router (RSC + Client Components, Zustand, IndexedDB)
        |
        v
Vercel Edge/Node  -- Route Handlers: /api/ai/*, /api/webhooks/payment, /api/admin/import/start
        |                    |                         |
        v                    v                         v
Supabase Auth/RLS      Upstash Redis            Claude API
Postgres + RPC         (rate limit, cache)      (AI Tutor, parsing)
Storage (imports,           ^
question-images)            |
Realtime (import progress)  |
Queues (pgmq) --> Edge Function Workers (PDF parse) --> Claude API
pg_cron (auto-submit sesi kedaluwarsa, refresh leaderboard, kedaluwarsa Pro)
```

**Teknologi:** Next.js 15+ (App Router, Server Actions untuk mutasi admin), TypeScript, Tailwind CSS, shadcn/ui, Zustand, TanStack Query, KaTeX, `@supabase/ssr`, Zod, Recharts, `idb-keyval`, Upstash Ratelimit, Sentry, PostHog.

**Prinsip arsitektur**

- **Server memegang kebenaran:** waktu, kunci jawaban, skor, dan peringkat hanya dihitung di server.
- **Client ringan:** soal dimuat satu kali per sesi (payload tanpa kunci), navigasi antar soal tanpa request.
- **Admin terpisah:** route group `(admin)` dengan layout dan bundle sendiri; pustaka berat (PDF viewer) dimuat dinamis.
- **Tulis berat lewat RPC:** satu round trip untuk simpan batch jawaban dan submit.

## 8. Model Data (Ringkasan Skema)

Perbaikan penting dari rancangan awal: **kunci jawaban dan pembahasan dipisah dari tabel soal** sehingga tidak pernah terbaca oleh klien selama ujian.

```sql
CREATE TYPE subtest_type AS ENUM ('TWK','TIU','TKP');
CREATE TYPE formation_type AS ENUM ('UMUM','CUMLAUDE','DISABILITAS','PAPUA');
CREATE TYPE app_role AS ENUM ('user','editor','reviewer','admin');
CREATE TYPE content_status AS ENUM ('draft','review','published','archived');

CREATE TABLE profiles (
  id uuid PRIMARY KEY REFERENCES auth.users ON DELETE CASCADE,
  full_name text NOT NULL,
  role app_role NOT NULL DEFAULT 'user',
  target_formation formation_type DEFAULT 'UMUM',
  target_instansi text, target_score int, exam_date date,
  plan text NOT NULL DEFAULT 'free', pro_until timestamptz,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE passing_grade_rules (
  formation formation_type PRIMARY KEY,
  min_twk int, min_tiu int, min_tkp int, min_total int,
  duration_minutes int NOT NULL DEFAULT 100,
  updated_by uuid, updated_at timestamptz DEFAULT now()
);

CREATE TABLE topics (
  id serial PRIMARY KEY, subtest subtest_type NOT NULL,
  name text NOT NULL, slug text UNIQUE NOT NULL, sort_order int DEFAULT 0
);

-- Soal: TANPA kunci dan pembahasan
CREATE TABLE questions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  subtest subtest_type NOT NULL,
  topic_id int REFERENCES topics,
  body_md text NOT NULL, image_url text,
  difficulty smallint CHECK (difficulty BETWEEN 1 AND 5),
  status content_status NOT NULL DEFAULT 'draft',
  source text, license_note text,
  text_hash text,  -- untuk deteksi duplikat
  version int NOT NULL DEFAULT 1,
  created_by uuid, created_at timestamptz DEFAULT now()
);

CREATE TABLE question_options (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  question_id uuid NOT NULL REFERENCES questions ON DELETE CASCADE,
  label char(1) NOT NULL CHECK (label IN ('A','B','C','D','E')),
  body_md text NOT NULL, image_url text,
  UNIQUE (question_id, label)
);

-- Hanya bisa dibaca fungsi SECURITY DEFINER / admin
CREATE TABLE question_keys (
  option_id uuid PRIMARY KEY REFERENCES question_options ON DELETE CASCADE,
  question_id uuid NOT NULL REFERENCES questions ON DELETE CASCADE,
  score_weight smallint NOT NULL CHECK (score_weight BETWEEN 0 AND 5)
);
CREATE TABLE question_explanations (
  question_id uuid PRIMARY KEY REFERENCES questions ON DELETE CASCADE,
  explanation_md text NOT NULL, shortcut_md text
);

CREATE TABLE tryout_packages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL, description text,
  is_premium boolean DEFAULT false, status content_status DEFAULT 'draft',
  release_at timestamptz, shuffle_options boolean DEFAULT false
);
CREATE TABLE package_questions (
  package_id uuid REFERENCES tryout_packages ON DELETE CASCADE,
  question_id uuid REFERENCES questions,
  question_number smallint NOT NULL,
  PRIMARY KEY (package_id, question_number),
  UNIQUE (package_id, question_id)
);

CREATE TABLE tryout_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles ON DELETE CASCADE,
  package_id uuid NOT NULL REFERENCES tryout_packages,
  formation_used formation_type NOT NULL,
  attempt_no int NOT NULL DEFAULT 1,
  started_at timestamptz DEFAULT now(),
  expires_at timestamptz NOT NULL,
  finished_at timestamptz,
  status text NOT NULL DEFAULT 'ONGOING' CHECK (status IN ('ONGOING','COMPLETED')),
  score_twk int, score_tiu int, score_tkp int, total_score int, is_passed boolean
);
CREATE UNIQUE INDEX one_active_session ON tryout_sessions(user_id, package_id) WHERE status = 'ONGOING';

CREATE TABLE tryout_answers (
  session_id uuid REFERENCES tryout_sessions ON DELETE CASCADE,
  question_id uuid REFERENCES questions,
  selected_option_id uuid REFERENCES question_options,
  is_doubtful boolean DEFAULT false,
  client_seq bigint NOT NULL DEFAULT 0,
  updated_at timestamptz DEFAULT now(),
  PRIMARY KEY (session_id, question_id)
);

-- Impor PDF
CREATE TABLE import_jobs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  file_path text NOT NULL, file_sha256 text NOT NULL,
  subtest subtest_type, package_id uuid, key_mode text,
  status text NOT NULL DEFAULT 'queued',  -- queued|processing|review|done|failed
  total_pages int, done_pages int DEFAULT 0, detected_questions int DEFAULT 0,
  tokens_used bigint DEFAULT 0, error text,
  created_by uuid NOT NULL, created_at timestamptz DEFAULT now()
);
CREATE TABLE question_drafts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id uuid NOT NULL REFERENCES import_jobs ON DELETE CASCADE,
  page_no int, number_in_source int,
  payload jsonb NOT NULL,       -- soal, opsi, bobot, gambar
  confidence real, issues jsonb DEFAULT '[]',
  state text NOT NULL DEFAULT 'needs_review',  -- ready|needs_review|accepted|rejected|published
  published_question_id uuid
);

-- Aktivitas lain
CREATE TABLE bookmarks (user_id uuid, question_id uuid, note text, created_at timestamptz DEFAULT now(), PRIMARY KEY (user_id, question_id));
CREATE TABLE ai_usage (id bigserial PRIMARY KEY, user_id uuid, kind text, tokens int, created_at timestamptz DEFAULT now());
CREATE TABLE subscriptions (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), user_id uuid, plan text, status text, provider_ref text UNIQUE, amount int, starts_at timestamptz, ends_at timestamptz);
CREATE TABLE audit_logs (id bigserial PRIMARY KEY, actor_id uuid, action text, entity text, entity_id text, diff jsonb, created_at timestamptz DEFAULT now());
```

**Indeks wajib:** `tryout_answers(session_id)`, `tryout_sessions(user_id, status)`, `tryout_sessions(package_id, is_passed DESC, total_score DESC, score_tkp DESC, score_tiu DESC, score_twk DESC)`, `questions(subtest, topic_id, status)`, GIN trigram pada `questions.body_md`, `question_drafts(job_id, state)`.

**Fungsi RPC (semua `SECURITY DEFINER` dengan `SET search_path = public`):**

| RPC | Tugas |
| --- | --- |
| `start_session(package_id, formation)` | Cek akses Pro, buat sesi, hitung `expires_at`, kembalikan sesi aktif bila sudah ada |
| `get_exam_payload(session_id)` | Kembalikan 110 soal + opsi tanpa kunci/pembahasan; hanya pemilik sesi dan sesi ONGOING |
| `save_answers_batch(session_id, answers jsonb)` | Tolak jika `now() > expires_at + 5 detik`; abaikan `client_seq` lebih lama (last-write-wins yang aman) |
| `submit_session(session_id)` | Idempoten; hitung skor dari `question_keys`; evaluasi `passing_grade_rules`; tulis hasil; bila sudah COMPLETED kembalikan hasil lama |
| `get_review(session_id)` | Pembahasan dan bobot opsi, hanya jika sesi COMPLETED |
| `publish_drafts(job_id, ids)` | Validasi ulang aturan bobot lalu pindahkan draf ke soal terbit |

Perhitungan skor TKP: soal yang tidak dijawab tidak memiliki baris jawaban dan otomatis bernilai 0.

## 9. Keamanan & Anti-Curang

- **RLS aktif di semua tabel.** Pengguna hanya membaca/menulis sesi dan jawaban miliknya. `question_keys` dan `question_explanations` tidak punya policy SELECT untuk peran `authenticated`.
- **Peran dalam JWT claims** (custom access token hook), dicek di middleware dan di policy; bukan hanya di UI.
- **Timer:** hanya `expires_at` server yang valid; jam perangkat tidak dipakai untuk keputusan. `pg_cron` setiap menit menyelesaikan otomatis sesi ONGOING yang sudah lewat batas.
- **Rate limit:** AI endpoint, login, dan impor PDF memakai Upstash (sliding window).
- **Webhook pembayaran:** verifikasi signature, idempoten berdasarkan `provider_ref`.
- **Storage:** bucket `imports` privat; `question-images` publik-baca dengan nama acak; URL bertanda tangan untuk PDF unduhan.
- **Header keamanan:** CSP ketat, `X-Frame-Options`, sanitasi Markdown (rehype-sanitize), validasi Zod di setiap input.
- **Privasi:** patuhi UU PDP — persetujuan eksplisit, hapus akun dan data atas permintaan, data pembayaran tidak disimpan di server sendiri.
- **Watermark ringan** nama pengguna pada halaman pembahasan Pro untuk menekan penyebaran.

## 10. Optimasi Performa & Skalabilitas

**Frontend**

- Server Components untuk halaman statis/semi-statis (materi, daftar paket) dengan `revalidate` dan tag-based revalidation saat admin menerbitkan konten.
- Ruang ujian: satu fetch payload (gzip/brotli, ± 150–300 KB), prefetch gambar soal berikutnya, `selector` Zustand agar hanya komponen terkait yang render ulang, grid 110 nomor di-memo.
- Timer memakai `requestAnimationFrame`/interval 1 detik terisolasi dalam komponen sendiri agar tidak memicu render ulang soal.
- Gambar: `next/image` WebP/AVIF, `priority` hanya untuk elemen LCP, lazy untuk sisanya, ukuran tetap untuk menghindari CLS.
- KaTeX, PDF viewer, dan chart dimuat dinamis (`next/dynamic`); font dengan `next/font` dan `display: swap`.
- PWA: cache aset statis dan materi yang sudah dibuka; sesi ujian wajib online untuk submit, tetapi jawaban tertahan aman di IndexedDB.

**Backend & database**

- Satu RPC per tindakan berat; simpan jawaban dalam batch (debounce 800 ms, maksimal 10 jawaban per request).
- Connection pooling via Supavisor (transaction mode); hindari N+1 di daftar paket dengan view agregat.
- **Leaderboard:** tabel `leaderboard_entries` diperbarui saat submit (bukan hitung ulang), dengan cache Redis 30 detik untuk Top 100.
- Partisi `tryout_answers` berdasarkan bulan bila baris > 50 juta; arsipkan sesi lama ke penyimpanan dingin.
- Statistik topik pengguna dihitung ke tabel ringkas `user_topic_stats` saat submit untuk rapor, radar, dan rekomendasi cepat.
- Pembahasan dan pencarian soal memakai indeks, bukan pemindaian penuh.

**AI & impor PDF**

- Cache jawaban AI untuk soal bank (kunci: `question_id`), sehingga pertanyaan yang sama tidak membayar dua kali.
- Prompt caching untuk instruksi sistem; model kecil untuk segmentasi teks, model vision hanya untuk halaman gambar/scan.
- Streaming respons ke klien; batas token per permintaan dan anggaran bulanan dengan alarm.

**Target beban:** 5.000 peserta serentak di ruang ujian; p95 `save_answers_batch` < 300 ms; p95 `submit_session` < 1 detik; uji beban dengan k6 sebelum rilis.

## 11. Kebutuhan Non-Fungsional

| Aspek | Persyaratan |
| --- | --- |
| Ketersediaan | 99,5% bulanan; saat tryout akbar terjadwal dilakukan pre-warm dan pembekuan rilis |
| Aksesibilitas | WCAG 2.1 AA: kontras, fokus terlihat, navigasi keyboard penuh, `prefers-reduced-motion` |
| Kompatibilitas | Chrome, Safari, Firefox, Edge dua versi terakhir; layar mulai 360 px |
| Observabilitas | Sentry (error), PostHog (funnel), log RPC, dasbor antrean impor |
| Backup | PITR Supabase aktif; uji restore per kuartal |
| Lokalisasi | Bahasa Indonesia; zona waktu WIB/WITA/WIT ditampilkan jelas |
| Pengujian | Unit (skor, passing grade, tie-breaker), integrasi RPC, e2e Playwright (alur ujian, refresh di tengah ujian, offline-lalu-online), uji RLS otomatis |

## 12. Struktur Proyek

```text
src/
  app/
    (marketing)/welcome
    (auth)/login, register, auth/callback
    (app)/dashboard, materi/[slug], tryout, tryout/[id]/hasil, library, leaderboard, profile, ai-tutor, scanner
    (cat)/ujian/[sessionId]        # layout fokus penuh, tanpa maskot
    (admin)/admin/
      page.tsx, soal/, soal/baru, impor/, impor/[jobId]/review,
      paket/, materi/, pengguna/, pembayaran/, analitik/, pengaturan/, audit/
    api/ai/chat, api/ai/scan, api/webhooks/payment, api/admin/import/start
  components/ ui/ cat/ admin/ cards/ banners/ nav/
  features/ exam/ import/ ai/ billing/   # logika per domain
  store/useExamStore.ts, lib/sync-queue.ts
  lib/supabase/ (client, server, middleware), lib/scoring.ts, lib/validators/
supabase/
  migrations/, functions/pdf-worker/, seed.sql, tests/rls.test.sql
```

## 13. Roadmap

| Fase | Durasi | Hasil |
| --- | --- | --- |
| 0 — Fondasi | 1 minggu | Repo, CI, skema + RLS, design tokens, auth |
| 1 — Mesin CAT | 3 minggu | Sesi, timer, grid, simpan batch, submit, rapor dasar |
| 2 — Admin & Konten | 3 minggu | Bank soal, editor manual, impor PDF + review, paket, materi CMS |
| 3 — Monetisasi & Engagement | 2 minggu | Langganan, library, bookmark, leaderboard, pembahasan |
| 4 — AI | 2 minggu | UnaBot, scanner, kuota, rekomendasi, drill mode |
| 5 — Hardening | 1 minggu | Uji beban, audit keamanan, aksesibilitas, beta tertutup |

## 14. Risiko & Mitigasi

| Risiko | Mitigasi |
| --- | --- |
| Parsing PDF salah (terutama rumus, gambar figural, bobot TKP) | Staging + review wajib, skor confidence, validasi aturan bobot, mode kunci terpisah |
| Aturan passing grade berubah | Disimpan di `passing_grade_rules`, dapat diubah admin dengan audit log |
| Lonjakan trafik tryout akbar | Pre-warm, payload ringan, pooling, antrean untuk pekerjaan non-kritis |
| Kebocoran kunci jawaban | Tabel terpisah, tidak ada policy SELECT, uji RLS otomatis di CI |
| Biaya AI membengkak | Kuota, cache, model berjenjang, anggaran bulanan dan alarm |
| Pelanggaran hak cipta soal | Kolom sumber/lisensi, pernyataan unggah, fitur takedown |
| Kehilangan jawaban saat koneksi buruk | IndexedDB + antrean retry + `client_seq` + indikator sinkron |

## 15. Kriteria Penerimaan Utama

- Peserta yang me-refresh browser atau berganti perangkat di tengah ujian melanjutkan dengan jawaban dan sisa waktu yang sama.
- Respons jaringan selama ujian tidak pernah memuat `score_weight` maupun pembahasan.
- Skor 5 kombinasi uji (termasuk TWK 60 dengan total 450 untuk formasi Umum) menghasilkan status lulus yang benar.
- Dua peserta dengan total sama diurutkan TKP → TIU → TWK.
- PDF 110 soal teks bersih menghasilkan ≥ 85% draf berstatus Siap; seluruh draf yang melanggar aturan bobot tidak dapat diterbitkan.
- Soal manual dengan TKP tanpa lima bobot unik ditolak oleh form dan oleh database.
- Sesi yang lewat batas waktu terselesaikan otomatis dalam ≤ 60 detik walau browser ditutup.

## 16. Dokumen Pendamping

**DESIGN.md** (sistem desain, aset 3D, layout responsif untuk semua halaman peserta dan admin) disertakan sebagai file terpisah untuk diletakkan di root repositori.

## 17. Modul Materi Belajar & Generasi Konten dengan Gemini API (Tambahan v1.1)

**Status sebelumnya:** PRD v1.0 baru memuat kebutuhan materi dasar (FR-M1 sampai FR-M4) dan CMS materi di admin. Bagian ini melengkapi dan **menggantikan bagian 5.3** dengan konsep materi belajar lengkap yang dibuat dengan bantuan Gemini API.

### 17.1 Prinsip

- **AI sebagai penyusun draf, manusia sebagai penerbit.** Tidak ada materi yang tampil ke peserta tanpa review editor.
- **Generate sekali, sajikan berkali-kali.** Materi yang terbit disimpan sebagai konten statis (di-cache dan di-ISR). Peserta tidak memicu pemanggilan model setiap membuka bab, sehingga biaya terkendali dan isi konsisten.
- **Berbasis sumber.** Setiap materi dihasilkan dari sumber referensi yang terdaftar (UUD 1945, UU ASN, kisi-kisi resmi, buku yang berlisensi). Kolom sumber wajib terisi.
- **Dua jalur AI yang dipisah:** (a) generasi materi oleh admin (offline, berbatch), (b) UnaBot untuk tanya-jawab peserta (real-time, berkuota).

### 17.2 Kurikulum: Subtes, Topik, Bab

Hierarki: **Subtes → Topik (15) → Bab → Blok materi → Kuis mikro dan Flashcard**.

| Subtes | Topik | Contoh bab |
| --- | --- | --- |
| TWK (5) | Nasionalisme, Integritas, Bela Negara, Pilar Negara, Bahasa Indonesia | Sejarah pergerakan nasional, Nilai-nilai Pancasila, Hak dan kewajiban warga negara, Kalimat efektif, Kata baku |
| TIU (4) | Verbal (analogi, silogisme, analitis); Berhitung dan soal cerita; Deret dan perbandingan kuantitatif; Figural | Silogisme dan kuantor, Persen dan untung-rugi, Deret bertingkat, Rotasi dan pencerminan |
| TKP (6) | Pelayanan publik, Jejaring kerja, Sosial budaya, TIK, Profesionalisme, Anti-radikalisme | Pola jawaban bernilai 5, Studi kasus pelayanan tanpa diskriminasi, Etika bermedia digital |

Empat sampai tujuh bab per topik pada fase awal (sekitar 60 sampai 100 bab); jumlah dapat ditambah admin tanpa perubahan kode.

### 17.3 Jenis Konten yang Dihasilkan

| Jenis | Isi | Subtes utama |
| --- | --- | --- |
| Ringkasan konsep | Penjelasan singkat dengan contoh | Semua |
| Rumus dan trik cepat | Rumus (KaTeX), langkah, cara cepat 10 detik | TIU |
| Jembatan keledai | Singkatan dan pola hafalan (pasal, tanggal, urutan sejarah) | TWK |
| Pola jawaban TKP | Indikator nilai 5 sampai 1 dan alasan tiap tingkat | TKP |
| Contoh soal berlangkah | Soal, penyelesaian tahap demi tahap, jebakan umum | TIU, TWK |
| Peta konsep | Diagram Mermaid per bab | TWK, TKP |
| Kuis mikro | 5 soal per bab, berpembahasan | Semua |
| Flashcard | Pasangan istilah-definisi, rumus-penerapan | TWK, TIU |
| Rencana belajar | Jadwal harian berdasarkan target skor, tanggal tes, dan topik terlemah (dibuat per pengguna, berkuota) | Semua |

### 17.4 Pipeline Generasi (Admin)

1. **Pilih cakupan:** topik, bab, jenis konten, tingkat kedalaman (dasar, menengah, HOTS), dan sumber referensi.
2. **Outline otomatis:** model menyusun kerangka bab; admin menyunting atau menyetujui.
3. **Generasi per blok** dengan *structured output* (JSON schema) agar setiap blok memiliki tipe, isi Markdown/KaTeX, dan daftar klaim yang bisa diverifikasi.
4. **Validasi otomatis:** skema valid, KaTeX dapat dirender, panjang blok wajar, kuis memenuhi aturan (lima opsi, satu kunci untuk TWK/TIU; bobot 1–5 unik untuk TKP), tidak ada tautan atau gambar yang dikarang.
5. **Verifikasi:** untuk TIU, soal dan jawaban dihitung ulang dengan alat *code execution* Gemini; untuk TWK, klaim faktual (pasal, tahun, nama) dicocokkan dengan sumber terdaftar atau *grounding* pencarian dan diberi tautan sumber. Klaim yang tidak terverifikasi ditandai merah di layar review.
6. **Review manusia:** editor memperbaiki, reviewer menyetujui. Hanya reviewer yang dapat menerbitkan.
7. **Terbit:** konten bertanda versi, tampil dengan lencana *Dibantu AI, diverifikasi editor*, dan halaman terkait di-revalidate.
8. **Pemeliharaan:** setiap materi memiliki `review_due_at`. Saat regulasi atau kisi-kisi berubah, materi terkait otomatis ditandai Perlu Ditinjau.

### 17.5 Integrasi Gemini API

- Semua pemanggilan dilakukan **dari server** (Route Handler atau worker). Kunci API tidak pernah dikirim ke klien. SDK: `@google/genai`.
- **Lapisan abstraksi `LlmProvider`** dengan konfigurasi lewat environment (`LLM_MODEL_FAST`, `LLM_MODEL_PRO`, `LLM_PROVIDER`), sehingga model bisa diganti tanpa mengubah kode, dan PDF importer serta UnaBot di bagian 6 dan 5.7 dapat memakai penyedia yang sama atau berbeda.
- Model berjenjang: model cepat untuk outline, flashcard, dan kuis; model lebih kuat untuk penjelasan konsep, TIU berlangkah, dan verifikasi. **Nama model dan harga berubah sering**, jadi periksa halaman resmi ai.google.dev sebelum menetapkan anggaran dan jangan menuliskannya di kode.
- **Structured output** dengan JSON schema untuk semua generasi; hasil tetap divalidasi ulang dengan Zod di server.
- **Context caching** untuk instruksi sistem dan kisi-kisi yang dipakai berulang; **Batch API** untuk generasi massal di luar jam sibuk; **Files API** untuk dokumen sumber besar.
- **Pengaturan keselamatan** diaktifkan; keluaran dibatasi ke topik SKD. Isi sumber dianggap data tidak tepercaya (anti *prompt injection*).
- Setiap panggilan dicatat di `ai_generation_runs` (model, token, biaya, durasi, status). Ada anggaran bulanan dengan peringatan 80% dan penghentian otomatis 100% untuk job non-kritis.
- Tangani galat 429/5xx dengan retry eksponensial dan antrean; job dapat dilanjutkan per blok.

### 17.6 Basis Pengetahuan (RAG) untuk Materi dan UnaBot

Admin mengunggah dokumen sumber ke `knowledge_sources` (judul, jenis, lisensi, URL/berkas). Dokumen dipecah menjadi potongan dan di-embedding ke `knowledge_chunks` (pgvector). Generasi materi dan jawaban UnaBot mengambil potongan relevan sebagai konteks dan menampilkan rujukan. Admin menyatakan bahwa dokumen yang diunggah boleh dipakai (hak cipta).

### 17.7 Skema Data Tambahan

```sql
CREATE TABLE chapters (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  topic_id int NOT NULL REFERENCES topics, title text NOT NULL, slug text NOT NULL,
  summary text, sort_order int DEFAULT 0, est_minutes int,
  is_premium boolean DEFAULT false, status content_status DEFAULT 'draft',
  UNIQUE (topic_id, slug)
);
CREATE TABLE materials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  chapter_id uuid NOT NULL REFERENCES chapters ON DELETE CASCADE,
  version int NOT NULL DEFAULT 1,
  blocks jsonb NOT NULL,            -- array blok: concept, formula, trick, mnemonic, example, warning, diagram
  sources jsonb DEFAULT '[]',       -- rujukan wajib
  ai_assisted boolean DEFAULT true, verified_by uuid, published_at timestamptz,
  review_due_at timestamptz, status content_status DEFAULT 'draft'
);
CREATE TABLE flashcards (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  chapter_id uuid REFERENCES chapters ON DELETE CASCADE,
  front_md text NOT NULL, back_md text NOT NULL, status content_status DEFAULT 'draft'
);
CREATE TABLE chapter_quiz_questions (
  chapter_id uuid REFERENCES chapters ON DELETE CASCADE,
  question_id uuid REFERENCES questions, sort_order smallint,
  PRIMARY KEY (chapter_id, question_id)
);  -- kuis mikro memakai bank soal yang sama dan aturan kunci yang sama
CREATE TABLE knowledge_sources (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), title text, kind text, license_note text, file_path text, created_by uuid);
CREATE TABLE knowledge_chunks (id bigserial PRIMARY KEY, source_id uuid REFERENCES knowledge_sources ON DELETE CASCADE, content text, embedding vector(768), meta jsonb);
CREATE TABLE ai_generation_runs (id bigserial PRIMARY KEY, kind text, chapter_id uuid, model text, input_tokens int, output_tokens int, cost_usd numeric(10,4), status text, error text, created_by uuid, created_at timestamptz DEFAULT now());
CREATE TABLE user_chapter_progress (user_id uuid, chapter_id uuid, percent smallint DEFAULT 0, completed_at timestamptz, last_block int, PRIMARY KEY (user_id, chapter_id));
CREATE TABLE user_flashcard_state (user_id uuid, flashcard_id uuid, ease real DEFAULT 2.5, interval_days int DEFAULT 0, due_at timestamptz DEFAULT now(), PRIMARY KEY (user_id, flashcard_id));
CREATE TABLE user_notes (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), user_id uuid, chapter_id uuid, block_index int, note text);
CREATE TABLE content_reports (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), user_id uuid, target_type text, target_id uuid, reason text, status text DEFAULT 'open');
```

Pembatasan akses: peserta hanya membaca materi berstatus terbit; bab premium memerlukan `pro_until` aktif (dicek di server, bukan hanya UI). Jawaban kunci kuis mikro memakai mekanisme yang sama dengan bagian 8 (tabel kunci terpisah).

### 17.8 Fitur dan Halaman Peserta

| Halaman | Fungsi |
| --- | --- |
| `/materi` | Beranda materi: lanjutkan belajar, kartu subtes, rekomendasi bab untuk topik terlemah, pencarian |
| `/materi/[subtes]` | Daftar topik dengan progres per topik |
| `/materi/[subtes]/[topik]` | Daftar bab, status (belum, sedang, selesai), kuis topik, tombol Latihan topik |
| `/materi/[subtes]/[topik]/[bab]` | **Ruang baca**: blok materi, kuis mikro, flashcard bab, bookmark, catatan |
| `/flashcards` | Tinjauan flashcard dengan pengulangan berjarak (Lagi, Sulit, Bagus, Mudah) |
| `/rencana-belajar` | Jadwal harian otomatis, centang selesai, penyesuaian setelah tiap tryout |
| `/materi/cari` | Pencarian teks penuh (Postgres FTS) dengan filter subtes |

Fitur ruang baca: progres baca tersimpan, tandai selesai, **Tanya UnaBot** pada teks yang diblok (konteks dikirim otomatis, berkuota), catatan pribadi, ukuran teks, bookmark, tombol Laporkan kesalahan, dan mode offline untuk bab yang sudah dibuka (PWA).

Tautan ke bagian lain: hasil tryout menunjuk topik terlemah ke bab terkait; kuis mikro memperbarui `user_topic_stats` sehingga rapor dan rekomendasi dashboard ikut terbarui.

### 17.9 Halaman Admin Materi

| Halaman | Fungsi |
| --- | --- |
| `/admin/materi` | Pohon kurikulum, status tiap bab, filter Perlu Ditinjau, urutan seret |
| `/admin/materi/generate` | Wizard generasi (cakupan, jenis, kedalaman, sumber, estimasi biaya) dan antrean job |
| `/admin/materi/[bab]/review` | Layar review: draf di kiri, sumber dan klaim terverifikasi di kanan, penanda klaim tidak terverifikasi, bandingkan versi |
| `/admin/sumber` | Kelola dokumen sumber dan status embedding |
| `/admin/biaya-ai` | Penggunaan token dan biaya per job, per hari, per jenis; anggaran dan peringatan |
| `/admin/laporan` | Laporan kesalahan konten dari peserta |

### 17.10 Kualitas, Keamanan, dan Biaya

- **Akurasi:** verifikasi klaim (butir 17.4), reviewer wajib, laporan kesalahan peserta ditindaklanjuti dalam 3 hari kerja, materi bertanggal tinjau.
- **Keterbukaan:** lencana *Dibantu AI* pada materi; peserta tahu bahwa jawaban UnaBot dapat keliru dan disarankan membandingkan dengan pembahasan resmi.
- **Hak cipta:** hanya sumber berlisensi atau domain publik; tidak menyalin buku bimbel; kolom sumber wajib.
- **Biaya:** generasi satu kali per bab, batch di luar jam sibuk, cache konteks, model berjenjang, anggaran bulanan.
- **Performa:** halaman materi statis (ISR) dengan revalidasi berbasis tag, gambar dan diagram dimuat malas, KaTeX dimuat dinamis.

### 17.11 Metrik dan Kriteria Penerimaan

- Admin dapat menghasilkan, mereview, dan menerbitkan satu bab lengkap (konsep, 3 contoh, kuis 5 soal, 10 flashcard) dalam kurang dari 30 menit kerja.
- 100% materi terbit memiliki sumber, versi, dan nama pereview.
- Kuis mikro yang melanggar aturan kunci/bobot tidak dapat diterbitkan.
- Bab yang pernah dibuka tetap terbaca saat offline.
- Peserta tanpa akses Pro tidak dapat mengambil isi bab premium lewat API (diuji otomatis).
- Penyelesaian bab meningkatkan akurasi topik terkait pada tryout berikutnya (dipantau sebagai metrik efikasi).

### 17.12 Fase Pengembangan

| Fase | Hasil |
| --- | --- |
| 2a | Skema materi, CMS manual, ruang baca, progres |
| 2b | Generator Gemini + validasi + layar review + sumber + biaya AI |
| 3a | Flashcard dan pengulangan berjarak, kuis mikro, pencarian |
| 4a | Tanya UnaBot kontekstual di ruang baca, rencana belajar otomatis |
