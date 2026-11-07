import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { ExamPayloadQuestion } from "@/types/database";
import raw110 from "@/data/package_110_questions.json";

// 110 Soal Resmi Berstandar BKN KepmenPAN-RB 321/2024
export const OFFICIAL_110_QUESTIONS: ExamPayloadQuestion[] = raw110.map((q: any) => ({
  id: q.id || `q-${q.number}`,
  number: q.number,
  subtest: q.kategori as any,
  topic_name: q.subkategori || q.kategori,
  body_md: q.pertanyaan,
  options: [
    { id: `o-${q.number}-a`, label: "A", body_md: q.opsi_a },
    { id: `o-${q.number}-b`, label: "B", body_md: q.opsi_b },
    { id: `o-${q.number}-c`, label: "C", body_md: q.opsi_c },
    { id: `o-${q.number}-d`, label: "D", body_md: q.opsi_d },
    { id: `o-${q.number}-e`, label: "E", body_md: q.opsi_e },
  ],
}));

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const sessionId = searchParams.get("sessionId");

  if (!sessionId) {
    return NextResponse.json({ error: "Session ID required" }, { status: 400 });
  }

  // Jika demo session, kirimkan 110 soal lengkap
  if (sessionId.startsWith("demo-session-")) {
    return NextResponse.json({
      session_id: sessionId,
      formation: "UMUM",
      expires_at: new Date(Date.now() + 100 * 60 * 1000).toISOString(),
      server_now: new Date().toISOString(),
      status: "ONGOING",
      questions: OFFICIAL_110_QUESTIONS,
    });
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase.rpc("get_exam_payload", {
      p_session_id: sessionId,
    });

    if (error || !data || !data.questions || data.questions.length === 0) {
      // Fallback ke 110 soal resmi berstandar BKN jika database belum terhubung sesi
      return NextResponse.json({
        session_id: sessionId,
        formation: "UMUM",
        expires_at: new Date(Date.now() + 100 * 60 * 1000).toISOString(),
        server_now: new Date().toISOString(),
        status: "ONGOING",
        questions: OFFICIAL_110_QUESTIONS,
      });
    }

    return NextResponse.json(data);
  } catch {
    return NextResponse.json({
      session_id: sessionId,
      formation: "UMUM",
      expires_at: new Date(Date.now() + 100 * 60 * 1000).toISOString(),
      server_now: new Date().toISOString(),
      status: "ONGOING",
      questions: OFFICIAL_110_QUESTIONS,
    });
  }
}
