"use client";

import { useEffect, useState, useMemo, useRef, use, memo, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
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
  ZoomIn,
  Keyboard,
  ShieldAlert,
} from "lucide-react";
import { useExamStore } from "@/store/useExamStore";
import { formatSecondsToMMSS } from "@/lib/utils";
import { QuestionContentRenderer } from "@/components/ui/QuestionContentRenderer";

const CatGridButton = memo(function CatGridButton({
  number,
  originalIdx,
  isCurrent,
  isAnswered,
  isDoubt,
  compact,
  onSelect,
}: {
  number: number;
  originalIdx: number;
  isCurrent: boolean;
  isAnswered: boolean;
  isDoubt: boolean;
  compact?: boolean;
  onSelect: (idx: number) => void;
}) {
  return (
    <button
      onClick={() => onSelect(originalIdx)}
      aria-label={`Soal nomor ${number}, ${isDoubt ? "ragu-ragu" : isAnswered ? "sudah dijawab" : "belum dijawab"}`}
      className={`${compact ? "h-11" : "h-10"} rounded-xl font-mono text-xs font-bold transition-all relative flex items-center justify-center ${
        isCurrent ? "ring-2 ring-una-orange ring-offset-2 z-10" : ""
      } ${
        isDoubt
          ? "bg-amber-400 text-zinc-950 font-extrabold"
          : isAnswered
          ? "bg-emerald-500 text-white font-extrabold"
          : "bg-subtle text-muted hover:bg-zinc-200"
      }`}
    >
      <span>{number}</span>
      {/* Penanda non-warna untuk aksesibilitas (UNACPNS_SPEC §4) */}
      <span className="absolute top-0.5 right-1 text-[8px] leading-none opacity-90" aria-hidden="true">
        {isDoubt ? "?" : isAnswered ? "✓" : "○"}
      </span>
    </button>
  );
});

