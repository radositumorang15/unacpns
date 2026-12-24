"use client";

import { use } from "react";
import Link from "next/link";
import { TopBar } from "@/components/nav/TopBar";
import { FloatingBottomDock } from "@/components/nav/FloatingBottomDock";
import { DesktopSidebar } from "@/components/nav/DesktopSidebar";
import { DesktopRightPanel } from "@/components/nav/DesktopRightPanel";
import { CURRICULUM_MODULES } from "@/data/curriculumData";
import { ChevronLeft, ChevronRight, Clock, Zap } from "lucide-react";

export default function TopikMateriPage({
  params,
}: {
  params: Promise<{ subtes: string; topik: string }>;
}) {
  const { subtes, topik } = use(params);
  const mod = CURRICULUM_MODULES.find(
    (m) => m.id.toLowerCase() === topik.toLowerCase()
  );

  if (!mod) {
    return (
      <div className="min-h-screen bg-canvas flex flex-col items-center justify-center p-6 text-center">
        <h1 className="text-lg font-extrabold text-ink">Topik tidak ditemukan</h1>
        <Link
          href={`/materi/${subtes}`}
          className="mt-4 px-5 py-2.5 rounded-full bg-una-orange text-white font-bold text-xs"
        >
          Kembali ke Daftar Topik
        </Link>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-canvas">
      <DesktopSidebar />
      <div className="flex-1 flex flex-col min-w-0 pb-28 md:pb-12">
        <TopBar />
        <main className="max-w-4xl w-full mx-auto px-4 sm:px-6 py-4 space-y-6">
          <Link
            href={`/materi/${subtes}`}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-muted hover:text-ink"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Kembali ke Subtes {subtes.toUpperCase()}</span>
          </Link>

          <div className="p-6 rounded-hero bg-surface border border-subtle shadow-soft">
            <span className="px-2.5 py-0.5 rounded-full bg-una-orange-soft text-una-orange text-[11px] font-bold uppercase">
              {mod.subtest} · {mod.id}
            </span>
            <h1 className="text-xl sm:text-2xl font-extrabold text-ink mt-2">{mod.title}</h1>
            <p className="text-xs sm:text-sm text-muted mt-1">{mod.official_syllabus_ref}</p>
          </div>

          <div className="space-y-3">
            {mod.subtopics.map((sub, idx) => (
              <div
                key={sub.sub_id}
                className="p-4 sm:p-5 rounded-card bg-surface border border-subtle shadow-soft flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="w-9 h-9 rounded-xl bg-subtle font-mono font-extrabold text-xs text-ink flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <div className="min-w-0">
                    <h2 className="font-bold text-sm sm:text-base text-ink truncate">
                      {sub.title}
                    </h2>
                    <span className="text-xs text-muted flex items-center gap-1 mt-0.5">
                      <Clock className="w-3 h-3" /> ±6 menit · Kuis mikro{" "}
                      {sub.quiz_questions?.length || 0} soal
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <Link
                    href={`/materi/belajar/${mod.id}/${sub.sub_id}`}
                    className="px-4 py-2 rounded-full bg-una-orange text-white text-xs font-bold shadow-glow hover:bg-una-orange-hover flex items-center gap-1"
                  >
                    <span>Belajar</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Kartu Latihan Topik (DESIGN §11.3) */}
          <div className="p-5 rounded-card bg-tryout border border-[#FFE082] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-una-orange text-white flex items-center justify-center shrink-0">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-sm text-ink">Kuis Drill Topik {mod.subtest} (15 Soal · 12 Menit)</h3>
                <p className="text-xs text-ink/75">Uji ketajamanmu khusus subtes {mod.subtest} dalam mode drill cepat.</p>
              </div>
            </div>
            <Link
              href={`/ujian/start?pkg=11111111-1111-1111-1111-111111111111&subtest=${mod.subtest}&mode=drill`}
              className="px-5 py-2.5 rounded-full bg-zinc-900 text-white text-xs font-bold hover:bg-zinc-800 shrink-0"
            >
              Latihan topik ini
            </Link>
          </div>
        </main>
      </div>
      <DesktopRightPanel />
      <FloatingBottomDock />
    </div>
  );
}
