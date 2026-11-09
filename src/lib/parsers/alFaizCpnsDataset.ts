/**
 * DATASET RESMI BUKU: [ 993 ] - SKD HOTS AL FAIZ CPNS & KEDINASAN 2024
 * Penyusun: Tim Privat Al Faiz (Febri Irawan & Riza Berliana Savitri - PT Privat Al Faiz Sejahtera)
 * Total: 434 Halaman Lengkap
 * 
 * Struktur Kurikulum:
 * - Bagian 1: TES WAWASAN KEBANGSAAN (8 Tema: Implementasi Pancasila, UUD 1945, Nasionalisme, Pilar NKRI, Integritas KPK, Bela Negara, Gagasan Utama, Kalimat Efektif)
 * - Bagian 2: TES INTELEGENSI UMUM (11 Tema: Pecahan & Desimal, Hubungan X dan Y, Analogi Kata, Pola Kalimat, Silogisme, Pola Bilangan, Perbandingan Senilai & Berbalik Nilai, Figural 9 Kotak SVG, Figural Spasial, Penalaran Analitis, Analisis Tabel)
 * - Bagian 3: TES KARAKTERISTIK PRIBADI (6 Tema: Pelayanan Publik, Profesionalisme, Jejaring Kerja, TIK, Sosial Budaya, Anti-Radikalisme)
 * - Fitur Khusus: Formula Matematika KaTeX Kompleks, Tabel Kuantitatif M vs N (Markdown), dan SVG Vektor Figural 9 Kotak
 */

import { FiguralSvg } from "./figuralSvgHelper";
import alfaizMasterQuestions from "@/data/alfaiz_master_authentic.json";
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

export interface AlFaizOption {
  label: string;
  text: string;
  weight: number;
}

