"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Award,
  Clock,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Zap,
  BookOpen,
  Trophy,
  History,
  Lock,
  ChevronRight,
  Play,
  RotateCcw,
} from "lucide-react";
import { TopBar } from "@/components/nav/TopBar";
import { FloatingBottomDock } from "@/components/nav/FloatingBottomDock";
import { DesktopSidebar } from "@/components/nav/DesktopSidebar";
import { DesktopRightPanel } from "@/components/nav/DesktopRightPanel";
import { createClient } from "@/lib/supabase/client";
import { get as idbGet } from "idb-keyval";
import { useUserStore } from "@/store/useUserStore";
import rawManifest from "@/data/packages/packages_manifest.json";

interface TryoutPackage {
  id: string;
  title: string;
  description: string;
  is_premium: boolean;
  status: string;
  total_questions: number;
  duration_minutes: number;
}

interface RecentSession {
  id: string;
  package_title: string;
  score_twk: number;
  score_tiu: number;
  score_tkp: number;
  total_score: number;
  is_passed: boolean;
  created_at: string;
}

export default function TryoutHubPage() {
  const supabase = createClient();
  const { profile, user } = useUserStore();

  const [packages, setPackages] = useState<TryoutPackage[]>([]);
  const [recentSessions, setRecentSessions] = useState<RecentSession[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"akbar" | "drill">("akbar");

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);

        // 1. Ambil Paket Tryout dari Manifest 10 Paket Resmi (Partition dari Bank Soal 3000)
        const basePackages: TryoutPackage[] = (rawManifest as any[]).map((m) => ({
          id: m.id,
          title: m.title,
          description: m.desc,
          is_premium: m.is_premium,
          status: "published",
          total_questions: 110,
          duration_minutes: 100,
        }));

        // 2. Tambahkan Paket Master Bank Soal Hasil Impor PDF
        const customPkg1: TryoutPackage = {
          id: "custom-package-tiu",
          title: "Tryout Akbar Subtes TIU tocpns (180 Soal Hasil Impor PDF)",
          description: "180 butir naskah asli TIU terverifikasi BKN: Kemampuan Verbal, Bahasa Indonesia, Matematika Dasar 1 & 2, dan MTK Analitis 1 & 2.",
          is_premium: false,
          status: "published",
          total_questions: 180,
          duration_minutes: 100,
        };

        const customPkg2: TryoutPackage = {
          id: "custom-package-pasti-bisa",
          title: "Tryout Prediksi Pasti Bisa Lolos CPNS & BUMN (133 Soal)",
          description: "Naskah 133 butir soal teruji standar CAT: 30 TWK, 35 TIU, 45 TKP, dan 23 materi seleksi pegawai BUMN.",
          is_premium: false,
          status: "published",
          total_questions: 133,
          duration_minutes: 100,
        };

        const customPkg3: TryoutPackage = {
          id: "custom-package-panduan-cpns",
          title: "Tryout Akbar Master Panduan Lengkap CPNS (Koleksi 692 Soal)",
          description: "Simulasi 110 butir soal pilihan terbaik dari bank naskah master 692 butir soal: TWK, TIU, TKP, dan Pembahasan Trik Cepat.",
          is_premium: false,
          status: "published",
          total_questions: 110,
          duration_minutes: 100,
        };

        let allPackages = [...basePackages, customPkg1, customPkg2, customPkg3];

        // 3. Cek apakah ada soal kustom tambahan dari IndexedDB / LocalStorage
        try {
          let customQuestionsList: any[] = [];
          const idbCustom = await idbGet("unacpns_custom_questions");
          if (Array.isArray(idbCustom) && idbCustom.length > 0) {
            customQuestionsList = idbCustom;
          } else {
            const rawCustom = localStorage.getItem("unacpns_custom_questions");
            if (rawCustom) {
              const parsed = JSON.parse(rawCustom);
              if (Array.isArray(parsed)) customQuestionsList = parsed;
            }
          }

          if (customQuestionsList.length > 0) {
            const extraPkg: TryoutPackage = {
              id: "custom-package-pdf",
              title: `Tryout Bank Soal Kustom Unggahan Anda (${customQuestionsList.length} Soal)`,
              description: `Koleksi ${customQuestionsList.length} butir butir soal pilihan ganda yang baru saja Anda impor dan simpan dari dokumen PDF di menu Admin Impor.`,
              is_premium: false,
              status: "published",
              total_questions: customQuestionsList.length,
              duration_minutes: customQuestionsList.length <= 35 ? 35 : 100,
            };
            allPackages.push(extraPkg);
          }
        } catch {}

        // Sinkronkan dengan Supabase jika ada update status dari database
        const { data: pkgs } = await supabase
          .from("tryout_packages")
          .select("*")
          .order("created_at", { ascending: true });

        if (pkgs && pkgs.length > 0) {
          // Gabungkan atau utamakan paket database jika ada modifikasi
          const dbMap = new Map(pkgs.map((p: any) => [p.id, p]));
          const merged = allPackages.map((p) => {
            const dbItem = dbMap.get(p.id);
            return dbItem ? { ...p, ...dbItem } : p;
          });
          setPackages(merged);
        } else {
          setPackages(allPackages);
        }

        // 2. Ambil Riwayat Sesi Pengguna
        if (user) {
          const { data: sessions } = await supabase
            .from("tryout_sessions")
            .select(`
              id,
              score_twk,
              score_tiu,
              score_tkp,
              total_score,
              is_passed,
              started_at,
              tryout_packages ( title )
            `)
            .eq("user_id", user.id)
            .eq("status", "COMPLETED")
            .order("finished_at", { ascending: false })
            .limit(3);

          if (sessions) {
            setRecentSessions(
              sessions.map((s: any) => ({
                id: s.id,
                package_title: s.tryout_packages?.title || "Tryout SKD CPNS",
                score_twk: s.score_twk || 0,
                score_tiu: s.score_tiu || 0,
                score_tkp: s.score_tkp || 0,
                total_score: s.total_score || 0,
                is_passed: Boolean(s.is_passed),
                created_at: new Date(s.started_at).toLocaleDateString("id-ID", {
                  day: "numeric",
                  month: "short",
                }),
              }))
            );
          }
        }
      } catch (err) {
        console.error("Gagal memuat hub tryout:", err);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [supabase, user]);

  return (
    <div className="flex min-h-screen bg-canvas">
      {/* 1. Desktop Left Sidebar */}
      <DesktopSidebar />

      {/* 2. Main Content */}
      <div className="flex-1 flex flex-col min-w-0 pb-28 md:pb-12">
        <TopBar />

        <main className="max-w-4xl w-full mx-auto px-4 sm:px-6 py-4 space-y-6">
          {/* Header Title */}
          <div>
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-xl bg-una-orange/10 text-una-orange flex items-center justify-center font-bold">
                <Award className="w-4 h-4" />
              </span>
              <h1 className="text-xl sm:text-2xl font-extrabold text-ink tracking-tight">
                Pusat Simulasi CAT SKD CPNS
              </h1>
            </div>
            <p className="text-xs sm:text-sm text-muted mt-1">
              Sistem CAT 110 soal resmi berstandar BKN dengan aturan passing grade KepmenPAN-RB 321/2024. Tersedia 10 Paket Akbar Resmi BKN + Koleksi Paket Bank Soal Naskah PDF Terimpor ({packages.length} Paket Aktif).
            </p>
          </div>

          {/* Banner Hero Simulasi Utama */}
          <div className="relative w-full rounded-hero bg-hero-olive p-6 sm:p-8 overflow-hidden shadow-soft border border-subtle">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface/90 text-ink text-[11px] font-bold mb-3 shadow-sm">
                  <Award className="w-3.5 h-3.5 text-una-orange" />
                  <span>KepmenPAN-RB 321/2024 · BKN Server-Side</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-ink leading-tight">
                  Tryout Akbar Nasional <span className="text-una-orange">SKD 2026 #1</span>
                </h2>
                <p className="text-xs sm:text-sm text-ink/80 mt-2 leading-relaxed">
                  110 soal resmi: 30 TWK, 35 TIU, 45 TKP. Waktu 100 menit dengan timer server-side dan pembahasan mendalam.
                </p>

                <div className="flex flex-wrap items-center gap-4 mt-5">
                  <Link
                    href="/ujian/start?pkg=11111111-1111-1111-1111-111111111111"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-una-orange hover:bg-una-orange-hover text-white font-extrabold text-xs sm:text-sm shadow-glow transition-all active:scale-95"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>Mulai Simulasi CAT (Gratis)</span>
                  </Link>

                  <div className="flex items-center gap-1.5 text-xs font-bold text-ink/70">
                    <Clock className="w-4 h-4 text-una-orange" />
                    <span>100 Menit · 550 Poin</span>
                  </div>
                </div>
              </div>

              {/* 3D Illustration */}
              <div className="relative w-48 h-44 sm:w-64 sm:h-52 mx-auto">
                <Image
                  src="/assets/3d/banner-cat-toga.webp"
                  alt="Simulasi CAT Toga"
                  fill
                  priority
                  className="object-contain drop-shadow-[0_12px_20px_rgba(0,0,0,0.12)] animate-3d-float"
                />
              </div>
            </div>
          </div>

          {/* Aturan Passing Grade Info Card */}
          <div className="p-4 rounded-card bg-surface border border-subtle shadow-soft grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            <div className="p-2.5 rounded-xl bg-twk/40 border border-[#C8E6C9]">
              <span className="text-[10px] font-bold text-[#1B5E20] uppercase block">TWK (30 Soal)</span>
              <span className="text-lg font-extrabold font-mono text-ink">≥ 65</span>
              <span className="text-[10px] text-muted block">Maks: 150</span>
            </div>
            <div className="p-2.5 rounded-xl bg-tiu/40 border border-[#BBDEFB]">
              <span className="text-[10px] font-bold text-[#0D47A1] uppercase block">TIU (35 Soal)</span>
              <span className="text-lg font-extrabold font-mono text-ink">≥ 80</span>
              <span className="text-[10px] text-muted block">Maks: 175</span>
            </div>
            <div className="p-2.5 rounded-xl bg-tkp/40 border border-[#E1BEE7]">
              <span className="text-[10px] font-bold text-[#4A148C] uppercase block">TKP (45 Soal)</span>
              <span className="text-lg font-extrabold font-mono text-ink">≥ 166</span>
              <span className="text-[10px] text-muted block">Maks: 225</span>
            </div>
            <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200">
              <span className="text-[10px] font-bold text-amber-800 uppercase block">Total Nilai</span>
              <span className="text-lg font-extrabold font-mono text-ink">≥ 311</span>
              <span className="text-[10px] text-muted block">Maks: 550</span>
            </div>
          </div>

          {/* Mode Tryout Switcher: Tryout Akbar 110 Soal vs Drill Subtes */}
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-subtle">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveTab("akbar")}
                  className={`pb-2 text-sm sm:text-base font-extrabold transition-all relative ${
                    activeTab === "akbar"
                      ? "text-una-orange border-b-2 border-una-orange"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  Paket Tryout Akbar 110 Soal
                </button>
                <button
                  onClick={() => setActiveTab("drill")}
                  className={`pb-2 text-sm sm:text-base font-extrabold transition-all relative ${
                    activeTab === "drill"
                      ? "text-una-orange border-b-2 border-una-orange"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  Drill Subtes Cepat (Latihan Terarah)
                </button>
              </div>
            </div>

            {activeTab === "akbar" ? (
              /* DAFTAR PAKET 110 SOAL RESMI */
              <div className="space-y-3.5">
                {packages.map((pkg, idx) => (
                  <div
                    key={pkg.id}
                    className="p-5 sm:p-6 rounded-card bg-surface border border-subtle shadow-soft hover:shadow-md transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-peach text-una-orange flex items-center justify-center font-extrabold text-lg shrink-0 border border-subtle">
                        #{idx + 1}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="text-base font-extrabold text-ink">
                            {pkg.title}
                          </h3>
                          {pkg.id.startsWith("custom-") ? (
                            <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300 text-[10px] font-extrabold flex items-center gap-1 shadow-xs">
                              <Sparkles className="w-3 h-3 text-amber-600" />
                              <span>HASIL IMPOR PDF</span>
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                              100% GRATIS
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-muted mt-1 max-w-xl leading-relaxed">
                          {pkg.description}
                        </p>
                        <div className="flex items-center gap-3 mt-2 text-[11px] text-ink/70 font-semibold">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-una-orange" />
                            {pkg.duration_minutes} Menit
                          </span>
                          <span>•</span>
                          <span>{pkg.total_questions || 110} Soal Lengkap</span>
                          <span>•</span>
                          <span>Ranking Nasional</span>
                        </div>
                      </div>
                    </div>

                    <Link
                      href={pkg.id.startsWith("custom-") ? `/ujian/demo-session-${pkg.id}-${Date.now()}` : `/ujian/start?pkg=${pkg.id}`}
                      className="w-full sm:w-auto px-5 py-2.5 rounded-full font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-glow shrink-0 bg-una-orange hover:bg-una-orange-hover text-white active:scale-95"
                    >
                      <span>Mulai Tryout</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                ))}
              </div>
            ) : (
              /* DRILL SUBTES CEPAT (TWK, TIU, TKP) */
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Drill TWK */}
                <div className="p-5 rounded-card bg-twk/30 border border-[#C8E6C9] shadow-soft space-y-3 flex flex-col justify-between">
                  <div>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#1B5E20] text-white text-[10px] font-extrabold uppercase">
                      TWK · 30 Soal
                    </span>
                    <h3 className="font-extrabold text-base text-[#1B5E20] mt-2">
                      Drill Wawasan Kebangsaan
                    </h3>
                    <p className="text-xs text-ink/80 mt-1">
                      Pancasila, UUD 1945, NKRI, Sejarah Nasionalisme, dan Bahasa Indonesia.
                    </p>
                  </div>
                  <div className="pt-2">
                    <span className="text-xs font-mono font-bold text-ink block mb-2">
                      ⏱ Waktu: 25 Menit · Ambang: 65
                    </span>
                    <Link
                      href="/ujian/start?pkg=11111111-1111-1111-1111-111111111111&subtest=TWK"
                      className="block w-full py-2 text-center rounded-xl bg-[#1B5E20] text-white font-bold text-xs hover:brightness-110 transition-all"
                    >
                      Latih TWK Sekarang
                    </Link>
                  </div>
                </div>

                {/* Drill TIU */}
                <div className="p-5 rounded-card bg-tiu/30 border border-[#BBDEFB] shadow-soft space-y-3 flex flex-col justify-between">
                  <div>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#0D47A1] text-white text-[10px] font-extrabold uppercase">
                      TIU · 35 Soal
                    </span>
                    <h3 className="font-extrabold text-base text-[#0D47A1] mt-2">
                      Drill Inteligensia Umum
                    </h3>
                    <p className="text-xs text-ink/80 mt-1">
                      Deret angka, silogisme, analogi verbal, berhitung cepat, dan figural.
                    </p>
                  </div>
                  <div className="pt-2">
                    <span className="text-xs font-mono font-bold text-ink block mb-2">
                      ⏱ Waktu: 35 Menit · Ambang: 80
                    </span>
                    <Link
                      href="/ujian/start?pkg=11111111-1111-1111-1111-111111111111&subtest=TIU"
                      className="block w-full py-2 text-center rounded-xl bg-[#0D47A1] text-white font-bold text-xs hover:brightness-110 transition-all"
                    >
                      Latih TIU Sekarang
                    </Link>
                  </div>
                </div>

                {/* Drill TKP */}
                <div className="p-5 rounded-card bg-tkp/30 border border-[#E1BEE7] shadow-soft space-y-3 flex flex-col justify-between">
                  <div>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#4A148C] text-white text-[10px] font-extrabold uppercase">
                      TKP · 45 Soal
                    </span>
                    <h3 className="font-extrabold text-base text-[#4A148C] mt-2">
                      Drill Karakteristik Pribadi
                    </h3>
                    <p className="text-xs text-ink/80 mt-1">
                      Pelayanan publik, jejaring kerja, profesionalisme, TIK, dan anti-radikalisme.
                    </p>
                  </div>
                  <div className="pt-2">
                    <span className="text-xs font-mono font-bold text-ink block mb-2">
                      ⏱ Waktu: 40 Menit · Ambang: 166
                    </span>
                    <Link
                      href="/ujian/start?pkg=11111111-1111-1111-1111-111111111111&subtest=TKP"
                      className="block w-full py-2 text-center rounded-xl bg-[#4A148C] text-white font-bold text-xs hover:brightness-110 transition-all"
                    >
                      Latih TKP Sekarang
                    </Link>
                  </div>
                </div>

                {/* Drill TIU Terimpor PDF */}
                <div className="p-5 rounded-card bg-sky-50 border border-sky-200 shadow-soft space-y-3 flex flex-col justify-between">
                  <div>
                    <span className="px-2.5 py-0.5 rounded-full bg-sky-700 text-white text-[10px] font-extrabold uppercase">
                      TIU · 180 Soal PDF
                    </span>
                    <h3 className="font-extrabold text-base text-sky-900 mt-2">
                      Drill TIU Naskah Asli PDF
                    </h3>
                    <p className="text-xs text-ink/80 mt-1">
                      6 Bab: Verbal (Sinonim, Antonim, Analogi), Bahasa Indonesia, Matematika Dasar, dan MTK Analitis.
                    </p>
                  </div>
                  <div className="pt-2">
                    <span className="text-xs font-mono font-bold text-ink block mb-2">
                      ⏱ Waktu: 60 Menit · Ambang: 80
                    </span>
                    <Link
                      href="/ujian/start?pkg=custom-package-tiu"
                      className="block w-full py-2 text-center rounded-xl bg-sky-700 text-white font-bold text-xs hover:brightness-110 transition-all"
                    >
                      Latih TIU PDF Sekarang
                    </Link>
                  </div>
                </div>

                {/* Drill Pasti Bisa Lolos */}
                <div className="p-5 rounded-card bg-indigo-50 border border-indigo-200 shadow-soft space-y-3 flex flex-col justify-between">
                  <div>
                    <span className="px-2.5 py-0.5 rounded-full bg-indigo-700 text-white text-[10px] font-extrabold uppercase">
                      SKD & BUMN · 133 Soal
                    </span>
                    <h3 className="font-extrabold text-base text-indigo-900 mt-2">
                      Drill Pasti Bisa Lolos CPNS
                    </h3>
                    <p className="text-xs text-ink/80 mt-1">
                      Naskah 133 butir soal teruji edisi Cmedia: TWK, TIU, TKP, dan Seleksi Pegawai BUMN.
                    </p>
                  </div>
                  <div className="pt-2">
                    <span className="text-xs font-mono font-bold text-ink block mb-2">
                      ⏱ Waktu: 60 Menit · Ambang: 311
                    </span>
                    <Link
                      href="/ujian/start?pkg=custom-package-pasti-bisa"
                      className="block w-full py-2 text-center rounded-xl bg-indigo-700 text-white font-bold text-xs hover:brightness-110 transition-all"
                    >
                      Latih 133 Soal Sekarang
                    </Link>
                  </div>
                </div>

                {/* Drill Master Panduan CPNS */}
                <div className="p-5 rounded-card bg-emerald-50 border border-emerald-200 shadow-soft space-y-3 flex flex-col justify-between">
                  <div>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-700 text-white text-[10px] font-extrabold uppercase">
                      Master · 692 Soal
                    </span>
                    <h3 className="font-extrabold text-base text-emerald-900 mt-2">
                      Drill Master Panduan CPNS
                    </h3>
                    <p className="text-xs text-ink/80 mt-1">
                      Koleksi master terlengkap edisi BIP Gramedia: 100 TWK, 246 TIU, dan 346 butir TKP.
                    </p>
                  </div>
                  <div className="pt-2">
                    <span className="text-xs font-mono font-bold text-ink block mb-2">
                      ⏱ Waktu: 100 Menit · Ambang: 311
                    </span>
                    <Link
                      href="/ujian/start?pkg=custom-package-panduan-cpns"
                      className="block w-full py-2 text-center rounded-xl bg-emerald-700 text-white font-bold text-xs hover:brightness-110 transition-all"
                    >
                      Latih Master 692 Soal
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Section: Riwayat Tryout Terakhir */}
          {recentSessions.length > 0 && (
            <div className="p-5 rounded-card bg-surface border border-subtle shadow-soft space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <History className="w-4 h-4 text-una-orange" />
                  <h3 className="font-extrabold text-sm sm:text-base text-ink">
                    Riwayat Tryout Terakhir Anda
                  </h3>
                </div>
                <Link
                  href="/library"
                  className="text-xs font-bold text-una-orange hover:underline flex items-center"
                >
                  <span>Lihat semua</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="space-y-2.5">
                {recentSessions.map((s) => (
                  <div
                    key={s.id}
                    className="p-3.5 rounded-xl bg-canvas border border-subtle flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-ink">
                          {s.package_title}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            s.is_passed
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-rose-100 text-rose-800"
                          }`}
                        >
                          {s.is_passed ? "LULUS PG" : "BELUM LULUS"}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 mt-1 text-[11px] text-muted">
                        <span>Tanggal: {s.created_at}</span>
                        <span>•</span>
                        <span>TWK: {s.score_twk}</span>
                        <span>•</span>
                        <span>TIU: {s.score_tiu}</span>
                        <span>•</span>
                        <span>TKP: {s.score_tkp}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
                      <div className="text-right">
                        <span className="text-lg font-extrabold font-mono text-ink block leading-none">
                          {s.total_score}
                        </span>
                        <span className="text-[10px] text-muted font-mono">/ 550</span>
                      </div>
                      <Link
                        href={`/ujian/${s.id}/hasil`}
                        className="px-3.5 py-1.5 rounded-full bg-subtle hover:bg-zinc-200 text-ink text-xs font-bold transition-colors"
                      >
                        Buka Pembahasan
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* 3. Floating Bottom Dock (Mobile) */}
      <FloatingBottomDock />
    </div>
  );
}

