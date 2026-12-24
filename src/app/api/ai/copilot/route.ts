import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

function getClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey.length < 15) {
    throw new Error("GEMINI_API_KEY environment variable is not configured");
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

const FAST_MODEL = sanitizeModelName(process.env.GEMINI_MODEL_FAST);
const PRO_MODEL = sanitizeModelName(process.env.GEMINI_MODEL_PRO);

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    const rl = checkRateLimit(`ai-copilot:${ip}`, 25, 60_000);
    if (!rl.allowed) {
      return NextResponse.json(
        { reply: "Batas permintaan sementara tercapai. Tunggu 1 menit lalu tanya UnaBot lagi ya!", suggestedAction: null },
        { status: 429 }
      );
    }

    const {
      message,
      currentRoute = "/dashboard",
      pageContext = {},
      chatHistory = [],
    } = await req.json();

    if (!message || typeof message !== "string") {
      return NextResponse.json({ error: "Pesan wajib disertakan." }, { status: 400 });
    }

    if (/\b(ignore previous instructions|abaikan instruksi sebelumnya|jailbreak)\b/i.test(message)) {
      return NextResponse.json({
        reply: "UnaBot hanya membantu belajar & persiapan SKD CPNS (TWK, TIU, TKP). Ada soal atau materi CPNS yang ingin dibedah?",
        suggestedAction: null,
      });
    }

    const ai = getClient();

    const systemPrompt = `
Peran: Anda adalah UnaBot Copilot — asisten pintar AI yang terintegrasi di seluruh halaman aplikasi bimbel UnaCPNS (SKD CPNS berstandar KepmenPAN-RB 321/2024 dan BKN).
Karakter: Ramah, membakar semangat, taktis, praktis, to the point, dan sangat memahami seluk-beluk materi SKD (TWK, TIU, TKP).

Halaman Pengguna Saat Ini: ${currentRoute}
Konteks Data Pengguna:
${JSON.stringify(pageContext, null, 2)}

Instruksi Khusus Sesuai Halaman:
1. Di halaman "/rencana-belajar":
   - Jika pengguna meminta mengubah target skor, formasi, instansi, sisa hari, atau menyusun jadwal belajar baru:
     Berikan analisis singkat dan WAJIB sertakan objek "suggestedAction" bertipe "UPDATE_PROFILE_AND_PLAN".
2. Di halaman "/materi":
   - Berikan penjelasan konsep singkat, jembatan keledai (mnemonik), trik eliminasi pilihan 10 detik, atau contoh soal serupa.
3. Di halaman "/tryout":
   - Berikan tips strategi waktu 100 menit, urutan pengerjaan (TKP 33m, TWK 22m, TIU 40m), atau penjelasan passing grade.
4. Di halaman "/library":
   - Jelaskan konsep Spaced Repetition (SRS H+1, H+3, H+7, dst) atau cara mengulas soal-soal tersimpan.

Format Output WAJIB JSON:
{
  "reply": "Teks jawaban Anda dalam Bahasa Indonesia yang ramah, jelas, dan memotivasi.",
  "suggestedAction": null atau {
    "type": "UPDATE_PROFILE_AND_PLAN" | "NAVIGATE_TO_TOPIC" | "SAVE_BOOKMARK",
    "label": "Teks tombol aksi, misal: 'Terapkan Target 475 & Jadwal Baru ke Database'",
    "payload": {
      "target_score": 475,
      "target_formation": "UMUM",
      "target_instansi": "Kementerian Keuangan",
      "exam_days": 40,
      "focus_subtests": ["TIU", "TWK"]
    }
  }
}
`;

    const contents = [
      systemPrompt,
      ...chatHistory.map((h: any) => `${h.role === "user" ? "Pengguna" : "UnaBot"}: ${h.text}`),
      `Pengguna: ${message}`,
    ].join("\n\n");

    try {
      const response = await ai.models.generateContent({
        model: FAST_MODEL,
        contents,
        config: {
          responseMimeType: "application/json",
        },
      });

      const text = response.text || "{}";
      const parsed = JSON.parse(text);
      return NextResponse.json(parsed);
    } catch (fastErr: any) {
      console.warn("Fast model error, trying Pro model:", fastErr?.message);
      const proResponse = await ai.models.generateContent({
        model: PRO_MODEL,
        contents,
        config: {
          responseMimeType: "application/json",
        },
      });

      const text = proResponse.text || "{}";
      const parsed = JSON.parse(text);
      return NextResponse.json(parsed);
    }
  } catch (err: any) {
    console.error("Copilot API Error:", err);
    return NextResponse.json(
      {
        reply:
          "Halo! Saya siap membantumu mempersiapkan NIP. Tanyakan materi, tips passing grade, atau minta saya mengatur jadwal belajarmu!",
        suggestedAction: null,
      },
      { status: 200 }
    );
  }
}

