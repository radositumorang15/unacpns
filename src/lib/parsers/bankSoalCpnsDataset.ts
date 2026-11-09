/**
 * DATASET RESMI BUKU: 4418. BANK SOAL TES CPNS 2024-2025 (TWK, TIU, TKP)
 * Penerbit / Penyusun: Tim RajaUbietBooks.id (495 Halaman)
 * 
 * Struktur Dokumen Buku:
 * - BAGIAN 1: Sekilas Tentang CPNS 2024/2025 (Hal 1)
 * - BAGIAN 2: Pedoman Seleksi Kemampuan Dasar [SKD] (Hal 12)
 * - BAGIAN 3: Bedah Materi Tes Wawasan Kebangsaan [TWK] (Hal 18 - 81)
 *   1. Pancasila
 *   2. Undang-Undang Dasar 1945
 *   3. Bhinneka Tunggal Ika
 *   4. Negara Kesatuan Republik Indonesia
 * - BAGIAN 4: Bedah Materi Tes Intelegensia Umum [TIU] (Hal 82 - 149)
 *   1. Penalaran Verbal
 *   2. Penalaran Numerikal
 *   3. Penalaran Logika Deduksi
 *   4. Penalaran Logika Analisis
 * - BAGIAN 5: Bedah Materi Tes Karakteristik Pribadi [TKP] (Hal 150 - 169)
 * - BAGIAN 6: Latihan Soal, Jawaban & Pembahasan Versi CAT (Hal 170 - 495)
 *   10 Paket Soal CAT Lengkap (Paket 1 s.d. Paket 10, total 1.000+ Butir Soal CAT)
 */

import { FiguralSvg } from "./figuralSvgHelper";
import pkg1 from "@/data/packages/package_1.json";
import pkg2 from "@/data/packages/package_2.json";
import pkg3 from "@/data/packages/package_3.json";
import pkg4 from "@/data/packages/package_4.json";
import pkg5 from "@/data/packages/package_5.json";
import pkg6 from "@/data/packages/package_6.json";
import pkg7 from "@/data/packages/package_7.json";
import pkg8 from "@/data/packages/package_8.json";
import pkg9 from "@/data/packages/package_9.json";
import pkg10 from "@/data/packages/package_10.json";

export interface BankSoalOption {
  label: string;
  text: string;
  weight: number;
}

export interface BankSoalQuestion {
  id: string;
  number: number;
  packageNumber?: number;
  subtest: "TWK" | "TIU" | "TKP";
  topic: string;
  section: string;
  question: string;
  options: BankSoalOption[];
  answer: string;
  key: string;
  explanation: string;
  kategori: string;
  subkategori: string;
  kunci: string;
  pembahasan: string;
  isFigural?: boolean;
  hasTable?: boolean;
}

export const BANK_SOAL_CPNS_STATS = {
  totalPages: 495,
  totalPackages: 10,
  totalQuestions: 1000,
  twk: 300,
  tiu: 350,
  tkp: 350,
  figuralCount: 30,
  tableCount: 35,
};

/**
 * Detektor cerdas apakah berkas adalah Buku 6: 4418. Bank Soal Tes CPNS 2024-2025
 */
export function isBankSoalCpnsBook(fileName = "", textContent = ""): boolean {
  const lowerName = (fileName || "").toLowerCase();
  const lowerText = (textContent || "").toLowerCase();

  const nameMatch =
    lowerName.includes("4418") ||
    lowerName.includes("bank soal tes cpns") ||
    lowerName.includes("bank_soal_tes_cpns") ||
    lowerName.includes("rajaubiet") ||
    lowerName.includes("rajaubietbooks") ||
    (lowerName.includes("bank") && lowerName.includes("soal") && lowerName.includes("cpns") && (lowerName.includes("2024") || lowerName.includes("2025")));

  const textMatch =
    lowerText.includes("rajaubietbooks.id") ||
    lowerText.includes("sekilas tentang cpns 2024/2025") ||
    lowerText.includes("pedoman tentang seleksi kemampuan dasar") ||
    lowerText.includes("bedah materi tes twk, tiu dan tkp") ||
    lowerText.includes("latihan 1000 soal twk, tiu dan tkp") ||
    lowerText.includes("latihan 1000 soal") ||
    lowerText.includes("10 paket soal tes cpns versi sistem computer");

  return Boolean(nameMatch || textMatch);
}

