"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { TopBar } from "@/components/nav/TopBar";
import { FloatingBottomDock } from "@/components/nav/FloatingBottomDock";
import { DesktopSidebar } from "@/components/nav/DesktopSidebar";
import { DesktopRightPanel } from "@/components/nav/DesktopRightPanel";
import {
  Search,
  Sparkles,
  BookOpen,
  Award,
  ArrowRight,
  Layers,
  History,
  Gamepad2,
  Bookmark,
  CheckCircle2,
  Clock,
  Lightbulb,
  X,
  Play,
} from "lucide-react";
import { get as idbGet } from "idb-keyval";
import {
  CURRICULUM_MODULES,
  LEGACY_MODULES,
  OLD_VS_NEW_COMPARISONS,
  MNEMONIC_CHEATSHEET,
} from "@/data/curriculumData";
import { CurriculumSubtopic, CurriculumModule } from "@/types/curriculum";
import { PpmuriLessonModal } from "@/components/materi/PpmuriLessonModal";
import { TimelineBuilder } from "@/components/materi/interactive/TimelineBuilder";
import { VennLab } from "@/components/materi/interactive/VennLab";
import { DeretDetective } from "@/components/materi/interactive/DeretDetective";
import { XYTester } from "@/components/materi/interactive/XYTester";
import { SwipeBaku } from "@/components/materi/interactive/SwipeBaku";
import { ScenarioBranching } from "@/components/materi/interactive/ScenarioBranching";
import { FiguralLab } from "@/components/materi/interactive/FiguralLab";

const normalizeSub = (s?: string): "TWK" | "TIU" | "TKP" | "VIP" => {
  const u = (s || "").toUpperCase();
  if (u.includes("VIP") || u.includes("SIMULASI")) return "VIP";
  if (u.includes("TIU") || u.includes("INTEL")) return "TIU";
  if (u.includes("TKP") || u.includes("KARAKTER")) return "TKP";
  return "TWK";
};

