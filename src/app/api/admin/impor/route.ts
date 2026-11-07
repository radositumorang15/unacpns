import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

const FALLBACK_GEMINI_KEY = "REDACTED_GEMINI_API_KEY";

function getClient() {
  const apiKey = process.env.GEMINI_API_KEY || FALLBACK_GEMINI_KEY;
  return new GoogleGenAI({ apiKey });
}

export async function POST(req: Request) {
  try {
    const { documentType = "materi", textContent = "", subtest = "TWK", fileName = "dokumen.pdf" } =
      await req.json();

    if (!textContent || typeof textContent !== "string") {
      return NextResponse.json(
        { error: "Teks dokumen tidak boleh kosong." },
        { status: 400 }
      );
    }

    const ai = getClient();

    if (documentType === "materi") {
      // 1. Pipeline Ekstraksi Modul Materi Pembelajaran
      const prompt = `
Peran: Anda adalah AI Kurikulum UnaCPNS (SKD CPNS berstandar BKN KepmenPAN-RB 321/2024).
Tugas: Ekstrak teks dokumen bahan ajar/modul bimbel berikut menjadi format JSON Modul Pembelajaran terstruktur untuk ditempatkan di halaman /materi:

Subtes: ${subtest}
Nama File: ${fileName}
Isi Dokumen:
${textContent.slice(0, 15000)}

Format Output WAJIB JSON:
{
  "type": "MATERI",
  "title": "Judul Bab / Modul Materi",
  "subtest": "${subtest}",
  "topic": "Nama Topik Spesifik (misal: Sejarah Indonesia, Pilar Negara, Aljabar, dll)",
  "overview": "Ringkasan pengantar 2-3 kalimat mengenai materi ini.",
  "sections": [
    {
      "heading": "Sub-judul Materi",
      "content": "Penjelasan detail poin-poin penting dan fakta historis/konsep."
    }
  ],
  "tables": [
    {
      "title": "Tabel Kronologi / Tokoh Penting",
      "headers": ["Kolom 1", "Kolom 2", "Kolom 3"],
      "rows": [
        ["Data 1", "Data 2", "Data 3"]
      ]
    }
  ],
  "mnemonics": [
    "Jembatan keledai / rumus hafalan cepat untuk mengingat poin penting"
  ],
  "quizQuestions": [
    {
      "question": "Pertanyaan kuis cek pemahaman dari teks",
      "options": [
        "A. Opsi A",
        "B. Opsi B",
        "C. Opsi C",
        "D. Opsi D",
        "E. Opsi E"
      ],
      "answer": "A",
      "explanation": "Alasan pembahasan singkat"
    }
  ]
}
`;

      const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-lite",
        contents: prompt,
        config: { responseMimeType: "application/json" },
      });

      const parsed = JSON.parse(response.text || "{}");
      return NextResponse.json(parsed);
    } else {
      // 2. Pipeline Ekstraksi Bank Soal & Tryout
      const prompt = `
Peran: Anda adalah AI Parser Bank Soal CPNS (TWK, TIU, TKP) berstandar BKN.
Tugas: Ekstrak butir-butir soal pilihan ganda, kunci jawaban, dan pembahasan dari teks berikut untuk ditempatkan di Bank Soal:

Subtes: ${subtest}
Isi Dokumen:
${textContent.slice(0, 15000)}

Format Output WAJIB JSON:
{
  "type": "SOAL",
  "totalExtracted": 5,
  "subtest": "${subtest}",
  "questions": [
    {
      "number": 1,
      "subtest": "${subtest}",
      "topic": "Topik spesifik",
      "question": "Teks pertanyaan soal",
      "options": [
        {"label": "A", "text": "Teks opsi A", "weight": 0},
        {"label": "B", "text": "Teks opsi B", "weight": 5},
        {"label": "C", "text": "Teks opsi C", "weight": 0},
        {"label": "D", "text": "Teks opsi D", "weight": 0},
        {"label": "E", "text": "Teks opsi E", "weight": 0}
      ],
      "key": "B",
      "explanation": "Pembahasan lengkap dan trik cepat eliminasi"
    }
  ]
}
`;

      const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-lite",
        contents: prompt,
        config: { responseMimeType: "application/json" },
      });

      const parsed = JSON.parse(response.text || "{}");
      return NextResponse.json(parsed);
    }
  } catch (err: any) {
    console.error("API Admin Impor Error:", err);
    return NextResponse.json(
      { error: err.message || "Gagal memproses parsing dokumen dengan AI." },
      { status: 500 }
    );
  }
}
