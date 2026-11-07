"use client";

import { useState } from "react";
import { Sparkles, Check, X, RotateCcw, Trophy } from "lucide-react";

interface WordItem {
  word: string;
  isBaku: boolean;
  correctForm: string;
  explanation: string;
}

const WORDS: WordItem[] = [
  { word: "Praktik", isBaku: true, correctForm: "Praktik", explanation: "Baku (berasal dari practice). Kata turunannya: praktisi." },
  { word: "Resiko", isBaku: false, correctForm: "Risiko", explanation: "Tidak baku. Bentuk baku menurut KBBI adalah 'Risiko'." },
  { word: "Apotik", isBaku: false, correctForm: "Apotek", explanation: "Tidak baku. Bentuk baku adalah 'Apotek' (asal kata apotheek, apoteker)." },
  { word: "Izin", isBaku: true, correctForm: "Izin", explanation: "Baku dengan huruf 'z', bukan 'ijin'." },
  { word: "Jadual", isBaku: false, correctForm: "Jadwal", explanation: "Tidak baku. Bentuk baku adalah 'Jadwal' dengan huruf 'w'." },
  { word: "Kuitansi", isBaku: true, correctForm: "Kuitansi", explanation: "Baku dengan huruf 'ui', bukan 'kwitansi'." },
  { word: "Obyek", isBaku: false, correctForm: "Objek", explanation: "Tidak baku. Bentuk baku menggunakan huruf 'j', yaitu 'Objek'." },
  { word: "Silahkan", isBaku: false, correctForm: "Silakan", explanation: "Tidak baku. Kata dasarnya 'sila' (mempersilakan), bukan 'silah'." },
  { word: "Sekadar", isBaku: true, correctForm: "Sekadar", explanation: "Baku dengan kata dasar 'kadar' (sekadar), bukan 'sekedar'." },
  { word: "Saksama", isBaku: true, correctForm: "Saksama", explanation: "Baku dengan huruf 'a', bukan 'seksama'." },
];

export function SwipeBaku() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [lastResult, setLastResult] = useState<{ isCorrect: boolean; item: WordItem } | null>(null);
  const [isFinished, setIsFinished] = useState(false);

  const currentItem = WORDS[currentIdx];

  const handleAnswer = (userGuessedBaku: boolean) => {
    const isCorrect = userGuessedBaku === currentItem.isBaku;
    if (isCorrect) setScore((prev) => prev + 1);

    setLastResult({ isCorrect, item: currentItem });

    if (currentIdx + 1 < WORDS.length) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      setIsFinished(true);
    }
  };

  const handleReset = () => {
    setCurrentIdx(0);
    setScore(0);
    setLastResult(null);
    setIsFinished(false);
  };

  return (
    <div className="p-5 rounded-2xl bg-surface border border-subtle shadow-soft space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[11px] font-bold text-una-orange tracking-wider uppercase flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" /> Kuis Kilat IB-07
          </span>
          <h4 className="text-sm sm:text-base font-extrabold text-ink mt-0.5">
            Swipe Baku / Tidak Baku (EYD V & KBBI)
          </h4>
        </div>
        <span className="text-xs font-mono font-bold text-muted">
          Skor: {score} / {WORDS.length}
        </span>
      </div>

      {!isFinished ? (
        <div className="space-y-4">
          <div className="p-8 rounded-2xl bg-peach/40 border border-subtle flex flex-col items-center justify-center text-center shadow-inner">
            <span className="text-[10px] uppercase font-bold text-muted tracking-wider mb-2">
              Kata ke-{currentIdx + 1} dari {WORDS.length}
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight font-serif">
              "{currentItem.word}"
            </h3>
          </div>

          {/* Tombol Pilihan Jawaban */}
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => handleAnswer(false)}
              className="py-3 px-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 hover:bg-rose-100 font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all active:scale-95 shadow-sm"
            >
              <X className="w-4 h-4 stroke-[3]" />
              <span>TIDAK BAKU</span>
            </button>

            <button
              onClick={() => handleAnswer(true)}
              className="py-3 px-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 hover:bg-emerald-100 font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all active:scale-95 shadow-sm"
            >
              <Check className="w-4 h-4 stroke-[3]" />
              <span>KATA BAKU</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="p-6 rounded-2xl bg-canvas border border-subtle text-center space-y-3">
          <div className="w-12 h-12 rounded-full bg-una-orange/15 text-una-orange mx-auto flex items-center justify-center font-bold">
            <Trophy className="w-6 h-6" />
          </div>
          <h4 className="text-lg font-extrabold text-ink">
            Kuis Selesai! Skor Anda: {score * 10} Poin
          </h4>
          <p className="text-xs text-muted max-w-sm mx-auto">
            {score >= 8
              ? "Luar biasa! Penguasaan kosakata baku EYD Anda sangat matang."
              : "Bagus! Perbanyak latihan kata-kata serapan agar tidak terjebak di soal TWK."}
          </p>
          <button
            onClick={handleReset}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-una-orange text-white text-xs font-bold shadow-glow hover:bg-una-orange-hover transition-all"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Ulangi Kuis</span>
          </button>
        </div>
      )}

      {/* Catatan Penjelasan Terakhir */}
      {lastResult && (
        <div
          className={`p-3 rounded-xl border text-xs leading-relaxed ${
            lastResult.isCorrect
              ? "bg-emerald-50 border-emerald-200 text-emerald-800"
              : "bg-amber-50 border-amber-200 text-amber-800"
          }`}
        >
          <div className="font-bold flex items-center gap-1 mb-0.5">
            {lastResult.isCorrect ? "✓ Benar:" : "✗ Catatan:"} Kata "{lastResult.item.word}" adalah{" "}
            {lastResult.item.isBaku ? "Baku" : "Tidak Baku (Baku: " + lastResult.item.correctForm + ")"}
          </div>
          <p className="text-[11px] text-ink/80">{lastResult.item.explanation}</p>
        </div>
      )}
    </div>
  );
}

