"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGrid, Bell, Settings, CheckCircle2, Sparkles, X } from "lucide-react";
import { useNavStore } from "@/store/useNavStore";
import { useIsInsideAppShell } from "@/components/nav/AppShell";

export function TopBar({ fromShell = false }: { fromShell?: boolean }) {
  const pathname = usePathname();
  const insideShell = useIsInsideAppShell();
  const { toggleMobileSidebar } = useNavStore();
  const [showNotif, setShowNotif] = useState(false);

  if (insideShell && !fromShell) {
    return null;
  }

  if (pathname.startsWith("/ujian") || pathname === "/welcome" || pathname.startsWith("/admin")) {
    return null;
  }

  const isProfile = pathname.startsWith("/profile");

  return (
    <header className="sticky top-0 z-40 flex items-center justify-between w-full px-4 py-3 bg-canvas/80 backdrop-blur-md">
      {/* Mobile Menu Toggle Button */}
      <button
        type="button"
        onClick={toggleMobileSidebar}
        className="flex lg:hidden items-center justify-center w-11 h-11 bg-surface rounded-control border border-subtle text-ink shadow-soft hover:bg-subtle active:scale-95 transition-all"
        aria-label="Buka menu navigasi samping"
      >
        <LayoutGrid className="w-5 h-5 text-ink/80 stroke-[1.8]" />
      </button>

      {/* Desktop Dashboard Link */}
      <Link
        href="/dashboard"
        className="hidden lg:flex items-center justify-center w-11 h-11 bg-surface rounded-control border border-subtle text-ink shadow-soft hover:bg-subtle transition-colors"
        aria-label="Dashboard"
      >
        <LayoutGrid className="w-5 h-5 text-ink/80 stroke-[1.8]" />
      </Link>

      <div className="relative flex items-center gap-2">
        {isProfile ? (
          <Link
            href="/onboarding"
            className="flex items-center justify-center w-11 h-11 bg-surface rounded-control border border-subtle text-ink shadow-soft hover:bg-subtle transition-colors"
            aria-label="Ubah Target Formasi & Pengaturan"
            title="Ubah Target Formasi & Instansi"
          >
            <Settings className="w-5 h-5 text-muted" />
          </Link>
        ) : (
          <button
            type="button"
            onClick={() => setShowNotif((v) => !v)}
            className="relative flex items-center justify-center w-11 h-11 bg-surface rounded-control border border-subtle text-ink shadow-soft hover:bg-subtle transition-colors"
            aria-label="Notifikasi"
            title="Notifikasi Belajar"
          >
            <Bell className="w-5 h-5 text-muted" />
            <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-una-orange" />
          </button>
        )}

        {showNotif && (
          <div className="absolute right-0 top-13 w-72 sm:w-80 bg-surface rounded-2xl border border-subtle shadow-dock p-4 z-50 space-y-3">
            <div className="flex items-center justify-between border-b border-subtle pb-2">
              <span className="text-xs font-extrabold text-ink">Notifikasi Belajar</span>
              <button
                type="button"
                onClick={() => setShowNotif(false)}
                className="text-muted hover:text-ink"
                aria-label="Tutup notifikasi"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-2.5 text-xs">
              <Link
                href="/tryout"
                onClick={() => setShowNotif(false)}
                className="flex items-start gap-2.5 p-2.5 rounded-xl bg-canvas hover:bg-subtle transition-colors"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-ink">10 Paket Tryout CAT Tersedia</p>
                  <p className="text-muted text-[11px]">Akses penuh 100% gratis dengan evaluasi KepmenPAN-RB.</p>
                </div>
              </Link>
              <Link
                href="/rencana-belajar"
                onClick={() => setShowNotif(false)}
                className="flex items-start gap-2.5 p-2.5 rounded-xl bg-canvas hover:bg-subtle transition-colors"
              >
                <Sparkles className="w-4 h-4 text-una-orange shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-ink">Cek Target Harianmu</p>
                  <p className="text-muted text-[11px]">Selesaikan target bab &amp; flashcard hari ini.</p>
                </div>
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
