"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  Loader2,
  AlertCircle,
  Play,
  ShieldCheck,
  Clock,
  CheckCircle2,
  ExternalLink,
  Coffee,
  RotateCcw,
} from "lucide-react";
import { useUserStore } from "@/store/useUserStore";
import { getPassingGradeRule } from "@/lib/scoring";

export const dynamic = "force-dynamic";

function StartExamContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const packageId = searchParams.get("pkg") || "11111111-1111-1111-1111-111111111111";
  const subtestParam = searchParams.get("subtest");
  const modeParam = searchParams.get("mode");
  const { profile, user } = useUserStore();

  const [untimed, setUntimed] = useState(searchParams.get("untimed") === "true");
  const [starting, setStarting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const formation = profile?.target_formation || "UMUM";
  const rule = getPassingGradeRule(formation);
  const participantName =
    profile?.full_name || user?.user_metadata?.full_name || "Peserta Latihan";
  const isRetryWrong = modeParam === "retry-wrong";
  const isDrill = modeParam === "drill" || Boolean(subtestParam);

  const handleStartExam = async () => {
    setStarting(true);
    setError(null);

    const query = new URLSearchParams();
    if (subtestParam) query.set("subtest", subtestParam);
    if (modeParam) query.set("mode", modeParam);
    if (untimed) query.set("untimed", "true");
    const suffix = query.toString() ? `?${query.toString()}` : "";

    if (isRetryWrong) {
      router.replace(`/ujian/retry-wrong-${Date.now()}${suffix}`);
      return;
    }

    const fallbackSession = `demo-session-${packageId}-${formation}-${Date.now()}`;
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 3500);
      const res = await fetch("/api/exam/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ packageId, formation }),
        signal: controller.signal,
      });
      clearTimeout(timer);
      const data = await res.json().catch(() => null);
      const sid = res.ok && data?.session_id ? data.session_id : fallbackSession;
      router.replace(`/ujian/${sid}${suffix}`);
    } catch {
      router.replace(`/ujian/${fallbackSession}${suffix}`);
    }
  };

  return (
    <div className="min-h-screen bg-canvas flex flex-col items-center justify-center p-4 sm:p-6">
      <div className="max-w-xl w-full bg-surface rounded-hero p-6 sm:p-8 border border-subtle shadow-soft space-y-6">
        {/* Disclaimer Latihan Tidak Resmi */}
        <div className="flex items-center justify-between gap-2 px-3.5 py-2 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-900">
          <span className="font-bold">
            Simulasi Latihan Tidak Resmi (Bukan aplikasi resmi BKN/SSCASN)
          </span>
          <a
            href="https://sscasn.bkn.go.id/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-bold text-una-orange hover:underline shrink-0"
          >
            <span>SSCASN</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        {/* Step 1: Konfirmasi Data Peserta */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-zinc-900 text-white font-extrabold text-xs flex items-center justify-center">
              CAT
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-extrabold text-ink">
                {isRetryWrong
                  ? "Ulang Soal yang Salah"
                  : isDrill
                  ? `Drill Cepat ${subtestParam || "SKD"} (15 Soal)`
                  : "Konfirmasi Peserta & Petunjuk CAT"}
              </h1>
              <p className="text-xs text-muted">
                Acuan KepmenPAN-RB No. 674 Tahun 2026
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-canvas border border-subtle grid grid-cols-2 gap-3 text-xs">
            <div>
              <span className="text-muted block text-[11px]">Nama Peserta</span>
              <span className="font-bold text-ink">{participantName}</span>
            </div>
            <div>
              <span className="text-muted block text-[11px]">Formasi &amp; Ambang Batas</span>
              <span className="font-bold text-ink">{rule.label}</span>
            </div>
            <div>
              <span className="text-muted block text-[11px]">Jumlah Soal</span>
              <span className="font-mono font-bold text-ink">
                {isRetryWrong ? "Sesuai soal salah" : isDrill ? "15 Soal" : "110 Soal (30/35/45)"}
              </span>
            </div>
            <div>
              <span className="text-muted block text-[11px]">Durasi Ujian</span>
              <span className="font-mono font-bold text-ink">
                {untimed
                  ? "Tanpa Timer (Santai)"
                  : isDrill
                  ? "12 Menit"
                  : `${rule.durationMinutes} Menit`}
              </span>
            </div>
          </div>
        </div>

        {/* Step 2: Petunjuk Singkat CAT BKN */}
        <div className="space-y-2 text-xs text-ink/85">
          <h2 className="font-extrabold text-ink flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-una-orange" />
            <span>Petunjuk Pelaksanaan Simulasi</span>
          </h2>
          <ul className="space-y-1.5 list-disc pl-5 text-muted">
            <li>
              TWK &amp; TIU: benar <strong>+5</strong>, salah/kosong <strong>0</strong>. TKP: skala <strong>1–5</strong>, kosong <strong>0</strong>.
            </li>
            <li>
              Gunakan <strong>Simpan &amp; Lanjut</strong> untuk menyimpan jawaban, <strong>Lewatkan</strong> untuk melompati soal, atau klik kotak nomor 1–110 kapan saja.
            </li>
            <li>
              Waktu ujian ditentukan server; jawaban otomatis terkirim saat waktu habis dan tetap aman jika koneksi terputus sementara.
            </li>
          </ul>
        </div>

        {/* Toggle Mode Santai Tanpa Timer (P1) */}
        <label className="flex items-center justify-between p-3.5 rounded-2xl bg-canvas border border-subtle cursor-pointer">
          <div className="flex items-center gap-2.5">
            <Coffee className="w-4 h-4 text-una-orange shrink-0" />
            <div>
              <span className="block text-xs font-bold text-ink">Mode Latihan Tanpa Timer</span>
              <span className="text-[11px] text-muted">
                Cocok untuk memahami konsep perlahan tanpa tekanan waktu
              </span>
            </div>
          </div>
          <input
            type="checkbox"
            checked={untimed}
            onChange={(e) => setUntimed(e.target.checked)}
            className="w-4 h-4 accent-una-orange"
          />
        </label>

        {error && (
          <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
          <Link
            href="/tryout"
            className="sm:w-1/3 py-3 rounded-full bg-subtle text-ink font-bold text-xs text-center hover:bg-zinc-200 transition-colors"
          >
            Batal
          </Link>
          <button
            type="button"
            onClick={handleStartExam}
            disabled={starting}
            className="sm:flex-1 py-3 rounded-full bg-una-orange hover:bg-una-orange-hover text-white font-extrabold text-sm shadow-glow transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {starting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Menyiapkan Lembar Soal...</span>
              </>
            ) : isRetryWrong ? (
              <>
                <RotateCcw className="w-4 h-4" />
                <span>Mulai Ulang Soal Salah</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current" />
                <span>Mulai Ujian Sekarang</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function StartExamPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-canvas flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-una-orange" />
        </div>
      }
    >
      <StartExamContent />
    </Suspense>
  );
}
