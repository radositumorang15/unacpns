"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RefreshCw, Home, Play } from "lucide-react";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("UnaCPNS App Error Boundary:", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-zinc-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl p-6 sm:p-8 border border-zinc-200 shadow-xl text-center space-y-5">
        <div className="w-16 h-16 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto shadow-inner">
          <AlertTriangle className="w-8 h-8" />
        </div>

        <div className="space-y-1.5">
          <h2 className="text-lg font-extrabold text-zinc-900">
            Terjadi Kendala Memuat Halaman
          </h2>
          <p className="text-xs text-zinc-500 leading-relaxed">
            Sesi atau rute yang Anda akses mengalami kendala jaringan atau sinkronisasi sementara. Silakan coba muat ulang atau masuk ke lembar ujian simulasi.
          </p>
        </div>

        {error?.message && (
          <div className="p-3 bg-zinc-100 rounded-xl text-left text-[11px] font-mono text-zinc-600 break-all border border-zinc-200">
            {error.message}
          </div>
        )}

        <div className="flex flex-col sm:flex-row items-center gap-2 pt-2">
          <button
            type="button"
            onClick={() => reset()}
            className="w-full py-2.5 px-4 rounded-xl bg-zinc-900 hover:bg-black text-white text-xs font-bold flex items-center justify-center gap-2 transition-all active:scale-95"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Coba Lagi</span>
          </button>

          <Link
            href="/tryout"
            className="w-full py-2.5 px-4 rounded-xl bg-una-orange hover:bg-una-orange-hover text-white text-xs font-bold flex items-center justify-center gap-2 transition-all active:scale-95 shadow-md"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Kembali ke Tryout</span>
          </Link>
        </div>

        <div className="pt-2 border-t border-zinc-100">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 text-xs text-zinc-500 hover:text-zinc-800 font-semibold transition-colors"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Kembali ke Dashboard Utama</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

