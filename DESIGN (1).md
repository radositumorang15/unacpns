# DESIGN.md — Sistem Desain UnaCPNS (v2)

Dokumen ini adalah satu-satunya sumber kebenaran visual untuk UnaCPNS (Next.js App Router + Tailwind CSS). Acuan: tiga screenshot referensi (onboarding, home, eksplorasi subjek, My Library, profil, Ask a Question, AI Scanner). Pasangan dokumen: `PRD UnaCPNS` (termasuk bagian 17, Modul Materi Belajar).

Aturan emas: **setiap elemen UI dan aset 3D di bawah harus bisa ditelusuri ke satu screenshot referensi.** Jika menambah komponen baru, ikuti token di dokumen ini, jangan menciptakan gaya baru.

---

## 1. Karakter Visual

- **Kanvas krem hangat** dengan kartu pastel bertekstur halus (pola garis-garis tipis transparan di latar kartu, seperti di screenshot).
- **Oranye menyala sebagai satu-satunya aksen aksi.** Semua CTA, tab aktif, tombol kirim, dan FAB tengah memakai oranye. Warna pastel hanya untuk pengelompokan konten.
- **Sudut besar dan lembut** (squircle), bayangan tipis berlapis, tombol berbentuk pill.
- **Maskot dan ikon 3D clay matte** sebagai satu-satunya ilustrasi. Tidak dicampur dengan ikon flat berwarna.
- **Judul dengan satu frasa oranye** hanya pada tiga tempat bernama: hero onboarding, banner UnaBot, kartu hero CAT (sesuai screenshot). Di tempat lain judul berwarna charcoal polos.

---

## 2. Design Tokens

### 2.1 Warna

| Token | Hex | Pemakaian |
| --- | --- | --- |
| `canvas` | `#FAF8F5` | Latar halaman |
| `surface` | `#FFFFFF` | Dock, sidebar, input bar, modal |
| `subtle` | `#F3EFEA` | Pill tidak aktif, skeleton, pembatas |
| `peach` | `#FDEBDD` | Latar kartu UnaBot dan header eksplorasi (kartu "Start With" di screenshot) |
| `hero-olive` | `#EAEFCB` | Latar kartu hero Simulasi CAT / Library |
| `una-orange` | `#FF6B00` | CTA, tab aktif, FAB |
| `una-orange-hover` | `#E65C00` | Hover/pressed |
| `una-orange-soft` | `#FFF0E5` | Tombol sekunder (Lewati), fokus ring, badge |
| `una-gold` | `#FFD54F` | Badge Subscribe/VIP (teks `#1E1E24`) |
| `ink` | `#18181B` | Judul, angka |
| `muted` | `#64748B` | Teks sekunder, timestamp |

**Pastel subjek** (kartu materi, My Library, kotak statistik):

| Subtes | Latar | Border | Teks/badge | Ikon 3D |
| --- | --- | --- | --- | --- |
| TWK | `#E3F1E1` | `#C8E6C9` | `#1B5E20` | `icon-3d-twk` |
| TIU | `#DCEEFA` | `#BBDEFB` | `#0D47A1` | `icon-3d-tiu` |
| TKP | `#EBDDF3` | `#E1BEE7` | `#4A148C` | `icon-3d-tkp` |
| Tryout/VIP | `#FBF1CF` | `#FFECB3` | `#8A4B00` | `icon-3d-tryout-vip` |

**Status CAT:** terjawab `#10B981`, ragu `#F59E0B`, kosong `#EF4444` (pada grid dipakai tint lembut + angka kontras). Peringatan timer: oranye saat ≤ 15 menit, merah saat ≤ 5 menit (tanpa berkedip; lihat 8.3).

**Kontras:** teks `ink` di atas semua pastel ≥ 7:1; teks `muted` hanya di atas `surface`/`canvas`. Teks putih hanya di atas `una-orange` untuk ukuran ≥ 14px bold.

### 2.2 Tipografi

| Peran | Font | Bobot |
| --- | --- | --- |
| Judul & UI | Plus Jakarta Sans | 600, 700, 800 |
| Teks soal & pembahasan | Inter | 400, 500, 600 |
| Timer & angka statistik | JetBrains Mono / `tabular-nums` | 600 |

Skala: Hero `clamp(1.75rem, 3vw, 2.5rem)`/800; H1 24→30px/700; H2 18→20px/700; body 14–16px; caption 12px. Teks soal CAT: Kecil 14px, Normal 16px (line-height 1.75), Besar 18px. Panjang baris wacana maksimal 75 karakter.

### 2.3 Radius, Bayangan, Jarak

| Token | Nilai | Pemakaian |
| --- | --- | --- |
| `radius-card` | 24px | Kartu subjek, kartu daftar, kotak statistik |
| `radius-hero` | 28px | Kartu hero, banner UnaBot, kartu profil |
| `radius-pill` | 9999px | Tombol, filter, input bar, dock |
| `radius-control` | 14px | Tombol ikon persegi (menu grid, notifikasi) |
| `shadow-soft` | `0 8px 30px rgba(24,24,27,.04)` | Kartu putih |
| `shadow-dock` | `0 12px 40px rgba(24,24,27,.10)` | Dock navigasi |
| `shadow-glow` | `0 8px 20px rgba(255,107,0,.28)` | Tombol/FAB oranye |

Jarak dasar 4px; padding kartu 20px (hero 24px); jarak antar kartu 12–16px; padding horizontal halaman 16px (mobile), 24px (tablet), 32px (desktop).

### 2.4 CSS (Tailwind v4, `app/globals.css`)

