# UnaCPNS 🎯 — Platform Belajar & Tryout CAT CPNS Berbasis AI

<p align="center">
  <img src="public/assets/3d/hero-pejuang-nip.webp" alt="UnaCPNS Hero" width="220" />
</p>

<p align="center">
  <strong>Solusi Terpadu Menuju NIP 2026: Simulasi Ujian CAT BKN Server-Side, Tutor AI UnaBot 24/7, dan Evaluasi Passing Grade Resmi KepmenPAN-RB No. 321/2024.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16.4.5-black?style=for-the-badge&logo=next.js" alt="Next.js 16.4.5" />
  <img src="https://img.shields.io/badge/React-19.0-61dafb?style=for-the-badge&logo=react" alt="React 19" />
  <img src="https://img.shields.io/badge/Supabase-Database%20%26%20Auth-3ecf8e?style=for-the-badge&logo=supabase" alt="Supabase" />
  <img src="https://img.shields.io/badge/Google%20Gemini-3.5%20AI-4285F4?style=for-the-badge&logo=google" alt="Google Gemini" />
  <img src="https://img.shields.io/badge/TailwindCSS-v4.0-38bdf8?style=for-the-badge&logo=tailwind-css" alt="Tailwind CSS v4" />
</p>

---

## 🌟 Tentang UnaCPNS

**UnaCPNS** adalah web platform modern generasi baru untuk persiapan seleksi Calon Pegawai Negeri Sipil (CPNS) Indonesia. Menggabungkan arsitektur CAT (*Computer Assisted Test*) berstandar resmi Badan Kepegawaian Negara (BKN) dengan kecerdasan buatan **Google Gemini 3.5**, UnaCPNS mendampingi setiap Pejuang NIP belajar secara adaptif, terarah, dan presisi.

Platform ini mengacu penuh pada regulasi **Keputusan Menteri PAN-RB No. 321 Tahun 2024** dan kisi-kisi resmi BKN:
- **TWK (Tes Wawasan Kebangsaan)**: 30 Soal (Passing Grade 65)
- **TIU (Tes Inteligensia Umum)**: 35 Soal (Passing Grade 80)
- **TKP (Tes Karakteristik Pribadi)**: 45 Soal (Passing Grade 166)
- **Total**: 110 Soal dalam 100 Menit (130 Menit untuk formasi Disabilitas)

---

## ✨ Fitur Unggulan

### 1. 🖥️ Mesin Ujian CAT BKN Standar Resmi
- **Timer Terisolasi Server**: Mencegah manipulasi waktu client-side dan auto-submit saat waktu habis.
- **Tampilan Bebas Distraksi (*Focus Mode*)**: Antarmuka bersih tanpa dock/navigasi pengganggu selama ujian.
- **Ketahanan Gangguan Jaringan (*Crash-Resilient*)**: Menggunakan kombinasi Zustand dan IndexedDB (`idb-keyval`). Jika koneksi terputus atau tab tertutup, progres jawaban tersimpan aman dan tersinkronisasi otomatis dalam batch.
- **Pintasan Keyboard Asli BKN**: Mendukung shortcut tuts `A`, `B`, `C`, `D`, `E` untuk memilih opsi, `R` untuk tombol Ragu-ragu, serta `N` (Next) dan `P` (Previous).
- **Laci 110 Soal Interaktif**: Kisi nomor soal dengan filter subtes (TWK, TIU, TKP) serta penanda status terjawab, ragu-ragu, dan kosong.

### 2. 🤖 Asisten Belajar UnaBot AI 24/7 (Google Gemini 3.5)
- **Bedah Soal Cerdas**: Analisis tajam berbasis model `gemini-3.5-flash` dan `gemini-3.5-flash-lite`.
- **Trik 10 Detik TIU**: Rumus cepat dan strategi eliminasi instan tanpa perhitungan panjang.
- **Rincian Bobot TKP (1–5)**: Penjelasan bobot nilai setiap opsi berdasarkan pilar integritas ASN, jejaring kerja, dan orientasi pelayanan publik.
- **Jembatan Keledai TWK**: Mnemonik mudah diingat untuk pasal UUD 1945, sejarah, dan pilar kebangsaan.

### 3. 📸 AI Scanner Soal (Gemini Vision)
- **Ekstraksi Kamera & Berkas**: Pindai soal cetak, buku latihan, atau tangkapan layar langsung menggunakan kamera atau galeri.
- **Viewfinder Laser Dinamis**: Antarmuka pemindai dengan 4 sudut fokus (*corner framing brackets*) dan laser scan animasi.
- **OCR Multi-Modal**: Mendeteksi rumus matematika KaTeX dan gambar figural, kemudian langsung membukanya di ruang AI Tutor.

