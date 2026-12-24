import { NextResponse } from "next/server";
import { scanQuestionWithVision } from "@/lib/gemini";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    const rl = checkRateLimit(`ai-scanner:${ip}`, 12, 60_000);
    if (!rl.allowed) {
      return NextResponse.json(
        { error: "Terlalu banyak pemindaian dalam 1 menit. Silakan tunggu sebentar." },
        { status: 429 }
      );
    }

    const { imageBase64, mimeType = "image/jpeg" } = await req.json();

    if (!imageBase64 || typeof imageBase64 !== "string") {
      return NextResponse.json({ error: "Citra gambar tidak ditemukan." }, { status: 400 });
    }

    const result = await scanQuestionWithVision({ base64Data: imageBase64, mimeType });
    return NextResponse.json(result, {
      headers: { "X-RateLimit-Remaining": String(rl.remaining) },
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Gagal memproses pemindaian soal." },
      { status: 500 }
    );
  }
}