```css
@import "tailwindcss";

@theme {
  --color-canvas: #FAF8F5;
  --color-surface: #FFFFFF;
  --color-subtle: #F3EFEA;
  --color-peach: #FDEBDD;
  --color-hero-olive: #EAEFCB;
  --color-una-orange: #FF6B00;
  --color-una-orange-hover: #E65C00;
  --color-una-orange-soft: #FFF0E5;
  --color-una-gold: #FFD54F;
  --color-ink: #18181B;
  --color-muted: #64748B;
  --color-twk: #E3F1E1;
  --color-tiu: #DCEEFA;
  --color-tkp: #EBDDF3;
  --color-tryout: #FBF1CF;

  --radius-card: 1.5rem;
  --radius-hero: 1.75rem;
  --radius-control: 0.875rem;

  --shadow-soft: 0 8px 30px rgba(24, 24, 27, 0.04);
  --shadow-dock: 0 12px 40px rgba(24, 24, 27, 0.10);
  --shadow-glow: 0 8px 20px rgba(255, 107, 0, 0.28);

  --font-sans: var(--font-plus-jakarta), system-ui, sans-serif;
  --font-body: var(--font-inter), system-ui, sans-serif;
  --font-mono: var(--font-jetbrains), ui-monospace, monospace;
}

@keyframes float-slow {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-6px) rotate(1.5deg); }
}
.animate-3d-float { animation: float-slow 4s ease-in-out infinite; }

/* Tekstur garis tipis pada kartu pastel (lihat screenshot) */
.card-texture {
  background-image: repeating-linear-gradient(
    135deg, rgba(255,255,255,.35) 0 2px, transparent 2px 22px);
}

@media (prefers-reduced-motion: reduce) {
  .animate-3d-float { animation: none; }
  * { scroll-behavior: auto !important; }
}
```

Jika proyek memakai Tailwind v3, petakan token yang sama ke `theme.extend` di `tailwind.config.ts`.

---

## 3. Aset 3D

> Catatan: file gambar tidak dibuat oleh dokumen ini. Buat dengan prompt di 3.3 (atau minta desainer), lalu simpan sesuai manifest. Selama aset belum ada, pakai fallback di kolom terakhir agar UI tetap berfungsi.

### 3.1 Manifest

Semua file: `.webp` transparan (RGBA), diekspor 2x, kualitas 85, disimpan di `public/assets/3d/`. Ukuran di bawah adalah ukuran asli; tampilan mengikuti tabel 3.2.

| File | Ukuran | Berat maks | Isi | Fallback |
| --- | --- | --- | --- | --- |
| `hero-pejuang-nip.webp` | 800×800 | 90 KB | Karakter pria ceria duduk di beanbag oranye, kemeja putih + dasi + celana krem, laptop di pangkuan, tangan terangkat; buku terbuka biru di belakang; simbol π², ×, ÷, +, −, "+1" melayang; pin Garuda emas di dada | Ilustrasi flat satu warna oranye |
| `unabot-mascot.webp` | 400×400 | 40 KB | Robot putih-biru dengan mata layar ramah, aksen oranye di telinga dan badan, tangan melambai | Ikon `Bot` (lucide) di lingkaran `una-orange-soft` |
| `unabot-idea.webp` | 400×400 | 40 KB | Robot yang sama memegang bohlam menyala (header eksplorasi) | `unabot-mascot` |
| `banner-cat-toga.webp` | 600×450 | 70 KB | Topi toga hitam berjumbai emas di atas tumpukan buku biru dan kuning, gulungan ijazah berpita merah, pembatas buku merah | Ikon `GraduationCap` besar |
| `icon-3d-twk.webp` | 256×256 | 20 KB | Perisai Garuda emas dengan pita merah-putih | Ikon `Landmark` |
| `icon-3d-tiu.webp` | 256×256 | 20 KB | Otak pastel biru, petir oranye, kubus angka | Ikon `Brain` |
| `icon-3d-tkp.webp` | 256×256 | 20 KB | Lencana hati dan jabat tangan ungu pastel | Ikon `HeartHandshake` |
| `icon-3d-tryout-vip.webp` | 256×256 | 20 KB | Mahkota emas dan stopwatch oranye | Ikon `Crown` di kotak emas |
| `avatar-default.webp` | 128×128 | 8 KB | Avatar 3D netral untuk pengguna tanpa foto | Inisial nama |

Sediakan juga `blur` placeholder (data URL 10 px) untuk setiap file agar tidak terjadi lonjakan layout.

### 3.2 Penempatan dan Ukuran

| Aset | Halaman / komponen | Ukuran tampil | Posisi | `priority` |
| --- | --- | --- | --- | --- |
| `hero-pejuang-nip` | `/welcome` (mobile), panel kiri `/login` `/register` (desktop) | 280–340 px (mobile), 420 px (desktop) | Tengah atas; simbol matematika `animate-3d-float` dengan delay berbeda | Ya |
| `unabot-mascot` | Banner UnaBot di `/dashboard` dan `/materi` | 96 px | Menyembul keluar kartu: `absolute -top-5 right-3 z-10` | Ya (hanya di dashboard) |
| `unabot-mascot` | Halaman Ask a Question, AI Scanner, hasil pembahasan AI | 72–80 px | Pojok kanan atas header | Tidak |
| `unabot-idea` | Header `/materi`, `/tryout` | 88 px | Kiri teks motivasi | Tidak |
| `banner-cat-toga` | Kartu hero Simulasi CAT `/dashboard`, kartu Library | 180 px (mobile) – 220 px (desktop) | Tengah atas kartu | Ya (dashboard) |
| `icon-3d-twk/tiu/tkp` | `SubjectCard`, kartu Library tersimpan, kotak statistik | 56 px (`w-14 h-14`) | Kanan atas kartu, `drop-shadow-[0_8px_12px_rgba(0,0,0,.08)]` | Tidak (lazy) |
| `icon-3d-tryout-vip` | Banner Upgrade, kartu paket Tryout Akbar | 48–56 px | Kotak emas di kiri banner | Tidak |

### 3.3 Prompt Pembuatan Aset (gaya seragam)

Gunakan awalan yang sama untuk semua aset agar konsisten:

> "3D clay-style illustration, soft matte material, rounded chunky forms, warm studio lighting with gentle rim light, subtle ambient occlusion, pastel colors with vibrant orange (#FF6B00) accent, friendly and playful, isolated on transparent/pure white background, no text, no logo, centered, front three-quarter view."

