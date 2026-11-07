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

      // Jika user login, cek juga tabel tryout_sessions di Supabase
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

  // Tombol Demo untuk Memuat Contoh Soal jika User Ingin Eksplorasi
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

  // Panggil UnaBot Copilot dengan Prompt Otomatis
  const handleAskUnaBotWithPrompt = (promptText: string) => {
    const floatingBtn = document.querySelector('button[aria-label="Buka UnaBot AI Copilot"]') as HTMLButtonElement;
    if (floatingBtn) {
      floatingBtn.click();
      setTimeout(() => {
        const inputField = document.querySelector('input[placeholder*="Tanyakan pada UnaBot"]') as HTMLInputElement;
        if (inputField) {
          inputField.value = promptText;
          const form = inputField.closest("form");
          if (form) form.requestSubmit();
        }
      }, 300);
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
                Pantau tryout dan soal tersimpan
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
                  {tryoutHistory.length > 0 ? "Selesai Dikerjakan" : "Belum Ada"}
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
                  {savedQuestions.length > 0 ? "Tersimpan di SRS" : "Belum Ada"}
                </span>
              </div>
            </div>
          </div>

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

                  <Link
                    href="/materi"
                    className="px-4 py-2 rounded-full bg-una-orange hover:bg-una-orange-hover text-white font-bold text-xs shadow-glow transition-all whitespace-nowrap self-start sm:self-auto"
                  >
                    Mulai Ulas Cepat
                  </Link>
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

                    {/* Question Title 2 Baris Sesuai Screenshot 2 */}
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
                      Anda belum pernah menyelesaikan simulasi ujian. Mulai Tryout 110 soal perdanamu sekarang untuk mengukur kesiapan dan mendeteksi titik bocor skor!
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
                            TWK: {item.scoreTwk}
                          </span>
                          <span className="px-2 py-0.5 rounded bg-tiu text-[#0D47A1]">
                            TIU: {item.scoreTiu}
                          </span>
                          <span className="px-2 py-0.5 rounded bg-tkp text-[#4A148C]">
                            TKP: {item.scoreTkp}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 self-end sm:self-auto">
                        {/* Tombol Analisis Titik Bocor AI */}
                        <button
                          onClick={() =>
                            handleAskUnaBotWithPrompt(
                              `Halo UnaBot, tolong evaluasi hasil tryout saya dengan total skor ${item.totalScore} (TWK: ${item.scoreTwk}, TIU: ${item.scoreTiu}, TKP: ${item.scoreTkp}). Di subtes mana titik bocor skor terbesar saya dan apa langkah perbaikannya?`
                            )
                          }
                          className="px-3.5 py-2 rounded-full bg-surface border border-una-orange/30 text-una-orange hover:bg-peach/50 text-xs font-bold flex items-center gap-1.5 transition-all shadow-sm"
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

      <DesktopRightPanel />
      <FloatingBottomDock />
    </div>
  );
}
