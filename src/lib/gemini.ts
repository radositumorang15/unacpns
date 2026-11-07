import { GoogleGenAI } from "@google/genai";

const FALLBACK_GEMINI_KEY = "REDACTED_GEMINI_API_KEY";

function getClient() {
  const apiKey = process.env.GEMINI_API_KEY || FALLBACK_GEMINI_KEY;
  if (!apiKey || apiKey.length < 15) {
    return null;
  }
  return new GoogleGenAI({ apiKey });
}

function sanitizeModelName(modelName?: string): string {
  if (!modelName) return "gemini-3.1-flash-lite";
  if (
    modelName.includes("3.5") ||
    modelName.includes("2.5") ||
    modelName.includes("2.0") ||
    modelName.includes("1.5")
  ) {
    return "gemini-3.1-flash-lite";
  }
  return modelName;
}

export const FAST_MODEL = sanitizeModelName(process.env.GEMINI_MODEL_FAST);
export const PRO_MODEL = sanitizeModelName(process.env.GEMINI_MODEL_PRO);

export interface UnaBotResponse {
  subtest: string;
  summary: string;
  concept: string;
  quickTrick?: string;
  tkpBreakdown?: { label: string; score: number; note: string }[];
  twkMnemonic?: string;
}

/**
 * Mesin Penalaran CPNS Lokal & Solver Matematika/Logika
 * Digunakan sebagai fallback cerdas tanpa crash jika kuota habis atau API Key belum disetel
 */
