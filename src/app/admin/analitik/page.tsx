"use client";

import { Activity, AlertTriangle, CheckCircle2 } from "lucide-react";

const ANALYTICS_ITEMS = [
  { no: 14, subtest: "TWK", topic: "Pilar Negara", correctPct: 8, disc: 0.12, flag: "Terlalu Sulit (<10%)" },
  { no: 39, subtest: "TIU", topic: "Deret Bertingkat", correctPct: 64, disc: 0.48, flag: "Ideal" },
  { no: 52, subtest: "TIU", topic: "Figural Rotasi", correctPct: 42, disc: 0.51, flag: "Ideal" },
  { no: 71, subtest: "TKP", topic: "Pelayanan Publik", correctPct: 97, disc: 0.08, flag: "Terlalu Mudah (>95%)" },
];

export default function AdminAnalitikPage() {
  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="pb-4 border-b border-zinc-200">
          <h1 className="text-xl font-extrabold flex items-center gap-2">
            <Activity className="w-5 h-5 text-una-orange" />
            <span>Analitik Butir Soal (Item Analysis)</span>
          </h1>
          <p className="text-xs text-zinc-500 mt-0.5">
            Deteksi otomatis soal bermasalah dengan tingkat benar &lt; 10% atau &gt; 95% dan daya beda rendah (PRD §6.1).
          </p>
        </div>

        <div className="bg-white rounded-xl border border-zinc-200 shadow-sm overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-zinc-100/80 text-zinc-600 uppercase text-[11px] font-bold">
              <tr>
                <th className="px-4 py-3">No. Soal</th>
                <th className="px-4 py-3">Subtes</th>
                <th className="px-4 py-3">Topik</th>
                <th className="px-4 py-3">Tingkat Benar</th>
                <th className="px-4 py-3">Daya Beda</th>
                <th className="px-4 py-3">Status Kualitas</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200">
              {ANALYTICS_ITEMS.map((item) => {
                const isFlagged = item.correctPct < 10 || item.correctPct > 95;
                return (
                  <tr key={item.no} className="hover:bg-zinc-50">
                    <td className="px-4 py-3 font-mono font-bold">#{item.no}</td>
                    <td className="px-4 py-3 font-bold">{item.subtest}</td>
                    <td className="px-4 py-3">{item.topic}</td>
                    <td className="px-4 py-3 font-mono font-bold">{item.correctPct}%</td>
                    <td className="px-4 py-3 font-mono">{item.disc.toFixed(2)}</td>
                    <td className="px-4 py-3">
                      {isFlagged ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 font-bold text-[10px]">
                          <AlertTriangle className="w-3 h-3" /> {item.flag}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                          <CheckCircle2 className="w-3 h-3" /> {item.flag}
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
