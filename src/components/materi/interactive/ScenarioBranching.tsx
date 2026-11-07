"use client";

import { useState } from "react";
import { Sparkles, CheckCircle2, AlertCircle } from "lucide-react";

interface ScenarioOption {
  key: string;
  action: string;
  score: number;
  why: string;
  badge: string;
}

const DEFAULT_OPTIONS: ScenarioOption[] = [
  {
    key: "A",
    action:
      "Menenangkan warga dengan santun, meminta maaf atas ketidaknyamanan, menjelaskan kekurangan dokumen sesuai SOP, dan membimbing pengisian form kelengkapan.",
    score: 5,
    why: "Mencakup seluruh 4 pilar ASN unggul: Empati + Santun + Taat Aturan SOP + Solusi Tuntas.",
    badge: "Skor Maksimal (5 Poin)",
  },
  {
    key: "B",
    action:
      "Menjelaskan persyaratan dokumen sesuai SOP dengan tegas, lalu meminta warga melengkapi sebelum kembali mengantre.",
    score: 4,
    why: "Sesuai prosedur, namun minim empati dan tidak memberikan bimbingan langsung kepada warga yang kebingungan.",
    badge: "Skor Baik (4 Poin)",
  },
  {
    key: "C",
    action: "Mengarahkan warga ke meja petugas loket informasi di belakang.",
    score: 3,
    why: "Kurang inisiatif; melempar urusan ke orang lain tanpa menuntaskan masalah saat berada di hadapan warga.",
    badge: "Skor Cukup (3 Poin)",
  },
  {
    key: "D",
    action: "Mendiamkan warga hingga emosinya mereda dengan sendirinya.",
    score: 2,
    why: "Pasif dan menunjukkan sikap tidak peduli pada waktu serta kepentingan masyarakat.",
    badge: "Skor Rendah (2 Poin)",
  },
  {
    key: "E",
    action: "Menegur balik warga tersebut karena membuat kegaduhan di ruang publik.",
    score: 1,
    why: "Emosional, tidak profesional, dan memperburuk citra institusi pelayanan publik.",
    badge: "Skor Terburuk (1 Poin)",
  },
];

export function ScenarioBranching() {
  const [selectedKey, setSelectedKey] = useState<string | null>(null);

  const selectedOpt = DEFAULT_OPTIONS.find((o) => o.key === selectedKey);

  return (
    <div className="p-5 rounded-2xl bg-surface border border-subtle shadow-soft space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[11px] font-bold text-una-orange tracking-wider uppercase flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" /> Skenario Bercabang IB-06
          </span>
          <h4 className="text-sm sm:text-base font-extrabold text-ink mt-0.5">
            Simulasi Pengambilan Keputusan ASN: Komplain Pelayanan Publik
          </h4>
        </div>
      </div>

      {/* Cerita Kasus */}
      <div className="p-4 rounded-xl bg-peach/40 border border-subtle text-xs sm:text-sm text-ink leading-relaxed">
        <span className="font-extrabold text-una-orange block mb-1">
          📌 Kasus Lapangan:
        </span>
        Seorang warga lanjut usia datang dengan nada marah dan suara keras karena berkas permohonan santunan kesejahteraannya ditolak oleh sistem verifikasi akibat kurangnya satu lembar surat keterangan domisili. Antrean warga lain mulai terhenti dan situasi menjadi tegang. Apa tindakan Anda sebagai petugas loket?
      </div>

      <p className="text-xs text-muted font-medium">
        Pilih tindakan yang akan Anda ambil untuk melihat evaluasi skor bobot 1–5:
      </p>

      {/* Pilihan Tindakan */}
      <div className="space-y-2">
        {DEFAULT_OPTIONS.map((opt) => {
          const isSelected = selectedKey === opt.key;
          return (
            <div
              key={opt.key}
              onClick={() => setSelectedKey(opt.key)}
              className={`p-3 rounded-xl border cursor-pointer transition-all text-xs flex items-start gap-3 select-none ${
                isSelected
                  ? opt.score === 5
                    ? "border-emerald-400 bg-emerald-50/70 text-emerald-950 ring-2 ring-emerald-200"
                    : opt.score >= 3
                    ? "border-amber-300 bg-amber-50/70 text-amber-950"
                    : "border-rose-300 bg-rose-50/70 text-rose-950"
                  : "border-subtle bg-canvas hover:border-una-orange/40 text-ink"
              }`}
            >
              <span
                className={`w-6 h-6 rounded-full font-mono font-bold flex items-center justify-center shrink-0 text-xs ${
                  isSelected
                    ? "bg-una-orange text-white"
                    : "bg-surface border border-subtle text-ink"
                }`}
              >
                {opt.key}
              </span>
              <div className="flex-1">
                <p className="font-medium leading-relaxed">{opt.action}</p>
                {isSelected && (
                  <div className="mt-2 pt-2 border-t border-black/10 flex items-center justify-between">
                    <span
                      className={`text-[11px] font-extrabold px-2 py-0.5 rounded-full ${
                        opt.score === 5
                          ? "bg-emerald-200 text-emerald-900"
                          : opt.score >= 3
                          ? "bg-amber-200 text-amber-900"
                          : "bg-rose-200 text-rose-900"
                      }`}
                    >
                      Skor Bobot: {opt.score} dari 5
                    </span>
                    <span className="text-[11px] text-muted">{opt.badge}</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Penjelasan Logika Skor */}
      {selectedOpt && (
        <div className="p-3.5 rounded-xl bg-surface border border-subtle text-xs space-y-1 shadow-sm">
          <span className="font-extrabold text-ink block">
            💡 Alasan Penilaian Asesor BKN:
          </span>
          <p className="text-muted leading-relaxed">{selectedOpt.why}</p>
        </div>
      )}
    </div>
  );
}