Lalu tambahkan subjek per aset (kolom "Isi" di 3.1). Setelah dibuat: hapus latar, rapikan tepi, ekspor WebP RGBA, uji di atas `#FAF8F5` dan di atas setiap warna pastel. Tampilan harus tetap jelas tanpa halo putih.

### 3.4 Aturan Pemakaian

1. **Maksimal satu ilustrasi besar (hero/maskot) per layar**, plus ikon subjek kecil.
2. **Dilarang di ruang ujian CAT** (`/ujian/*`): tanpa maskot, tanpa ikon 3D, tanpa animasi. Maskot kembali di Modal Selesai dan halaman Rapor.
3. Animasi `animate-3d-float` hanya pada hero onboarding dan maskot banner; tidak pada ikon di dalam daftar.
4. Semua gambar memakai `next/image` dengan `width`/`height` eksplisit, `alt` bermakna (dekoratif: `alt=""`), `sizes` sesuai tabel 3.2.
5. Ikon UI fungsional (kamera, mic, kirim, panah, bookmark, unduh, chevron) memakai **lucide-react**, stroke 1.75, ukuran 20 px. Ikon 3D tidak dipakai untuk fungsi tombol.

---

## 4. Navigasi dan Shell Aplikasi

### 4.1 Mobile (< 768 px) — Floating Bottom Dock

Sesuai screenshot: bar putih melayang, `rounded-full`, `shadow-dock`, margin bawah 12 px + safe-area. Lima slot:

| Slot | Ikon | Tujuan |
| --- | --- | --- |
| 1 | Home | `/dashboard` |
| 2 | Search | `/materi` (eksplorasi) |
| 3 (tengah) | Sparkles dalam lingkaran oranye 56 px, terangkat 14 px dari dock, `shadow-glow` | `/ai-tutor` (Tanya UnaBot / Scan) |
| 4 | Library | `/library` |
| 5 | User | `/profile` |

Item aktif: ikon oranye di dalam lingkaran `una-orange-soft`; item lain `muted`. Latar dock memiliki lekukan lembut di sekitar FAB. Konten halaman diberi `padding-bottom: 104px`.

Top bar semua halaman utama: kiri tombol grid-menu (kotak 44 px, `radius-control`, latar `surface`); kanan badge **Subscribe** (pill emas + ikon mahkota) di dashboard dan eksplorasi, ikon lonceng di Library, ikon pengaturan-profil di Profil.

### 4.2 Tablet (768–1023 px)

Navigation rail kiri 80 px (ikon + label kecil), FAB AI di bagian atas rail. Grid konten 2 kolom.

### 4.3 Desktop (≥ 1024 px)

Tiga panel:

- **Sidebar kiri 260 px:** logo, menu berlabel, tombol besar oranye "Tanya UnaBot", kartu Upgrade di bawah.
- **Tengah `max-w-4xl`:** konten halaman; kartu subjek `grid-cols-3`.
- **Panel kanan 320 px** (hanya `/dashboard`, `/materi`, `/library`): hitung mundur hari tes, mini grafik target vs skor terakhir, Top 5 leaderboard.

Ruang ujian dan halaman admin tidak memakai shell ini.

---

## 5. Spesifikasi Layar (mengikuti screenshot)

### 5.1 `/welcome` — Onboarding (screenshot 1, kiri)

- Latar krem dengan pola samar. `hero-pejuang-nip` di bagian atas (±55% tinggi layar).
- Panel bawah putih transparan `rounded-hero`: headline *"Tembus NIP impian dengan 10.000+ soal dan simulasi CAT yang akurat"* (frasa "10.000+ soal" oranye).
- **Slide-to-start:** pill oranye penuh lebar, tinggi 56 px, knob bulat di kiri berisi chevron, teks "Mulai" di tengah, chevron `>>>` memudar di kanan. Seret knob ≥ 80% untuk lanjut; di desktop dan untuk aksesibilitas, tombol juga dapat diklik/Enter.
- Di bawahnya tombol **Lewati** (pill `una-orange-soft`, teks `ink`).
- Desktop: layar terbagi dua; kiri ilustrasi + kartu testimoni, kanan form masuk/daftar di kartu putih.

### 5.2 `/dashboard` — Home (screenshot 1 tengah, screenshot 2 kiri)

Urutan vertikal:

1. Top bar (grid-menu, Subscribe).
2. **Banner UnaBot** (`peach`, `radius-hero`): avatar pengguna 40 px + caption "Teman belajar AI-mu" + judul **"Mulai bareng UnaBot"**; maskot menyembul di kanan atas; di bawahnya input bar pill (`surface`): tombol kamera bulat, tombol mic bulat, field "Tanya soal atau trik cepat…", tombol kirim bulat oranye.
3. Heading **Simulasi CAT** + tautan "Lihat semua".
4. **Kartu hero CAT** (`hero-olive`, `radius-hero`, tinggi ±300 px mobile): `banner-cat-toga` di tengah atas; teks kiri bawah "Uji kesiapan **Tryout SKD** 110 soal"; tombol bulat oranye 48 px dengan ikon panah diagonal di kanan bawah. Jika ada sesi aktif: teks berubah menjadi "Lanjutkan Tryout Nasional #4 — sisa 42 menit".
5. Heading **Dibuat untukmu** + "Lihat semua": daftar kartu rekomendasi latihan (judul, subtes, durasi baca, tingkat: Mudah/Sedang/HOTS) berwarna pastel subjek, bertumpuk vertikal.

### 5.3 `/materi` dan `/tryout` — Eksplorasi (screenshot 1 kanan)

