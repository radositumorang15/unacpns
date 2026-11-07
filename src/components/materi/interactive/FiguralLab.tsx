"use client";

import { useState } from "react";
import { Sparkles, RotateCw, FlipHorizontal, Contrast, RefreshCw } from "lucide-react";

export function FiguralLab() {
  const [rotation, setRotation] = useState<number>(0);
  const [isFlippedH, setIsFlippedH] = useState<boolean>(false);
  const [isInverted, setIsInverted] = useState<boolean>(false);

  const handleRotate = () => {
    setRotation((prev) => (prev + 90) % 360);
  };

  const handleFlip = () => {
    setIsFlippedH(!isFlippedH);
  };

  const handleInvert = () => {
    setIsInverted(!isInverted);
  };

  const handleReset = () => {
    setRotation(0);
    setIsFlippedH(false);
    setIsInverted(false);
  };

  return (
    <div className="p-5 rounded-2xl bg-surface border border-subtle shadow-soft space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[11px] font-bold text-una-orange tracking-wider uppercase flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" /> Laboratorium Interaktif IB-19
          </span>
          <h4 className="text-sm sm:text-base font-extrabold text-ink mt-0.5">
            Figural Lab: Eksperimen Rotasi, Pencerminan & Inversi Warna
          </h4>
        </div>
        <button
          onClick={handleReset}
          className="p-1.5 rounded-lg text-muted hover:text-ink hover:bg-subtle transition-colors"
          title="Reset Bentuk"
        >
          <RefreshCw className="w-4 h-4" />
        </button>
      </div>

      <p className="text-xs text-muted">
        Gunakan tombol di bawah untuk menguji bagaimana bentuk segitiga berpenanda ini bertransformasi sesuai aturan:
      </p>

      {/* Area Eksperimen SVG Visual */}
      <div className="flex flex-col sm:flex-row items-center justify-around gap-6 p-6 bg-canvas rounded-2xl border border-subtle">
        {/* Gambar Asal */}
        <div className="flex flex-col items-center">
          <span className="text-[11px] font-bold text-muted mb-2">Bentuk Semula (Awal)</span>
          <div className="w-28 h-28 bg-surface rounded-2xl border border-subtle shadow-sm flex items-center justify-center">
            <svg viewBox="0 0 120 120" width="80" height="80">
              <polygon
                points="60,20 100,90 20,90"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                className="text-ink"
              />
              {/* Penanda titik di sudut atas */}
              <circle cx="60" cy="20" r="6" fill="#FF6B00" />
            </svg>
          </div>
          <span className="text-[10px] text-muted font-mono mt-1">Titik di Puncak</span>
        </div>

        <span className="text-una-orange font-extrabold text-xl">➔</span>

        {/* Gambar Hasil Transformasi */}
        <div className="flex flex-col items-center">
          <span className="text-[11px] font-bold text-una-orange mb-2">
            Hasil Transformasi Aktif
          </span>
          <div className="w-28 h-28 bg-peach/30 rounded-2xl border-2 border-una-orange shadow-md flex items-center justify-center">
            <svg
              viewBox="0 0 120 120"
              width="80"
              height="80"
              style={{
                transform: `rotate(${rotation}deg) scaleX(${isFlippedH ? -1 : 1})`,
                transition: "transform 0.3s ease",
              }}
            >
              <polygon
                points="60,20 100,90 20,90"
                fill={isInverted ? "currentColor" : "none"}
                stroke="currentColor"
                strokeWidth="3"
                className="text-ink"
              />
              <circle cx="60" cy="20" r="6" fill={isInverted ? "var(--surface, #FFF)" : "#FF6B00"} />
            </svg>
          </div>
          <span className="text-[10px] font-mono text-ink font-bold mt-1">
            Putar: {rotation}° · {isFlippedH ? "Cermin H" : "Normal"}
          </span>
        </div>
      </div>

      {/* Kontrol Tombol Interaktif */}
      <div className="grid grid-cols-3 gap-2.5">
        <button
          onClick={handleRotate}
          className="p-2.5 rounded-xl bg-subtle hover:bg-una-orange hover:text-white transition-all text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm active:scale-95"
        >
          <RotateCw className="w-3.5 h-3.5" />
          <span>Putar 90° CW</span>
        </button>

        <button
          onClick={handleFlip}
          className={`p-2.5 rounded-xl transition-all text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm active:scale-95 ${
            isFlippedH
              ? "bg-una-orange text-white"
              : "bg-subtle hover:bg-una-orange hover:text-white"
          }`}
        >
          <FlipHorizontal className="w-3.5 h-3.5" />
          <span>Cermin Horisontal</span>
        </button>

        <button
          onClick={handleInvert}
          className={`p-2.5 rounded-xl transition-all text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm active:scale-95 ${
            isInverted
              ? "bg-una-orange text-white"
              : "bg-subtle hover:bg-una-orange hover:text-white"
          }`}
        >
          <Contrast className="w-3.5 h-3.5" />
          <span>Balik Warna</span>
        </button>
      </div>

      <p className="text-[11px] text-muted leading-relaxed">
        💡 <strong>Trik 15 Detik Figural:</strong> Jangan melihat gambar secara keseluruhan! Cukup pilih <em>satu titik penanda (elemen terkecil)</em>, lalu lacak ke mana titik tersebut berpindah.
      </p>
    </div>
  );
}

