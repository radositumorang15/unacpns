"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import confetti from "canvas-confetti";
import { TopBar } from "@/components/nav/TopBar";
import { FloatingBottomDock } from "@/components/nav/FloatingBottomDock";
import { DesktopSidebar } from "@/components/nav/DesktopSidebar";
import { DesktopRightPanel } from "@/components/nav/DesktopRightPanel";
import {
  Calendar,
  CheckCircle2,
  Clock,
  Sparkles,
  BookOpen,
  HelpCircle,
  RotateCcw,
  Target,
  TrendingUp,
  Zap,
  ArrowRight,
  Flame,
  ChevronRight,
  ChevronDown,
  Layers,
  Award,
  Sliders,
  Check,
} from "lucide-react";
import { useUserStore } from "@/store/useUserStore";

interface PhaseData {
  id: number;
  name: string;
  days: string;
  focus: string;
  targetCount: string;
  status: "completed" | "active" | "upcoming";
  progressPct: number;
  details: string[];
}

export default function RencanaBelajarPage() {
  const { profile } = useUserStore();

  // State target skor & skor saat ini (Gap Calculator) — baca dari riwayat tryout & profil
  const [currentScore, setCurrentScore] = useState<number>(412);
  const [twkCurrent, setTwkCurrent] = useState<number>(95);
  const [tiuCurrent, setTiuCurrent] = useState<number>(135);
  const [tkpCurrent, setTkpCurrent] = useState<number>(182);
  const [targetScore, setTargetScore] = useState<number>(profile?.target_score || 450);
  const [selectedDay, setSelectedDay] = useState("Sen");
  const [days, setDays] = useState([
    { label: "Sen", date: "Hari 1", isToday: false },
    { label: "Sel", date: "Hari 2", isToday: false },
    { label: "Rab", date: "Hari 3", isToday: false },
    { label: "Kam", date: "Hari 4", isToday: false },
    { label: "Jum", date: "Hari 5", isToday: false },
    { label: "Sab", date: "Hari 6", isToday: false },
    { label: "Min", date: "Hari 7", isToday: false },
  ]);
  const [expandedPhase, setExpandedPhase] = useState<number>(2);

  useEffect(() => {
    const today = new Date();
    const dayNames = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];
    setSelectedDay(dayNames[today.getDay()] || "Sen");

    const dayOfWeek = today.getDay();
    const diffToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
    const monday = new Date(today);
    monday.setDate(today.getDate() + diffToMonday);
    const labels = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];
    setDays(
      labels.map((label, i) => {
        const d = new Date(monday);
        d.setDate(monday.getDate() + i);
        return {
          label,
          date: d.toLocaleDateString("id-ID", { day: "numeric", month: "short" }),
          isToday: d.toDateString() === today.toDateString(),
        };
      })
    );
  }, []);

  useEffect(() => {
    if (profile?.target_score) setTargetScore(profile.target_score);
    try {
      const hist = JSON.parse(localStorage.getItem("unacpns_exam_history") || "[]");
      if (Array.isArray(hist) && hist.length > 0) {
        setCurrentScore(hist[0].totalScore ?? 412);
        setTwkCurrent(hist[0].scoreTwk ?? 95);
        setTiuCurrent(hist[0].scoreTiu ?? 135);
        setTkpCurrent(hist[0].scoreTkp ?? 182);
      }
      const savedTasks = localStorage.getItem("unacpns_daily_tasks");
      if (savedTasks) {
        const parsed = JSON.parse(savedTasks);
        if (Array.isArray(parsed) && parsed.length > 0) setTasks(parsed);
      }
    } catch {
      // ignore
    }
  }, [profile?.target_score]);

  // Perhitungan Gap
  const scoreGap = Math.max(0, targetScore - currentScore);

  // Estimasi Gap per Subtes berdasarkan bobot standar
  const twkTarget = Math.min(150, Math.round(targetScore * 0.25));
  const tiuTarget = Math.min(175, Math.round(targetScore * 0.35));
  const tkpTarget = Math.min(225, targetScore - twkTarget - tiuTarget);

  const twkGap = Math.max(0, twkTarget - twkCurrent);
  const tiuGap = Math.max(0, tiuTarget - tiuCurrent);
  const tkpGap = Math.max(0, tkpTarget - tkpCurrent);

  // Tasks Harian (Daily Quests)
  const [tasks, setTasks] = useState([
    {
      id: "t-1",
      title: "PPMURI: M04-4B Figural 9-Kotak & Matriks Pola",
      subtest: "TIU",
      duration: "8 Menit",
      completed: true,
      color: "bg-tiu text-[#0D47A1] border-[#BBDEFB]",
      link: "/materi/belajar/M04/M04-4B",
      xp: "+50 XP",
    },
    {
      id: "t-2",
      title: "Drill 15 Soal Terarah: Pilar Negara & UUD 1945",
      subtest: "TWK",
      duration: "12 Menit",
      completed: false,
      color: "bg-twk text-[#1B5E20] border-[#C8E6C9]",
      link: "/materi/belajar/M02/M02-2A",
      xp: "+60 XP",
    },
    {
      id: "t-3",
      title: "Review SRS: 8 Soal Bookmark yang Sering Keliru",
      subtest: "SRS",
      duration: "10 Menit",
      completed: false,
      color: "bg-amber-100 text-amber-800 border-amber-300",
      link: "/library",
      xp: "+40 XP",
    },
    {
      id: "t-4",
      title: "Simulasi 110 Soal CAT Mingguan (Paket Akbar #1)",
      subtest: "CAT",
      duration: "100 Menit",
      completed: false,
      color: "bg-tryout text-[#8A4B00] border-[#FFE082]",
      link: "/tryout",
      xp: "+200 XP",
    },
  ]);

  const toggleTask = (id: string) => {
    setTasks((prev) => {
      const updated = prev.map((t) => {
        if (t.id === id) {
          const nextState = !t.completed;
          if (nextState) {
            confetti({
              particleCount: 50,
              spread: 50,
              origin: { y: 0.7 },
            });
          }
          return { ...t, completed: nextState };
        }
        return t;
      });
      try {
        localStorage.setItem("unacpns_daily_tasks", JSON.stringify(updated));
      } catch {
        // ignore
      }
      return updated;
    });
  };

  // 4-Phase Roadmap Data sesuai PRD Section 7.4
  const roadmapPhases: PhaseData[] = [
    {
      id: 1,
      name: "Fase 1: Diagnostik & Pemetaan Titik Lemah",
      days: "Hari 1 – 3",
      focus: "1 Paket Tryout Diagnostik CAT 110 Soal + Analisis Titik Bocor",
      targetCount: "1 Tryout + 3 Sub-topik Lemah",
      status: "completed",
      progressPct: 100,
      details: [
        "Temukan skor baseline (TWK 95, TIU 135, TKP 182 = 412).",
        "Identifikasi titik bocor skor: Figural Matriks (M04) & Aljabar Cerita (M11).",
        "Penyesuaian ritme awal belajar mandiri 30 menit/hari.",
      ],
    },
    {
      id: 2,
      name: "Fase 2: Penguatan Konsep & Fondasi Sub-topik",
      days: "Hari 4 – 25",
      focus: "Kuasai 22 Modul Kilat (PPMURI 5-8 menit) + 15 Soal Drill Harian",
      targetCount: "22 Modul Resmi + 330 Soal Latihan",
      status: "active",
      progressPct: 45,
      details: [
        "TWK: Pilar Negara, Amandemen UUD 1945, & Penalaran Bahasa Indonesia HOTS.",
        "TIU: Deret Tingkat 2, Silogisme Kuantor, & Matriks Figural 9-Kotak.",
        "TKP: Trik opsi skor 5 (Integritas, Jejaring Kerja, & Anti-Radikalisme).",
        "Pengulangan berkala (SRS H+1, H+3) untuk rumus yang belum lekat.",
      ],
    },
    {
      id: 3,
      name: "Fase 3: Kecepatan, Tekanan & Eliminasi Opsi",
      days: "Hari 26 – 40",
      focus: "Speed Drill (rata-rata ≤ 54 detik/soal) + 2 Tryout Akbar per Minggu",
      targetCount: "6 Tryout Penuh + 120 Soal Speed Drill",
      status: "upcoming",
      progressPct: 0,
      details: [
        "Metode eliminasi cepat 10 detik untuk membuang 2 opsi jebakan.",
        "Urutan strategis pengerjaan CAT: TKP (30 mnt) → TWK (20 mnt) → TIU (50 mnt).",
        "Stabilisasi skor di atas passing grade minimal (TWK 65, TIU 80, TKP 166).",
      ],
    },
    {
      id: 4,
      name: "Fase 4: Konsolidasi & Simulasi Realistis",
      days: "Hari 41 – 48",
      focus: "Review SRS Seluruh Bookmark + 3 Simulasi CAT Penuh 100 Menit",
      targetCount: "3 Simulasi Akbar + Refleksi Mental",
      status: "upcoming",
      progressPct: 0,
      details: [
        "Simulasi persis jam tes resmi BKN dengan sistem anti-ragu.",
        "Zero-careless-error drill: review tuntas bank kesalahan sendiri di Koleksi Saya.",
        "Pemantapan mental dan strategi pacing 100 menit 110 butir soal.",
      ],
    },
  ];

  return (
    <div className="flex min-h-screen bg-canvas">
      <DesktopSidebar />

      <div className="flex-1 flex flex-col min-w-0 pb-28 md:pb-12">
        <TopBar />

        <main className="max-w-4xl w-full mx-auto px-4 sm:px-6 py-4 space-y-6">
          {/* Header Banner */}
          <div className="relative p-5 sm:p-6 bg-peach rounded-hero overflow-hidden shadow-soft flex items-center justify-between">
            <div className="relative z-10 max-w-md">
              <span className="inline-flex items-center gap-1 text-xs font-bold text-una-orange mb-1">
                <Calendar className="w-3.5 h-3.5" /> Kalender Persiapan NIP CPNS 2026
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-ink tracking-tight leading-snug">
                Rencana Belajar <span className="text-una-orange">Adaptif Berbasis Gap</span>
              </h2>
              <p className="text-xs sm:text-sm text-ink/75 mt-1 font-medium">
                Tersisa 48 hari menuju seleksi SKD. Pantau roadmap 4 fase dan selesaikan target harian!
              </p>
            </div>

            <div className="relative w-20 h-20 sm:w-24 sm:h-24 shrink-0 animate-3d-float">
              <Image
                src="/assets/3d/unabot-mascot.webp"
                alt="UnaBot Mascot"
                fill
                className="object-contain drop-shadow-md"
              />
            </div>
          </div>

          {/* ================= 1. INTERACTIVE SCORE GAP CALCULATOR ================= */}
          <section className="p-5 sm:p-6 rounded-hero bg-surface border border-subtle shadow-soft space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="p-1.5 rounded-lg bg-orange-100 text-una-orange">
                    <Target className="w-4 h-4" />
                  </span>
                  <h3 className="font-extrabold text-base sm:text-lg text-ink">
                    Simulator Selisih Skor (Score Gap)
                  </h3>
                </div>
                <p className="text-xs text-muted mt-0.5">
                  Berapa poin lagi yang perlu kamu kejar untuk mengamankan formasi impian?
                </p>
              </div>

              {/* Badges Gap */}
              <div className="flex items-center gap-3">
                <div className="px-3.5 py-1.5 rounded-2xl bg-canvas border border-subtle text-right">
                  <span className="block text-[10px] uppercase font-mono text-muted">
                    Skor Saat Ini
                  </span>
                  <span className="text-base font-extrabold font-mono text-ink">
                    {currentScore}
                  </span>
                </div>
                <div className="text-una-orange font-extrabold text-lg">→</div>
                <div className="px-3.5 py-1.5 rounded-2xl bg-orange-50 border border-orange-200 text-right">
                  <span className="block text-[10px] uppercase font-mono text-una-orange font-bold">
                    Target Skor
                  </span>
                  <span className="text-base font-extrabold font-mono text-una-orange">
                    {targetScore}
                  </span>
                </div>
                <div className="px-3.5 py-1.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-right">
                  <span className="block text-[10px] uppercase font-mono text-emerald-700 font-bold">
                    Gap Poin
                  </span>
                  <span className="text-base font-extrabold font-mono text-emerald-600">
                    +{scoreGap} Poin
                  </span>
                </div>
              </div>
            </div>

            {/* Slider Pengatur Target Skor */}
            <div className="p-4 rounded-2xl bg-canvas border border-subtle space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-ink flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5 text-una-orange" /> Sesuaikan Target Skor:
                </span>
                <span className="font-mono font-bold text-una-orange text-sm">
                  {targetScore} / 550
                </span>
              </div>
              <input
                type="range"
                min="380"
                max="500"
                step="5"
                value={targetScore}
                onChange={(e) => setTargetScore(Number(e.target.value))}
                className="w-full accent-una-orange cursor-pointer"
              />
              <div className="flex justify-between text-[10px] font-mono text-muted">
                <span>380 (Ambang Batas)</span>
                <span>450 (Rekomendasi Aman)</span>
                <span>500 (Peringkat 1 Nasional)</span>
              </div>
            </div>

            {/* Rekomendasi Alokasi Poin per Subtes */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* TWK */}
              <div className="p-4 rounded-card card-texture bg-twk border border-[#C8E6C9] space-y-1.5 shadow-soft">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-extrabold text-[#1B5E20] font-mono">
                    TWK (Kisi: 30 Soal)
                  </span>
                  <span className="text-xs font-mono font-bold text-[#1B5E20]">
                    {twkCurrent} → {twkTarget}
                  </span>
                </div>
                <p className="text-xs font-bold text-ink font-sans">
                  Kebutuhan: <span className="text-[#1B5E20]">+{twkGap} Poin</span>
                </p>
                <p className="text-[11px] text-ink/70 leading-tight font-body">
                  Cukup tambah <strong>+{Math.ceil(twkGap / 5)} soal benar</strong> pada Pilar Negara / Bahasa Indonesia.
                </p>
              </div>

              {/* TIU */}
              <div className="p-4 rounded-card card-texture bg-tiu border border-[#BBDEFB] space-y-1.5 shadow-soft">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-extrabold text-[#0D47A1] font-mono">
                    TIU (Kisi: 35 Soal)
                  </span>
                  <span className="text-xs font-mono font-bold text-[#0D47A1]">
                    {tiuCurrent} → {tiuTarget}
                  </span>
                </div>
                <p className="text-xs font-bold text-ink font-sans">
                  Kebutuhan: <span className="text-[#0D47A1]">+{tiuGap} Poin</span>
                </p>
                <p className="text-[11px] text-ink/70 leading-tight font-body">
                  Cukup tambah <strong>+{Math.ceil(tiuGap / 5)} soal benar</strong> pada Deret & Figural Matriks.
                </p>
              </div>

              {/* TKP */}
              <div className="p-4 rounded-card card-texture bg-tkp border border-[#E1BEE7] space-y-1.5 shadow-soft">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-extrabold text-[#4A148C] font-mono">
                    TKP (Kisi: 45 Soal)
                  </span>
                  <span className="text-xs font-mono font-bold text-[#4A148C]">
                    {tkpCurrent} → {tkpTarget}
                  </span>
                </div>
                <p className="text-xs font-bold text-ink font-sans">
                  Kebutuhan: <span className="text-[#4A148C]">+{tkpGap} Poin</span>
                </p>
                <p className="text-[11px] text-ink/70 leading-tight font-body">
                  Tingkatkan pilihan nilai 5 pada soal Jejaring Kerja & Profesionalisme.
                </p>
              </div>
            </div>
          </section>

          {/* ================= 2. ROADMAP 4 FASE (PRD Section 7.4) ================= */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-extrabold text-base sm:text-lg text-ink flex items-center gap-2">
                  <Layers className="w-4 h-4 text-una-orange" />
                  Roadmap 4 Fase Belajar SKD
                </h3>
                <p className="text-xs text-muted">
                  Kurikulum terstruktur 48 hari dari diagnostik hingga konsolidasi
                </p>
              </div>
              <span className="text-xs font-bold text-una-orange font-mono">
                Fase 2 Sedang Berjalan
              </span>
            </div>

            <div className="space-y-3">
              {roadmapPhases.map((phase) => {
                const isExpanded = expandedPhase === phase.id;
                const statusBadge =
                  phase.status === "completed"
                    ? "bg-emerald-100 text-emerald-800 border-emerald-300"
                    : phase.status === "active"
                    ? "bg-orange-100 text-una-orange border-orange-300"
                    : "bg-zinc-100 text-zinc-600 border-zinc-200";

                const statusLabel =
                  phase.status === "completed"
                    ? "Selesai (100%)"
                    : phase.status === "active"
                    ? `Sedang Berjalan (${phase.progressPct}%)`
                    : "Menunggu";

                return (
                  <div
                    key={phase.id}
                    className={`rounded-card border transition-all ${
                      phase.status === "active"
                        ? "bg-surface border-una-orange/50 shadow-soft"
                        : "bg-surface border-subtle shadow-soft"
                    }`}
                  >
                    {/* Header Fase */}
                    <div
                      onClick={() => setExpandedPhase(isExpanded ? 0 : phase.id)}
                      className="p-4 sm:p-5 flex items-center justify-between cursor-pointer select-none"
                    >
                      <div className="flex items-center gap-3.5">
                        <div
                          className={`w-9 h-9 rounded-xl flex items-center justify-center font-mono font-extrabold text-sm ${
                            phase.status === "completed"
                              ? "bg-emerald-500 text-white"
                              : phase.status === "active"
                              ? "bg-una-orange text-white shadow-glow"
                              : "bg-zinc-200 text-zinc-600"
                          }`}
                        >
                          {phase.status === "completed" ? (
                            <Check className="w-5 h-5" />
                          ) : (
                            `0${phase.id}`
                          )}
                        </div>

                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="font-extrabold text-sm sm:text-base text-ink">
                              {phase.name}
                            </h4>
                            <span className="text-xs font-mono font-semibold text-muted">
                              ({phase.days})
                            </span>
                          </div>
                          <p className="text-xs text-muted mt-0.5 line-clamp-1">
                            {phase.focus}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span
                          className={`hidden sm:inline-flex px-2.5 py-1 rounded-full text-[11px] font-bold border ${statusBadge}`}
                        >
                          {statusLabel}
                        </span>
                        <div className="text-muted">
                          {isExpanded ? (
                            <ChevronDown className="w-5 h-5 text-una-orange" />
                          ) : (
                            <ChevronRight className="w-5 h-5" />
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Progress Bar Mini */}
                    {phase.status === "active" && (
                      <div className="w-full bg-peach/40 h-1.5">
                        <div
                          className="bg-una-orange h-1.5 transition-all duration-500"
                          style={{ width: `${phase.progressPct}%` }}
                        />
                      </div>
                    )}

                    {/* Expandable Details */}
                    {isExpanded && (
                      <div className="p-4 sm:p-5 pt-2 border-t border-subtle/70 bg-canvas/60 space-y-3">
                        <div className="flex items-center justify-between text-xs font-bold text-ink">
                          <span>Target Capaian: {phase.targetCount}</span>
                          <span className={`px-2 py-0.5 rounded text-[10px] border ${statusBadge}`}>
                            {statusLabel}
                          </span>
                        </div>

                        <ul className="space-y-1.5 text-xs text-ink/80">
                          {phase.details.map((item, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="text-una-orange font-bold">•</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>

                        {phase.status === "active" && (
                          <div className="pt-2 flex justify-end">
                            <Link
                              href="/materi"
                              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-una-orange hover:bg-una-orange-hover text-white text-xs font-bold shadow-glow transition-all"
                            >
                              <span>Buka 22 Modul Kurikulum</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* ================= 3. DAILY QUESTS & TARGET HARIAN ================= */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-extrabold text-base sm:text-lg text-ink flex items-center gap-2">
                  <Flame className="w-4 h-4 text-una-orange" />
                  Misi Belajar Hari Ini ({selectedDay})
                </h3>
                <p className="text-xs text-muted">
                  Selesaikan 3 tugas harian untuk menjaga streak dan menambah +150 XP!
                </p>
              </div>

              <span className="text-xs text-muted font-bold">
                {tasks.filter((t) => t.completed).length} dari {tasks.length} Selesai
              </span>
            </div>

            {/* Horizontal Week Strip */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
              {days.map((d) => {
                const isSelected = selectedDay === d.label;
                return (
                  <button
                    key={d.label}
                    onClick={() => setSelectedDay(d.label)}
                    className={`flex-1 min-w-[70px] py-3 px-2 rounded-2xl flex flex-col items-center justify-center transition-all border shadow-sm ${
                      isSelected
                        ? "bg-una-orange text-white shadow-glow border-una-orange"
                        : d.isToday
                        ? "bg-surface text-ink border-2 border-una-orange"
                        : "bg-surface text-muted border-subtle hover:bg-subtle"
                    }`}
                  >
                    <span className="text-[11px] font-bold uppercase tracking-wider">
                      {d.label}
                    </span>
                    <span className="text-xs font-mono font-bold mt-0.5">{d.date}</span>
                  </button>
                );
              })}
            </div>

            {/* Checklist Tasks */}
            <div className="space-y-2.5">
              {tasks.map((task) => (
                <div
                  key={task.id}
                  className={`p-4 rounded-card border shadow-soft flex items-center justify-between transition-all ${
                    task.completed
                      ? "bg-zinc-50 border-subtle opacity-75"
                      : "bg-surface border-subtle hover:border-una-orange/50"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <button
                      onClick={() => toggleTask(task.id)}
                      className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors shrink-0 ${
                        task.completed
                          ? "bg-emerald-500 text-white"
                          : "border-2 border-zinc-300 bg-white hover:border-una-orange"
                      }`}
                      aria-label="Tandai selesai"
                    >
                      {task.completed && <CheckCircle2 className="w-4 h-4" />}
                    </button>

                    <div className="min-w-0">
                      <h4
                        className={`text-xs sm:text-sm font-bold truncate ${
                          task.completed ? "line-through text-muted" : "text-ink"
                        }`}
                      >
                        {task.title}
                      </h4>
                      <div className="flex items-center gap-2 mt-1">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase border ${task.color}`}
                        >
                          {task.subtest}
                        </span>
                        <span className="flex items-center gap-1 text-[11px] text-muted">
                          <Clock className="w-3 h-3" /> {task.duration}
                        </span>
                        <span className="text-[10px] font-mono font-bold text-amber-600 bg-amber-50 px-1.5 py-0.2 rounded border border-amber-200">
                          {task.xp}
                        </span>
                      </div>
                    </div>
                  </div>

                  <Link
                    href={task.link}
                    className="shrink-0 ml-3 px-3.5 py-1.5 rounded-full bg-una-orange-soft hover:bg-una-orange text-una-orange hover:text-white text-xs font-bold shadow-sm flex items-center gap-1 transition-all"
                  >
                    <span>Mulai</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              ))}
            </div>
          </section>

          {/* ================= 4. UNABOT COPILOT MUTATION BANNER ================= */}
          <div className="p-5 rounded-hero bg-surface border-2 border-una-orange/40 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-soft">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 shrink-0 animate-3d-float">
                <Image
                  src="/assets/3d/unabot-mascot.webp"
                  alt="UnaBot Copilot"
                  fill
                  className="object-contain"
                />
              </div>
              <div>
                <h4 className="font-extrabold text-sm sm:text-base text-ink">
                  Ingin Jadwal & Target Disesuaikan Otomatis?
                </h4>
                <p className="text-xs text-muted mt-0.5">
                  UnaBot Copilot dapat merombak rencana belajarmu dan <strong>langsung mengupdate database Supabase</strong>.
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                // Trigger floating copilot window
                const floatingBtn = document.querySelector('button[aria-label="Buka UnaBot AI Copilot"]') as HTMLButtonElement;
                if (floatingBtn) floatingBtn.click();
              }}
              className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-una-orange hover:bg-una-orange-hover text-white font-extrabold text-xs shadow-glow transition-all flex items-center justify-center gap-2 whitespace-nowrap active:scale-95"
            >
              <Zap className="w-4 h-4 fill-current" />
              <span>Tanya UnaBot & Update Database</span>
            </button>
          </div>
        </main>
      </div>

      <DesktopRightPanel />
      <FloatingBottomDock />
    </div>
  );
}
