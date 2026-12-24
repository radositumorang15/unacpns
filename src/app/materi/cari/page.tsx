"use client";

import { useState, useMemo, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { TopBar } from "@/components/nav/TopBar";
import { FloatingBottomDock } from "@/components/nav/FloatingBottomDock";
import { DesktopSidebar } from "@/components/nav/DesktopSidebar";
import { DesktopRightPanel } from "@/components/nav/DesktopRightPanel";
import { CURRICULUM_MODULES } from "@/data/curriculumData";
import { Search, ChevronLeft, BookOpen, ArrowRight } from "lucide-react";

function CariMateriContent() {
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [subtestFilter, setSubtestFilter] = useState<string>("ALL");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list: {
      moduleId: string;
      subId: string;
      subtest: string;
      moduleTitle: string;
      subTitle: string;
      snippet: string;
    }[] = [];

    CURRICULUM_MODULES.forEach((mod) => {
      if (subtestFilter !== "ALL" && mod.subtest !== subtestFilter) return;
      mod.subtopics.forEach((sub) => {
        const hay = `${mod.title} ${mod.official_syllabus_ref} ${sub.title} ${sub.summary || ""}`.toLowerCase();
        if (!q || hay.includes(q)) {
          list.push({
            moduleId: mod.id,
            subId: sub.sub_id,
            subtest: mod.subtest,
            moduleTitle: mod.title,
            subTitle: sub.title,
            snippet: (sub.summary || mod.official_syllabus_ref || "").slice(0, 140),
          });
        }
      });
    });

    return list;
  }, [query, subtestFilter]);

  return (
    <div className="flex min-h-screen bg-canvas">
      <DesktopSidebar />
      <div className="flex-1 flex flex-col min-w-0 pb-28 md:pb-12">
        <TopBar />
        <main className="max-w-4xl w-full mx-auto px-4 sm:px-6 py-4 space-y-5">
          <Link
            href="/materi"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-muted hover:text-ink"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Kembali ke Materi</span>
          </Link>

          <h1 className="text-2xl font-extrabold text-ink">
            Cari <span className="text-una-orange">Materi &amp; Rumus</span>
          </h1>

          <div className="relative">
            <Search className="w-4 h-4 text-muted absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari pasal UUD 1945, silogisme, deret angka, atau pelayanan publik..."
              className="w-full h-12 pl-11 pr-4 rounded-full bg-surface border border-subtle shadow-soft text-sm text-ink focus:outline-none focus:ring-2 focus:ring-una-orange/30"
              autoFocus
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {["ALL", "TWK", "TIU", "TKP"].map((s) => (
              <button
                key={s}
                onClick={() => setSubtestFilter(s)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold ${
                  subtestFilter === s
                    ? "bg-una-orange text-white"
                    : "bg-surface border border-subtle text-muted hover:text-ink"
                }`}
              >
                {s === "ALL" ? "Semua Subtes" : s}
              </button>
            ))}
          </div>

          <p className="text-xs text-muted">
            Ditemukan <strong>{results.length}</strong> bab materi
          </p>

          <div className="space-y-3">
            {results.slice(0, 40).map((item) => (
              <Link
                key={`${item.moduleId}-${item.subId}`}
                href={`/materi/belajar/${item.moduleId}/${item.subId}`}
                className="block p-4 rounded-card bg-surface border border-subtle shadow-soft hover:border-una-orange transition-all group"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2 py-0.5 rounded-full bg-una-orange-soft text-una-orange text-[10px] font-extrabold">
                        {item.subtest}
                      </span>
                      <span className="text-[11px] text-muted">{item.moduleTitle}</span>
                    </div>
                    <h2 className="font-bold text-sm sm:text-base text-ink group-hover:text-una-orange">
                      {item.subTitle}
                    </h2>
                    <p className="text-xs text-muted mt-1 line-clamp-2">{item.snippet}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-muted group-hover:text-una-orange shrink-0" />
                </div>
              </Link>
            ))}

            {results.length === 0 && (
              <div className="p-8 rounded-card bg-surface border border-subtle text-center space-y-2">
                <BookOpen className="w-8 h-8 text-muted mx-auto" />
                <p className="font-bold text-sm text-ink">Tidak ada hasil untuk &ldquo;{query}&rdquo;</p>
                <p className="text-xs text-muted">Coba kata kunci lain seperti Pancasila, Silogisme, Deret, atau BerAKHLAK.</p>
              </div>
            )}
          </div>
        </main>
      </div>
      <DesktopRightPanel />
      <FloatingBottomDock />
    </div>
  );
}

export default function CariMateriPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-canvas" />}>
      <CariMateriContent />
    </Suspense>
  );
}