### 4. 📊 Radar Evaluasi 15 Topik & Analisis Passing Grade
- **Perhitungan Passing Grade Otomatis**: Mendukung 4 jalur formasi (Umum, Cumlaude, Disabilitas, Putra/Putri Papua & 3T).
- **Radar Chart 6–15 Dimensi**: Visualisasi Recharts interaktif yang memetakan kekuatan dan kelemahan spesifik pengguna.
- **Rekomendasi "Dibuat Untukmu"**: Rekomendasi materi belajar harian berdasarkan topik yang paling sering salah pada tryout terakhir.

### 5. 📖 Ruang Baca Kurikulum & Flashcards SRS
- **Ruang Baca Berstruktur**: Formula matematika KaTeX, box "Trik 10 Detik", "Jembatan Keledai", "Awas Jebakan!", contoh bertahap, dan kuis mikro 5 soal.
- **Spaced Repetition System (SRS)**: Flashcards interaktif berbasis algoritma pengulangan berjarak dengan 4 tombol interval (*Lagi, Sulit, Bagus, Mudah*).

### 6. 🛡️ Panel Administrator & Manajemen Bank Soal
- **Role-Based Access Control (RBAC)**: Otorisasi berjenjang (`user`, `editor`, `reviewer`, `admin`).
- **Editor Bank Soal Manual**: Input Markdown KaTeX, penentu bobot TKP (1–5), dan pratinjau langsung berdampingan.
- **Penyusun Paket 110**: Validator komposisi resmi BKN (30 TWK, 35 TIU, 45 TKP).
- **Pipeline Impor Soal PDF**: Arsitektur otomatis ekstraksi berkas soal tryout menjadi draf bank soal siap terbit.

---

## 🔒 Arsitektur Keamanan: Anti-Bocor Kunci Jawaban

UnaCPNS menerapkan prinsip **Security Definer Strict Isolation** pada database Supabase:
```
┌────────────────────────────────────────────────────────┐
│                      Supabase DB                       │
│                                                        │
│  [questions] ─── (status = 'published') ──► Client OK │
│  [question_options] ──────────────────────► Client OK │
│                                                        │
│  [question_keys]         ⛔ TIDAK ADA POLICY SELECT     │
│  [question_explanations] ⛔ UNTUK PENGGUNA TEROTENTIKASI│
└────────────────────────────────────────────────────────┘
```
Kunci jawaban (`question_keys`) dan pembahasan (`question_explanations`) **tidak memiliki RLS policy SELECT** bagi peserta. Nilai soal hanya dihitung di dalam PostgreSQL melalui stored procedure berkeamanan tinggi (`submit_session`) setelah waktu habis atau peserta menekan submit final.

---

## 🛠️ Tech Stack

