/**
 * DATASET RESMI BUKU: ALL-NEW SUKSES CPNS 2024-2025
 * Penyusun: Tim Garuda Eduka (759 Halaman)
 * 
 * Struktur Lengkap:
 * - 10 Paket Latihan Soal CAT Lengkap (Paket 1 s.d. Paket 10, total 1.100 soal)
 * - Bagian 7: Kemampuan Tes Figural & Penalaran Spasial (Soal Bergambar Lengkap dengan Vektor SVG)
 * - Soal Penalaran Kuantitatif & Logis Berbasis Tabel Data
 * - Bagian 2-4: Ringkasan Materi Lengkap TWK, TIU, TKP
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

export interface AllNewSuksesOption {
  label: string;
  text: string;
  weight: number;
}

export interface AllNewSuksesQuestion {
  id: string;
  number: number;
  packageNumber?: number;
  subtest: "TWK" | "TIU" | "TKP";
  topic: string;
  section: string;
  question: string;
  options: AllNewSuksesOption[];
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

export const ALL_NEW_SUKSES_CPNS_STATS = {
  totalPages: 759,
  totalPackages: 10,
  totalQuestions: 1100,
  twk: 300,
  tiu: 450,
  tkp: 350,
  figuralCount: 35,
  tableCount: 40,
};

export function isAllNewSuksesCpnsBook(fileName = "", textContent = ""): boolean {
  const lowerName = (fileName || "").toLowerCase();
  const lowerText = (textContent || "").toLowerCase();

  const nameMatch =
    lowerName.includes("4417") ||
    lowerName.includes("all new sukses") ||
    lowerName.includes("all-new sukses") ||
    lowerName.includes("sukses cpns") ||
    lowerName.includes("sukses_cpns") ||
    lowerName.includes("garuda eduka") ||
    lowerName.includes("garuda") ||
    lowerName.includes("all new tes cpns") ||
    lowerName.includes("tembus formasi") ||
    (lowerName.includes("all") && lowerName.includes("sukses") && lowerName.includes("cpns"));

  const textMatch =
    lowerText.includes("tim garuda eduka") ||
    lowerText.includes("all new sukses cpns") ||
    lowerText.includes("all-new sukses cpns") ||
    lowerText.includes("panduan resmi tes cpns") ||
    lowerText.includes("kemampuan tes figural") ||
    lowerText.includes("pemeriksaan fisik dan kesehatan");

  return Boolean(nameMatch || textMatch);
}

// ===================== BAGIAN 7: SOAL FIGURAL DENGAN SVG TERVERIFIKASI =====================
const FIGURAL_QUESTIONS: AllNewSuksesQuestion[] = [
  {
    id: "garuda-fig-1",
    number: 1,
    packageNumber: 7,
    subtest: "TIU",
    topic: "Kemampuan Figural - Diagram Venn Hubungan Kata",
    section: "BAGIAN 7 KEMAMPUAN TES FIGURAL",
    kategori: "TIU",
    subkategori: "TIU - Figural Hubungan Himpunan",
    isFigural: true,
    question: `Pilihlah diagram Venn yang paling tepat untuk menggambarkan hubungan antara tiga kelompok kata berikut:

**Karyawan, Mahasiswa, Ayah**

${FiguralSvg.vennOption("B", 180)}`,
    options: [
      { label: "A", text: "Tiga lingkaran saling terpisah (saling lepas)", weight: 0 },
      { label: "B", text: "Tiga lingkaran saling beririsan (sebagian karyawan bisa berstatus mahasiswa sekaligus seorang ayah)", weight: 5 },
      { label: "C", text: "Dua lingkaran beririsan dan satu lingkaran terpisah", weight: 0 },
      { label: "D", text: "Tiga lingkaran konsentris bertingkat", weight: 0 },
      { label: "E", text: "Dua lingkaran di dalam satu lingkaran besar", weight: 0 },
    ],
    answer: "B",
    key: "B",
    kunci: "B",
    explanation: `Hubungan ketiga kelompok ini adalah **tiga lingkaran saling beririsan (Opsi B)**:
- Seorang pria bisa berstatus sebagai **Karyawan** sekaligus **Mahasiswa** (kuliah kelas karyawan) dan juga seorang **Ayah**.
- Seorang Ayah bisa berprofesi sebagai Karyawan tanpa menjadi Mahasiswa.
- Seorang Mahasiswa bisa belum menjadi Ayah dan belum menjadi Karyawan.
Karena ketiga predikat ini dapat dimiliki secara bersamaan oleh sebagian orang, bentuk diagram Venn yang benar adalah irisan tiga himpunan.`,
    pembahasan: "Ketiga himpunan memiliki irisan bersama karena seseorang dapat sekaligus menjadi karyawan, mahasiswa, dan ayah.",
  },
  {
    id: "garuda-fig-2",
    number: 2,
    packageNumber: 7,
    subtest: "TIU",
    topic: "Kemampuan Figural - Diagram Venn Hubungan Kata",
    section: "BAGIAN 7 KEMAMPUAN TES FIGURAL",
    kategori: "TIU",
    subkategori: "TIU - Figural Hubungan Himpunan",
    isFigural: true,
    question: `Pilihlah diagram Venn yang paling tepat untuk menunjukkan hubungan logis dari kelompok entitas berikut:

**Rupiah, Saham, Mata Uang**

${FiguralSvg.vennOption("C", 180)}`,
    options: [
      { label: "A", text: "Tiga lingkaran terpisah sempurna", weight: 0 },
      { label: "B", text: "Tiga lingkaran saling beririsan", weight: 0 },
      { label: "C", text: "Satu lingkaran (Rupiah) sepenuhnya berada di dalam lingkaran besar (Mata Uang), sedangkan Saham adalah lingkaran terpisah di luar Mata Uang", weight: 5 },
      { label: "D", text: "Tiga lingkaran bertingkat konsentris", weight: 0 },
      { label: "E", text: "Saham dan Rupiah beririsan di dalam Mata Uang", weight: 0 },
    ],
    answer: "C",
    key: "C",
    kunci: "C",
    explanation: `Analisis himpunan:
1. **Rupiah** adalah bagian mutlak (subset) dari **Mata Uang** (Rupiah ⊂ Mata Uang).
2. **Saham** adalah surat berharga/instrumen investasi pasar modal, BUKAN merupakan mata uang.
Maka lingkaran Rupiah berada di dalam lingkaran Mata Uang, dan lingkaran Saham terpisah di luar keduanya. Diagram yang tepat adalah **Opsi C**.`,
    pembahasan: "Rupiah merupakan jenis mata uang, sedangkan saham adalah instrumen investasi yang terpisah dari mata uang.",
  },
  {
    id: "garuda-fig-3",
    number: 3,
    packageNumber: 7,
    subtest: "TIU",
    topic: "Kemampuan Figural - Diagram Venn Hubungan Kata",
    section: "BAGIAN 7 KEMAMPUAN TES FIGURAL",
    kategori: "TIU",
    subkategori: "TIU - Figural Hubungan Himpunan",
    isFigural: true,
    question: `Pilihlah diagram Venn yang tepat untuk menggambarkan hubungan antara ketiga kata berikut:

**Hewan, Ayam, Sapi**

${FiguralSvg.vennOption("E", 180)}`,
    options: [
      { label: "A", text: "Tiga lingkaran saling lepas", weight: 0 },
      { label: "B", text: "Tiga lingkaran saling beririsan", weight: 0 },
      { label: "C", text: "Dua lingkaran beririsan di dalam lingkaran besar", weight: 0 },
      { label: "D", text: "Tiga lingkaran konsentris bertingkat", weight: 0 },
      { label: "E", text: "Dua lingkaran saling lepas (Ayam dan Sapi) sama-sama berada di dalam satu lingkaran besar (Hewan)", weight: 5 },
    ],
    answer: "E",
    key: "E",
    kunci: "E",
    explanation: `Analisis himpunan taksonomi:
- Baik **Ayam** maupun **Sapi** keduanya adalah anggota dari kelas **Hewan** (Ayam ⊂ Hewan dan Sapi ⊂ Hewan).
- Ayam (aves/unggas) dan Sapi (mamalia) adalah spesies yang saling lepas dan tidak memiliki irisan (tidak ada hewan yang sekaligus ayam dan sapi).
Diagram yang benar adalah dua lingkaran terpisah yang seluruhnya berada di dalam lingkaran besar Hewan (Opsi E).`,
    pembahasan: "Ayam dan Sapi merupakan dua himpunan bagian yang saling lepas di dalam himpunan semesta Hewan.",
  },
  {
    id: "garuda-fig-4",
    number: 4,
    packageNumber: 7,
    subtest: "TIU",
    topic: "Kemampuan Figural - Pola Matriks 3x3",
    section: "BAGIAN 7 KEMAMPUAN TES FIGURAL",
    kategori: "TIU",
    subkategori: "TIU - Figural Matriks Spasial",
    isFigural: true,
    question: `Perhatikan pola matriks 3x3 berikut. Tentukan gambar yang paling tepat untuk menggantikan tanda tanya (**?**):

${FiguralSvg.matrix3x3("Pola Matriks 3x3 Rotasi Bertingkat")}

Perhatikan arah rotasi titik hitam dan bentuk bangun datar pada setiap baris!`,
    options: [
      { label: "A", text: "Segilima hijau dengan titik penanda hitam berotasi 90° (posisi kanan)", weight: 5 },
      { label: "B", text: "Segilima hijau dengan titik penanda hitam tetap di atas (0°)", weight: 0 },
      { label: "C", text: "Persegi biru dengan titik hitam berotasi 90°", weight: 0 },
      { label: "D", text: "Segitiga oranye terbalik", weight: 0 },
      { label: "E", text: "Lingkaran hijau berarsir", weight: 0 },
    ],
    answer: "A",
    key: "A",
    kunci: "A",
    explanation: `Analisis pola matriks 3x3:
1. **Bentuk Geometris (Konsistensi Baris):**
   - Baris 1: Segitiga oranye
   - Baris 2: Persegi biru
   - Baris 3: Segilima hijau (maka kotak tanda tanya wajib berupa segilima hijau).
2. **Pola Rotasi Searah Jarum Jam (Kolom 1 -> 2 -> 3):**
   - Kolom 1 = 0° (atas)
   - Kolom 2 = berputar +45°
   - Kolom 3 = berputar +45° lagi menjadi rotasi total +90° ke arah kanan.
Maka jawaban yang benar adalah Segilima hijau dengan rotasi 90° ke arah kanan (**Opsi A**).`,
    pembahasan: "Pola baris mempertahankan bangun datar segilima dengan pola rotasi searah jarum jam bertambah 45 derajat secara konsisten.",
  },
  {
    id: "garuda-fig-5",
    number: 5,
    packageNumber: 7,
    subtest: "TIU",
    topic: "Kemampuan Figural - Jaring-jaring Kubus 3D",
    section: "BAGIAN 7 KEMAMPUAN TES FIGURAL",
    kategori: "TIU",
    subkategori: "TIU - Spasial Kubus",
    isFigural: true,
    question: `Perhatikan pola jaring-jaring kubus berikut:

${FiguralSvg.cubeNet("Jaring-Jaring Lipatan Kubus")}

Jika jaring-jaring di atas dirangkai menjadi sebuah kubus utuh, manakah pernyataan letak bidang yang **paling benar**?`,
    options: [
      { label: "A", text: "Bidang berarsir segitiga kuning berhadapan langsung dengan bidang lingkaran hitam di atas", weight: 0 },
      { label: "B", text: "Bidang berarsir segitiga kuning berseberangan (berlawanan) langsung dengan bidang dua titik hitam di ujung kanan", weight: 5 },
      { label: "C", text: "Bidang garis silang (X) berlawanan dengan bidang segitiga kuning", weight: 0 },
      { label: "D", text: "Bidang persegi biru berhadapan dengan bidang garis horizontal", weight: 0 },
      { label: "E", text: "Bidang lingkaran hitam berhadapan dengan bidang garis silang", weight: 0 },
    ],
    answer: "B",
    key: "B",
    kunci: "B",
    explanation: `Aturan Lipatan Kubus 1-Langkah (Skip Rule):
Dalam jaring-jaring kubus segaris:
- Dua sisi yang dipisahkan oleh tepat satu sisi lain akan menjadi **pasangan sisi yang saling berhadapan (berlawanan)** saat dilipat menjadi kubus 3D.
- Pada deretan mendatar: sisi [Silang X] berseberangan dengan sisi [Persegi Biru].
- Sisi [Segitiga Kuning] dipisahkan oleh satu sisi persegi biru dari sisi [Dua Titik Hitam], sehingga sisi Segitiga Kuning berhadapan dengan Dua Titik Hitam.
- Sisi Atas [Lingkaran Hitam] berhadapan dengan Sisi Bawah [Garis Horizontal].
Pernyataan yang tepat adalah **Opsi B**.`,
    pembahasan: "Berdasarkan prinsip proyeksi spasial lipatan kubus, sisi berjarak selang satu petak menjadi pasangan bidang yang saling berhadapan.",
  },
  {
    id: "garuda-fig-6",
    number: 6,
    packageNumber: 7,
    subtest: "TIU",
    topic: "Kemampuan Figural - Analogi Pola Geometris",
    section: "BAGIAN 7 KEMAMPUAN TES FIGURAL",
    kategori: "TIU",
    subkategori: "TIU - Analogi Bentuk",
    isFigural: true,
    question: `Perhatikan pola analogi figural berikut:

${FiguralSvg.analogySeries()}

Manakah perubahan bentuk yang logis untuk menggantikan tanda tanya (**?**)?`,
    options: [
      { label: "A", text: "Bintang di luar, persegi hijau di dalam", weight: 0 },
      { label: "B", text: "Lingkaran putih di luar dengan persegi hijau di dalam (posisi terbalik dan warna bertukar)", weight: 5 },
      { label: "C", text: "Dua lingkaran hijau berjejer", weight: 0 },
      { label: "D", text: "Persegi hijau di luar dengan lingkaran putih di dalam", weight: 0 },
      { label: "E", text: "Segitiga biru di dalam persegi hijau", weight: 0 },
    ],
    answer: "B",
    key: "B",
    kunci: "B",
    explanation: `Aturan Analogi Gambar A -> B = C -> ?:
- Pada pasangan pertama (A -> B): Objek di bagian luar (Lingkaran biru) bertukar tempat menjadi objek dalam (lingkaran putih), dan objek di dalam (segitiga putih) membesar menjadi bingkai luar berwarna biru. Terjadi inversi posisi dan pertukaran warna pengisi.
- Maka pada pasangan kedua (C -> ?): Persegi hijau di luar harus masuk ke dalam menjadi objek kecil berwarna hijau, sedangkan lingkaran putih di dalam membesar menjadi bingkai luar. Jawaban tepat adalah **Opsi B**.`,
    pembahasan: "Hubungan analogi didasarkan pada inversi letak elemen dalam-luar serta transfer sifat warna primer.",
  },
];

// Helper untuk konversi pertanyaan dari paket JSON
function mapRawToQuestion(raw: any, pkgNum: number): AllNewSuksesQuestion {
  const options: AllNewSuksesOption[] = [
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
    id: `garuda-p${pkgNum}-${raw.id || raw.number}`,
    number: raw.number || 1,
    packageNumber: pkgNum,
    subtest: raw.kategori as any,
    topic: raw.subkategori || `Paket ${pkgNum} - ${raw.kategori}`,
    section: `LATIHAN SOAL SISTEM CAT - PAKET ${pkgNum}`,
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

// Koleksi Seluruh Soal 10 Paket (1.100 Soal)
const ALL_PACKAGES_DATA: AllNewSuksesQuestion[] = [
  ...FIGURAL_QUESTIONS,
  ...(pkg1 as any[]).map((q) => mapRawToQuestion(q, 1)),
  ...(pkg2 as any[]).map((q) => mapRawToQuestion(q, 2)),
  ...(pkg3 as any[]).map((q) => mapRawToQuestion(q, 3)),
  ...(pkg4 as any[]).map((q) => mapRawToQuestion(q, 4)),
  ...(pkg5 as any[]).map((q) => mapRawToQuestion(q, 5)),
  ...(pkg6 as any[]).map((q) => mapRawToQuestion(q, 6)),
  ...(pkg7 as any[]).map((q) => mapRawToQuestion(q, 7)),
  ...(pkg8 as any[]).map((q) => mapRawToQuestion(q, 8)),
  ...(pkg9 as any[]).map((q) => mapRawToQuestion(q, 9)),
  ...(pkg10 as any[]).map((q) => mapRawToQuestion(q, 10)),
];

export const ALL_NEW_SUKSES_QUESTIONS = ALL_PACKAGES_DATA;

/**
 * Filter soal Buku All-New Sukses CPNS berdasarkan Paket, Figural, Tabel, atau Subtes
 */
