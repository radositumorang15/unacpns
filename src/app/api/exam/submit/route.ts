import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getRawPackageQuestions } from "@/lib/packageQuestions";

export async function POST(req: Request) {
  try {
    const { sessionId, answers = {}, formation = "UMUM" } = await req.json();

    if (!sessionId) {
      return NextResponse.json({ error: "Session ID required" }, { status: 400 });
    }

    const rawPackageList = getRawPackageQuestions(sessionId);

    // Jika demo session atau fallback, evaluasi 110 soal resmi langsung
    if (sessionId.startsWith("demo-session-")) {
      let scoreTwk = 0;
      let scoreTiu = 0;
      let scoreTkp = 0;

      const items = rawPackageList.map((q) => {
        const qId = q.id || `q-${q.number}`;
        const ans = answers[qId];
        const selectedOptId = ans?.selectedOptionId; // e.g. "o-1-b"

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
            earnedScore = Number(q[key]) || 3;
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

        return {
          id: qId,
          number: q.number,
          subtest: sub,
          topic_name: q.subkategori || q.kategori,
          body_md: q.pertanyaan,
          options,
          selected_label: selectedLabel,
          correct_label: sub === "TKP" ? "C" : (q.kunci || "").toUpperCase(),
          score: earnedScore,
          max_score: 5,
          is_correct: sub === "TKP" ? earnedScore >= 4 : selectedLabel === (q.kunci || "").toUpperCase(),
          is_doubtful: ans?.isDoubtful || false,
          explanation_md: q.pembahasan || "Pembahasan lengkap sesuai standar resmi BKN.",
          shortcut_md: "Trik Cepat: Pahami kata kunci kalimat inti dan eliminasi opsi yang menyimpang.",
        };
      });

      const totalScore = scoreTwk + scoreTiu + scoreTkp;
      const isPassed = scoreTwk >= 65 && scoreTiu >= 80 && scoreTkp >= 166;

      return NextResponse.json({
        session_id: sessionId,
        score_twk: scoreTwk,
        score_tiu: scoreTiu,
        score_tkp: scoreTkp,
        total_score: totalScore,
        is_passed: isPassed,
        formation: formation || "UMUM",
        items,
      });
    }

    const supabase = await createClient();
    const { data, error } = await supabase.rpc("submit_session", {
      p_session_id: sessionId,
    });

    if (error || !data) {
      // Fallback ke evaluasi 110 soal resmi jika RPC belum dimigrasi di database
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
            earnedScore = Number(q[key]) || 3;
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

        return {
          id: qId,
          number: q.number,
          subtest: sub,
          topic_name: q.subkategori || q.kategori,
          body_md: q.pertanyaan,
          options,
          selected_label: selectedLabel,
          correct_label: sub === "TKP" ? "C" : (q.kunci || "").toUpperCase(),
          score: earnedScore,
          max_score: 5,
          is_correct: sub === "TKP" ? earnedScore >= 4 : selectedLabel === (q.kunci || "").toUpperCase(),
          is_doubtful: ans?.isDoubtful || false,
          explanation_md: q.pembahasan || "Pembahasan lengkap sesuai standar resmi BKN.",
          shortcut_md: "Trik Cepat: Pahami kata kunci kalimat inti dan eliminasi opsi yang menyimpang.",
        };
      });

      const totalScore = scoreTwk + scoreTiu + scoreTkp;
      const isPassed = scoreTwk >= 65 && scoreTiu >= 80 && scoreTkp >= 166;

      return NextResponse.json({
        session_id: sessionId,
        score_twk: scoreTwk,
        score_tiu: scoreTiu,
        score_tkp: scoreTkp,
        total_score: totalScore,
        is_passed: isPassed,
        formation: formation || "UMUM",
        items,
      });
    }

    return NextResponse.json(data);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
