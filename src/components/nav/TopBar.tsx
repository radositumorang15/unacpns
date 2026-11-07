"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGrid, Crown, Bell, Settings } from "lucide-react";

export function TopBar() {
  const pathname = usePathname();

  if (pathname.startsWith("/ujian") || pathname === "/welcome" || pathname.startsWith("/admin")) {
    return null;
  }

  const isProfile = pathname.startsWith("/profile");
  const isLibrary = pathname.startsWith("/library");

  return (
    <header className="sticky top-0 z-40 flex items-center justify-between w-full px-4 py-3 bg-canvas/80 backdrop-blur-md">
      <Link
        href="/dashboard"
        className="flex items-center justify-center w-11 h-11 bg-surface rounded-control border border-subtle text-ink shadow-soft hover:bg-subtle transition-colors"
        aria-label="Menu navigasi"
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
          <Link
            href="/profile"
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-una-gold text-[#1E1E24] font-semibold text-xs shadow-soft hover:brightness-95 transition-all"
          >
            <Crown className="w-4 h-4 fill-current" />
            <span>Subscribe</span>
          </Link>
        )}
      </div>
    </header>
  );
}

