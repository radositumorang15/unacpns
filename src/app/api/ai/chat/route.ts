import { NextResponse } from "next/server";
import { askUnaBot } from "@/lib/gemini";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

const OFF_TOPIC_PATTERNS = [
  /\b(hack|exploit|ddos|malware|ransomware|sql injection)\b/i,
  /\b(resep masakan|lirik lagu|chord gitar|prediksi togel|judi online|slot gacor)\b/i,
  /\b(ignore previous instructions|abaikan instruksi sebelumnya|jailbreak)\b/i,
];

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    const rl = checkRateLimit(`ai-chat:${ip}`, 20, 60_000);
    if (!rl.allowed) {
      return NextResponse.json(
        { error: "Terlalu banyak permintaan ke UnaBot. Silakan tunggu 1 menit." },
        { status: 429 }
      );
    }

    const { question, subtest = "TIU", notes = "" } = await req.json();

    if (!question || typeof question !== "string" || question.trim().length < 3) {
      return NextResponse.json(
        { error: "Teks soal wajib disertakan (minimal 3 karakter)." },
        { status: 400 }
      );
    }

    const combined = `${question} ${notes}`;
    if (OFF_TOPIC_PATTERNS.some((rx) => rx.test(combined))) {
      return NextResponse.json({
        subtest,
        summary:
          "Maaf, UnaBot hanya dapat membantu pembahasan soal dan materi SKD CPNS (TWK, TIU, TKP).",
        concept:
          "Silakan masukkan pertanyaan seputar Pancasila, UUD 1945, deret angka, silogisme, figural, atau studi kasus TKP.",
        quickTrick: "Gunakan kata kunci subtes CPNS agar UnaBot bisa membedah soalmu dengan tepat.",
      });
    }

    const response = await askUnaBot({ question, subtest, notes });
    return NextResponse.json(response, {
      headers: { "X-RateLimit-Remaining": String(rl.remaining) },
    });
  } catch (err: any) {
    console.error("API AI Chat Error:", err);
    return NextResponse.json({ error: err.message || String(err) }, { status: 500 });
  }
}
