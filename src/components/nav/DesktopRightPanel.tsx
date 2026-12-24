"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Calendar, TrendingUp, Trophy, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useUserStore } from "@/store/useUserStore";
import { createClient } from "@/lib/supabase/client";
import { compareLeaderboardEntries } from "@/lib/scoring";
import { useIsInsideAppShell } from "@/components/nav/AppShell";

interface LastScoreSummary {
  total: number;
  twk: number;
  tiu: number;
  tkp: number;
}

interface TopLeader {
  rank: number;
  name: string;
  score: number;
  form: string;
}

export function DesktopRightPanel({ fromShell = false }: { fromShell?: boolean }) {
  const pathname = usePathname();
  const insideShell = useIsInsideAppShell();
  const { profile } = useUserStore();
  const targetScore = profile?.target_score || 450;

  const [lastScore, setLastScore] = useState<LastScoreSummary | null>(null);
  const [topLeaders, setTopLeaders] = useState<TopLeader[]>([]);

  const allowedRoutes = ["/dashboard", "/materi", "/library"];
  const isVisible =
    (!insideShell || fromShell) &&
    allowedRoutes.some((route) => pathname.startsWith(route));

  // Hitung mundur dinamis berdasarkan profile.exam_date (default 60 hari dari sekarang)
  const daysRemaining = (() => {
    if (profile?.exam_date) {
      const target = new Date(profile.exam_date).getTime();
      const diff = Math.ceil((target - Date.now()) / (1000 * 60 * 60 * 24));
      return Math.max(0, diff);
    }
    return 60;
  })();

  useEffect(() => {
    if (!isVisible) return;

    // 1. Ambil skor tryout terakhir dari localStorage atau Supabase
    try {
      const raw = localStorage.getItem("unacpns_exam_history");
      if (raw) {
        const hist = JSON.parse(raw);
        if (Array.isArray(hist) && hist.length > 0) {
          setLastScore({
            total: hist[0].totalScore || 0,
            twk: hist[0].scoreTwk || 0,
            tiu: hist[0].scoreTiu || 0,
            tkp: hist[0].scoreTkp || 0,
          });
        }
      }
    } catch {
      // ignore
    }

    // 2. Ambil Top 5 Leaderboard dari Supabase (hanya attempt_no = 1, COMPLETED)
    async function loadTop5() {
      try {
        const supabase = createClient();
        const { data } = await supabase
          .from("tryout_sessions")
          .select("total_score, score_twk, score_tiu, score_tkp, is_passed, formation_used, profiles(full_name)")
          .eq("status", "COMPLETED")
          .eq("attempt_no", 1)
          .limit(30);

        if (data && data.length > 0) {
          const sorted = [...data]
            .map((row: any) => ({
              name: row.profiles?.full_name || "Pejuang NIP",
              form: row.formation_used || "UMUM",
              is_passed: Boolean(row.is_passed),
              total_score: row.total_score || 0,
              score_tkp: row.score_tkp || 0,
              score_tiu: row.score_tiu || 0,
              score_twk: row.score_twk || 0,
            }))
            .sort(compareLeaderboardEntries)
            .slice(0, 5)
            .map((r, i) => ({
              rank: i + 1,
              name: r.name,
              score: r.total_score,
              form: r.form,
            }));
          setTopLeaders(sorted);
        }
      } catch {
        // ignore if offline
      }
    }

    loadTop5();
  }, [isVisible]);

  if (!isVisible) return null;

  const progressPct = lastScore
    ? Math.min(100, Math.round((lastScore.total / Math.max(1, targetScore)) * 100))
    : 0;

  return (
    <aside className="hidden xl:flex flex-col gap-6 w-80 min-h-screen p-6 bg-canvas border-l border-subtle shrink-0 sticky top-0 h-screen overflow-y-auto">
      {/* Hitung Mundur Hari Ujian */}
      <div className="p-5 bg-surface rounded-card border border-subtle shadow-soft">
        <div className="flex items-center gap-2 text-una-orange mb-2">
          <Calendar className="w-4 h-4" />
          <span className="text-xs font-bold uppercase tracking-wider">Target Ujian SKD</span>
        </div>
        <div className="flex items-baseline gap-2 mb-1">
          <span className="text-3xl font-extrabold font-mono tabular-nums text-ink">
            {daysRemaining}
          </span>
          <span className="text-sm font-semibold text-muted">Hari Tersisa</span>
        </div>
        <p className="text-xs text-muted leading-relaxed">
          {profile?.exam_date
            ? `Target tanggal tes: ${new Date(profile.exam_date).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}.`
            : "Atur tanggal ujianmu di Profil agar hitung mundur lebih akurat."}
        </p>
      </div>

      {/* Target Skor vs Skor Terakhir */}
      <div className="p-5 bg-surface rounded-card border border-subtle shadow-soft">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2 text-emerald-600">
            <TrendingUp className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-wider">Performa Skor</span>
          </div>
          <span className="text-xs font-bold text-una-orange bg-una-orange-soft px-2 py-0.5 rounded-full">
            Target {targetScore}
          </span>
        </div>

        {lastScore ? (
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-muted">Skor Tryout Terakhir</span>
                <span className="font-mono font-bold text-ink">{lastScore.total} / 550</span>
              </div>
              <div className="w-full h-2 bg-subtle rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-500 rounded-full transition-all"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-subtle text-center">
              <div className="p-2 rounded-xl bg-twk border border-[#C8E6C9]">
                <span className="block text-[10px] text-[#1B5E20] font-semibold">TWK</span>
                <span className="font-mono font-bold text-xs text-ink">{lastScore.twk}</span>
              </div>
              <div className="p-2 rounded-xl bg-tiu border border-[#BBDEFB]">
                <span className="block text-[10px] text-[#0D47A1] font-semibold">TIU</span>
                <span className="font-mono font-bold text-xs text-ink">{lastScore.tiu}</span>
              </div>
              <div className="p-2 rounded-xl bg-tkp border border-[#E1BEE7]">
                <span className="block text-[10px] text-[#4A148C] font-semibold">TKP</span>
                <span className="font-mono font-bold text-xs text-ink">{lastScore.tkp}</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-xs text-muted space-y-2">
            <p>Belum ada riwayat tryout selesai. Mulai simulasi CAT pertamamu untuk melacak skor!</p>
            <Link
              href="/tryout"
              className="inline-block px-3.5 py-1.5 rounded-full bg-una-orange text-white font-bold text-[11px]"
            >
              Mulai Tryout
            </Link>
          </div>
        )}
      </div>

      {/* Top 5 Leaderboard Nasional */}
      <div className="p-5 bg-surface rounded-card border border-subtle shadow-soft">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-ink">
            <Trophy className="w-4 h-4 text-una-gold fill-una-gold" />
            <h3 className="text-sm font-bold">Top 5 Peringkat</h3>
          </div>
          <Link href="/leaderboard" className="text-xs text-una-orange hover:underline flex items-center">
            Semua <ArrowUpRight className="w-3 h-3 ml-0.5" />
          </Link>
        </div>

        {topLeaders.length > 0 ? (
          <ul className="space-y-2.5">
            {topLeaders.map((item) => (
              <li key={item.rank} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center font-bold font-mono text-[11px] ${
                      item.rank === 1
                        ? "bg-una-gold text-zinc-900"
                        : item.rank === 2
                        ? "bg-zinc-200 text-zinc-700"
                        : item.rank === 3
                        ? "bg-amber-200 text-amber-900"
                        : "text-muted"
                    }`}
                  >
                    {item.rank}
                  </span>
                  <div>
                    <span className="font-medium text-ink block">{item.name}</span>
                    <span className="text-[10px] text-muted">{item.form}</span>
                  </div>
                </div>
                <span className="font-mono font-bold text-ink">{item.score}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-xs text-muted">
            Selesaikan tryout pertamamu untuk masuk papan peringkat nasional!
          </p>
        )}
      </div>
    </aside>
  );
}