- Header `peach`: `unabot-idea` di kiri, teks "Siap bantu kamu tembus NIP dengan **10.000+ pembahasan**" di kanan.
- Di bawahnya filter pill dalam satu wadah: aktif oranye + teks putih; tidak aktif putih. Isi: Semua, Coba gratis, Terpopuler, TWK, TIU, TKP, Tryout Akbar (scroll horizontal di mobile).
- Heading **Subjek cepat** + "Lihat semua".
- **SubjectCard** (lihat 6.1), disusun vertikal (mobile) / grid (tablet-desktop). Warna latar bergantian mengikuti subtes, bukan acak.

### 5.4 `/library` — Koleksi Saya (screenshot 2 tengah)

- Judul **My Library → "Koleksi Saya"** (kata "Koleksi" oranye) dan subjudul "Pantau tryout dan soal tersimpan".
- Dua kartu hitung berdampingan: kiri aksen biru muda "**12** Tryout selesai", kanan aksen kuning muda "**08** Soal tersimpan"; angka di dalam kotak pastel 44 px, label 2 baris.
- **Segmented control**: "Riwayat" (aktif oranye) dan "Tersimpan".
- Kartu tersimpan: latar pastel subjek; chip subtes kiri atas (putih transparan); rating/tingkat `★ 4.9` kanan atas; judul soal 2 baris; "Disimpan 3 hari lalu" kiri bawah; dua tombol bulat putih kanan bawah (bookmark, unduh).
- Tab Riwayat: kartu sesi dengan skor total, status Lulus/Belum, dan tombol "Lihat pembahasan".

### 5.5 `/profile` — Profil (screenshot 2 kanan)

- Kartu identitas: avatar, nama, email, chip "Free Plan"/"Pejuang NIP Pro" (kanan), baris target formasi.
- Tiga kotak statistik pastel sejajar: ungu `#EDE7F6` "12 Tryout", hijau `#E3F1E1` "07 Lulus PG", biru `#E1F5FE` "435 Skor tertinggi".
- **Banner Upgrade:** gradasi buram hangat kuning → oranye → merah muda; kotak emas dengan `icon-3d-tryout-vip` di kiri; teks "Upgrade ke Pro — buka semua Tryout Akbar dan UnaBot tanpa batas"; tombol pill hitam "Upgrade" dengan ikon panah.
- Daftar pengaturan (kartu putih, ikon di lingkaran `subtle`, judul + deskripsi, chevron): Target formasi dan instansi, Notifikasi, Bantuan dan FAQ, Pengaturan aplikasi. Terakhir tombol lebar **Keluar** dengan ikon.

### 5.6 `/ai-tutor` — Tanya UnaBot (screenshot 3, tengah)

- Header: tombol grid-menu, judul **Tanya UnaBot** (kata "UnaBot" oranye), subjudul "Bantuan untuk soal SKD-mu", maskot kanan atas.
- Input teks "Ketik soalmu" dengan tombol kamera dan mic di kiri.
- Kartu **Foto soal**: area unggah garis putus-putus dengan ikon kamera dan tombol oranye **Pilih foto**.
- Dropdown **Subtes** (TWK/TIU/TKP) dan kolom **Catatan tambahan**.
- Tombol utama oranye "Bedah soal".
- Hasil: kartu putih berstruktur. TIU: tab "Cara konsep" dan "Cara cepat 10 detik". TKP: daftar opsi dengan lencana nilai 5–1. Tombol "Simpan ke koleksi".

### 5.7 `/scanner` — AI Scanner (screenshot 3, kanan)

- Header "AI Scanner" dengan judul **Pindai soalmu…** (frasa oranye), tombol kembali, ikon riwayat dan bookmark.
- Viewfinder `radius-card` dengan empat siku pembidik putih/oranye dan garis laser animasi vertikal (dinonaktifkan saat reduced motion).
- Bar progres `h-2.5` pada `una-orange-soft` dengan isi oranye dan label persentase di bawahnya ("75% Memindai teks dan rumus").
- Kontrol bawah: galeri (kiri), tombol rana hitam besar (tengah), mic (kanan).

### 5.8 `/leaderboard`

Segmented control "Nasional | Per paket". Baris peringkat berbentuk kartu putih: nomor, avatar, nama, total skor, tiga mini-skor TWK/TIU/TKP, chip Lulus (hijau) / Belum (abu). Tiga teratas mendapat latar `tryout`. Baris pengguna sendiri disematkan di bawah layar.

---

## 6. Komponen Inti

### 6.1 `SubjectCard`

- Wadah: `rounded-card p-5 card-texture`, latar pastel subjek, `border` 1 px warna border subjek, `hover:-translate-y-0.5` hanya pada perangkat yang mendukung hover.
- Baris atas: judul (`font-bold text-lg`) di kiri; ikon 3D 56 px di kanan atas.
- Deskripsi `line-clamp-2 text-sm text-ink/70`.
- Footer: metadata (ikon dokumen + "30 soal", ikon mata + "7,2 rb") di kiri; tombol pill di kanan: **Coba gratis** (putih, teks `ink`) atau **Mulai latihan** (oranye, teks putih) atau **Pro** (emas, ikon mahkota) untuk konten berbayar.
- Status: terkunci menampilkan ikon gembok kecil; selesai menampilkan centang dan persen akurasi.

### 6.2 `AiBuddyBanner`

`peach rounded-hero p-5 relative overflow-visible`; konten kiri diberi `pr-24` agar tidak tertimpa maskot; input bar `surface rounded-full p-1.5 pl-3` tinggi 52 px; tombol kamera/mic 40 px `bg-subtle`; tombol kirim 40 px oranye + `shadow-glow`, `active:scale-95`.

### 6.3 `HeroCatCard`

`hero-olive rounded-hero p-6 overflow-hidden`; seluruh kartu dapat diklik; tombol panah 48 px berputar 12° saat hover; chip kecil putih di atas judul: "Sesuai KepmenPAN-RB 321/2024".

### 6.4 `SegmentedControl`

Wadah `bg-surface p-1.5 rounded-full border`; item aktif `bg-una-orange text-white shadow-glow`; transisi geser latar 200 ms. Wajib `role="tablist"`.

