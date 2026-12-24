"use client";

import { useState, useEffect } from "react";
import { CheckCircle2, RotateCcw, Sparkles, HelpCircle } from "lucide-react";

interface TimelineItem {
  id: string;
  label: string;
  hint: string;
  order: number;
}

interface TimelineBuilderProps {
  items: TimelineItem[];
  title?: string;
  onComplete?: () => void;
}

export function TimelineBuilder({
  items,
  title = "Susun Garis Waktu Diplomasi Perjuangan Kemerdekaan",
  onComplete,
}: TimelineBuilderProps) {
  // Inisialisasi deterministik (hindari SSR hydration mismatch), lalu acak di client
  const [currentOrder, setCurrentOrder] = useState<TimelineItem[]>(() => [...items]);

  useEffect(() => {
    setCurrentOrder([...items].sort(() => Math.random() - 0.5));
  }, [items]);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const moveItem = (fromIdx: number, toIdx: number) => {
    const next = [...currentOrder];
    const [moved] = next.splice(fromIdx, 1);
    next.splice(toIdx, 0, moved);
    setCurrentOrder(next);
    setSelectedIdx(null);
    setIsSubmitted(false);
  };

  const handleCheck = () => {
    const correct = currentOrder.every((item, idx) => item.order === idx + 1);
    setIsCorrect(correct);
    setIsSubmitted(true);
    if (correct && onComplete) {
      onComplete();
    }
  };

  const handleReset = () => {
    setCurrentOrder([...items].sort(() => Math.random() - 0.5));
    setSelectedIdx(null);
    setIsSubmitted(false);
  };

  return (
    <div className="p-5 rounded-2xl bg-surface border border-subtle shadow-soft space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[11px] font-bold text-una-orange tracking-wider uppercase flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" /> Interaktif IB-01
          </span>
          <h4 className="text-sm sm:text-base font-extrabold text-ink mt-0.5">
            {title}
          </h4>
        </div>
        <button
          onClick={handleReset}
          className="p-1.5 rounded-lg text-muted hover:text-ink hover:bg-subtle transition-colors"
          title="Acak Ulang"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      <p className="text-xs text-muted">
        Ketuk kartu peristiwa pertama lalu ketuk posisi tujuan untuk menukar urutannya secara kronologis (dari peristiwa paling awal ke paling akhir):
      </p>

      {/* Garis Waktu Vertikal / Horizontal */}
      <div className="space-y-2.5">
        {currentOrder.map((item, idx) => {
          const isSelected = selectedIdx === idx;
          const isCorrectPosition = isSubmitted && item.order === idx + 1;
          const isWrongPosition = isSubmitted && item.order !== idx + 1;

          return (
            <div
              key={item.id}
              onClick={() => {
                if (selectedIdx === null) {
                  setSelectedIdx(idx);
                } else if (selectedIdx === idx) {
                  setSelectedIdx(null);
                } else {
                  moveItem(selectedIdx, idx);
                }
              }}
              className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 cursor-pointer transition-all duration-200 select-none ${
                isSelected
                  ? "border-una-orange bg-una-orange/10 ring-2 ring-una-orange/20 shadow-md"
                  : isCorrectPosition
                  ? "border-emerald-300 bg-emerald-50 text-emerald-900"
                  : isWrongPosition
                  ? "border-rose-300 bg-rose-50 text-rose-900"
                  : "border-subtle bg-canvas hover:border-una-orange/40"
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full bg-surface border border-subtle flex items-center justify-center font-mono font-bold text-xs text-ink shrink-0">
                  {idx + 1}
                </span>
                <div>
                  <h5 className="font-extrabold text-xs sm:text-sm text-ink">
                    {item.label}
                  </h5>
                  <p className="text-[11px] text-muted mt-0.5">{item.hint}</p>
                </div>
              </div>

              {isSubmitted && (
                <div className="shrink-0">
                  {isCorrectPosition ? (
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">
                      Benar ✓
                    </span>
                  ) : (
                    <span className="text-[10px] font-bold text-rose-700 bg-rose-100 px-2 py-0.5 rounded-full">
                      Urutan ke-{item.order}
                    </span>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Kontrol Cek Jawaban */}
      <div className="flex items-center justify-between pt-2">
        <button
          onClick={handleCheck}
          className="px-5 py-2.5 rounded-full bg-una-orange hover:bg-una-orange-hover text-white text-xs font-bold shadow-glow transition-all active:scale-95"
        >
          Periksa Urutan Garis Waktu
        </button>

        {isSubmitted && (
          <div className="flex items-center gap-1.5 text-xs font-bold">
            {isCorrect ? (
              <span className="text-emerald-700 flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" /> Hebat! 100% Kronologis Tepat!
              </span>
            ) : (
              <span className="text-rose-700">
                Ada urutan yang keliru. Coba atur kembali!
              </span>
            )}
          </div>
        )}
      </div>

      <div className="p-3 bg-peach/40 rounded-xl border border-subtle text-[11px] text-ink/80 flex items-center gap-2">
        <HelpCircle className="w-4 h-4 text-una-orange shrink-0" />
        <span>
          <strong>Mnemonik Hafalan:</strong> <em>"Lingga - Ren - Roem - KMB"</em> (Linggarjati 1946 → Renville 1948 → Roem-Roijen 1949 → KMB 1949).
        </span>
      </div>
    </div>
  );
}

