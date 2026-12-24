import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getExamPayloadQuestions } from "@/lib/packageQuestions";
import { getFormationDurationMinutes, normalizeFormation } from "@/lib/scoring";

function extractFormationFromSessionId(sessionId: string) {
  for (const f of ["DISABILITAS", "CUMLAUDE", "PAPUA", "UMUM"] as const) {
    if (sessionId.toUpperCase().includes(`-${f}-`)) return f;
  }
  return "UMUM" as const;
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const sessionId = searchParams.get("sessionId");
  const subtestParam = searchParams.get("subtest")?.toUpperCase();

  if (!sessionId) {
    return NextResponse.json({ error: "Session ID required" }, { status: 400 });
  }

  const formation = normalizeFormation(
    searchParams.get("formation") || extractFormationFromSessionId(sessionId)
  );
  const durationMs = getFormationDurationMinutes(formation) * 60 * 1000;

  const filterBySubtest = (qs: any[]) => {
    if (subtestParam && ["TWK", "TIU", "TKP"].includes(subtestParam)) {
      const filtered = qs.filter((q) => q.subtest === subtestParam);
      if (filtered.length > 0) return filtered;
    }
    return qs;
  };

  if (sessionId.startsWith("demo-session-")) {
    const questions = filterBySubtest(getExamPayloadQuestions(sessionId));
    return NextResponse.json({
      session_id: sessionId,
      formation,
      expires_at: new Date(Date.now() + durationMs).toISOString(),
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
      const questions = filterBySubtest(getExamPayloadQuestions(sessionId));
      return NextResponse.json({
        session_id: sessionId,
        formation,
        expires_at: new Date(Date.now() + durationMs).toISOString(),
        server_now: new Date().toISOString(),
        status: "ONGOING",
        questions,
      });
    }

    return NextResponse.json({
      ...data,
      server_now: data.server_now || new Date().toISOString(),
    });
  } catch {
    const questions = filterBySubtest(getExamPayloadQuestions(sessionId));
    return NextResponse.json({
      session_id: sessionId,
      formation,
      expires_at: new Date(Date.now() + durationMs).toISOString(),
      server_now: new Date().toISOString(),
      status: "ONGOING",
      questions,
    });
  }
}
