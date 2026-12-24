"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { TopBar } from "@/components/nav/TopBar";
import { FloatingBottomDock } from "@/components/nav/FloatingBottomDock";
import { DesktopSidebar } from "@/components/nav/DesktopSidebar";
import { DesktopRightPanel } from "@/components/nav/DesktopRightPanel";
import { AiBuddyBanner } from "@/components/cards/AiBuddyBanner";
import { HeroCatCard } from "@/components/cards/HeroCatCard";
import { ArrowRight, ChevronRight, Clock, Calendar, TrendingUp, Flame, Gamepad2, ExternalLink } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useUserStore } from "@/store/useUserStore";

interface RecommendationItem {
  id: string;
  title: string;
  subtest: "TWK" | "TIU" | "TKP";
  duration: string;
  difficulty: string;
  bg: string;
  border: string;
  tagColor: string;
  href: string;
}

const DEFAULT_RECOMMENDATIONS: RecommendationItem[] = [
  {
    id: "rec-1",
    title: "Trik Cepat Persen & Perbandingan Senilai",
    subtest: "TIU",
    duration: "5 Menit Baca",
    difficulty: "Sedang",
    bg: "bg-tiu",
    border: "border-[#BBDEFB]",
    tagColor: "text-[#0D47A1] bg-white/70",
    href: "/materi/belajar/M09/M09-9A",
  },
  {
    id: "rec-2",
    title: "Pilar Negara: Hubungan Tata Negara UUD 1945",
    subtest: "TWK",
    duration: "4 Menit Baca",
    difficulty: "HOTS",
    bg: "bg-twk",
    border: "border-[#C8E6C9]",
    tagColor: "text-[#1B5E20] bg-white/70",
    href: "/materi/belajar/M04/M04-4B",
  },
  {
    id: "rec-3",
    title: "Pola Jawaban Bernilai 5: Studi Kasus Pelayanan Publik",
    subtest: "TKP",
    duration: "6 Menit Baca",
    difficulty: "Mudah",
    bg: "bg-tkp",
    border: "border-[#E1BEE7]",
    tagColor: "text-[#4A148C] bg-white/70",
    href: "/materi/belajar/M16/M16-16A",
  },
];