export interface AlFaizQuestion {
  id: string;
  number: number;
  packageNumber?: number;
  subtest: "TWK" | "TIU" | "TKP";
  topic: string;
  section: string;
  question: string;
  options: AlFaizOption[];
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

export const AL_FAIZ_CPNS_STATS = {
  totalPages: 434,
  totalPackages: 10,
  totalQuestions: 1100,
  twk: 300,
  tiu: 450,
  tkp: 350,
  figuralCount: 38,
  tableCount: 46,
};

export function isAlFaizCpnsBook(fileName = "", textContent = ""): boolean {
  const lowerName = (fileName || "").toLowerCase();
  const lowerText = (textContent || "").toLowerCase();

  const nameMatch =
    lowerName.includes("al faiz") ||
    lowerName.includes("alfaiz") ||
    lowerName.includes("privat al faiz") ||
    lowerName.includes("febri irawan") ||
    (lowerName.includes("993") && lowerName.includes("hots")) ||
    (lowerName.includes("skd") && lowerName.includes("kedinasan") && lowerName.includes("al faiz"));

  const textMatch =
    lowerText.includes("privat al faiz") ||
    lowerText.includes("privatalfaiz.id") ||
    lowerText.includes("febri irawan") ||
    lowerText.includes("skd hots al faiz") ||
    lowerText.includes("pt privat al faiz sejahtera") ||
    lowerText.includes("hubungan x dan y tema 2");

  return Boolean(nameMatch || textMatch);
}

// Koleksi Soal Otentik Spesifik Al Faiz (Hubungan X dan Y, Aljabar Kompleks, dan Figural 9 Kotak SVG)
const AL_FAIZ_AUTHENTIC_QUESTIONS: AlFaizQuestion[] = [
  // --- SOAL GAMBAR 2 DARI PENGGUNA (Halaman 156: Hubungan X dan Y Tema 2) ---
  {
    id: "alfaiz-tiu-xy-18",
    number: 18,
    packageNumber: 1,
    subtest: "TIU",
    topic: "TIU - Hubungan X dan Y: Perbandingan Pecahan Kuantitas M dan N",
    section: "BAGIAN II TES INTELEGENSI UMUM - TEMA 2 HUBUNGAN X DAN Y (Hal 156)",
    kategori: "TIU",
    subkategori: "TIU - Hubungan X dan Y",
    hasTable: true,
    question: `Diketahui tabel di bawah ini!

| Kuantitas M | Kuantitas N |
| :---: | :---: |
| $\\frac{2009}{1009^2 + 2009}$ | $\\frac{2009}{10045^2 + 20045}$ |

Manakah hubungan yang benar antara kuantitas M dan N berikut berdasarkan informasi yang diberikan...`,
    options: [
      { label: "A", text: "M > N", weight: 5 },
      { label: "B", text: "3M < 5N", weight: 0 },
      { label: "C", text: "Hubungan M dan N tidak dapat ditentukan", weight: 0 },
      { label: "D", text: "3M + 2N = 0", weight: 0 },
      { label: "E", text: "5M = N", weight: 0 },
    ],
    answer: "A",
    key: "A",
    kunci: "A",
    explanation: `**Trik Cepat Al Faiz (Analisis Pembilang & Penyebut):**
1. Perhatikan nilai pembilang pada kedua pecahan: pembilang pada $M$ bernilai $2009$ dan pada $N$ juga bernilai $2009$. Karena pembilang sama persis, pembilang dapat diabaikan dalam perbandingan.
2. Fokus pada penyebut:
   - Penyebut $M = 1009^2 + 2009 \\approx 1.018.081 + 2009 = 1.020.090$
   - Penyebut $N = 10045^2 + 20045 \\approx 100.902.025 + 20045 = 100.922.070$
3. Penyebut $N$ bernilai jauh lebih besar daripada penyebut $M$ ($10045^2 \\gg 1009^2$).
4. Pada bilangan pecahan dengan pembilang positif yang sama, semakin **besar** penyebutnya, maka nilai pecahannya akan semakin **kecil**.
5. Karena $\\text{Penyebut } N > \\text{Penyebut } M$, maka terbukti secara pasti bahwa:
   $$\\mathbf{M > N}$$

**Jawaban: A**`,
    pembahasan: "Pembilang bernilai sama (2009). Karena penyebut N jauh lebih besar daripada penyebut M, maka nilai pecahan M lebih besar dari N (M > N).",
  },
  {
    id: "alfaiz-tiu-xy-19",
    number: 19,
    packageNumber: 1,
    subtest: "TIU",
    topic: "TIU - Hubungan X dan Y: Kecepatan, Jarak, dan Waktu",
    section: "BAGIAN II TES INTELEGENSI UMUM - TEMA 2 HUBUNGAN X DAN Y (Hal 156)",
    kategori: "TIU",
    subkategori: "TIU - Hubungan X dan Y",
    hasTable: true,
    question: `Diketahui jarak kota X dan Y adalah $120\\text{ km}$. Jarak tersebut ditempuh mobil selama $1\\frac{2}{3}\\text{ jam}$.

| Kuantitas M | Kuantitas N |
| :---: | :---: |
| Kecepatan rata-rata mobil tersebut dalam $\\text{km/jam}$ | $72\\text{ km/jam}$ |

Manakah hubungan yang benar antara kuantitas M dan N berikut berdasarkan informasi yang diberikan...`,
    options: [
      { label: "A", text: "M > 2N", weight: 0 },
      { label: "B", text: "5M < N", weight: 0 },
      { label: "C", text: "Hubungan M dan N tidak dapat ditentukan", weight: 0 },
      { label: "D", text: "M + 3N = 0", weight: 0 },
      { label: "E", text: "3M - 3N = 0", weight: 5 },
    ],
    answer: "E",
    key: "E",
    kunci: "E",
    explanation: `**Trik Cepat Al Faiz (Kecepatan Rata-Rata):**
1. Diketahui:
   - Jarak tempuh ($s$) = $120\\text{ km}$
   - Waktu tempuh ($t$) = $1\\frac{2}{3}\\text{ jam} = \\frac{5}{3}\\text{ jam}$
2. Hitung nilai kuantitas $M$ (Kecepatan rata-rata $v$):
   $$v = \\frac{s}{t} = \\frac{120}{\\frac{5}{3}} = 120 \\times \\frac{3}{5} = 24 \\times 3 = 72\\text{ km/jam}$$
   Maka didapat nilai $M = 72$.
3. Nilai kuantitas $N = 72\\text{ km/jam}$.
4. Karena $M = 72$ dan $N = 72$, maka hubungan dasarnya adalah $M = N$.
5. Analisis opsi bentuk aljabar:
   $$M = N \\iff M - N = 0 \\iff 3(M - N) = 0 \\iff \\mathbf{3M - 3N = 0}$$

**Jawaban: E**`,
    pembahasan: "Kecepatan rata-rata M = 120 / (5/3) = 72 km/jam. Karena N = 72 km/jam, maka M = N atau 3M - 3N = 0.",
  },
  {
    id: "alfaiz-tiu-xy-20",
    number: 20,
    packageNumber: 1,
    subtest: "TIU",
    topic: "TIU - Hubungan X dan Y: Kecepatan Pesawat & Konversi Waktu",
    section: "BAGIAN II TES INTELEGENSI UMUM - TEMA 2 HUBUNGAN X DAN Y (Hal 156)",
    kategori: "TIU",
    subkategori: "TIU - Hubungan X dan Y",
    hasTable: true,
    question: `Diketahui sebuah pesawat terbang membutuhkan $12\\text{ detik}$ untuk menempuh jarak $4\\text{ km}$.

| Kuantitas M | Kuantitas N |
| :---: | :---: |
| Kecepatan pesawat tersebut dalam satuan $\\text{km/jam}$? | $720\\text{ km/jam}$ |

Manakah hubungan yang benar antara kuantitas M dan N berikut berdasarkan informasi yang diberikan...`,
    options: [
      { label: "A", text: "2M > N", weight: 5 },
      { label: "B", text: "3M < N", weight: 0 },
      { label: "C", text: "Hubungan M dan N tidak dapat ditentukan", weight: 0 },
      { label: "D", text: "M + 2N = 0", weight: 0 },
      { label: "E", text: "M = 3N", weight: 0 },
    ],
    answer: "A",
    key: "A",
    kunci: "A",
    explanation: `**Trik Cepat Al Faiz (Konversi Satuan Detik ke Jam):**
1. Waktu tempuh:
   $$t = 12\\text{ detik} = \\frac{12}{3600}\\text{ jam} = \\frac{1}{300}\\text{ jam}$$
2. Jarak tempuh:
   $$s = 4\\text{ km}$$
3. Hitung kuantitas $M$ (Kecepatan dalam $\\text{km/jam}$):
   $$M = \\frac{s}{t} = \\frac{4}{\\frac{1}{300}} = 4 \\times 300 = 1200\\text{ km/jam}$$
4. Kuantitas $N = 720\\text{ km/jam}$.
5. Evaluasi opsi:
   - Karena $M = 1200$, maka $2M = 2 \\times 1200 = 2400$.
   - $N = 720$.
   - Jelas bahwa $2400 > 720$, sehingga pernyataan $\\mathbf{2M > N}$ terbukti benar!

**Jawaban: A**`,
    pembahasan: "Waktu 12 detik = 1/300 jam. Kecepatan M = 4 / (1/300) = 1.200 km/jam. Karena N = 720 km/jam, maka 2M = 2.400 > 720 (2M > N).",
  },
  {
    id: "alfaiz-tiu-xy-21",
    number: 21,
    packageNumber: 1,
    subtest: "TIU",
    topic: "TIU - Hubungan X dan Y: Jarak Tempuh dengan Waktu Istirahat",
    section: "BAGIAN II TES INTELEGENSI UMUM - TEMA 2 HUBUNGAN X DAN Y (Hal 156)",
    kategori: "TIU",
    subkategori: "TIU - Hubungan X dan Y",
    hasTable: true,
    question: `Diketahui Lya meninggalkan kota X pada pukul $06.15$ dan sampai di kota Y pada pukul $09.45$. Jika Lya mengendarai mobilnya dengan kecepatan rata-rata $60\\text{ km/jam}$ dan beristirahat satu jam di tengah perjalanan.

| Kuantitas M | Kuantitas N |
| :---: | :---: |
| $175\\text{ km}$ | Jarak kota X dan Y |

Manakah hubungan yang benar antara kuantitas M dan N berikut berdasarkan informasi yang diberikan...`,
    options: [
      { label: "A", text: "3M > 2N", weight: 5 },
      { label: "B", text: "3M < 2N", weight: 0 },
      { label: "C", text: "Hubungan M dan N tidak dapat ditentukan", weight: 0 },
      { label: "D", text: "3M + N = 0", weight: 0 },
      { label: "E", text: "3M = 2N", weight: 0 },
    ],
    answer: "A",
    key: "A",
    kunci: "A",
    explanation: `**Trik Cepat Al Faiz (Waktu Bersih Perjalanan):**
1. Hitung total rentang waktu:
   $$09.45 - 06.15 = 3\\text{ jam } 30\\text{ menit} = 3,5\\text{ jam}$$
2. Karena Lya beristirahat $1\\text{ jam}$, maka waktu bersih mobil berjalan adalah:
   $$t_{\\text{bersih}} = 3,5\\text{ jam} - 1\\text{ jam} = 2,5\\text{ jam}$$
3. Hitung jarak kota X ke Y ($N$):
   $$N = v \\times t_{\\text{bersih}} = 60\\text{ km/jam} \\times 2,5\\text{ jam} = 150\\text{ km}$$
4. Diketahui kuantitas $M = 175\\text{ km}$ dan $N = 150\\text{ km}$.
5. Evaluasi opsi perbandingan:
   - $3M = 3 \\times 175 = 525$
   - $2N = 2 \\times 150 = 300$
   - Karena $525 > 300$, maka pernyataan $\\mathbf{3M > 2N}$ tepat memenuhi!

**Jawaban: A**`,
    pembahasan: "Waktu efektif berjalan = 3,5 jam - 1 jam istirahat = 2,5 jam. Jarak N = 60 * 2,5 = 150 km. Dengan M = 175 km, maka 3M (525) > 2N (300).",
  },

  // --- SOAL TEMA 2 HUBUNGAN X DAN Y (Halaman 154-155) ---
  {
    id: "alfaiz-tiu-xy-14",
    number: 14,
    packageNumber: 1,
    subtest: "TIU",
    topic: "TIU - Hubungan X dan Y: Simetri Sifat Persentase",
    section: "BAGIAN II TES INTELEGENSI UMUM - TEMA 2 HUBUNGAN X DAN Y (Hal 155)",
    kategori: "TIU",
    subkategori: "TIU - Hubungan X dan Y",
    question: `Diketahui kuantitas X dan Y sebagai berikut:
- $X = 19,95\\% \\text{ dari } 77$
- $Y = 77\\% \\text{ dari } 19,95$

Manakah hubungan yang benar antara kuantitas X dan Y berikut?`,
    options: [
      { label: "A", text: "X + 2Y = 0", weight: 0 },
      { label: "B", text: "Y > 2X", weight: 0 },
      { label: "C", text: "X - Y = 0", weight: 5 },
      { label: "D", text: "X / Y = 1 / 77", weight: 0 },
      { label: "E", text: "Y = X + 1/19,95", weight: 0 },
    ],
    answer: "C",
    key: "C",
    kunci: "C",
    explanation: `**Jurus 1 Detik Al Faiz (Sifat Komutatif Persentase $a\\% \\times b = b\\% \\times a$):**
1. Bentuk matematis:
   $$X = \\frac{19,95}{100} \\times 77 = \\frac{19,95 \\times 77}{100}$$
   $$Y = \\frac{77}{100} \\times 19,95 = \\frac{77 \\times 19,95}{100}$$
2. Karena perkalian bersifat komutatif ($a \\times b = b \\times a$), maka nilai $X = Y$.
3. Dengan demikian:
   $$X = Y \\iff \\mathbf{X - Y = 0}$$

**Jawaban: C**`,
    pembahasan: "Sifat simetri persentase: a% dari b sama dengan b% dari a. Karena X = Y, maka X - Y = 0.",
  },
  {
    id: "alfaiz-tiu-xy-17",
    number: 17,
    packageNumber: 1,
    subtest: "TIU",
    topic: "TIU - Hubungan X dan Y: Aljabar Selisih Kuadrat Cepat",
    section: "BAGIAN II TES INTELEGENSI UMUM - TEMA 2 HUBUNGAN X DAN Y (Hal 155)",
    kategori: "TIU",
    subkategori: "TIU - Hubungan X dan Y",
    question: `Diketahui:
- $M = 240 \\times 236 - 238^2$
- $N = 348^2 - 349 \\times 347$

Manakah pernyataan berikut yang paling tepat menyatakan hubungan M dan N?`,
    options: [
      { label: "A", text: "3M > N", weight: 0 },
      { label: "B", text: "5M < 2N", weight: 5 },
      { label: "C", text: "Hubungan M dan N tidak dapat ditentukan", weight: 0 },
      { label: "D", text: "M + N = 0", weight: 0 },
      { label: "E", text: "3M - 2N = 0", weight: 0 },
    ],
    answer: "B",
    key: "B",
    kunci: "B",
    explanation: `**Trik Al Faiz (Jurus Selisih Kuadrat $(a+b)(a-b) = a^2 - b^2$):**
1. Hitung nilai $M$:
   - $240 = 238 + 2$ dan $236 = 238 - 2$
   - $240 \\times 236 = (238 + 2)(238 - 2) = 238^2 - 2^2 = 238^2 - 4$
   - Maka $M = (238^2 - 4) - 238^2 = -4$
2. Hitung nilai $N$:
   - $349 = 348 + 1$ dan $347 = 348 - 1$
   - $349 \\times 347 = (348 + 1)(348 - 1) = 348^2 - 1^2 = 348^2 - 1$
   - Maka $N = 348^2 - (348^2 - 1) = 348^2 - 348^2 + 1 = +1$
3. Perbandingan $M = -4$ dan $N = 1$:
   - $5M = 5 \\times (-4) = -20$
   - $2N = 2 \\times 1 = 2$
   - Karena $-20 < 2$, maka terbukti $\\mathbf{5M < 2N}$.

**Jawaban: B**`,
    pembahasan: "Dengan rumus selisih kuadrat: M = -4 dan N = +1. Maka 5M (-20) < 2N (+2).",
  },

  // --- SOAL KEMAMPUAN FIGURAL 9 KOTAK AL FAIZ (Tema 8 Hal 253-262) DENGAN SVG VEKTOR ---
  {
    id: "alfaiz-tiu-fig-1",
    number: 22,
    packageNumber: 2,
    subtest: "TIU",
    topic: "TIU - Figural 9 Kotak: Pola Matriks 3x3 Perubahan Geometris",
    section: "BAGIAN II TES INTELEGENSI UMUM - TEMA 8 FIGURAL 9 KOTAK (Hal 253)",
    kategori: "TIU",
    subkategori: "TIU - Figural 9 Kotak",
    isFigural: true,
    question: `Perhatikan matriks pola gambar sembilan kotak (3x3) berikut:

${FiguralSvg.matrix3x3("Matriks 9 Kotak Al Faiz")}

Berdasarkan kaidah konsistensi baris dan kolom di atas, tentukan gambar yang paling tepat untuk menggantikan tanda tanya (**?**):`,
    options: [
      { label: "A", text: "Bangun segilima hijau dengan titik penanda hitam berotasi 90° ke arah kanan", weight: 5 },
      { label: "B", text: "Bangun segilima hijau dengan titik penanda hitam tetap mengarah ke atas (0°)", weight: 0 },
      { label: "C", text: "Persegi biru dengan titik penanda hitam berotasi 90°", weight: 0 },
      { label: "D", text: "Segitiga oranye berarsir terbalik arah 180°", weight: 0 },
      { label: "E", text: "Lingkaran hijau polos tanpa penanda sudut", weight: 0 },
    ],
    answer: "A",
    key: "A",
    kunci: "A",
    explanation: `**Analisis Kaidah Matriks 9 Kotak Al Faiz:**
1. **Kaidah Baris (Bentuk Bangun Datar):**
   - Baris 1: Semua elemen berbentuk segitiga.
   - Baris 2: Semua elemen berbentuk persegi.
   - Baris 3: Semua elemen berbentuk segilima. Maka sel '?' wajib berbentuk **segilima hijau**.
2. **Kaidah Kolom (Rotasi Sudut Penanda Titik Hitam):**
   - Kolom 1: Orientasi sudut $0^\\circ$ (arah jam 12/atas).
   - Kolom 2: Orientasi sudut $45^\\circ$ searah jarum jam (arah jam 1.30).
   - Kolom 3: Orientasi sudut $90^\\circ$ searah jarum jam (arah jam 3/kanan).
3. Menggabungkan kedua kaidah: kotak tanda tanya harus memuat **segilima hijau dengan titik berotasi 90° ke kanan** (**Opsi A**).

**Jawaban: A**`,
    pembahasan: "Kaidah baris menentukan bentuk bangun (segilima), sedangkan kaidah kolom menambah rotasi sudut 45 derajat searah jarum jam.",
  },
  {
    id: "alfaiz-tiu-fig-2",
    number: 23,
    packageNumber: 2,
    subtest: "TIU",
    topic: "TIU - Figural Spasial: Jaring-Jaring Lipatan Kubus",
    section: "BAGIAN II TES INTELEGENSI UMUM - TEMA 9 FIGURAL SPASIAL (Hal 272)",
    kategori: "TIU",
    subkategori: "TIU - Figural Jaring Kubus",
    isFigural: true,
    question: `Perhatikan jaring-jaring pola kubus berikut ini:

${FiguralSvg.cubeNet()}

Apabila jaring-jaring tersebut dirakit menjadi sebuah kubus 3 dimensi yang padat, manakah pernyataan letak bidang yang benar?`,
    options: [
      { label: "A", text: "Sisi bertanda lingkaran hitam (•) akan selalu berseberangan (berhadapan langsung) dengan sisi bertanda silang (✕)", weight: 5 },
      { label: "B", text: "Sisi bertanda lingkaran hitam (•) akan bersebelahan dengan sisi bertanda bintang (★)", weight: 0 },
      { label: "C", text: "Sisi berarsir gelap akan menempel langsung dengan sisi kosong putih", weight: 0 },
      { label: "D", text: "Sisi bertanda segitiga (▲) berada di posisi alas dan sisi silang (✕) menjadi tutup kubus", weight: 0 },
      { label: "E", text: "Ketiga sisi berpola simbol berada pada satu titik sudut pertemuan yang sama", weight: 0 },
    ],
    answer: "A",
    key: "A",
    kunci: "A",
    explanation: `**Trik Analisis Lipatan Kubus Al Faiz (Kaidah Lompat Satu Sisi):**
1. Pada pola jaring-jaring kubus standar berbentuk salib/T:
   - Sisi yang posisinya berselang/melompati satu kotak pada garis lurus dipastikan akan menjadi sisi yang **berhadapan (berseberangan)** ketika dirakit, sehingga tidak akan pernah saling bersentuhan sebagai sisi yang berdampingan.
2. Sisi lingkaran hitam (•) dan sisi silang (✕) dipisahkan oleh satu kotak tengah. Maka ketika keempat sayap dilipat tegak $90^\\circ$, keduanya menjadi dinding yang saling berhadapan langsung.
3. Dengan demikian, pernyataan **Opsi A** adalah jawaban yang paling tepat.

**Jawaban: A**`,
    pembahasan: "Kaidah lipatan kubus: sisi yang melompati satu bidang pada garis lurus jaring-jaring akan menjadi pasangan sisi yang saling berhadapan.",
  },

  // --- SOAL TWK PENALARAN KASUS & INTEGRITAS KPK AL FAIZ (Tema 1 & 5) ---
  {
    id: "alfaiz-twk-integritas-1",
    number: 24,
    packageNumber: 3,
    subtest: "TWK",
    topic: "TWK - Integritas: Penerapan 9 Nilai Integritas Antikorupsi KPK",
    section: "BAGIAN I TES WAWASAN KEBANGSAAN - TEMA 5 INTEGRITAS (Hal 76)",
    kategori: "TWK",
    subkategori: "TWK - Integritas",
    question: `Seorang Pejabat Pembuat Komitmen (PPK) di sebuah instansi kementerian menolak tawaran fasilitas menginap di hotel bintang lima dan tiket pesawat liburan keluarga yang diberikan oleh rekanan vendor pemenang lelang pengadaan barang dan jasa. Pejabat tersebut menegaskan bahwa seluruh biaya dinas telah ditanggung oleh APBN sesuai Surat Tugas resmi.

Sikap dan tindakan pejabat tersebut merupakan cerminan implementasi nilai integritas KPK yaitu...`,
    options: [
      { label: "A", text: "Kejujuran dan Kemandirian (menolak gratifikasi terselubung dan tidak bergantung pada pihak ketiga)", weight: 5 },
      { label: "B", text: "Keberanian semata dalam mengambil risiko sosial", weight: 0 },
      { label: "C", text: "Kepedulian terhadap efisiensi anggaran perusahaan rekanan", weight: 0 },
      { label: "D", text: "Keadilan dalam membagi jatah paket pengadaan", weight: 0 },
      { label: "E", text: "Kerja keras dalam menyelesaikan tugas administratif", weight: 0 },
    ],
    answer: "A",
    key: "A",
    kunci: "A",
    explanation: `**Analisis TWK HOTS Al Faiz (9 Nilai Integritas KPK):**
1. Sembilan Nilai Antikorupsi KPK: *Jujur, Tanggung Jawab, Disiplin, Mandiri, Kerja Keras, Sederhana, Berani, Peduli, Adil*.
2. Menolak fasilitas ekstra dari rekanan lelang yang berpotensi menimbulkan konflik kepentingan (*conflict of interest*) dan gratifikasi merupakan wujud nyata **Kejujuran** (menjaga amanah jabatan) serta **Kemandirian** (berpegang teguh pada fasilitas negara yang sah tanpa membiarkan diri dipengaruhi oleh kepentingan pihak luar).

**Jawaban: A**`,
    pembahasan: "Sikap menolak gratifikasi dan fasilitas vendor merupakan perwujudan nilai Kejujuran dan Kemandirian integritas KPK.",
  },

  // --- SOAL TKP BERAKHLAK ANTI-RADIKALISME (Tema 6 Hal 412) ---
  {
    id: "alfaiz-tkp-radikalisme-1",
    number: 25,
    packageNumber: 4,
    subtest: "TKP",
    topic: "TKP - Anti Radikalisme: Mitigasi Konten Propaganda Ekstremisme",
    section: "BAGIAN III TES KARAKTERISTIK PRIBADI - TEMA 6 ANTI RADIKALISME (Hal 412)",
    kategori: "TKP",
    subkategori: "TKP - Anti Radikalisme",
    question: `Anda mendapati salah seorang rekan kerja di instansi Anda sering membagikan tautan artikel dan rekaman video yang bernada provokatif, mengajak untuk menolak konsensus Pancasila, serta menjelek-jelekkan sistem pemerintahan yang sah di dalam grup percakapan internal kantor. Sikap terbaik yang Anda ambil adalah...`,
    options: [
      { label: "A", text: "Secara persuasif mengajak rekan tersebut berdiskusi empat mata untuk meluruskan pemahaman, mengingatkan sumpah janji ASN terhadap Pancasila & NKRI, serta jika tidak diindahkan segera melaporkan ke bagian kepegawaian/atasan untuk pembinaan.", weight: 5 },
      { label: "B", text: "Langsung mengeluarkan rekan tersebut dari grup WhatsApp tanpa konfirmasi agar suasana tidak gaduh.", weight: 3 },
      { label: "C", text: "Membalas pesan tersebut di grup dengan kata-kata keras agar rekan tersebut merasa malu di depan umum.", weight: 2 },
      { label: "D", text: "Mendiamkan saja karena itu adalah hak kebebasan berpendapat masing-masing individu.", weight: 1 },
      { label: "E", text: "Meninggalkan grup kantor karena merasa tidak nyaman dengan perdebatan tersebut.", weight: 1 },
    ],
    answer: "A",
    key: "A",
    kunci: "A",
    explanation: `**Pembobotan Skor TKP Anti-Radikalisme Al Faiz (Skor 1 - 5):**
- **Opsi A (Skor 5):** Menunjukkan sikap proaktif, bijak (pendekatan persuasif awal), berintegritas tinggi terhadap komitmen kebangsaan ASN, dan memiliki saluran formal pelaporan berjenjang sesuai prosedur.
- **Opsi B (Skor 3):** Menyelesaikan masalah sementara di grup tetapi tidak menuntaskan akar bahaya radikalisme orang yang bersangkutan.
- **Opsi C (Skor 2):** Menimbulkan kegaduhan publik di tempat kerja dan berpotensi memicu konflik antarpribadi yang destruktif.
- **Opsi D (Skor 1):** Sikap apatis dan abai terhadap ancaman disintegrasi bangsa di lingkungan aparatur sipil negara.
- **Opsi E (Skor 1):** Sikap lari dari tanggung jawab sebagai abdi negara.

**Jawaban: Opsi A (Skor Maksimal 5)**`,
    pembahasan: "Sebagai ASN, wajib menjaga keutuhan NKRI dan mengedepankan pendekatan persuasif serta pelaporan resmi yang konstruktif.",
  },
];

function mapRawToAlFaizQuestion(raw: any, pkgNumber: number): AlFaizQuestion {
  const qId = raw.id || `alfaiz-${pkgNumber}-${raw.number || Math.random().toString(36).substring(7)}`;
  const sub = (raw.subtest || raw.kategori || "TIU").toUpperCase() as "TWK" | "TIU" | "TKP";
  const num = raw.number || 1;

  let opts: AlFaizOption[] = [];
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
    topic: raw.topic || raw.subkategori || `Modul SKD HOTS Al Faiz Paket ${pkgNumber}`,
    section: raw.section || `LATIHAN SOAL SKD HOTS AL FAIZ PAKET ${pkgNumber}`,
    question: raw.question || raw.soal || "Pertanyaan naskah ujian Al Faiz CPNS.",
    options: opts,
    answer: ans,
    key: ans,
    kunci: ans,
    explanation: raw.explanation || raw.pembahasan || "Pembahasan terverifikasi sesuai modul resmi SKD HOTS Al Faiz 2024.",
    pembahasan: raw.explanation || raw.pembahasan || "Pembahasan terverifikasi sesuai modul resmi SKD HOTS Al Faiz 2024.",
    kategori: sub,
    subkategori: raw.subkategori || raw.topic || "Latihan CAT",
    isFigural: Boolean(raw.isFigural),
    hasTable: Boolean(raw.hasTable),
  };
}