export default function MateriPage() {
  const [activeTab, setActiveTab] = useState<"resmi" | "evolusi" | "legacy" | "lab">("resmi");
  const [subtestFilter, setSubtestFilter] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [showMnemonicModal, setShowMnemonicModal] = useState(false);
  const [selectedPlaygroundBlock, setSelectedPlaygroundBlock] = useState<string>("timeline");
  const [customModules, setCustomModules] = useState<CurriculumModule[]>([]);

  // Sinkronkan modul hasil impor AI dari LocalStorage dan Server API
  useEffect(() => {
    // 1. Ambil dari IndexedDB & LocalStorage untuk instant loading
    idbGet("unacpns_custom_modules")
      .then((idbMods) => {
        if (Array.isArray(idbMods) && idbMods.length > 0) {
          const normalized = idbMods.map((m: any) => ({
            ...m,
            subtest: normalizeSub(m.subtest),
          }));
          setCustomModules(normalized);
        } else {
          try {
            const raw = localStorage.getItem("unacpns_custom_modules");
            if (raw) {
              const parsed = JSON.parse(raw);
              if (Array.isArray(parsed) && parsed.length > 0) {
                const normalized = parsed.map((m: any) => ({
                  ...m,
                  subtest: normalizeSub(m.subtest),
                }));
                setCustomModules(normalized);
              }
            }
          } catch (e) {
            console.warn("Gagal membaca custom_modules dari local:", e);
          }
        }
      })
      .catch(() => {
        try {
          const raw = localStorage.getItem("unacpns_custom_modules");
          if (raw) {
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed) && parsed.length > 0) {
              const normalized = parsed.map((m: any) => ({
                ...m,
                subtest: normalizeSub(m.subtest),
              }));
              setCustomModules(normalized);
            }
          }
        } catch (e) {
          console.warn("Gagal membaca custom_modules dari local:", e);
        }
      });

    // 2. Sinkronkan dengan database server /api/admin/materi/publish
    fetch("/api/admin/materi/publish")
      .then((res) => res.json())
      .then((data) => {
        if (data?.modules && Array.isArray(data.modules)) {
          setCustomModules((prev) => {
            const existingTitles = new Set(prev.map((m) => m.title));
            const newModules = data.modules
              .map((m: any) => ({
                ...m,
                subtest: normalizeSub(m.subtest),
              }))
              .filter((m: any) => !existingTitles.has(m.title));
            const combined = [...newModules, ...prev];
            try {
              localStorage.setItem("unacpns_custom_modules", JSON.stringify(combined));
            } catch {}
            return combined;
          });
        }
      })
      .catch(() => {});
  }, []);

  const allResmiModules = [...customModules, ...CURRICULUM_MODULES];

  // Filter 22 Modul Resmi + Modul Impor Baru
  const filteredResmiModules = allResmiModules.filter((mod) => {
    if (subtestFilter !== "ALL" && normalizeSub(mod.subtest) !== subtestFilter) return false;
    if (searchQuery.trim() !== "") {
      const q = searchQuery.toLowerCase();
      const matchTitle = mod.title.toLowerCase().includes(q);
      const matchTag = mod.tags.some((t) => t.toLowerCase().includes(q));
      const matchCode = mod.module_code.toLowerCase().includes(q);
      if (!matchTitle && !matchTag && !matchCode) return false;
    }
    return true;
  });

  // Filter Legacy Modules
  const filteredLegacyModules = LEGACY_MODULES.filter((mod) => {
    if (searchQuery.trim() !== "") {
      const q = searchQuery.toLowerCase();
      const matchTitle = mod.title.toLowerCase().includes(q);
      const matchTag = mod.tags.some((t) => t.toLowerCase().includes(q));
      if (!matchTitle && !matchTag) return false;
    }
    return true;
  });

  return (
    <div className="flex min-h-screen bg-canvas">
      <DesktopSidebar />

      <div className="flex-1 flex flex-col min-w-0 pb-28 md:pb-12">
        <TopBar />

        <main className="max-w-4xl w-full mx-auto px-4 sm:px-6 py-4 space-y-6">
          {/* Header Banner Kurikulum Interaktif */}
          <div className="relative p-5 sm:p-6 bg-peach rounded-hero overflow-hidden shadow-soft flex items-center justify-between">
            <div className="relative z-10 max-w-md">
              <span className="inline-flex items-center gap-1 text-xs font-bold text-una-orange mb-1">
                <Sparkles className="w-3.5 h-3.5" /> PRD Versi 3.1 & KepmenPAN-RB 321/2024
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-ink tracking-tight leading-snug">
                Kurikulum Interaktif <span className="text-una-orange">SKD CPNS 2026</span>
              </h2>
              <p className="text-xs text-ink/75 mt-1 font-medium leading-relaxed">
                22 Modul Resmi, 8 Materi Pengayaan Klasik, dan Siklus Belajar PPMURI (Pancing → Pelajari → Mainkan → Uji → Refleksi → Ingat).
              </p>

              <div className="flex flex-wrap items-center gap-2.5 mt-4">
                <button
                  onClick={() => setShowMnemonicModal(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-surface text-ink text-xs font-extrabold border border-subtle shadow-sm hover:border-una-orange/50 transition-all"
                >
                  <Lightbulb className="w-3.5 h-3.5 text-una-orange" />
                  <span>Kamus Mnemonik Hafalan</span>
                </button>

                <Link
                  href="/tryout"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-una-orange text-white text-xs font-extrabold shadow-glow hover:bg-una-orange-hover transition-all"
                >
                  <Award className="w-3.5 h-3.5" />
                  <span>Simulasi CAT 110 Soal</span>
                </Link>
              </div>
            </div>

            <div className="relative w-24 h-24 sm:w-32 sm:h-32 shrink-0 animate-3d-float">
              <Image
                src="/assets/3d/unabot-mascot.webp"
                alt="UnaBot Mascot"
                fill
                priority
                className="object-contain"
              />
            </div>
          </div>

          {/* 4 TAB UTAMA KURIKULUM LENGKAP */}
          <div className="flex items-center gap-2 border-b border-subtle overflow-x-auto no-scrollbar pb-1">
            <button
              onClick={() => setActiveTab("resmi")}
              className={`pb-2.5 px-3 text-xs sm:text-sm font-extrabold flex items-center gap-2 whitespace-nowrap transition-all border-b-2 ${
                activeTab === "resmi"
                  ? "border-una-orange text-una-orange"
                  : "border-transparent text-muted hover:text-ink"
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>{22 + customModules.length} Modul Resmi (100% Kisi-Kisi)</span>
            </button>

            <button
              onClick={() => setActiveTab("evolusi")}
              className={`pb-2.5 px-3 text-xs sm:text-sm font-extrabold flex items-center gap-2 whitespace-nowrap transition-all border-b-2 ${
                activeTab === "evolusi"
                  ? "border-una-orange text-una-orange"
                  : "border-transparent text-muted hover:text-ink"
              }`}
            >
              <History className="w-4 h-4" />
              <span>Pola Baru vs Lama (FR Terkini)</span>
            </button>

            <button
              onClick={() => setActiveTab("legacy")}
              className={`pb-2.5 px-3 text-xs sm:text-sm font-extrabold flex items-center gap-2 whitespace-nowrap transition-all border-b-2 ${
                activeTab === "legacy"
                  ? "border-una-orange text-una-orange"
                  : "border-transparent text-muted hover:text-ink"
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>Materi Lama & Pengayaan (L01–L08)</span>
            </button>

            <button
              onClick={() => setActiveTab("lab")}
              className={`pb-2.5 px-3 text-xs sm:text-sm font-extrabold flex items-center gap-2 whitespace-nowrap transition-all border-b-2 ${
                activeTab === "lab"
                  ? "border-una-orange text-una-orange"
                  : "border-transparent text-muted hover:text-ink"
              }`}
            >
              <Gamepad2 className="w-4 h-4" />
              <span>Laboratorium Interaktif</span>
            </button>
          </div>

          {/* Bar Pencarian Topik */}
          {(activeTab === "resmi" || activeTab === "legacy") && (
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari modul (misal: Sila 2 vs 5, Analogi Kalimat, Figural Matrix, Silogisme)..."
                className="w-full h-11 pl-11 pr-4 bg-surface rounded-full border border-subtle shadow-soft text-xs sm:text-sm text-ink placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-una-orange/40"
              />
            </div>
          )}

          {/* ================= TAB 1: 22 MODUL RESMI ================= */}
          {activeTab === "resmi" && (
            <div className="space-y-4">
              {/* Subtest Selector Pills */}
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
                {[
                  { id: "ALL", label: `Semua Subtes (${22 + customModules.length} Modul)` },
                  {
                    id: "TWK",
                    label: `TWK (M01–M05${
                      customModules.filter((m) => normalizeSub(m.subtest) === "TWK").length > 0
                        ? ` + ${customModules.filter((m) => normalizeSub(m.subtest) === "TWK").length} Impor`
                        : ""
                    })`,
                  },
                  {
                    id: "TIU",
                    label: `TIU (M06–M15${
                      customModules.filter((m) => normalizeSub(m.subtest) === "TIU").length > 0
                        ? ` + ${customModules.filter((m) => normalizeSub(m.subtest) === "TIU").length} Impor`
                        : ""
                    })`,
                  },
                  {
                    id: "TKP",
                    label: `TKP (M16–M21${
                      customModules.filter((m) => normalizeSub(m.subtest) === "TKP").length > 0
                        ? ` + ${customModules.filter((m) => normalizeSub(m.subtest) === "TKP").length} Impor`
                        : ""
                    })`,
                  },
                  { id: "VIP", label: "Simulasi CAT (M22)" },
                ].map((pill) => (
                  <button
                    key={pill.id}
                    onClick={() => setSubtestFilter(pill.id)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                      subtestFilter === pill.id
                        ? "bg-una-orange text-white shadow-glow"
                        : "bg-surface text-ink hover:bg-subtle border border-subtle"
                    }`}
                  >
                    {pill.label}
                  </button>
                ))}
              </div>

              {/* Grid 22 Modul */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredResmiModules.map((mod) => {
                  const subColor =
                    mod.subtest === "TWK"
                      ? "bg-twk border-[#C8E6C9] text-[#1B5E20]"
                      : mod.subtest === "TIU"
                      ? "bg-tiu border-[#BBDEFB] text-[#0D47A1]"
                      : mod.subtest === "TKP"
                      ? "bg-tkp border-[#E1BEE7] text-[#4A148C]"
                      : "bg-tryout border-[#FFECB3] text-[#8A4B00]";

                  const icon3d =
                    mod.subtest === "TWK"
                      ? "/assets/3d/icon-3d-twk.webp"
                      : mod.subtest === "TIU"
                      ? "/assets/3d/icon-3d-tiu.webp"
                      : mod.subtest === "TKP"
                      ? "/assets/3d/icon-3d-tkp.webp"
                      : "/assets/3d/icon-3d-tryout-vip.webp";

                  return (
                    <div
                      key={mod.id}
                      className="p-5 rounded-card bg-surface border border-subtle shadow-soft hover:shadow-md transition-all flex flex-col justify-between relative overflow-hidden group"
                    >
                      {/* Ikon 3D Subtes di Kanan Atas Sesuai DESIGN.md Section 6.1 */}
                      <div className="absolute top-4 right-4 w-12 h-12 opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all pointer-events-none drop-shadow-[0_8px_12px_rgba(0,0,0,.08)]">
                        <Image
                          src={icon3d}
                          alt={mod.subtest}
                          width={48}
                          height={48}
                          className="object-contain"
                        />
                      </div>

                      <div className="pr-12">
                        <div className="flex items-center gap-2 mb-2 flex-wrap">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-extrabold border ${subColor}`}
                          >
                            {mod.module_code} · {mod.subtest}
                          </span>
                          {mod.tags.includes("Impor AI Resmi") && (
                            <span className="px-2 py-0.5 rounded-full bg-peach text-una-orange text-[10px] font-mono font-extrabold border border-una-orange/30 flex items-center gap-1">
                              <Sparkles className="w-3 h-3 text-una-orange" />
                              Impor AI
                            </span>
                          )}
                          <span className="text-[11px] text-muted font-medium flex items-center gap-1 font-mono">
                            <Clock className="w-3.5 h-3.5" />
                            {mod.estimated_minutes} Mnt
                          </span>
                        </div>

                        <h4 className="text-base font-extrabold text-ink leading-tight font-sans">
                          {mod.title}
                        </h4>
                        <p className="text-xs text-muted mt-1 leading-relaxed font-body">
                          {mod.official_syllabus_ref}
                        </p>

                        {/* Sub-topik List Items */}
                        <div className="mt-3.5 space-y-1.5 pt-3 border-t border-subtle/80">
                          {mod.subtopics.map((st) => (
                            <Link
                              key={st.sub_id}
                              href={`/materi/belajar/${mod.module_code}/${st.sub_id}`}
                              className="w-full p-2.5 rounded-xl bg-canvas hover:bg-peach/30 border border-subtle/80 hover:border-una-orange/40 text-left transition-all flex items-center justify-between group"
                            >
                              <div className="min-w-0 pr-2">
                                <span className="text-xs font-bold text-ink block truncate group-hover:text-una-orange transition-colors font-sans">
                                  {st.title}
                                </span>
                                <span className="text-[10px] text-muted block truncate font-body">
                                  {st.summary}
                                </span>
                              </div>
                              <span className="shrink-0 p-1.5 rounded-full bg-surface text-una-orange border border-subtle group-hover:bg-una-orange group-hover:text-white transition-all shadow-sm">
                                <Play className="w-3 h-3 fill-current" />
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>

                      <div className="mt-4 pt-3 border-t border-subtle flex items-center justify-between">
                        <span className="text-[11px] text-ink/70 font-semibold">
                          Bank: {mod.question_count} Soal Teruji
                        </span>
                        {mod.subtopics[0] && (
                          <Link
                            href={`/materi/belajar/${mod.module_code}/${mod.subtopics[0].sub_id}`}
                            className="px-3.5 py-1.5 rounded-full bg-una-orange hover:bg-una-orange-hover text-white text-xs font-bold shadow-glow transition-all"
                          >
                            Mulai Belajar PPMURI
                          </Link>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ================= TAB 2: POLA BARU VS LAMA (EVOLUSI) ================= */}
          {activeTab === "evolusi" && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200/80 text-xs text-amber-950 space-y-1">
                <span className="font-extrabold text-amber-900 block flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-una-orange" /> Mengapa Memahami Pola Lama vs Baru Sangat Penting?
                </span>
                <p className="leading-relaxed">
                  Buku-buku latihan lama dan bimbel non-resmi masih banyak memuat soal hafalan butir atau sinonim tunggal. Ujian SKD resmi terbaru (2024–2026) telah bertransformasi menjadi <strong>HOTS penalaran studi kasus</strong>. Pahami perbedaannya agar belajar Anda tepat sasaran!
                </p>
              </div>

              <div className="space-y-4">
                {OLD_VS_NEW_COMPARISONS.map((comp, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-surface border border-subtle shadow-soft space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold text-ink uppercase tracking-wider">
                        {comp.topic_name}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-peach text-una-orange text-[10px] font-extrabold border border-una-orange/30">
                        {comp.evidence_source}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-1">
                      {/* Kolom Dulu */}
                      <div className="p-4 rounded-xl bg-canvas border border-subtle space-y-2">
                        <span className="text-[11px] font-bold text-muted uppercase block">
                          🕰️ {comp.old_pattern.label}
                        </span>
                        <p className="text-xs text-ink/80 leading-relaxed font-serif">
                          {comp.old_pattern.description}
                        </p>
                        <div className="p-2.5 rounded-lg bg-surface border border-subtle text-[11px] text-muted italic">
                          Contoh: {comp.old_pattern.sample_question}
                        </div>
                      </div>

                      {/* Kolom Kini */}
                      <div className="p-4 rounded-xl bg-peach/40 border border-una-orange/40 space-y-2">
                        <span className="text-[11px] font-bold text-una-orange uppercase block flex items-center gap-1">
                          ⚡ {comp.new_pattern.label}
                        </span>
                        <p className="text-xs text-ink font-medium leading-relaxed font-serif">
                          {comp.new_pattern.description}
                        </p>
                        <div className="p-2.5 rounded-lg bg-surface border border-una-orange/30 text-[11px] text-ink font-semibold">
                          Contoh: {comp.new_pattern.sample_question}
                        </div>
                      </div>
                    </div>

                    <div className="p-3 bg-surface rounded-xl border border-subtle text-xs text-ink/80 flex items-center gap-2">
                      <Lightbulb className="w-4 h-4 text-una-orange shrink-0" />
                      <span>
                        <strong>Tips Menghadapi:</strong> {comp.new_pattern.tips}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ================= TAB 3: LEGACY PACK (L01 - L08) ================= */}
          {activeTab === "legacy" && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-canvas border border-subtle text-xs text-muted space-y-1">
                <span className="font-extrabold text-ink block">
                  Catatan Materi Lama & Pengayaan (Legacy Pack):
                </span>
                <p className="leading-relaxed">
                  Modul ini tidak tercantum eksplisit sebagai kisi-kisi utama PermenPAN-RB terbaru, namun sering muncul di simulasi bimbel dan sangat bermanfaat memperkuat fondasi logika teks, kosa kata, dan tata negara.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredLegacyModules.map((mod) => (
                  <div
                    key={mod.id}
                    className="p-5 rounded-2xl bg-surface border border-subtle shadow-soft flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-subtle text-muted border border-subtle">
                          {mod.module_code} · Materi Pengayaan
                        </span>
                        <span className="text-[11px] text-muted">{mod.estimated_minutes} Mnt</span>
                      </div>

                      <h4 className="text-base font-extrabold text-ink leading-tight">
                        {mod.title}
                      </h4>
                      <p className="text-xs text-muted mt-1 leading-relaxed">
                        {mod.official_syllabus_ref}
                      </p>

                      <div className="mt-3 space-y-1.5 pt-3 border-t border-subtle">
                        {mod.subtopics.map((st) => (
                          <Link
                            key={st.sub_id}
                            href={`/materi/belajar/${mod.module_code}/${st.sub_id}`}
                            className="w-full p-2.5 rounded-xl bg-canvas hover:bg-subtle border border-subtle text-left transition-all flex items-center justify-between group"
                          >
                            <span className="text-xs font-bold text-ink truncate pr-2 group-hover:text-una-orange transition-colors">
                              {st.title}
                            </span>
                            <Play className="w-3.5 h-3.5 text-una-orange shrink-0 fill-current" />
                          </Link>
                        ))}
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-subtle flex items-center justify-between text-xs text-muted">
                      <span>{mod.question_count} Soal Latihan</span>
                      {mod.subtopics[0] && (
                        <Link
                          href={`/materi/belajar/${mod.module_code}/${mod.subtopics[0].sub_id}`}
                          className="font-bold text-una-orange hover:underline"
                        >
                          Buka Modul ›
                        </Link>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ================= TAB 4: LABORATORIUM INTERAKTIF ================= */}
          {activeTab === "lab" && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-peach/40 border border-subtle text-xs text-ink space-y-1">
                <span className="font-extrabold text-una-orange block flex items-center gap-1.5">
                  <Gamepad2 className="w-4 h-4" /> Laboratorium Belajar Berbasis Tindakan (Hands-on)
                </span>
                <p className="leading-relaxed">
                  Prinsip PRD: <em>Maksimal 90 detik membaca, sisanya berbuat dengan tangan!</em> Pilih simulator di bawah ini untuk mencoba komponen interaktif secara langsung:
                </p>
              </div>

              {/* Selector Simulator */}
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                {[
                  { id: "timeline", label: "IB-01 Garis Waktu Sejarah" },
                  { id: "venn", label: "IB-11 Venn Lab Silogisme" },
                  { id: "deret", label: "IB-16 Deret Detective" },
                  { id: "xy", label: "IB-17 Tabel X-Y Tester" },
                  { id: "figural", label: "IB-19 Figural Transformasi Lab" },
                  { id: "swipe", label: "IB-07 Swipe Kata Baku" },
                  { id: "scenario", label: "IB-06 Skenario Komplain TKP" },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setSelectedPlaygroundBlock(item.id)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                      selectedPlaygroundBlock === item.id
                        ? "bg-una-orange text-white shadow-glow"
                        : "bg-surface text-ink hover:bg-subtle border border-subtle"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* Display Component Sesuai Pilihan */}
              <div className="pt-2">
                {selectedPlaygroundBlock === "timeline" && (
                  <TimelineBuilder
                    items={[
                      { id: "t1", label: "Perundingan Linggarjati", hint: "Pengakuan de facto Jawa, Madura, Sumatera", order: 1 },
                      { id: "t2", label: "Perundingan Renville", hint: "Garis Van Mook & Kapal USS Renville", order: 2 },
                      { id: "t3", label: "Perundingan Roem-Roijen", hint: "Pemerintah RI kembali ke Yogyakarta", order: 3 },
                      { id: "t4", label: "Konferensi Meja Bundar (KMB)", hint: "Pengakuan kedaulatan 27 Desember 1949", order: 4 },
                    ]}
                  />
                )}

                {selectedPlaygroundBlock === "venn" && <VennLab />}

                {selectedPlaygroundBlock === "deret" && <DeretDetective />}

                {selectedPlaygroundBlock === "xy" && <XYTester />}

                {selectedPlaygroundBlock === "figural" && <FiguralLab />}

                {selectedPlaygroundBlock === "swipe" && <SwipeBaku />}

                {selectedPlaygroundBlock === "scenario" && <ScenarioBranching />}
              </div>
            </div>
          )}
        </main>
      </div>

      <DesktopRightPanel />
      <FloatingBottomDock />

      {/* ================= MODAL KAMUS MNEMONIK HAFALAN ================= */}
      {showMnemonicModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/60 backdrop-blur-sm animate-in fade-in duration-150">
          <div className="bg-surface rounded-hero max-w-lg w-full max-h-[85vh] flex flex-col shadow-2xl border border-subtle overflow-hidden">
            <div className="p-4 border-b border-subtle flex items-center justify-between bg-canvas shrink-0">
              <div className="flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-una-orange" />
                <h3 className="text-sm font-extrabold text-ink">
                  Kamus Mnemonik & Rumus Sakti SKD CPNS
                </h3>
              </div>
              <button
                onClick={() => setShowMnemonicModal(false)}
                className="p-1.5 rounded-lg text-muted hover:text-ink hover:bg-subtle"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 overflow-y-auto space-y-2.5">
              {MNEMONIC_CHEATSHEET.map((m, i) => (
                <div key={i} className="p-3 rounded-xl bg-canvas border border-subtle space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-extrabold text-xs text-una-orange bg-peach px-2 py-0.5 rounded-md">
                      {m.code}
                    </span>
                    <span className="text-[10px] font-bold text-muted uppercase">
                      {m.subtest} · {m.topic}
                    </span>
                  </div>
                  <p className="text-xs text-ink/80 leading-relaxed font-serif pt-1">
                    {m.explanation}
                  </p>
                </div>
              ))}
            </div>

            <div className="p-4 border-t border-subtle bg-canvas text-center shrink-0">
              <button
                onClick={() => setShowMnemonicModal(false)}
                className="px-5 py-2 rounded-full bg-una-orange text-white text-xs font-bold shadow-glow"
              >
                Tutup Kamus
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
