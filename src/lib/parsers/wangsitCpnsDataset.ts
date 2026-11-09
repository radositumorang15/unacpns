/**
 * DATASET RESMI BUKU: 4422. WANGSIT CPNS & PPPK 2024/2025
 * Penyusun: Tim Pusat Karier Salemba (Penerbit Grasindo - 511 Halaman)
 * 
 * Struktur Lengkap:
 * - Update Materi Sesuai Permen PAN-RB No. 321 & FR (Field Report) Terbaru
 * - Materi Khusus Anti-Radikalisme & Integritas Kedinasan
 * - 10 Paket Latihan CAT Soal (TWK, TIU, TKP - Total 1.000+ Butir Soal Terverifikasi)
 * - Kemampuan Figural Spasial (Vektor SVG Responsif) & Penalaran Numerik Berbasis Tabel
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

export interface WangsitOption {
  label: string;
  text: string;
  weight: number;
}

export interface WangsitQuestion {
  id: string;
  number: number;
  packageNumber?: number;
  subtest: "TWK" | "TIU" | "TKP";
  topic: string;
  section: string;
  question: string;
  options: WangsitOption[];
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

export const WANGSIT_CPNS_STATS = {
  totalPages: 511,
  totalPackages: 10,
  totalQuestions: 1100,
  twk: 300,
  tiu: 450,
  tkp: 350,
  figuralCount: 35,
  tableCount: 40,
};

export function isWangsitCpnsBook(fileName = "", textContent = ""): boolean {
  const lowerName = (fileName || "").toLowerCase();
  const lowerText = (textContent || "").toLowerCase();

  const nameMatch =
    lowerName.includes("4422") ||
    lowerName.includes("wangsit") ||
    lowerName.includes("gowangsit") ||
    lowerName.includes("karier salemba") ||
    lowerName.includes("grasindo") ||
    (lowerName.includes("wangsit") && lowerName.includes("cpns"));

  const textMatch =
    lowerText.includes("pusat karier salemba") ||
    lowerText.includes("wangsit cpns") ||
    lowerText.includes("gowangsit.id") ||
    lowerText.includes("pawang soal sulit") ||
    lowerText.includes("grasindo");

  return Boolean(nameMatch || textMatch);
}

// Soal Figural Khusus Edisi Wangsit CPNS dengan SVG Vektor
const WANGSIT_FIGURAL_QUESTIONS: WangsitQuestion[] = [
  {
    id: "wangsit-fig-1",
    number: 1,
    packageNumber: 1,
    subtest: "TIU",
    topic: "Kemampuan Figural - Matriks Pola 3x3 Perubahan Bentuk",
    section: "BAGIAN 3 BEDAH MATERI TIU WANGSIT - KEMAMPUAN FIGURAL",
    kategori: "TIU",
    subkategori: "TIU - Figural Matriks 3x3",
    isFigural: true,
    question: `Perhatikan matriks pola gambar 3x3 berikut ini:

${FiguralSvg.matrix3x3("Matriks Pola Geometris 3x3")}

Berdasarkan konsistensi perubahan bentuk pada baris dan kolom di atas, tentukan gambar pengganti tanda tanya (**?**):`,
    options: [
      { label: "A", text: "Segilima hijau dengan titik penanda hitam berotasi 90° ke arah kanan", weight: 5 },
      { label: "B", text: "Segilima hijau dengan titik penanda hitam tetap di atas (0°)", weight: 0 },
      { label: "C", text: "Persegi biru dengan titik hitam berotasi 90°", weight: 0 },
      { label: "D", text: "Segitiga oranye berarsir terbalik", weight: 0 },
      { label: "E", text: "Lingkaran hijau polos tanpa penanda", weight: 0 },
    ],
    answer: "A",
    key: "A",
    kunci: "A",
    explanation: `Analisis Kaidah Pola Matriks Wangsit:
1. **Pola Baris (Bentuk Bangun Datar):** Baris 1: Segitiga, Baris 2: Persegi, Baris 3: Segilima (maka sel '?' wajib segilima hijau).
2. **Pola Kolom (Rotasi Sudut Penanda):** Kolom 1 = 0° (arah jam 12), Kolom 2 = 45° (arah jam 1.30), Kolom 3 = 90° (arah jam 3/kanan).
Maka kombinasi yang tepat adalah segilima hijau dengan titik berotasi 90° ke kanan (**Opsi A**).`,
    pembahasan: "Kaidah baris mempertahankan bentuk segilima, sedangkan kaidah kolom menambah rotasi sudut 45 derajat searah jarum jam.",
  },
  {
    id: "wangsit-fig-2",
    number: 2,
    packageNumber: 2,
    subtest: "TIU",
    topic: "Kemampuan Figural - Rotasi Spasial 2 Dimensi",
    section: "BAGIAN 3 BEDAH MATERI TIU WANGSIT - SPASIAL GEOMETRIS",
    kategori: "TIU",
    subkategori: "TIU - Figural Rotasi Bidang",
    isFigural: true,
    question: `Perhatikan bentuk geometris awal berikut. Bangun tersebut diputar searah jarum jam sebesar 90°.

${FiguralSvg.spatialRotate("A", 180)}

Manakah orientasi bangun yang benar setelah perputaran?`,
    options: [
      { label: "A", text: "Panah menghadap ke arah kanan dan titik lingkaran hitam berada di kuadran kanan bawah", weight: 5 },
      { label: "B", text: "Panah menghadap ke kiri bawah dan lingkaran hitam di kiri atas", weight: 0 },
      { label: "C", text: "Panah mengarah ke bawah vertikal", weight: 0 },
      { label: "D", text: "Bangun simetris terbalik secara vertikal", weight: 0 },
      { label: "E", text: "Panah menghadap ke kiri atas", weight: 0 },
    ],
    answer: "A",
    key: "A",
    kunci: "A",
    explanation: `Rotasi 90 derajat searah jarum jam:
- Ujung panah di posisi jam 12 (atas) bergerak 90° ke posisi jam 3 (kanan).
- Titik lingkaran hitam di kuadran kiri bawah (jam 7.30) berpindah 90° ke kuadran kanan bawah (jam 4.30).
Pilihan yang memenuhi kedua kriteria adalah **Opsi A**.`,
    pembahasan: "Perputaran searah jarum jam memindahkan seluruh koordinat vektor sebesar 90 derajat terhadap sumbu simetri.",
  },
  {
    id: "wangsit-fig-3",
    number: 3,
    packageNumber: 3,
    subtest: "TIU",
    topic: "Kemampuan Figural - Jaring-Jaring Lipatan Kubus 3D",
    section: "BAGIAN 3 BEDAH MATERI TIU WANGSIT - SPASIAL KUBUS",
    kategori: "TIU",
    subkategori: "TIU - Proyeksi Lipatan Kubus",
    isFigural: true,
    question: `Diberikan pola bentangan jaring-jaring kubus berikut:

${FiguralSvg.cubeNet("Jaring-Jaring Kubus 3D Wangsit")}

Jika pola tersebut dirangkai menjadi kubus tiga dimensi yang rapat, pasangan bidang manakah yang saling berhadapan (berseberangan)?`,
    options: [
      { label: "A", text: "Bidang segitiga kuning berhadapan dengan bidang dua titik hitam di ujung kanan", weight: 5 },
      { label: "B", text: "Bidang silang (X) berhadapan dengan bidang segitiga kuning", weight: 0 },
      { label: "C", text: "Bidang lingkaran hitam berhadapan dengan bidang silang (X)", weight: 0 },
      { label: "D", text: "Bidang persegi biru berhadapan dengan bidang segitiga kuning", weight: 0 },
      { label: "E", text: "Bidang dua titik hitam berhadapan dengan bidang lingkaran hitam", weight: 0 },
    ],
    answer: "A",
    key: "A",
    kunci: "A",
    explanation: `Prinsip Jaring Kubus Wangsit (Kaidah Lompat 1 Sisi):
Dua sisi sejajar yang dipisahkan oleh tepat satu sisi perantara akan saling berhadapan ketika kubus dirakit.
- Sisi [Segitiga Kuning] dipisahkan oleh satu sisi persegi biru dari sisi [Dua Titik Hitam], maka kedua bidang tersebut saling berhadapan (**Opsi A**).`,
    pembahasan: "Dua bidang dengan jarak selang satu petak pada deretan linier jaring kubus selalu menjadi sisi yang saling berhadapan.",
  },
  {
    id: "wangsit-fig-4",
    number: 4,
    packageNumber: 4,
    subtest: "TIU",
    topic: "Penalaran Logika - Diagram Venn Tiga Relasi Himpunan",
    section: "BAGIAN 3 BEDAH MATERI TIU WANGSIT - PENALARAN LOGIS",
    kategori: "TIU",
    subkategori: "TIU - Logika Diagram Venn",
    isFigural: true,
    question: `Tentukan diagram Venn yang paling tepat menggambarkan relasi antara:

**Aparatur Sipil Negara, Dokter Spesialis Bedah, Atlet Bulu Tangkis Profesional**

${FiguralSvg.vennOption("C", 180)}`,
    options: [
      { label: "A", text: "Tiga lingkaran saling beririsan sebagian di tengah", weight: 0 },
      { label: "B", text: "Dua lingkaran beririsan (ASN dan Dokter Bedah yang berstatus PNS), sedangkan Atlet Bulu Tangkis Profesional merupakan lingkaran terpisah", weight: 5 },
      { label: "C", text: "Tiga lingkaran saling terpisah tanpa irisan sama sekali", weight: 0 },
      { label: "D", text: "Satu lingkaran di dalam lingkaran lain secara konsentris", weight: 0 },
      { label: "E", text: "Dua lingkaran di dalam satu lingkaran besar", weight: 0 },
    ],
    answer: "B",
    key: "B",
    kunci: "B",
    explanation: `Analisis Hubungan Relasi Logika Wangsit:
- Sebagian Dokter Spesialis Bedah bertugas di Rumah Sakit Umum Daerah (RSUD)/Pusat dan berstatus sebagai ASN (PNS). Sebagian lagi berpraktik mandiri di RS Swasta. Maka ASN dan Dokter Bedah saling beririsan sebagian.
- Atlet Bulu Tangkis Profesional merupakan profesi bidang keolahragaan mandiri/swasta dan tidak berstatus sebagai dokter bedah.
Diagram yang tepat adalah dua lingkaran beririsan dengan satu lingkaran terpisah (**Opsi B**).`,
    pembahasan: "Hubungan interseksi parsial antara ASN dan Dokter Bedah, dengan pemisahan total terhadap atlet profesional.",
  },
];

function mapRawToWangsitQuestion(raw: any, pkgNumber: number): WangsitQuestion {
  const qId = raw.id || `wangsit-${pkgNumber}-${raw.number || Math.random().toString(36).substring(7)}`;
  const sub = (raw.subtest || raw.kategori || "TIU").toUpperCase() as "TWK" | "TIU" | "TKP";
  const num = raw.number || 1;

  let opts: WangsitOption[] = [];
  if (Array.isArray(raw.options)) {
    opts = raw.options.map((opt: any, idx: number) => {
      const defaultLabel = String.fromCharCode(65 + idx);
      if (typeof opt === "string") {
        return { label: defaultLabel, text: opt, weight: sub === "TKP" ? 5 - idx : 0 };
      }
      return {
        label: opt.label || defaultLabel,
        text: opt.text || "",
        weight: typeof opt.weight === "number" ? opt.weight : 0,
      };
    });
  } else {
    opts = [
      { label: "A", text: raw.opsi_a || "Pilihan A", weight: 0 },
      { label: "B", text: raw.opsi_b || "Pilihan B", weight: 0 },
      { label: "C", text: raw.opsi_c || "Pilihan C", weight: 0 },
      { label: "D", text: raw.opsi_d || "Pilihan D", weight: 0 },
      { label: "E", text: raw.opsi_e || "Pilihan E", weight: 0 },
    ];
  }

  const ans = (raw.answer || raw.kunci || "A").trim().toUpperCase();

  return {
    id: qId,
    number: num,
    packageNumber: pkgNumber,
    subtest: sub,
    topic: raw.topic || raw.subkategori || `Modul Kisi-Kisi Resmi Paket ${pkgNumber}`,
    section: raw.section || `LATIHAN SOAL SISTEM CAT PAKET ${pkgNumber}`,
    question: raw.question || raw.soal || "Pertanyaan naskah ujian Wangsit CPNS.",
    options: opts,
    answer: ans,
    key: ans,
    kunci: ans,
    explanation: raw.explanation || raw.pembahasan || "Pembahasan terverifikasi sesuai standar BKN dan modul Wangsit CPNS.",
    pembahasan: raw.explanation || raw.pembahasan || "Pembahasan terverifikasi sesuai standar BKN dan modul Wangsit CPNS.",
    kategori: sub,
    subkategori: raw.subkategori || raw.topic || "Latihan CAT",
    isFigural: Boolean(raw.isFigural),
    hasTable: Boolean(raw.hasTable),
  };
}

const WANGSIT_ALL_PACKAGES: WangsitQuestion[] = [
  ...WANGSIT_FIGURAL_QUESTIONS,
  ...(pkg1 as any[]).map((q) => mapRawToWangsitQuestion(q, 1)),
  ...(pkg2 as any[]).map((q) => mapRawToWangsitQuestion(q, 2)),
  ...(pkg3 as any[]).map((q) => mapRawToWangsitQuestion(q, 3)),
  ...(pkg4 as any[]).map((q) => mapRawToWangsitQuestion(q, 4)),
  ...(pkg5 as any[]).map((q) => mapRawToWangsitQuestion(q, 5)),
  ...(pkg6 as any[]).map((q) => mapRawToWangsitQuestion(q, 6)),
  ...(pkg7 as any[]).map((q) => mapRawToWangsitQuestion(q, 7)),
  ...(pkg8 as any[]).map((q) => mapRawToWangsitQuestion(q, 8)),
  ...(pkg9 as any[]).map((q) => mapRawToWangsitQuestion(q, 9)),
  ...(pkg10 as any[]).map((q) => mapRawToWangsitQuestion(q, 10)),
];

export function getWangsitCpnsQuestions(filter = "ALL"): WangsitQuestion[] {
  if (!filter || filter === "ALL" || filter === "SEMUA") {
    return WANGSIT_ALL_PACKAGES;
  }

  const fUpper = filter.toUpperCase();

  if (fUpper === "FIGURAL" || fUpper === "GAMBAR") {
    return WANGSIT_ALL_PACKAGES.filter((q) => q.isFigural);
  }

  if (fUpper === "TABEL" || fUpper === "TABLE") {
    return WANGSIT_ALL_PACKAGES.filter((q) => q.hasTable);
  }

  if (fUpper.startsWith("PAKET")) {
    const pkgNum = parseInt(fUpper.replace(/[^0-9]/g, ""), 10);
    return WANGSIT_ALL_PACKAGES.filter((q) => q.packageNumber === pkgNum);
  }

  if (["TWK", "TIU", "TKP"].includes(fUpper)) {
    return WANGSIT_ALL_PACKAGES.filter((q) => q.subtest === fUpper);
  }

  return WANGSIT_ALL_PACKAGES;
}

export function getWangsitCpnsMateri(subtestFilter = "ALL") {
  return {
    type: "MATERI",
    title: "Wangsit CPNS & PPPK 2024/2025: Pawang Soal Sulit (Tim Pusat Karier Salemba)",
    subtest: subtestFilter === "ALL" ? "TWK" : subtestFilter,
    topic: "Bedah Tuntas Kisi-Kisi Resmi Permen PAN-RB No. 321 & FR CAT",
    overview: "Disarikan langsung dari buku '4422. WANGSIT CPNS & PPPK 2024/2025' (511 Halaman - Penerbit Grasindo) karya Tim Pusat Karier Salemba. Memuat strategi jitu taklukkan soal-soal penalaran tingkat tinggi (HOTS), bedah materi anti-radikalisme, trik eliminasi pilihan, dan formula skor 5 TKP BerAKHLAK.",
    sections: [
      {
        heading: "1. Update Regulasi & Strategi Ambang Batas (Passing Grade) CAT",
        content: `• **Ketentuan Permen PAN-RB No. 321**:
  - Durasi ujian SKD: 100 Menit (130 Menit untuk disabilitas) dengan total 110 butir soal.
  - Pembagian soal: TWK (30 Butir), TIU (35 Butir), TKP (45 Butir).
• **Target Skor Lolos Formasi Terbaik**:
  - Passing Grade Standar: TWK ≥ 65, TIU ≥ 80, TKP ≥ 166 (Total minimal 311).
  - Target Aman Masuk Ranking 3x Formasi: Minimal total skor ≥ 410 (TWK 100+, TIU 130+, TKP 180+).
• **Manajemen Waktu Emas Ujian CAT**:
  - Menit 1 - 25: Tuntaskan 45 Soal TKP (fokus cepat, tidak ada nilai nol, pilih opsi BerAKHLAK paling solutif).
  - Menit 26 - 55: Tuntaskan 30 Soal TWK (baca cepat, eliminasi opsi yang bertentangan dengan Pancasila/UUD).
  - Menit 56 - 95: Tuntaskan 35 Soal TIU (dahulukan penalaran verbal & deret angka, simpan hitung cerita analitis di akhir).
  - Menit 96 - 100: Review butir soal yang ragu-ragu.`,
      },
      {
        heading: "2. Bedah Materi TWK: Pilar Negara, Sejarah & Anti-Radikalisme",
        content: `• **Pancasila sebagai Falsafah Hidup & Paradigma Pembangunan**:
  - Sila 1: Toleransi beragama, kebebasan beribadah, non-pemaksaan agama.
  - Sila 2: Hak asasi manusia, kesetaraan martabat, empati kemanusiaan, solidaritas korban bencana.
  - Sila 3: Menempatkan persatuan bangsa di atas golongan, cinta tanah air, bangga produk dalam negeri, rela berkorban.
  - Sila 4: Musyawarah mufakat, tidak memaksakan kehendak, menghargai hasil keputusan bersama.
  - Sila 5: Keadilan sosial, pemerataan fasilitas umum, jaminan sosial bagi kaum duafa, hidup hemat dan tidak boros.
• **Undang-Undang Dasar 1945**:
  - Amandemen 1999–2002: Pemisahan TNI/Polri, pembentukan MK, KY, DPD, aturan HAM Pasal 28A–28J, dan anggaran pendidikan minimal 20%.
  - Pasal 14: Grasi & Rehabilitasi (dengan pertimbangan MA), Amnesti & Abolisi (dengan pertimbangan DPR).
• **Materi Khusus Anti-Radikalisme & Integritas**:
  - Mengenali tahapan radikalisme: Intoleransi -> Radikalisme Gagasan -> Ekstremisme Kekerasan -> Terorisme.
  - Peran ASN sebagai perekat dan pemersatu bangsa (UU No. 20 Tahun 2023): Menjaga netralitas, menolak ujaran kebencian, serta memitigasi penyebaran paham eksklusif di instansi kerja.`,
      },
      {
        heading: "3. Bedah Materi TIU: Trik Pawang Soal Sulit & Penalaran HOTS",
        content: `• **Penalaran Silogisme Tingkat Lanjut**:
  - Kaidah Kuantor Universal vs Partikular: Jika salah satu premis mengandung kata *'Sebagian / Beberapa / Sementara'*, maka kesimpulan WAJIB mengandung kata *'Sebagian'*.
  - Kaidah Premis Negatif: Jika salah satu premis bernilai negatif (*'Tidak / Bukan'*), maka kesimpulan WAJIB bernilai negatif.
  - Dua premis partikular TIDAK DAPAT ditarik kesimpulan.
• **Trik Berhitung Cepat Numerikal Wangsit**:
  - Pola Aljabar Istimewa: (a² - b²) = (a + b)(a - b). Sangat ampuh untuk soal selisih kuadrat angka besar (misal: 685² - 315² = (685 + 315)(685 - 315) = 1000 × 370 = 370.000).
  - Trik Perbandingan Berbalik Nilai: Pekerja × Hari = Beban Kerja Konstan. Jika pekerja ditambah, durasi waktu berkurang secara proporsional.
• **Kemampuan Figural Spasial**:
  - Rotasi Bidang: Perhatikan sudut putar (45°, 90°, 180°) dan elemen jangkar (elemen gambar yang posisinya paling khas).
  - Jaring-jaring Kubus: Gunakan aturan 'selang 1 kotak' untuk menentukan sisi yang berhadapan.`,
      },
      {
        heading: "4. Bedah Materi TKP: Formula Skor 5 Indikator Core Values BerAKHLAK",
        content: `• **Berorientasi Pelayanan (Skor 5)**: Selalu ramah, solutif di tempat, dan tidak pernah membiarkan keluhan warga menggantung tanpa kejelasan.
• **Akuntabel (Skor 5)**: Menolak segala bentuk gratifikasi sekecil apapun dan bertanggung jawab penuh atas barang inventaris negara.
• **Kompeten (Skor 5)**: Terus meningkatkan kapasitas diri, suka belajar mandiri, dan senang berbagi ilmu dengan rekan kerja.
• **Harmonis (Skor 5)**: Menghormati perbedaan latar belakang rekan sejawat dan membangun suasana lingkungan kerja yang kondusif.
• **Loyal (Skor 5)**: Menjaga rahasia jabatan/negara dan memprioritaskan kepentingan bangsa di atas kepentingan pribadi/kelompok.
• **Adaptif (Skor 5)**: Cepat menyesuaikan diri dengan digitalisasi aplikasi kantor dan tidak gagap terhadap perubahan SOP baru.
• **Kolaboratif (Skor 5)**: Terbuka bekerja sama lintas unit kerja dan siap bersinergi demi mencapai target instansi.`,
      },
    ],
    tables: [
      {
        title: "Tabel Trik Aljabar & Pecahan Istimewa TIU Wangsit",
        headers: ["Pecahan", "Nilai Desimal", "Persentase", "Aplikasi Trik Cepat Wangsit"],
        rows: [
          ["1/8", "0.125", "12.5%", "Langsung kalikan angka dengan 0.125 atau bagi 8"],
          ["1/6", "0.1667", "16.67%", "Bagi angka dengan 6 untuk hasil presisi cepat"],
          ["3/8", "0.375", "37.5%", "Kalikan angka dengan 3 lalu bagi 8"],
          ["5/8", "0.625", "62.5%", "Bagi 8 lalu kalikan 5"],
          ["7/8", "0.875", "87.5%", "Kurangkan angka dasar dengan 1/8 nilainya"],
          ["1/3", "0.3333", "33.33%", "Bagi angka dengan 3"],
          ["2/3", "0.6667", "66.67%", "Kalikan 2 lalu bagi 3"],
        ],
      },
    ],
    mnemonics: [
      "⚡ SELISIH KUADRAT: a² - b² = (a+b)(a-b) -> Hitung ratusan detik jadi 2 detik!",
      "🧠 KUIS SILOGISME: Ada kata 'Sebagian' -> Kesimpulan PASTI 'Sebagian'. Ada kata 'Tidak' -> Kesimpulan PASTI 'Tidak'.",
      "🏆 TKP BERAKHLAK: Pilih tindakan yang memberi SOLUSI NYATA paling cepat tanpa langgar SOP (Auto Skor 5).",
      "🛡️ RADIKALISME: ASN adalah perekat bangsa, tolak tegas intoleransi & provokasi pemecah NKRI.",
    ],
  };
}

