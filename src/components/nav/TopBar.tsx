"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGrid, Crown, Bell, Settings } from "lucide-react";
import { useNavStore } from "@/store/useNavStore";

export function TopBar() {
  const pathname = usePathname();
  const { toggleMobileSidebar } = useNavStore();

  if (pathname.startsWith("/ujian") || pathname === "/welcome" || pathname.startsWith("/admin")) {
    return null;
  }

  const isProfile = pathname.startsWith("/profile");
  const isLibrary = pathname.startsWith("/library");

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

      <div className="flex items-center gap-2">
        {isProfile ? (
          <button 
            className="flex items-center justify-center w-11 h-11 bg-surface rounded-control border border-subtle text-ink shadow-soft hover:bg-subtle transition-colors"
            aria-label="Pengaturan Profil"
          >
            <Settings className="w-5 h-5 text-muted" />
          </button>
        ) : isLibrary ? (
          <button 
            className="flex items-center justify-center w-11 h-11 bg-surface rounded-control border border-subtle text-ink shadow-soft hover:bg-subtle transition-colors"
            aria-label="Notifikasi"
          >
            <Bell className="w-5 h-5 text-muted" />
          </button>
        ) : (
          <button 
            onClick={() => alert("Platform UnaCPNS 100% Gratis untuk seluruh pejuang NIP Indonesia.")}
            className="flex items-center justify-center w-11 h-11 bg-surface rounded-control border border-subtle text-ink shadow-soft hover:bg-subtle transition-colors"
            aria-label="Notifikasi"
            title="Akses Penuh Gratis"
          >
            <Bell className="w-5 h-5 text-muted" />
          </button>
        )}
      </div>
    </header>
  );
}

