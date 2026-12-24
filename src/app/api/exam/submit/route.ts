import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getRawPackageQuestions } from "@/lib/packageQuestions";
import { evaluatePassingGrade, normalizeFormation } from "@/lib/scoring";

function evaluateLocalPackage(
  sessionId: string,
  rawPackageList: any[],
  answers: Record<string, any>,
  formationInput: string,
  subtestTimes?: { TWK: number; TIU: number; TKP: number }
) {
  let scoreTwk = 0;
  let scoreTiu = 0;
  let scoreTkp = 0;

  const items = rawPackageList.map((q) => {
    const qId = q.id || `q-${q.number}`;
    const ans = answers[qId];
    const selectedOptId = ans?.selectedOptionId;

    let selectedLabel: string | null = null;
    if (selectedOptId) {
      const parts = selectedOptId.split("-");
      selectedLabel = parts[parts.length - 1]?.toUpperCase() || null;
    }

    const sub = q.kategori;
    let earnedScore = 0;

    if (sub === "TKP") {
      if (selectedLabel) {
        const key = `skor_${selectedLabel.toLowerCase()}`;
        earnedScore = Number(q[key]) || 0;
      }
      scoreTkp += earnedScore;
    } else {
      const correctKey = (q.kunci || "").toUpperCase();
      if (selectedLabel === correctKey) {
        earnedScore = 5;
        if (sub === "TWK") scoreTwk += 5;
        if (sub === "TIU") scoreTiu += 5;
      }
    }

    const options = [
      {
        label: "A",
        body_md: q.opsi_a,
        weight: sub === "TKP" ? Number(q.skor_a) || 1 : q.kunci === "A" ? 5 : 0,
      },
      {
        label: "B",
        body_md: q.opsi_b,
        weight: sub === "TKP" ? Number(q.skor_b) || 2 : q.kunci === "B" ? 5 : 0,
      },
      {
        label: "C",
        body_md: q.opsi_c,
        weight: sub === "TKP" ? Number(q.skor_c) || 5 : q.kunci === "C" ? 5 : 0,
      },
      {
        label: "D",
        body_md: q.opsi_d,
        weight: sub === "TKP" ? Number(q.skor_d) || 4 : q.kunci === "D" ? 5 : 0,
      },
      {
        label: "E",
        body_md: q.opsi_e,
        weight: sub === "TKP" ? Number(q.skor_e) || 3 : q.kunci === "E" ? 5 : 0,
      },
    ];

    const bestTkpOption =
      sub === "TKP"
        ? options.reduce((best, cur) => (cur.weight > best.weight ? cur : best), options[0])
        : null;

    return {
      id: qId,
      number: q.number,
      subtest: sub,
      topic_name: q.subkategori || q.kategori,
      body_md: q.pertanyaan,
      options,
      selected_label: selectedLabel,
      correct_label:
        sub === "TKP" ? bestTkpOption?.label || "A" : (q.kunci || "").toUpperCase(),
      score: earnedScore,
      max_score: 5,
      is_correct:
        sub === "TKP"
          ? earnedScore === 5
          : selectedLabel === (q.kunci || "").toUpperCase(),
      is_doubtful: ans?.isDoubtful || false,
      explanation_md:
        q.pembahasan || "Pembahasan lengkap sesuai standar resmi BKN.",
      shortcut_md:
        q.shortcut_md ||
        (sub === "TIU"
          ? "Trik Cepat: Identifikasi pola/rumus inti dan eliminasi opsi ekstrem terlebih dahulu."
          : undefined),
    };
  });

  const formation = normalizeFormation(formationInput);
  const { isPassed, totalScore } = evaluatePassingGrade(
    formation,
    scoreTwk,
    scoreTiu,
    scoreTkp
  );

  return {
    session_id: sessionId,
    score_twk: scoreTwk,
    score_tiu: scoreTiu,
    score_tkp: scoreTkp,
    total_score: totalScore,
    is_passed: isPassed,
    formation,
    subtest_times: subtestTimes || { TWK: 0, TIU: 0, TKP: 0 },
    items,
  };
}

export async function POST(req: Request) {
  try {
    const {
      sessionId,
      answers = {},
      formation = "UMUM",
      subtestTimes,
    } = await req.json();

    if (!sessionId) {
      return NextResponse.json({ error: "Session ID required" }, { status: 400 });
    }

    const rawPackageList = getRawPackageQuestions(sessionId);

    if (sessionId.startsWith("demo-session-")) {
      return NextResponse.json(
        evaluateLocalPackage(sessionId, rawPackageList, answers, formation, subtestTimes)
      );
    }

    const supabase = await createClient();
    const { data, error } = await supabase.rpc("submit_session", {
      p_session_id: sessionId,
    });

    if (error || !data) {
      return NextResponse.json(
        evaluateLocalPackage(sessionId, rawPackageList, answers, formation, subtestTimes)
      );
    }

    // Jika RPC berhasil namun tidak menyertakan detail items, coba ambil dari get_review
    if (!data.items) {
      const { data: reviewData } = await supabase.rpc("get_review", {
        p_session_id: sessionId,
      });
      if (reviewData?.items) {
        return NextResponse.json({
          ...data,
          subtest_times: subtestTimes || { TWK: 0, TIU: 0, TKP: 0 },
          items: reviewData.items,
        });
      }
    }

    return NextResponse.json({
      ...data,
      subtest_times: subtestTimes || { TWK: 0, TIU: 0, TKP: 0 },
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
