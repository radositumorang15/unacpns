"use client";

import { useState } from "react";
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
} from "lucide-react";

export default function LibraryPage() {
  const [activeTab, setActiveTab] = useState<"tersimpan" | "riwayat" | "catatan">("tersimpan");

  const savedQuestions = [
    {
      id: "saved-1",
      subtest: "TIU",
      topic: "Numerik Deret Bertingkat",
      title: "Pola Bilangan Bertingkat Dua (+3, +6, +12, +24) & Pecahan",
      rating: "4.9",
      savedAt: "Disimpan 3 hari lalu",
      srsDue: "Ulas Hari Ini (H+3)",
      bg: "bg-tiu",
      border: "border-[#BBDEFB]",
      chipText: "text-[#0D47A1]",
      icon3d: "/assets/3d/icon-3d-tiu.webp",
      link: "/materi/belajar/M09/M09-1A",
    },
    {
      id: "saved-2",
      subtest: "TWK",
      topic: "Pilar Negara & Tata Urutan Perundangan",
      title: "Hierarki Peraturan Perundang-undangan RI Sesuai UU No. 12/2011",
      rating: "4.9",
      savedAt: "Disimpan 1 minggu lalu",
      srsDue: "Ulas 2 Hari Lagi (H+7)",
      bg: "bg-twk",
      border: "border-[#C8E6C9]",
      chipText: "text-[#1B5E20]",
      icon3d: "/assets/3d/icon-3d-twk.webp",
      link: "/materi/belajar/M02/M02-2A",
    },
    {
      id: "saved-3",
      subtest: "TKP",
      topic: "Pelayanan Publik Bebas Pungli",
      title: "Penanganan Dilema SOP Pasien Gawat Darurat vs Verifikasi Berkas",
      rating: "4.8",
      savedAt: "Disimpan 3 hari lalu",
      srsDue: "Siap Diuji",
      bg: "bg-tkp",
      border: "border-[#E1BEE7]",
      chipText: "text-[#4A148C]",
      icon3d: "/assets/3d/icon-3d-tkp.webp",
      link: "/materi/belajar/M16/M16-1A",
    },
    {
      id: "saved-4",
      subtest: "TIU",
      topic: "Figural Matriks 9-Kotak",
      title: "Rotasi 90 Derajat Searah Jarum Jam + Eliminasi Bentuk Tengah",
      rating: "5.0",
      savedAt: "Disimpan kemarin",
      srsDue: "Ulas Hari Ini (H+1)",
      bg: "bg-tiu",
      border: "border-[#BBDEFB]",
      chipText: "text-[#0D47A1]",
      icon3d: "/assets/3d/icon-3d-tiu.webp",
      link: "/materi/belajar/M04/M04-4B",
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
      formation: "UMUM (Min: 65/80/166)",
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
      formation: "UMUM (Min: 65/80/166)",
    },
  ];

  const quickNotes = [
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
  ];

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

          {/* Dua Kartu Counter Berdampingan Sesuai DESIGN.md 5.4 & Screenshot 2 Tengah */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div className="p-4 rounded-card bg-surface border border-subtle shadow-soft flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-control bg-tiu border border-[#BBDEFB] flex items-center justify-center font-mono font-extrabold text-xl text-[#0D47A1]">
                12
              </div>
              <div>
                <span className="block font-bold text-xs sm:text-sm text-ink leading-tight font-sans">
                  Tryout
                </span>
                <span className="text-[11px] text-muted font-medium font-body">Selesai</span>
              </div>
            </div>

            <div className="p-4 rounded-card bg-surface border border-subtle shadow-soft flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-control bg-[#FFF8E1] border border-[#FFE082] flex items-center justify-center font-mono font-extrabold text-xl text-[#F57F17]">
                08
              </div>
              <div>
                <span className="block font-bold text-xs sm:text-sm text-ink leading-tight font-sans">
                  Soal
                </span>
                <span className="text-[11px] text-muted font-medium font-body">Tersimpan</span>
              </div>
            </div>
          </div>

          {/* Edukasi Fungsi Koleksi Saya (PRD Alignment Banner) */}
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
                  Soal yang Anda bookmark saat ujian/latihan dijadwalkan ulang otomatis (H+1, H+3, H+7) agar tidak mengulang kesalahan serupa.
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
              { value: "tersimpan", label: "Soal Tersimpan" },
              { value: "riwayat", label: "Riwayat Tryout" },
              { value: "catatan", label: "Catatan & Cheat Sheet" },
            ]}
            value={activeTab}
            onChange={(val) => setActiveTab(val as any)}
          />

          {/* ================= KONTEN TAB TERSIMPAN (Sesuai DESIGN.md Section 5.4) ================= */}
          {activeTab === "tersimpan" && (
            <div className="space-y-3">
              <div className="p-3 bg-surface rounded-card border border-subtle flex items-center justify-between text-xs shadow-soft">
                <span className="font-bold text-ink flex items-center gap-1.5 font-sans">
                  <RotateCcw className="w-4 h-4 text-una-orange" />
                  Jadwal Pengulangan Berkala: 2 Soal Siap Diulas
                </span>
                <Link
                  href="/materi"
                  className="px-3.5 py-1.5 rounded-full bg-una-orange hover:bg-una-orange-hover text-white font-bold text-xs shadow-glow transition-all"
                >
                  Mulai Ulas Cepat
                </Link>
              </div>

              {savedQuestions.map((q) => (
                <div
                  key={q.id}
                  className={`p-5 rounded-card card-texture border ${q.bg} ${q.border} shadow-soft relative overflow-hidden`}
                >
                  {/* Ikon 3D Subtes di Pojok Kanan Atas Sesuai DESIGN.md Section 3.2 */}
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
                    <span className="flex items-center gap-1 text-xs font-bold text-amber-700 bg-white/70 px-2 py-0.5 rounded-full">
                      <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                      {q.rating}
                    </span>
                  </div>

                  {/* Question Title 2 Baris Sesuai Screenshot 2 */}
                  <h4 className="font-bold text-base sm:text-lg text-ink leading-snug mb-4 pr-16 line-clamp-2 font-sans">
                    {q.title}
                  </h4>

                  {/* Footer Sesuai DESIGN.md 5.4: Waktu Simpan di kiri, tombol bulat putih di kanan */}
                  <div className="flex items-center justify-between pt-2 border-t border-black/5">
                    <span className="text-xs text-ink/70 font-medium font-body">
                      {q.savedAt}
                    </span>

                    <div className="flex items-center gap-2">
                      <Link
                        href={q.link}
                        className="px-3.5 py-1.5 rounded-full bg-una-orange hover:bg-una-orange-hover text-white text-xs font-bold shadow-glow flex items-center gap-1.5 transition-all"
                      >
                        <span>Pelajari</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>

                      <button
                        title="Simpan Bookmark"
                        className="w-9 h-9 rounded-full bg-white text-ink flex items-center justify-center shadow-soft hover:text-una-orange transition-colors"
                      >
                        <Bookmark className="w-4 h-4 fill-una-orange text-una-orange" />
                      </button>

                      <button
                        title="Unduh PDF Pembahasan"
                        className="w-9 h-9 rounded-full bg-white text-ink flex items-center justify-center shadow-soft hover:text-una-orange transition-colors"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ================= KONTEN TAB RIWAYAT ================= */}
          {activeTab === "riwayat" && (
            <div className="space-y-3">
              {tryoutHistory.map((item) => (
                <div
                  key={item.id}
                  className="p-5 rounded-card bg-surface border border-subtle shadow-soft"
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div>
                      <h4 className="font-bold text-base text-ink leading-tight font-sans">
                        {item.packageTitle}
                      </h4>
                      <span className="text-xs text-muted font-body">{item.date}</span>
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

                    <Link
                      href={`/ujian/demo-session-1/hasil`}
                      className="inline-flex items-center justify-center gap-1 px-4 py-2 rounded-full bg-una-orange text-white font-bold text-xs shadow-glow hover:bg-una-orange-hover transition-colors self-end sm:self-auto"
                    >
                      <span>Lihat Rapor Detail</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ================= KONTEN TAB CATATAN & CHEAT SHEET ================= */}
          {activeTab === "catatan" && (
            <div className="space-y-3">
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
