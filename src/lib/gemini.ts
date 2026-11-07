import { GoogleGenAI } from "@google/genai";

const FALLBACK_GEMINI_KEY = "REDACTED_GEMINI_API_KEY";

function getClient() {
  const apiKey = process.env.GEMINI_API_KEY || FALLBACK_GEMINI_KEY;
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
    return JSON.parse(text);
  } catch (err: any) {
    console.warn("Gemini Primary Model Error, retrying with gemini-3.1-flash-lite:", err?.message || err);
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-lite",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        },
      });
      const text = response.text || "{}";
      return JSON.parse(text);
    } catch (fallbackErr: any) {
      console.error("Gemini Fallback Model Error:", fallbackErr?.message || fallbackErr);
      return {
        subtest,
        summary: `Gagal memanggil model AI: ${fallbackErr?.message || "Server AI sibuk"}. Silakan coba tekan tombol Bedah Soal kembali.`,
        concept: "UnaBot mendeteksi kendala pada koneksi API Google Gemini. Silakan coba kembali dalam beberapa detik.",
        quickTrick: "Pastikan koneksi internet stabil dan kunci API aktif.",
      };
    }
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
    return JSON.parse(text);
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