### 6.5 `FilterPills`

Pill tinggi 40 px; aktif oranye; tidak aktif putih dengan border halus; scroll horizontal tanpa scrollbar; fokus terlihat dengan ring `una-orange` 2 px.

### 6.6 `StatBox`

Kotak pastel `rounded-card`, angka 24 px/800 dalam `font-mono tabular-nums`, label 12 px `muted`.

### 6.7 `UpgradeBanner`

Gradasi `from-[#FFF3E0] via-[#FFB74D] to-[#FF6B00]`, tombol `bg-zinc-900 text-white rounded-full`. Hanya tampil untuk pengguna Free; pengguna Pro melihat kartu status langganan dan tanggal berakhir.

### 6.8 State Kosong, Memuat, Galat

- **Memuat:** skeleton `bg-subtle` dengan bentuk sama persis dengan kartu (hindari CLS).
- **Kosong:** ilustrasi `unabot-mascot` kecil + satu kalimat + satu tombol aksi (contoh: "Belum ada soal tersimpan. Simpan soal sulit dari pembahasan.").
- **Galat:** pesan menjelaskan apa yang terjadi dan cara memperbaikinya; tidak meminta maaf berlebihan; tombol "Coba lagi".

---

## 7. Gaya Tulisan (Microcopy)

Bahasa Indonesia santai-sopan, kalimat aktif, huruf kapital hanya di awal kalimat. Tombol menyebut hasilnya: "Mulai tryout", "Simpan jawaban", "Selesaikan ujian", "Terbitkan soal". Nama aksi sama di seluruh alur (tombol "Terbitkan" menghasilkan toast "Soal diterbitkan"). Gunakan istilah resmi: TWK, TIU, TKP, Passing Grade, SKD.

---

## 8. Ruang Ujian CAT (`/ujian/[sessionId]`)

### 8.1 Prinsip

Tanpa dock, sidebar, maskot, atau animasi. Kanvas tetap `canvas` hangat, kartu `surface`, tombol aksi oranye. Kepadatan informasi mengikuti CAT BKN: fokus pada soal dan grid nomor.

### 8.2 Layout

- **Desktop ≥ 1024 px:** kiri 72% area soal; kanan 28% panel sticky (timer, grid nomor, tombol Selesai).
- **Tablet dan mobile:** area soal penuh; header sticky berisi judul paket kecil, timer, tombol "Daftar soal (45/110)" yang membuka bottom sheet berisi grid.
- **Header:** judul paket, bar progres terjawab, kontrol ukuran teks A- / A / A+, indikator sinkron ("Tersimpan", "Menyimpan…", "Offline — jawaban aman di perangkat").
- **Soal:** label subtes + nomor ("TIU · 42 dari 110"), wacana/gambar (klik untuk zoom), lima opsi sebagai kartu besar A–E (tinggi minimum 56 px, seluruh kartu dapat diklik, opsi terpilih berbingkai oranye 2 px + latar `una-orange-soft`).
- **Footer sticky:** Sebelumnya · **Ragu-ragu** (amber, toggle) · **Simpan dan lanjut** (oranye).
- **Grid nomor:** kotak 40 px; terjawab hijau tint, ragu kuning tint, kosong abu; nomor aktif berbingkai oranye. Filter cepat: Semua, TWK 1–30, TIU 31–65, TKP 66–110, Ragu, Kosong. Mobile: 6 kolom; desktop: 5 kolom.
- **Shortcut:** `A`–`E` pilih opsi, `N`/`P` lanjut/kembali, `R` ragu. Tampilkan petunjuk shortcut di tooltip.

### 8.3 Timer

`font-mono tabular-nums`, format `MM:SS`. Normal: `ink`. ≤ 15 menit: oranye. ≤ 5 menit: merah dengan ikon jam; tanpa berkedip (mengurangi gangguan), cukup pengumuman layar-pembaca (`aria-live="polite"`) pada 15, 5, dan 1 menit tersisa. Saat habis: modal non-dismissable "Waktu habis, jawabanmu sedang dikirim".

### 8.4 Modal Selesai Ujian

Di sini maskot muncul kembali (`unabot-mascot` 96 px). Ringkasan: terjawab, ragu, kosong; tombol "Kembali" (sekunder) dan "Selesaikan ujian" (oranye). Peringatan khusus bila masih ada soal kosong atau ragu.

---

## 9. Rapor Hasil

- Kartu skor utama: total / 550, chip status **Lulus passing grade** (hijau) atau **Belum lulus** (merah muda) beserta formasi yang dipakai.
- Tiga bar ambang (TWK, TIU, TKP): isi berwarna subjek, garis penanda ambang, angka skor vs minimal. Untuk formasi Cumlaude/Disabilitas/Papua tampilkan ambang total dan TIU saja.
- Radar chart 15 sub-topik (Recharts), warna garis oranye, area `una-orange-soft`; di bawahnya daftar tiga topik terlemah dengan tombol "Latihan topik ini".
- Pembahasan per soal: kartu dengan jawaban pengguna, kunci, penjelasan, "Cara cepat" (TIU), dan daftar bobot opsi 5→1 (TKP) dengan lencana angka.

---

## 10. Panel Admin (`/admin`)

Mewarisi token yang sama, tetapi lebih padat dan tanpa maskot atau ilustrasi 3D (ikon 3D hanya pada kartu ringkasan subtes).

**Layout:** sidebar kiri 240 px (collapsible) + top bar (pencarian global, notifikasi antrean impor, avatar). Konten `max-w-7xl`. Di bawah 1024 px sidebar menjadi drawer; tabel berubah menjadi daftar kartu.

**Komponen khusus:**