export default function DashboardPage() {
  const { profile, user } = useUserStore();
  const [activeSessionId, setActiveSessionId] = useState<string | undefined>(undefined);
  const [remainingMinutes, setRemainingMinutes] = useState<number | undefined>(undefined);
  const [recommendations, setRecommendations] = useState<RecommendationItem[]>(DEFAULT_RECOMMENDATIONS);
  const [lastScore, setLastScore] = useState<number | null>(null);
  const [streakDays, setStreakDays] = useState<number>(0);

  const daysRemaining = (() => {
    if (profile?.exam_date) {
      const diff = Math.ceil((new Date(profile.exam_date).getTime() - Date.now()) / 86400000);
      return Math.max(0, diff);
    }
    return 60;
  })();

  useEffect(() => {
    // 1. Cek sesi ONGOING aktif di Supabase (FR-D2)
    async function checkActiveSession() {
      if (!user) return;
      try {
        const supabase = createClient();
        const { data } = await supabase
          .from("tryout_sessions")
          .select("id, expires_at")
          .eq("user_id", user.id)
          .eq("status", "ONGOING")
          .gt("expires_at", new Date().toISOString())
          .order("started_at", { ascending: false })
          .limit(1)
          .maybeSingle();

        if (data?.id && data?.expires_at) {
          const mins = Math.max(
            1,
            Math.round((new Date(data.expires_at).getTime() - Date.now()) / 60000)
          );
          setActiveSessionId(data.id);
          setRemainingMinutes(mins);
        }
      } catch {
        // ignore if offline
      }
    }

    checkActiveSession();

    // 2. Baca streak harian & rekomendasi dari 3 tryout terakhir (FR-D4)
    try {
      const streakRaw = JSON.parse(localStorage.getItem("unacpns_streak") || '{"count":0}');
      if (streakRaw?.count > 0) setStreakDays(streakRaw.count);

      const raw = localStorage.getItem("unacpns_exam_history");
      if (raw) {
        const hist = JSON.parse(raw);
        if (Array.isArray(hist) && hist.length > 0) {
          setLastScore(hist[0].totalScore ?? null);
          const recent3 = hist.slice(0, 3);
          const topicAgg: Record<string, { subtest: "TWK" | "TIU" | "TKP"; sum: number; count: number }> = {};

          recent3.forEach((h: any) => {
            if (Array.isArray(h.weakestTopics)) {
              h.weakestTopics.forEach((wt: any) => {
                const key = wt.topic;
                if (!topicAgg[key]) {
                  topicAgg[key] = { subtest: wt.subtest || "TIU", sum: 0, count: 0 };
                }
                topicAgg[key].sum += Number(wt.accuracy) || 0;
                topicAgg[key].count += 1;
              });
            }
          });

          const computed = Object.entries(topicAgg)
            .map(([topic, val]) => ({
              topic,
              subtest: val.subtest,
              avgAcc: Math.round(val.sum / val.count),
            }))
            .sort((a, b) => a.avgAcc - b.avgAcc)
            .slice(0, 3);

          if (computed.length > 0) {
            setRecommendations(
              computed.map((c, idx) => ({
                id: `dyn-rec-${idx}`,
                title: `Perkuat ${c.topic} (Akurasi ${c.avgAcc}%)`,
                subtest: c.subtest,
                duration: "5–7 Menit",
                difficulty: c.avgAcc < 50 ? "Prioritas Tinggi" : "Sedang",
                bg: c.subtest === "TWK" ? "bg-twk" : c.subtest === "TIU" ? "bg-tiu" : "bg-tkp",
                border:
                  c.subtest === "TWK"
                    ? "border-[#C8E6C9]"
                    : c.subtest === "TIU"
                    ? "border-[#BBDEFB]"
                    : "border-[#E1BEE7]",
                tagColor:
                  c.subtest === "TWK"
                    ? "text-[#1B5E20] bg-white/70"
                    : c.subtest === "TIU"
                    ? "text-[#0D47A1] bg-white/70"
                    : "text-[#4A148C] bg-white/70",
                href: `/materi/${c.subtest.toLowerCase()}`,
              }))
            );
          }
        }
      }
    } catch {
      // keep defaults
    }
  }, [user]);

  return (
    <div className="flex min-h-screen bg-canvas">
      {/* 1. Tablet Rail & Desktop Left Sidebar */}
      <DesktopSidebar />

      {/* 2. Main Scrollable Container */}
      <div className="flex-1 flex flex-col min-w-0 pb-28 md:pb-12">
        <TopBar />

        <main className="max-w-4xl w-full mx-auto px-4 sm:px-6 py-4 space-y-6">
          {/* Disclaimer Latihan Tidak Resmi + Streak Harian (UNACPNS_SPEC §1 & §3 P1) */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 rounded-2xl bg-surface border border-subtle shadow-soft text-xs">
            <div className="flex items-center gap-2 text-muted">
              <span className="font-bold text-ink">Latihan Tidak Resmi</span>
              <span>·</span>
              <a
                href="https://sscasn.bkn.go.id/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-una-orange font-semibold hover:underline"
              >
                <span>Portal Resmi SSCASN</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-una-orange-soft text-una-orange font-extrabold text-[11px]">
              <Flame className="w-3.5 h-3.5 fill-current" />
              <span>{streakDays > 0 ? `${streakDays} Hari Streak` : "Mulai Streak Hari Ini!"}</span>
            </div>
          </div>

          {/* Compact Countdown & Score Strip untuk Mobile/Tablet (FR-D3) */}
          <section className="grid grid-cols-2 gap-3 xl:hidden" aria-label="Ringkasan Target">
            <div className="p-3.5 rounded-2xl bg-surface border border-subtle shadow-soft flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-una-orange-soft text-una-orange flex items-center justify-center shrink-0">
                <Calendar className="w-4 h-4" />
              </div>
              <div>
                <span className="block font-mono font-extrabold text-base text-ink leading-none">
                  {daysRemaining} Hari
                </span>
                <span className="text-[11px] text-muted">Menuju Tes SKD</span>
              </div>
            </div>
            <div className="p-3.5 rounded-2xl bg-surface border border-subtle shadow-soft flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <TrendingUp className="w-4 h-4" />
              </div>
              <div>
                <span className="block font-mono font-extrabold text-base text-ink leading-none">
                  {lastScore !== null ? `${lastScore}` : "—"}{" "}
                  <span className="text-xs font-normal text-muted">/ {profile?.target_score || 450}</span>
                </span>
                <span className="text-[11px] text-muted">Skor vs Target</span>
              </div>
            </div>
          </section>

          {/* Section 1: AI Buddy Banner with 3D Mascot */}
          <section aria-label="UnaBot AI Buddy">
            <AiBuddyBanner />
          </section>

          {/* Section 2: Hero CAT Card */}
          <section aria-label="Simulasi CAT Utama">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg sm:text-xl font-extrabold text-ink tracking-tight">
                Simulasi CAT SKD
              </h3>
              <Link
                href="/tryout"
                className="text-xs sm:text-sm font-bold text-una-orange hover:underline flex items-center"
              >
                <span>Lihat semua</span>
                <ChevronRight className="w-4 h-4 ml-0.5" />
              </Link>
            </div>
            <HeroCatCard
              activeSessionId={activeSessionId}
              remainingMinutes={remainingMinutes}
            />
          </section>

          {/* Banner Cepat Mode Seru (Terpisah dari Simulasi CAT Polos) */}
          <section aria-label="Mode Seru">
            <Link
              href="/mode-seru"
              className="flex items-center justify-between gap-4 p-4 sm:p-5 rounded-card bg-tryout border border-[#FFECB3] shadow-soft hover:-translate-y-0.5 transition-all group"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-una-orange text-white flex items-center justify-center shadow-glow shrink-0">
                  <Gamepad2 className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#8A4B00]">
                    Mode Seru · Belajar Anti-Bosan
                  </span>
                  <h4 className="font-extrabold text-sm sm:text-base text-ink group-hover:text-una-orange transition-colors">
                    Kartu Geser TWK, Sprint Hitung 60 Detik, Cerita Kantor &amp; Boss Fight
                  </h4>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-ink group-hover:text-una-orange shrink-0" />
            </Link>
          </section>

          {/* Section 3: "Dibuat Untukmu" */}
          <section aria-label="Rekomendasi Latihan">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-lg sm:text-xl font-extrabold text-ink tracking-tight">
                  Dibuat untukmu
                </h3>
                <p className="text-xs text-muted">
                  Berdasarkan evaluasi topik terlemah dari 3 tryout terakhir
                </p>
              </div>
              <Link
                href="/materi"
                className="text-xs sm:text-sm font-bold text-una-orange hover:underline flex items-center"
              >
                <span>Lihat semua</span>
                <ChevronRight className="w-4 h-4 ml-0.5" />
              </Link>
            </div>

            <div className="space-y-3">
              {recommendations.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`block p-4 sm:p-5 rounded-card card-texture border ${item.bg} ${item.border} shadow-soft hover:-translate-y-0.5 transition-all group`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${item.tagColor}`}
                      >
                        {item.subtest}
                      </span>
                      <span className="flex items-center gap-1 text-[11px] text-muted font-medium">
                        <Clock className="w-3 h-3" />
                        {item.duration}
                      </span>
                    </div>
                    <span className="text-[11px] font-bold text-ink/70 bg-white/50 px-2 py-0.5 rounded-full">
                      {item.difficulty}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-sm sm:text-base text-ink group-hover:text-una-orange transition-colors">
                      {item.title}
                    </h4>
                    <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-ink shrink-0 ml-3 shadow-sm group-hover:bg-una-orange group-hover:text-white transition-all">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </main>
      </div>

      {/* 3. Desktop Right Panel */}
      <DesktopRightPanel />

      {/* 4. Mobile Floating Bottom Dock */}
      <FloatingBottomDock />
    </div>
  );
}
