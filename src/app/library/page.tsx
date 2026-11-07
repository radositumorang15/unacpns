"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { TopBar } from "@/components/nav/TopBar";
import { FloatingBottomDock } from "@/components/nav/FloatingBottomDock";
import { DesktopSidebar } from "@/components/nav/DesktopSidebar";
import { DesktopRightPanel } from "@/components/nav/DesktopRightPanel";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import {
  Bookmark,
  Download,
  Star,
  CheckCircle2,
  XCircle,
  ArrowUpRight,
  Sparkles,
  RotateCcw,
  BookOpen,
  HelpCircle,
  FileText,
  Lightbulb,
  Clock,
  ArrowRight,
  Bot,
  Play,
  Trash2,
  Zap,
  X,
  Target,
  TrendingUp,
  AlertTriangle,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useUserStore } from "@/store/useUserStore";

interface SavedQuestionItem {
  id: string;
  number?: number;
  subtest: "TWK" | "TIU" | "TKP";
  topic: string;
  title: string;
  rating: string;
  savedAt: string;
  srsDue: string;
  bg: string;
  border: string;
  chipText: string;
  icon3d: string;
  link: string;
}

interface TryoutHistoryItem {
  id: string;
  packageTitle: string;
  date: string;
  totalScore: number;
  scoreTwk: number;
  scoreTiu: number;
  scoreTkp: number;
  isPassed: boolean;
  formation: string;
}