| Komponen | Spesifikasi |
| --- | --- |
| Tabel data | Baris 48 px, header sticky, filter chip di atas, pilih baris + aksi massal, paginasi server-side, kolom dapat disembunyikan |
| Editor soal | Dua kolom: form di kiri, **pratinjau langsung** gaya ruang ujian di kanan; Markdown + KaTeX; unggah gambar dengan pratinjau |
| Penyetel bobot TKP | Lima baris opsi dapat diseret ke slot 5, 4, 3, 2, 1; validasi merah bila ada bobot ganda |
| Unggah PDF | Dropzone besar `radius-hero` garis putus-putus, pilihan subtes/paket/mode kunci, estimasi biaya sebelum mulai |
| Kartu progres impor | Bar oranye, "Halaman 34/60 · 71 soal terdeteksi", tombol ulangi halaman gagal; diperbarui lewat Realtime |
| **Layar review impor** | Panel kiri penampil PDF dengan sorotan area soal aktif; panel kanan form draf; lencana confidence (hijau ≥ 0,9, amber 0,7–0,89, merah < 0,7) dan daftar isu; pintasan `J`/`K` pindah draf, `Enter` terima, `X` buang |
| Penyusun paket | Dua panel: bank soal (kiri) dan slot 1–110 (kanan, bergaris per subtes); penghitung "TWK 28/30 · TIU 35/35 · TKP 45/45"; tombol Terbitkan nonaktif sampai komposisi valid |
| Status konten | Chip: Draf (abu), Review (amber), Terbit (hijau), Arsip (slate) |

---

## 11. Modul Materi Belajar (peserta) dan Generator Materi (admin)

Melengkapi PRD bagian 17. Materi dihasilkan dengan bantuan Gemini API, direview manusia, lalu disajikan sebagai konten statis. Karena itu UI peserta tidak memiliki tombol "Generate"; satu-satunya fitur AI di sisi peserta adalah **Tanya UnaBot** dan **Rencana belajar**.

### 11.1 Peta Halaman Peserta

| Rute | Layar | Shell |
| --- | --- | --- |
| `/materi` | Beranda materi | Shell utama (dock/sidebar) |
| `/materi/[subtes]` | Daftar topik satu subtes | Shell utama |
| `/materi/[subtes]/[topik]` | Daftar bab + progres | Shell utama |
| `/materi/[subtes]/[topik]/[bab]` | **Ruang baca** | Shell baca (11.3) |
| `/materi/cari` | Hasil pencarian | Shell utama |
| `/flashcards` | Sesi flashcard | Shell fokus ringan |
| `/rencana-belajar` | Jadwal belajar harian | Shell utama |

### 11.2 `/materi` — Beranda Materi

Turunan layar eksplorasi (5.3), dengan urutan:

1. Banner `peach` dengan `unabot-idea` dan teks "Belajar terarah, bab demi bab" + input pencarian pill (ikon kaca pembesar, placeholder "Cari rumus, pasal, atau topik…").
2. **Lanjutkan belajar:** satu kartu lebar `surface` berisi judul bab terakhir, bar progres oranye, persen, tombol bulat panah oranye. Jika belum ada riwayat, kartu berubah menjadi ajakan "Mulai dari Pilar Negara".
3. **Tiga kartu subtes** (TWK, TIU, TKP) bertumpuk di mobile dan berjajar di desktop: latar pastel subtes, ikon 3D 56 px, judul, "5 topik · 22 bab", bar progres tipis, tombol pill "Buka".
4. **Fokus untukmu:** daftar bab rekomendasi dari topik dengan akurasi terendah; setiap kartu memuat chip topik, estimasi baca ("6 menit"), dan chip tingkat (Dasar, Menengah, HOTS).
5. **Kartu Rencana belajar** (`tryout` pastel) dengan `unabot-study` dan tombol "Atur jadwal".

### 11.3 Halaman Topik dan Daftar Bab

- Header kartu pastel subtes dengan ikon 3D, judul topik, ringkasan dua baris, progres melingkar kecil (persen).
- Daftar bab sebagai kartu putih bertumpuk, tiap kartu: nomor urut, judul, estimasi menit, status di kanan (kosong / setengah lingkaran / centang hijau), lencana **Pro** emas untuk bab berbayar, ikon gembok bila terkunci.
- Bab terkunci tetap dapat dibuka pratinjau 2 blok pertama, diikuti kartu ajakan Upgrade.
- Di bawah daftar: kartu **Kuis topik** (butter pastel) dengan tombol "Latihan topik ini".

### 11.4 Ruang Baca `/materi/[subtes]/[topik]/[bab]`

**Shell baca:** dock bawah disembunyikan agar layar lega; sebagai gantinya ada bilah aksi bawah melayang (pill putih): **Sebelumnya** (ikon panah), **Tandai selesai** (oranye, berubah menjadi centang hijau setelah diklik), **Berikutnya**. Maskot tidak tampil di area baca; `unabot-mascot` hanya muncul pada tombol Tanya UnaBot dan state kosong.

**Layout**

- **Mobile:** satu kolom, lebar baca penuh dengan padding 16 px.
- **Tablet:** satu kolom `max-w-[680px]` di tengah.
- **Desktop:** kiri daftar isi bab 280 px (sticky, bab aktif berbingkai oranye lembut), tengah artikel `max-w-[720px]`, kanan kosong atau panel Tanya UnaBot 340 px bila dibuka.

**Header sticky:** tombol kembali, judul bab terpotong satu baris, bar progres baca 3 px oranye di dasar header, tombol ukuran teks (A-, A, A+), ikon bookmark.

**Tipografi baca:** Inter 16 px, tinggi baris 1,75, paragraf berjarak 16 px, judul blok Plus Jakarta Sans 700; panjang baris maksimal 75 karakter; rumus KaTeX 1,05em dengan scroll horizontal di dalam bloknya.

**Blok materi** (satu komponen per tipe pada `materials.blocks`):

