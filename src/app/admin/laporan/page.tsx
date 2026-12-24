"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Flag, CheckCircle2, XCircle } from "lucide-react";

interface ReportItem {
  id: string;
  target: string;
  reason: string;
  note: string;
  status?: "open" | "resolved" | "rejected";
  createdAt: string;
}

export default function AdminLaporanPage() {
  const [reports, setReports] = useState<ReportItem[]>([]);

  useEffect(() => {
    try {
      const raw = JSON.parse(localStorage.getItem("unacpns_content_reports") || "[]");
      if (Array.isArray(raw)) {
        setReports(raw.map((r: any) => ({ ...r, status: r.status || "open" })));
      }
    } catch {
      setReports([]);
    }
  }, []);

  const updateStatus = (id: string, status: "resolved" | "rejected") => {
    const updated = reports.map((r) => (r.id === id ? { ...r, status } : r));
    setReports(updated);
    try {
      localStorage.setItem("unacpns_content_reports", JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="pb-4 border-b border-zinc-200">
          <h1 className="text-xl font-extrabold flex items-center gap-2">
            <Flag className="w-5 h-5 text-una-orange" />
            <span>Laporan Kesalahan Konten Peserta</span>
          </h1>
          <p className="text-xs text-zinc-500 mt-0.5">
            Antrean laporan typo, pasal, atau kunci jawaban dari peserta (SLA tindak lanjut 3 hari kerja).
          </p>
        </div>

        {reports.length === 0 ? (
          <div className="p-10 bg-white rounded-xl border border-zinc-200 text-center text-xs text-zinc-500">
            Belum ada laporan kesalahan konten yang masuk.
          </div>
        ) : (
          <div className="space-y-3">
            {reports.map((r) => (
              <div
                key={r.id}
                className="p-4 bg-white rounded-xl border border-zinc-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-zinc-100 font-mono text-[10px] font-bold">
                      {r.target}
                    </span>
                    <span className="text-xs font-bold text-rose-700">{r.reason}</span>
                    <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900">
                      {r.status}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-700">{r.note}</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <Link
                    href={`/admin/materi/${encodeURIComponent(r.target)}/review`}
                    className="px-3 py-1.5 rounded-lg bg-zinc-900 text-white text-[11px] font-bold"
                  >
                    Buka di Review
                  </Link>
                  <button
                    onClick={() => updateStatus(r.id, "resolved")}
                    className="p-1.5 rounded-lg bg-emerald-100 text-emerald-700 hover:bg-emerald-200"
                    title="Tandai Selesai"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => updateStatus(r.id, "rejected")}
                    className="p-1.5 rounded-lg bg-rose-100 text-rose-700 hover:bg-rose-200"
                    title="Tolak Laporan"
                  >
                    <XCircle className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