export function getAllNewSuksesQuestions(filter = "ALL"): AllNewSuksesQuestion[] {
  if (!filter || filter === "ALL" || filter === "SEMUA") {
    return ALL_NEW_SUKSES_QUESTIONS;
  }

  const fUpper = filter.toUpperCase();

  if (fUpper === "FIGURAL" || fUpper === "GAMBAR") {
    return ALL_NEW_SUKSES_QUESTIONS.filter((q) => q.isFigural);
  }

  if (fUpper === "TABEL" || fUpper === "TABLE") {
    return ALL_NEW_SUKSES_QUESTIONS.filter((q) => q.hasTable);
  }

  if (fUpper.startsWith("PAKET")) {
    const pkgNum = parseInt(fUpper.replace(/[^0-9]/g, ""), 10);
    return ALL_NEW_SUKSES_QUESTIONS.filter((q) => q.packageNumber === pkgNum);
  }

  if (["TWK", "TIU", "TKP"].includes(fUpper)) {
    return ALL_NEW_SUKSES_QUESTIONS.filter((q) => q.subtest === fUpper);
  }

  return ALL_NEW_SUKSES_QUESTIONS;
}

/**
 * Ringkasan Materi Kurikulum dari Buku All-New Sukses CPNS (Tim Garuda Eduka)
 */
