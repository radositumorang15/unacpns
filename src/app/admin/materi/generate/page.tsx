"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Sparkles, CheckCircle2, DollarSign, FileText, Loader2 } from "lucide-react";

export default function AdminMateriGeneratePage() {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [subtest, setSubtest] = useState("TIU");
  const [topicTitle, setTopicTitle] = useState("Silogisme & Penarikan Kesimpulan");
  const [depth, setDepth] = useState("HOTS");
  const [selectedBlocks, setSelectedBlocks] = useState<string[]>([
    "concept",
    "formula",
    "trick",
    "example",
    "quiz",
    "flashcards",
  ]);
  const [sourceRef, setSourceRef] = useState("KepmenPAN-RB 321/2024 & Kisi-kisi Resmi BKN");
  const [licenseConfirmed, setLicenseConfirmed] = useState(false);
  const [outline, setOutline] = useState(
    "1. Konsep Kuantor Universal & Eksistensial\n2. Rumus Modus Ponens, Tollens, dan Silogisme\n3. Trik Eliminasi 10 Detik\n4. 3 Contoh Soal HOTS Berlangkah\n5. Kuis Mikro 5 Soal + 10 Flashcard"
  );
  const [generating, setGenerating] = useState(false);
  const [doneMessage, setDoneMessage] = useState<string | null>(null);

  const toggleBlock = (b: string) => {
    setSelectedBlocks((prev) => (prev.includes(b) ? prev.filter((x) => x !== b) : [...prev, b]));
  };

  const estimatedTokens = selectedBlocks.length * 950 + 1200;
  const estimatedCostUsd = ((estimatedTokens / 1_000_000) * 0.35).toFixed(4);

  const handleStartGenerate = async () => {
    setGenerating(true);
    setDoneMessage(null);
    setTimeout(() => {
      setGenerating(false);
      setDoneMessage(
        `Draf materi "${topicTitle}" (${subtest} · ${depth}) berhasil dibuat (~${estimatedTokens} token / $${estimatedCostUsd}) dan masuk antrean Review Editor.`
      );
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 p-6">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-zinc-200">
          <div className="flex items-center gap-3">
            <Link
              href="/admin/materi"
              className="w-9 h-9 rounded-lg bg-white border border-zinc-200 flex items-center justify-center hover:bg-zinc-100"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div>
              <h1 className="text-xl font-extrabold text-zinc-900">
                Wizard Generator Materi (Gemini API)
              </h1>
              <p className="text-xs text-zinc-500">
                AI menyusun draf terstruktur berbasis sumber; manusia mereview sebelum terbit (PRD §17.4).
              </p>
            </div>
          </div>
          <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-mono font-bold flex items-center gap-1">
            <DollarSign className="w-3.5 h-3.5" /> Est. ${estimatedCostUsd}
          </span>
        </div>

        {/* 4-Step Tabs */}
        <div className="grid grid-cols-4 gap-2">
          {[
            { s: 1, label: "1. Cakupan" },
            { s: 2, label: "2. Sumber" },
            { s: 3, label: "3. Outline" },
            { s: 4, label: "4. Konfirmasi" },
          ].map((t) => (
            <button
              key={t.s}
              onClick={() => setStep(t.s as 1 | 2 | 3 | 4)}
              className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all ${
                step === t.s
                  ? "bg-una-orange text-white border-una-orange"
                  : "bg-white text-zinc-600 border-zinc-200 hover:bg-zinc-100"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {doneMessage && (
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs font-bold flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{doneMessage}</span>
            </div>
            <Link
              href="/admin/materi/M01-1A/review"
              className="px-3 py-1.5 rounded-lg bg-emerald-700 text-white text-[11px] shrink-0"
            >
              Buka Layar Review →
            </Link>
          </div>
        )}

        <div className="bg-white rounded-xl border border-zinc-200 p-6 shadow-sm space-y-5">
          {step === 1 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold mb-1">Subtes</label>
                  <select
                    value={subtest}
                    onChange={(e) => setSubtest(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg border border-zinc-200 text-xs font-semibold"
                  >
                    <option value="TWK">TWK</option>
                    <option value="TIU">TIU</option>
                    <option value="TKP">TKP</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold mb-1">Tingkat Kedalaman</label>
                  <select
                    value={depth}
                    onChange={(e) => setDepth(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg border border-zinc-200 text-xs font-semibold"
                  >
                    <option value="Dasar">Dasar</option>
                    <option value="Menengah">Menengah</option>
                    <option value="HOTS">HOTS (Standar BKN)</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">Judul Bab / Topik</label>
                <input
                  type="text"
                  value={topicTitle}
                  onChange={(e) => setTopicTitle(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-zinc-200 text-xs font-semibold"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-2">Jenis Blok Konten</label>
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: "concept", label: "Konsep Dasar" },
                    { id: "formula", label: "Rumus KaTeX" },
                    { id: "trick", label: "Trik 10 Detik" },
                    { id: "mnemonic", label: "Jembatan Keledai" },
                    { id: "example", label: "Contoh Berlangkah" },
                    { id: "quiz", label: "Kuis Mikro (5 Soal)" },
                    { id: "flashcards", label: "10 Flashcard" },
                  ].map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => toggleBlock(b.id)}
                      className={`px-3 py-1.5 rounded-full text-xs font-bold border ${
                        selectedBlocks.includes(b.id)
                          ? "bg-una-orange-soft border-una-orange text-una-orange"
                          : "bg-zinc-50 border-zinc-200 text-zinc-600"
                      }`}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
              </div>
              <button
                onClick={() => setStep(2)}
                className="px-5 py-2.5 rounded-lg bg-zinc-900 text-white text-xs font-bold"
              >
                Lanjut ke Sumber Referensi →
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold mb-1">Sumber Referensi Wajib</label>
                <input
                  type="text"
                  value={sourceRef}
                  onChange={(e) => setSourceRef(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-zinc-200 text-xs"
                />
              </div>
              <label className="flex items-start gap-2.5 p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900 cursor-pointer">
                <input
                  type="checkbox"
                  checked={licenseConfirmed}
                  onChange={(e) => setLicenseConfirmed(e.target.checked)}
                  className="mt-0.5 accent-una-orange"
                />
                <span>
                  Saya menyatakan dokumen/sumber referensi di atas berlisensi sah atau domain publik (regulasi pemerintah/UU) dan tidak melanggar hak cipta.
                </span>
              </label>
              <button
                disabled={!licenseConfirmed}
                onClick={() => setStep(3)}
                className="px-5 py-2.5 rounded-lg bg-zinc-900 text-white text-xs font-bold disabled:opacity-40"
              >
                Lanjut ke Outline →
              </button>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <label className="block text-xs font-bold">Kerangka Outline Bab (dapat diedit)</label>
              <textarea
                rows={7}
                value={outline}
                onChange={(e) => setOutline(e.target.value)}
                className="w-full p-3 rounded-lg border border-zinc-200 text-xs font-mono"
              />
              <button
                onClick={() => setStep(4)}
                className="px-5 py-2.5 rounded-lg bg-zinc-900 text-white text-xs font-bold"
              >
                Lanjut ke Konfirmasi &amp; Estimasi Biaya →
              </button>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200 space-y-2 text-xs">
                <p><strong>Judul:</strong> {topicTitle} ({subtest} · {depth})</p>
                <p><strong>Sumber:</strong> {sourceRef}</p>
                <p><strong>Blok dipilih:</strong> {selectedBlocks.join(", ")}</p>
                <p className="font-mono text-una-orange font-bold">
                  Estimasi: ~{estimatedTokens.toLocaleString("id-ID")} token · ${estimatedCostUsd} USD
                </p>
              </div>
              <button
                onClick={handleStartGenerate}
                disabled={generating}
                className="flex items-center gap-2 px-6 py-3 rounded-lg bg-una-orange hover:bg-una-orange-hover text-white text-xs font-bold shadow-sm disabled:opacity-50"
              >
                {generating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                <span>{generating ? "Menyusun Draf Terstruktur..." : "Mulai Generasi Draf"}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