| Blok | Tampilan | Ikon lucide |
| --- | --- | --- |
| `concept` Konsep | Paragraf di atas latar `canvas`, judul blok oranye hanya pada label kecil di atasnya | `BookOpen` |
| `formula` Rumus | Kartu `surface` bergaris tipis, rumus tengah KaTeX, catatan syarat pakai di bawahnya, tombol salin | `Sigma` |
| `trick` Trik cepat | Latar `tryout` (butter), label "Trik 10 detik", langkah bernomor | `Zap` |
| `mnemonic` Jembatan keledai | Latar `tkp` (lavender), singkatan besar `font-extrabold`, arti tiap huruf di baris bawah | `Lightbulb` |
| `warning` Awas jebakan | Latar `#FDE8E8`, border `#F5B5B5`, teks `ink` | `AlertTriangle` |
| `example` Contoh soal | Kartu `surface`; soal, tombol "Lihat langkah" yang membuka penyelesaian bertahap satu langkah per ketukan | `ListChecks` |
| `diagram` Peta konsep | Diagram Mermaid dalam wadah `rounded-card`, dapat digulir dan di-zoom | `Network` |
| `tkp_pattern` Pola nilai | Daftar opsi contoh dengan lencana bobot 5 sampai 1 (hijau tua ke abu) | `ListOrdered` |
| `source` Rujukan | Daftar tautan sumber di akhir bab, ukuran 12 px, tanpa dekorasi | `Link` |

Setiap blok memiliki jarak 20 px; lebih dari tiga blok berwarna berturut-turut dihindari oleh editor (guideline admin) agar halaman tidak ramai.

**Lencana keterbukaan AI:** di bawah judul bab, chip kecil `subtle` "Dibantu AI · Diverifikasi editor · Diperbarui 3 Nov 2026" dengan ikon `ShieldCheck`. Mengetuknya membuka sheet kecil berisi nama pereview, tanggal tinjauan, dan daftar sumber.

**Tanya UnaBot kontekstual:** saat peserta memblok teks, muncul popover pill hitam kecil dengan dua aksi: "Tanya UnaBot" dan "Catat". Tanya UnaBot membuka bottom sheet (mobile) atau panel kanan (desktop) berisi kutipan teks yang diblok, kotak input, dan jawaban yang mengalir (*streaming*). Sheet menampilkan sisa kuota ("4 pertanyaan tersisa hari ini") dan disclaimer satu baris bahwa jawaban dapat keliru dan perlu dibandingkan dengan materi.

**Kuis mikro (akhir bab):** kartu pastel subtes berisi 5 soal satu per satu dengan opsi besar A sampai E, umpan balik langsung setelah memilih (hijau/merah lembut + penjelasan), lalu ringkasan "4 dari 5 benar" dan tombol "Ulangi yang salah". Pembahasan dibuka setelah jawaban dipilih; kunci tidak ada di payload awal (PRD bagian 8).

**Flashcard bab:** tombol "Buat kartu ulasan" di akhir bab menambahkan kartu bab ini ke antrean `/flashcards`.

**Lapor kesalahan:** tautan teks kecil "Ada yang keliru?" di kaki bab; membuka sheet dengan pilihan alasan dan kolom catatan.

### 11.5 `/flashcards` — Pengulangan Berjarak

- Kanvas `canvas`, kartu putih besar `rounded-hero` di tengah dengan proporsi 3:4 (mobile) atau 4:3 (desktop); sisi depan berisi istilah/pertanyaan, sisi belakang jawaban. Balik dengan ketuk atau tombol `Spasi`; animasi putar 300 ms (diganti fade bila reduced motion).
- Warna pita tipis di tepi atas kartu mengikuti subtes.
- Setelah dibalik, empat tombol pill: **Lagi** (merah muda), **Sulit** (amber lembut), **Bagus** (hijau lembut), **Mudah** (biru lembut); masing-masing menampilkan interval berikutnya ("1 hari", "3 hari"). Shortcut `1` sampai `4`.
- Atas: penghitung "12 kartu jatuh tempo", bar progres sesi, tombol keluar. Selesai: layar ringkasan dengan `unabot-mascot` dan tombol "Lanjut belajar".

### 11.6 `/rencana-belajar` — Rencana Belajar

- Header `peach` dengan `unabot-study`, teks "Rencanamu menuju hari tes" dan hitung mundur hari ("68 hari lagi").
- Strip minggu horizontal (chip hari); hari ini dibingkai oranye.
- Daftar tugas hari terpilih sebagai kartu: bab untuk dibaca, kuis mikro, flashcard jatuh tempo, tryout; tiap kartu memiliki kotak centang bulat, chip subtes, dan estimasi menit.
- Tombol "Sesuaikan rencana" membuka form singkat (hari dan jam belajar, target skor); tombol "Buat ulang dengan UnaBot" menjalankan generasi berkuota dan menampilkan loading dengan bar progres gaya scanner.
- Setelah tryout selesai, muncul banner "Rencana diperbarui berdasarkan hasil terakhir" dengan tautan ke perubahan.

### 11.7 Pencarian

Input pill di `/materi` mengaktifkan overlay layar penuh (mobile) atau popover lebar (desktop): riwayat pencarian, hasil dikelompokkan Bab, Flashcard, Soal; kata cocok di-highlight dengan latar `una-orange-soft`. Keadaan kosong menggunakan maskot kecil dan saran topik populer.

### 11.8 Halaman Admin Materi

Memakai gaya admin (bagian 10): padat, tanpa maskot.