export default function LibraryPage() {
  const supabase = createClient();
  const { user } = useUserStore();

  const [activeTab, setActiveTab] = useState<"tersimpan" | "riwayat" | "catatan">("tersimpan");
  const [savedQuestions, setSavedQuestions] = useState<SavedQuestionItem[]>([]);
  const [tryoutHistory, setTryoutHistory] = useState<TryoutHistoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Modal State untuk Evaluasi AI Titik Bocor
  const [evalModalItem, setEvalModalItem] = useState<TryoutHistoryItem | null>(null);

  // Modal State untuk Ulas SRS Spaced Repetition Interaktif
  const [isSrsModalOpen, setIsSrsModalOpen] = useState(false);
  const [srsCurrentIndex, setSrsCurrentIndex] = useState(0);
  const [srsShowAnswer, setSrsShowAnswer] = useState(false);

  // Default Catatan AI & Trik Cepat
  const [quickNotes, setQuickNotes] = useState([
    {
      id: "note-1",
      title: "Jembatan Keledai Tata Urutan UU (UU 12/2011)",
      tag: "TWK • Hafalan",
      content:
        "UUD 45 → TAP MPR → UU / PERPPU → PP → PERPRES → PERDA PROV → PERDA KAB/KOTA. (Ingat: 'Udang Taplak Untuk Pak Presiden Provinsi Kota')",
    },
    {
      id: "note-2",
      title: "Trik Cepat Perbandingan Terbalik TIU",
      tag: "TIU • Rumus Kilat",
      content:
        "Jika pekerja ditambah, hari berkurang. Rumus: (Pekerja 1 × Waktu 1) = (Pekerja 2 × Waktu 2). Jika terhenti X hari, kalikan sisa pekerja dengan sisa hari.",
    },
    {
      id: "note-3",
      title: "Pola Opsi 5 Poin TKP Jejaring Kerja",
      tag: "TKP • Strategi",
      content:
        "Pilih jawaban yang: 1) Terbuka mendengar pendapat, 2) Berinisiatif menghubungkan tim, 3) Tidak mengutamakan ego pribadi, 4) Menyediakan solusi win-win.",
    },
  ]);

  // Load Real Data dari LocalStorage dan Supabase
  useEffect(() => {
    async function loadRealData() {
      setLoading(true);

      // 1. Ambil Bookmark Soal Tersimpan dari LocalStorage
      let loadedBookmarks: SavedQuestionItem[] = [];
      if (typeof window !== "undefined") {
        try {
          const rawBm = localStorage.getItem("unacpns_bookmarks");
          if (rawBm) {
            loadedBookmarks = JSON.parse(rawBm);
          }
        } catch {
          // ignore
        }
      }
      setSavedQuestions(loadedBookmarks);

      // 2. Ambil Riwayat Tryout dari Supabase (jika login) atau LocalStorage
      let loadedHistory: TryoutHistoryItem[] = [];
      if (typeof window !== "undefined") {
        try {
          const rawHist = localStorage.getItem("unacpns_exam_history");
          if (rawHist) {
            loadedHistory = JSON.parse(rawHist);
          }
        } catch {
          // ignore
        }
      }

      // Jika user login, sinkronkan juga tabel tryout_sessions di Supabase
      if (user?.id) {
        try {
          const { data: dbSessions } = await supabase
            .from("tryout_sessions")
            .select(`
              id,
              score_twk,
              score_tiu,
              score_tkp,
              total_score,
              is_passed,
              formation_used,
              created_at,
              tryout_packages ( title )
            `)
            .eq("user_id", user.id)
            .eq("status", "COMPLETED")
            .order("created_at", { ascending: false });

          if (dbSessions && dbSessions.length > 0) {
            const mapped = dbSessions.map((s: any) => ({
              id: s.id,
              packageTitle: s.tryout_packages?.title || "Tryout SKD CPNS BKN",
              date: new Date(s.created_at).toLocaleDateString("id-ID", {
                day: "numeric",
                month: "short",
                hour: "2-digit",
                minute: "2-digit",
              }),
              totalScore: s.total_score || 0,
              scoreTwk: s.score_twk || 0,
              scoreTiu: s.score_tiu || 0,
              scoreTkp: s.score_tkp || 0,
              isPassed: Boolean(s.is_passed),
              formation: s.formation_used || "UMUM",
            }));

            // Gabungkan tanpa duplikasi ID
            const existingIds = new Set(loadedHistory.map((h) => h.id));
            mapped.forEach((m) => {
              if (!existingIds.has(m.id)) {
                loadedHistory.push(m);
              }
            });
          }
        } catch (err) {
          console.error("Gagal sinkron database riwayat:", err);
        }
      }

      setTryoutHistory(loadedHistory);
      setLoading(false);
    }

    loadRealData();
  }, [user, supabase]);

  // Bersihkan Riwayat Tryout
  const handleClearHistory = () => {
    if (confirm("Apakah Anda yakin ingin mengosongkan riwayat tryout di perangkat ini?")) {
      setTryoutHistory([]);
      if (typeof window !== "undefined") {
        localStorage.removeItem("unacpns_exam_history");
      }
    }
  };

  // Muat Contoh Soal SRS jika User Belum Ada Bookmark
  const handleLoadDemoBookmarks = () => {
    const demoItems: SavedQuestionItem[] = [
      {
        id: "demo-1",
        subtest: "TIU",
        topic: "Numerik Deret Bertingkat",
        title: "Pola Bilangan Bertingkat Dua (+3, +6, +12, +24) & Pecahan Campuran",
        rating: "4.9",
        savedAt: "Baru saja",
        srsDue: "Ulas Besok (H+1)",
        bg: "bg-tiu",
        border: "border-[#BBDEFB]",
        chipText: "text-[#0D47A1]",
        icon3d: "/assets/3d/icon-3d-tiu.webp",
        link: "/materi/belajar/M09/M09-1A",
      },
      {
        id: "demo-2",
        subtest: "TWK",
        topic: "Pilar Negara",
        title: "Hierarki Peraturan Perundang-undangan RI Sesuai UU No. 12/2011",
        rating: "4.9",
        savedAt: "Kemarin",
        srsDue: "Ulas Hari Ini (H+3)",
        bg: "bg-twk",
        border: "border-[#C8E6C9]",
        chipText: "text-[#1B5E20]",
        icon3d: "/assets/3d/icon-3d-twk.webp",
        link: "/materi/belajar/M02/M02-2A",
      },
      {
        id: "demo-3",
        subtest: "TKP",
        topic: "Pelayanan Publik Bebas Pungli",
        title: "Penanganan Dilema SOP Pasien Gawat Darurat vs Verifikasi Berkas Administrasi",
        rating: "4.8",
        savedAt: "3 hari lalu",
        srsDue: "Ulas Hari Ini (H+7)",
        bg: "bg-tkp",
        border: "border-[#E1BEE7]",
        chipText: "text-[#4A148C]",
        icon3d: "/assets/3d/icon-3d-tkp.webp",
        link: "/materi/belajar/M16/M16-1A",
      },
    ];

    setSavedQuestions(demoItems);
    if (typeof window !== "undefined") {
      localStorage.setItem("unacpns_bookmarks", JSON.stringify(demoItems));
    }
  };

  // Hapus Bookmark
  const handleDeleteBookmark = (id: string) => {
    const updated = savedQuestions.filter((q) => q.id !== id);
    setSavedQuestions(updated);
    if (typeof window !== "undefined") {
      localStorage.setItem("unacpns_bookmarks", JSON.stringify(updated));
    }
  };

  // Navigasi ke UnaBot dengan prompt otomatis
  const handleAskUnaBotWithPrompt = (promptText: string) => {
    if (typeof window !== "undefined") {
      window.location.href = `/ai-tutor?q=${encodeURIComponent(promptText)}`;
    }
  };

  return (
    <div className="flex min-h-screen bg-canvas">
      <DesktopSidebar />

      <div className="flex-1 flex flex-col min-w-0 pb-28 md:pb-12">
        <TopBar />

        <main className="max-w-4xl w-full mx-auto px-4 sm:px-6 py-4 space-y-6">
          {/* Header Sesuai DESIGN.md Section 5.4: Judul kata 'Koleksi' oranye */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight font-sans">
                <span className="text-una-orange">Koleksi</span> Saya
              </h2>
              <p className="text-xs sm:text-sm text-muted mt-0.5 font-body">
                Pantau riwayat simulasi CAT dan bank soal tersimpan Spaced Repetition (SRS)
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="px-3.5 py-1.5 rounded-full bg-peach text-una-orange text-xs font-mono font-bold flex items-center gap-1.5 border border-una-orange/30">
                <Sparkles className="w-3.5 h-3.5" />
                SRS Spaced Repetition Aktif
              </span>
            </div>
          </div>

          {/* Dua Kartu Counter Berdampingan Sesuai Data Real */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div className="p-4 rounded-card bg-surface border border-subtle shadow-soft flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-control bg-tiu border border-[#BBDEFB] flex items-center justify-center font-mono font-extrabold text-xl text-[#0D47A1]">
                {String(tryoutHistory.length).padStart(2, "0")}
              </div>
              <div>
                <span className="block font-bold text-xs sm:text-sm text-ink leading-tight font-sans">
                  Tryout
                </span>
                <span className="text-[11px] text-muted font-medium font-body">
                  {tryoutHistory.length > 0 ? "Selesai Dikerjakan" : "Belum Ada Riwayat"}
                </span>
              </div>
            </div>

            <div className="p-4 rounded-card bg-surface border border-subtle shadow-soft flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-control bg-[#FFF8E1] border border-[#FFE082] flex items-center justify-center font-mono font-extrabold text-xl text-[#F57F17]">
                {String(savedQuestions.length).padStart(2, "0")}
              </div>
              <div>
                <span className="block font-bold text-xs sm:text-sm text-ink leading-tight font-sans">
                  Soal
                </span>
                <span className="text-[11px] text-muted font-medium font-body">
                  {savedQuestions.length > 0 ? "Tersimpan di SRS" : "Belum Ada Soal"}
                </span>
              </div>
            </div>
          </div>

          {/* Ringkasan Progress Performa Ujian (Passing Grade BKN) */}
          {tryoutHistory.length > 0 && (
            <div className="p-4 sm:p-5 rounded-card bg-surface border border-subtle shadow-soft flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-ink font-sans">
                    Progres Kesiapan SKD Anda
                  </h4>
                  <p className="text-xs text-muted font-body">
                    Rata-rata Skor:{" "}
                    <strong>
                      {Math.round(
                        tryoutHistory.reduce((a, b) => a + b.totalScore, 0) /
                          tryoutHistory.length
                      )}
                    </strong>{" "}
                    / 550 · Tingkat Kelulusan PG:{" "}
                    <strong>
                      {Math.round(
                        (tryoutHistory.filter((t) => t.isPassed).length /
                          tryoutHistory.length) *
                          100
                      )}
                      %
                    </strong>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-auto">
                <button
                  onClick={handleClearHistory}
                  className="px-3 py-1.5 rounded-full bg-rose-50 text-rose-700 hover:bg-rose-100 text-xs font-bold transition-colors flex items-center gap-1"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Bersihkan Riwayat</span>
                </button>
              </div>
            </div>
          )}

          {/* Banner Edukasi Fungsi Koleksi Saya */}
          <div className="p-4 sm:p-5 rounded-hero bg-peach/70 border border-subtle text-xs text-ink space-y-2.5 shadow-soft">
            <div className="flex items-center gap-2 font-bold text-ink text-sm font-sans">
              <HelpCircle className="w-4 h-4 text-una-orange" />
              <span>Untuk Apa Menu &quot;Koleksi Saya&quot; Ini?</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              <div className="p-3.5 rounded-card bg-surface border border-subtle shadow-soft">
                <span className="font-extrabold text-ink block mb-1 font-sans">
                  1. Bank Soal Sukar & SRS
                </span>
                <p className="text-[11px] text-muted leading-relaxed font-body">
                  Soal yang Anda bookmark saat ujian/latihan dijadwalkan ulang otomatis (H+1, H+3, H+7) agar otak tidak mengulangi kesalahan serupa.
                </p>
              </div>

              <div className="p-3.5 rounded-card bg-surface border border-subtle shadow-soft">
                <span className="font-extrabold text-ink block mb-1 font-sans">
                  2. Riwayat & Rapor CAT
                </span>
                <p className="text-[11px] text-muted leading-relaxed font-body">
                  Menyimpan rekam jejak skor total dan per-subtes seluruh paket CAT, lengkap dengan evaluasi Passing Grade KepmenPAN-RB 321/2024.
                </p>
              </div>

              <div className="p-3.5 rounded-card bg-surface border border-subtle shadow-soft">
                <span className="font-extrabold text-ink block mb-1 font-sans">
                  3. Catatan Kilat & Trik AI
                </span>
                <p className="text-[11px] text-muted leading-relaxed font-body">
                  Tempat menyimpan trik eliminasi 10 detik, jembatan keledai, dan cheat-sheet untuk dibaca kilat sebelum ujian.
                </p>
              </div>
            </div>
          </div>

          {/* Segmented Control Pill: 3 Tab */}
          <SegmentedControl
            options={[
              { value: "tersimpan", label: `Soal Tersimpan (${savedQuestions.length})` },
              { value: "riwayat", label: `Riwayat Tryout (${tryoutHistory.length})` },
              { value: "catatan", label: "Catatan & Cheat Sheet" },
            ]}
            value={activeTab}
            onChange={(val) => setActiveTab(val as any)}
          />

          {/* ================= 1. TAB SOAL TERSIMPAN (SRS) ================= */}
          {activeTab === "tersimpan" && (
            <div className="space-y-3">
              {savedQuestions.length > 0 && (
                <div className="p-4 bg-surface rounded-card border border-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-soft">
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-8 rounded-full bg-peach text-una-orange flex items-center justify-center shrink-0">
                      <RotateCcw className="w-4 h-4" />
                    </span>
                    <div>
                      <span className="font-extrabold text-xs sm:text-sm text-ink block font-sans">
                        Jadwal Pengulangan Berkala (SRS)
                      </span>
                      <span className="text-[11px] text-muted font-body">
                        {savedQuestions.length} soal tersimpan siap diulas untuk memperkuat daya ingat.
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setSrsCurrentIndex(0);
                      setSrsShowAnswer(false);
                      setIsSrsModalOpen(true);
                    }}
                    className="px-4 py-2 rounded-full bg-una-orange hover:bg-una-orange-hover text-white font-bold text-xs shadow-glow transition-all whitespace-nowrap self-start sm:self-auto"
                  >
                    Mulai Ulas Cepat (SRS)
                  </button>
                </div>
              )}

              {/* List Soal Tersimpan atau Empty State */}
              {savedQuestions.length === 0 ? (
                <div className="p-8 sm:p-10 rounded-card bg-surface border border-subtle shadow-soft text-center space-y-4">
                  <div className="relative w-20 h-20 mx-auto opacity-75">
                    <Image
                      src="/assets/3d/unabot-mascot.webp"
                      alt="UnaBot Mascot"
                      fill
                      className="object-contain"
                    />
                  </div>
                  <div className="max-w-md mx-auto">
                    <h3 className="font-extrabold text-base text-ink font-sans">
                      Belum Ada Soal yang Ditandai
                    </h3>
                    <p className="text-xs text-muted mt-1 leading-relaxed font-body">
                      Saat mengerjakan latihan atau meninjau pembahasan tryout, klik ikon <strong>Bookmark</strong> pada soal-soal sulit agar otomatis tersimpan di sini untuk ulasan berkala.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <Link
                      href="/materi"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-una-orange text-white text-xs font-bold shadow-glow hover:bg-una-orange-hover transition-all"
                    >
                      <span>Buka Bank Materi</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <button
                      onClick={handleLoadDemoBookmarks}
                      className="px-4 py-2 rounded-full bg-subtle hover:bg-zinc-200 text-ink text-xs font-bold transition-all"
                    >
                      Muat Contoh Soal SRS
                    </button>
                  </div>
                </div>
              ) : (
                savedQuestions.map((q) => (
                  <div
                    key={q.id}
                    className={`p-5 rounded-card card-texture border ${q.bg} ${q.border} shadow-soft relative overflow-hidden`}
                  >
                    {/* Ikon 3D Subtes di Pojok Kanan Atas */}
                    <div className="absolute top-4 right-4 w-14 h-14 pointer-events-none drop-shadow-[0_8px_12px_rgba(0,0,0,.08)]">
                      <Image
                        src={q.icon3d}
                        alt={q.subtest}
                        width={56}
                        height={56}
                        className="object-contain"
                      />
                    </div>

                    {/* Top Bar: Subtest Chip & Rating */}
                    <div className="flex items-center gap-2 mb-3 pr-16">
                      <span
                        className={`px-2.5 py-0.5 rounded-full bg-white/70 backdrop-blur-sm text-[11px] font-bold ${q.chipText}`}
                      >
                        {q.subtest} · {q.topic}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-amber-200/80 text-amber-900 text-[10px] font-mono font-bold">
                        {q.srsDue}
                      </span>
                    </div>

                    {/* Question Title */}
                    <h4 className="font-bold text-base sm:text-lg text-ink leading-snug mb-4 pr-16 line-clamp-2 font-sans">
                      {q.title}
                    </h4>

                    {/* Footer: Tindakan AI & Navigasi */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-black/5">
                      <span className="text-xs text-ink/70 font-medium font-body">
                        {q.savedAt}
                      </span>

                      <div className="flex items-center gap-2">
                        {/* Tombol Tanya UnaBot Trik Cepat */}
                        <button
                          onClick={() =>
                            handleAskUnaBotWithPrompt(
                              `Halo UnaBot, tolong jelaskan trik cepat 10 detik dan cara eliminasi opsi salah untuk soal ${q.subtest} topik ${q.topic}: "${q.title}"!`
                            )
                          }
                          className="px-3.5 py-1.5 rounded-full bg-surface border border-una-orange/30 text-una-orange hover:bg-peach/50 text-xs font-bold flex items-center gap-1.5 shadow-sm transition-all"
                        >
                          <Zap className="w-3.5 h-3.5 fill-current" />
                          <span>Trik Cepat AI</span>
                        </button>

                        <Link
                          href={q.link}
                          className="px-3.5 py-1.5 rounded-full bg-una-orange hover:bg-una-orange-hover text-white text-xs font-bold shadow-glow flex items-center gap-1.5 transition-all"
                        >
                          <span>Pelajari</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>

                        <button
                          onClick={() => handleDeleteBookmark(q.id)}
                          title="Hapus dari Bookmark"
                          className="w-9 h-9 rounded-full bg-white text-rose-600 hover:bg-rose-50 flex items-center justify-center shadow-soft transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* ================= 2. TAB RIWAYAT TRYOUT ================= */}
          {activeTab === "riwayat" && (
            <div className="space-y-3">
              {tryoutHistory.length === 0 ? (
                <div className="p-8 sm:p-10 rounded-card bg-surface border border-subtle shadow-soft text-center space-y-4">
                  <div className="relative w-24 h-24 mx-auto animate-3d-float">
                    <Image
                      src="/assets/3d/unabot-mascot.webp"
                      alt="UnaBot Mascot"
                      fill
                      className="object-contain"
                    />
                  </div>
                  <div className="max-w-md mx-auto">
                    <h3 className="font-extrabold text-base sm:text-lg text-ink font-sans">
                      Belum Ada Riwayat Tryout CAT
                    </h3>
                    <p className="text-xs sm:text-sm text-muted mt-1 leading-relaxed font-body">
                      Anda belum pernah menyelesaikan simulasi ujian. Mulai Tryout 110 butir soal perdanamu sekarang untuk mengukur kesiapan dan mendeteksi titik bocor skor!
                    </p>
                  </div>
                  <Link
                    href="/tryout"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-una-orange hover:bg-una-orange-hover text-white text-xs sm:text-sm font-extrabold shadow-glow transition-all"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>Mulai Tryout Perdana (110 Soal)</span>
                  </Link>
                </div>
              ) : (
                tryoutHistory.map((item) => (
                  <div
                    key={item.id}
                    className="p-5 rounded-card bg-surface border border-subtle shadow-soft space-y-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h4 className="font-bold text-base text-ink leading-tight font-sans">
                          {item.packageTitle}
                        </h4>
                        <span className="text-xs text-muted font-body mt-0.5 block">
                          Diselesaikan: {item.date} · Formasi: {item.formation}
                        </span>
                      </div>

                      <span
                        className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold ${
                          item.isPassed
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-rose-100 text-rose-800"
                        }`}
                      >
                        {item.isPassed ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" /> Lulus Passing Grade
                          </>
                        ) : (
                          <>
                            <XCircle className="w-3.5 h-3.5" /> Belum Lulus
                          </>
                        )}
                      </span>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-subtle">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl font-extrabold font-mono text-ink">
                          {item.totalScore}
                        </span>
                        <div className="flex flex-wrap gap-1.5 text-[11px] font-mono">
                          <span className="px-2 py-0.5 rounded bg-twk text-[#1B5E20]">
                            TWK: {item.scoreTwk} / 65
                          </span>
                          <span className="px-2 py-0.5 rounded bg-tiu text-[#0D47A1]">
                            TIU: {item.scoreTiu} / 80
                          </span>
                          <span className="px-2 py-0.5 rounded bg-tkp text-[#4A148C]">
                            TKP: {item.scoreTkp} / 166
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 self-end sm:self-auto">
                        {/* Tombol Analisis Titik Bocor AI */}
                        <button
                          onClick={() => setEvalModalItem(item)}
                          className="px-3.5 py-2 rounded-full bg-peach/80 border border-una-orange/30 text-una-orange hover:bg-peach text-xs font-bold flex items-center gap-1.5 transition-all shadow-sm"
                        >
                          <Bot className="w-3.5 h-3.5" />
                          <span>Evaluasi AI</span>
                        </button>

                        <Link
                          href={`/ujian/${item.id}/hasil`}
                          className="inline-flex items-center justify-center gap-1 px-4 py-2 rounded-full bg-una-orange text-white font-bold text-xs shadow-glow hover:bg-una-orange-hover transition-colors"
                        >
                          <span>Rapor Detail</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* ================= 3. TAB CATATAN & CHEAT SHEET ================= */}
          {activeTab === "catatan" && (
            <div className="space-y-3">
              <div className="p-4 bg-surface rounded-card border border-subtle flex items-center justify-between shadow-soft">
                <div className="flex items-center gap-2">
                  <Lightbulb className="w-4 h-4 text-una-orange" />
                  <span className="text-xs font-bold text-ink">
                    Butuh Rumus atau Trik Baru untuk Materi Tertentu?
                  </span>
                </div>
                <button
                  onClick={() =>
                    handleAskUnaBotWithPrompt(
                      "Halo UnaBot, buatkan saya cheat-sheet ringkas berisi rumus cepat 10 detik yang paling sering keluar di TIU dan pola opsi bernilai 5 di TKP!"
                    )
                  }
                  className="px-3.5 py-1.5 rounded-full bg-una-orange hover:bg-una-orange-hover text-white text-xs font-bold shadow-glow transition-all"
                >
                  Minta UnaBot Buat Rumus Baru
                </button>
              </div>

              {quickNotes.map((note) => (
                <div
                  key={note.id}
                  className="p-5 rounded-card bg-surface border border-subtle shadow-soft space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-full bg-peach text-una-orange text-[10px] font-mono font-bold">
                      {note.tag}
                    </span>
                    <button className="text-muted hover:text-una-orange transition-colors">
                      <Download className="w-4 h-4" />
                    </button>
                  </div>

                  <h4 className="font-extrabold text-sm sm:text-base text-ink font-sans">
                    {note.title}
                  </h4>

                  <p className="text-xs sm:text-sm text-ink/80 bg-canvas p-3.5 rounded-card border border-subtle font-mono leading-relaxed">
                    {note.content}
                  </p>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>

      {/* ================= MODAL 1: EVALUASI AI TITIK BOCOR ================= */}
      {evalModalItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-surface rounded-2xl max-w-lg w-full p-6 border border-subtle shadow-dock space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-subtle">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-peach text-una-orange flex items-center justify-center">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-base text-ink font-sans">
                    Evaluasi Titik Bocor Skor AI
                  </h3>
                  <p className="text-xs text-muted font-body">
                    {evalModalItem.packageTitle}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setEvalModalItem(null)}
                className="w-8 h-8 rounded-full hover:bg-subtle flex items-center justify-center text-muted hover:text-ink"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Skor Total & Passing Grade Status */}
            <div className="p-4 rounded-xl bg-canvas border border-subtle flex items-center justify-between">
              <div>
                <span className="text-xs text-muted block">Skor Akhir Ujian:</span>
                <span className="text-2xl font-extrabold font-mono text-ink">
                  {evalModalItem.totalScore} <span className="text-sm text-muted">/ 550</span>
                </span>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-xs font-bold ${
                  evalModalItem.isPassed
                    ? "bg-emerald-100 text-emerald-800"
                    : "bg-rose-100 text-rose-800"
                }`}
              >
                {evalModalItem.isPassed ? "Lulus Passing Grade" : "Belum Lulus Passing Grade"}
              </span>
            </div>

            {/* Perbandingan Subtes vs Passing Grade KepmenPAN-RB 321/2024 */}
            <div className="space-y-2 text-xs">
              <span className="font-bold text-ink uppercase tracking-wider block">
                Status Per-Subtes:
              </span>
              <div className="space-y-1.5">
                <div className="flex items-center justify-between p-2.5 rounded-lg bg-twk/40 border border-[#D6E5A8]">
                  <span className="font-bold text-[#1B5E20]">TWK (Target Min: 65)</span>
                  <span className="font-mono font-bold">
                    {evalModalItem.scoreTwk} Poin{" "}
                    {evalModalItem.scoreTwk >= 65 ? "✅ Lulus" : "❌ Titik Bocor"}
                  </span>
                </div>
                <div className="flex items-center justify-between p-2.5 rounded-lg bg-tiu/40 border border-[#FFCBA4]">
                  <span className="font-bold text-[#0D47A1]">TIU (Target Min: 80)</span>
                  <span className="font-mono font-bold">
                    {evalModalItem.scoreTiu} Poin{" "}
                    {evalModalItem.scoreTiu >= 80 ? "✅ Lulus" : "❌ Titik Bocor"}
                  </span>
                </div>
                <div className="flex items-center justify-between p-2.5 rounded-lg bg-tkp/40 border border-[#E1BEE7]">
                  <span className="font-bold text-[#4A148C]">TKP (Target Min: 166)</span>
                  <span className="font-mono font-bold">
                    {evalModalItem.scoreTkp} Poin{" "}
                    {evalModalItem.scoreTkp >= 166 ? "✅ Lulus" : "❌ Titik Bocor"}
                  </span>
                </div>
              </div>
            </div>

            {/* Rekomendasi Aksi Cepat AI */}
            <div className="p-3.5 rounded-xl bg-peach/60 border border-una-orange/20 text-xs text-ink space-y-1.5">
              <span className="font-extrabold text-una-orange flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" /> Rekomendasi UnaBot:
              </span>
              <p className="text-muted leading-relaxed">
                {evalModalItem.scoreTiu < 80
                  ? "Fokus perkuat materi Perbandingan Senilai/Berbalik Nilai dan Deret Angka TIU untuk mengamankan minimal 80 poin."
                  : evalModalItem.scoreTwk < 65
                  ? "Fokus ulas Pasal 7C, 27-34 UUD 1945 dan sejarah perjuangan bangsa untuk menambah minimal 15 poin TWK."
                  : "Pertahankan performa konsisten Anda dan perbanyak simulasi manajemen waktu 100 menit 110 butir soal."}
              </p>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setEvalModalItem(null)}
                className="px-4 py-2 rounded-full bg-subtle text-ink font-bold text-xs hover:bg-zinc-200 transition-colors"
              >
                Tutup
              </button>
              <button
                onClick={() =>
                  handleAskUnaBotWithPrompt(
                    `Halo UnaBot, tolong beri saya strategi latihan intensif untuk meningkatkan skor dari ${evalModalItem.totalScore} agar tembus di atas 450 poin!`
                  )
                }
                className="px-5 py-2 rounded-full bg-una-orange text-white font-bold text-xs shadow-glow hover:bg-una-orange-hover transition-all flex items-center gap-1.5"
              >
                <span>Tanya Lanjut ke UnaBot</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ================= MODAL 2: INTERAKTIF SRS SPACED REPETITION ================= */}
      {isSrsModalOpen && savedQuestions.length > 0 && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-surface rounded-2xl max-w-lg w-full p-6 border border-subtle shadow-dock space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-subtle">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-full bg-peach text-una-orange flex items-center justify-center font-bold text-xs">
                  {srsCurrentIndex + 1}/{savedQuestions.length}
                </span>
                <span className="font-extrabold text-sm text-ink font-sans">
                  Sesi Ulas Spaced Repetition (SRS)
                </span>
              </div>
              <button
                onClick={() => setIsSrsModalOpen(false)}
                className="w-8 h-8 rounded-full hover:bg-subtle flex items-center justify-center text-muted hover:text-ink"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Kartu Soal */}
            <div className="p-4 rounded-xl bg-canvas border border-subtle space-y-3">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded-full bg-peach text-una-orange text-[10px] font-bold">
                  {savedQuestions[srsCurrentIndex]?.subtest} · {savedQuestions[srsCurrentIndex]?.topic}
                </span>
                <span className="text-[10px] text-muted font-mono">
                  {savedQuestions[srsCurrentIndex]?.srsDue}
                </span>
              </div>

              <p className="font-bold text-sm text-ink leading-relaxed font-sans">
                {savedQuestions[srsCurrentIndex]?.title}
              </p>

              {srsShowAnswer ? (
                <div className="p-3.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-950 space-y-1.5 animate-in fade-in duration-200">
                  <span className="font-bold block">💡 Solusi & Trik Kilat:</span>
                  <p className="leading-relaxed">
                    Terapkan identifikasi kata kunci utama, eliminasi opsi yang tidak relevan, dan periksa rasio kelipatan akhir.
                  </p>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setSrsShowAnswer(true)}
                  className="w-full py-2.5 rounded-lg bg-surface border border-dashed border-una-orange/40 text-una-orange font-bold text-xs hover:bg-peach/30 transition-colors"
                >
                  Tampilkan Kunci & Trik Cepat AI
                </button>
              )}
            </div>

            {/* Tombol Aksi Pengulangan SRS */}
            <div className="grid grid-cols-2 gap-2 pt-2">
              <button
                onClick={() => {
                  setSrsShowAnswer(false);
                  if (srsCurrentIndex < savedQuestions.length - 1) {
                    setSrsCurrentIndex(srsCurrentIndex + 1);
                  } else {
                    setIsSrsModalOpen(false);
                    alert("Hebat! Anda telah menyelesaikan seluruh ulasan berkala hari ini.");
                  }
                }}
                className="py-2.5 px-3 rounded-full bg-rose-50 text-rose-700 hover:bg-rose-100 font-bold text-xs transition-colors text-center"
              >
                Masih Sukar (Ulangi H+1)
              </button>

              <button
                onClick={() => {
                  setSrsShowAnswer(false);
                  if (srsCurrentIndex < savedQuestions.length - 1) {
                    setSrsCurrentIndex(srsCurrentIndex + 1);
                  } else {
                    setIsSrsModalOpen(false);
                    alert("Luar biasa! Seluruh materi telah dikuasai dan dijadwalkan ulang ke H+7.");
                  }
                }}
                className="py-2.5 px-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm transition-colors text-center"
              >
                Sudah Paham (Jadwalkan H+7)
              </button>
            </div>
          </div>
        </div>
      )}

      <DesktopRightPanel />
      <FloatingBottomDock />
    </div>
  );
}
