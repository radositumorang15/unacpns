"use client";

import { useState } from "react";
import Link from "next/link";
import { TopBar } from "@/components/nav/TopBar";
import { FloatingBottomDock } from "@/components/nav/FloatingBottomDock";
import { DesktopSidebar } from "@/components/nav/DesktopSidebar";
import { DesktopRightPanel } from "@/components/nav/DesktopRightPanel";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { Trophy, Medal, CheckCircle2, User } from "lucide-react";

export default function LeaderboardPage() {
  const [scope, setScope] = useState<"nasional" | "paket">("nasional");

  const rankings = [
    { rank: 1, name: "Siti Rahmawati", score: 486, twk: 125, tiu: 165, tkp: 196, isPassed: true, formation: "Umum" },
    { rank: 2, name: "Budi Santoso", score: 479, twk: 115, tiu: 170, tkp: 194, isPassed: true, formation: "Umum" },
    { rank: 3, name: "Arya Wijaya", score: 472, twk: 120, tiu: 160, tkp: 192, isPassed: true, formation: "Cumlaude" },
    { rank: 4, name: "Dina Maulida", score: 468, twk: 110, tiu: 165, tkp: 193, isPassed: true, formation: "Umum" },
    { rank: 5, name: "Reza Pratama", score: 465, twk: 105, tiu: 170, tkp: 190, isPassed: true, formation: "Umum" },
    { rank: 6, name: "Fajar Nugraha", score: 458, twk: 115, tiu: 155, tkp: 188, isPassed: true, formation: "Umum" },
    { rank: 7, name: "Anisa Putri", score: 452, twk: 110, tiu: 155, tkp: 187, isPassed: true, formation: "Papua" },
  ];

  return (
    <div className="flex min-h-screen bg-canvas">
      <DesktopSidebar />

      <div className="flex-1 flex flex-col min-w-0 pb-28 md:pb-12">
        <TopBar />

        <main className="max-w-4xl w-full mx-auto px-4 sm:px-6 py-4 space-y-6">
          {/* Header */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight">
              Peringkat <span className="text-una-orange">Nasional</span>
            </h2>
            <p className="text-xs sm:text-sm text-muted mt-0.5">
              Urutan tie-breaker resmi: Status Lulus → Skor Total → TKP → TIU → TWK
            </p>
          </div>

          {/* Segmented Control: Nasional vs Per Paket */}
          <SegmentedControl
            options={[
              { value: "nasional", label: "Peringkat Nasional" },
              { value: "paket", label: "Per Paket Tryout" },
            ]}
            value={scope}
            onChange={(v) => setScope(v)}
          />

          {/* Ranking Cards List */}
          <div className="space-y-2.5">
            {rankings.map((user) => {
              const isTop3 = user.rank <= 3;
              return (
                <div
                  key={user.rank}
                  className={`p-3.5 sm:p-4 rounded-card border shadow-soft flex items-center justify-between transition-all ${
                    isTop3
                      ? "bg-tryout border-[#FFE082]"
                      : "bg-surface border-subtle hover:bg-zinc-50"
                  }`}
                >
                  <div className="flex items-center gap-3 sm:gap-4">
                    {/* Rank Badge */}
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center font-mono font-extrabold text-xs sm:text-sm shrink-0 ${
                        user.rank === 1
                          ? "bg-amber-400 text-zinc-950 shadow-sm"
                          : user.rank === 2
                          ? "bg-zinc-200 text-zinc-800"
                          : user.rank === 3
                          ? "bg-amber-600 text-white"
                          : "bg-canvas text-muted border border-subtle"
                      }`}
                    >
                      {user.rank}
                    </div>

                    {/* User Info */}
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm sm:text-base text-ink block">
                          {user.name}
                        </span>
                        <span className="text-[10px] font-semibold text-muted bg-white/70 px-2 py-0.5 rounded-full border border-subtle">
                          {user.formation}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-[11px] font-mono text-muted mt-0.5">
                        <span>TWK {user.twk}</span>
                        <span>·</span>
                        <span>TIU {user.tiu}</span>
                        <span>·</span>
                        <span>TKP {user.tkp}</span>
                      </div>
                    </div>
                  </div>

                  {/* Total Score & Passed Chip */}
                  <div className="text-right">
                    <span className="block font-mono font-extrabold text-lg sm:text-xl text-ink">
                      {user.score}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-100/80 px-2 py-0.5 rounded-full">
                      <CheckCircle2 className="w-3 h-3" /> Lulus PG
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* User Sticky Current Rank at Bottom of Content */}
          <div className="p-4 rounded-card bg-zinc-900 text-white shadow-dock flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-una-orange text-white font-mono font-bold text-xs flex items-center justify-center">
                42
              </div>
              <div>
                <span className="text-xs text-white/70 block">Peringkat Anda saat ini</span>
                <span className="font-bold text-sm">John Doe (Umum)</span>
              </div>
            </div>
            <div className="text-right">
              <span className="block font-mono font-bold text-base text-una-orange">412 / 550</span>
              <span className="text-[10px] text-emerald-400 font-semibold">Lulus Passing Grade</span>
            </div>
          </div>
        </main>
      </div>

      <DesktopRightPanel />
      <FloatingBottomDock />
    </div>
  );
}