export default function ExamPage({
  params,
}: {
  params: Promise<{ sessionId: string }>;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { sessionId } = use(params);

  const {
    questions,
    currentIndex,
    answers,
    formation,
    syncStatus,
    fontSize,
    subtestTimes,
    initExam,
    selectOption,
    toggleDoubtful,
    goToQuestion,
    nextQuestion,
    prevQuestion,
    setFontSize,
    tickSubtestTime,
    tickQuestionTime,
    syncAnswersToServer,
  } = useExamStore();

  const isUntimed = searchParams.get("untimed") === "true";

  const [loading, setLoading] = useState(true);
  const [secondsRemaining, setSecondsRemaining] = useState<number>(100 * 60);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [showTimeoutModal, setShowTimeoutModal] = useState(false);
  const [showMobileGrid, setShowMobileGrid] = useState(false);
  const [showShortcutHint, setShowShortcutHint] = useState(false);
  const [zoomedContent, setZoomedContent] = useState<string | null>(null);
  const [filterSubtest, setFilterSubtest] = useState<string>("ALL");
  const [submitting, setSubmitting] = useState(false);
  const [liveAnnouncement, setLiveAnnouncement] = useState("");
  const [tabSwitchCount, setTabSwitchCount] = useState(0);
  const [showTabWarning, setShowTabWarning] = useState(false);

  const serverOffsetMsRef = useRef<number>(0);
  const expiresAtMsRef = useRef<number>(Date.now() + 100 * 60 * 1000);
  const announcedRef = useRef<Set<number>>(new Set());
  const submittedRef = useRef<boolean>(false);

  // Inisialisasi Ujian + sinkronisasi offset jam server (FR-T2)
  useEffect(() => {
    async function fetchPayload() {
      try {
        setLoading(true);
        const subtestQuery = searchParams.get("subtest");
        const modeQuery = searchParams.get("mode");
        const query = new URLSearchParams({ sessionId });
        if (subtestQuery) query.set("subtest", subtestQuery);
        if (modeQuery) query.set("mode", modeQuery);

        let data: any = {};
        let questionsToUse: any[] = [];

        // Mode Ulang Soal yang Salah (P1)
        if (sessionId.startsWith("retry-wrong-") && typeof window !== "undefined") {
          try {
            const wrongRaw = JSON.parse(localStorage.getItem("unacpns_wrong_questions") || "[]");
            if (Array.isArray(wrongRaw) && wrongRaw.length > 0) {
              questionsToUse = wrongRaw.map((w: any, idx: number) => ({
                id: w.id || `wrong-${idx + 1}`,
                number: idx + 1,
                subtest: w.subtest || "TIU",
                topic_name: w.topic_name || w.subtest || "Ulang Salah",
                body_md: w.body_md,
                options: (w.options || []).map((o: any) => ({
                  id: `o-${idx + 1}-${o.label.toLowerCase()}`,
                  label: o.label,
                  body_md: o.body_md,
                })),
              }));
              data = {
                session_id: sessionId,
                formation: "UMUM",
                expires_at: new Date(Date.now() + Math.max(10, questionsToUse.length) * 60 * 1000).toISOString(),
                server_now: new Date().toISOString(),
              };
            }
          } catch {
            // fallback to normal payload
          }
        }

        if (questionsToUse.length === 0) {
          const res = await fetch(`/api/exam/payload?${query.toString()}`);
          data = await res.json().catch(() => ({}));
          questionsToUse = data.questions || [];
        }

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
                const opts = Array.isArray(q.options)
                  ? q.options.map((opt: any, oIdx: number) => ({
                      id: `o-${qNum}-${opt.label || oIdx}`,
                      label: opt.label || String.fromCharCode(65 + oIdx),
                      body_md: opt.text || opt.body_md || "",
                    }))
                  : [
                      { id: `o-${qNum}-A`, label: "A", body_md: q.opsi_a || "Pilihan A" },
                      { id: `o-${qNum}-B`, label: "B", body_md: q.opsi_b || "Pilihan B" },
                      { id: `o-${qNum}-C`, label: "C", body_md: q.opsi_c || "Pilihan C" },
                      { id: `o-${qNum}-D`, label: "D", body_md: q.opsi_d || "Pilihan D" },
                      { id: `o-${qNum}-E`, label: "E", body_md: q.opsi_e || "Pilihan E" },
                    ];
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
          const expiresAtIso =
            data.expires_at || new Date(Date.now() + 100 * 60 * 1000).toISOString();
          await initExam({
            sessionId: data.session_id || sessionId,
            formation: data.formation || "UMUM",
            expiresAt: expiresAtIso,
            questions: questionsToUse,
          });

          // Hitung offset jam server agar timer akurat terhadap waktu server
          const serverNowMs = data.server_now
            ? new Date(data.server_now).getTime()
            : Date.now();
          serverOffsetMsRef.current = serverNowMs - Date.now();
          expiresAtMsRef.current = new Date(expiresAtIso).getTime();

          const diff = Math.max(
            0,
            Math.floor((expiresAtMsRef.current - (Date.now() + serverOffsetMsRef.current)) / 1000)
          );
          setSecondsRemaining(diff > 0 ? diff : 100 * 60);
        }
      } catch (err) {
        console.error("Gagal memuat ujian:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchPayload();
  }, [sessionId, searchParams, initExam]);

  // Auto-sync ketika koneksi kembali online
  useEffect(() => {
    const onOnline = () => {
      syncAnswersToServer();
    };
    window.addEventListener("online", onOnline);
    return () => window.removeEventListener("online", onOnline);
  }, [syncAnswersToServer]);

  // Deteksi pindah tab / keluar fullscreen (FR-T8: peringatan lunak)
  useEffect(() => {
    const handleVisibility = () => {
      if (document.hidden && !submittedRef.current) {
        setTabSwitchCount((c) => c + 1);
        setShowTabWarning(true);
      }
    };
    const handleFullscreenChange = () => {
      if (!document.fullscreenElement && !submittedRef.current) {
        setShowTabWarning(true);
      }
    };
    document.addEventListener("visibilitychange", handleVisibility);
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  // Timer Countdown berbasis expires_at + server_now offset + aria-live + track waktu per subtes
  useEffect(() => {
    if (loading || submittedRef.current) return;

    const timer = setInterval(() => {
      // Track waktu per subtes & per soal (detik_dipakai)
      const st = useExamStore.getState();
      const activeQ = st.questions[st.currentIndex];
      if (activeQ) {
        tickQuestionTime(activeQ.id);
        if (activeQ.subtest === "TWK" || activeQ.subtest === "TIU" || activeQ.subtest === "TKP") {
          tickSubtestTime(activeQ.subtest);
        }
      }

      if (isUntimed) return;

      const syncedNow = Date.now() + serverOffsetMsRef.current;
      const diff = Math.max(0, Math.floor((expiresAtMsRef.current - syncedNow) / 1000));
      setSecondsRemaining(diff);

      // Pengumuman screen reader pada 15, 5, dan 1 menit tersisa (DESIGN §8.3)
      for (const mark of [15 * 60, 5 * 60, 60]) {
        if (diff <= mark && diff > mark - 2 && !announcedRef.current.has(mark)) {
          announcedRef.current.add(mark);
          const mins = Math.round(mark / 60);
          setLiveAnnouncement(`Perhatian, sisa waktu ujian ${mins} menit lagi.`);
        }
      }

      if (diff <= 0 && !submittedRef.current) {
        clearInterval(timer);
        setShowTimeoutModal(true);
        handleSubmitFinal();
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [loading, isUntimed, tickSubtestTime, tickQuestionTime]);

  // Keyboard Shortcuts (A-E, N/ArrowRight, P/ArrowLeft, R) — FR-T5
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (showSubmitModal || showMobileGrid || showTimeoutModal || zoomedContent) {
        if (e.key === "Escape" && zoomedContent) setZoomedContent(null);
        return;
      }
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const key = e.key.toUpperCase();

      const currentQ = questions[currentIndex];
      if (!currentQ) return;

      if (["A", "B", "C", "D", "E"].includes(key)) {
        const opt = currentQ.options.find((o) => o.label === key);
        if (opt) selectOption(currentQ.id, opt.id);
      } else if (key === "R") {
        toggleDoubtful(currentQ.id);
      } else if (key === "N" || key === "ARROWRIGHT") {
        nextQuestion();
      } else if (key === "P" || key === "ARROWLEFT") {
        prevQuestion();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    currentIndex,
    questions,
    selectOption,
    toggleDoubtful,
    nextQuestion,
    prevQuestion,
    showSubmitModal,
    showMobileGrid,
    showTimeoutModal,
    zoomedContent,
  ]);

  const currentQ = questions[currentIndex];
  const currentAnswer = currentQ ? answers[currentQ.id] : null;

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
    if (submittedRef.current) return;
    submittedRef.current = true;
    setSubmitting(true);
    try {
      await syncAnswersToServer();
      const latestState = useExamStore.getState();
      const res = await fetch("/api/exam/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId,
          answers: latestState.answers,
          formation: latestState.formation,
          subtestTimes: latestState.subtestTimes,
        }),
      });
      const data = await res.json();
      const enriched = {
        ...data,
        question_times: latestState.questionTimes,
      };
      if (typeof window !== "undefined" && enriched?.total_score !== undefined) {
        try {
          localStorage.setItem(`unacpns_result_${sessionId}`, JSON.stringify(enriched));
          // Catat streak harian saat menyelesaikan latihan/ujian
          const todayKey = new Date().toISOString().slice(0, 10);
          const streakRaw = JSON.parse(localStorage.getItem("unacpns_streak") || '{"count":0,"lastDate":""}');
          if (streakRaw.lastDate !== todayKey) {
            const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
            const nextCount = streakRaw.lastDate === yesterday ? (streakRaw.count || 0) + 1 : 1;
            localStorage.setItem("unacpns_streak", JSON.stringify({ count: nextCount, lastDate: todayKey }));
          }
        } catch {
          // ignore storage quota error
        }
      }
      router.push(`/ujian/${sessionId}/hasil`);
    } catch {
      router.push(`/ujian/${sessionId}/hasil`);
    }
  }

  // Filtered Questions for Grid — menyimpan originalIndex agar klik nomor tetap akurat!
  const filteredGridItems = useMemo(() => {
    return questions
      .map((q, originalIdx) => ({ q, originalIdx }))
      .filter(({ q }) => {
        if (filterSubtest === "ALL") return true;
        if (filterSubtest === "TWK") return q.subtest === "TWK";
        if (filterSubtest === "TIU") return q.subtest === "TIU";
        if (filterSubtest === "TKP") return q.subtest === "TKP";
        if (filterSubtest === "DOUBT") return Boolean(answers[q.id]?.isDoubtful);
        if (filterSubtest === "EMPTY") return !answers[q.id]?.selectedOptionId;
        return true;
      });
  }, [questions, filterSubtest, answers]);

  const hasVisualInQuestion = Boolean(
    currentQ?.body_md &&
      (currentQ.body_md.includes("<svg") ||
        currentQ.body_md.includes("![") ||
        currentQ.body_md.includes("<img"))
  );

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
      {/* Screen reader live region untuk pengumuman sisa waktu */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {liveAnnouncement}
      </div>

      {/* Peringatan lunak pindah tab (FR-T8) */}
      {showTabWarning && (
        <div className="bg-amber-50 border-b border-amber-300 px-4 py-2 flex items-center justify-between text-xs text-amber-900">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0" />
            <span>
              <strong>Peringatan Fokus:</strong> Perpindahan tab terdeteksi ({tabSwitchCount}×). Tetap berada di layar ujian agar simulasi CAT akurat.
            </span>
          </div>
          <button
            onClick={() => setShowTabWarning(false)}
            className="text-amber-800 font-bold hover:underline ml-3 shrink-0"
          >
            Tutup
          </button>
        </div>
      )}

      {/* 1. HEADER RUANG UJIAN (Fokus Tinggi, Tanpa Maskot) */}
      <header className="sticky top-0 z-30 flex items-center justify-between px-4 sm:px-6 py-3 bg-surface border-b border-subtle shadow-soft">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-zinc-900 text-white font-extrabold flex items-center justify-center text-sm">
            CAT
          </div>
          <div>
            <h1 className="text-xs sm:text-sm font-bold text-ink leading-tight line-clamp-1">
              Simulasi CAT SKD · {formation}{" "}
              <span className="text-[10px] font-normal text-muted hidden md:inline">
                (Latihan Tidak Resmi · KepmenPAN-RB 674/2026)
              </span>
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
                  <CloudUpload className="w-3 h-3" /> Menyimpan...
                </span>
              ) : (
                <span className="flex items-center text-rose-500 gap-1 font-medium">
                  <WifiOff className="w-3 h-3" /> Offline — jawaban aman di perangkat
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Font Size, Shortcut Hint, Mobile Grid Trigger & Timer */}
        <div className="flex items-center gap-2.5">
          {/* Font Controls */}
          <div className="hidden sm:flex items-center gap-1 p-1 bg-subtle rounded-lg text-xs font-bold text-ink">
            <button
              onClick={() => setFontSize("sm")}
              className={`px-2 py-1 rounded ${fontSize === "sm" ? "bg-surface shadow-sm" : ""}`}
              aria-label="Perkecil huruf"
            >
              A-
            </button>
            <button
              onClick={() => setFontSize("base")}
              className={`px-2 py-1 rounded ${fontSize === "base" ? "bg-surface shadow-sm" : ""}`}
              aria-label="Ukuran huruf normal"
            >
              A
            </button>
            <button
              onClick={() => setFontSize("lg")}
              className={`px-2 py-1 rounded ${fontSize === "lg" ? "bg-surface shadow-sm" : ""}`}
              aria-label="Perbesar huruf"
            >
              A+
            </button>
          </div>

          {/* Shortcut Tooltip Trigger */}
          <div className="relative hidden md:block">
            <button
              type="button"
              onClick={() => setShowShortcutHint((v) => !v)}
              className="p-2 rounded-lg bg-subtle text-muted hover:text-ink transition-colors"
              title="Pintasan Keyboard: A-E pilih opsi, N/→ lanjut, P/← kembali, R ragu"
              aria-label="Pintasan keyboard"
            >
              <Keyboard className="w-4 h-4" />
            </button>
            {showShortcutHint && (
              <div className="absolute right-0 mt-2 w-60 p-3 rounded-xl bg-zinc-900 text-white text-[11px] shadow-dock z-40 space-y-1">
                <p className="font-bold text-una-gold mb-1">Pintasan Keyboard CAT</p>
                <p><kbd className="px-1.5 py-0.5 bg-zinc-700 rounded">A</kbd>–<kbd className="px-1.5 py-0.5 bg-zinc-700 rounded">E</kbd> Pilih jawaban</p>
                <p><kbd className="px-1.5 py-0.5 bg-zinc-700 rounded">N</kbd> / <kbd className="px-1.5 py-0.5 bg-zinc-700 rounded">→</kbd> Soal berikutnya</p>
                <p><kbd className="px-1.5 py-0.5 bg-zinc-700 rounded">P</kbd> / <kbd className="px-1.5 py-0.5 bg-zinc-700 rounded">←</kbd> Soal sebelumnya</p>
                <p><kbd className="px-1.5 py-0.5 bg-zinc-700 rounded">R</kbd> Tandai ragu-ragu</p>
              </div>
            )}
          </div>

          {/* Mobile Grid Button */}
          <button
            onClick={() => setShowMobileGrid(true)}
            className="flex lg:hidden items-center gap-1.5 px-3 py-1.5 rounded-full bg-subtle text-ink font-semibold text-xs border border-subtle"
          >
            <Grid className="w-4 h-4" />
            <span>Daftar ({stats.answered}/{questions.length})</span>
          </button>

          {/* Timer Display (tanpa berkedip per DESIGN §8.3) */}
          <div
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full font-mono tabular-nums font-bold text-sm tracking-wide ${
              isUntimed
                ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                : isTimeCritical
                ? "bg-rose-600 text-white"
                : isTimeWarning
                ? "bg-una-orange text-white"
                : "bg-surface text-ink border border-subtle shadow-soft"
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>{isUntimed ? "Tanpa Timer" : formatSecondsToMMSS(secondsRemaining)}</span>
          </div>
        </div>
      </header>

      {/* 2. MAIN EXAM AREA (Split Screen Desktop: 72% Soal, 28% Grid Sticky) */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:flex lg:gap-6">
        {/* Kolom Kiri: Area Soal */}
        <section className="flex-1 lg:max-w-[72%] flex flex-col justify-between">
          <div className="bg-surface rounded-card p-5 sm:p-7 border border-subtle shadow-soft">
            <div className="flex items-center justify-between pb-4 border-b border-subtle mb-5">
              <div className="flex items-center gap-2 flex-wrap">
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

              <div className="flex items-center gap-2">
                {hasVisualInQuestion && (
                  <button
                    type="button"
                    onClick={() => setZoomedContent(currentQ.body_md)}
                    className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-subtle text-ink text-xs font-semibold hover:bg-zinc-200 transition-colors"
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                    <span>Perbesar Gambar</span>
                  </button>
                )}
                {currentAnswer?.isDoubtful && (
                  <span className="flex items-center gap-1 text-xs font-bold text-amber-700 bg-amber-100 px-3 py-1 rounded-full border border-amber-300">
                    <HelpCircle className="w-3.5 h-3.5" /> Ragu-ragu
                  </span>
                )}
              </div>
            </div>

            {/* Soal Markdown & SVG Body */}
            <div
              className={`mb-6 max-w-[75ch] ${hasVisualInQuestion ? "cursor-zoom-in" : ""}`}
              onClick={() => {
                if (hasVisualInQuestion) setZoomedContent(currentQ.body_md);
              }}
            >
              <QuestionContentRenderer
                content={currentQ.body_md}
                fontSize={fontSize}
              />
            </div>

            {/* Opsi Jawaban A - E */}
            <div className="space-y-3">
              {currentQ.options.map((opt) => {
                const isSelected = currentAnswer?.selectedOptionId === opt.id;
                return (
                  <button
                    key={opt.id}
                    onClick={() => selectOption(currentQ.id, opt.id)}
                    className={`w-full min-h-[56px] flex items-start gap-3.5 p-4 rounded-2xl text-left border transition-all ${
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
                      className={`pt-0.5 leading-relaxed w-full ${
                        isSelected ? "text-ink font-semibold" : "text-ink/85"
                      }`}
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
            <span className="text-xs text-muted font-mono">
              {filteredGridItems.length}/{questions.length}
            </span>
          </div>

          {/* Filter Subtest & Status Pills */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {[
              { key: "ALL", label: "Semua" },
              { key: "TWK", label: "TWK" },
              { key: "TIU", label: "TIU" },
              { key: "TKP", label: "TKP" },
              { key: "DOUBT", label: "Ragu" },
              { key: "EMPTY", label: "Kosong" },
            ].map((filter) => (
              <button
                key={filter.key}
                onClick={() => setFilterSubtest(filter.key)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-colors ${
                  filterSubtest === filter.key
                    ? "bg-una-orange text-white"
                    : "bg-subtle text-muted hover:text-ink"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {/* Grid 5 Kolom Desktop — merender filteredGridItems */}
          {filteredGridItems.length === 0 ? (
            <p className="text-xs text-muted text-center py-6">
              Tidak ada soal pada filter ini.
            </p>
          ) : (
            <div className="grid grid-cols-5 gap-2 mb-6">
              {filteredGridItems.map(({ q, originalIdx }) => {
                const ans = answers[q.id];
                return (
                  <CatGridButton
                    key={q.id}
                    number={q.number}
                    originalIdx={originalIdx}
                    isCurrent={originalIdx === currentIndex}
                    isAnswered={Boolean(ans?.selectedOptionId)}
                    isDoubt={Boolean(ans?.isDoubtful)}
                    onSelect={goToQuestion}
                  />
                );
              })}
            </div>
          )}

          {/* Tombol Selesai Ujian Desktop */}
          <div className="mt-auto pt-4 border-t border-subtle space-y-2">
            <div className="flex justify-between text-[10px] text-muted font-mono">
              <span>TWK {Math.floor(subtestTimes.TWK / 60)}m</span>
              <span>TIU {Math.floor(subtestTimes.TIU / 60)}m</span>
              <span>TKP {Math.floor(subtestTimes.TKP / 60)}m</span>
            </div>
            <button
              onClick={() => setShowSubmitModal(true)}
              className="w-full py-3 rounded-full bg-zinc-900 text-white font-bold text-sm hover:bg-zinc-800 transition-all shadow-soft"
            >
              Selesaikan Ujian
            </button>
          </div>
        </aside>
      </main>

      {/* 3. FOOTER STICKY */}
      <footer className="sticky bottom-0 z-30 flex items-center justify-between px-4 sm:px-8 py-3.5 bg-surface border-t border-subtle shadow-dock">
        <button
          onClick={prevQuestion}
          disabled={currentIndex === 0}
          className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-subtle text-ink font-semibold text-xs sm:text-sm hover:bg-subtle disabled:opacity-40 disabled:pointer-events-none transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Sebelumnya</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => toggleDoubtful(currentQ.id)}
            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full font-bold text-xs sm:text-sm transition-all ${
              currentAnswer?.isDoubtful
                ? "bg-amber-500 text-white shadow-sm"
                : "bg-amber-100 text-amber-800 hover:bg-amber-200"
            }`}
          >
            <HelpCircle className="w-4 h-4" />
            <span className="hidden sm:inline">{currentAnswer?.isDoubtful ? "Batal Ragu" : "Ragu-ragu (R)"}</span>
          </button>

          {/* Tombol Lewatkan (UNACPNS_SPEC §4): lompat ke soal berikutnya / soal kosong pertama */}
          <button
            type="button"
            onClick={() => {
              if (currentIndex < questions.length - 1) {
                nextQuestion();
              } else {
                const firstEmpty = questions.findIndex((q) => !answers[q.id]?.selectedOptionId);
                if (firstEmpty !== -1) goToQuestion(firstEmpty);
              }
            }}
            className="px-3.5 py-2 rounded-full bg-subtle hover:bg-zinc-200 text-ink font-semibold text-xs sm:text-sm transition-colors"
          >
            Lewatkan
          </button>
        </div>

        {currentIndex === questions.length - 1 ? (
          <button
            onClick={() => {
              const firstEmpty = questions.findIndex((q) => !answers[q.id]?.selectedOptionId);
              if (firstEmpty !== -1 && !answers[currentQ.id]?.selectedOptionId) {
                goToQuestion(firstEmpty);
              } else {
                setShowSubmitModal(true);
              }
            }}
            className="flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-zinc-900 text-white font-bold text-xs sm:text-sm hover:bg-zinc-800 shadow-glow transition-all"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Selesaikan Ujian</span>
          </button>
        ) : (
          <button
            onClick={nextQuestion}
            className="flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-una-orange text-white font-bold text-xs sm:text-sm shadow-glow hover:bg-una-orange-hover active:scale-95 transition-all"
          >
            <span>Simpan &amp; Lanjut</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </footer>

      {/* 4. BOTTOM SHEET MOBILE GRID */}
      {showMobileGrid && (
        <div className="fixed inset-0 z-50 flex flex-col justify-end bg-black/50 backdrop-blur-sm lg:hidden">
          <div className="bg-surface rounded-t-3xl p-5 max-h-[80vh] flex flex-col shadow-dock">
            <div className="flex items-center justify-between pb-3 border-b border-subtle mb-3">
              <h3 className="font-extrabold text-base text-ink">
                Daftar Nomor Soal ({filteredGridItems.length}/{questions.length})
              </h3>
              <button
                onClick={() => setShowMobileGrid(false)}
                className="w-8 h-8 rounded-full bg-subtle flex items-center justify-center text-ink"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {[
                { key: "ALL", label: "Semua" },
                { key: "TWK", label: "TWK" },
                { key: "TIU", label: "TIU" },
                { key: "TKP", label: "TKP" },
                { key: "DOUBT", label: "Ragu" },
                { key: "EMPTY", label: "Kosong" },
              ].map((filter) => (
                <button
                  key={filter.key}
                  onClick={() => setFilterSubtest(filter.key)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold ${
                    filterSubtest === filter.key
                      ? "bg-una-orange text-white"
                      : "bg-subtle text-muted"
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-6 gap-2.5 overflow-y-auto p-1 flex-1 mb-4">
              {filteredGridItems.map(({ q, originalIdx }) => {
                const ans = answers[q.id];
                const isCurrent = originalIdx === currentIndex;
                const isAnswered = Boolean(ans?.selectedOptionId);
                const isDoubt = Boolean(ans?.isDoubtful);

                return (
                  <button
                    key={q.id}
                    onClick={() => {
                      goToQuestion(originalIdx);
                      setShowMobileGrid(false);
                    }}
                    className={`h-11 rounded-xl font-mono text-xs font-bold transition-all relative ${
                      isCurrent ? "ring-2 ring-una-orange z-10" : ""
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

      {/* 5. MODAL ZOOM GAMBAR FIGURAL (FR-T5) */}
      {zoomedContent && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          onClick={() => setZoomedContent(null)}
        >
          <div
            className="bg-surface rounded-card p-6 max-w-3xl w-full max-h-[85vh] overflow-auto relative shadow-dock"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-subtle">
              <span className="font-bold text-sm text-ink">
                Tampilan Diperbesar · Soal No. {currentQ.number}
              </span>
              <button
                onClick={() => setZoomedContent(null)}
                className="w-8 h-8 rounded-full bg-subtle flex items-center justify-center text-ink"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-subtle">
              <QuestionContentRenderer content={zoomedContent} fontSize="lg" />
            </div>
          </div>
        </div>
      )}

      {/* 6. MODAL NON-DISMISSABLE WAKTU HABIS (DESIGN §8.3) */}
      {showTimeoutModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-surface rounded-hero p-6 sm:p-8 max-w-sm w-full shadow-dock border border-subtle text-center">
            <div className="w-12 h-12 rounded-full border-4 border-una-orange border-t-transparent animate-spin mx-auto mb-4" />
            <h3 className="text-lg font-extrabold text-ink mb-2">
              Waktu habis, jawabanmu sedang dikirim
            </h3>
            <p className="text-xs text-muted">
              Sistem sedang menghitung skor resmi SKD dan menyusun rapor evaluasimu...
            </p>
          </div>
        </div>
      )}

      {/* 7. MODAL KONFIRMASI SELESAI UJIAN (Maskot muncul kembali per DESIGN §8.4) */}
      {showSubmitModal && !showTimeoutModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-surface rounded-hero p-6 sm:p-8 max-w-md w-full shadow-dock border border-subtle text-center">
            <div className="relative w-24 h-24 mx-auto mb-3">
              <Image
                src="/assets/3d/unabot-mascot.webp"
                alt="UnaBot Mascot"
                fill
                className="object-contain drop-shadow-md"
              />
            </div>

            <h3 className="text-xl font-extrabold text-ink tracking-tight mb-2">
              Selesaikan ujian sekarang?
            </h3>
            <p className="text-xs sm:text-sm text-muted mb-5 leading-relaxed">
              {stats.empty > 0 || stats.doubtful > 0
                ? `Masih ada ${stats.empty} soal kosong dan ${stats.doubtful} soal ragu-ragu. Pastikan semua sudah dicek sebelum mengumpulkan.`
                : "Semua soal sudah terisi! Skor resmi akan langsung dievaluasi sesuai passing grade formasimu."}
            </p>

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

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setShowSubmitModal(false)}
                disabled={submitting}
                className="flex-1 py-3 rounded-full bg-subtle text-ink font-bold text-sm hover:bg-zinc-200 transition-colors"
              >
                Kembali
              </button>
              <button
                type="button"
                onClick={handleSubmitFinal}
                disabled={submitting}
                className="flex-1 py-3 rounded-full bg-una-orange text-white font-bold text-sm shadow-glow hover:bg-una-orange-hover transition-all"
              >
                {submitting ? "Menilai..." : "Selesaikan ujian"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