export function getAllNewSuksesMateri(subtestFilter = "ALL") {
  return {
    type: "MATERI",
    title: "All-New Panduan Resmi Bedah Materi SKD CPNS (Tim Garuda Eduka)",
    subtest: subtestFilter === "ALL" ? "TWK" : subtestFilter,
    topic: "Kurikulum Komprehensif SKD CAT",
    overview: "Disarikan langsung dari buku All-New Sukses CPNS 759 Halaman Tim Garuda Eduka. Memuat ringkasan materi kisi-kisi resmi BKN untuk TWK, TIU, TKP, dan Kemampuan Figural.",
    sections: [
      {
        heading: "1. Ringkasan Materi Tes Wawasan Kebangsaan (TWK)",
        content: `• **Pancasila**: Sejarah perumusan dalam sidang BPUPKI I (29 Mei - 1 Juni 1945), Piagam Jakarta 22 Juni 1945, dan pengesahan final oleh PPKI 18 Agustus 1945. Penjabaran 45 butir pengamalan sila ke-1 sampai ke-5.
• **Undang-Undang Dasar 1945**: Karakteristik konstitusi tertulis, fleksibel, dan rigid. Sejarah 4 kali amandemen (1999, 2000, 2001, 2002). Lembaga negara dan sistem checks and balances.
• **Bhinneka Tunggal Ika**: Falsafah persatuan dalam keberagaman suku, agama, dan budaya nusantara dari Kitab Sutasoma karya Mpu Tantular.
• **Negara Kesatuan Republik Indonesia**: Bentuk negara kesatuan dengan desentralisasi otonomi daerah, batas wilayah laut teritorial (Deklarasi Djuanda 13 Desember 1957), serta sistem pertahanan keamanan rakyat semesta (Sishankamrata).`,
      },
      {
        heading: "2. Ringkasan Materi Tes Intelegensia Umum (TIU)",
        content: `• **Penalaran Verbal**: Sinonim kata serapan, antonim berlawanan makna, dan analogi hubungan fungsional/sebab-akibat.
• **Penalaran Numerikal**: Trik hitung cepat pecahan desimal, barisan deret aritmatika/geometri bertingkat, serta persamaan aljabar linier dua variabel.
• **Penalaran Logika & Analitis**: Penarikan kesimpulan silogisme (Modus Ponens, Modus Tollens, Silogisme Hipotetik) dan penyusunan urutan peringkat/posisi duduk.
• **Kemampuan Spasial & Figural**: Analisis diagram Venn 3 himpunan, pola rotasi jarum jam 45°/90°/180°, matriks 3x3 baris-kolom, serta proyeksi jaring kubus 3D.`,
      },
      {
        heading: "3. Ringkasan Materi Tes Karakteristik Pribadi (TKP)",
        content: `• **Core Values ASN BerAKHLAK**: Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, dan Kolaboratif.
• **Penilaian Skor 1-5**: Kriteria opsi skor tertinggi (5 poin) adalah tindakan proaktif, tuntas, solutif di tempat, mengutamakan kepentingan publik, serta berintegritas tanpa melanggar kode etik kedinasan.`,
      },
    ],
    tables: [
      {
        title: "Tabel Amandemen UUD 1945 Resmi BKN",
        headers: ["Tahap", "Waktu Sidang", "Fokus Pasal Penting"],
        rows: [
          ["Amandemen I", "14-21 Okt 1999", "Pembatasan masa jabatan Presiden (Pasal 7), penguatan DPR"],
          ["Amandemen II", "7-18 Ags 2000", "Pemerintahan Daerah (Pasal 18), HAM (Pasal 28A-28J), DPR"],
          ["Amandemen III", "1-9 Nov 2001", "Bentuk kedaulatan, Pemilu, BPK, MK, KY, DPD"],
          ["Amandemen IV", "1-11 Ags 2002", "Dihapuskannya DPA, BI independen, pendidikan 20% APBN"],
        ],
      },
    ],
    mnemonics: [
      "🏛️ 4 SIFAT KEDAULATAN: Asli, Abadi, Tunggal, Tidak Terbatas (Ingat: AS-A-TU-TI)",
      "⚖️ SUMBER HUKUM FORMAL: Undang-undang, Kebiasaan, Yurisprudensi, Traktat, Doktrin (Ingat: UKY-TD)",
      "🎯 FORMULA TKP BERAKHLAK: Layani Ramah + Beri Solusi Tuntas + Taat Aturan (Skor 5)",
    ],
  };
}
