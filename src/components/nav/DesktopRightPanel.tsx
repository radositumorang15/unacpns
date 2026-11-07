"use client";

import { usePathname } from "next/navigation";
import { Calendar, TrendingUp, Trophy, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useUserStore } from "@/store/useUserStore";

export function DesktopRightPanel() {
  const pathname = usePathname();
  const { profile } = useUserStore();
  const targetScore = profile?.target_score || 450;

  const allowedRoutes = ["/dashboard", "/materi", "/library"];
  if (!allowedRoutes.some((route) => pathname.startsWith(route))) {
    return null;
  }

  return (
    <aside className="hidden xl:flex flex-col gap-6 w-80 min-h-screen p-6 bg-canvas border-l border-subtle shrink-0 sticky top-0 h-screen overflow-y-auto">
      {/* Hitung Mundur Hari Ujian */}
      <div className="p-5 bg-surface rounded-card border border-subtle shadow-soft">
        <div className="flex items-center gap-2 text-una-orange mb-2">
          <Calendar className="w-4 h-4" />
          <span className="text-xs font-bold uppercase tracking-wider">Target Ujian SKD</span>
        </div>
        <div className="flex items-baseline gap-2 mb-1">
          <span className="text-3xl font-extrabold font-mono text-ink">48</span>
          <span className="text-sm font-semibold text-muted">Hari Tersisa</span>
        </div>
        <p className="text-xs text-muted leading-relaxed">
          Ujian CPNS 2026 perkiraan mulai Oktober 2026. Pertahankan konsistensi harian!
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
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-muted">Skor Tryout Terakhir</span>
              <span className="font-mono font-bold text-ink">412 / 550</span>
            </div>
            <div className="w-full h-2 bg-subtle rounded-full overflow-hidden">
              <div className="h-full bg-emerald-500 rounded-full" style={{ width: "75%" }} />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-subtle text-center">
            <div className="p-2 rounded-xl bg-twk border border-[#C8E6C9]">
              <span className="block text-[10px] text-[#1B5E20] font-semibold">TWK</span>
              <span className="font-mono font-bold text-xs text-ink">95</span>
            </div>
            <div className="p-2 rounded-xl bg-tiu border border-[#BBDEFB]">
              <span className="block text-[10px] text-[#0D47A1] font-semibold">TIU</span>
              <span className="font-mono font-bold text-xs text-ink">135</span>
            </div>
            <div className="p-2 rounded-xl bg-tkp border border-[#E1BEE7]">
              <span className="block text-[10px] text-[#4A148C] font-semibold">TKP</span>
              <span className="font-mono font-bold text-xs text-ink">182</span>
            </div>
          </div>
        </div>
      </div>

      {/* Top 5 Leaderboard Nasional */}
      <div className="p-5 bg-surface rounded-card border border-subtle shadow-soft">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-ink">
            <Trophy className="w-4 h-4 text-una-gold fill-una-gold" />
            <h3 className="text-sm font-bold">Top Tryout Akbar #1</h3>
          </div>
          <Link href="/leaderboard" className="text-xs text-una-orange hover:underline flex items-center">
            Semua <ArrowUpRight className="w-3 h-3 ml-0.5" />
          </Link>
        </div>

        <ul className="space-y-2.5">
          {[
            { rank: 1, name: "Siti Rahmawati", score: 486, form: "Umum" },
            { rank: 2, name: "Budi Santoso", score: 479, form: "Umum" },
            { rank: 3, name: "Arya Wijaya", score: 472, form: "Cumlaude" },
            { rank: 4, name: "Dina Maulida", score: 468, form: "Umum" },
            { rank: 5, name: "Reza Pratama", score: 465, form: "Umum" },
          ].map((item) => (
            <li key={item.rank} className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2.5">
                <span className={`w-5 h-5 rounded-full flex items-center justify-center font-bold font-mono text-[11px] ${
                  item.rank === 1 ? "bg-una-gold text-zinc-900" :
                  item.rank === 2 ? "bg-zinc-200 text-zinc-700" :
                  item.rank === 3 ? "bg-amber-200 text-amber-900" : "text-muted"
                }`}>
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
      </div>
    </aside>
  );
}