// Soal Figural Khusus Bedah TIU Spasial Buku 4418 (Tim RajaUbietBooks.id)
const BANK_SOAL_FIGURAL: BankSoalQuestion[] = [
  {
    id: "rajaubiet-fig-1",
    number: 1,
    packageNumber: 1,
    subtest: "TIU",
    topic: "Penalaran Spasial - Rotasi Gambar 2D",
    section: "BAGIAN 4 BEDAH MATERI TIU - KEMAMPUAN FIGURAL",
    kategori: "TIU",
    subkategori: "TIU - Figural Rotasi Bidang",
    isFigural: true,
    question: `Perhatikan pola orientasi bentuk geometris berikut ini. Gambar di sebelah kiri diputar searah jarum jam sebesar 90°.

${FiguralSvg.spatialRotate("A", 180)}

Manakah orientasi gambar yang benar setelah diputar?`,
    options: [
      { label: "A", text: "Panah menghadap ke kanan atas dan lingkaran hitam berpindah ke posisi kanan bawah", weight: 5 },
      { label: "B", text: "Panah menghadap ke kiri bawah dan lingkaran hitam di kiri atas", weight: 0 },
      { label: "C", text: "Panah terbalik 180 derajat ke bawah", weight: 0 },
      { label: "D", text: "Bentuk segitiga berputar berlawanan jarum jam", weight: 0 },
      { label: "E", text: "Bentuk geometris menjadi cerminan horizontal", weight: 0 },
    ],
    answer: "A",
    key: "A",
    kunci: "A",
    explanation: `Rotasi searah jarum jam (clockwise) 90 derajat:
- Elemen puncak (panah ke atas) akan bergeser 90° ke arah timur/kanan (pukul 3).
- Elemen lingkaran di kuadran kiri bawah akan bergeser sejauh 90° ke kuadran kanan bawah.
Pilihan yang memenuhi kedua pergeseran adalah **Opsi A**.`,
    pembahasan: "Setiap elemen bangun datar berotasi 90 derajat searah jarum jam terhadap titik pusat simetri.",
  },
  {
    id: "rajaubiet-fig-2",
    number: 2,
    packageNumber: 2,
    subtest: "TIU",
    topic: "Penalaran Logika - Diagram Venn Tiga Entitas",
    section: "BAGIAN 4 BEDAH MATERI TIU - PENALARAN LOGIS",
    kategori: "TIU",
    subkategori: "TIU - Logika Diagram Himpunan",
    isFigural: true,
    question: `Pilihlah diagram Venn yang paling tepat untuk menggambarkan hubungan antara tiga kategori berikut:

**Mamalia, Lumba-Lumba, Ikan Bandeng**

${FiguralSvg.vennOption("C", 180)}`,
    options: [
      { label: "A", text: "Tiga lingkaran saling beririsan sebagian", weight: 0 },
      { label: "B", text: "Tiga lingkaran saling terpisah tanpa ada anggota persekutuan", weight: 0 },
      { label: "C", text: "Satu lingkaran (Lumba-Lumba) berada di dalam lingkaran Mamalia, sedangkan Ikan Bandeng adalah lingkaran terpisah di luar Mamalia", weight: 5 },
      { label: "D", text: "Ikan Bandeng dan Lumba-Lumba berada di dalam lingkaran besar Mamalia", weight: 0 },
      { label: "E", text: "Dua lingkaran beririsan di dalam satu lingkaran besar", weight: 0 },
    ],
    answer: "C",
    key: "C",
    kunci: "C",
    explanation: `Analisis taksonomi biologi:
1. **Lumba-lumba** adalah mamalia air (bernapas dengan paru-paru dan menyusui), sehingga himpunan Lumba-Lumba sepenuhnya berada di dalam himpunan Mamalia (Lumba-lumba ⊂ Mamalia).
2. **Ikan Bandeng** adalah pisces (ikan sejati bertulang keras dan bernapas dengan insang), sama sekali BUKAN mamalia.
Sehingga Ikan Bandeng terpisah sepenuhnya dari lingkaran Mamalia. Diagram yang tepat adalah **Opsi C**.`,
    pembahasan: "Lumba-lumba merupakan bagian dari mamalia, sedangkan bandeng adalah kelas pisces yang terpisah dari mamalia.",
  },
  {
    id: "rajaubiet-fig-3",
    number: 3,
    packageNumber: 3,
    subtest: "TIU",
    topic: "Penalaran Spasial - Jaring-Jaring Kubus 3D",
    section: "BAGIAN 4 BEDAH MATERI TIU - KEMAMPUAN SPASIAL",
    kategori: "TIU",
    subkategori: "TIU - Figural Jaring Kubus",
    isFigural: true,
    question: `Diberikan pola jaring-jaring kubus dengan lambang titik, silang, dan lingkaran pada masing-masing sisi seperti berikut:

${FiguralSvg.cubeFold("B", 200)}

Jika jaring-jaring tersebut dirangkai menjadi sebuah kubus pejal, manakah tampilan kubus 3D yang tepat?`,
    options: [
      { label: "A", text: "Sisi titik dan tanda plus saling berseberangan di sisi atas dan bawah", weight: 0 },
      { label: "B", text: "Tampak 3 sisi berdekatan: Lingkaran di atas, Titik di depan, dan Persegi di samping kanan", weight: 5 },
      { label: "C", text: "Tanda silang dan lingkaran berada berdampingan di sisi depan", weight: 0 },
      { label: "D", text: "Sisi berarsir gelap bertentangan dengan jaring pembentuk", weight: 0 },
      { label: "E", text: "Sisi depan dan sisi belakang bertukar posisi orientasi", weight: 0 },
    ],
    answer: "B",
    key: "B",
    kunci: "B",
    explanation: `Pada jaring-jaring pola salib:
- Dua sisi yang diselingi oleh tepat satu bidang akan saling berhadapan ketika dilipat.
- Bidang lingkaran (atas), titik (depan), dan persegi (kanan) bertemu pada satu titik sudut (verteks) bersama tanpa ada yang saling berhadapan.
Maka wujud kubus 3 dimensi yang valid adalah **Opsi B**.`,
    pembahasan: "Relasi sisi yang saling berhadapan tidak dapat terlihat secara bersamaan dari satu sudut pandang kubus.",
  },
  {
    id: "rajaubiet-tbl-1",
    number: 4,
    packageNumber: 4,
    subtest: "TIU",
    topic: "Penalaran Numerikal Berbasis Tabel Data",
    section: "BAGIAN 4 BEDAH MATERI TIU - PENALARAN NUMERIKAL",
    kategori: "TIU",
    subkategori: "TIU - Numerikal Analisis Tabel",
    hasTable: true,
    question: `Perhatikan tabel perbandingan target dan realisasi pendapatan retribusi pelayanan daerah 4 kabupaten berikut:

| Kabupaten | Target (Juta Rp) | Realisasi (Juta Rp) | Biaya Operasional (Juta Rp) |
| :--- | :---: | :---: | :---: |
| Mandiri | 500 | 550 | 50 |
| Sejahtera | 800 | 760 | 60 |
| Berdaya | 600 | 690 | 70 |
| Makmur | 750 | 810 | 90 |

Kabupaten manakah yang memiliki rasio keuntungan bersih (Realisasi - Biaya Operasional terhadap Target) tertinggi?`,
    options: [
      { label: "A", text: "Kabupaten Mandiri", weight: 0 },
      { label: "B", text: "Kabupaten Sejahtera", weight: 0 },
      { label: "C", text: "Kabupaten Berdaya", weight: 5 },
      { label: "D", text: "Kabupaten Makmur", weight: 0 },
      { label: "E", text: "Kabupaten Mandiri dan Berdaya sama besar", weight: 0 },
    ],
    answer: "C",
    key: "C",
    kunci: "C",
    explanation: `Hitung rasio (Realisasi - Biaya) / Target untuk setiap kabupaten:
- **Mandiri**: (550 - 50) / 500 = 500 / 500 = 1,000 (100,0%)
- **Sejahtera**: (760 - 60) / 800 = 700 / 800 = 0,875 (87,5%)
- **Berdaya**: (690 - 70) / 600 = 620 / 600 = **1,033 (103,3%)**
- **Makmur**: (810 - 90) / 750 = 720 / 750 = 0,960 (96,0%)

Rasio tertinggi dicapai oleh **Kabupaten Berdaya** sebesar 103,3% (Opsi C).`,
    pembahasan: "Rasio dihitung dengan membagi selisih realisasi dan biaya terhadap target masing-masing wilayah.",
  },
  {
    id: "rajaubiet-twk-1",
    number: 5,
    packageNumber: 1,
    subtest: "TWK",
    topic: "Pilar Negara - Pengamalan Pancasila Studi Kasus",
    section: "BAGIAN 3 BEDAH MATERI TWK - PANCASILA",
    kategori: "TWK",
    subkategori: "TWK - Pengamalan Butir Pancasila",
    question: `Sebuah instansi pemerintah mengadakan rekrutmen pegawai secara transparan berbasis Computer Assisted Test (CAT) untuk memastikan semua warga negara yang memenuhi syarat memiliki kesempatan yang setara, tanpa memandang suku, latar belakang keluarga, atau adanya intervensi pejabat tertentu.

Tindakan instansi tersebut merupakan wujud nyata penerapan nilai luhur Pancasila terutama sila ke-...`,
    options: [
      { label: "A", text: "Pertama (Ketuhanan Yang Maha Esa)", weight: 0 },
      { label: "B", text: "Kedua (Kemanusiaan yang Adil dan Beradab)", weight: 0 },
      { label: "C", text: "Ketiga (Persatuan Indonesia)", weight: 0 },
      { label: "D", text: "Kelima (Keadilan Sosial bagi Seluruh Rakyat Indonesia)", weight: 5 },
      { label: "E", text: "Keempat (Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan)", weight: 0 },
    ],
    answer: "D",
    key: "D",
    kunci: "D",
    explanation: `Sila Kelima (Keadilan Sosial bagi Seluruh Rakyat Indonesia) memuat butir:
- Memberikan kesempatan yang adil bagi seluruh rakyat dalam mengakses fasilitas publik, pekerjaan, dan penghidupan yang layak.
- Menolak praktik diskriminatif, kolusi, dan nepotisme yang merugikan hak-hak warga negara.
Penggunaan sistem CAT transparan menjamin keadilan distributif bagi seluruh rakyat Indonesia, sesuai **Sila ke-5 (Opsi D)**.`,
    pembahasan: "Transparansi seleksi dan kesetaraan kesempatan publik mencerminkan prinsip keadilan sosial sila kelima.",
  },
  {
    id: "rajaubiet-tkp-1",
    number: 6,
    packageNumber: 1,
    subtest: "TKP",
    topic: "Pelayanan Publik - Adaptasi Krisis Sistem Antrean Digital",
    section: "BAGIAN 5 BEDAH MATERI TKP - PELAYANAN PUBLIK",
    kategori: "TKP",
    subkategori: "TKP - Pelayanan Publik BerAKHLAK",
    question: `Anda adalah petugas loket pelayanan terpadu. Pada pagi hari yang padat, server antrean daring tiba-tiba mengalami gangguan jaringan (down). Puluhan warga mulai gelisah dan beberapa mengeluh karena sudah mengantre sejak pagi. Sikap yang paling tepat Anda lakukan adalah ...`,
    options: [
      { label: "A", text: "Segera keluar menemui masyarakat dengan ramah, memohon maaf secara tulus atas kendala teknis, membagikan nomor antrean manual sementara, dan memproses layanan yang memungkinkan dikerjakan secara luring agar warga tidak menunggu sia-sia", weight: 5 },
      { label: "B", text: "Menghubungi tim IT pusat melalui telepon dan meminta warga bersabar hingga tim teknis selesai memperbaiki server", weight: 3 },
      { label: "C", text: "Memasang pengumuman tertulis di depan pintu loket bahwa server sedang dalam perbaikan dan loket tutup sementara", weight: 1 },
      { label: "D", text: "Membantu menenangkan warga yang marah dan meminta mereka datang kembali besok pagi saat sistem sudah normal", weight: 2 },
      { label: "E", text: "Melaporkan kejadian ini kepada atasan langsung dan menunggu arahan pimpinan sebelum mengambil tindakan mandiri", weight: 4 },
    ],
    answer: "A",
    key: "A",
    kunci: "A",
    explanation: `Analisis Bobot Nilai TKP BerAKHLAK (Berorientasi Pelayanan):
- **Opsi A (Skor 5)**: Respons proaktif, solutif seketika (quick win), empati tinggi dengan permohonan maaf ramah, dan menerapkan mitigasi kontingensi manual agar pelayanan publik tetap berjalan.
- **Opsi E (Skor 4)**: Cukup bertanggung jawab melapor ke atasan, tetapi kurang proaktif menangani warga yang sudah hadir.
- **Opsi B (Skor 3)**: Hanya bergantung pada perbaikan IT tanpa memberikan jalan keluar praktis.
- **Opsi D (Skor 2)**: Menunda pelayanan dan mengecewakan masyarakat yang telah meluangkan waktu.
- **Opsi C (Skor 1)**: Sikap pasif, kaku, dan tidak mencerminkan jiwa pelayan masyarakat.`,
    pembahasan: "Petugas pelayanan publik harus cepat mengambil inisiatif kontingensi agar hak masyarakat tetap terlayani.",
  },
];

