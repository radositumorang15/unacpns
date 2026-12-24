"use client";

import { useState, use } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, AlertTriangle, ShieldCheck, Save } from "lucide-react";
import { QuestionContentRenderer } from "@/components/ui/QuestionContentRenderer";
import { CURRICULUM_MODULES } from "@/data/curriculumData";

export default function AdminMateriReviewPage({
  params,
}: {
  params: Promise<{ bab: string }>;
}) {
  const { bab } = use(params);
  const decodedBab = decodeURIComponent(bab);
  const foundSub = CURRICULUM_MODULES.flatMap((m) => m.subtopics).find(
    (s) => s.sub_id.toLowerCase() === decodedBab.toLowerCase()
  );

  const [blocks, setBlocks] = useState([
    {
      id: "b1",
      type: "concept",
      label: "Konsep Dasar",
      status: "verified" as "verified" | "pending" | "mismatch",
      content:
        foundSub?.summary ||
        "Ringkasan konsep utama sesuai kisi-kisi resmi SKD CPNS KepmenPAN-RB 321/2024.",
    },
    {
      id: "b2",
      type: "trick",
      label: "Trik 10 Detik",
      status: "pending" as "verified" | "pending" | "mismatch",
      content:
        foundSub?.quick_tip ||
        "Identifikasi kata kunci inti pada premis lalu eliminasi 2 opsi yang bertentangan.",
    },
  ]);

  const [activeIdx, setActiveIdx] = useState(0);
  const [published, setPublished] = useState(false);

  const activeBlock = blocks[activeIdx];

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 p-6">
      <div className="max-w-7xl mx-auto space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-zinc-200">
          <div className="flex items-center gap-3">
            <Link
              href="/admin/materi"
              className="w-9 h-9 rounded-lg bg-white border border-zinc-200 flex items-center justify-center hover:bg-zinc-100"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div>
              <h1 className="text-lg font-extrabold text-zinc-900">
                Review Materi: {foundSub?.title || decodedBab}
              </h1>
              <p className="text-xs text-zinc-500">
                3 Kolom: Daftar Blok · Editor &amp; Pratinjau · Verifikasi Klaim &amp; Sumber (DESIGN §11.8)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setPublished(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
            >
              <Save className="w-4 h-4" />
              <span>Setujui &amp; Terbitkan</span>
            </button>
          </div>
        </div>

        {published && (
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            <span>Materi telah diverifikasi reviewer dan diterbitkan dengan lencana &ldquo;Dibantu AI, diverifikasi editor&rdquo;.</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Kolom 1: Daftar Blok */}
          <div className="lg:col-span-3 bg-white rounded-xl border border-zinc-200 p-4 space-y-2">
            <h2 className="text-xs font-extrabold uppercase text-zinc-500 mb-2">Daftar Blok</h2>
            {blocks.map((b, idx) => (
              <button
                key={b.id}
                onClick={() => setActiveIdx(idx)}
                className={`w-full p-3 rounded-lg border text-left text-xs font-bold flex items-center justify-between ${
                  idx === activeIdx
                    ? "bg-una-orange-soft border-una-orange text-una-orange"
                    : "bg-zinc-50 border-zinc-200 text-zinc-700"
                }`}
              >
                <span>{b.label}</span>
                {b.status === "verified" ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                ) : (
                  <AlertTriangle className="w-4 h-4 text-amber-500" />
                )}
              </button>
            ))}
          </div>

          {/* Kolom 2: Editor + Live Preview */}
          <div className="lg:col-span-6 bg-white rounded-xl border border-zinc-200 p-4 space-y-4">
            <h2 className="text-xs font-extrabold uppercase text-zinc-500">
              Editor Markdown + KaTeX ({activeBlock.label})
            </h2>
            <textarea
              rows={7}
              value={activeBlock.content}
              onChange={(e) => {
                const val = e.target.value;
                setBlocks((prev) =>
                  prev.map((b, i) => (i === activeIdx ? { ...b, content: val } : b))
                );
              }}
              className="w-full p-3 rounded-lg border border-zinc-200 text-xs font-mono"
            />
            <div className="p-4 rounded-xl bg-canvas border border-subtle">
              <span className="text-[10px] font-bold uppercase text-muted block mb-2">
                Pratinjau Ruang Baca
              </span>
              <QuestionContentRenderer content={activeBlock.content} fontSize="sm" />
            </div>
          </div>

          {/* Kolom 3: Panel Verifikasi & Sumber */}
          <div className="lg:col-span-3 bg-white rounded-xl border border-zinc-200 p-4 space-y-3">
            <h2 className="text-xs font-extrabold uppercase text-zinc-500 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" /> Verifikasi Klaim
            </h2>
            <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-[11px] text-emerald-900">
              Sumber cocok: <strong>KepmenPAN-RB 321/2024</strong>
            </div>
            <button
              onClick={() =>
                setBlocks((prev) =>
                  prev.map((b, i) => (i === activeIdx ? { ...b, status: "verified" } : b))
                )
              }
              className="w-full py-2 rounded-lg bg-zinc-900 text-white text-xs font-bold hover:bg-zinc-800"
            >
              Tandai Blok Terverifikasi ✓
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
