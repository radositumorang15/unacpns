"use client";

import { useEffect, useState, useMemo, use } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  Clock,
  CheckCircle2,
  HelpCircle,
  ChevronLeft,
  ChevronRight,
  Wifi,
  WifiOff,
  CloudUpload,
  AlertTriangle,
  Grid,
  X,
} from "lucide-react";
import { useExamStore } from "@/store/useExamStore";
import { formatSecondsToMMSS } from "@/lib/utils";
import { SubtestType } from "@/types/database";
import { QuestionContentRenderer } from "@/components/ui/QuestionContentRenderer";

export default function ExamPage({
  params,
}: {
  params: Promise<{ sessionId: string }>;
}) {
  const router = useRouter();
  const { sessionId } = use(params);

  const {
    questions,
    currentIndex,
    answers,
    syncStatus,
    fontSize,
    initExam,
    selectOption,
    toggleDoubtful,
    goToQuestion,
    nextQuestion,
    prevQuestion,
    setFontSize,
  } = useExamStore();

  const [loading, setLoading] = useState(true);
  const [secondsRemaining, setSecondsRemaining] = useState<number>(100 * 60);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [showMobileGrid, setShowMobileGrid] = useState(false);
  const [filterSubtest, setFilterSubtest] = useState<string>("ALL");
  const [submitting, setSubmitting] = useState(false);

  // Inisialisasi Ujian
  useEffect(() => {
    async function fetchPayload() {
      try {
        setLoading(true);
        const res = await fetch(`/api/exam/payload?sessionId=${sessionId}`);
        const data = await res.json().catch(() => ({}));

        let questionsToUse = data.questions || [];

        // Jika sesi adalah custom/PDF, utamakan soal autentik yang tersimpan di IndexedDB browser
        if (sessionId.includes("custom")) {
          try {
            const { get: idbGet } = await import("idb-keyval");
            const idbQuestions = await idbGet("unacpns_custom_questions");
            if (Array.isArray(idbQuestions) && idbQuestions.length > 0) {
              questionsToUse = idbQuestions.map((q: any, idx: number) => {
                const qNum = q.number || idx + 1;
                const qId = q.id || `custom-q-${qNum}`;
                const sub = (q.kategori || q.subtest || "TIU").toUpperCase();
                const topic = q.subkategori || q.topic || "Kustom PDF";
                const body = q.pertanyaan || q.question || "";
                let opts = [];
                if (Array.isArray(q.options)) {
                  opts = q.options.map((opt: any, oIdx: number) => ({
                    id: `o-${qNum}-${opt.label || oIdx}`,
                    label: opt.label || String.fromCharCode(65 + oIdx),
                    body_md: opt.text || opt.body_md || "",
                  }));
                } else {
                  opts = [
                    { id: `o-${qNum}-A`, label: "A", body_md: q.opsi_a || "Pilihan A" },
                    { id: `o-${qNum}-B`, label: "B", body_md: q.opsi_b || "Pilihan B" },
                    { id: `o-${qNum}-C`, label: "C", body_md: q.opsi_c || "Pilihan C" },
                    { id: `o-${qNum}-D`, label: "D", body_md: q.opsi_d || "Pilihan D" },
                    { id: `o-${qNum}-E`, label: "E", body_md: q.opsi_e || "Pilihan E" },
                  ];
                }
                return {
                  id: qId,
                  number: qNum,
                  subtest: sub,
                  topic_name: topic,
                  body_md: body,
                  options: opts,
                };
              });
            }
          } catch (e) {
            console.warn("Gagal memuat soal dari IndexedDB:", e);
          }
        }

        if (questionsToUse && questionsToUse.length > 0) {
          await initExam({
            sessionId: data.session_id || sessionId,
            formation: data.formation || "UMUM",
            expiresAt: data.expires_at || new Date(Date.now() + 100 * 60 * 1000).toISOString(),
            questions: questionsToUse,
          });

          // Hitung sisa detik dari expires_at
          const expireTime = new Date(data.expires_at || Date.now() + 100 * 60 * 1000).getTime();
          const now = Date.now();
          const diff = Math.max(0, Math.floor((expireTime - now) / 1000));
          setSecondsRemaining(diff > 0 ? diff : 100 * 60);
        }
      } catch (err) {
        console.error("Gagal memuat ujian:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchPayload();
  }, [sessionId, initExam]);

  // Timer Countdown Server-synchronized
  useEffect(() => {
    if (loading || secondsRemaining <= 0) return;

    const timer = setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmitFinal();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [loading, secondsRemaining]);

  // Keyboard Shortcuts (A-E, N, P, R)
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (showSubmitModal || showMobileGrid) return;
      const key = e.key.toUpperCase();

      const currentQ = questions[currentIndex];
      if (!currentQ) return;

      if (["A", "B", "C", "D", "E"].includes(key)) {
        const opt = currentQ.options.find((o) => o.label === key);
        if (opt) selectOption(currentQ.id, opt.id);
      } else if (key === "R") {
        toggleDoubtful(currentQ.id);
      } else if (key === "N" || key === "ARROW_RIGHT") {
        nextQuestion();
      } else if (key === "P" || key === "ARROW_LEFT") {
        prevQuestion();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentIndex, questions, selectOption, toggleDoubtful, nextQuestion, prevQuestion, showSubmitModal, showMobileGrid]);

  const currentQ = questions[currentIndex];
  const currentAnswer = currentQ ? answers[currentQ.id] : null;

  // Hitung Statistik Terjawab
  const stats = useMemo(() => {
    let answered = 0;
    let doubtful = 0;
    let empty = 0;

    questions.forEach((q) => {
      const ans = answers[q.id];
      if (ans?.isDoubtful) {
        doubtful++;
      } else if (ans?.selectedOptionId) {
        answered++;
      } else {
        empty++;
      }
    });

    return { answered, doubtful, empty, total: questions.length };
  }, [questions, answers]);

  // Submit Ujian
  async function handleSubmitFinal() {
    setSubmitting(true);
    try {
      const res = await fetch("/api/exam/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId, answers }),
      });
      const data = await res.json();
      router.push(`/ujian/${sessionId}/hasil`);
    } catch {
      router.push(`/ujian/${sessionId}/hasil`);
    }
  }

  // Filtered Questions for Grid
  const filteredGridQuestions = useMemo(() => {
    return questions.filter((q, idx) => {
      if (filterSubtest === "ALL") return true;
      if (filterSubtest === "TWK") return q.subtest === "TWK";
      if (filterSubtest === "TIU") return q.subtest === "TIU";
      if (filterSubtest === "TKP") return q.subtest === "TKP";
      if (filterSubtest === "DOUBT") return answers[q.id]?.isDoubtful;
      if (filterSubtest === "EMPTY") return !answers[q.id]?.selectedOptionId;
      return true;
    });
  }, [questions, filterSubtest, answers]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-canvas p-6">
        <div className="w-12 h-12 rounded-full border-4 border-una-orange border-t-transparent animate-spin mb-4" />
        <h2 className="text-lg font-bold text-ink">Menyiapkan Ruang Ujian CAT...</h2>
        <p className="text-sm text-muted">Mengambil lembar soal terenkripsi</p>
      </div>
    );
  }

  if (!currentQ) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-canvas p-6 text-center">
        <AlertTriangle className="w-12 h-12 text-una-orange mb-3" />
        <h2 className="text-lg font-bold text-ink">Soal Tidak Ditemukan</h2>
        <button
          onClick={() => router.push("/dashboard")}
          className="mt-4 px-6 py-2 rounded-full bg-una-orange text-white font-bold text-sm"
        >
          Kembali ke Dashboard
        </button>
      </div>
    );
  }

  const isTimeCritical = secondsRemaining <= 5 * 60;
  const isTimeWarning = secondsRemaining <= 15 * 60;

  return (
    <div className="min-h-screen bg-canvas flex flex-col justify-between select-none">
      {/* 1. HEADER RUANG UJIAN (Fokus Tinggi, Tanpa Maskot) */}
      <header className="sticky top-0 z-30 flex items-center justify-between px-4 sm:px-6 py-3 bg-surface border-b border-subtle shadow-soft">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-zinc-900 text-white font-extrabold flex items-center justify-center text-sm">
            CAT
          </div>
          <div>
            <h1 className="text-xs sm:text-sm font-bold text-ink leading-tight line-clamp-1">
              Simulasi CAT SKD CPNS 2026
            </h1>
            <div className="flex items-center gap-2 text-[11px] text-muted">
              <span>Terjawab {stats.answered}/{stats.total}</span>
              <span>·</span>
              {syncStatus === "saved" ? (
                <span className="flex items-center text-emerald-600 gap-1 font-medium">
                  <Wifi className="w-3 h-3" /> Tersimpan
                </span>
              ) : syncStatus === "saving" ? (
                <span className="flex items-center text-amber-600 gap-1 font-medium">
                  <CloudUpload className="w-3 h-3 animate-pulse" /> Menyimpan...
                </span>
              ) : (
                <span className="flex items-center text-rose-500 gap-1 font-medium">
                  <WifiOff className="w-3 h-3" /> Offline (Aman di HP)
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Font Size & Mobile Grid Trigger & Timer */}
        <div className="flex items-center gap-3">
          {/* Font Controls */}
          <div className="hidden sm:flex items-center gap-1 p-1 bg-subtle rounded-lg text-xs font-bold text-ink">
            <button
              onClick={() => setFontSize("sm")}
              className={`px-2 py-1 rounded ${fontSize === "sm" ? "bg-surface shadow-sm" : ""}`}
            >
              A-
            </button>
            <button
              onClick={() => setFontSize("base")}
              className={`px-2 py-1 rounded ${fontSize === "base" ? "bg-surface shadow-sm" : ""}`}
            >
              A
            </button>
            <button
              onClick={() => setFontSize("lg")}
              className={`px-2 py-1 rounded ${fontSize === "lg" ? "bg-surface shadow-sm" : ""}`}
            >
              A+
            </button>
          </div>

          {/* Mobile Grid Button */}
          <button
            onClick={() => setShowMobileGrid(true)}
            className="flex lg:hidden items-center gap-1.5 px-3 py-1.5 rounded-full bg-subtle text-ink font-semibold text-xs border border-subtle"
          >
            <Grid className="w-4 h-4" />
            <span>Nomor ({currentIndex + 1}/{questions.length})</span>
          </button>

          {/* Timer Display */}
          <div
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full font-mono font-bold text-sm tracking-wide ${
              isTimeCritical
                ? "bg-rose-500 text-white"
                : isTimeWarning
                ? "bg-amber-500 text-white"
                : "bg-surface text-ink border border-subtle shadow-soft"
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>{formatSecondsToMMSS(secondsRemaining)}</span>
          </div>
        </div>
      </header>

      {/* 2. MAIN EXAM AREA (Split Screen Desktop: 72% Soal, 28% Grid Sticky) */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:flex lg:gap-6">
        {/* Kolom Kiri: Area Soal */}
        <section className="flex-1 lg:max-w-[72%] flex flex-col justify-between">
          <div className="bg-surface rounded-card p-5 sm:p-7 border border-subtle shadow-soft">
            {/* Top Subtest Chip */}
            <div className="flex items-center justify-between pb-4 border-b border-subtle mb-5">
              <div className="flex items-center gap-2">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase ${
                    currentQ.subtest === "TWK"
                      ? "bg-twk text-[#1B5E20] border border-[#C8E6C9]"
                      : currentQ.subtest === "TIU"
                      ? "bg-tiu text-[#0D47A1] border border-[#BBDEFB]"
                      : "bg-tkp text-[#4A148C] border border-[#E1BEE7]"
                  }`}
                >
                  {currentQ.subtest} · {currentQ.topic_name}
                </span>
                <span className="text-xs text-muted font-medium">
                  Soal No. <strong className="text-ink">{currentQ.number}</strong> dari {questions.length}
                </span>
              </div>

              {currentAnswer?.isDoubtful && (
                <span className="flex items-center gap-1 text-xs font-bold text-amber-700 bg-amber-100 px-3 py-1 rounded-full border border-amber-300">
                  <HelpCircle className="w-3.5 h-3.5" /> Ragu-ragu
                </span>
              )}
            </div>

            {/* Soal Markdown & SVG Body */}
            <div className="mb-6">
              <QuestionContentRenderer
                content={currentQ.body_md}
                fontSize={fontSize}
              />
            </div>

            {/* Opsi Jawaban A - E (Besar & Penuh Klik) */}
            <div className="space-y-3">
              {currentQ.options.map((opt) => {
                const isSelected = currentAnswer?.selectedOptionId === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => selectOption(currentQ.id, opt.id)}
                    className={`w-full flex items-start gap-3.5 p-4 rounded-2xl text-left border transition-all ${
                      isSelected
                        ? "bg-una-orange-soft border-una-orange shadow-glow ring-2 ring-una-orange"
                        : "bg-canvas/50 border-subtle hover:bg-subtle/80 hover:border-zinc-300"
                    }`}
                  >
                    <span
                      className={`flex items-center justify-center w-7 h-7 rounded-full font-bold text-xs shrink-0 transition-colors ${
                        isSelected
                          ? "bg-una-orange text-white"
                          : "bg-surface border border-zinc-300 text-ink"
                      }`}
                    >
                      {opt.label}
                    </span>
                    <div
                      className={`pt-0.5 leading-relaxed w-full ${isSelected ? "text-ink font-semibold" : "text-ink/85"}`}
                    >
                      <QuestionContentRenderer
                        content={opt.body_md}
                        fontSize={fontSize === "sm" ? "sm" : fontSize === "lg" ? "base" : "sm"}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Kolom Kanan: Panel Grid Desktop (28% Sticky) */}
        <aside className="hidden lg:flex flex-col w-[28%] bg-surface rounded-card p-5 border border-subtle shadow-soft sticky top-20 h-[calc(100vh-6.5rem)] overflow-y-auto">
          <div className="flex items-center justify-between pb-3 border-b border-subtle mb-4">
            <h3 className="font-extrabold text-sm text-ink">Lembar Nomor Soal</h3>
            <span className="text-xs text-muted font-mono">{questions.length} Soal</span>
          </div>

          {/* Filter Subtest Pill */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {["ALL", "TWK", "TIU", "TKP", "DOUBT"].map((filter) => (
              <button
                key={filter}
                onClick={() => setFilterSubtest(filter)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-colors ${
                  filterSubtest === filter
                    ? "bg-una-orange text-white"
                    : "bg-subtle text-muted hover:text-ink"
                }`}
              >
                {filter === "ALL" ? "Semua" : filter === "DOUBT" ? "Ragu" : filter}
              </button>
            ))}
          </div>

          {/* Grid 5 Kolom Desktop */}
          <div className="grid grid-cols-5 gap-2 mb-6">
            {questions.map((q, idx) => {
              const ans = answers[q.id];
              const isCurrent = idx === currentIndex;
              const isAnswered = Boolean(ans?.selectedOptionId);
              const isDoubt = Boolean(ans?.isDoubtful);

              return (
                <button
                  key={q.id}
                  onClick={() => goToQuestion(idx)}
                  className={`h-10 rounded-xl font-mono text-xs font-bold transition-all relative ${
                    isCurrent
                      ? "ring-2 ring-una-orange ring-offset-2 scale-105 z-10"
                      : ""
                  } ${
                    isDoubt
                      ? "bg-amber-400 text-zinc-950 font-extrabold"
                      : isAnswered
                      ? "bg-emerald-500 text-white font-extrabold"
                      : "bg-subtle text-muted hover:bg-zinc-200"
                  }`}
                >
                  {q.number}
                </button>
              );
            })}
          </div>

          {/* Tombol Selesai Ujian Desktop */}
          <div className="mt-auto pt-4 border-t border-subtle">
            <button
              onClick={() => setShowSubmitModal(true)}
              className="w-full py-3 rounded-full bg-zinc-900 text-white font-bold text-sm hover:bg-zinc-800 transition-all shadow-soft"
            >
              Selesaikan Ujian
            </button>
          </div>
        </aside>
      </main>

      {/* 3. FOOTER STICKY (Sebelumnya, Ragu-ragu, Simpan & Lanjut) */}
      <footer className="sticky bottom-0 z-30 flex items-center justify-between px-4 sm:px-8 py-3.5 bg-surface border-t border-subtle shadow-dock">
        <button
          onClick={prevQuestion}
          disabled={currentIndex === 0}
          className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-subtle text-ink font-semibold text-xs sm:text-sm hover:bg-subtle disabled:opacity-40 disabled:pointer-events-none transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Sebelumnya</span>
        </button>

        <button
          onClick={() => toggleDoubtful(currentQ.id)}
          className={`flex items-center gap-2 px-4 py-2 rounded-full font-bold text-xs sm:text-sm transition-all ${
            currentAnswer?.isDoubtful
              ? "bg-amber-500 text-white shadow-sm"
              : "bg-amber-100 text-amber-800 hover:bg-amber-200"
          }`}
        >
          <HelpCircle className="w-4 h-4" />
          <span>{currentAnswer?.isDoubtful ? "Batal Ragu" : "Ragu-ragu (R)"}</span>
        </button>

        {currentIndex === questions.length - 1 ? (
          <button
            onClick={() => setShowSubmitModal(true)}
            className="flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-zinc-900 text-white font-bold text-xs sm:text-sm hover:bg-zinc-800 shadow-glow transition-all"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Selesai</span>
          </button>
        ) : (
          <button
            onClick={nextQuestion}
            className="flex items-center gap-1.5 px-5 py-2 rounded-full bg-una-orange text-white font-bold text-xs sm:text-sm shadow-glow hover:bg-una-orange-hover active:scale-95 transition-all"
          >
            <span>Simpan & Lanjut</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </footer>

      {/* 4. BOTTOM SHEET MOBILE GRID */}
      {showMobileGrid && (
        <div className="fixed inset-0 z-50 flex flex-col justify-end bg-black/50 backdrop-blur-sm lg:hidden">
          <div className="bg-surface rounded-t-3xl p-5 max-h-[80vh] flex flex-col shadow-dock animate-in slide-in-from-bottom duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-subtle mb-3">
              <h3 className="font-extrabold text-base text-ink">Daftar Nomor Soal</h3>
              <button
                onClick={() => setShowMobileGrid(false)}
                className="w-8 h-8 rounded-full bg-subtle flex items-center justify-center text-ink"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Subtest filter */}
            <div className="flex flex-wrap gap-2 mb-4">
              {["ALL", "TWK", "TIU", "TKP", "DOUBT"].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setFilterSubtest(filter)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold ${
                    filterSubtest === filter
                      ? "bg-una-orange text-white"
                      : "bg-subtle text-muted"
                  }`}
                >
                  {filter === "ALL" ? "Semua" : filter === "DOUBT" ? "Ragu" : filter}
                </button>
              ))}
            </div>

            {/* Grid 6 Kolom Mobile */}
            <div className="grid grid-cols-6 gap-2.5 overflow-y-auto p-1 flex-1 mb-4">
              {questions.map((q, idx) => {
                const ans = answers[q.id];
                const isCurrent = idx === currentIndex;
                const isAnswered = Boolean(ans?.selectedOptionId);
                const isDoubt = Boolean(ans?.isDoubtful);

                return (
                  <button
                    key={q.id}
                    onClick={() => {
                      goToQuestion(idx);
                      setShowMobileGrid(false);
                    }}
                    className={`h-11 rounded-xl font-mono text-xs font-bold transition-all relative ${
                      isCurrent ? "ring-2 ring-una-orange scale-105 z-10" : ""
                    } ${
                      isDoubt
                        ? "bg-amber-400 text-zinc-950 font-extrabold"
                        : isAnswered
                        ? "bg-emerald-500 text-white font-extrabold"
                        : "bg-subtle text-muted"
                    }`}
                  >
                    {q.number}
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => {
                setShowMobileGrid(false);
                setShowSubmitModal(true);
              }}
              className="w-full py-3 rounded-full bg-zinc-900 text-white font-bold text-sm"
            >
              Selesaikan Ujian
            </button>
          </div>
        </div>
      )}

      {/* 5. MODAL KONFIRMASI SELESAI UJIAN (Dengan Maskot UnaBot) */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-surface rounded-hero p-6 sm:p-8 max-w-md w-full shadow-dock border border-subtle text-center animate-in zoom-in-95 duration-200">
            {/* Mascot UnaBot Muncul Kembali di Modal Selesai */}
            <div className="relative w-24 h-24 mx-auto mb-3">
              <Image
                src="/assets/3d/unabot-mascot.webp"
                alt="UnaBot Mascot"
                fill
                className="object-contain drop-shadow-md"
              />
            </div>

            <h3 className="text-xl font-extrabold text-ink tracking-tight mb-2">
              Selesaikan Ujian Sekarang?
            </h3>
            <p className="text-xs sm:text-sm text-muted mb-5 leading-relaxed">
              Pastikan Anda telah memeriksa semua nomor. Skor resmi akan langsung dievaluasi server berdasarkan passing grade formasi Anda.
            </p>

            {/* Ringkasan Status Jawaban */}
            <div className="grid grid-cols-3 gap-2 p-3 bg-canvas rounded-2xl border border-subtle mb-6">
              <div className="text-center">
                <span className="block text-xl font-mono font-extrabold text-emerald-600">
                  {stats.answered}
                </span>
                <span className="text-[11px] text-muted font-medium">Terjawab</span>
              </div>
              <div className="text-center border-x border-subtle">
                <span className="block text-xl font-mono font-extrabold text-amber-500">
                  {stats.doubtful}
                </span>
                <span className="text-[11px] text-muted font-medium">Ragu-ragu</span>
              </div>
              <div className="text-center">
                <span className="block text-xl font-mono font-extrabold text-rose-500">
                  {stats.empty}
                </span>
                <span className="text-[11px] text-muted font-medium">Kosong</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setShowSubmitModal(false)}
                disabled={submitting}
                className="flex-1 py-3 rounded-full bg-subtle text-ink font-bold text-sm hover:bg-zinc-200 transition-colors"
              >
                Cek Ulang
              </button>
              <button
                type="button"
                onClick={handleSubmitFinal}
                disabled={submitting}
                className="flex-1 py-3 rounded-full bg-una-orange text-white font-bold text-sm shadow-glow hover:bg-una-orange-hover transition-all"
              >
                {submitting ? "Menilai..." : "Ya, Kumpulkan"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

