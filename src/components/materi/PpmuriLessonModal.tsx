"use client";

import { useState } from "react";
import confetti from "canvas-confetti";
import {
  X,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  Bookmark,
  MessageSquare,
  HelpCircle,
  Trophy,
} from "lucide-react";
import { CurriculumSubtopic } from "@/types/curriculum";
import { VisualRenderer } from "./VisualRenderer";
import { InteractiveBlockHost } from "./interactive/InteractiveBlockHost";

interface PpmuriLessonModalProps {
  subtopic: CurriculumSubtopic;
  onClose: () => void;
  onComplete?: () => void;
}

type PpmuriStep = "pancing" | "pelajari" | "mainkan" | "uji" | "refleksi" | "selesai";

export function PpmuriLessonModal({
  subtopic,
  onClose,
  onComplete,
}: PpmuriLessonModalProps) {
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
      particleCount: 80,
      spread: 60,
      origin: { y: 0.7 },
    });
    setCurrentStep("selesai");
    if (onComplete) onComplete();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-ink/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-surface rounded-hero max-w-2xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-subtle overflow-hidden">
        {/* Header Modal */}
        <div className="p-4 sm:p-5 border-b border-subtle flex items-center justify-between bg-canvas/60 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-8 h-8 rounded-xl bg-una-orange text-white flex items-center justify-center font-extrabold text-sm shadow-glow shrink-0">
              U
            </span>
            <div className="min-w-0">
              <span className="text-[10px] font-bold text-una-orange tracking-wider uppercase block">
                Siklus Belajar Interaktif PPMURI
              </span>
              <h3 className="text-xs sm:text-sm font-extrabold text-ink truncate">
                {subtopic.title}
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-muted hover:text-ink hover:bg-subtle transition-colors shrink-0"
            aria-label="Tutup Modul"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Bar 6 Langkah PPMURI */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-2.5 bg-subtle/30 border-b border-subtle text-[11px] font-bold text-muted shrink-0 overflow-x-auto no-scrollbar">
          {stepsList.map((st, idx) => {
            const isActive = currentStep === st.id;
            return (
              <div
                key={st.id}
                className={`flex items-center gap-1.5 whitespace-nowrap ${
                  isActive ? "text-una-orange font-extrabold" : "text-muted"
                }`}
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
                {idx < stepsList.length - 1 && <span className="text-subtle ml-1.5">›</span>}
              </div>
            );
          })}
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
          {/* ================= STEP 1: PANCING ================= */}
          {currentStep === "pancing" && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-peach text-una-orange text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Langkah 1: Tebak Dulu (Pancing Rasa Ingin Tahu)</span>
              </div>

              <h4 className="text-sm sm:text-base font-extrabold text-ink leading-relaxed">
                {subtopic.pancing_question.stem}
              </h4>

              {/* Render Visual Figural jika ada */}
              {subtopic.pancing_question.visual && (
                <VisualRenderer
                  spec={subtopic.pancing_question.visual}
                  selectedOption={pancingSelected}
                  onSelectOption={handlePancingSubmit}
                />
              )}

              {/* Pilihan Opsi */}
              <div className="space-y-2">
                {subtopic.pancing_question.options.map((opt) => {
                  const isSelected = pancingSelected === opt.key;
                  const isCorrect = opt.key === subtopic.pancing_question.answer;
                  return (
                    <button
                      key={opt.key}
                      onClick={() => handlePancingSubmit(opt.key)}
                      disabled={pancingSubmitted}
                      className={`w-full p-3.5 rounded-xl border text-left text-xs sm:text-sm font-medium flex items-center justify-between transition-all select-none ${
                        pancingSubmitted
                          ? isCorrect
                            ? "border-emerald-400 bg-emerald-50 text-emerald-950 font-bold"
                            : isSelected
                            ? "border-rose-400 bg-rose-50 text-rose-950"
                            : "border-subtle bg-canvas text-muted opacity-60"
                          : "border-subtle bg-surface hover:border-una-orange/50 hover:bg-peach/20 text-ink"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`w-6 h-6 rounded-full flex items-center justify-center font-mono font-bold text-xs ${
                            isSelected
                              ? "bg-una-orange text-white"
                              : "bg-subtle text-ink"
                          }`}
                        >
                          {opt.key}
                        </span>
                        <span>{opt.text}</span>
                      </div>
                      {pancingSubmitted && isCorrect && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Teaser Penjelasan Muncul Setelah Menjawab */}
              {pancingSubmitted && (
                <div className="p-4 rounded-xl bg-peach/40 border border-una-orange/30 text-xs text-ink space-y-1.5 animate-in slide-in-from-bottom-2">
                  <span className="font-extrabold text-una-orange block flex items-center gap-1">
                    <Lightbulb className="w-4 h-4" /> Kunci Pembahasan Singkat:
                  </span>
                  <p className="leading-relaxed">{subtopic.pancing_question.teaser_explanation}</p>
                </div>
              )}
            </div>
          )}

          {/* ================= STEP 2: PELAJARI ================= */}
          {currentStep === "pelajari" && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-twk/60 text-[#1B5E20] text-xs font-bold">
                <Lightbulb className="w-3.5 h-3.5" />
                <span>Langkah 2: Pelajari Konsep & Rangkuman Kunci</span>
              </div>

              <div className="p-4 rounded-2xl bg-canvas border border-subtle space-y-3">
                <h4 className="text-base font-extrabold text-ink">{subtopic.title}</h4>
                <p className="text-xs sm:text-sm text-ink/80 leading-relaxed font-serif">
                  {subtopic.summary}
                </p>

                <div className="pt-2 border-t border-subtle/80 space-y-2">
                  <span className="text-xs font-bold text-ink block">Poin-Poin Penting:</span>
                  <ul className="space-y-1.5 text-xs text-muted">
                    {subtopic.key_points.map((pt, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-una-orange font-bold">•</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {subtopic.mnemonic && (
                  <div className="p-3 bg-peach/60 rounded-xl border border-una-orange/30 flex items-center gap-2 text-xs">
                    <Sparkles className="w-4 h-4 text-una-orange shrink-0" />
                    <span>
                      <strong>Jembatan Keledai (Mnemonik):</strong>{" "}
                      <span className="font-mono font-bold text-una-orange">{subtopic.mnemonic}</span>
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ================= STEP 3: MAINKAN (INTERACTIVE BLOCK) ================= */}
          {currentStep === "mainkan" && subtopic.interactive_block && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <InteractiveBlockHost
                block={subtopic.interactive_block}
                onComplete={() => {}}
              />
            </div>
          )}

          {/* ================= STEP 4: UJI (MICRO QUIZ) ================= */}
          {currentStep === "uji" && subtopic.quiz_questions && subtopic.quiz_questions.length > 0 && (
            <div className="space-y-4 animate-in fade-in duration-150">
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
                  <h4 className="text-xs sm:text-sm font-extrabold text-ink leading-relaxed">
                    {subtopic.quiz_questions[quizIdx].stem}
                  </h4>

                  {/* Render Visual Figural Kuis jika ada */}
                  {subtopic.quiz_questions[quizIdx].visual && (
                    <VisualRenderer
                      spec={subtopic.quiz_questions[quizIdx].visual!}
                      selectedOption={quizSelected}
                      onSelectOption={handleQuizAnswer}
                    />
                  )}

                  <div className="space-y-2">
                    {subtopic.quiz_questions[quizIdx].options.map((opt) => {
                      const isSelected = quizSelected === opt.key;
                      const isCorrect = opt.key === subtopic.quiz_questions[quizIdx].answer;
                      return (
                        <button
                          key={opt.key}
                          onClick={() => handleQuizAnswer(opt.key)}
                          disabled={quizSubmitted}
                          className={`w-full p-3 rounded-xl border text-left text-xs font-medium flex items-center justify-between transition-all ${
                            quizSubmitted
                              ? isCorrect
                                ? "border-emerald-400 bg-emerald-50 text-emerald-950 font-bold"
                                : isSelected
                                ? "border-rose-400 bg-rose-50 text-rose-950"
                                : "border-subtle bg-canvas text-muted opacity-60"
                              : "border-subtle bg-surface hover:border-una-orange/40 text-ink"
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="w-5 h-5 rounded-full bg-subtle flex items-center justify-center font-mono font-bold text-xs text-ink">
                              {opt.key}
                            </span>
                            <span>{opt.text}</span>
                          </div>
                          {quizSubmitted && isCorrect && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {quizSubmitted && (
                    <div className="p-3.5 rounded-xl bg-peach/40 border border-subtle text-xs space-y-1">
                      <span className="font-extrabold text-ink block">Pembahasan Resmi:</span>
                      <p className="text-muted leading-relaxed">
                        {subtopic.quiz_questions[quizIdx].explanation}
                      </p>
                      {subtopic.quiz_questions[quizIdx].shortcut && (
                        <p className="text-una-orange font-bold text-[11px] pt-1">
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
            <div className="space-y-4 animate-in fade-in duration-150">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tkp/60 text-[#4A148C] text-xs font-bold">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>Langkah 5: Jebakan Soal & Refleksi Diri</span>
              </div>

              {/* Kartu Jebakan Soal (Trap Hunter) */}
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-950 space-y-1.5">
                <span className="font-extrabold text-amber-900 block flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-amber-600" /> Waspada Jebakan Klasik Asesor:
                </span>
                <p className="leading-relaxed">{subtopic.trap}</p>
              </div>

              {/* Trik Praktis Singkat */}
              <div className="p-4 rounded-2xl bg-canvas border border-subtle text-xs text-ink space-y-1.5">
                <span className="font-extrabold text-una-orange block flex items-center gap-1.5">
                  <Lightbulb className="w-4 h-4" /> Trik Cepat Eliminasi Pengecoh:
                </span>
                <p className="leading-relaxed">{subtopic.quick_tip}</p>
              </div>

              <div className="space-y-2 pt-2">
                <span className="text-xs font-bold text-ink block">
                  Bagaimana pemahaman Anda terhadap topik ini?
                </span>
                <div className="grid grid-cols-3 gap-2.5">
                  {[
                    { id: "paham", label: "Paham 🟢", desc: "Konsep jelas & siap latihan" },
                    { id: "ragu", label: "Ragu 🟡", desc: "Perlu ulang trik cepat" },
                    { id: "bingung", label: "Bingung 🔴", desc: "Tanya UnaBot AI" },
                  ].map((btn) => (
                    <button
                      key={btn.id}
                      onClick={() => setReflection(btn.id as any)}
                      className={`p-3 rounded-xl border text-center transition-all ${
                        reflection === btn.id
                          ? "border-una-orange bg-una-orange/10 font-bold shadow-sm"
                          : "border-subtle bg-surface hover:bg-subtle text-ink"
                      }`}
                    >
                      <span className="text-xs block font-bold">{btn.label}</span>
                      <span className="text-[10px] text-muted block mt-0.5">{btn.desc}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ================= STEP 6: SELESAI ================= */}
          {currentStep === "selesai" && (
            <div className="text-center py-6 space-y-4 animate-in zoom-in-95 duration-200">
              <div className="w-16 h-16 rounded-3xl bg-peach text-una-orange mx-auto flex items-center justify-center font-extrabold text-2xl shadow-glow">
                <Trophy className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-extrabold text-ink">
                Modul Berhasil Dituntaskan! 🎉
              </h3>
              <p className="text-xs text-muted max-w-sm mx-auto leading-relaxed">
                Anda telah menyelesaikan siklus belajar PPMURI untuk topik{" "}
                <strong>{subtopic.title}</strong>. Materi dan catatan penting telah ditambahkan ke antrean pengulangan berkala (SRS).
              </p>

              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                <Sparkles className="w-4 h-4" />
                <span>+50 XP Belajar Bertambah</span>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer Controls */}
        <div className="p-4 sm:p-5 border-t border-subtle bg-canvas/60 flex items-center justify-between shrink-0">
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
              className="px-4 py-2 rounded-full bg-subtle text-ink text-xs font-bold hover:bg-subtle/80 flex items-center gap-1.5 transition-all"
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
              className="px-5 py-2.5 rounded-full bg-una-orange hover:bg-una-orange-hover disabled:opacity-50 text-white text-xs font-bold shadow-glow flex items-center gap-1.5 transition-all active:scale-95 ml-auto"
            >
              <span>Lanjut ke Pelajari</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}

          {currentStep === "pelajari" && (
            <button
              onClick={() => {
                if (subtopic.interactive_block) setCurrentStep("mainkan");
                else if (subtopic.quiz_questions?.length) setCurrentStep("uji");
                else setCurrentStep("refleksi");
              }}
              className="px-5 py-2.5 rounded-full bg-una-orange hover:bg-una-orange-hover text-white text-xs font-bold shadow-glow flex items-center gap-1.5 transition-all active:scale-95 ml-auto"
            >
              <span>{subtopic.interactive_block ? "Lanjut Mainkan" : "Lanjut ke Uji"}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}

          {currentStep === "mainkan" && (
            <button
              onClick={() => {
                if (subtopic.quiz_questions?.length) setCurrentStep("uji");
                else setCurrentStep("refleksi");
              }}
              className="px-5 py-2.5 rounded-full bg-una-orange hover:bg-una-orange-hover text-white text-xs font-bold shadow-glow flex items-center gap-1.5 transition-all active:scale-95 ml-auto"
            >
              <span>{subtopic.quiz_questions?.length ? "Lanjut ke Uji" : "Lanjut ke Refleksi"}</span>
              <ArrowRight className="w-3.5 h-3.5" />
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
              className="px-5 py-2.5 rounded-full bg-una-orange hover:bg-una-orange-hover disabled:opacity-50 text-white text-xs font-bold shadow-glow flex items-center gap-1.5 transition-all active:scale-95 ml-auto"
            >
              <span>
                {quizIdx + 1 < (subtopic.quiz_questions?.length || 0)
                  ? "Soal Berikutnya"
                  : "Lanjut ke Refleksi"}
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}

          {currentStep === "refleksi" && (
            <button
              onClick={handleFinish}
              disabled={!reflection}
              className="px-6 py-2.5 rounded-full bg-una-orange hover:bg-una-orange-hover disabled:opacity-50 text-white text-xs font-bold shadow-glow flex items-center gap-1.5 transition-all active:scale-95 ml-auto"
            >
              <span>Selesaikan Modul</span>
              <CheckCircle2 className="w-4 h-4" />
            </button>
          )}

          {currentStep === "selesai" && (
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-full bg-una-orange hover:bg-una-orange-hover text-white text-xs font-bold shadow-glow transition-all active:scale-95 mx-auto"
            >
              Kembali ke Daftar Materi
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

