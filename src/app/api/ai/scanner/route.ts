import { NextResponse } from "next/server";
import { scanQuestionWithVision } from "@/lib/gemini";

export async function POST(req: Request) {
  try {
    const { imageBase64, mimeType = "image/jpeg" } = await req.json();

    if (!imageBase64) {
      return NextResponse.json({ error: "Citra gambar tidak ditemukan." }, { status: 400 });
    }

    const result = await scanQuestionWithVision({ base64Data: imageBase64, mimeType });
    return NextResponse.json(result);
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Gagal memproses pemindaian soal." },
      { status: 500 }
    );
  }
}