| Rute | Layar dan spesifikasi |
| --- | --- |
| `/admin/materi` | Panel kiri pohon Subtes → Topik → Bab (seret untuk ubah urutan); panel kanan tabel bab: judul, status (chip), versi, pereview, `review_due_at` (merah bila lewat), jumlah laporan; filter "Perlu ditinjau" |
| `/admin/materi/generate` | **Wizard 4 langkah** dalam satu layar bertab: (1) Cakupan: pilih topik/bab, jenis konten (kotak centang), kedalaman; (2) Sumber: pilih dokumen dari basis pengetahuan; (3) Outline: kerangka dari model yang dapat diedit dan diseret; (4) Konfirmasi: **estimasi token dan biaya**, pilih jalur Langsung atau Batch (lebih murah, selesai nanti). Di bawah wizard: antrean job dengan bar progres Realtime dan tombol Ulangi blok gagal |
| `/admin/materi/[bab]/review` | **Tiga kolom:** kiri daftar blok (dengan penanda: hijau terverifikasi, amber belum, merah klaim tidak cocok sumber); tengah editor blok (Markdown + KaTeX + pratinjau bergaya ruang baca); kanan panel verifikasi: klaim, sumber yang cocok, hasil hitung ulang TIU, dan tombol "Minta perbaikan dari model" per blok. Bilah atas: Simpan draf, Kirim ke reviewer, Terbitkan (hanya reviewer), bandingkan dengan versi sebelumnya |
| `/admin/sumber` | Tabel dokumen sumber: judul, jenis, lisensi, status embedding, jumlah potongan; dropzone unggah dengan kotak centang wajib "Saya berhak menggunakan dokumen ini" |
| `/admin/biaya-ai` | Kartu ringkas (biaya bulan ini, sisa anggaran, token), grafik batang biaya harian, tabel per job, pengaturan anggaran dan ambang peringatan 80% |
| `/admin/laporan` | Antrean laporan kesalahan dari peserta: cuplikan blok, alasan, tombol "Buka di review", Selesai/Tolak |

**Komponen khusus admin materi**

- **Lencana klaim** pada teks: garis bawah putus-putus hijau (terverifikasi), amber (belum), merah (tidak cocok); klik membuka popover sumber.
- **Indikator biaya:** chip `$0,12` pada tiap job; merah bila melewati estimasi 20%.
- **Diff versi:** tampilan berdampingan dengan penanda tambah (hijau lembut) dan hapus (merah lembut).

### 11.9 Aset 3D Tambahan

Tambahkan satu aset ke manifest bagian 3.1:

| File | Ukuran | Berat maks | Isi | Fallback |
| --- | --- | --- | --- | --- |
| `unabot-study.webp` | 400×400 | 40 KB | UnaBot memegang buku terbuka dan pensil, aksen oranye, ekspresi fokus | Ikon `BookOpen` di lingkaran `una-orange-soft` |

Penempatan: header `/rencana-belajar` (88 px), state kosong materi, layar ringkasan flashcard (96 px), `loading="lazy"`. Ikon 3D subtes (TWK/TIU/TKP) dipakai ulang pada kartu subtes, header topik, dan kartu bab; tidak dipakai di dalam isi artikel baca.

### 11.10 Komponen Baru

`MaterialBlock` (varian per tipe di tabel 11.4), `ChapterRow`, `ProgressRing`, `ReadingProgressBar`, `SelectionPopover`, `AskUnaBotSheet`, `MicroQuiz`, `Flashcard`, `SrsButtons`, `WeekStrip`, `StudyTaskCard`, `AiDisclosureChip`, `ClaimMark`, `CostChip`, `SourceCard`. Semuanya memakai token bagian 2; tidak ada warna baru kecuali `#FDE8E8` (latar peringatan) dan `#F5B5B5` (border peringatan), yang ditambahkan ke `@theme` sebagai `--color-warn-soft` dan `--color-warn-border`.

### 11.11 Aksesibilitas dan Kinerja Ruang Baca

- Struktur judul semantik (satu `h1`, blok `h2`/`h3`), `aria-live="polite"` untuk jawaban UnaBot yang mengalir, rumus KaTeX menyertakan teks alternatif (`aria-label` dari TeX).
- Popover seleksi dapat dipicu dengan keyboard (`Ctrl+Shift+U`); semua kontrol flashcard punya label.
- Artikel dirender di server (ISR), KaTeX dan Mermaid dimuat hanya bila bab memuat blok terkait; gambar blok memakai `loading="lazy"`.
- Kontras lencana klaim di layar admin tidak mengandalkan warna saja: setiap status memiliki ikon (centang, tanda tanya, silang).

---

## 12. Aksesibilitas, Gerak, dan Performa UI

- WCAG 2.1 AA: ring fokus oranye 2 px dengan offset 2 px pada semua elemen interaktif; target sentuh ≥ 44 px; semua aksi berbasis seret (slide-to-start, urutan bobot TKP) punya alternatif tombol/keyboard.
- `prefers-reduced-motion`: matikan float, laser scanner, rotasi tombol; transisi diganti perubahan langsung atau fade 100 ms.
- Mode gelap tidak termasuk fase pertama. Jika ditambahkan kelak, buat token terpisah; jangan membalik warna pastel secara otomatis.
- Anggaran performa: LCP < 2,5 detik pada 4G; total JS awal halaman dashboard < 170 KB gzip; ikon 3D `loading="lazy"`; font dimuat dengan `next/font` (subset latin, `display: swap`); tidak ada layout shift dari gambar (selalu beri `width`/`height` atau `fill` dengan rasio).
- Gambar soal figural: tampil dengan `object-contain`, latar putih, tombol zoom, teks alternatif disediakan admin di editor (kolom "Deskripsi gambar").

---

## 13. Checklist Kepatuhan Desain (untuk PR)

- [ ] Hanya memakai token warna, radius, dan bayangan di bagian 2.
- [ ] CTA utama per layar hanya satu dan berwarna oranye.
- [ ] Aset 3D mengikuti manifest 3.1 dan penempatan 3.2; tidak ada maskot di `/ujian/*`.
- [ ] Ikon fungsional memakai lucide-react; tidak ada emoji sebagai ikon UI permanen.
- [ ] Teks soal memakai Inter; timer memakai angka tabular.
- [ ] Layar diuji pada lebar 360, 768, 1024, dan 1440 px.
- [ ] Ruang baca: tidak ada maskot di area artikel; lencana Dibantu AI tampil pada setiap materi terbit.
- [ ] Tidak ada tombol generate AI di sisi peserta; generator hanya di `/admin`.
- [ ] Fokus keyboard dan reduced-motion diuji.
- [ ] State memuat, kosong, dan galat tersedia.
