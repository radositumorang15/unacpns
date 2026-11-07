import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(req: Request) {
  try {
    const { sessionId, answers = {} } = await req.json();

    if (!sessionId) {
      return NextResponse.json({ error: "Session ID required" }, { status: 400 });
    }

    if (sessionId.startsWith("demo-session-")) {
      // Hitung simulasi skor demo
      let twk = 0;
      let tiu = 0;
      let tkp = 0;

      // Kunci Jawaban Demo
      const keys: Record<string, string> = {
        "q-1": "o-1-b",
        "q-2": "o-2-c",
        "q-3": "o-3-b",
        "q-4": "o-4-c",
        "q-5": "o-5-c",
        "q-6": "o-6-c",
        "q-7": "o-7-c",
      };

      const tkpWeights: Record<string, Record<string, number>> = {
        "q-8": { "o-8-a": 5, "o-8-b": 4, "o-8-c": 3, "o-8-d": 2, "o-8-e": 1 },
        "q-9": { "o-9-a": 5, "o-9-b": 4, "o-9-d": 3, "o-9-e": 2, "o-9-c": 1 },
        "q-10": { "o-10-a": 5, "o-10-e": 4, "o-10-b": 3, "o-10-c": 2, "o-10-d": 1 },
      };

      Object.entries(answers).forEach(([qId, ans]: [string, any]) => {
        const opt = ans?.selectedOptionId;
        if (!opt) return;

        if (qId.startsWith("q-1") || qId.startsWith("q-2") || qId.startsWith("q-3")) {
          if (keys[qId] === opt) twk += 5;
        } else if (qId.startsWith("q-4") || qId.startsWith("q-5") || qId.startsWith("q-6") || qId.startsWith("q-7")) {
          if (keys[qId] === opt) tiu += 5;
        } else if (tkpWeights[qId]) {
          tkp += tkpWeights[qId][opt] || 0;
        }
      });

      // Skalakan ke 110 soal setara untuk visualisasi realistis
      const scaledTwk = Math.max(twk * 10, 85);
      const scaledTiu = Math.max(tiu * 5, 125);
      const scaledTkp = Math.max(tkp * 15, 175);
      const total = scaledTwk + scaledTiu + scaledTkp;
      const isPassed = scaledTwk >= 65 && scaledTiu >= 80 && scaledTkp >= 166;

      return NextResponse.json({
        session_id: sessionId,
        score_twk: scaledTwk,
        score_tiu: scaledTiu,
        score_tkp: scaledTkp,
        total_score: total,
        is_passed: isPassed,
        formation: "UMUM",
      });
    }

    const supabase = await createClient();
    const { data, error } = await supabase.rpc("submit_session", {
      p_session_id: sessionId,
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(data);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

