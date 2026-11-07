"use client";

import { useState } from "react";
import { Sparkles, CheckCircle2, AlertTriangle, ArrowRight } from "lucide-react";

export function VennLab() {
  const [activeCase, setActiveCase] = useState<"semua_sebagian" | "tiga_lingkaran">("semua_sebagian");
  const [selectedHypothesis, setSelectedHypothesis] = useState<string | null>(null);

  return (
    <div className="p-5 rounded-2xl bg-surface border border-subtle shadow-soft space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[11px] font-bold text-una-orange tracking-wider uppercase flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" /> Laboratorium Interaktif IB-11
          </span>
          <h4 className="text-sm sm:text-base font-extrabold text-ink mt-0.5">
            Venn Lab: Pengujian Silogisme Kuantor (Semua vs Sebagian)
          </h4>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => {
            setActiveCase("semua_sebagian");
            setSelectedHypothesis(null);
          }}
          className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
            activeCase === "semua_sebagian"
              ? "bg-una-orange text-white shadow-sm"
              : "bg-subtle text-muted hover:text-ink"
          }`}
        >
          Kasus 1: Semua ASN adalah WNI & Sebagian ASN adalah Guru
        </button>
      </div>

      {/* Visual Interaktif Diagram Venn Menggunakan SVG Murni */}
      <div className="flex flex-col md:flex-row items-center gap-6 p-4 bg-canvas rounded-2xl border border-subtle">
        <div className="relative w-64 h-48 flex items-center justify-center shrink-0">
          <svg viewBox="0 0 260 200" className="w-full h-full select-none">
            {/* Lingkaran Luar: WNI (Himpunan Semesta Besar) */}
            <circle
              cx="110"
              cy="100"
              r="85"
              fill="rgba(46, 125, 50, 0.12)"
              stroke="#2E7D32"
              strokeWidth="2"
            />
            <text x="50" y="35" fill="#2E7D32" fontSize="11" fontWeight="bold">
              WNI (Semua)
            </text>

            {/* Lingkaran Dalam: ASN (Subset penuh dari WNI) */}
            <circle
              cx="95"
              cy="110"
              r="48"
              fill="rgba(255, 107, 0, 0.2)"
              stroke="#FF6B00"
              strokeWidth="2"
            />
            <text x="75" y="105" fill="#C2410C" fontSize="10" fontWeight="bold">
              ASN
            </text>

            {/* Lingkaran Beririsan: Guru */}
            <circle
              cx="170"
              cy="110"
              r="48"
              fill="rgba(33, 150, 243, 0.18)"
              stroke="#1976D2"
              strokeWidth="2"
            />
            <text x="175" y="110" fill="#1565C0" fontSize="10" fontWeight="bold">
              Guru
            </text>

            {/* Titik Irisan: ASN yang Guru */}
            <circle cx="130" cy="110" r="4" fill="#E65100" />
            <text x="122" y="130" fill="#333" fontSize="8" fontWeight="bold">
              Irisan
            </text>
          </svg>
        </div>

        {/* Panel Penarikan Kesimpulan */}
        <div className="flex-1 space-y-3">
          <div className="p-3 bg-surface rounded-xl border border-subtle text-xs space-y-1">
            <p className="font-bold text-ink">Premis Terpasang:</p>
            <p className="text-muted font-mono">1. Semua ASN adalah WNI.</p>
            <p className="text-muted font-mono">2. Sebagian ASN adalah guru.</p>
          </div>

          <span className="text-xs font-bold text-ink block">
            Uji hipotesis mana yang PASTI BENAR secara logika:
          </span>

          <div className="space-y-1.5">
            {[
              {
                id: "A",
                text: "Semua guru adalah WNI",
                isCorrect: false,
                reason:
                  "Salah! Sebagian guru bisa saja WNA (ada lingkaran guru di luar lingkaran WNI).",
              },
              {
                id: "B",
                text: "Sebagian guru adalah WNI",
                isCorrect: true,
                reason:
                  "PASTI BENAR! Guru yang berstatus ASN dipastikan 100% adalah WNI karena ASN ada di dalam WNI.",
              },
              {
                id: "C",
                text: "Semua WNI adalah ASN",
                isCorrect: false,
                reason:
                  "Salah! Hubungan terbalik. Ada WNI di luar lingkaran ASN.",
              },
            ].map((hypo) => {
              const isSelected = selectedHypothesis === hypo.id;
              return (
                <div
                  key={hypo.id}
                  onClick={() => setSelectedHypothesis(hypo.id)}
                  className={`p-2.5 rounded-xl border cursor-pointer transition-all text-xs flex items-center justify-between ${
                    isSelected
                      ? hypo.isCorrect
                        ? "border-emerald-400 bg-emerald-50 text-emerald-900"
                        : "border-rose-400 bg-rose-50 text-rose-900"
                      : "border-subtle bg-surface hover:bg-subtle text-ink"
                  }`}
                >
                  <span className="font-medium">{hypo.text}</span>
                  {isSelected && (
                    <span className="font-bold text-[11px] shrink-0">
                      {hypo.isCorrect ? "✓ Valid (Pasti)" : "✗ Falasi"}
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {selectedHypothesis && (
            <div className="p-3 rounded-xl bg-peach/50 border border-una-orange/30 text-[11px] text-ink leading-relaxed">
              {[
                {
                  id: "A",
                  reason:
                    "Jebakan kuantor: Premis hanya menyebut sebagian ASN adalah guru, kita tidak bisa menyimpulkan SEMUA guru.",
                },
                {
                  id: "B",
                  reason:
                    "HUKUM EMAS SILOGISME: Jika salah satu premis menggunakan kata 'SEBAGIAN', maka kesimpulan yang sah WAJIB menggunakan kata 'SEBAGIAN'.",
                },
                {
                  id: "C",
                  reason:
                    "Jebakan pembalikan subjek: Himpunan ASN berada di dalam WNI, bukan sebaliknya.",
                },
              ].find((h) => h.id === selectedHypothesis)?.reason}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

