"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FileText,
  Save,
  CheckCircle2,
  AlertTriangle,
  ArrowLeft,
  Eye,
  Plus,
} from "lucide-react";
import { SubtestType } from "@/types/database";

export default function AdminSoalPage() {
  const [subtest, setSubtest] = useState<SubtestType>("TWK");
  const [bodyMd, setBodyMd] = useState(
    "Pasal 27 ayat (3) UUD NRI 1945 menyatakan bahwa setiap warga negara berhak dan wajib ikut serta dalam upaya..."
  );
  const [options, setOptions] = useState([
    { label: "A", text: "Pertahanan dan keamanan negara", weight: 0 },
    { label: "B", text: "Pembelaan negara", weight: 5 },
    { label: "C", text: "Pendidikan nasional", weight: 0 },
    { label: "D", text: "Kesejahteraan sosial", weight: 0 },
    { label: "E", text: "Perekonomian nasional", weight: 0 },
  ]);
  const [explanation, setExplanation] = useState(
    "Bunyi Pasal 27 ayat (3) UUD 1945: Setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara."
  );
  const [topicId, setTopicId] = useState(1);
  const [saving, setSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  // Ubah Kunci TWK / TIU (1 Kunci = 5, lainnya = 0)
  const handleSelectKeySingle = (index: number) => {
    setOptions((prev) =>
      prev.map((opt, i) => ({
        ...opt,
        weight: i === index ? 5 : 0,
      }))
    );
  };

  // Ubah Bobot TKP (1-5)
  const handleTkpWeightChange = (index: number, weight: number) => {
    setOptions((prev) =>
      prev.map((opt, i) => (i === index ? { ...opt, weight } : opt))
    );
  };

  const handleSave = async () => {
    setSaving(true);
    setSaveError(null);

    try {
      const res = await fetch("/api/admin/questions/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subtest,
          topicId,
          bodyMd,
          options: options.map((o) => ({ label: o.label, body_md: o.text, weight: o.weight })),
          explanationMd: explanation,
          shortcutMd: "Trik Cepat: Baca kalimat inti dan eliminasi opsi yang tidak relevan.",
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setSaveError(data.error || "Gagal menyimpan soal.");
      } else {
        setSavedSuccess(true);
        setTimeout(() => setSavedSuccess(false), 4000);
      }
    } catch (err: any) {
      setSaveError(err.message || "Gagal menghubungi server.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 p-6">
      {/* Top Header */}
      <div className="max-w-7xl mx-auto flex items-center justify-between pb-4 border-b border-zinc-200 mb-6">
        <div className="flex items-center gap-3">
          <Link
            href="/admin"
            className="w-9 h-9 rounded-lg bg-white border border-zinc-200 flex items-center justify-center hover:bg-zinc-100 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-xl font-extrabold text-zinc-900">
              Editor Bank Soal Manual
            </h1>
            <p className="text-xs text-zinc-500">
              Input soal, 5 opsi A-E, penyetel bobot jawaban, dan pratinjau langsung.
            </p>
          </div>
        </div>

        <button
          onClick={handleSave}
          className="flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-una-orange text-white font-bold text-xs hover:bg-una-orange-hover shadow-sm transition-all"
        >
          <Save className="w-4 h-4" />
          <span>Simpan ke Bank Soal</span>
        </button>
      </div>

      {savedSuccess && (
        <div className="max-w-7xl mx-auto mb-4 p-3 bg-emerald-50 border border-emerald-300 rounded-lg text-emerald-800 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>Soal berhasil divalidasi dan disimpan ke tabel terenkripsi!</span>
        </div>
      )}

      {/* Main Two-Column Layout (Form di Kiri, Live Preview di Kanan) */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Kolom Kiri: Form Editor */}
        <div className="bg-white rounded-xl border border-zinc-200 p-6 shadow-sm space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1">
                Subtes Ujian
              </label>
              <select
                value={subtest}
                onChange={(e) => {
                  const s = e.target.value as SubtestType;
                  setSubtest(s);
                  if (s === "TKP") {
                    setOptions((prev) =>
                      prev.map((opt, i) => ({ ...opt, weight: 5 - i }))
                    );
                  } else {
                    handleSelectKeySingle(0);
                  }
                }}
                className="w-full h-10 px-3 rounded-lg border border-zinc-200 bg-zinc-50 text-xs font-bold text-zinc-800 focus:outline-none"
              >
                <option value="TWK">TWK (Tes Wawasan Kebangsaan)</option>
                <option value="TIU">TIU (Tes Inteligensia Umum)</option>
                <option value="TKP">TKP (Tes Karakteristik Pribadi)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1">
                Tingkat Kesulitan
              </label>
              <select className="w-full h-10 px-3 rounded-lg border border-zinc-200 bg-zinc-50 text-xs font-bold text-zinc-800 focus:outline-none">
                <option>Sedang (Level 3)</option>
                <option>Mudah (Level 1-2)</option>
                <option>HOTS / Sulit (Level 4-5)</option>
              </select>
            </div>
          </div>

          {/* Teks Soal */}
          <div>
            <label className="block text-xs font-bold text-zinc-700 mb-1">
              Teks Soal (Markdown + KaTeX didukung)
            </label>
            <textarea
              rows={4}
              value={bodyMd}
              onChange={(e) => setBodyMd(e.target.value)}
              className="w-full p-3 rounded-lg border border-zinc-200 bg-zinc-50 text-xs text-zinc-900 focus:outline-none focus:ring-1 focus:ring-una-orange font-mono"
            />
          </div>

          {/* 5 Opsi & Penyetel Bobot */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-xs font-bold text-zinc-700">
                Pilihan Opsi A - E & Bobot
              </label>
              <span className="text-[11px] text-zinc-500">
                {subtest === "TKP"
                  ? "Atur bobot 1 - 5 per opsi"
                  : "Pilih 1 kunci (Bobot 5, lainnya 0)"}
              </span>
            </div>

            <div className="space-y-2.5">
              {options.map((opt, i) => (
                <div key={opt.label} className="flex items-center gap-2">
                  <span className="w-7 h-7 rounded-lg bg-zinc-100 flex items-center justify-center font-bold text-xs shrink-0">
                    {opt.label}
                  </span>
                  <input
                    type="text"
                    value={opt.text}
                    onChange={(e) => {
                      const val = e.target.value;
                      setOptions((prev) =>
                        prev.map((o, idx) => (idx === i ? { ...o, text: val } : o))
                      );
                    }}
                    className="flex-1 h-9 px-3 rounded-lg border border-zinc-200 text-xs focus:outline-none"
                  />

                  {/* Bobot Selector */}
                  {subtest === "TKP" ? (
                    <select
                      value={opt.weight}
                      onChange={(e) =>
                        handleTkpWeightChange(i, parseInt(e.target.value))
                      }
                      className="w-16 h-9 px-1 rounded-lg border border-purple-200 bg-purple-50 text-xs font-bold text-purple-900 focus:outline-none text-center"
                    >
                      <option value={5}>5 Poin</option>
                      <option value={4}>4 Poin</option>
                      <option value={3}>3 Poin</option>
                      <option value={2}>2 Poin</option>
                      <option value={1}>1 Poin</option>
                    </select>
                  ) : (
                    <button
                      type="button"
                      onClick={() => handleSelectKeySingle(i)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                        opt.weight === 5
                          ? "bg-emerald-600 text-white"
                          : "bg-zinc-100 text-zinc-500 hover:bg-zinc-200"
                      }`}
                    >
                      {opt.weight === 5 ? "Kunci (5)" : "Salah (0)"}
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Pembahasan */}
          <div>
            <label className="block text-xs font-bold text-zinc-700 mb-1">
              Penjelasan & Pembahasan Resmi
            </label>
            <textarea
              rows={3}
              value={explanation}
              onChange={(e) => setExplanation(e.target.value)}
              className="w-full p-3 rounded-lg border border-zinc-200 bg-zinc-50 text-xs text-zinc-900 focus:outline-none font-mono"
            />
          </div>
        </div>

        {/* Kolom Kanan: Pratinjau Langsung (Live Preview) */}
        <div className="bg-canvas rounded-xl border border-subtle p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-3 border-b border-subtle mb-4">
              <span className="flex items-center gap-1.5 text-xs font-bold text-zinc-500 uppercase tracking-wider">
                <Eye className="w-4 h-4 text-una-orange" /> Pratinjau Tampilan Ujian Peserta
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-white text-[10px] font-bold border border-subtle text-ink">
                {subtest} · Contoh No. 1
              </span>
            </div>

            <div className="bg-surface rounded-card p-5 border border-subtle shadow-soft mb-4">
              <p className="text-sm font-body text-ink leading-relaxed mb-4">
                {bodyMd}
              </p>

              <div className="space-y-2">
                {options.map((opt) => (
                  <div
                    key={opt.label}
                    className="flex items-start gap-3 p-3 rounded-xl bg-canvas border border-subtle text-xs text-ink"
                  >
                    <span className="w-6 h-6 rounded-full bg-surface border border-zinc-300 flex items-center justify-center font-bold text-[11px] shrink-0">
                      {opt.label}
                    </span>
                    <span className="pt-0.5 leading-relaxed">{opt.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Box Pembahasan Pratinjau */}
            <div className="p-4 rounded-xl bg-blue-50/80 border border-blue-200 text-xs text-blue-900">
              <span className="font-bold block mb-1">Pembahasan & Dasar Hukum:</span>
              <p>{explanation}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