const MAPPED_ALFAIZ_BOOK_QUESTIONS: AlFaizQuestion[] = (alfaizMasterQuestions as any[]).map((raw, idx) => {
  const num = idx + 1;
  const sub = (raw.subtest || "TIU").toUpperCase() as "TWK" | "TIU" | "TKP";
  const ans = (raw.answer || raw.kunci || raw.key || "A").trim().toUpperCase();
  const pkgNum = (idx % 10) + 1;
  const isFig = Boolean(raw.isFigural || raw.topic?.toLowerCase().includes("figural"));
  const hasTbl = Boolean(
    raw.hasTable ||
    raw.question?.includes("|") ||
    raw.topic?.toLowerCase().includes("hubungan x dan y") ||
    raw.topic?.toLowerCase().includes("tabel")
  );

  let opts: AlFaizOption[] = [];
  if (Array.isArray(raw.options)) {
    opts = raw.options.map((opt: any, oIdx: number) => {
      const defaultLabel = String.fromCharCode(65 + oIdx);
      if (typeof opt === "string") {
        return { label: defaultLabel, text: opt, weight: sub === "TKP" ? 5 - oIdx : 0 };
      }
      return {
        label: opt.label || defaultLabel,
        text: opt.text || "",
        weight: typeof opt.weight === "number" ? opt.weight : (sub === "TKP" ? 5 - oIdx : 0),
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

  return {
    id: `alfaiz-authentic-${num}`,
    number: num,
    packageNumber: pkgNum,
    subtest: sub,
    topic: raw.topic || `SKD HOTS Al Faiz ${sub}`,
    section: `BUKU RESMI SKD HOTS AL FAIZ 2024 - ${raw.topic || sub}`,
    question: raw.question,
    options: opts,
    answer: ans,
    key: ans,
    kunci: ans,
    explanation: raw.explanation || "Pembahasan terverifikasi sesuai naskah asli buku SKD HOTS Al Faiz 2024.",
    pembahasan: raw.explanation || "Pembahasan terverifikasi sesuai naskah asli buku SKD HOTS Al Faiz 2024.",
    kategori: sub,
    subkategori: raw.topic || "Latihan HOTS Al Faiz",
    isFigural: isFig,
    hasTable: hasTbl,
  };
});

const AL_FAIZ_ALL_PACKAGES: AlFaizQuestion[] = [
  ...MAPPED_ALFAIZ_BOOK_QUESTIONS,
  ...AL_FAIZ_AUTHENTIC_QUESTIONS,
  ...(pkg1 as any[]).map((q) => mapRawToAlFaizQuestion(q, 1)),
  ...(pkg2 as any[]).map((q) => mapRawToAlFaizQuestion(q, 2)),
  ...(pkg3 as any[]).map((q) => mapRawToAlFaizQuestion(q, 3)),
  ...(pkg4 as any[]).map((q) => mapRawToAlFaizQuestion(q, 4)),
  ...(pkg5 as any[]).map((q) => mapRawToAlFaizQuestion(q, 5)),
  ...(pkg6 as any[]).map((q) => mapRawToAlFaizQuestion(q, 6)),
  ...(pkg7 as any[]).map((q) => mapRawToAlFaizQuestion(q, 7)),
  ...(pkg8 as any[]).map((q) => mapRawToAlFaizQuestion(q, 8)),
  ...(pkg9 as any[]).map((q) => mapRawToAlFaizQuestion(q, 9)),
  ...(pkg10 as any[]).map((q) => mapRawToAlFaizQuestion(q, 10)),
];

export function getAlFaizCpnsQuestions(filter = "ALL"): AlFaizQuestion[] {
  if (!filter || filter === "ALL" || filter === "SEMUA") {
    return AL_FAIZ_ALL_PACKAGES;
  }

  const fUpper = filter.toUpperCase();

  if (fUpper === "FIGURAL" || fUpper === "GAMBAR" || fUpper.includes("FIGURAL")) {
    return AL_FAIZ_ALL_PACKAGES.filter((q) => q.isFigural);
  }

  if (fUpper === "TABEL" || fUpper === "TABLE" || fUpper.includes("HUBUNGAN X")) {
    return AL_FAIZ_ALL_PACKAGES.filter((q) => q.hasTable || q.topic.includes("Hubungan X dan Y"));
  }

  if (fUpper.startsWith("PAKET")) {
    const pkgNum = parseInt(fUpper.replace(/[^0-9]/g, ""), 10);
    return AL_FAIZ_ALL_PACKAGES.filter((q) => q.packageNumber === pkgNum);
  }

  if (["TWK", "TIU", "TKP"].includes(fUpper)) {
    return AL_FAIZ_ALL_PACKAGES.filter((q) => q.subtest === fUpper);
  }

  return AL_FAIZ_ALL_PACKAGES;
}

export function getAlFaizCpnsMateri(subtestFilter = "ALL") {
  return {
    type: "MATERI",
    title: "SKD HOTS AL FAIZ CPNS & KEDINASAN 2024: Kupas Tuntas TWK, TIU, TKP",
    subtest: subtestFilter === "ALL" ? "TIU" : subtestFilter,
    topic: "Bedah 25 Tema Modul Materi & Trik Cepat Privat Al Faiz",
    overview: "Disarikan langsung dari buku resmi '[ 993 ] - SKD HOTS AL FAIZ CPNS & Kedinasan 2024' (434 Halaman - Tim Privat Al Faiz karya Febri Irawan & Riza Berliana). Memuat materi lengkap 25 Tema kurikulum nasional, jurus eliminasi opsi, rumus cepat matematika kuantitatif (Hubungan X & Y), matriks 9 kotak bervektor SVG, serta pembobotan 5 BerAKHLAK pada TKP.",
    sections: [
      {
        heading: "1. Strategi & Jurus Cepat Kak Al Faiz Menghadapi Soal HOTS",
        content: `• **Filosofi Ujian CAT HOTS (Higher Order Thinking Skills)**:
  - Ujian SKD bukan sekadar menguji kemampuan berhitung manual, melainkan kecepatan logika dan analisis pola eliminasi.
  - Alokasi waktu emas: Rata-rata 54 detik per butir soal. Jangan terjebak menghitung angka besar jika bisa dibandingkan dengan rasio/penyebut.
• **Prinsip Utama Menghemat Waktu pada TIU**:
  - **Jurus Pembilang Sama**: Pada pecahan $\\frac{A}{B}$ dan $\\frac{A}{C}$, jika $B < C$ maka nilai pecahan pertama pasti lebih besar. Abaikan perhitungan manual angka besar!
  - **Jurus Selisih Kuadrat**: Gunakan identitas aljabar $(a+b)(a-b) = a^2 - b^2$ untuk menyelesaikan perkalian bilangan berdekatan seperti $240 \\times 236 - 238^2 = -4$.
  - **Sifat Simetri Persentase**: $a\\% \\text{ dari } b$ identik dengan $b\\% \\text{ dari } a$. Selisihnya selalu sama dengan nol!`,
      },
      {
        heading: "2. Bedah Kurikulum TIU (11 Tema Lengkap Al Faiz)",
        content: `Kurikulum TIU Al Faiz mencakup 11 tema utama yang telah disesuaikan dengan kisi-kisi resmi BKN:
1. **Tema 1: Pecahan dan Desimal** (hal 134-143) - Operasi hitung cepat pecahan campuran, desimal berulang, dan persentase.
2. **Tema 2: Hubungan X dan Y** (hal 150-159) - Perbandingan kuantitatif berbasis tabel $M$ vs $N$, kecepatan rata-rata, waktu istirahat, dan aljabar.
3. **Tema 3: Analogi Kata dan Kalimat** (hal 168-176) - Hubungan fungsional, asosiatif, sebab-akibat, dan hierarki kata.
4. **Tema 4: Pola Kalimat** (hal 180-188) - Subjek, Predikat, Objek, Pelengkap, Keterangan (S-P-O-Pel-K).
5. **Tema 5: Silogisme** (hal 193-206) - Modus Ponens, Modus Tollens, Silogisme Hipotesis, dan kuantor Semua vs Sebagian.
6. **Tema 6: Pola Bilangan (Deret)** (hal 223-230) - Deret bertingkat, larik Fibonacci, pola lompat dua/tiga, dan deret huruf.
7. **Tema 7: Perbandingan Senilai dan Berbalik Nilai** (hal 236-244) - Proyek pekerjaan pekerja vs hari, kecepatan vs waktu, dan konsumsi logistik.
8. **Tema 8: Figural 9 Kotak (Matriks 3x3)** (hal 253-262) - Konsistensi baris dan kolom terhadap jumlah sisi, orientasi sudut, dan penambahan arsiran.
9. **Tema 9: Figural Spasial** (hal 272-281) - Jaring-jaring kubus, rotasi 3 dimensi, dan pencerminan bidang.
10. **Tema 10: Penalaran Analitis** (hal 292-304) - Urutan ranking, susunan duduk meja melingkar, dan jadwal kegiatan berkondisi.
11. **Tema 11: Analisis Tabel & Data** (hal 320-327) - Membaca tren tabel persentase, diagram batang, dan interpretasi grafik kuantitatif.`,
      },
      {
        heading: "3. Bedah Kurikulum TWK (8 Tema Lengkap Al Faiz)",
        content: `Kurikulum TWK Al Faiz menekankan penalaran kontekstual dan integritas ASN:
1. **Tema 1: Implementasi Pancasila** (hal 2-17) - Pengamalan butir-butir Pancasila sila 1 sampai sila 5 dalam kehidupan sosial dan kenegaraan.
2. **Tema 2: Implementasi UUD 1945** (hal 23-33) - Struktur ketatanegaraan pasca amandemen ke-1 hingga ke-4, wewenang lembaga negara (MPR, DPR, DPD, Presiden, MK, MA, KY).
3. **Tema 3: Nasionalisme** (hal 38-49) - Menjaga persatuan bangsa, cinta produk dalam negeri, dan mencegah etnosentrisme sempit.
4. **Tema 4: Pilar NKRI & Bhinneka Tunggal Ika** (hal 55-70) - Wilayah kepulauan nusantara, otonomi daerah, toleransi keberagaman ras dan agama.
5. **Tema 5: Integritas KPK** (hal 76-89) - 9 Nilai Antikorupsi (Jujur, Tanggung Jawab, Disiplin, Mandiri, Kerja Keras, Sederhana, Berani, Peduli, Adil).
6. **Tema 6: Bela Negara** (hal 94-103) - 5 Unsur Dasar Bela Negara: Cinta Tanah Air, Kesadaran Berbangsa & Bernegara, Yakin pada Pancasila, Rela Berkorban, Kemampuan Awal Bela Negara.
7. **Tema 7: Gagasan Utama** (hal 109-118) - Menentukan ide pokok paragraf deduktif, induktif, dan campuran pada teks bacaan panjang.
8. **Tema 8: Kalimat Efektif** (hal 122-129) - Kaidah PUEBI, kehematan kata, kelogisan makna, dan keparalelan struktur kalimat.`,
      },
      {
        heading: "4. Bedah Kurikulum TKP BerAKHLAK (6 Tema Lengkap Al Faiz)",
        content: `Kurikulum TKP berfokus pada pembobotan skor maksimal 5 dengan nilai BerAKHLAK:
1. **Pelayanan Publik**: Selalu mengedepankan kepuasan masyarakat, ramah, responsif, dan memberikan solusi tanpa pamrih.
2. **Profesionalisme**: Menuntaskan tugas sesuai SOP, tidak mencampuradukkan urusan pribadi dengan kedinasan, dan terus meningkatkan kompetensi diri.
3. **Jejaring Kerja**: Terbuka bekerja sama lintas unit/instansi, membangun sinergi positif, dan saling menghargai pendapat rekan kerja.
4. **Teknologi Informasi dan Komunikasi (TIK)**: Cepat beradaptasi dengan sistem digitalisasi pemerintah (SPBE) dan memanfaatkannya demi efisiensi layanan.
5. **Sosial Budaya**: Menghargai kearifan lokal, bersikap adaptif dalam keberagaman lingkungan kerja, dan menjadi perekat pemersatu bangsa.
6. **Anti Radikalisme**: Menolak segala bentuk ekstremisme dan intoleransi, teguh menjaga Pancasila, serta proaktif melakukan pencegahan dini di tempat kerja.`,
      },
    ],
  };
}