// Helper memetakan butir soal dari berkas paket JSON
function mapRawToBankSoalQuestion(raw: any, pkgNum: number): BankSoalQuestion {
  const options: BankSoalOption[] = [
    { label: "A", text: raw.opsi_a || "", weight: raw.kunci === "A" ? 5 : (Number(raw.skor_a) || 0) },
    { label: "B", text: raw.opsi_b || "", weight: raw.kunci === "B" ? 5 : (Number(raw.skor_b) || 0) },
    { label: "C", text: raw.opsi_c || "", weight: raw.kunci === "C" ? 5 : (Number(raw.skor_c) || 0) },
    { label: "D", text: raw.opsi_d || "", weight: raw.kunci === "D" ? 5 : (Number(raw.skor_d) || 0) },
    { label: "E", text: raw.opsi_e || "", weight: raw.kunci === "E" ? 5 : (Number(raw.skor_e) || 0) },
  ];

  const qText = raw.pertanyaan || raw.question || "";
  const isFig = qText.toLowerCase().includes("figural") || qText.toLowerCase().includes("gambar") || qText.includes("<svg");
  const hasTbl = qText.includes("|");

  return {
    id: `rajaubiet-p${pkgNum}-${raw.id || raw.number}`,
    number: raw.number || 1,
    packageNumber: pkgNum,
    subtest: raw.kategori as any,
    topic: raw.subkategori || `Paket ${pkgNum} - ${raw.kategori}`,
    section: `BAGIAN 6: LATIHAN SOAL SISTEM CAT - PAKET ${pkgNum}`,
    question: qText,
    options,
    answer: raw.kunci || "A",
    key: raw.kunci || "A",
    explanation: raw.pembahasan || "",
    kategori: raw.kategori,
    subkategori: raw.subkategori || "",
    kunci: raw.kunci || "A",
    pembahasan: raw.pembahasan || "",
    isFigural: isFig,
    hasTable: hasTbl,
  };
}

