import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getExamPayloadQuestions } from "@/lib/packageQuestions";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const sessionId = searchParams.get("sessionId");

  if (!sessionId) {
    return NextResponse.json({ error: "Session ID required" }, { status: 400 });
  }

  // Jika demo session, kirimkan 110 soal lengkap sesuai paket yang dipilih
  if (sessionId.startsWith("demo-session-")) {
    const questions = getExamPayloadQuestions(sessionId);
    return NextResponse.json({
      session_id: sessionId,
      formation: "UMUM",
      expires_at: new Date(Date.now() + 100 * 60 * 1000).toISOString(),
      server_now: new Date().toISOString(),
      status: "ONGOING",
      questions,
    });
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase.rpc("get_exam_payload", {
      p_session_id: sessionId,
    });

    if (error || !data || !data.questions || data.questions.length === 0) {
      // Fallback ke 110 soal resmi berstandar BKN sesuai paket
      const questions = getExamPayloadQuestions(sessionId);
      return NextResponse.json({
        session_id: sessionId,
        formation: "UMUM",
        expires_at: new Date(Date.now() + 100 * 60 * 1000).toISOString(),
        server_now: new Date().toISOString(),
        status: "ONGOING",
        questions,
      });
    }

    return NextResponse.json(data);
  } catch {
    const questions = getExamPayloadQuestions(sessionId);
    return NextResponse.json({
      session_id: sessionId,
      formation: "UMUM",
      expires_at: new Date(Date.now() + 100 * 60 * 1000).toISOString(),
      server_now: new Date().toISOString(),
      status: "ONGOING",
      questions,
    });
  }
}
