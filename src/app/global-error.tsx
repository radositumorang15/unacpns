"use client";

import { useEffect } from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("UnaCPNS Global Error:", error);

    // Auto-recover 1x jika terjadi ChunkLoadError (misal saat tab lama bertemu deploy baru)
    const msg = error?.message || "";
    const isChunkError =
      error?.name === "ChunkLoadError" ||
      msg.includes("Loading chunk") ||
      msg.includes("Failed to load chunk") ||
      msg.includes("dynamically imported module");

    if (isChunkError && typeof window !== "undefined") {
      const reloaded = sessionStorage.getItem("unacpns_chunk_reloaded");
      if (!reloaded) {
        sessionStorage.setItem("unacpns_chunk_reloaded", "1");
        window.location.reload();
      }
    }
  }, [error]);

  return (
    <html lang="id">
      <body className="min-h-screen bg-zinc-50 flex items-center justify-center p-4 font-sans">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-zinc-200 shadow-xl text-center space-y-5">
          <div className="w-16 h-16 rounded-2xl bg-rose-100 text-rose-700 flex items-center justify-center mx-auto">
            <AlertTriangle className="w-8 h-8" />
          </div>

          <div className="space-y-1.5">
            <h2 className="text-lg font-extrabold text-zinc-900">
              Sistem Sedang Mengalami Kendala
            </h2>
            <p className="text-xs text-zinc-500 leading-relaxed">
              Koneksi atau sesi render sistem mengalami gangguan. Anda dapat memuat ulang halaman ini.
            </p>
            {error?.message && (
              <p className="mt-2 p-2.5 rounded-xl bg-zinc-100 text-[11px] font-mono text-zinc-600 break-words">
                {error.message}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-2 pt-2">
            <button
              type="button"
              onClick={() => {
                if (typeof window !== "undefined") {
                  window.location.reload();
                } else {
                  reset();
                }
              }}
              className="w-full py-2.5 px-4 rounded-xl bg-zinc-900 hover:bg-black text-white text-xs font-bold flex items-center justify-center gap-2 transition-all active:scale-95"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Muat Ulang Halaman</span>
            </button>

            <a
              href="/tryout"
              className="w-full py-2.5 px-4 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold flex items-center justify-center gap-2 transition-all active:scale-95 text-center"
            >
              Buka Halaman Tryout
            </a>
          </div>
        </div>
      </body>
    </html>
  );
}