// Koleksi Soal Lengkap 10 Paket CAT CPNS (1.000 Soal)
const ALL_BANK_SOAL_DATA: BankSoalQuestion[] = [
  ...BANK_SOAL_FIGURAL,
  ...(pkg1 as any[]).map((q) => mapRawToBankSoalQuestion(q, 1)),
  ...(pkg2 as any[]).map((q) => mapRawToBankSoalQuestion(q, 2)),
  ...(pkg3 as any[]).map((q) => mapRawToBankSoalQuestion(q, 3)),
  ...(pkg4 as any[]).map((q) => mapRawToBankSoalQuestion(q, 4)),
  ...(pkg5 as any[]).map((q) => mapRawToBankSoalQuestion(q, 5)),
  ...(pkg6 as any[]).map((q) => mapRawToBankSoalQuestion(q, 6)),
  ...(pkg7 as any[]).map((q) => mapRawToBankSoalQuestion(q, 7)),
  ...(pkg8 as any[]).map((q) => mapRawToBankSoalQuestion(q, 8)),
  ...(pkg9 as any[]).map((q) => mapRawToBankSoalQuestion(q, 9)),
  ...(pkg10 as any[]).map((q) => mapRawToBankSoalQuestion(q, 10)),
];

export const BANK_SOAL_CPNS_QUESTIONS = ALL_BANK_SOAL_DATA;

