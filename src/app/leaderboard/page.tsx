"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { TopBar } from "@/components/nav/TopBar";
import { FloatingBottomDock } from "@/components/nav/FloatingBottomDock";
import { DesktopSidebar } from "@/components/nav/DesktopSidebar";
import { DesktopRightPanel } from "@/components/nav/DesktopRightPanel";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { CheckCircle2, XCircle, Trophy, Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useUserStore } from "@/store/useUserStore";
import { compareLeaderboardEntries } from "@/lib/scoring";
import rawManifest from "@/data/packages/packages_manifest.json";

interface RankingEntry {
  rank: number;
  userId: string;
  name: string;
  score: number;
  twk: number;
  tiu: number;
  tkp: number;
  isPassed: boolean;
  formation: string;
}

export default function LeaderboardPage() {
  const { user, profile } = useUserStore();
  const [scope, setScope] = useState<"nasional" | "paket">("nasional");
  const [selectedPackageId, setSelectedPackageId] = useState<string>(
    (rawManifest as any[])[0]?.id || "11111111-1111-1111-1111-111111111111"
  );
  const [rankings, setRankings] = useState<RankingEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [optIn, setOptIn] = useState(true);
  const [alias, setAlias] = useState("");

  useEffect(() => {
    try {
      const pref = JSON.parse(localStorage.getItem("unacpns_leaderboard_pref") || "{}");
      if (typeof pref.optIn === "boolean") setOptIn(pref.optIn);
      if (typeof pref.alias === "string") setAlias(pref.alias);
    } catch {}
  }, []);

  const savePref = (nextOptIn: boolean, nextAlias: string) => {
    setOptIn(nextOptIn);
    setAlias(nextAlias);
    try {
      localStorage.setItem(
        "unacpns_leaderboard_pref",
        JSON.stringify({ optIn: nextOptIn, alias: nextAlias })
      );
    } catch {}
  };

  useEffect(() => {
    async function loadLeaderboard() {
      setLoading(true);
      try {
        const supabase = createClient();
        let query = supabase
          .from("tryout_sessions")
          .select(
            "user_id, package_id, total_score, score_twk, score_tiu, score_tkp, is_passed, formation_used, profiles(full_name)"
          )
          .eq("status", "COMPLETED")
          .eq("attempt_no", 1) // Hanya percobaan pertama yang masuk peringkat (FR-R3)
          .limit(100);

        if (scope === "paket") {
          query = query.eq("package_id", selectedPackageId);
        }

        const { data, error } = await query;

        if (!error && data && data.length > 0) {
          // Ambil skor terbaik per user jika scope nasional
          const bestByUser = new Map<string, any>();
          data.forEach((row: any) => {
            const existing = bestByUser.get(row.user_id);
            const candidate = {
              userId: row.user_id,
              name: row.profiles?.full_name || "Pejuang NIP",
              formation: row.formation_used || "UMUM",
              is_passed: Boolean(row.is_passed),
              total_score: row.total_score || 0,
              score_twk: row.score_twk || 0,
              score_tiu: row.score_tiu || 0,
              score_tkp: row.score_tkp || 0,
            };
            if (!existing || compareLeaderboardEntries(candidate, existing) < 0) {
              bestByUser.set(row.user_id, candidate);
            }
          });

          const sorted = Array.from(bestByUser.values())
            .sort(compareLeaderboardEntries)
            .map((r, i) => ({
              rank: i + 1,
              userId: r.userId,
              name: r.name,
              score: r.total_score,
              twk: r.score_twk,
              tiu: r.score_tiu,
              tkp: r.score_tkp,
              isPassed: r.is_passed,
              formation: r.formation,
            }));

          setRankings(sorted);
        } else {
          // Gabungkan riwayat lokal pengguna jika database belum memiliki data
          const localRows: RankingEntry[] = [];
          try {
            const hist = JSON.parse(localStorage.getItem("unacpns_exam_history") || "[]");
            if (Array.isArray(hist) && hist.length > 0) {
              const first = hist[0];
              localRows.push({
                rank: 1,
                userId: user?.id || "local-user",
                name: profile?.full_name || "Anda (Pejuang NIP)",
                score: first.totalScore || 0,
                twk: first.scoreTwk || 0,
                tiu: first.scoreTiu || 0,
                tkp: first.scoreTkp || 0,
                isPassed: Boolean(first.isPassed),
                formation: first.formation || profile?.target_formation || "UMUM",
              });
            }
          } catch {
            // ignore
          }
          setRankings(localRows);
        }
      } catch {
        setRankings([]);
      } finally {
        setLoading(false);
      }
    }

    loadLeaderboard();
  }, [scope, selectedPackageId, user?.id, profile?.full_name, profile?.target_formation]);

  const myRow = rankings.find((r) => r.userId === (user?.id || "local-user"));

  return (
    <div className="flex min-h-screen bg-canvas">
      <DesktopSidebar />

      <div className="flex-1 flex flex-col min-w-0 pb-28 md:pb-12">
        <TopBar />

        <main className="max-w-4xl w-full mx-auto px-4 sm:px-6 py-4 space-y-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight">
              Peringkat <span className="text-una-orange">Nasional</span>
            </h2>
            <p className="text-xs sm:text-sm text-muted mt-0.5">
              Tie-breaker resmi BKN: Status Lulus → Skor Total → TKP → TIU → TWK (hanya percobaan pertama)
            </p>
          </div>

          <SegmentedControl
            options={[
              { value: "nasional", label: "Nasional" },
              { value: "paket", label: "Per paket" },
            ]}
            value={scope}
            onChange={(v) => setScope(v)}
          />

          {/* Pengaturan Privasi Leaderboard: Opsional Ikut + Nama Samaran (UNACPNS_SPEC §3 P2) */}
          <div className="p-4 rounded-card bg-surface border border-subtle shadow-soft flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <label className="flex items-center gap-2.5 text-xs font-bold text-ink cursor-pointer">
              <input
                type="checkbox"
                checked={optIn}
                onChange={(e) => savePref(e.target.checked, alias)}
                className="w-4 h-4 accent-una-orange"
              />
              <span>Tampilkan skor saya di Papan Peringkat</span>
            </label>
            <input
              type="text"
              value={alias}
              onChange={(e) => savePref(optIn, e.target.value)}
              placeholder="Nama samaran opsional (mis. PejuangNIP26)"
              className="h-9 px-3 rounded-xl bg-canvas border border-subtle text-xs text-ink sm:w-64 focus:outline-none focus:ring-2 focus:ring-una-orange/30"
            />
          </div>

          {scope === "paket" && (
            <div>
              <label className="block text-xs font-bold text-ink mb-1.5">
                Pilih Paket Tryout:
              </label>
              <select
                value={selectedPackageId}
                onChange={(e) => setSelectedPackageId(e.target.value)}
                className="w-full sm:w-80 h-10 px-3 rounded-xl bg-surface border border-subtle text-xs sm:text-sm font-semibold text-ink focus:outline-none focus:ring-2 focus:ring-una-orange/30"
              >
                {(rawManifest as any[]).map((pkg) => (
                  <option key={pkg.id} value={pkg.id}>
                    {pkg.title}
                  </option>
                ))}
              </select>
            </div>
          )}

          {loading ? (
            <div className="flex items-center justify-center py-12 text-muted gap-2 text-sm">
              <Loader2 className="w-5 h-5 animate-spin text-una-orange" />
              <span>Memuat papan peringkat...</span>
            </div>
          ) : rankings.length === 0 ? (
            <div className="p-8 rounded-card bg-surface border border-subtle text-center space-y-3">
              <Trophy className="w-10 h-10 text-una-gold mx-auto" />
              <h3 className="font-bold text-base text-ink">Belum ada peserta di peringkat ini</h3>
              <p className="text-xs text-muted max-w-sm mx-auto">
                Selesaikan tryout SKD pertamamu untuk menjadi peringkat #1 di papan peringkat!
              </p>
              <Link
                href="/tryout"
                className="inline-block px-5 py-2.5 rounded-full bg-una-orange text-white font-bold text-xs shadow-glow"
              >
                Mulai Tryout Sekarang
              </Link>
            </div>
          ) : (
            <div className="space-y-2.5">
              {rankings.map((entry) => {
                const isTop3 = entry.rank <= 3;
                return (
                  <div
                    key={`${entry.userId}-${entry.rank}`}
                    className={`p-3.5 sm:p-4 rounded-card border shadow-soft flex items-center justify-between transition-all ${
                      isTop3
                        ? "bg-tryout border-[#FFE082]"
                        : "bg-surface border-subtle hover:bg-zinc-50"
                    }`}
                  >
                    <div className="flex items-center gap-3 sm:gap-4">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center font-mono font-extrabold text-xs sm:text-sm shrink-0 ${
                          entry.rank === 1
                            ? "bg-amber-400 text-zinc-950 shadow-sm"
                            : entry.rank === 2
                            ? "bg-zinc-200 text-zinc-800"
                            : entry.rank === 3
                            ? "bg-amber-600 text-white"
                            : "bg-canvas text-muted border border-subtle"
                        }`}
                      >
                        {entry.rank}
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm sm:text-base text-ink block">
                            {entry.name}
                          </span>
                          <span className="text-[10px] font-semibold text-muted bg-white/70 px-2 py-0.5 rounded-full border border-subtle">
                            {entry.formation}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-[11px] font-mono text-muted mt-0.5">
                          <span>TWK {entry.twk}</span>
                          <span>·</span>
                          <span>TIU {entry.tiu}</span>
                          <span>·</span>
                          <span>TKP {entry.tkp}</span>
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="block font-mono tabular-nums font-extrabold text-lg sm:text-xl text-ink">
                        {entry.score}
                      </span>
                      {entry.isPassed ? (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-100/80 px-2 py-0.5 rounded-full">
                          <CheckCircle2 className="w-3 h-3" /> Lulus
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-muted bg-subtle px-2 py-0.5 rounded-full">
                          <XCircle className="w-3 h-3" /> Belum
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Baris Peringkat Pengguna Sendiri (Disematkan di bawah per DESIGN §5.8) */}
          <div className="sticky bottom-20 md:bottom-4 p-4 rounded-card bg-zinc-900 text-white shadow-dock flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-una-orange text-white font-mono font-bold text-xs flex items-center justify-center">
                {myRow ? `#${myRow.rank}` : "—"}
              </div>
              <div>
                <span className="text-xs text-white/70 block">Peringkat Anda saat ini</span>
                <span className="font-bold text-sm">
                  {optIn
                    ? `${alias.trim() || profile?.full_name || "Pejuang NIP"} (${profile?.target_formation || "UMUM"})`
                    : "Mode Privat (Disembunyikan dari Peringkat)"}
                </span>
              </div>
            </div>
            <div className="text-right">
              <span className="block font-mono font-bold text-base text-una-orange">
                {myRow ? `${myRow.score} / 550` : "Belum ikut"}
              </span>
              <span className="text-[10px] text-emerald-400 font-semibold">
                {myRow ? (myRow.isPassed ? "Lulus Passing Grade" : "Belum Lulus PG") : "Mulai tryout"}
              </span>
            </div>
          </div>
        </main>
      </div>

      <DesktopRightPanel />
      <FloatingBottomDock />
    </div>
  );
}
