"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronLeft, RotateCcw, Sparkles, CheckCircle2 } from "lucide-react";

export default function FlashcardsPage() {
  const cards = [
    {
      id: 1,
      subtest: "TWK",
      front: "Apa isi pokok dari Pasal 30 ayat (1) UUD NRI 1945?",
      back: "Tiap-tiap warga negara berhak dan wajib ikut serta dalam usaha pertahanan dan keamanan negara (Hankamrata).",
      color: "border-[#C8E6C9] bg-twk",
      textColor: "text-[#1B5E20]",
    },
    {
      id: 2,
      subtest: "TIU",
      front: "Berapa nilai dari $16\\frac{2}{3}\\%$ dalam bentuk pecahan biasa?",
      back: "Nilai $16\\frac{2}{3}\\% = \\frac{50}{300} = \\frac{1}{6}$.\n\nSangat sering muncul di soal perbandingan aritmetika!",
      color: "border-[#BBDEFB] bg-tiu",
      textColor: "text-[#0D47A1]",
    },
    {
      id: 3,
      subtest: "TKP",
      front: "Prinsip utama integritas ASN ketika ditawari gratifikasi oleh vendor?",
      back: "Tolak secara tegas dan sopan, lalu segera laporkan penawaran tersebut ke Unit Pengendalian Gratifikasi (UPG) instansi dalam waktu maksimal 30 hari kerja.",
      color: "border-[#E1BEE7] bg-tkp",
      textColor: "text-[#4A148C]",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [completed, setCompleted] = useState(false);

  const currentCard = cards[currentIndex];

  const handleNext = () => {
    setIsFlipped(false);
    if (currentIndex < cards.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setCompleted(true);
    }
  };

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.code === "Space") {
        e.preventDefault();
        setIsFlipped((prev) => !prev);
      } else if (["Digit1", "Digit2", "Digit3", "Digit4"].includes(e.code)) {
        handleNext();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentIndex, isFlipped]);

  return (
    <div className="min-h-screen bg-canvas flex flex-col justify-between p-4 sm:p-6 max-w-lg mx-auto select-none">
      {/* Top Bar */}
      <header className="flex items-center justify-between pb-2">
        <Link
          href="/materi"
          className="w-10 h-10 rounded-full bg-surface border border-subtle flex items-center justify-center text-ink hover:bg-subtle"
        >
          <ChevronLeft className="w-5 h-5" />
        </Link>
        <div className="text-center">
          <span className="text-[11px] font-bold text-una-orange uppercase tracking-wider block">
            Pengulangan Berjarak (SRS)
          </span>
          <span className="text-xs font-mono font-bold text-muted">
            Kartu {currentIndex + 1} dari {cards.length}
          </span>
        </div>
        <button
          onClick={() => {
            setCurrentIndex(0);
            setCompleted(false);
            setIsFlipped(false);
          }}
          className="w-10 h-10 rounded-full bg-surface border border-subtle flex items-center justify-center text-ink hover:bg-subtle"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </header>

      {/* Main Flashcard Container */}
      <main className="my-auto py-4">
        {!completed ? (
          <div
            onClick={() => setIsFlipped(!isFlipped)}
            className={`w-full min-h-[380px] p-6 sm:p-8 rounded-hero border-2 shadow-soft flex flex-col justify-between cursor-pointer transition-all duration-300 transform active:scale-98 ${
              currentCard.color
            }`}
          >
            {/* Top Subtest Chip */}
            <div className="flex items-center justify-between">
              <span
                className={`px-3 py-1 rounded-full bg-white/80 font-bold text-xs uppercase tracking-wider ${currentCard.textColor}`}
              >
                {currentCard.subtest}
              </span>
              <span className="text-xs text-muted font-medium">Ketuk untuk membalik</span>
            </div>

            {/* Content (Front vs Back) */}
            <div className="text-center my-auto py-6">
              {!isFlipped ? (
                <div>
                  <span className="text-xs font-bold text-muted uppercase tracking-widest block mb-3">
                    Pertanyaan / Istilah
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-ink leading-snug">
                    {currentCard.front}
                  </h3>
                </div>
              ) : (
                <div className="animate-in fade-in zoom-in-95 duration-200">
                  <span className="text-xs font-bold text-emerald-700 uppercase tracking-widest block mb-3">
                    Kunci Jawaban / Penjelasan
                  </span>
                  <p className="text-base sm:text-lg font-bold text-ink leading-relaxed whitespace-pre-line">
                    {currentCard.back}
                  </p>
                </div>
              )}
            </div>

            {/* Bottom Reminder */}
            <p className="text-center text-[11px] text-muted">
              Pintasan keyboard: [Spasi] Balik · [1–4] Pilih Interval
            </p>
          </div>
        ) : (
          <div className="p-8 bg-surface rounded-hero border border-subtle text-center shadow-soft animate-in zoom-in-95">
            <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto mb-3" />
            <h3 className="text-2xl font-extrabold text-ink mb-1">Semua Kartu Selesai! 🎉</h3>
            <p className="text-xs text-muted mb-6">
              Hebat! Memori jangka panjang Anda telah diperkuat dengan pengulangan berjarak hari ini.
            </p>
            <Link
              href="/materi"
              className="inline-block px-6 py-3 rounded-full bg-una-orange text-white font-bold text-sm shadow-glow hover:bg-una-orange-hover"
            >
              Lanjut ke Modul Materi
            </Link>
          </div>
        )}
      </main>

      {/* Spaced Repetition Rating Buttons */}
      {!completed && isFlipped && (
        <footer className="grid grid-cols-4 gap-2 py-2 animate-in slide-in-from-bottom duration-200">
          <button
            onClick={handleNext}
            className="flex flex-col items-center justify-center p-2.5 rounded-2xl bg-rose-100 hover:bg-rose-200 text-rose-900 border border-rose-300 transition-colors"
          >
            <span className="font-extrabold text-xs">Lagi (1)</span>
            <span className="text-[10px] text-rose-700">1 Hari</span>
          </button>
          <button
            onClick={handleNext}
            className="flex flex-col items-center justify-center p-2.5 rounded-2xl bg-amber-100 hover:bg-amber-200 text-amber-900 border border-amber-300 transition-colors"
          >
            <span className="font-extrabold text-xs">Sulit (2)</span>
            <span className="text-[10px] text-amber-700">2 Hari</span>
          </button>
          <button
            onClick={handleNext}
            className="flex flex-col items-center justify-center p-2.5 rounded-2xl bg-emerald-100 hover:bg-emerald-200 text-emerald-900 border border-emerald-300 transition-colors"
          >
            <span className="font-extrabold text-xs">Bagus (3)</span>
            <span className="text-[10px] text-emerald-700">4 Hari</span>
          </button>
          <button
            onClick={handleNext}
            className="flex flex-col items-center justify-center p-2.5 rounded-2xl bg-blue-100 hover:bg-blue-200 text-blue-900 border border-blue-300 transition-colors"
          >
            <span className="font-extrabold text-xs">Mudah (4)</span>
            <span className="text-[10px] text-blue-700">7 Hari</span>
          </button>
        </footer>
      )}
    </div>
  );
}

