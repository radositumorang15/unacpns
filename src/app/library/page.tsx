"use client";

import { useState } from "react";
import Link from "next/link";
import { TopBar } from "@/components/nav/TopBar";
import { FloatingBottomDock } from "@/components/nav/FloatingBottomDock";
import { DesktopSidebar } from "@/components/nav/DesktopSidebar";
import { DesktopRightPanel } from "@/components/nav/DesktopRightPanel";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { Bookmark, Download, Star, CheckCircle2, XCircle, ArrowUpRight } from "lucide-react";

export default function LibraryPage() {
  const [activeTab, setActiveTab] = useState<"riwayat" | "tersimpan">("tersimpan");

  const savedQuestions = [
    {
      id: "saved-1",
      subtest: "TIU",
      topic: "Numerik Deret",
      title: "Pola Bilangan Bertingkat & Pecahan Campuran",
      rating: "4.8",
      savedAt: "Disimpan 3 hari lalu",
      bg: "bg-tiu",
      border: "border-[#BBDEFB]",
      chipText: "text-[#0D47A1]",
    },
    {
      id: "saved-2",
      subtest: "TWK",
      topic: "Pilar Negara",
      title: "Hierarki Peraturan Perundang-undangan RI (UU No. 12/2011)",
      rating: "4.9",
      savedAt: "Disimpan 1 minggu lalu",
      bg: "bg-twk",
      border: "border-[#C8E6C9]",
      chipText: "text-[#1B5E20]",
    },
    {
      id: "saved-3",
      subtest: "TKP",
      topic: "Pelayanan Publik",
      title: "Penanganan Aduan Pasien Rumah Sakit Tanpa Diskriminasi",
      rating: "4.8",
      savedAt: "Disimpan 3 hari lalu",
      bg: "bg-tkp",
      border: "border-[#E1BEE7]",
      chipText: "text-[#4A148C]",
    },
  ];

  const tryoutHistory = [
    {
      id: "hist-1",
      packageTitle: "Tryout Akbar Nasional SKD CPNS 2026 #1",
      date: "Kemarin, 14:20 WIB",
      totalScore: 412,
      scoreTwk: 95,
      scoreTiu: 135,
      scoreTkp: 182,
      isPassed: true,
      formation: "UMUM",
    },
    {
      id: "hist-2",
      packageTitle: "Simulasi Mandiri TIU Figural & Kuantitatif",
      date: "4 hari lalu",
      totalScore: 360,
      scoreTwk: 70,
      scoreTiu: 110,
      scoreTkp: 180,
      isPassed: false,
      formation: "UMUM",
    },
  ];

  return (
    <div className="flex min-h-screen bg-canvas">
      <DesktopSidebar />

      <div className="flex-1 flex flex-col min-w-0 pb-28 md:pb-12">
        <TopBar />

        <main className="max-w-4xl w-full mx-auto px-4 sm:px-6 py-4 space-y-6">
          {/* Header */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight">
              Koleksi <span className="text-una-orange">Saya</span>
            </h2>
            <p className="text-xs sm:text-sm text-muted mt-0.5">
              Pantau riwayat tryout dan soal yang Anda simpan untuk ulasan
            </p>
          </div>

          {/* Dua Kartu Counter Berdampingan (Sesuai Screenshot 1 Tengah) */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div className="p-4 rounded-card bg-surface border border-subtle shadow-soft flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-tiu border border-[#BBDEFB] flex items-center justify-center font-mono font-extrabold text-xl text-[#0D47A1]">
                12
              </div>
              <div>
                <span className="block font-bold text-xs sm:text-sm text-ink leading-tight">
                  Tryout
                </span>
                <span className="text-[11px] text-muted font-medium">Selesai</span>
              </div>
            </div>

            <div className="p-4 rounded-card bg-surface border border-subtle shadow-soft flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-[#FFF8E1] border border-[#FFE082] flex items-center justify-center font-mono font-extrabold text-xl text-[#F57F17]">
                08
              </div>
              <div>
                <span className="block font-bold text-xs sm:text-sm text-ink leading-tight">
                  Soal
                </span>
                <span className="text-[11px] text-muted font-medium">Tersimpan</span>
              </div>
            </div>
          </div>

          {/* Segmented Control Pill: Riwayat vs Tersimpan */}
          <SegmentedControl
            options={[
              { value: "riwayat", label: "Riwayat Tryout" },
              { value: "tersimpan", label: "Soal Tersimpan" },
            ]}
            value={activeTab}
            onChange={(val) => setActiveTab(val)}
          />

          {/* Konten Tab Tersimpan */}
          {activeTab === "tersimpan" && (
            <div className="space-y-3">
              {savedQuestions.map((q) => (
                <div
                  key={q.id}
                  className={`p-4 sm:p-5 rounded-card card-texture border ${q.bg} ${q.border} shadow-soft relative`}
                >
                  {/* Top Bar: Subtest Chip & Rating */}
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-full bg-white/70 backdrop-blur-sm text-[11px] font-bold ${q.chipText}`}
                    >
                      {q.subtest} · {q.topic}
                    </span>
                    <span className="flex items-center gap-1 text-xs font-bold text-amber-700 bg-white/70 px-2 py-0.5 rounded-full">
                      <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                      {q.rating}
                    </span>
                  </div>

                  {/* Question Title */}
                  <h4 className="font-bold text-base sm:text-lg text-ink leading-snug mb-3">
                    {q.title}
                  </h4>

                  {/* Footer: Date & Buttons */}
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-xs text-ink/65 font-medium">{q.savedAt}</span>

                    <div className="flex items-center gap-2">
                      <button
                        title="Simpan Bookmark"
                        className="w-9 h-9 rounded-full bg-white text-ink flex items-center justify-center shadow-sm hover:text-una-orange transition-colors"
                      >
                        <Bookmark className="w-4 h-4 fill-una-orange text-una-orange" />
                      </button>
                      <button
                        title="Unduh PDF"
                        className="w-9 h-9 rounded-full bg-white text-ink flex items-center justify-center shadow-sm hover:text-una-orange transition-colors"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Konten Tab Riwayat */}
          {activeTab === "riwayat" && (
            <div className="space-y-3">
              {tryoutHistory.map((item) => (
                <div
                  key={item.id}
                  className="p-4 sm:p-5 rounded-card bg-surface border border-subtle shadow-soft"
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div>
                      <h4 className="font-bold text-base text-ink leading-tight">
                        {item.packageTitle}
                      </h4>
                      <span className="text-xs text-muted">{item.date}</span>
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
                          <CheckCircle2 className="w-3.5 h-3.5" /> Lulus PG
                        </>
                      ) : (
                        <>
                          <XCircle className="w-3.5 h-3.5" /> Belum Lulus
                        </>
                      )}
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-subtle">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl font-extrabold font-mono text-ink">
                        {item.totalScore}
                      </span>
                      <div className="flex gap-1.5 text-[11px] font-mono">
                        <span className="px-1.5 py-0.5 rounded bg-twk text-[#1B5E20]">
                          TWK: {item.scoreTwk}
                        </span>
                        <span className="px-1.5 py-0.5 rounded bg-tiu text-[#0D47A1]">
                          TIU: {item.scoreTiu}
                        </span>
                        <span className="px-1.5 py-0.5 rounded bg-tkp text-[#4A148C]">
                          TKP: {item.scoreTkp}
                        </span>
                      </div>
                    </div>

                    <Link
                      href={`/ujian/demo-session-1/hasil`}
                      className="flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-una-orange text-white font-bold text-xs shadow-glow hover:bg-una-orange-hover transition-colors"
                    >
                      <span>Lihat Rapor</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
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