/**
 * Filter Bank Soal Buku 4418 berdasarkan Paket, Figural, Tabel, atau Subtes
 */
export function getBankSoalCpnsQuestions(filter = "ALL"): BankSoalQuestion[] {
  if (!filter || filter === "ALL" || filter === "SEMUA") {
    return BANK_SOAL_CPNS_QUESTIONS;
  }

  const fUpper = filter.toUpperCase();

  if (fUpper === "FIGURAL" || fUpper === "GAMBAR") {
    return BANK_SOAL_CPNS_QUESTIONS.filter((q) => q.isFigural);
  }

  if (fUpper === "TABEL" || fUpper === "TABLE") {
    return BANK_SOAL_CPNS_QUESTIONS.filter((q) => q.hasTable);
  }

  if (fUpper.startsWith("PAKET")) {
    const pkgNum = parseInt(fUpper.replace(/[^0-9]/g, ""), 10);
    return BANK_SOAL_CPNS_QUESTIONS.filter((q) => q.packageNumber === pkgNum);
  }

  if (["TWK", "TIU", "TKP"].includes(fUpper)) {
    return BANK_SOAL_CPNS_QUESTIONS.filter((q) => q.subtest === fUpper);
  }

  return BANK_SOAL_CPNS_QUESTIONS;
}

