"use client";

import { use } from "react";
import Link from "next/link";
import Image from "next/image";
import { TopBar } from "@/components/nav/TopBar";
import { FloatingBottomDock } from "@/components/nav/FloatingBottomDock";
import { DesktopSidebar } from "@/components/nav/DesktopSidebar";
import { DesktopRightPanel } from "@/components/nav/DesktopRightPanel";
import { CURRICULUM_MODULES } from "@/data/curriculumData";
import { ChevronLeft, ChevronRight, BookOpen, Clock } from "lucide-react";

export default function SubtesMateriPage({
  params,
}: {
  params: Promise<{ subtes: string }>;
}) {
  const { subtes } = use(params);
  const normalized = subtes.toUpperCase();
  const modules = CURRICULUM_MODULES.filter(
    (m) => m.subtest.toUpperCase() === normalized
  );

  const meta =
    normalized === "TWK"
      ? {
          title: "Tes Wawasan Kebangsaan (TWK)",
          desc: "Nasionalisme, Integritas, Bela Negara, Pilar Negara, dan Bahasa Indonesia.",
          bg: "bg-twk",
          border: "border-[#C8E6C9]",
          text: "text-[#1B5E20]",
          icon: "/assets/3d/icon-3d-twk.webp",
        }
      : normalized === "TIU"
      ? {
          title: "Tes Intelegensia Umum (TIU)",
          desc: "Kemampuan Verbal, Numerik, Deret, Silogisme, dan Figural.",
          bg: "bg-tiu",
          border: "border-[#BBDEFB]",
          text: "text-[#0D47A1]",
          icon: "/assets/3d/icon-3d-tiu.webp",
        }
      : {
          title: "Tes Karakteristik Pribadi (TKP)",
          desc: "Pelayanan Publik, Jejaring Kerja, Sosial Budaya, TIK, Profesionalisme, dan Anti-Radikalisme.",
          bg: "bg-tkp",
          border: "border-[#E1BEE7]",
          text: "text-[#4A148C]",
          icon: "/assets/3d/icon-3d-tkp.webp",
        };

  return (
    <div className="flex min-h-screen bg-canvas">
      <DesktopSidebar />
      <div className="flex-1 flex flex-col min-w-0 pb-28 md:pb-12">
        <TopBar />
        <main className="max-w-4xl w-full mx-auto px-4 sm:px-6 py-4 space-y-6">
          <Link
            href="/materi"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-muted hover:text-ink"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Kembali ke Beranda Materi</span>
          </Link>

          <div className={`p-6 rounded-hero card-texture border ${meta.bg} ${meta.border} flex items-center justify-between gap-4`}>
            <div>
              <span className={`text-xs font-extrabold uppercase tracking-wider ${meta.text}`}>
                Subtes {normalized}
              </span>
              <h1 className="text-xl sm:text-2xl font-extrabold text-ink mt-1">{meta.title}</h1>
              <p className="text-xs sm:text-sm text-ink/75 mt-1 max-w-xl">{meta.desc}</p>
            </div>
            <div className="relative w-16 h-16 shrink-0">
              <Image src={meta.icon} alt={normalized} fill className="object-contain" />
            </div>
          </div>

          <div className="space-y-3">
            {modules.map((mod) => (
              <Link
                key={mod.id}
                href={`/materi/${normalized.toLowerCase()}/${mod.id.toLowerCase()}`}
                className="block p-5 rounded-card bg-surface border border-subtle shadow-soft hover:border-una-orange transition-all group"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2 py-0.5 rounded-md bg-subtle text-[10px] font-mono font-bold text-ink">
                        {mod.id}
                      </span>
                      <span className="text-xs text-muted flex items-center gap-1">
                        <BookOpen className="w-3.5 h-3.5" />
                        {mod.subtopics.length} Bab
                      </span>
                      <span className="text-xs text-muted flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        ±{mod.subtopics.length * 6} menit
                      </span>
                    </div>
                    <h2 className="font-bold text-base text-ink group-hover:text-una-orange transition-colors">
                      {mod.title}
                    </h2>
                    <p className="text-xs text-muted mt-1 line-clamp-2">{mod.official_syllabus_ref}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted group-hover:text-una-orange shrink-0" />
                </div>
              </Link>
            ))}
          </div>
        </main>
      </div>
      <DesktopRightPanel />
      <FloatingBottomDock />
    </div>
  );
}
