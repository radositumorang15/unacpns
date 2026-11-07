"use client";

import { useState, use } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  Bookmark,
  ShieldCheck,
  BookOpen,
  Zap,
  Lightbulb,
  AlertTriangle,
  ListChecks,
  CheckCircle2,
} from "lucide-react";

export default function RuangBacaPage({
  params,
}: {
  params: Promise<{ subtes: string; topik: string; bab: string }>;
}) {
  const { subtes, topik, bab } = use(params);

  const [fontSize, setFontSize] = useState<"sm" | "base" | "lg">("base");
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [showSteps, setShowSteps] = useState(false);
  const [selectedQuizOption, setSelectedQuizOption] = useState<number | null>(null);

  const decodedTopik = decodeURIComponent(topik).replace(/-/g, " ");
  const decodedBab = decodeURIComponent(bab).replace(/-/g, " ");

  return (
    <div className="min-h-screen bg-canvas text-ink pb-24">
      {/* 1. STICKY READING HEADER */}
      <header className="sticky top-0 z-40 bg-surface/95 backdrop-blur-md border-b border-subtle shadow-soft">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2 min-w-0">
            <Link
              href="/materi"
              className="w-9 h-9 rounded-full bg-subtle flex items-center justify-center text-ink shrink-0 hover:bg-zinc-200 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </Link>
            <div className="min-w-0">
              <span className="text-[10px] uppercase font-bold text-una-orange tracking-wider block">
                {subtestBadge(subtes)} · {decodedTopik}
              </span>
              <h1 className="text-xs sm:text-sm font-extrabold text-ink truncate capitalize">
                {decodedBab || "Trik Cepat Persen & Perbandingan Aljabar"}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* Font Size Toggle */}
            <div className="flex items-center gap-0.5 p-1 bg-subtle rounded-lg text-xs font-bold text-ink">
              <button
                onClick={() => setFontSize("sm")}
                className={`px-1.5 py-0.5 rounded ${fontSize === "sm" ? "bg-surface shadow-sm" : ""}`}
              >
                A-
              </button>
              <button
                onClick={() => setFontSize("base")}
                className={`px-1.5 py-0.5 rounded ${fontSize === "base" ? "bg-surface shadow-sm" : ""}`}
              >
                A
              </button>
              <button
                onClick={() => setFontSize("lg")}
                className={`px-1.5 py-0.5 rounded ${fontSize === "lg" ? "bg-surface shadow-sm" : ""}`}
              >
                A+
              </button>
            </div>

            <button
              onClick={() => setIsBookmarked(!isBookmarked)}
              className="w-9 h-9 rounded-full bg-subtle flex items-center justify-center text-ink hover:text-una-orange transition-colors"
            >
              <Bookmark
                className={`w-4 h-4 ${isBookmarked ? "fill-una-orange text-una-orange" : ""}`}
              />
            </button>
          </div>
        </div>

        {/* 3px Reading Progress Bar */}
        <div className="w-full h-[3px] bg-subtle">
          <div className="h-full bg-una-orange w-3/4 transition-all duration-300" />
        </div>
      </header>

      {/* 2. ARTIKEL BACA & BLOK MATERI */}
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Lencana Keterbukaan AI */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-subtle text-[11px] font-medium text-muted">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          <span>Dibantu AI · Diverifikasi Editor UnaCPNS · Revisi 2026</span>
        </div>

        {/* Judul Bab Utama */}
        <h2 className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight capitalize leading-tight">
          {decodedBab || "Trik Cepat Persen & Perbandingan Aljabar"}
        </h2>

        {/* BLOK 1: KONSEP DASAR */}
        <div
          className={`space-y-3 leading-relaxed font-body ${
            fontSize === "sm" ? "text-sm" : fontSize === "lg" ? "text-lg" : "text-base"
          }`}
        >
          <div className="flex items-center gap-2 text-una-orange font-bold text-xs uppercase tracking-wider">
            <BookOpen className="w-4 h-4" />
            <span>1. Konsep Perbandingan Senilai & Berbalik Nilai</span>
          </div>
          <p>
            Dalam soal TIU SKD CPNS, perbandingan senilai terjadi apabila pertambahan suatu nilai berbanding lurus dengan pertambahan variabel lainnya (misal: jumlah bensin dan jarak tempuh). Sebaliknya, perbandingan berbalik nilai terjadi apabila pertambahan satu nilai menyebabkan pengurangan nilai variabel lainnya (misal: jumlah pekerja dan waktu penyelesaian proyek).
          </p>
        </div>

        {/* BLOK 2: RUMUS CEPAT (KaTeX Style) */}
        <div className="p-5 rounded-card bg-surface border border-subtle shadow-soft">
          <span className="text-[11px] font-mono font-bold text-blue-600 uppercase tracking-wider block mb-2">
            Rumus Kunci Perbandingan
          </span>
          <div className="p-3 bg-canvas rounded-xl text-center font-mono font-bold text-base sm:text-lg text-ink my-1">
            {"[A1 / B1 = A2 / B2 (Senilai)] dan [A1 × B1 = A2 × B2 (Berbalik Nilai)]"}
          </div>
          <p className="text-xs text-muted mt-2">
            Syarat pakai: Pastikan satuan variabel telah disamakan sebelum melakukan perkalian silang.
          </p>
        </div>

        {/* BLOK 3: TRIK 10 DETIK */}
        <div className="p-5 rounded-card card-texture bg-tryout border border-[#FFE082] shadow-soft">
          <div className="flex items-center gap-2 text-[#8A4B00] font-extrabold text-xs uppercase tracking-wider mb-2">
            <Zap className="w-4 h-4 fill-current" />
            <span>Trik 10 Detik: Rumus Pekerja Berhenti</span>
          </div>
          <p className="text-xs sm:text-sm text-ink leading-relaxed">
            Jika sebuah proyek dikerjakan oleh P pekerja selama H hari, namun terhenti selama L hari libur, jumlah pekerja tambahan yang dibutuhkan adalah:
          </p>
          <div className="p-2.5 bg-white/80 rounded-xl font-mono font-bold text-xs sm:text-sm text-center text-[#8A4B00] my-2">
            Tambahan Pekerja = (Hari Libur × Pekerja Awal) ÷ Sisa Hari
          </div>
        </div>

        {/* BLOK 4: JEMBATAN KELEDAI (Mnemonik) */}
        <div className="p-5 rounded-card card-texture bg-tkp border border-[#E1BEE7] shadow-soft">
          <div className="flex items-center gap-2 text-[#4A148C] font-extrabold text-xs uppercase tracking-wider mb-2">
            <Lightbulb className="w-4 h-4" />
            <span>Jembatan Keledai Hafalan</span>
          </div>
          <p className="text-xs sm:text-sm text-ink leading-relaxed mb-2">
            Ingat kata kunci <strong>"LIPER / SIHA"</strong>:
          </p>
          <div className="flex gap-2">
            <span className="px-3 py-1 rounded-full bg-white font-mono font-extrabold text-xs text-[#4A148C]">
              LI × PER
            </span>
            <span className="text-xs self-center text-muted font-bold">= Hari Libur × Pekerja Awal</span>
          </div>
        </div>

        {/* BLOK 5: AWAS JEBAKAN */}
        <div className="p-4 rounded-card bg-[#FDE8E8] border border-[#F5B5B5] shadow-soft">
          <div className="flex items-center gap-2 text-rose-800 font-extrabold text-xs uppercase tracking-wider mb-1">
            <AlertTriangle className="w-4 h-4" />
            <span>Awas Jebakan Soal!</span>
          </div>
          <p className="text-xs sm:text-sm text-rose-950 leading-relaxed">
            Hati-hati dengan pertanyaan: yang ditanya adalah <em>"jumlah pekerja tambahan"</em> atau <em>"jumlah total pekerja"</em>. Banyak peserta salah memilih karena lupa mengurangkan pekerja awal!
          </p>
        </div>

        {/* BLOK 6: CONTOH SOAL BERLANGKAH */}
        <div className="p-5 rounded-card bg-surface border border-subtle shadow-soft space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-ink uppercase tracking-wider">
              Contoh Soal HOTS
            </span>
            <button
              onClick={() => setShowSteps(!showSteps)}
              className="text-xs font-bold text-una-orange hover:underline"
            >
              {showSteps ? "Tutup Langkah" : "Lihat Langkah Penyelesaian →"}
            </button>
          </div>

          <p className="text-xs sm:text-sm text-ink leading-relaxed">
            Suatu pekerjaan pembangunan jembatan direncanakan selesai dalam 30 hari oleh 15 orang pekerja. Setelah bekerja 10 hari, pekerjaan terhenti selama 5 hari karena cuaca buruk. Berapa pekerja tambahan yang diperlukan agar jembatan selesai tepat waktu?
          </p>

          {showSteps && (
            <div className="p-4 rounded-2xl bg-canvas border border-subtle text-xs space-y-2 font-mono animate-in fade-in">
              <p>1. Hari tersisa rencana = 30 - 10 = 20 hari.</p>
              <p>2. Hari libur (L) = 5 hari.</p>
              <p>3. Sisa hari kerja aktual = 20 - 5 = 15 hari.</p>
              <p>4. Tambahan pekerja = (5 hari × 15 pekerja) ÷ 15 hari = <strong>5 pekerja tambahan</strong>.</p>
            </div>
          )}
        </div>

        {/* KUIS MIKRO 5 SOAL DI AKHIR BAB */}
        <div className="p-5 sm:p-6 rounded-card bg-twk border border-[#C8E6C9] shadow-soft space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ListChecks className="w-5 h-5 text-[#1B5E20]" />
              <h3 className="font-extrabold text-base text-ink">Kuis Mikro Pemahaman</h3>
            </div>
            <span className="text-xs font-bold text-[#1B5E20] bg-white/70 px-2.5 py-0.5 rounded-full">
              Soal 1 dari 5
            </span>
          </div>

          <p className="text-xs sm:text-sm text-ink leading-relaxed">
            Jika 8 penjahit dapat menyelesaikan 120 baju dalam waktu 5 hari, maka berapa banyak baju yang dapat diselesaikan oleh 12 penjahit dalam waktu 3 hari?
          </p>

          <div className="space-y-2">
            {[
              { id: 1, label: "A", text: "90 baju" },
              { id: 2, label: "B", text: "108 baju" },
              { id: 3, label: "C", text: "120 baju" },
              { id: 4, label: "D", text: "135 baju" },
              { id: 5, label: "E", text: "144 baju" },
            ].map((opt) => (
              <button
                key={opt.id}
                onClick={() => setSelectedQuizOption(opt.id)}
                className={`w-full p-3 rounded-xl text-left text-xs font-medium border transition-all flex items-center gap-3 ${
                  selectedQuizOption === opt.id
                    ? opt.id === 2
                      ? "bg-emerald-100 border-emerald-500 text-emerald-950 font-bold"
                      : "bg-rose-100 border-rose-400 text-rose-950 font-bold"
                    : "bg-white border-subtle hover:bg-zinc-50"
                }`}
              >
                <span className="w-6 h-6 rounded-full bg-canvas flex items-center justify-center font-bold text-xs shrink-0">
                  {opt.label}
                </span>
                <span>{opt.text}</span>
              </button>
            ))}
          </div>

          {selectedQuizOption && (
            <div className="p-3.5 rounded-xl bg-white/90 border border-emerald-300 text-xs text-ink leading-relaxed animate-in fade-in">
              <span className="font-bold text-emerald-700 block mb-1">
                {selectedQuizOption === 2 ? "✓ Benar! Jawaban B (108 baju)" : "✗ Kurang tepat. Jawaban benar adalah B (108 baju)"}
              </span>
              <p>Kemampuan 1 penjahit per hari = 120 ÷ (8 × 5) = 3 baju. Maka 12 penjahit dalam 3 hari = 12 × 3 × 3 = 108 baju.</p>
            </div>
          )}
        </div>
      </main>

      {/* 3. FLOATING READING ACTION BAR */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-md">
        <div className="flex items-center justify-between p-2 px-3 bg-surface/95 backdrop-blur-md rounded-full shadow-dock border border-subtle">
          <Link
            href="/materi"
            className="flex items-center gap-1 px-4 py-2 rounded-full text-xs font-semibold text-muted hover:text-ink transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Sebelumnya</span>
          </Link>

          <button
            onClick={() => setIsCompleted(!isCompleted)}
            className={`flex items-center gap-1.5 px-5 py-2.5 rounded-full font-bold text-xs transition-all ${
              isCompleted
                ? "bg-emerald-500 text-white shadow-sm"
                : "bg-una-orange text-white shadow-glow hover:bg-una-orange-hover"
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{isCompleted ? "Selesai ✓" : "Tandai Selesai"}</span>
          </button>

          <Link
            href="/materi"
            className="flex items-center gap-1 px-4 py-2 rounded-full text-xs font-semibold text-una-orange hover:underline transition-colors"
          >
            <span>Bab Lanjut</span>
            <ChevronLeft className="w-4 h-4 rotate-180" />
          </Link>
        </div>
      </div>
    </div>
  );
}

function subtestBadge(subtest: string) {
  if (subtest?.toLowerCase() === "twk") return "TWK";
  if (subtest?.toLowerCase() === "tiu") return "TIU";
  if (subtest?.toLowerCase() === "tkp") return "TKP";
  return "SKD";
}
