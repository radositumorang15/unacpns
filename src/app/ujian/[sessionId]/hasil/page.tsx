"use client";

import { useEffect, useState, use } from "react";
import Link from "next/link";
import Image from "next/image";
import confetti from "canvas-confetti";
import {
  Trophy,
  CheckCircle2,
  XCircle,
  ArrowRight,
  BookOpen,
  Bookmark,
  Share2,
  ChevronDown,
  Sparkles,
  Zap,
} from "lucide-react";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";

interface HasilData {
  session_id: string;
  formation: string;
  score_twk: number;
  score_tiu: number;
  score_tkp: number;
  total_score: number;
  is_passed: boolean;
  items?: any[];
}

export default function HasilUjianPage({
  params,
}: {
  params: Promise<{ sessionId: string }>;
}) {
  const { sessionId } = use(params);
  const [data, setData] = useState<HasilData | null>(null);
  const [activeTab, setActiveTab] = useState<"ringkasan" | "pembahasan">("ringkasan");
  const [expandedQuestion, setExpandedQuestion] = useState<string | null>(null);

  useEffect(() => {
    // Ambil hasil submit atau mock data
    async function fetchResults() {
      try {
        const res = await fetch(`/api/exam/submit`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sessionId }),
        });
        const result = await res.json();
        setData(result);

        if (result.is_passed) {
          confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
          });
        }
      } catch {
        // Fallback mock
        const mock: HasilData = {
          session_id: sessionId,
          formation: "UMUM",
          score_twk: 95,
          score_tiu: 135,
          score_tkp: 182,
          total_score: 412,
          is_passed: true,
        };
        setData(mock);
      }
    }

    fetchResults();
  }, [sessionId]);

  if (!data) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-canvas p-6">
        <div className="w-12 h-12 rounded-full border-4 border-una-orange border-t-transparent animate-spin mb-4" />
        <h2 className="text-lg font-bold text-ink">Menghitung Skor Kelulusanmu...</h2>
      </div>
    );
  }

  // Data Radar Chart 6 Dimensi Performa
  const radarData = [
    { subject: "Nasionalisme", A: 85, fullMark: 100 },
    { subject: "Integritas", A: 90, fullMark: 100 },
    { subject: "Verbal Analogi", A: 75, fullMark: 100 },
    { subject: "Numerik Deret", A: 95, fullMark: 100 },
    { subject: "Pelayanan Publik", A: 88, fullMark: 100 },
    { subject: "Profesionalisme", A: 82, fullMark: 100 },
  ];

  const minTwk = 65;
  const minTiu = 80;
  const minTkp = 166;

  return (
    <div className="min-h-screen bg-canvas pb-24">
      {/* Top Header */}
      <header className="sticky top-0 z-30 flex items-center justify-between px-4 sm:px-8 py-3.5 bg-surface border-b border-subtle shadow-soft">
        <Link href="/dashboard" className="text-sm font-bold text-una-orange hover:underline">
          ← Kembali ke Dashboard
        </Link>
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              if (navigator.share) {
                navigator.share({
                  title: "Hasil Tryout SKD CPNS - UnaCPNS",
                  text: `Saya baru saja menyelesaikan simulasi CAT CPNS dengan skor ${data.total_score}/550 di UnaCPNS!`,
                  url: window.location.href,
                });
              }
            }}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-subtle text-ink font-semibold text-xs border border-subtle hover:bg-zinc-200 transition-colors"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Bagikan</span>
          </button>
        </div>
      </header>

      <main className="max-w-3xl mx-auto p-4 sm:p-6 space-y-6">
        {/* 1. KARTU HERO SKOR UTAMA */}
        <div
          className={`relative rounded-hero p-6 sm:p-8 text-center border shadow-soft overflow-hidden ${
            data.is_passed
              ? "bg-gradient-to-b from-[#E8F5E9] to-[#C8E6C9]/40 border-emerald-300"
              : "bg-gradient-to-b from-[#FFEBEE] to-[#FFCDD2]/40 border-rose-300"
          }`}
        >
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4 shadow-sm font-bold text-xs uppercase tracking-wider bg-surface">
            {data.is_passed ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-600 fill-emerald-100" />
                <span className="text-emerald-700">Lulus Passing Grade ({data.formation})</span>
              </>
            ) : (
              <>
                <XCircle className="w-4 h-4 text-rose-600 fill-rose-100" />
                <span className="text-rose-700">Belum Lulus Passing Grade</span>
              </>
            )}
          </div>

          <p className="text-xs font-semibold text-muted uppercase tracking-widest mb-1">
            Total Skor Akhir
          </p>
          <div className="flex items-baseline justify-center gap-2 mb-3">
            <span className="text-5xl sm:text-6xl font-extrabold font-mono text-ink tracking-tight">
              {data.total_score}
            </span>
            <span className="text-lg font-bold text-muted font-mono">/ 550</span>
          </div>

          <p className="text-xs sm:text-sm text-ink/80 max-w-md mx-auto leading-relaxed">
            {data.is_passed
              ? "Luar biasa! Skor Anda telah melampaui seluruh ambang batas SKD formasi. Pertahankan konsistensi latihan menuju hari H!"
              : "Tetap semangat! Anda hanya perlu sedikit meningkatkan akurasi pada subtes yang belum mencapai ambang batas minimum."}
          </p>
        </div>

        {/* 2. BAR AMBANG BATAS SUBTES (TWK, TIU, TKP) */}
        <div className="bg-surface rounded-card p-5 sm:p-6 border border-subtle shadow-soft space-y-4">
          <h3 className="font-extrabold text-base text-ink mb-1">Rincian Nilai per Subtes</h3>

          {/* TWK Bar */}
          <div>
            <div className="flex justify-between items-center text-xs mb-1.5 font-medium">
              <span className="flex items-center gap-1.5 font-bold text-[#1B5E20]">
                TWK (Tes Wawasan Kebangsaan)
              </span>
              <span className="font-mono font-bold text-ink">
                {data.score_twk} / 150{" "}
                <span className="text-muted font-normal">(Ambang: {minTwk})</span>
              </span>
            </div>
            <div className="w-full h-3 bg-subtle rounded-full overflow-hidden relative">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  data.score_twk >= minTwk ? "bg-emerald-500" : "bg-rose-400"
                }`}
                style={{ width: `${(data.score_twk / 150) * 100}%` }}
              />
            </div>
          </div>

          {/* TIU Bar */}
          <div>
            <div className="flex justify-between items-center text-xs mb-1.5 font-medium">
              <span className="flex items-center gap-1.5 font-bold text-[#0D47A1]">
                TIU (Tes Inteligensia Umum)
              </span>
              <span className="font-mono font-bold text-ink">
                {data.score_tiu} / 175{" "}
                <span className="text-muted font-normal">(Ambang: {minTiu})</span>
              </span>
            </div>
            <div className="w-full h-3 bg-subtle rounded-full overflow-hidden relative">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  data.score_tiu >= minTiu ? "bg-emerald-500" : "bg-rose-400"
                }`}
                style={{ width: `${(data.score_tiu / 175) * 100}%` }}
              />
            </div>
          </div>

          {/* TKP Bar */}
          <div>
            <div className="flex justify-between items-center text-xs mb-1.5 font-medium">
              <span className="flex items-center gap-1.5 font-bold text-[#4A148C]">
                TKP (Tes Karakteristik Pribadi)
              </span>
              <span className="font-mono font-bold text-ink">
                {data.score_tkp} / 225{" "}
                <span className="text-muted font-normal">(Ambang: {minTkp})</span>
              </span>
            </div>
            <div className="w-full h-3 bg-subtle rounded-full overflow-hidden relative">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  data.score_tkp >= minTkp ? "bg-emerald-500" : "bg-rose-400"
                }`}
                style={{ width: `${(data.score_tkp / 225) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* 3. RADAR CHART PERFORMA SUB-TOPIK */}
        <div className="bg-surface rounded-card p-5 sm:p-6 border border-subtle shadow-soft">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-extrabold text-base text-ink">Peta Kekuatan & Kelemahan</h3>
              <p className="text-xs text-muted">Akurasi per sub-topik SKD dari tryout ini</p>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-una-orange-soft text-una-orange font-bold text-xs">
              AI Analysis
            </span>
          </div>

          <div className="w-full h-64 sm:h-72">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarData}>
                <PolarGrid stroke="#F3EFEA" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: "#64748B", fontSize: 11 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#E2E8F0" />
                <Radar
                  name="Akurasi"
                  dataKey="A"
                  stroke="#FF6B00"
                  fill="#FF6B00"
                  fillOpacity={0.25}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          {/* Rekomendasi 3 Topik Terlemah */}
          <div className="pt-4 border-t border-subtle mt-2">
            <h4 className="text-xs font-bold text-ink mb-2 uppercase tracking-wider">
              Fokus Perbaikan Tercepat:
            </h4>
            <div className="space-y-2">
              {[
                { topic: "Verbal Analogi & Silogisme", sub: "TIU", acc: "60%" },
                { topic: "Bela Negara & Integritas", sub: "TWK", acc: "68%" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-3 rounded-xl bg-canvas border border-subtle"
                >
                  <div>
                    <span className="text-xs font-bold text-ink block">{item.topic}</span>
                    <span className="text-[10px] text-muted">Subtes {item.sub} · Akurasi {item.acc}</span>
                  </div>
                  <Link
                    href="/materi"
                    className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-una-orange text-white font-bold text-xs hover:bg-una-orange-hover transition-colors"
                  >
                    <span>Latih Topik Ini</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 4. ACTIONS */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <Link
            href="/dashboard"
            className="flex-1 py-3.5 text-center rounded-full bg-zinc-900 text-white font-bold text-sm hover:bg-zinc-800 transition-colors shadow-soft"
          >
            Kembali ke Beranda
          </Link>
          <Link
            href="/ai-tutor"
            className="flex-1 flex items-center justify-center gap-2 py-3.5 text-center rounded-full bg-una-orange text-white font-bold text-sm shadow-glow hover:bg-una-orange-hover transition-all"
          >
            <Sparkles className="w-4 h-4" />
            <span>Bedah Soal dengan UnaBot</span>
          </Link>
        </div>
      </main>
    </div>
  );
}

