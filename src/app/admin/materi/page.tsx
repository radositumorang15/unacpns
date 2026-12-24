"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { CURRICULUM_MODULES } from "@/data/curriculumData";
import { BookOpen, Sparkles, Search, CheckCircle2, Clock, Eye } from "lucide-react";

export default function AdminMateriPage() {
  const [subtestFilter, setSubtestFilter] = useState("ALL");
  const [search, setSearch] = useState("");

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return CURRICULUM_MODULES.flatMap((mod) =>
      mod.subtopics.map((sub) => ({
        moduleId: mod.id,
        moduleTitle: mod.title,
        subtest: mod.subtest,
        babId: sub.sub_id,
        title: sub.title,
        status: "published" as const,
        version: 1,
        quizCount: sub.quiz_questions?.length || 0,
      }))
    ).filter((r) => {
      if (subtestFilter !== "ALL" && r.subtest !== subtestFilter) return false;
      if (q && !`${r.title} ${r.moduleTitle} ${r.babId}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [subtestFilter, search]);

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-zinc-200">
          <div>
            <h1 className="text-xl font-extrabold text-zinc-900 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-una-orange" />
              <span>Manajemen Materi Belajar (CMS)</span>
            </h1>
            <p className="text-xs text-zinc-500 mt-0.5">
              Pohon kurikulum Subtes → Topik → Bab, status publikasi, versi, dan review editor.
            </p>
          </div>
          <Link
            href="/admin/materi/generate"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-una-orange hover:bg-una-orange-hover text-white text-xs font-bold shadow-sm"
          >
            <Sparkles className="w-4 h-4" />
            <span>Generate Materi (Gemini AI)</span>
          </Link>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-1.5">
            {["ALL", "TWK", "TIU", "TKP"].map((s) => (
              <button
                key={s}
                onClick={() => setSubtestFilter(s)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold ${
                  subtestFilter === s
                    ? "bg-una-orange text-white"
                    : "bg-white border border-zinc-200 text-zinc-600 hover:text-zinc-900"
                }`}
              >
                {s === "ALL" ? "Semua Subtes" : s}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari bab atau modul..."
              className="w-full h-9 pl-9 pr-3 rounded-lg bg-white border border-zinc-200 text-xs"
            />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-zinc-200 shadow-sm overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-zinc-100/80 text-zinc-600 uppercase text-[11px] font-bold">
              <tr>
                <th className="px-4 py-3">Kode</th>
                <th className="px-4 py-3">Subtes</th>
                <th className="px-4 py-3">Judul Bab &amp; Topik</th>
                <th className="px-4 py-3">Kuis Mikro</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200">
              {rows.map((row) => (
                <tr key={row.babId} className="hover:bg-zinc-50">
                  <td className="px-4 py-3 font-mono font-bold text-zinc-700">{row.babId}</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-0.5 rounded bg-zinc-100 font-bold text-[10px]">
                      {row.subtest}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-bold text-zinc-900">{row.title}</p>
                    <p className="text-[11px] text-zinc-500">{row.moduleTitle}</p>
                  </td>
                  <td className="px-4 py-3 font-mono">{row.quizCount} soal</td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                      <CheckCircle2 className="w-3 h-3" /> Terbit (v{row.version})
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link
                      href={`/admin/materi/${encodeURIComponent(row.babId)}/review`}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-zinc-900 text-white text-[11px] font-bold hover:bg-zinc-800"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Review</span>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
