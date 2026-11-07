import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

const FALLBACK_GEMINI_KEY = "REDACTED_GEMINI_API_KEY";

function getClient() {
  const apiKey = process.env.GEMINI_API_KEY || FALLBACK_GEMINI_KEY;
  return new GoogleGenAI({ apiKey });
}

export async function POST(req: Request) {
  try {
    const {
      documentType = "soal",
      fileBase64 = "",
      mimeType = "application/pdf",
      textContent = "",
      subtest = "TWK",
      fileName = "dokumen.pdf",
    } = await req.json();

    if (!fileBase64 && !textContent) {
      return NextResponse.json(
        { error: "Mohon sertakan berkas PDF atau teks dokumen untuk diimpor." },
        { status: 400 }
      );
    }

    const ai = getClient();

    // Persiapkan parts untuk Gemini Multimodal (bisa membaca PDF secara langsung)
    const parts: any[] = [];

    // Jika ada berkas PDF / gambar dalam format base64
    if (fileBase64) {
      const cleanBase64 = fileBase64
        .replace(/^data:application\/pdf;base64,/, "")
        .replace(/^data:image\/\w+;base64,/, "");

      parts.push({
        inlineData: {
          data: cleanBase64,
          mimeType: mimeType || "application/pdf",
        },
      });
    }

    if (documentType === "soal") {
      // 1. Pipeline Ekstraksi Bank Soal & Paket Tryout (110 Soal CAT BKN)
      const prompt = `
Peran: Anda adalah AI Parser Bank Soal SKD CPNS berstandar BKN dan KepmenPAN-RB 321/2024.
Tugas: Pindai dan ekstrak seluruh butir soal pilihan ganda, pilihan jawaban A-E, kunci jawaban, dan pembahasan dari dokumen berikut:

Subtes Target: ${subtest}
Nama File: ${fileName}
${textContent ? `Teks Tambahan:\n${textContent.slice(0, 15000)}` : ""}

Instruksi Spesifik:
1. Ekstrak setiap nomor soal dengan teliti.
2. Setiap soal wajib memiliki 5 opsi pilihan (A, B, C, D, E).
3. Untuk subtes TKP: tentukan bobot nilai (1, 2, 3, 4, 5) untuk masing-masing opsi dengan 5 untuk tindakan berintegritas tertinggi.
4. Untuk subtes TWK dan TIU: tentukan kunci jawaban yang benar (skor 5 untuk kunci, 0 untuk opsi salah).
5. Berikan pembahasan ringkas dan trik cepat eliminasi 10 detik.

Format Output WAJIB JSON:
{
  "type": "SOAL",
  "documentTitle": "${fileName}",
  "subtest": "${subtest}",
  "totalExtracted": 5,
  "questions": [
    {
      "number": 1,
      "subtest": "${subtest}",
      "topic": "Topik spesifik soal",
      "question": "Teks lengkap pertanyaan soal...",
      "options": [
        {"label": "A", "text": "Teks opsi A", "weight": 0},
        {"label": "B", "text": "Teks opsi B", "weight": 5},
        {"label": "C", "text": "Teks opsi C", "weight": 0},
        {"label": "D", "text": "Teks opsi D", "weight": 0},
        {"label": "E", "text": "Teks opsi E", "weight": 0}
      ],
      "key": "B",
      "explanation": "Pembahasan lengkap dan trik cepat eliminasi 10 detik"
    }
  ]
}
`;

      parts.unshift({ text: prompt });

      const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-lite",
        contents: parts,
        config: { responseMimeType: "application/json" },
      });

      const parsed = JSON.parse(response.text || "{}");
      return NextResponse.json(parsed);
    } else {
      // 2. Pipeline Ekstraksi Modul Materi Pembelajaran
      const prompt = `
Peran: Anda adalah AI Kurikulum UnaCPNS (SKD CPNS berstandar BKN KepmenPAN-RB 321/2024).
Tugas: Pindai dan ekstrak modul bahan ajar/diktat bimbel dari dokumen berikut menjadi struktur Modul Pembelajaran terstruktur untuk ditempatkan di halaman /materi:

Subtes Target: ${subtest}
Nama File: ${fileName}
${textContent ? `Teks Tambahan:\n${textContent.slice(0, 15000)}` : ""}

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

      parts.unshift({ text: prompt });

      const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-lite",
        contents: parts,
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