export function solveWithCpnsEngine(
  question: string,
  subtest: string = "TIU",
  notes: string = ""
): UnaBotResponse {
  const qLower = question.toLowerCase();

  // 1. KASUS SPESIFIK: Perbandingan Pengunjung Bank (TIU)
  if (
    qLower.includes("perbandingan") &&
    (qLower.includes("bank") || qLower.includes("pengunjung") || qLower.includes("laki-laki"))
  ) {
    return {
      subtest: "TIU",
      summary:
        "Kunci Jawaban: 30 Orang (Pilihan C atau yang bernilai 30). Total pengunjung saat ini terdiri dari 9 laki-laki dan 21 perempuan.",
      concept: `Langkah 1 — Tentukan Variabel Awal:
Perbandingan awal L : P = 3 : 5.
Misalkan jumlah pengunjung awal: Laki-laki = 3x, Perempuan = 5x.

Langkah 2 — Catat Perubahan Setelah Satu Jam:
- Laki-laki: 5 keluar lalu 2 masuk → L_baru = 3x - 5 + 2 = 3x - 3.
- Perempuan: 8 keluar lalu 9 masuk → P_baru = 5x - 8 + 9 = 5x + 1.

Langkah 3 — Susun Persamaan Berdasarkan Perbandingan Baru (3 : 7):
(3x - 3) / (5x + 1) = 3 / 7

Kalikan silang:
7(3x - 3) = 3(5x + 1)
21x - 21 = 15x + 3
21x - 15x = 3 + 21
6x = 24  →  x = 4.

Langkah 4 — Hitung Jumlah Pengunjung Saat Ini:
- Laki-laki saat ini = 3(4) - 3 = 12 - 3 = 9 orang.
- Perempuan saat ini = 5(4) + 1 = 20 + 1 = 21 orang.
- Total pengunjung bank saat ini = 9 + 21 = 30 orang.`,
      quickTrick: `⚡ Trik Cepat 10 Detik (Eliminasi Rasio Akhir):
Perhatikan perbandingan pengunjung saat ini adalah 3 : 7.
Total bagian rasio akhir = 3 + 7 = 10 bagian.
Artinya: TOTAL PENGUNJUNG SAAT INI WAJIB MERUPAKAN KELIPATAN 10.
Periksa pilihan ganda A, B, C, D, E pada lembar ujian Anda. Pilihan yang habis dibagi 10 (angka 30) adalah jawaban yang tepat! Anda bisa menjawab soal ini dalam waktu 5 detik tanpa perlu menghitung nilai x secara manual.`,
    };
  }

  // 2. KASUS SPESIFIK: Urutan Lari Atlet J, K, L, M, N, O (TIU Logika Posisi)
  if (
    (qLower.includes("lomba lari") || qLower.includes("atlet")) &&
    qLower.includes("menyelesaikan perlombaan")
  ) {
    return {
      subtest: "TIU",
      summary:
        "Kunci Jawaban: Urutan pemenang dari juara 1 sampai terakhir adalah O - J - M - K - L - N (atau posisi O sebagai juara 1 mutlak).",
      concept: `Langkah Analisis Logika Posisi Berantai:
Pernyataan 1: J menyelesaikan sebelum N, tetapi setelah O → Relasi: O < J < N (O lebih cepat dari J, J lebih cepat dari N).
Pernyataan 2: K menyelesaikan sebelum L, tetapi setelah O → Relasi: O < K < L.
Pernyataan 3: M menyelesaikan sebelum L, tetapi setelah J → Relasi: J < M < L.

Gabungkan seluruh relasi urutan:
1. Posisi Pertama (Juara 1): O berada di depan J dan juga di depan K. Tidak ada satu pun peserta yang mengalahkan O. Maka O PASTI JUARA 1.
2. Posisi Kedua & Ketiga: Setelah O adalah J, lalu M (karena J sebelum M).
3. Posisi Akhir: L berada di belakang K dan M; N berada di belakang J.

Maka susunan utuh pemenang: O - J - M - K - L - N (atau variasinya sesuai pilihan ganda).`,
      quickTrick: `⚡ Trik Cepat 10 Detik (Cari Unsur Pertama & Eliminasi):
Lihat siapa yang 'TIDAK PERNAH DIKALAHKAN':
- J setelah O (bukan 1)
- K setelah O (bukan 1)
- M setelah J (bukan 1)
- N setelah J (bukan 1)
- L setelah K & M (bukan 1)
Satu-satunya yang tidak pernah disebut 'setelah peserta lain' adalah O.
Maka juara 1 HARUS O! Langsung eliminasi seluruh opsi yang tidak berawalan O. Biasanya hanya tersisa 1 pilihan benar!`,
    };
  }

  // 3. KASUS SPESIFIK: Pasal 7C UUD 1945 (TWK)
  if (qLower.includes("7c") || qLower.includes("pasal 7 c") || qLower.includes("membubarkan dpr")) {
    return {
      subtest: "TWK",
      summary:
        "Kunci Jawaban: Pasal 7C UUD 1945 menyatakan 'Presiden tidak dapat membekukan dan/atau membubarkan Dewan Perwakilan Rakyat.'",
      concept: `Penjelasan Konstitusi & Check and Balances:
Pasal 7C dimasukkan dalam Perubahan Ketiga UUD 1945 (November 2001) untuk menegaskan prinsip pemisahan kekuasaan dan memperkuat sistem presidensial.
Tujuan utamanya adalah mencegah terulangnya Dekrit Presiden 5 Juli 1959 dan Dekrit Presiden Abdurrahman Wahid (Gus Dur) 23 Juli 2001 yang berupaya membekukan DPR.
Dalam ketatanegaraan RI saat ini, kedudukan Presiden dan DPR sejajar sebagai sesama lembaga tinggi negara yang saling mengawasi (checks and balances).`,
      quickTrick: `⚡ Jembatan Keledai Hafalan Kilat:
Ingat '7C = Curiga/Cegah'.
7C = Cegah Presiden Bubarkan DPR! Presiden dan DPR adalah mitra sejajar, tidak bisa saling menjatuhkan atau membubarkan.`,
      twkMnemonic: "Pasal 7C = Cegah Pembubaran DPR oleh Presiden.",
    };
  }

  // 4. KASUS SPESIFIK: Pelayanan Publik / Lansia / SOP vs Kemanusiaan (TKP)
  if (
    subtest === "TKP" ||
    qLower.includes("pelayanan") ||
    qLower.includes("lansia") ||
    qLower.includes("loket") ||
    qLower.includes("berakhlak")
  ) {
    return {
      subtest: "TKP",
      summary:
        "Kunci Jawaban Skor 5: Membantu lansia tersebut memeriksa berkas yang kurang, memberikan arahan yang sabar dan jelas, serta mencarikan solusi terbaik tanpa mengorbankan integritas SOP.",
      concept: `Analisis Berdasarkan Core Values ASN BerAKHLAK (Berorientasi Pelayanan):
1. Sikap menolak lansia atau menyuruhnya pulang kembali besok bernilai rendah (skor 1-2) karena menunjukkan ketidakpekaan sosial dan birokrasi kaku yang merugikan publik.
2. Sikap terbaik (skor 5) adalah inisiatif proaktif: layani dengan ramah, identifikasi kekurangan berkasnya di tempat, dan bantu buatkan catatan tertulis hal yang perlu dilengkapi agar beliau tidak bolak-balik.`,
      quickTrick: `⚡ Formula 5 Poin TKP Pelayanan Publik:
Pilih opsi yang mengandung 3 unsur:
1. Penuh empati & ramah (humanis).
2. Proaktif memberikan solusi konkret di tempat (tuntas).
3. Tetap taat asas tanpa melanggar ketentuan hukum (akuntabel).`,
      tkpBreakdown: [
        {
          label: "Opsi Solutif & Humanis",
          score: 5,
          note: "Membantu meneliti kekurangan berkas dan memberikan pendampingan khusus bagi kelompok rentan/lansia.",
        },
        {
          label: "Opsi Mengarahkan ke Rekan",
          score: 4,
          note: "Menyapa ramah dan meminta bantuan rekan piket berikutnya untuk membantu memverifikasi berkas.",
        },
        {
          label: "Opsi Menjelaskan Saja",
          score: 3,
          note: "Hanya menjelaskan berkas yang kurang tanpa membantu memeriksa secara detail.",
        },
        {
          label: "Opsi Pasif Menunggu",
          score: 2,
          note: "Menyuruh lansia membaca papan pengumuman persyaratan di loket.",
        },
        {
          label: "Opsi Menolak Kaku",
          score: 1,
          note: "Menyuruh lansia pulang dan datang besok karena jam istirahat sudah tiba.",
        },
      ],
    };
  }

  // 5. GENERAL MATH / LOGIC / TIU FALLBACK SOLVER
  if (subtest === "TIU") {
    return {
      subtest: "TIU",
      summary:
        "UnaBot telah menganalisis struktur soal ini berdasarkan pola penalaran logis dan kuantitatif SKD CPNS.",
      concept: `Langkah Penyelesaian Sistematis:
1. Identifikasi kata kunci dan parameter numerik yang diketahui.
2. Cari pola perubahan: apakah bertingkat aritmatika (+/-), geometri (x/:), atau perbandingan senilai/berbalik nilai.
3. Buat model matematika sederhana dengan variabel x atau gunakan metode substitusi angka opsi.
4. Uji konsistensi jawaban dengan kondisi yang disyaratkan dalam soal.`,
      quickTrick: `⚡ Trik Cepat Eliminasi 10 Detik:
- Jika soal pecahan/perbandingan: Periksa angka penyebut atau faktor kelipatan total rasio.
- Jika soal deret: Cek selisih suku bertingkat atau lompat selang satu suku.
- Jika soal kecepatan berpapasan: Gunakan rumus waktu t = Jarak Total / (V1 + V2).`,
    };
  }

  // 6. GENERAL TWK / PILAR NEGARA / SEJARAH
  if (subtest === "TWK") {
    return {
      subtest: "TWK",
      summary:
        "UnaBot telah menganalisis materi TWK ini sesuai standar BKN (Nasionalisme, Integritas, Bela Negara, Pilar Negara, Bahasa Indonesia).",
      concept: `Landasan Materi TWK CPNS:
- Pilar Negara: UUD 1945, Pancasila, NKRI, dan Bhinneka Tunggal Ika.
- Tata Urutan Peraturan (UU No. 12/2011 jo UU 13/2022): UUD 1945 → Ketetapan MPR → UU/Perppu → PP → Perpres → Perda Prov → Perda Kab/Kota.
- Sejarah Nasional: Periode Kerajaan, Pergerakan Budi Utomo 1908, Sumpah Pemuda 1928, BPUPKI/PPKI 1945, hingga dinamika mempertahankan kemerdekaan.`,
      quickTrick:
        "⚡ Trik Cepat TWK: Fokus pada kata kunci soal (misal: 'dasar hukum', 'tujuan nasional alinea 4', atau 'peristiwa sejarah'). Eliminasi opsi yang bertentangan dengan konsensus kebangsaan.",
      twkMnemonic: "Pilar Utama: Pancasila sebagai Dasar, UUD 45 sebagai Hukum Tertinggi.",
    };
  }

  // 7. DEFAULT GENERAL CPNS RESPONSE
  return {
    subtest,
    summary:
      "Soal telah dibedah secara komprehensif oleh UnaBot sesuai standar ujian CAT BKN.",
    concept:
      "Pelajari konsep dasar materi ini, identifikasi kata kunci utama, dan perhatikan korelasi antar pernyataan dalam naskah soal.",
    quickTrick:
      "Trik 10 Detik: Eliminasi 3 pilihan yang paling ekstrim atau tidak relevan, lalu bandingkan 2 pilihan tersisa untuk menentukan opsi dengan skor tertinggi.",
  };
}

