"use client";

import { useState } from "react";
import { Sparkles, AlertCircle, CheckCircle2 } from "lucide-react";

export function XYTester() {
  const [selectedX, setSelectedX] = useState<number>(5);
  const Y = 5;

  return (
    <div className="p-5 rounded-2xl bg-surface border border-subtle shadow-soft space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[11px] font-bold text-una-orange tracking-wider uppercase flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" /> Laboratorium Interaktif IB-17
          </span>
          <h4 className="text-sm sm:text-base font-extrabold text-ink mt-0.5">
            Tabel X–Y Tester: Mengapa Opsi "Tak Dapat Ditentukan" Muncul?
          </h4>
        </div>
      </div>

      <div className="p-3.5 bg-canvas rounded-xl border border-subtle text-xs space-y-1 font-mono">
        <p className="font-bold text-ink">Diketahui:</p>
        <p className="text-muted">Persamaan: x² = 25</p>
        <p className="text-muted">Besaran X = x</p>
        <p className="text-muted">Besaran Y = 5</p>
      </div>

      <p className="text-xs text-muted">
        Uji kedua kemungkinan nilai x di bawah ini dan perhatikan bagaimana hubungan X dan Y berubah:
      </p>

      {/* Switcher Nilai x */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => setSelectedX(5)}
          className={`flex-1 p-3 rounded-xl border text-center transition-all ${
            selectedX === 5
              ? "border-una-orange bg-una-orange/10 font-bold text-una-orange shadow-sm"
              : "border-subtle bg-surface text-ink hover:bg-subtle"
          }`}
        >
          <span className="text-xs block">Jika x = +5</span>
          <span className="text-[11px] font-mono text-muted">X = 5 vs Y = 5</span>
        </button>

        <button
          onClick={() => setSelectedX(-5)}
          className={`flex-1 p-3 rounded-xl border text-center transition-all ${
            selectedX === -5
              ? "border-una-orange bg-una-orange/10 font-bold text-una-orange shadow-sm"
              : "border-subtle bg-surface text-ink hover:bg-subtle"
          }`}
        >
          <span className="text-xs block">Jika x = -5</span>
          <span className="text-[11px] font-mono text-muted">X = -5 vs Y = 5</span>
        </button>
      </div>

      {/* Visual Hubungan */}
      <div className="p-4 rounded-xl bg-peach/40 border border-subtle text-center space-y-2">
        <div className="flex items-center justify-center gap-6 text-xl font-extrabold font-mono text-ink">
          <div className="p-2 rounded-lg bg-surface border border-subtle min-w-[70px]">
            X = {selectedX}
          </div>
          <span className="text-una-orange">
            {selectedX === Y ? "=" : selectedX < Y ? "<" : ">"}
          </span>
          <div className="p-2 rounded-lg bg-surface border border-subtle min-w-[70px]">
            Y = {Y}
          </div>
        </div>

        <p className="text-xs font-semibold text-ink">
          Pada kondisi ini: {selectedX === Y ? "X sama dengan Y (X = Y)" : "X lebih kecil dari Y (X < Y)"}
        </p>
      </div>

      {/* Kesimpulan Logika */}
      <div className="p-3.5 bg-amber-50 rounded-xl border border-amber-200/80 text-xs text-amber-900 space-y-1.5">
        <div className="flex items-center gap-1.5 font-bold text-amber-800">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>Kesimpulan Ujian Resmi BKN:</span>
        </div>
        <p className="leading-relaxed">
          Karena ada dua kemungkinan sah (bisa $X = Y$ dan bisa $X &lt; Y$), maka hubungan pasti antara X dan Y <strong>TIDAK DAPAT DITENTUKAN</strong>. Maka jawaban yang benar di lembar CAT adalah opsi <strong>D</strong>!
        </p>
      </div>
    </div>
  );
}