| Layer | Teknologi | Deskripsi |
| :--- | :--- | :--- |
| **Framework** | [Next.js 16.4.5](https://nextjs.org/) | App Router, Turbopack, React 19, Server Components |
| **Database & Auth** | [Supabase](https://supabase.com/) | PostgreSQL, RLS Policies, Auth SSR, Security Definer Functions |
| **AI Multi-Modal** | [@google/genai v3.0.0](https://github.com/google-gemini/gemini-sdk) | Gemini 3.5 Flash & Gemini 3.5 Flash-Lite |
| **Styling & UI** | [Tailwind CSS v4](https://tailwindcss.com/) | Theme tokens canvas `#FAF8F5`, peach `#FDEBDD`, hero olive `#EAEFCB` |
| **Icons & Visuals** | [Lucide React](https://lucide.dev/) | Icon toolkit konsisten |
| **Charts** | [Recharts v3](https://recharts.org/) | Radar chart performa subtes & bar chart breakdown skor |
| **Math Rendering** | [KaTeX](https://katex.org/) | Render notasi dan rumus matematika super cepat |
| **State Management**| [Zustand](https://zustand-demo.pmnd.rs/) + [idb-keyval](https://github.com/jakearchibald/idb-keyval) | Crash-resilient client-side exam store |

---

## 🚀 Panduan Memulai Cepat (Local Development)

### 1. Prasyarat Sistem
- **Node.js** v20.x atau lebih baru
- **npm** atau **pnpm**
- Akun proyek **Supabase** (gratis)
- **Google Gemini API Key** (dari [Google AI Studio](https://aistudio.google.com/))

### 2. Kloning Repositori
```bash
git clone https://github.com/radositumorang15/unacpns.git
cd unacpns
```

### 3. Pasang Dependensi
```bash
npm install
```

### 4. Konfigurasi Lingkungan (`.env.local`)
Salin berkas contoh konfigurasi:
```bash
cp .env.example .env.local
```
Lengkapi nilainya di `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=https://vphjjtnngnafggcclnng.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_OUJjp4txZ9fLwBvVLwunSA_D57ImsqB

# Google Gemini API
GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_MODEL_FAST=gemini-3.5-flash-lite
GEMINI_MODEL_PRO=gemini-3.5-flash
```

### 5. Migrasi Skema Database Supabase
Buka **SQL Editor** pada Supabase Dashboard Anda dan jalankan skrip berikut:
1. `supabase/migrations/20261107_init_unacpns.sql` (Skema tabel, enum, RLS, dan RPC ujian).
2. `supabase/migrations/20261107_admin_policies.sql` (Kebijakan otorisasi admin & RPC input soal).
3. `supabase/seed.sql` (15 topik resmi, aturan passing grade, dan 10 paket soal awal).

> [!TIP]
> Di Supabase Dashboard, buka **Authentication -> Providers -> Email** lalu matikan toggle **"Confirm email"** agar pendaftaran pengguna langsung aktif tanpa batas kuota email SMTP.

### 6. Jalankan Server Pengembangan
```bash
npm run dev
```
Buka browser di [http://localhost:3000](http://localhost:3000).

---

## 📂 Struktur Direktori Proyek

```
unacpns/
├── public/
│   └── assets/
│       └── 3d/                     # Aset 3D render transparan (hero, unabot, toga)
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── login/              # Halaman Masuk Pejuang NIP & Google OAuth
│   │   │   └── register/           # Pendaftaran akun Pejuang NIP
│   │   ├── admin/                  # Backoffice portal pengelola soal
│   │   │   ├── login/              # Login khusus tim administrator
│   │   │   ├── soal/               # Editor bank soal manual & bobot TKP
│   │   │   ├── impor/              # Pipeline impor PDF soal via Gemini
│   │   │   └── paket/              # Validator paket simulasi CAT 110
│   │   ├── ai-tutor/               # Chat asistensi belajar UnaBot AI
│   │   ├── scanner/                # AI Camera Scanner soal
│   │   ├── dashboard/              # Dashboard utama peserta
│   │   ├── materi/                 # Kurikulum & ruang baca KaTeX
│   │   ├── flashcards/             # Latihan memori SRS interaktif
│   │   ├── leaderboard/            # Peringkat tryout nasional
│   │   ├── library/                # Riwayat tryout & soal tersimpan
│   │   ├── profile/                # Pengaturan profil, target formasi & instansi
│   │   ├── ujian/
│   │   │   ├── start/              # Inisialisasi lembar CAT
│   │   │   ├── [sessionId]/        # Antarmuka ujian CAT BKN (Focus Mode)
│   │   │   └── [sessionId]/hasil/  # Evaluasi passing grade & radar chart
│   │   └── api/                    # Serverless Next.js route handlers
│   ├── components/
│   │   ├── admin/                  # Sidebar & navigasi portal admin
│   │   ├── cards/                  # Kartu interaktif (AiBuddy, HeroCat, StatBox)
│   │   ├── nav/                    # DesktopSidebar, TopBar, FloatingBottomDock
│   │   └── ui/                     # Dialog konfirmasi modern (LogoutDialog)
│   ├── lib/
│   │   ├── gemini.ts               # Google GenAI v3 wrapper & vision prompt
│   │   └── supabase/               # Supabase SSR client, server, & middleware
│   ├── store/
│   │   ├── useExamStore.ts         # Zustand + IndexedDB crash-resilient store
│   │   └── useUserStore.ts         # Zustand user profile & tryout statistics
│   └── types/
│       └── database.ts             # TypeScript types untuk skema database
├── supabase/
│   ├── migrations/                 # Berkas SQL DDL & security definer RPC
│   └── seed.sql                    # Data seed awal simulasi CAT
└── package.json
```

---

## 👨‍💻 Kontribusi & Pengembang

Dikembangkan dengan dedikasi untuk seluruh Pejuang NIP Indonesia oleh:
- **Rado Situmorang** ([@radositumorang15](https://github.com/radositumorang15))

---

## 📄 Lisensi
Hak Cipta © 2026 UnaCPNS. Dilindungi oleh lisensi [MIT](LICENSE).

