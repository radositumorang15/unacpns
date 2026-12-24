"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, RotateCcw, CheckCircle2 } from "lucide-react";
import { QuestionContentRenderer } from "@/components/ui/QuestionContentRenderer";

interface FlashcardItem {
  id: string;
  subtest: "TWK" | "TIU" | "TKP";
  front: string;
  back: string;
  color: string;
  textColor: string;
}

interface SrsState {
  ease: number;
  intervalDays: number;
  reps: number;
  dueAt: string;
}

const INITIAL_CARDS: FlashcardItem[] = [
  {
    id: "fc-1",
    subtest: "TWK",
    front: "Apa isi pokok dari Pasal 30 ayat (1) UUD NRI 1945?",
    back: "Tiap-tiap warga negara berhak dan wajib ikut serta dalam usaha pertahanan dan keamanan negara (Sistem Pertahanan dan Keamanan Rakyat Semesta / Sishankamrata).",
    color: "border-[#C8E6C9] bg-twk",
    textColor: "text-[#1B5E20]",
  },
  {
    id: "fc-2",
    subtest: "TIU",
    front: "Berapa nilai pecahan biasa dari $16\\frac{2}{3}\\%$ dan $12,5\\%$?",
    back: "$$16\\frac{2}{3}\\% = \\frac{1}{6} \\quad \\text{dan} \\quad 12,5\\% = \\frac{1}{8}$$\n\nHafalkan pecahan istimewa ini untuk trik cepat 10 detik soal aritmetika!",
    color: "border-[#BBDEFB] bg-tiu",
    textColor: "text-[#0D47A1]",
  },
  {
    id: "fc-3",
    subtest: "TKP",
    front: "Prinsip utama integritas ASN ketika ditawari gratifikasi oleh vendor proyek?",
    back: "Tolak secara tegas namun sopan, lalu laporkan penawaran tersebut ke Unit Pengendalian Gratifikasi (UPG) / KPK dalam waktu maksimal 30 hari kerja.",
    color: "border-[#E1BEE7] bg-tkp",
    textColor: "text-[#4A148C]",
  },
  {
    id: "fc-4",
    subtest: "TWK",
    front: "Apa isi Pasal 7C UUD NRI 1945 hasil amandemen?",
    back: "Presiden tidak dapat membekukan dan/atau membubarkan Dewan Perwakilan Rakyat (DPR).",
    color: "border-[#C8E6C9] bg-twk",
    textColor: "text-[#1B5E20]",
  },
  {
    id: "fc-5",
    subtest: "TIU",
    front: "Rumus cepat waktu berpapasan jika dua kendaraan berangkat bersamaan pada jarak $S$ dengan kecepatan $v_1$ dan $v_2$?",
    back: "$$t_{\\text{papas}} = \\frac{S}{v_1 + v_2}$$\n\nSedangkan untuk waktu menyusul: $t_{\\text{susul}} = \\frac{\\Delta S}{v_2 - v_1}$.",
    color: "border-[#BBDEFB] bg-tiu",
    textColor: "text-[#0D47A1]",
  },
  {
    id: "fc-6",
    subtest: "TKP",
    front: "Apa 7 nilai dasar (Core Values) ASN BerAKHLAK?",
    back: "1. Berorientasi Pelayanan\n2. Akuntabel\n3. Kompeten\n4. Harmonis\n5. Loyal\n6. Adaptif\n7. Kolaboratif",
    color: "border-[#E1BEE7] bg-tkp",
    textColor: "text-[#4A148C]",
  },
];

// SM-2 Spaced Repetition calculation
function computeNextSrs(prev: SrsState | undefined, quality: 1 | 2 | 3 | 4): SrsState {
  const ease = prev?.ease ?? 2.5;
  const interval = prev?.intervalDays ?? 0;
  const reps = prev?.reps ?? 0;

  let nextEase = ease;
  let nextInterval = 1;
  let nextReps = reps;

  if (quality === 1) {
    // Lagi: reset reps, ulangi lagi di sesi ini & besok
    nextReps = 0;
    nextInterval = 1;
    nextEase = Math.max(1.3, ease - 0.2);
  } else if (quality === 2) {
    // Sulit
    nextReps = reps + 1;
    nextInterval = Math.max(1, Math.round((interval || 1) * 1.2));
    nextEase = Math.max(1.3, ease - 0.15);
  } else if (quality === 3) {
    // Bagus
    nextReps = reps + 1;
    nextInterval = reps === 0 ? 1 : reps === 1 ? 3 : Math.round(interval * ease);
  } else {
    // Mudah
    nextReps = reps + 1;
    nextInterval = reps === 0 ? 4 : Math.round((interval || 2) * ease * 1.3);
    nextEase = ease + 0.15;
  }

  const dueDate = new Date(Date.now() + nextInterval * 86400000).toISOString();
  return {
    ease: Number(nextEase.toFixed(2)),
    intervalDays: nextInterval,
    reps: nextReps,
    dueAt: dueDate,
  };
}

