import { NextResponse } from "next/server";
import { askUnaBot } from "@/lib/gemini";

export async function POST(req: Request) {
  try {
    const { question, subtest = "TIU", notes = "" } = await req.json();

    if (!question || typeof question !== "string") {
      return NextResponse.json(
        { error: "Teks soal wajib disertakan." },
        { status: 400 }
      );
    }

    const response = await askUnaBot({ question, subtest, notes });
    return NextResponse.json(response);
  } catch (err: any) {
    console.error("API AI Chat Error:", err);
    return NextResponse.json({ error: err.message || String(err) }, { status: 500 });
  }
}