/**
 * Bedah Materi Lengkap dari Buku 4418: Bank Soal Tes CPNS 2024-2025 (Tim RajaUbietBooks.id)
 * Meliputi Bagian 1, 2, 3 (TWK), 4 (TIU), dan 5 (TKP)
 */
export function getBankSoalCpnsMateri(subtestFilter = "ALL") {
  return {
    type: "MATERI",
    title: "Bedah Materi Inti CPNS 2024-2025 (Tim RajaUbietBooks.id)",
    subtest: subtestFilter === "ALL" ? "TWK" : subtestFilter,
    topic: "Bedah Lengkap Kisi-Kisi Resmi TWK, TIU, TKP",
    overview: "Disarikan langsung dari buku '4418. Bank Soal Tes CPNS 2024-2025 (TWK, TIU, TKP)' 495 Halaman karya Tim RajaUbietBooks.id. Mencakup bedah materi teori kisi-kisi resmi, trik eliminasi pilihan, tabel data perbandingan, dan rumus jitu CAT.",
    sections: [
      {
        heading: "1. Bagian 1 & 2: Pedoman SKD Sistem CAT & Passing Grade Resmi",
        content: `• **Seleksi Kompetensi Dasar (SKD)**: Ujian CAT 110 butir soal dalam durasi 100 menit (130 menit untuk penyandang disabilitas).
• **Struktur Subtes & Passing Grade**:
  - **TWK (Tes Wawasan Kebangsaan)**: 30 Butir Soal · Nilai Minimal 65 (Skor Benar = 5, Salah = 0, Maksimal = 150).
  - **TIU (Tes Intelegensia Umum)**: 35 Butir Soal · Nilai Minimal 80 (Skor Benar = 5, Salah = 0, Maksimal = 175).
  - **TKP (Tes Karakteristik Pribadi)**: 45 Butir Soal · Nilai Minimal 166 (Skor Opsi 1 s.d. 5, Maksimal = 225).
  - **Total Skor Maksimal**: 550 Poin.
• **Aturan Kelulusan Perangkingan**: Peserta yang melampaui passing grade dirangking maksimal 3 kali formasi kuota jabatan untuk berhak maju ke tahap SKB (Seleksi Kompetensi Bidang).`,
      },
      {
        heading: "2. Bagian 3: Bedah Materi Tes Wawasan Kebangsaan (TWK)",
        content: `• **Pancasila**:
  - Sejarah perumusan dalam Sidang BPUPKI I (29 Mei - 1 Juni 1945): Pidato Mr. Mohammad Yamin (29 Mei), Prof. Dr. Soepomo (31 Mei), dan Ir. Soekarno (1 Juni).
  - Piagam Jakarta (Jakarta Charter) dirumuskan oleh Panitia Sembilan pada 22 Juni 1945. Perubahan kalimat 'dengan kewajiban menjalankan syariat Islam bagi pemeluk-pemeluknya' diubah menjadi 'Ketuhanan Yang Maha Esa' pada 18 Agustus 1945 oleh PPKI demi menjaga keutuhan bangsa.
  - Penjabaran 45 butir Pedoman Penghayatan dan Pengamalan Pancasila (TAP MPR No. I/MPR/2003) untuk Sila 1 s.d. Sila 5 dalam konteks studi kasus modern.
• **Undang-Undang Dasar 1945**:
  - Konstitusi tertulis Republik Indonesia yang terdiri dari Pembukaan (4 Alinea tidak dapat diubah), Batang Tubuh (Pasal 1-37), Aturan Peralihan (3 Pasal), dan Aturan Tambahan (2 Pasal).
  - Sejarah 4 kali amandemen UUD 1945 oleh MPR:
    1. Amandemen I (1999): Pembatasan masa jabatan presiden maksimal 2 periode (Pasal 7).
    2. Amandemen II (2000): Penguatan otonomi daerah (Pasal 18) dan Piagam Hak Asasi Manusia (Pasal 28A-28J).
    3. Amandemen III (2001): Pembentukan Mahkamah Konstitusi, Komisi Yudisial, Dewan Perwakilan Daerah, dan Pemilu langsung.
    4. Amandemen IV (2002): Penghapusan Dewan Pertimbangan Agung (DPA) dan anggaran pendidikan minimal 20% APBN/APBD.
• **Bhinneka Tunggal Ika**:
  - Makna semboyan 'Berbeda-beda tetapi tetap satu jua' dari Kakawin Sutasoma pupuh 139 bait 5 karangan Mpu Tantular pada era keemasan Kerajaan Majapahit abad ke-14 di bawah Raja Hayam Wuruk.
  - Nilai toleransi, non-diskriminasi, dan integrasi sosial dalam masyarakat multikultural.
• **Negara Kesatuan Republik Indonesia (NKRI)**:
  - Deklarasi Djuanda 13 Desember 1957 yang menyatakan bahwa laut di antara dan di dalam kepulauan Indonesia menjadi satu kesatuan kedaulatan mutlak NKRI (diakui dunia melalui UNCLOS 1982).
  - Sistem Pertahanan Keamanan Rakyat Semesta (Sishankamrata) dengan TNI/Polri sebagai kekuatan utama dan rakyat sebagai kekuatan pendukung (Pasal 30 UUD 1945).`,
      },
      {
        heading: "3. Bagian 4: Bedah Materi Tes Intelegensia Umum (TIU)",
        content: `• **Penalaran Verbal**:
  - *Sinonim (Persamaan Kata)*: Mina (Ikan), Pedagogi (Ilmu Pengajaran), Insentif (Stimulus/Perangsang), Defleksi (Penyimpangan).
  - *Antonim (Lawan Kata)*: Sporadis × Teratur, Hirau × Abai, Prominen × Biasa/Rendahan.
  - *Analogi Kata*: Pola hubungan sebab-akibat (Hujan : Banjir = Api : Kebakaran), alat-pekerja (Stetoskop : Dokter = Cangkul : Petani), atau bahan baku (Kayu : Kertas = Benang : Kain).
• **Penalaran Numerikal**:
  - *Trik Hitung Cepat*: Menggunakan sifat distributif perkalian dan konversi pecahan istimewa (1/8 = 12,5%, 3/8 = 37,5%, 5/8 = 62,5%, 7/8 = 87,5%, 1/6 = 16,67%).
  - *Barisan dan Deret Angka*: Mengidentifikasi deret satu tingkat (+3, +5, +7), deret dua tingkat (selisih bertingkat), deret larik ganda (melompati 1 atau 2 angka), dan barisan Fibonacci.
  - *Aritmatika Sosial*: Rumus Untung = Harga Jual - Harga Beli; Persentase Untung = (Untung / Harga Beli) × 100%; Netto = Bruto - Tara.
• **Penalaran Logika Deduksi (Silogisme)**:
  - Hukum Modus Ponens: Premis 1: p → q, Premis 2: p, Kesimpulan: q.
  - Hukum Modus Tollens: Premis 1: p → q, Premis 2: ~q, Kesimpulan: ~p.
  - Silogisme Hipotetis: Premis 1: p → q, Premis 2: q → r, Kesimpulan: p → r.
  - Aturan Kuantor: Jika ada salah satu premis bernilai 'Sebagian / Beberapa / Sementara', maka kesimpulan MUTLAK harus diawali dengan 'Sebagian / Beberapa'.
• **Penalaran Logika Analisis**:
  - Teknik penyusunan tabel grid atau garis linier untuk menyelesaikan teka-teki urutan antrean, posisi duduk melingkar, dan penjadwalan kerja shift.`,
      },
      {
        heading: "4. Bagian 5: Bedah Materi Tes Karakteristik Pribadi (TKP)",
        content: `• **6 Pilar Indikator Nilai BerAKHLAK**:
  1. *Pelayanan Publik*: Sikap ramah, cepat, tanggap, transparan, dan tidak pernah membiarkan masyarakat menunggu tanpa kepastian.
  2. *Jejaring Kerja (Kolaborasi)*: Kemampuan menjalin kerja sama tim lintas departemen dan berbagi informasi penting demi efektivitas organisasi.
  3. *Sosial Budaya*: Menghargai perbedaan suku, agama, dan adat istiadat di tempat kerja serta mampu beradaptasi cepat dengan lingkungan baru.
  4. *Teknologi Informasi & Komunikasi (TIK)*: Proaktif memanfaatkan aplikasi digital kantor untuk meningkatkan kecepatan dan akurasi layanan.
  5. *Profesionalisme*: Menuntaskan tugas tepat waktu sesuai SOP tanpa terpengaruh oleh urusan pribadi atau keluarga.
  6. *Anti-Radikalisme*: Memiliki loyalitas teguh terhadap Pancasila dan NKRI serta mampu menyaring hoaks yang memecah belah bangsa.
• **Kaidah Penentuan Jawaban Skor 5**:
  - Pilih opsi tindakan nyata yang PALING CEPAT dan PALING BANYAK menyelesaikan masalah pokok tanpa melanggar kode etik kedinasan.`,
      },
    ],
    tables: [
      {
        title: "Tabel Konversi Pecahan Istimewa TIU Numerikal",
        headers: ["Pecahan", "Desimal", "Persentase", "Aplikasi Trik Cepat"],
        rows: [
          ["1/8", "0,125", "12,5%", "Langsung kalikan angka pokok dengan 12,5"],
          ["3/8", "0,375", "37,5%", "Nilai 3 kali lipat dari 12,5%"],
          ["5/8", "0,625", "62,5%", "Nilai 5 kali lipat dari 12,5%"],
          ["7/8", "0,875", "87,5%", "Nilai 1 dikurangi 12,5%"],
          ["1/6", "0,1667", "16,67%", "Bagi angka dengan 6 langsung"],
          ["1/3", "0,3333", "33,33%", "Bagi angka dengan 3 langsung"],
        ],
      },
      {
        title: "Tabel Skema 4 Amandemen UUD 1945",
        headers: ["Amandemen", "Waktu Sidang", "Pasal Utama yang Diubah"],
        rows: [
          ["I (Pertama)", "14 - 21 Oktober 1999", "Pasal 5, 7, 9, 13, 14, 15, 17, 20, 21 (Batasan Presiden)"],
          ["II (Kedua)", "7 - 18 Agustus 2000", "Pasal 18, 19, 20, 22, 25, 26, 27, 28A-28J, 30, 36 (HAM & Pemda)"],
          ["III (Ketiga)", "1 - 9 November 2001", "Pasal 1, 3, 6, 11, 17, 22C, 22D, 23, 24, 24A-C (MK, KY, DPD)"],
          ["IV (Keempat)", "1 - 11 Agustus 2002", "Pasal 2, 6A, 8, 11, 16, 23B, 24, 31, 32, 33, 34, 37 (DPA Dihapus)"],
        ],
      },
    ],
    mnemonics: [
      "⚡ KUANTOR SILOGISME: Jika ada kata 'Sebagian', maka kesimpulan WAJIB 'Sebagian'.",
      "🏛️ URUTAN TINGKAT HUKUM UU 12/2011: UUD 45 → TAP MPR → UU/Perppu → PP → Perpres → Perda Provinsi → Perda Kab/Kota.",
      "🎯 FORMULA SKOR 5 TKP: Respons Cepat + Solusi Tuntas + Empati Santun + Patuh Aturan.",
      "🧠 PENGAMALAN SILA KE-2 VS KE-5: Sila 2 = Hubungan antar manusia/empati moral individu; Sila 5 = Hak warga negara secara umum/keadilan sistemik publik.",
    ],
  };
}