export default function FlashcardsPage() {
  const [queue, setQueue] = useState<FlashcardItem[]>(INITIAL_CARDS);
  const [srsMap, setSrsMap] = useState<Record<string, SrsState>>({});
  const [isFlipped, setIsFlipped] = useState(false);
  const [reviewedCount, setReviewedCount] = useState(0);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("unacpns_flashcards_srs");
      if (saved) {
        const parsed = JSON.parse(saved) as Record<string, SrsState>;
        setSrsMap(parsed);
        const now = Date.now();
        const dueCards = INITIAL_CARDS.filter((c) => {
          const st = parsed[c.id];
          return !st || new Date(st.dueAt).getTime() <= now;
        });
        if (dueCards.length > 0) setQueue(dueCards);
      }
    } catch {
      // ignore
    }
  }, []);

  const currentCard = queue[0];
  const completed = queue.length === 0;

  const handleRate = useCallback(
    (quality: 1 | 2 | 3 | 4) => {
      if (!currentCard) return;
      const nextState = computeNextSrs(srsMap[currentCard.id], quality);
      const updatedMap = { ...srsMap, [currentCard.id]: nextState };
      setSrsMap(updatedMap);
      try {
        localStorage.setItem("unacpns_flashcards_srs", JSON.stringify(updatedMap));
      } catch {
        // ignore
      }

      setIsFlipped(false);
      setReviewedCount((c) => c + 1);

      if (quality === 1) {
        // "Lagi": masukkan kembali ke belakang antrean sesi ini
        setQueue((prev) => [...prev.slice(1), prev[0]]);
      } else {
        setQueue((prev) => prev.slice(1));
      }
    },
    [currentCard, srsMap]
  );

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (completed) return;
      if (e.code === "Space") {
        e.preventDefault();
        setIsFlipped((prev) => !prev);
      } else if (isFlipped) {
        if (e.code === "Digit1") handleRate(1);
        else if (e.code === "Digit2") handleRate(2);
        else if (e.code === "Digit3") handleRate(3);
        else if (e.code === "Digit4") handleRate(4);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [completed, isFlipped, handleRate]);

  const previewInterval = (q: 1 | 2 | 3 | 4) => {
    if (!currentCard) return "1 hari";
    const days = computeNextSrs(srsMap[currentCard.id], q).intervalDays;
    return q === 1 ? "Ulangi sesi ini" : `${days} hari`;
  };

  const progressPct = Math.min(
    100,
    Math.round((reviewedCount / Math.max(1, reviewedCount + queue.length)) * 100)
  );

  return (
    <div className="min-h-screen bg-canvas flex flex-col justify-between p-4 sm:p-6 max-w-lg mx-auto select-none">
      {/* Top Bar */}
      <header className="space-y-3 pb-2">
        <div className="flex items-center justify-between">
          <Link
            href="/materi"
            className="w-10 h-10 rounded-full bg-surface border border-subtle flex items-center justify-center text-ink hover:bg-subtle"
            aria-label="Kembali ke Materi"
          >
            <ChevronLeft className="w-5 h-5" />
          </Link>
          <div className="text-center">
            <span className="text-[11px] font-bold text-una-orange uppercase tracking-wider block">
              Pengulangan Berjarak (SM-2 SRS)
            </span>
            <span className="text-xs font-mono font-bold text-muted">
              {completed ? "Selesai!" : `${queue.length} kartu jatuh tempo`}
            </span>
          </div>
          <button
            onClick={() => {
              setQueue(INITIAL_CARDS);
              setReviewedCount(0);
              setIsFlipped(false);
            }}
            className="w-10 h-10 rounded-full bg-surface border border-subtle flex items-center justify-center text-ink hover:bg-subtle"
            aria-label="Ulangi semua kartu"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-1.5 bg-subtle rounded-full overflow-hidden">
          <div
            className="h-full bg-una-orange rounded-full transition-all duration-300"
            style={{ width: `${completed ? 100 : progressPct}%` }}
          />
        </div>
      </header>

      {/* Main Flashcard Container */}
      <main className="my-auto py-4">
        {!completed && currentCard ? (
          <div
            onClick={() => setIsFlipped(!isFlipped)}
            role="button"
            tabIndex={0}
            aria-label="Balik kartu flashcard"
            className={`w-full min-h-[380px] p-6 sm:p-8 rounded-hero border-2 shadow-soft flex flex-col justify-between cursor-pointer transition-all duration-300 ${currentCard.color}`}
          >
            <div className="flex items-center justify-between">
              <span
                className={`px-3 py-1 rounded-full bg-white/80 font-bold text-xs uppercase tracking-wider ${currentCard.textColor}`}
              >
                {currentCard.subtest}
              </span>
              <span className="text-xs text-muted font-medium">
                {isFlipped ? "Sisi Jawaban" : "Ketuk / Spasi untuk balik"}
              </span>
            </div>

            <div className="text-center my-auto py-6">
              {!isFlipped ? (
                <div>
                  <span className="text-xs font-bold text-muted uppercase tracking-widest block mb-3">
                    Pertanyaan / Istilah
                  </span>
                  <div className="text-lg sm:text-xl font-extrabold text-ink leading-snug">
                    <QuestionContentRenderer content={currentCard.front} fontSize="lg" />
                  </div>
                </div>
              ) : (
                <div>
                  <span className="text-xs font-bold text-emerald-700 uppercase tracking-widest block mb-3">
                    Kunci Jawaban / Penjelasan
                  </span>
                  <div className="text-base font-semibold text-ink leading-relaxed text-left bg-white/75 p-4 rounded-2xl border border-white">
                    <QuestionContentRenderer content={currentCard.back} fontSize="base" />
                  </div>
                </div>
              )}
            </div>

            <p className="text-center text-[11px] text-muted">
              Pintasan keyboard: [Spasi] Balik · [1–4] Pilih Interval SRS
            </p>
          </div>
        ) : (
          <div className="p-8 bg-surface rounded-hero border border-subtle text-center shadow-soft">
            <div className="relative w-24 h-24 mx-auto mb-3">
              <Image
                src="/assets/3d/unabot-mascot.webp"
                alt="UnaBot"
                fill
                className="object-contain"
              />
            </div>
            <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
            <h3 className="text-2xl font-extrabold text-ink mb-1">Semua Kartu Selesai!</h3>
            <p className="text-xs text-muted mb-6">
              Jadwal pengulangan berikutnya sudah disimpan otomatis dengan algoritma SM-2.
            </p>
            <div className="flex flex-col sm:flex-row gap-2 justify-center">
              <Link
                href="/materi"
                className="inline-block px-6 py-3 rounded-full bg-una-orange text-white font-bold text-sm shadow-glow hover:bg-una-orange-hover"
              >
                Lanjut belajar
              </Link>
              <button
                onClick={() => {
                  setQueue(INITIAL_CARDS);
                  setReviewedCount(0);
                }}
                className="px-6 py-3 rounded-full bg-subtle text-ink font-bold text-sm hover:bg-zinc-200"
              >
                Ulangi Deck
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Spaced Repetition Rating Buttons */}
      {!completed && isFlipped && (
        <footer className="grid grid-cols-4 gap-2 py-2">
          <button
            onClick={() => handleRate(1)}
            className="flex flex-col items-center justify-center p-2.5 rounded-2xl bg-rose-100 hover:bg-rose-200 text-rose-900 border border-rose-300 transition-colors"
          >
            <span className="font-extrabold text-xs">Lagi (1)</span>
            <span className="text-[10px] text-rose-700">{previewInterval(1)}</span>
          </button>
          <button
            onClick={() => handleRate(2)}
            className="flex flex-col items-center justify-center p-2.5 rounded-2xl bg-amber-100 hover:bg-amber-200 text-amber-900 border border-amber-300 transition-colors"
          >
            <span className="font-extrabold text-xs">Sulit (2)</span>
            <span className="text-[10px] text-amber-700">{previewInterval(2)}</span>
          </button>
          <button
            onClick={() => handleRate(3)}
            className="flex flex-col items-center justify-center p-2.5 rounded-2xl bg-emerald-100 hover:bg-emerald-200 text-emerald-900 border border-emerald-300 transition-colors"
          >
            <span className="font-extrabold text-xs">Bagus (3)</span>
            <span className="text-[10px] text-emerald-700">{previewInterval(3)}</span>
          </button>
          <button
            onClick={() => handleRate(4)}
            className="flex flex-col items-center justify-center p-2.5 rounded-2xl bg-blue-100 hover:bg-blue-200 text-blue-900 border border-blue-300 transition-colors"
          >
            <span className="font-extrabold text-xs">Mudah (4)</span>
            <span className="text-[10px] text-blue-700">{previewInterval(4)}</span>
          </button>
        </footer>
      )}
    </div>
  );
}
