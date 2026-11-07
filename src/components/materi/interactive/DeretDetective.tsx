"use client";

import { useState } from "react";
import { Sparkles, Eye, CheckCircle2 } from "lucide-react";

export function DeretDetective() {
  const [showPattern, setShowPattern] = useState(false);
  const [userGuess, setUserGuess] = useState<string>("");
  const [feedback, setFeedback] = useState<string | null>(null);

  // Deret 2 Larik Selang-Seling:
  // Ganjil: 10, 17, 24, 31 (+7)
  // Genap: 58, 52, 46, [?] (-6 -> 40)
  const numbers = [10, 58, 17, 52, 24, 46, 31];

  const handleCheck = () => {
    if (userGuess.trim() === "40") {
      setFeedback("Tepat sekali! Suku ke-8 adalah 46 - 6 = 40.");
      setShowPattern(true);
    } else {
      setFeedback("Belum tepat. Coba perhatikan angka pada posisi genap (58, 52, 46, ...).");
    }
  };

  return (
    <div className="p-5 rounded-2xl bg-surface border border-subtle shadow-soft space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[11px] font-bold text-una-orange tracking-wider uppercase flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" /> Laboratorium Interaktif IB-16
          </span>
          <h4 className="text-sm sm:text-base font-extrabold text-ink mt-0.5">
            Deret Detective: Membedah Deret Lompat & Selang-Seling
          </h4>
        </div>
        <button
          onClick={() => setShowPattern(!showPattern)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-subtle text-ink text-xs font-bold hover:bg-una-orange hover:text-white transition-all"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>{showPattern ? "Sembunyikan Pola" : "Deteksi Jembatan Pola"}</span>
        </button>
      </div>

      <p className="text-xs text-muted">
        Jika sebuah deret memiliki $\ge 7$ suku dan grafiknya naik-turun secara bergantian, curigai pola <strong>2 larik (selang-seling ganjil/genap)</strong>:
      </p>

      {/* Tampilan Suku Deret */}
      <div className="flex flex-wrap items-center justify-center gap-2 py-4 bg-canvas rounded-2xl border border-subtle">
        {numbers.map((num, idx) => {
          const isOddTrack = idx % 2 === 0; // index 0, 2, 4, 6 (10, 17, 24, 31)
          return (
            <div key={idx} className="flex flex-col items-center">
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center font-mono font-extrabold text-base shadow-sm border transition-all ${
                  showPattern
                    ? isOddTrack
                      ? "bg-emerald-100 border-emerald-300 text-emerald-900 scale-105"
                      : "bg-blue-100 border-blue-300 text-blue-900 scale-105"
                    : "bg-surface border-subtle text-ink"
                }`}
              >
                {num}
              </div>
              <span className="text-[10px] text-muted font-mono mt-1">U{idx + 1}</span>
            </div>
          );
        })}

        {/* Kotak Pertanyaan U8 */}
        <div className="flex flex-col items-center">
          <div
            className={`w-12 h-12 rounded-xl border-2 border-dashed flex items-center justify-center font-mono font-extrabold text-base ${
              showPattern
                ? "border-blue-400 bg-blue-50 text-blue-900"
                : "border-una-orange bg-peach text-una-orange animate-pulse"
            }`}
          >
            ?
          </div>
          <span className="text-[10px] text-muted font-mono mt-1">U8</span>
        </div>
      </div>

      {/* Visual Jembatan Selisih */}
      {showPattern && (
        <div className="p-3.5 bg-subtle/50 rounded-xl text-xs space-y-2 border border-subtle">
          <div className="flex items-center gap-2 text-emerald-800 font-bold">
            <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
            <span>Larik Ganjil (U1, U3, U5, U7): 10 (+7) → 17 (+7) → 24 (+7) → 31 (+7) = 38</span>
          </div>
          <div className="flex items-center gap-2 text-blue-800 font-bold">
            <span className="w-3 h-3 rounded-full bg-blue-500"></span>
            <span>Larik Genap (U2, U4, U6, U8): 58 (-6) → 52 (-6) → 46 (-6) → U8 = 40</span>
          </div>
        </div>
      )}

      {/* Interaksi Input Tebakan */}
      <div className="flex items-center gap-3 pt-1">
        <input
          type="number"
          placeholder="Isi angka suku ke-8..."
          value={userGuess}
          onChange={(e) => setUserGuess(e.target.value)}
          className="h-10 px-4 rounded-xl bg-canvas border border-subtle text-xs text-ink placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-una-orange/30 w-48"
        />
        <button
          onClick={handleCheck}
          className="h-10 px-4 rounded-xl bg-una-orange hover:bg-una-orange-hover text-white text-xs font-bold transition-all"
        >
          Cek Angka
        </button>
      </div>

      {feedback && (
        <div
          className={`p-3 rounded-xl text-xs font-medium ${
            feedback.includes("Tepat")
              ? "bg-emerald-50 border border-emerald-200 text-emerald-800"
              : "bg-amber-50 border border-amber-200 text-amber-800"
          }`}
        >
          {feedback}
        </div>
      )}
    </div>
  );
}

