"use client";

import { useState } from "react";
import { DollarSign, AlertTriangle, Cpu } from "lucide-react";

export default function AdminBiayaAiPage() {
  const [monthlyBudget, setMonthlyBudget] = useState(50);
  const currentSpend = 12.45;
  const pct = Math.min(100, Math.round((currentSpend / Math.max(1, monthlyBudget)) * 100));

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="pb-4 border-b border-zinc-200">
          <h1 className="text-xl font-extrabold flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-una-orange" />
            <span>Pemantauan Token &amp; Biaya Gemini AI</span>
          </h1>
          <p className="text-xs text-zinc-500 mt-0.5">
            Kontrol anggaran bulanan dengan peringatan 80% dan penghentian otomatis job non-kritis di 100% (PRD §17.5).
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 bg-white rounded-xl border border-zinc-200 shadow-sm">
            <span className="text-xs font-semibold text-zinc-500">Biaya Bulan Ini</span>
            <p className="text-2xl font-mono font-extrabold text-zinc-900 mt-1">
              ${currentSpend.toFixed(2)}
            </p>
            <div className="w-full h-2 bg-zinc-100 rounded-full mt-3 overflow-hidden">
              <div
                className={`h-full rounded-full ${pct >= 80 ? "bg-rose-500" : "bg-una-orange"}`}
                style={{ width: `${pct}%` }}
              />
            </div>
            <span className="text-[11px] text-zinc-500 mt-1 block">{pct}% dari anggaran bulanan</span>
          </div>

          <div className="p-5 bg-white rounded-xl border border-zinc-200 shadow-sm">
            <span className="text-xs font-semibold text-zinc-500">Batas Anggaran Bulanan (USD)</span>
            <input
              type="number"
              min={5}
              value={monthlyBudget}
              onChange={(e) => setMonthlyBudget(Number(e.target.value) || 50)}
              className="mt-2 w-full h-10 px-3 rounded-lg border border-zinc-200 font-mono font-bold text-sm"
            />
          </div>

          <div className="p-5 bg-white rounded-xl border border-zinc-200 shadow-sm">
            <span className="text-xs font-semibold text-zinc-500 flex items-center gap-1">
              <Cpu className="w-3.5 h-3.5 text-una-orange" /> Model Aktif
            </span>
            <p className="text-sm font-mono font-bold text-zinc-900 mt-2">
              gemini-3.1-flash-lite
            </p>
            <span className="text-[11px] text-emerald-700 font-semibold block mt-1">
              Status: Aman (&lt; 80% batas peringatan)
            </span>
          </div>
        </div>

        {pct >= 80 && (
          <div className="p-4 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 text-xs font-bold flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" />
            <span>Peringatan: Penggunaan biaya AI telah mencapai {pct}% dari anggaran bulanan!</span>
          </div>
        )}
      </div>
    </div>
  );
}
