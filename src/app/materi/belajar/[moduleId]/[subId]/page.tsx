"use client";

import { useState, use, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import confetti from "canvas-confetti";
import {
  ChevronLeft,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Trophy,
  BookOpen,
  HelpCircle,
  Play,
  RotateCcw,
} from "lucide-react";
import { CURRICULUM_MODULES, LEGACY_MODULES } from "@/data/curriculumData";
import { VisualRenderer } from "@/components/materi/VisualRenderer";
import { InteractiveBlockHost } from "@/components/materi/interactive/InteractiveBlockHost";
import { QuestionContentRenderer } from "@/components/ui/QuestionContentRenderer";
import { CurriculumModule } from "@/types/curriculum";
import { get as idbGet } from "idb-keyval";

type PpmuriStep = "pancing" | "pelajari" | "mainkan" | "uji" | "refleksi" | "selesai";

export default function BelajarSubtopicPage({
  params,
}: {
  params: Promise<{ moduleId: string; subId: string }>;
}) {
  const { moduleId, subId } = use(params);
  const router = useRouter();

  // Load modul kustom hasil impor AI
  const [customModules, setCustomModules] = useState<CurriculumModule[]>([]);

  useEffect(() => {
    idbGet("unacpns_custom_modules")
      .then((idbMods) => {
        if (Array.isArray(idbMods) && idbMods.length > 0) {
          setCustomModules(idbMods);
        } else {
          try {
            const raw = localStorage.getItem("unacpns_custom_modules");
            if (raw) setCustomModules(JSON.parse(raw));
          } catch {}
        }
      })
      .catch(() => {
        try {
          const raw = localStorage.getItem("unacpns_custom_modules");
          if (raw) setCustomModules(JSON.parse(raw));
        } catch {}
      });

    fetch("/api/admin/materi/publish")
      .then((res) => res.json())
      .then((data) => {
        if (data?.modules && Array.isArray(data.modules)) {
          setCustomModules((prev) => {
            const existingIds = new Set(prev.map((m) => m.id));
            const newOnes = data.modules.filter((m: any) => !existingIds.has(m.id));
            return [...newOnes, ...prev];
          });
        }
      })
      .catch(() => {});
  }, []);

  // Cari module dan subtopic
  const allModules = [...customModules, ...CURRICULUM_MODULES, ...LEGACY_MODULES];
  const currentModule = allModules.find((m) => m.module_code === moduleId || m.id === moduleId);
  const subtopic = currentModule?.subtopics?.find((s: any) => s.sub_id === subId) || currentModule?.subtopics?.[0];

  const [currentStep, setCurrentStep] = useState<PpmuriStep>("pancing");

  // State Pancing
  const [pancingSelected, setPancingSelected] = useState<string | null>(null);
  const [pancingSubmitted, setPancingSubmitted] = useState<boolean>(false);

  // State Uji / Kuis
  const [quizIdx, setQuizIdx] = useState<number>(0);
  const [quizSelected, setQuizSelected] = useState<string | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);
  const [quizScore, setQuizScore] = useState<number>(0);

  // State Refleksi
  const [reflection, setReflection] = useState<"paham" | "ragu" | "bingung" | null>(null);

  if (!currentModule || !subtopic) {
    return (
      <div className="min-h-screen bg-canvas flex flex-col items-center justify-center p-4 text-center">
        <h2 className="text-xl font-bold text-ink">Sub-topik Tidak Ditemukan</h2>
        <p className="text-xs text-muted mt-1">Silakan kembali ke daftar kurikulum materi.</p>
        <Link
          href="/materi"
          className="mt-4 px-5 py-2.5 rounded-full bg-una-orange text-white text-xs font-bold shadow-glow"
        >
          Kembali ke Materi
        </Link>
      </div>
    );
  }

  const stepsList: { id: PpmuriStep; label: string; number: string }[] = [
    { id: "pancing", label: "Pancing", number: "1" },
    { id: "pelajari", label: "Pelajari", number: "2" },
    ...(subtopic.interactive_block ? [{ id: "mainkan" as PpmuriStep, label: "Mainkan", number: "3" }] : []),
    ...(subtopic.quiz_questions && subtopic.quiz_questions.length > 0 ? [{ id: "uji" as PpmuriStep, label: "Uji", number: "4" }] : []),
    { id: "refleksi", label: "Refleksi", number: "5" },
  ];

  const handlePancingSubmit = (key: string) => {
    setPancingSelected(key);
    setPancingSubmitted(true);
  };

  const handleQuizAnswer = (key: string) => {
    setQuizSelected(key);
    setQuizSubmitted(true);
    const q = subtopic.quiz_questions[quizIdx];
    if (q && q.answer === key) {
      setQuizScore((prev) => prev + 1);
    }
  };

  const handleFinish = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
    });
    setCurrentStep("selesai");
  };

  // Temukan sub-topik berikutnya untuk navigasi langsung
  const subtopicIdx = currentModule.subtopics.findIndex((s) => s.sub_id === subId);
  const nextSubtopic = currentModule.subtopics[subtopicIdx + 1] || null;

  return (
    <div className="min-h-screen bg-canvas text-ink flex flex-col">
      {/* 1. STICKY TOP FOCUS HEADER */}
      <header className="sticky top-0 z-40 bg-surface/95 backdrop-blur-md border-b border-subtle shadow-soft">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/materi"
              className="w-9 h-9 rounded-full bg-subtle flex items-center justify-center text-ink shrink-0 hover:bg-zinc-200 transition-colors"
              aria-label="Kembali ke Daftar Materi"
            >
              <ChevronLeft className="w-5 h-5" />
            </Link>
            <div className="min-w-0">
              <span className="text-[10px] uppercase font-bold text-una-orange tracking-wider block">
                {currentModule.module_code} · {currentModule.subtest} · {currentModule.title}
              </span>
              <h1 className="text-xs sm:text-sm font-extrabold text-ink truncate">
                {subtopic.title}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="hidden sm:inline-flex items-center gap-1 px-3 py-1 rounded-full bg-peach text-una-orange text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Siklus PPMURI</span>
            </span>
          </div>
        </div>

        {/* 6 Step Progress Navigation */}
        <div className="bg-canvas border-t border-subtle px-4 py-2">
          <div className="max-w-4xl mx-auto flex items-center justify-between overflow-x-auto no-scrollbar gap-2 text-xs font-bold">
            {stepsList.map((st, idx) => {
              const isActive = currentStep === st.id;
              return (
                <div
                  key={st.id}
                  className={`flex items-center gap-2 whitespace-nowrap cursor-pointer transition-all ${
                    isActive ? "text-una-orange font-extrabold" : "text-muted hover:text-ink"
                  }`}
                  onClick={() => {
                    if (st.id === "pancing") setCurrentStep("pancing");
                    if (st.id === "pelajari" && pancingSubmitted) setCurrentStep("pelajari");
                    if (st.id === "mainkan") setCurrentStep("mainkan");
                    if (st.id === "uji") setCurrentStep("uji");
                    if (st.id === "refleksi") setCurrentStep("refleksi");
                  }}
                >
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-mono ${
                      isActive
                        ? "bg-una-orange text-white shadow-glow"
                        : "bg-surface border border-subtle"
                    }`}
                  >
                    {st.number}
                  </span>
                  <span>{st.label}</span>
                  {idx < stepsList.length - 1 && <span className="text-subtle ml-2">›</span>}
                </div>
              );
            })}
          </div>
        </div>
      </header>

      {/* 2. MAIN LEARNING BODY */}
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 py-6 sm:py-8 space-y-6">
        {/* ================= STEP 1: PANCING ================= */}
        {currentStep === "pancing" && (
          <div className="p-6 sm:p-8 rounded-hero bg-surface border border-subtle shadow-soft space-y-5 animate-in fade-in duration-200">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-peach text-una-orange text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Langkah 1: Tebak Dulu (Pancing Rasa Ingin Tahu)</span>
            </div>

            <div className="text-base sm:text-lg font-extrabold text-ink leading-relaxed">
              <QuestionContentRenderer content={subtopic.pancing_question.stem} fontSize="lg" />
            </div>

            {/* Render Visual Figural jika ada */}
            {subtopic.pancing_question.visual && (
              <VisualRenderer
                spec={subtopic.pancing_question.visual}
                selectedOption={pancingSelected}
                onSelectOption={handlePancingSubmit}
              />
            )}

            {/* Pilihan Opsi */}
            <div className="space-y-2.5">
              {subtopic.pancing_question.options.map((opt) => {
                const isSelected = pancingSelected === opt.key;
                const isCorrect = opt.key === subtopic.pancing_question.answer;
                return (
                  <button
                    key={opt.key}
                    onClick={() => handlePancingSubmit(opt.key)}
                    disabled={pancingSubmitted}
                    className={`w-full min-h-[56px] p-4 rounded-card border text-left text-xs sm:text-sm font-medium flex items-center justify-between transition-all select-none ${
                      pancingSubmitted
                        ? isCorrect
                          ? "border-emerald-400 bg-emerald-50 text-emerald-950 font-bold"
                          : isSelected
                          ? "border-rose-400 bg-rose-50 text-rose-950"
                          : "border-subtle bg-canvas text-muted opacity-60"
                        : "border-subtle bg-surface hover:border-una-orange/50 hover:bg-peach/20 text-ink shadow-soft"
                    }`}
                  >
                    <div className="flex items-center gap-3 flex-1">
                      <span
                        className={`w-7 h-7 rounded-full flex items-center justify-center font-mono font-bold text-xs shrink-0 ${
                          isSelected
                            ? "bg-una-orange text-white"
                            : "bg-subtle text-ink"
                        }`}
                      >
                        {opt.key}
                      </span>
                      <div className="leading-snug flex-1">
                        <QuestionContentRenderer content={opt.text} fontSize="sm" />
                      </div>
                    </div>
                    {pancingSubmitted && isCorrect && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Teaser Penjelasan Muncul Setelah Menjawab */}
            {pancingSubmitted && (
              <div className="p-4 rounded-xl bg-peach/50 border border-una-orange/30 text-xs sm:text-sm text-ink space-y-1.5 animate-in slide-in-from-bottom-2">
                <span className="font-extrabold text-una-orange flex items-center gap-1.5">
                  <Lightbulb className="w-4 h-4" /> Kunci Pembahasan Singkat:
                </span>
                <div className="leading-relaxed">
                  <QuestionContentRenderer content={subtopic.pancing_question.teaser_explanation} fontSize="sm" />
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================= STEP 2: PELAJARI ================= */}
        {currentStep === "pelajari" && (
          <div className="p-6 sm:p-8 rounded-hero bg-surface border border-subtle shadow-soft space-y-5 animate-in fade-in duration-200">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-twk/60 text-[#1B5E20] text-xs font-bold">
              <Lightbulb className="w-3.5 h-3.5" />
              <span>Langkah 2: Pelajari Konsep & Rangkuman Kunci</span>
            </div>

            <h3 className="text-xl font-extrabold text-ink font-sans">{subtopic.title}</h3>
            <p className="text-sm sm:text-base text-ink/85 leading-relaxed font-body">
              {subtopic.summary}
            </p>

            <div className="pt-4 border-t border-subtle space-y-3">
              <span className="text-xs sm:text-sm font-extrabold text-ink block font-sans">
                Poin-Poin Analisis Kunci:
              </span>
              <ul className="space-y-2 text-xs sm:text-sm text-muted font-body">
                {subtopic.key_points.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="text-una-orange font-bold text-base leading-none">•</span>
                    <span className="leading-relaxed text-ink/90">{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            {subtopic.mnemonic && (
              <div className="p-4 bg-tkp border border-[#E1BEE7] rounded-card card-texture flex items-center gap-3 text-xs sm:text-sm shadow-soft">
                <Lightbulb className="w-5 h-5 text-[#4A148C] shrink-0" />
                <span className="text-[#4A148C]">
                  <strong>Jembatan Keledai (Mnemonik):</strong>{" "}
                  <span className="font-mono font-extrabold text-[#4A148C] text-sm ml-1">{subtopic.mnemonic}</span>
                </span>
              </div>
            )}
          </div>
        )}

        {/* ================= STEP 3: MAINKAN ================= */}
        {currentStep === "mainkan" && subtopic.interactive_block && (
          <div className="animate-in fade-in duration-200">
            <InteractiveBlockHost
              block={subtopic.interactive_block}
              onComplete={() => {}}
            />
          </div>
        )}

        {/* ================= STEP 4: UJI ================= */}
        {currentStep === "uji" && subtopic.quiz_questions && subtopic.quiz_questions.length > 0 && (
          <div className="p-6 sm:p-8 rounded-hero bg-surface border border-subtle shadow-soft space-y-5 animate-in fade-in duration-200">
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tiu/60 text-[#0D47A1] text-xs font-bold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Langkah 4: Uji Pemahaman Instan</span>
              </div>
              <span className="text-xs font-mono font-bold text-muted">
                Soal {quizIdx + 1} dari {subtopic.quiz_questions.length}
              </span>
            </div>

            {subtopic.quiz_questions[quizIdx] && (
              <div className="space-y-4">
                <div className="text-sm sm:text-base font-extrabold text-ink leading-relaxed">
                  <QuestionContentRenderer content={subtopic.quiz_questions[quizIdx].stem} fontSize="base" />
                </div>

                {subtopic.quiz_questions[quizIdx].visual && (
                  <VisualRenderer
                    spec={subtopic.quiz_questions[quizIdx].visual!}
                    selectedOption={quizSelected}
                    onSelectOption={handleQuizAnswer}
                  />
                )}

                <div className="space-y-2.5">
                  {subtopic.quiz_questions[quizIdx].options.map((opt) => {
                    const isSelected = quizSelected === opt.key;
                    const isCorrect = opt.key === subtopic.quiz_questions[quizIdx].answer;
                    return (
                      <button
                        key={opt.key}
                        onClick={() => handleQuizAnswer(opt.key)}
                        disabled={quizSubmitted}
                        className={`w-full min-h-[56px] p-4 rounded-card border text-left text-xs sm:text-sm font-medium flex items-center justify-between transition-all select-none ${
                          quizSubmitted
                            ? isCorrect
                              ? "border-emerald-400 bg-emerald-50 text-emerald-950 font-bold"
                              : isSelected
                              ? "border-rose-400 bg-rose-50 text-rose-950"
                              : "border-subtle bg-canvas text-muted opacity-60"
                            : "border-subtle bg-surface hover:border-una-orange/40 text-ink shadow-soft"
                        }`}
                      >
                        <div className="flex items-center gap-3 flex-1">
                          <span className="w-6 h-6 rounded-full bg-subtle flex items-center justify-center font-mono font-bold text-xs text-ink shrink-0">
                            {opt.key}
                          </span>
                          <div className="leading-snug flex-1">
                            <QuestionContentRenderer content={opt.text} fontSize="sm" />
                          </div>
                        </div>
                        {quizSubmitted && isCorrect && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {quizSubmitted && (
                  <div className="p-4 rounded-xl bg-peach/40 border border-subtle text-xs sm:text-sm space-y-1.5 animate-in slide-in-from-bottom-2">
                    <span className="font-extrabold text-ink block">Pembahasan Lengkap:</span>
                    <div className="text-muted leading-relaxed">
                      <QuestionContentRenderer content={subtopic.quiz_questions[quizIdx].explanation} fontSize="sm" />
                    </div>
                    {subtopic.quiz_questions[quizIdx].shortcut && (
                      <p className="text-una-orange font-bold text-xs pt-1">
                        ⚡ {subtopic.quiz_questions[quizIdx].shortcut}
                      </p>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* ================= STEP 5: REFLEKSI ================= */}
        {currentStep === "refleksi" && (
          <div className="p-6 sm:p-8 rounded-hero bg-surface border border-subtle shadow-soft space-y-5 animate-in fade-in duration-200">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tkp/60 text-[#4A148C] text-xs font-bold">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>Langkah 5: Jebakan Soal & Refleksi Diri</span>
            </div>

            {/* Kartu Jebakan Soal (Trap Hunter) Sesuai DESIGN.md Section 11.4 */}
            <div className="p-5 rounded-card bg-[#FDE8E8] border border-[#F5B5B5] text-xs sm:text-sm text-ink space-y-2 shadow-soft">
              <span className="font-extrabold text-[#991B1B] block flex items-center gap-2 font-sans">
                <AlertTriangle className="w-4 h-4 text-[#DC2626]" /> Waspada Jebakan Klasik Asesor:
              </span>
              <p className="leading-relaxed font-body">{subtopic.trap}</p>
            </div>

            {/* Trik Praktis Singkat */}
            <div className="p-5 rounded-2xl bg-canvas border border-subtle text-xs sm:text-sm text-ink space-y-2">
              <span className="font-extrabold text-una-orange block flex items-center gap-2">
                <Lightbulb className="w-4 h-4" /> Trik Cepat Eliminasi Pengecoh:
              </span>
              <p className="leading-relaxed">{subtopic.quick_tip}</p>
            </div>

            <div className="space-y-3 pt-2">
              <span className="text-xs sm:text-sm font-bold text-ink block">
                Bagaimana pemahaman Anda terhadap topik ini?
              </span>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: "paham", label: "Paham 🟢", desc: "Konsep jelas & siap latihan" },
                  { id: "ragu", label: "Ragu 🟡", desc: "Perlu ulang trik cepat" },
                  { id: "bingung", label: "Bingung 🔴", desc: "Tanya UnaBot AI" },
                ].map((btn) => (
                  <button
                    key={btn.id}
                    onClick={() => setReflection(btn.id as any)}
                    className={`p-4 rounded-xl border text-center transition-all ${
                      reflection === btn.id
                        ? "border-una-orange bg-una-orange/10 font-bold shadow-sm ring-2 ring-una-orange/20"
                        : "border-subtle bg-surface hover:bg-subtle text-ink"
                    }`}
                  >
                    <span className="text-xs sm:text-sm block font-bold">{btn.label}</span>
                    <span className="text-[11px] text-muted block mt-1">{btn.desc}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ================= STEP 6: SELESAI ================= */}
        {currentStep === "selesai" && (
          <div className="p-8 rounded-hero bg-surface border border-subtle shadow-soft text-center space-y-5 animate-in zoom-in-95 duration-200">
            <div className="w-20 h-20 rounded-3xl bg-peach text-una-orange mx-auto flex items-center justify-center font-extrabold text-3xl shadow-glow">
              <Trophy className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-extrabold text-ink">
              Modul Selesai Dituntaskan! 🎉
            </h3>
            <p className="text-xs sm:text-sm text-muted max-w-md mx-auto leading-relaxed">
              Selamat! Anda telah menguasai siklus belajar PPMURI untuk sub-topik{" "}
              <strong>{subtopic.title}</strong>. Materi ini otomatis dicatat ke antrean pengulangan berkala (SRS) untuk menjaga daya ingat hingga hari ujian CAT.
            </p>

            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-100 text-emerald-800 text-xs sm:text-sm font-bold">
              <Sparkles className="w-4 h-4" />
              <span>+50 XP Belajar Ditambahkan</span>
            </div>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/materi"
                className="px-6 py-3 rounded-full bg-subtle text-ink text-xs sm:text-sm font-bold hover:bg-subtle/80 transition-all"
              >
                Kembali ke Daftar Kurikulum
              </Link>

              {nextSubtopic && (
                <Link
                  href={`/materi/belajar/${moduleId}/${nextSubtopic.sub_id}`}
                  className="px-6 py-3 rounded-full bg-una-orange hover:bg-una-orange-hover text-white text-xs sm:text-sm font-extrabold shadow-glow flex items-center gap-2 transition-all active:scale-95"
                >
                  <span>Lanjut Modul Berikutnya</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              )}
            </div>
          </div>
        )}

        {/* 3. BOTTOM FLOATING ACTION CONTROLS */}
        <div className="pt-4 flex items-center justify-between">
          {currentStep !== "pancing" && currentStep !== "selesai" ? (
            <button
              onClick={() => {
                if (currentStep === "refleksi") {
                  setCurrentStep(subtopic.quiz_questions?.length ? "uji" : subtopic.interactive_block ? "mainkan" : "pelajari");
                } else if (currentStep === "uji") {
                  setCurrentStep(subtopic.interactive_block ? "mainkan" : "pelajari");
                } else if (currentStep === "mainkan") {
                  setCurrentStep("pelajari");
                } else if (currentStep === "pelajari") {
                  setCurrentStep("pancing");
                }
              }}
              className="px-5 py-2.5 rounded-full bg-subtle text-ink text-xs font-bold hover:bg-subtle/80 flex items-center gap-2 transition-all shadow-sm"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Sebelumnya</span>
            </button>
          ) : (
            <div></div>
          )}

          {currentStep === "pancing" && (
            <button
              onClick={() => setCurrentStep("pelajari")}
              disabled={!pancingSubmitted}
              className="px-6 py-3 rounded-full bg-una-orange hover:bg-una-orange-hover disabled:opacity-50 text-white text-xs sm:text-sm font-extrabold shadow-glow flex items-center gap-2 transition-all active:scale-95 ml-auto"
            >
              <span>Lanjut ke Pelajari</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}

          {currentStep === "pelajari" && (
            <button
              onClick={() => {
                if (subtopic.interactive_block) setCurrentStep("mainkan");
                else if (subtopic.quiz_questions?.length) setCurrentStep("uji");
                else setCurrentStep("refleksi");
              }}
              className="px-6 py-3 rounded-full bg-una-orange hover:bg-una-orange-hover text-white text-xs sm:text-sm font-extrabold shadow-glow flex items-center gap-2 transition-all active:scale-95 ml-auto"
            >
              <span>{subtopic.interactive_block ? "Lanjut Mainkan" : "Lanjut ke Uji"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}

          {currentStep === "mainkan" && (
            <button
              onClick={() => {
                if (subtopic.quiz_questions?.length) setCurrentStep("uji");
                else setCurrentStep("refleksi");
              }}
              className="px-6 py-3 rounded-full bg-una-orange hover:bg-una-orange-hover text-white text-xs sm:text-sm font-extrabold shadow-glow flex items-center gap-2 transition-all active:scale-95 ml-auto"
            >
              <span>{subtopic.quiz_questions?.length ? "Lanjut ke Uji" : "Lanjut ke Refleksi"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}

          {currentStep === "uji" && (
            <button
              onClick={() => {
                if (quizIdx + 1 < (subtopic.quiz_questions?.length || 0)) {
                  setQuizIdx((prev) => prev + 1);
                  setQuizSelected(null);
                  setQuizSubmitted(false);
                } else {
                  setCurrentStep("refleksi");
                }
              }}
              disabled={!quizSubmitted}
              className="px-6 py-3 rounded-full bg-una-orange hover:bg-una-orange-hover disabled:opacity-50 text-white text-xs sm:text-sm font-extrabold shadow-glow flex items-center gap-2 transition-all active:scale-95 ml-auto"
            >
              <span>
                {quizIdx + 1 < (subtopic.quiz_questions?.length || 0)
                  ? "Soal Berikutnya"
                  : "Lanjut ke Refleksi"}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}

          {currentStep === "refleksi" && (
            <button
              onClick={handleFinish}
              disabled={!reflection}
              className="px-6 py-3 rounded-full bg-una-orange hover:bg-una-orange-hover disabled:opacity-50 text-white text-xs sm:text-sm font-extrabold shadow-glow flex items-center gap-2 transition-all active:scale-95 ml-auto"
            >
              <span>Tuntaskan Modul</span>
              <CheckCircle2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </main>
    </div>
  );
}

