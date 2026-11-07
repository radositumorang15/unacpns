"use client";

import Link from "next/link";
import { TopBar } from "@/components/nav/TopBar";
import { FloatingBottomDock } from "@/components/nav/FloatingBottomDock";
import { DesktopSidebar } from "@/components/nav/DesktopSidebar";
import { DesktopRightPanel } from "@/components/nav/DesktopRightPanel";
import { AiBuddyBanner } from "@/components/cards/AiBuddyBanner";
import { HeroCatCard } from "@/components/cards/HeroCatCard";
import { ArrowRight, ChevronRight, BookOpen, Clock, Sparkles } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen bg-canvas">
      {/* 1. Desktop Left Sidebar */}
      <DesktopSidebar />

      {/* 2. Main Scrollable Container */}
      <div className="flex-1 flex flex-col min-w-0 pb-28 md:pb-12">
        <TopBar />

        <main className="max-w-4xl w-full mx-auto px-4 sm:px-6 py-4 space-y-6">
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
            <HeroCatCard />
          </section>

          {/* Section 3: "Dibuat Untukmu" (Rekomendasi Latihan Berbasis Kelemahan) */}
          <section aria-label="Rekomendasi Latihan">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-lg sm:text-xl font-extrabold text-ink tracking-tight">
                  Dibuat untukmu
                </h3>
                <p className="text-xs text-muted">
                  Berdasarkan evaluasi topik terlemah dari tryout terakhir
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
              {[
                {
                  id: "rec-1",
                  title: "Trik Cepat Persen & Perbandingan Senilai",
                  subtest: "TIU",
                  duration: "5 Menit Baca",
                  difficulty: "Sedang",
                  bg: "bg-tiu",
                  border: "border-[#BBDEFB]",
                  tagColor: "text-[#0D47A1] bg-white/70",
                  href: "/materi/belajar/M09/M09-1A",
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
                  href: "/materi/belajar/M02/M02-1A",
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
                  href: "/materi/belajar/M16/M16-1A",
                },
              ].map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`block p-4 sm:p-5 rounded-card card-texture border ${item.bg} ${item.border} shadow-soft hover:-translate-y-0.5 transition-all group`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${item.tagColor}`}>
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

