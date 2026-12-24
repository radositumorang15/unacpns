"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import {
  FileText,
  Save,
  CheckCircle2,
  AlertTriangle,
  ArrowLeft,
  Eye,
  Plus,
  Search,
  Filter,
  Check,
  ChevronDown,
  Layers,
  Sparkles,
} from "lucide-react";
import { SubtestType } from "@/types/database";
import { get as idbGet } from "idb-keyval";
import raw110 from "@/data/package_110_questions.json";
import { QuestionContentRenderer } from "@/components/ui/QuestionContentRenderer";

export default function AdminSoalPage() {
  const [activeTab, setActiveTab] = useState<"daftar" | "input">("daftar");
  const [subtestFilter, setSubtestFilter] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [customQuestions, setCustomQuestions] = useState<any[]>([]);

  // Sinkronkan soal kustom dari IndexedDB, LocalStorage, dan API Server
  useEffect(() => {
    // 1. Ambil dari IndexedDB (Kapasitas penuh ratusan/ribuan soal) & LocalStorage untuk pemuatan instan
    idbGet("unacpns_custom_questions")
      .then((idbQuestions) => {
        if (Array.isArray(idbQuestions) && idbQuestions.length > 0) {
          setCustomQuestions(idbQuestions);
        } else {
          try {
            const raw = localStorage.getItem("unacpns_custom_questions");
            if (raw) {
              const parsed = JSON.parse(raw);
              if (Array.isArray(parsed) && parsed.length > 0) {
                setCustomQuestions(parsed);
              }
            }
          } catch (e) {
            console.warn("Gagal membaca unacpns_custom_questions dari local:", e);
          }
        }
      })
      .catch(() => {
        try {
          const raw = localStorage.getItem("unacpns_custom_questions");
          if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed) && parsed.length > 0) {
              setCustomQuestions(parsed);
            }
          }
        } catch (e) {
          console.warn("Gagal membaca unacpns_custom_questions dari local:", e);
        }
      });

    // 2. Sinkronkan dengan API Server custom questions
    fetch("/api/admin/questions/custom")
      .then((res) => res.json())
      .then((data) => {
        if (data?.questions && Array.isArray(data.questions)) {
          setCustomQuestions((prev) => {
            const existingTexts = new Set(prev.map((q) => (q.pertanyaan || q.question || "").trim().toLowerCase()));
            const newQuestions = data.questions.filter(
              (q: any) => !existingTexts.has((q.pertanyaan || q.question || "").trim().toLowerCase())
            );
            const combined = [...newQuestions, ...prev];
            try {
              localStorage.setItem("unacpns_custom_questions", JSON.stringify(combined));
            } catch {}
            return combined;
          });
        }
      })
      .catch(() => {});
  }, []);

  // Normalisasi dan gabungkan soal Paket 110 + Soal Kustom Impor AI
  const allQuestions = useMemo(() => {
    const rawList = (raw110 as any[]).map((q) => ({
      ...q,
      isCustom: false,
    }));

    const rawTexts = new Set(rawList.map((q) => (q.pertanyaan || "").trim().toLowerCase()));

    const normalizedCustom = customQuestions
      .filter((q) => !rawTexts.has((q.pertanyaan || q.question || "").trim().toLowerCase()))
      .map((q, idx) => {
        let opsi_a = q.opsi_a;
        let opsi_b = q.opsi_b;
        let opsi_c = q.opsi_c;
        let opsi_d = q.opsi_d;
        let opsi_e = q.opsi_e;
        let skor_a = q.skor_a ?? (q.kunci === "A" || q.key === "A" ? 5 : 0);
        let skor_b = q.skor_b ?? (q.kunci === "B" || q.key === "B" ? 5 : 0);
        let skor_c = q.skor_c ?? (q.kunci === "C" || q.key === "C" ? 5 : 0);
        let skor_d = q.skor_d ?? (q.kunci === "D" || q.key === "D" ? 5 : 0);
        let skor_e = q.skor_e ?? (q.kunci === "E" || q.key === "E" ? 5 : 0);

        if (Array.isArray(q.options)) {
          for (const opt of q.options) {
            const l = opt.label?.toUpperCase();
            if (l === "A") { opsi_a = opt.text; if (opt.weight !== undefined) skor_a = opt.weight; }
            if (l === "B") { opsi_b = opt.text; if (opt.weight !== undefined) skor_b = opt.weight; }
            if (l === "C") { opsi_c = opt.text; if (opt.weight !== undefined) skor_c = opt.weight; }
            if (l === "D") { opsi_d = opt.text; if (opt.weight !== undefined) skor_d = opt.weight; }
            if (l === "E") { opsi_e = opt.text; if (opt.weight !== undefined) skor_e = opt.weight; }
          }
        }

        return {
          id: q.id || `custom-${idx}`,
          number: q.number || rawList.length + idx + 1,
          kategori: (q.kategori || q.subtest || "TIU").toUpperCase(),
          subkategori: q.subkategori || q.topic || "Impor PDF",
          pertanyaan: q.pertanyaan || q.question || "",
          opsi_a: opsi_a || "Opsi A",
          opsi_b: opsi_b || "Opsi B",
          opsi_c: opsi_c || "Opsi C",
          opsi_d: opsi_d || "Opsi D",
          opsi_e: opsi_e || "Opsi E",
          skor_a,
          skor_b,
          skor_c,
          skor_d,
          skor_e,
          kunci: q.kunci || q.key || "A",
          pembahasan: q.pembahasan || q.explanation || "",
          isCustom: true,
        };
      });

    return [...normalizedCustom, ...rawList];
  }, [customQuestions]);

  // Hitung jumlah subtes secara dinamis
  const counts = useMemo(() => {
    let twk = 0;
    let tiu = 0;
    let tkp = 0;
    allQuestions.forEach((q) => {
      const k = (q.kategori || "").toUpperCase();
      if (k === "TWK") twk++;
      else if (k === "TIU") tiu++;
      else if (k === "TKP") tkp++;
    });
    return { twk, tiu, tkp, total: allQuestions.length };
  }, [allQuestions]);

  // Form State untuk Input Manual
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

  // Filter Soal di Bank Soal
  const filteredQuestions = useMemo(() => {
    return allQuestions.filter((q) => {
      if (subtestFilter !== "ALL" && q.kategori !== subtestFilter) return false;
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchBody = (q.pertanyaan || "").toLowerCase().includes(query);
        const matchTopic = (q.subkategori || "").toLowerCase().includes(query);
        return matchBody || matchTopic;
      }
      return true;
    });
  }, [allQuestions, subtestFilter, searchQuery]);

  // Ubah Kunci TWK / TIU (1 Kunci = 5, lainnya = 0)
  const handleSelectKeySingle = (index: number) => {
    setOptions((prev) =>
      prev.map((opt, i) => ({
        ...opt,
        weight: i === index ? 5 : 0,
      }))
    );
  };

  // Ubah Bobot TKP (1-5) + validasi unik
  const handleTkpWeightChange = (index: number, weight: number) => {
    setOptions((prev) =>
      prev.map((opt, i) => (i === index ? { ...opt, weight } : opt))
    );
  };

  const tkpWeightsValid = useMemo(() => {
    if (subtest !== "TKP") return true;
    const w = options.map((o) => o.weight).sort((a, b) => a - b);
    return JSON.stringify(w) === JSON.stringify([1, 2, 3, 4, 5]);
  }, [subtest, options]);

  // Tempel Cepat (FR-AD4): pisahkan teks soal + opsi A-E otomatis dari clipboard
  const handleQuickPaste = async () => {
    try {
      const clip = await navigator.clipboard.readText();
      if (!clip.trim()) return;
      const optRegex = /(?:^|\n)\s*([A-E])[.)]\s+([\s\S]*?)(?=(?:\n\s*[A-E][.)]\s+)|$)/gi;
      const matches = Array.from(clip.matchAll(optRegex));
      if (matches.length >= 2) {
        const firstIdx = matches[0].index ?? 0;
        const stem = clip.slice(0, firstIdx).trim();
        if (stem) setBodyMd(stem);
        const map = new Map<string, string>();
        matches.forEach((m) => map.set(m[1].toUpperCase(), m[2].trim()));
        setOptions((prev) =>
          prev.map((o) => ({
            ...o,
            text: map.get(o.label) || o.text,
          }))
        );
      } else {
        setBodyMd(clip.trim());
      }
    } catch {
      setSaveError("Gagal membaca clipboard. Pastikan izin clipboard browser aktif.");
    }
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
        throw new Error(data.error || "Gagal menyimpan soal");
      }

      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 4000);
    } catch (err: any) {
      setSaveError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 p-4 sm:p-6">
      {/* Top Header */}
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-zinc-200 mb-6 gap-4">
        <div className="flex items-center gap-3">
          <Link
            href="/admin"
            className="w-9 h-9 rounded-lg bg-white border border-zinc-200 flex items-center justify-center hover:bg-zinc-100 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-xl font-extrabold text-zinc-900">
              Bank Soal & Editor CAT CPNS
            </h1>
            <p className="text-xs text-zinc-500">
              Total {counts.total} butir soal aktif ({counts.total - customQuestions.length} soal bawaan + {customQuestions.length} hasil impor PDF). Terhubung langsung ke Halaman Tryout Peserta.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <Link
            href="/tryout"
            className="px-3.5 py-2 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs font-bold hover:bg-emerald-100 flex items-center gap-1.5 transition-all shadow-xs"
          >
            <span>🎯 Coba Kerjakan di Tryout Peserta</span>
            <span className="text-[10px] bg-emerald-600 text-white px-1.5 py-0.5 rounded-full">Live</span>
          </Link>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center p-1 bg-zinc-200/80 rounded-xl border border-zinc-300 text-xs font-bold">
          <button
            onClick={() => setActiveTab("daftar")}
            className={`px-4 py-2 rounded-lg transition-all ${
              activeTab === "daftar"
                ? "bg-white text-zinc-900 shadow-sm"
                : "text-zinc-600 hover:text-zinc-900"
            }`}
          >
            📋 Bank Soal ({counts.total})
          </button>
          <button
            onClick={() => setActiveTab("input")}
            className={`px-4 py-2 rounded-lg transition-all flex items-center gap-1.5 ${
              activeTab === "input"
                ? "bg-una-orange text-white shadow-sm"
                : "text-zinc-600 hover:text-zinc-900"
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Tambah Soal</span>
          </button>
        </div>
      </div>

      {activeTab === "daftar" ? (
        /* TAB 1: DAFTAR BANK SOAL */
        <div className="max-w-7xl mx-auto space-y-5">
          {/* Filter & Search Bar */}
          <div className="p-4 bg-white rounded-xl border border-zinc-200 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari teks soal, pasal, topik, atau kata kunci..."
                className="w-full h-10 pl-9 pr-4 rounded-lg bg-zinc-50 border border-zinc-200 text-xs sm:text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-una-orange/30"
              />
            </div>

            {/* Subtest Filter Buttons */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
              {[
                { label: `Semua Subtes (${counts.total})`, val: "ALL" },
                { label: `TWK (${counts.twk})`, val: "TWK" },
                { label: `TIU (${counts.tiu})`, val: "TIU" },
                { label: `TKP (${counts.tkp})`, val: "TKP" },
              ].map((pill) => (
                <button
                  key={pill.val}
                  onClick={() => setSubtestFilter(pill.val)}
                  className={`px-3 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
                    subtestFilter === pill.val
                      ? "bg-zinc-900 text-white"
                      : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
                  }`}
                >
                  {pill.label}
                </button>
              ))}
            </div>
          </div>

          {/* List Soal */}
          <div className="space-y-4">
            {filteredQuestions.map((q: any) => {
              const isExpanded = expandedId === q.number;
              const isTkp = q.kategori === "TKP";

              return (
                <div
                  key={q.number}
                  className="bg-white rounded-xl border border-zinc-200 p-5 shadow-sm hover:border-zinc-300 transition-colors"
                >
                  {/* Top Bar */}
                  <div className="flex items-center justify-between pb-3 border-b border-zinc-100 mb-3">
                    <div className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-lg bg-zinc-900 text-white font-mono text-xs font-extrabold flex items-center justify-center">
                        {q.number}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                          q.kategori === "TWK"
                            ? "bg-emerald-100 text-emerald-800"
                            : q.kategori === "TIU"
                            ? "bg-sky-100 text-sky-800"
                            : "bg-purple-100 text-purple-800"
                        }`}
                      >
                        {q.kategori} · {q.subkategori}
                      </span>
                      {q.isCustom && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-amber-100 text-amber-800 flex items-center gap-1">
                          <Sparkles className="w-3 h-3 text-amber-600" />
                          <span>Hasil Impor</span>
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-zinc-500">
                        Kunci: <strong className="text-una-orange font-mono">{q.kunci}</strong>
                      </span>
                      <button
                        onClick={() => setExpandedId(isExpanded ? null : q.number)}
                        className="px-2.5 py-1 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-zinc-700 text-xs font-semibold flex items-center gap-1 transition-colors"
                      >
                        <span>{isExpanded ? "Sembunyikan" : "Detail"}</span>
                        <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isExpanded ? "rotate-180" : ""}`} />
                      </button>
                    </div>
                  </div>

                  {/* Body Soal */}
                  <div className="text-xs sm:text-sm text-zinc-900 font-medium leading-relaxed mb-3">
                    <QuestionContentRenderer content={q.pertanyaan || q.question} fontSize="sm" />
                  </div>

                  {/* Expanded View */}
                  {isExpanded && (
                    <div className="pt-3 border-t border-zinc-100 space-y-3 animate-in fade-in duration-150">
                      {/* Opsi A-E */}
                      <div className="space-y-1.5">
                        {[
                          { l: "A", text: q.opsi_a, score: q.skor_a },
                          { l: "B", text: q.opsi_b, score: q.skor_b },
                          { l: "C", text: q.opsi_c, score: q.skor_c },
                          { l: "D", text: q.opsi_d, score: q.skor_d },
                          { l: "E", text: q.opsi_e, score: q.skor_e },
                        ].map((opt) => {
                          const isKey = opt.l === q.kunci;
                          return (
                            <div
                              key={opt.l}
                              className={`p-2.5 rounded-lg border text-xs flex items-start justify-between gap-2 ${
                                isKey
                                  ? "bg-emerald-50 border-emerald-300 text-emerald-950 font-semibold"
                                  : "bg-zinc-50 border-zinc-200 text-zinc-700"
                              }`}
                            >
                              <div className="flex items-start gap-2">
                                <span className="font-bold font-mono">{opt.l}.</span>
                                <span>{opt.text}</span>
                              </div>
                              <span className="shrink-0 px-2 py-0.5 rounded text-[10px] font-bold bg-white border border-zinc-200">
                                {isTkp ? `Skor ${opt.score || 3}` : isKey ? "+5 Poin" : "0 Poin"}
                              </span>
                            </div>
                          );
                        })}
                      </div>

                      {/* Pembahasan */}
                      <div className="p-3.5 rounded-lg bg-orange-50/80 border border-orange-200 text-xs text-orange-950 space-y-1">
                        <span className="font-extrabold block text-una-orange">💡 Pembahasan Resmi:</span>
                        <QuestionContentRenderer content={q.pembahasan} fontSize="sm" />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* TAB 2: INPUT MANUAL */
        <div className="max-w-7xl mx-auto">
          {savedSuccess && (
            <div className="mb-4 p-3 bg-emerald-50 border border-emerald-300 rounded-lg text-emerald-800 text-xs font-bold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>Soal berhasil divalidasi dan disimpan ke tabel terenkripsi!</span>
            </div>
          )}

          {saveError && (
            <div className="mb-4 p-3 bg-rose-50 border border-rose-300 rounded-lg text-rose-800 text-xs font-bold flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" />
              <span>{saveError}</span>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Form Editor */}
            <div className="bg-white rounded-xl border border-zinc-200 p-6 shadow-sm space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-zinc-700 mb-1">
                    Subtes Ujian
                  </label>
                  <select
                    value={subtest}
                    onChange={(e) => setSubtest(e.target.value as SubtestType)}
                    className="w-full h-10 px-3 rounded-lg border border-zinc-200 bg-zinc-50 text-xs font-bold text-zinc-900 focus:outline-none"
                  >
                    <option value="TWK">TWK (Tes Wawasan Kebangsaan)</option>
                    <option value="TIU">TIU (Tes Inteligensia Umum)</option>
                    <option value="TKP">TKP (Tes Karakteristik Pribadi)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-700 mb-1">
                    Topik Materi
                  </label>
                  <select
                    value={topicId}
                    onChange={(e) => setTopicId(parseInt(e.target.value))}
                    className="w-full h-10 px-3 rounded-lg border border-zinc-200 bg-zinc-50 text-xs text-zinc-900 focus:outline-none"
                  >
                    <option value={1}>1. Nasionalisme</option>
                    <option value={2}>2. Integritas</option>
                    <option value={3}>3. Bela Negara</option>
                    <option value={4}>4. Pilar Negara</option>
                    <option value={5}>5. Bahasa Indonesia</option>
                    <option value={6}>6. Kemampuan Verbal</option>
                    <option value={7}>7. Kemampuan Numerik</option>
                    <option value={8}>8. Berhitung & Soal Cerita</option>
                    <option value={9}>9. Kemampuan Figural</option>
                    <option value={10}>10. Pelayanan Publik</option>
                    <option value={11}>11. Jejaring Kerja</option>
                    <option value={12}>12. Sosial Budaya</option>
                    <option value={13}>13. TIK</option>
                    <option value={14}>14. Profesionalisme</option>
                    <option value={15}>15. Anti-Radikalisme</option>
                  </select>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-bold text-zinc-700">
                    Isi Teks Soal
                  </label>
                  <button
                    type="button"
                    onClick={handleQuickPaste}
                    className="text-[11px] font-bold text-una-orange hover:underline"
                  >
                    Tempel Cepat (Auto-Split A–E)
                  </button>
                </div>
                <textarea
                  rows={4}
                  value={bodyMd}
                  onChange={(e) => setBodyMd(e.target.value)}
                  className="w-full p-3 rounded-lg border border-zinc-200 bg-zinc-50 text-xs text-zinc-900 focus:outline-none font-mono"
                />
              </div>

              {/* Opsi A-E */}
              <div>
                <label className="block text-xs font-bold text-zinc-700 mb-2">
                  5 Opsi Jawaban (A–E) & Pembobotan Nilai
                </label>
                <div className="space-y-2">
                  {options.map((opt, i) => (
                    <div key={opt.label} className="flex items-center gap-2">
                      <span className="w-7 h-9 rounded-lg bg-zinc-100 flex items-center justify-center font-bold text-xs shrink-0">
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
                      {subtest === "TKP" ? (
                        <select
                          value={opt.weight}
                          onChange={(e) => handleTkpWeightChange(i, parseInt(e.target.value))}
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
                {subtest === "TKP" && !tkpWeightsValid && (
                  <p className="mt-2 text-[11px] font-bold text-rose-600 bg-rose-50 border border-rose-200 px-3 py-1.5 rounded-lg">
                    Bobot TKP wajib menggunakan nilai unik 5, 4, 3, 2, dan 1 (tidak boleh ganda).
                  </p>
                )}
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

              <button
                onClick={handleSave}
                disabled={saving || !tkpWeightsValid}
                className="w-full py-3 rounded-lg bg-una-orange hover:bg-una-orange-hover text-white font-bold text-xs shadow-sm transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Save className="w-4 h-4" />
                <span>{saving ? "Menyimpan..." : "Simpan ke Bank Soal"}</span>
              </button>
            </div>

            {/* Live Preview */}
            <div className="bg-white rounded-xl border border-zinc-200 p-6 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-zinc-100 mb-4">
                  <span className="flex items-center gap-1.5 text-xs font-bold text-zinc-500 uppercase tracking-wider">
                    <Eye className="w-4 h-4 text-una-orange" /> Pratinjau Tampilan Ujian Peserta
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-zinc-100 text-[10px] font-bold text-zinc-700">
                    {subtest}
                  </span>
                </div>

                <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200 mb-4">
                  <div className="text-sm font-medium text-zinc-900 leading-relaxed mb-4">
                    <QuestionContentRenderer content={bodyMd} fontSize="base" />
                  </div>
                  <div className="space-y-2">
                    {options.map((opt) => (
                      <div
                        key={opt.label}
                        className="flex items-start gap-3 p-3 rounded-xl bg-white border border-zinc-200 text-xs text-zinc-900"
                      >
                        <span className="w-6 h-6 rounded-lg bg-zinc-100 border border-zinc-200 flex items-center justify-center font-bold text-xs shrink-0">
                          {opt.label}
                        </span>
                        <div className="leading-relaxed flex-1">
                          <QuestionContentRenderer content={opt.text} fontSize="sm" />
                        </div>
                        {opt.weight > 0 && (
                          <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-[10px] font-bold shrink-0">
                            +{opt.weight}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-amber-50/80 border border-amber-200 text-xs text-amber-950">
                  <span className="font-bold block mb-1 text-amber-900">Pembahasan & Dasar Hukum:</span>
                  <QuestionContentRenderer content={explanation} fontSize="sm" />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