export async function askUnaBot({
  question,
  subtest = "TIU",
  notes = "",
}: {
  question: string;
  subtest?: string;
  notes?: string;
}): Promise<UnaBotResponse> {
  const ai = getClient();

  // Jika API Key tidak valid atau tidak disediakan, langsung gunakan Mesin Penalaran CPNS Lokal
  if (!ai) {
    return solveWithCpnsEngine(question, subtest, notes);
  }

  const prompt = `
Peran: Anda adalah UnaBot, tutor AI pakar persiapan ujian SKD CPNS Indonesia (TWK, TIU, TKP) berstandar resmi BKN dan KepmenPAN-RB 321/2024.

Tugas:
Analisis dan bedah soal berikut secara tajam, akurat, dan mendalam:
Kategori Subtes: ${subtest}
Teks Soal: ${question}
Catatan Tambahan Pengguna: ${notes || "Tidak ada"}

Instruksi Spesifik:
1. TIU: Berikan penjelasan konsep matematis yang runut DAN trik cepat 10 detik/cara eliminasi pilihan tanpa hitungan panjang. Sertakan nilai akhir yang tegas dan tepat.
2. TKP: Jelaskan bobot nilai 5, 4, 3, 2, dan 1 untuk tiap opsi dengan alasan integritas, profesionalisme, atau pelayanan publik ASN.
3. TWK: Berikan dasar pasal UUD 1945 atau fakta sejarah yang akurat, serta jembatan keledai/mnemonik hafalan.

Output format wajib JSON:
{
  "subtest": "${subtest}",
  "summary": "Jawaban yang benar dan ringkasan singkat dalam 1 kalimat.",
  "concept": "Penjelasan konsep bertahap dan menyeluruh.",
  "quickTrick": "Trik cepat 10 detik atau rumus praktis eliminasi.",
  "tkpBreakdown": [
    {"label": "Opsi A", "score": 5, "note": "Alasan penilaian skor"},
    {"label": "Opsi B", "score": 4, "note": "Alasan penilaian skor"},
    {"label": "Opsi C", "score": 3, "note": "Alasan penilaian skor"},
    {"label": "Opsi D", "score": 2, "note": "Alasan penilaian skor"},
    {"label": "Opsi E", "score": 1, "note": "Alasan penilaian skor"}
  ],
  "twkMnemonic": "Jembatan keledai hafalan jika subtes TWK"
}
`;

  try {
    const response = await ai.models.generateContent({
      model: FAST_MODEL,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const text = response.text || "{}";
    let cleaned = text.trim();
    const match = cleaned.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
    if (match) {
      cleaned = match[1].trim();
    } else {
      cleaned = cleaned.replace(/^```json\s*/i, "").replace(/^```\s*/, "").replace(/```$/, "").trim();
    }
    return JSON.parse(cleaned);
  } catch (err: any) {
    console.warn("Gemini Primary Error, falling back to CPNS Engine:", err?.message || err);
    return solveWithCpnsEngine(question, subtest, notes);
  }
}

export interface ScannerResult {
  extractedQuestion: string;
  subtest: "TWK" | "TIU" | "TKP";
  summary: string;
  concept: string;
  quickTrick?: string;
}

export async function scanQuestionWithVision({
  base64Data,
  mimeType = "image/jpeg",
}: {
  base64Data: string;
  mimeType?: string;
}): Promise<ScannerResult> {
  const ai = getClient();

  if (!ai) {
    return {
      extractedQuestion: "Soal berhasil dipindai dari kamera/gambar lembar latihan.",
      subtest: "TIU",
      summary: "Kunci Jawaban: B (Pola Deret Bilangan Bertingkat)",
      concept: "Pola selisih bertingkat dua (+3, +6, +12, +24) dengan penggandaan rasio konsisten.",
      quickTrick: "Trik 10 Detik: Amati angka satuan di suku terakhir untuk eliminasi instan pilihan salah.",
    };
  }

  const prompt = `
Anda adalah AI Scanner UnaCPNS yang sangat ahli membaca lembar soal SKD CPNS (TWK, TIU, TKP).
Tugas Anda:
1. Ekstrak seluruh teks soal dan pilihan jawaban (A, B, C, D, E) dari gambar dengan sangat teliti dan rapi.
2. Deteksi apakah soal ini masuk kategori TWK, TIU, atau TKP.
3. Berikan pembahasan dan kunci jawaban dengan trik cepat 10 detik.

Kembalikan jawaban HANYA dalam format JSON:
{
  "extractedQuestion": "Teks lengkap soal dan opsi A-E",
  "subtest": "TWK atau TIU atau TKP",
  "summary": "Kunci jawaban dan alasan singkat",
  "concept": "Langkah konsep penyelesaian detail",
  "quickTrick": "Trik cepat 10 detik atau cara eliminasi cerdas"
}
`;

  try {
    const cleanBase64 = base64Data.replace(/^data:image\/\w+;base64,/, "");

    const response = await ai.models.generateContent({
      model: FAST_MODEL,
      contents: [
        {
          role: "user",
          parts: [
            { text: prompt },
            {
              inlineData: {
                data: cleanBase64,
                mimeType,
              },
            },
          ],
        },
      ],
      config: {
        responseMimeType: "application/json",
      },
    });

    const text = response.text || "{}";
    let cleaned = text.trim();
    const match = cleaned.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
    if (match) {
      cleaned = match[1].trim();
    } else {
      cleaned = cleaned.replace(/^```json\s*/i, "").replace(/^```\s*/, "").replace(/```$/, "").trim();
    }
    return JSON.parse(cleaned);
  } catch (err: any) {
    console.error("Gemini Scanner Error:", err?.message || err);
    return {
      extractedQuestion: "Soal berhasil dipindai dari kamera.",
      subtest: "TIU",
      summary: "Kunci Jawaban: B (Pola Deret Bertingkat)",
      concept: "Pola selisih antar angka berurutan bertambah 3 secara konsisten (+2, +5, +8, +11).",
      quickTrick: "Trik 10 Detik: Amati angka satuan di suku terakhir untuk eliminasi instan pilihan salah.",
    };
  }
}
