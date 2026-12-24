"use client";

import { useState, useEffect, use } from "react";
import Link from "next/link";
import { ArrowLeft, Check, X, AlertTriangle, FileText } from "lucide-react";

interface DraftItem {
  id: string;
  number: number;
  subtest: "TWK" | "TIU" | "TKP";
  body: string;
  confidence: number;
  issues: string[];
  state: "ready" | "needs_review" | "accepted" | "rejected";
}

export default function AdminImporReviewPage({
  params,
}: {
  params: Promise<{ jobId: string }>;
}) {
  const { jobId } = use(params);
  const [drafts, setDrafts] = useState<DraftItem[]>([
    {
      id: "d-1",
      number: 1,
      subtest: "TWK",
      body: "Pasal 30 ayat (1) UUD NRI 1945 menegaskan bahwa tiap-tiap warga negara berhak dan wajib ikut serta dalam usaha pertahanan dan keamanan negara.",
      confidence: 0.96,
      issues: [],
      state: "ready",
    },
    {
      id: "d-2",
      number: 2,
      subtest: "TIU",
      body: "Tentukan angka selanjutnya dari deret: 2, 6, 12, 20, 30, ...",
      confidence: 0.84,
      issues: ["Periksa rumus pangkat / selisih bertingkat"],
      state: "needs_review",
    },
  ]);
  const [activeIdx, setActiveIdx] = useState(0);

  const updateState = (idx: number, nextState: "accepted" | "rejected") => {
    setDrafts((prev) => prev.map((d, i) => (i === idx ? { ...d, state: nextState } : d)));
    if (idx < drafts.length - 1) setActiveIdx(idx + 1);
  };

  // Pintasan keyboard J/K pindah draf, Enter terima, X buang (DESIGN §10)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.tagName === "TEXTAREA" || (e.target as HTMLElement)?.tagName === "INPUT") {
        return;
      }
      const k = e.key.toUpperCase();
      if (k === "J") setActiveIdx((i) => Math.min(drafts.length - 1, i + 1));
      else if (k === "K") setActiveIdx((i) => Math.max(0, i - 1));
      else if (e.key === "Enter") updateState(activeIdx, "accepted");
      else if (k === "X") updateState(activeIdx, "rejected");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIdx, drafts.length]);

  const current = drafts[activeIdx];

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 p-6">
      <div className="max-w-7xl mx-auto space-y-5">
        <div className="flex items-center justify-between pb-4 border-b border-zinc-200">
          <div className="flex items-center gap-3">
            <Link
              href="/admin/impor"
              className="w-9 h-9 rounded-lg bg-white border border-zinc-200 flex items-center justify-center hover:bg-zinc-100"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div>
              <h1 className="text-lg font-extrabold">Review Impor PDF · Job {jobId}</h1>
              <p className="text-xs text-zinc-500">
                Pintasan: <kbd className="px-1 bg-zinc-200 rounded">J</kbd>/<kbd className="px-1 bg-zinc-200 rounded">K</kbd> pindah · <kbd className="px-1 bg-zinc-200 rounded">Enter</kbd> terima · <kbd className="px-1 bg-zinc-200 rounded">X</kbd> buang
              </p>
            </div>
          </div>
          <span className="text-xs font-mono font-bold text-zinc-600">
            Draf {activeIdx + 1} / {drafts.length}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Panel Kiri: Pratinjau Area PDF */}
          <div className="bg-white rounded-xl border border-zinc-200 p-5 flex flex-col justify-between min-h-[420px]">
            <div className="flex items-center justify-between pb-3 border-b border-zinc-200">
              <span className="text-xs font-bold flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-una-orange" /> Dokumen PDF Sumber
              </span>
              <span className="text-[11px] font-mono text-zinc-500">Sorotan Soal #{current?.number}</span>
            </div>
            <div className="my-auto p-6 rounded-xl bg-amber-50/70 border-2 border-dashed border-amber-300 text-sm text-zinc-800 leading-relaxed">
              {current?.body}
            </div>
            <p className="text-[11px] text-zinc-500">
              Area teks sumber disorot otomatis sesuai nomor soal aktif.
            </p>
          </div>

          {/* Panel Kanan: Form Draf & Aksi */}
          {current && (
            <div className="bg-white rounded-xl border border-zinc-200 p-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-full bg-zinc-100 text-xs font-bold">
                  {current.subtest} · No. {current.number}
                </span>
                <span
                  className={`px-2.5 py-1 rounded-full text-xs font-mono font-bold ${
                    current.confidence >= 0.9
                      ? "bg-emerald-100 text-emerald-800"
                      : current.confidence >= 0.7
                      ? "bg-amber-100 text-amber-800"
                      : "bg-rose-100 text-rose-800"
                  }`}
                >
                  Confidence {(current.confidence * 100).toFixed(0)}%
                </span>
              </div>

              {current.issues.length > 0 && (
                <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{current.issues.join("; ")}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold mb-1">Teks Soal</label>
                <textarea
                  rows={5}
                  value={current.body}
                  onChange={(e) => {
                    const val = e.target.value;
                    setDrafts((prev) =>
                      prev.map((d, i) => (i === activeIdx ? { ...d, body: val } : d))
                    );
                  }}
                  className="w-full p-3 rounded-lg border border-zinc-200 text-xs"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <button
                  onClick={() => updateState(activeIdx, "accepted")}
                  className="flex-1 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-1.5"
                >
                  <Check className="w-4 h-4" /> Terima (Enter)
                </button>
                <button
                  onClick={() => updateState(activeIdx, "rejected")}
                  className="flex-1 py-2.5 rounded-lg bg-rose-100 hover:bg-rose-200 text-rose-800 text-xs font-bold flex items-center justify-center gap-1.5"
                >
                  <X className="w-4 h-4" /> Buang (X)
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
