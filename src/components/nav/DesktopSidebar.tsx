"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Home,
  Compass,
  BookMarked,
  User,
  Sparkles,
  Trophy,
  LogOut,
  X,
  CalendarDays,
  Camera,
  Award,
  Gamepad2,
} from "lucide-react";
import { useUserStore } from "@/store/useUserStore";
import { useNavStore } from "@/store/useNavStore";
import { LogoutDialog } from "@/components/ui/LogoutDialog";
import { useIsInsideAppShell } from "@/components/nav/AppShell";

export function DesktopSidebar({ fromShell = false }: { fromShell?: boolean }) {
  const pathname = usePathname();
  const insideShell = useIsInsideAppShell();
  const { profile, user, fetchUser } = useUserStore();
  const { isMobileSidebarOpen, closeMobileSidebar } = useNavStore();
  const [isLogoutDialogOpen, setIsLogoutDialogOpen] = useState(false);

  useEffect(() => {
    if (!insideShell || fromShell) {
      fetchUser();
    }
  }, [fetchUser, insideShell, fromShell]);

  // Tutup drawer mobile secara otomatis saat berpindah rute
  useEffect(() => {
    closeMobileSidebar();
  }, [pathname, closeMobileSidebar]);

  if (insideShell && !fromShell) {
    return null;
  }

  if (
    pathname.startsWith("/ujian") ||
    pathname === "/welcome" ||
    pathname.startsWith("/admin")
  ) {
    return null;
  }

  const navLinks = [
    { label: "Dashboard", href: "/dashboard", icon: Home },
    { label: "Tryout CAT", href: "/tryout", icon: Award },
    { label: "Mode Seru", href: "/mode-seru", icon: Gamepad2 },
    { label: "Materi & Topik", href: "/materi", icon: Compass },
    { label: "Koleksi Saya", href: "/library", icon: BookMarked },
    { label: "Leaderboard", href: "/leaderboard", icon: Trophy },
    { label: "Rencana Belajar", href: "/rencana-belajar", icon: CalendarDays },
    { label: "Scan Soal AI", href: "/scanner", icon: Camera },
    { label: "Profil Pejuang", href: "/profile", icon: User },
  ];

  const displayName =
    profile?.full_name || user?.user_metadata?.full_name || "Pejuang NIP";
  const displayFormation = profile?.target_formation || "UMUM";

  const getInitials = (name?: string) => {
    if (!name) return "PN";
    const parts = name.trim().split(" ");
    if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  };

  const renderContent = (isMobile = false) => (
    <div className="flex flex-col justify-between h-full min-h-0">
      <div>
        {/* Brand Logo & Mobile Close Button */}
        <div className="flex items-center justify-between mb-6">
          <Link
            href="/dashboard"
            onClick={isMobile ? closeMobileSidebar : undefined}
            className="flex items-center gap-2.5"
          >
            <div className="w-10 h-10 rounded-xl bg-una-orange flex items-center justify-center text-white font-extrabold text-xl shadow-glow">
              U
            </div>
            <div>
              <h1 className="font-extrabold text-xl tracking-tight text-ink">
                Una<span className="text-una-orange">CPNS</span>
              </h1>
              <p className="text-[11px] text-muted -mt-1 font-medium">
                Bimbel CAT Berbasis AI
              </p>
            </div>
          </Link>

          {isMobile && (
            <button
              type="button"
              onClick={closeMobileSidebar}
              className="p-2 rounded-xl text-muted hover:text-ink hover:bg-subtle/60 transition-colors"
              aria-label="Tutup menu"
            >
              <X className="w-5 h-5 stroke-[2]" />
            </button>
          )}
        </div>

        {/* CTA Tanya UnaBot */}
        <Link
          href="/ai-tutor"
          onClick={isMobile ? closeMobileSidebar : undefined}
          className="flex items-center justify-center gap-2 w-full py-3 px-4 mb-5 rounded-full bg-una-orange text-white font-semibold text-sm shadow-glow hover:bg-una-orange-hover transition-all active:scale-98"
        >
          <Sparkles className="w-4 h-4" />
          <span>Tanya UnaBot AI</span>
        </Link>

        {/* Navigation Links */}
        <nav className="space-y-1" aria-label="Menu Samping">
          {navLinks.map((link) => {
            const isActive =
              pathname === link.href ||
              (link.href !== "/dashboard" && pathname.startsWith(link.href));
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={isMobile ? closeMobileSidebar : undefined}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-una-orange-soft text-una-orange font-bold"
                    : "text-muted hover:text-ink hover:bg-canvas"
                }`}
              >
                <Icon className="w-4 h-4 stroke-[2]" />
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="space-y-3 pt-4 border-t border-subtle mt-4">
        {/* User Profile Mini Bar Terhubung Akun */}
        <div className="flex items-center justify-between p-2 rounded-2xl bg-canvas hover:bg-subtle/50 transition-colors border border-subtle">
          <Link
            href="/profile"
            onClick={isMobile ? closeMobileSidebar : undefined}
            className="flex items-center gap-2.5 min-w-0 flex-1 group"
          >
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-amber-400 to-orange-500 p-0.5 shadow-sm shrink-0">
              <div className="w-full h-full rounded-full bg-white flex items-center justify-center font-bold text-xs text-una-orange group-hover:scale-105 transition-transform">
                {getInitials(displayName)}
              </div>
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-ink truncate">{displayName}</p>
              <p className="text-[10px] text-muted truncate">
                Formasi {displayFormation}
              </p>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => {
              if (isMobile) closeMobileSidebar();
              setIsLogoutDialogOpen(true);
            }}
            className="p-1.5 rounded-xl text-muted hover:text-rose-600 hover:bg-rose-50 transition-colors shrink-0"
            title="Keluar dari Akun"
            aria-label="Keluar dari Akun"
          >
            <LogOut className="w-4 h-4 stroke-[2]" />
          </button>
        </div>

        {/* Kartu Status Akses Penuh Gratis */}
        <div className="p-3.5 rounded-card bg-peach/80 border border-subtle shadow-soft">
          <div className="flex items-center gap-2 mb-1">
            <div className="relative w-6 h-6 shrink-0">
              <Image
                src="/assets/3d/icon-3d-tryout-vip.webp"
                alt="Akses Gratis"
                fill
                className="object-contain"
              />
            </div>
            <span className="text-[11px] font-bold text-una-orange uppercase tracking-wide">
              Akses 100% Gratis
            </span>
          </div>
          <p className="text-[11px] text-ink/80 mb-2 leading-relaxed font-body">
            10 paket tryout akbar & UnaBot AI terbuka penuh tanpa biaya.
          </p>
          <Link
            href="/tryout"
            onClick={isMobile ? closeMobileSidebar : undefined}
            className="block w-full py-1.5 text-center text-[11px] font-bold text-white bg-una-orange rounded-full hover:bg-una-orange-hover shadow-glow transition-all"
          >
            Mulai Simulasi CAT
          </Link>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* 1. Tablet Navigation Rail 80px (768-1023px sesuai DESIGN §4.2) */}
      <aside className="hidden md:flex lg:hidden flex-col items-center justify-between w-20 min-h-screen py-5 px-2 bg-surface border-r border-subtle shrink-0 sticky top-0 h-screen">
        <div className="flex flex-col items-center gap-3 w-full">
          <Link
            href="/dashboard"
            className="w-10 h-10 rounded-xl bg-una-orange flex items-center justify-center text-white font-extrabold text-lg shadow-glow"
            aria-label="UnaCPNS Dashboard"
          >
            U
          </Link>

          <Link
            href="/ai-tutor"
            className="w-12 h-12 rounded-full bg-una-orange text-white flex items-center justify-center shadow-glow hover:bg-una-orange-hover transition-all"
            title="Tanya UnaBot AI"
            aria-label="Tanya UnaBot AI"
          >
            <Sparkles className="w-5 h-5" />
          </Link>

          <nav className="flex flex-col items-center gap-1.5 w-full mt-1" aria-label="Navigasi Tablet">
            {navLinks.slice(0, 6).map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== "/dashboard" && pathname.startsWith(link.href));
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex flex-col items-center justify-center w-full py-2 rounded-2xl transition-colors ${
                    isActive
                      ? "bg-una-orange-soft text-una-orange font-bold"
                      : "text-muted hover:text-ink hover:bg-canvas"
                  }`}
                >
                  <Icon className="w-5 h-5 stroke-[1.8]" />
                  <span className="text-[10px] mt-0.5 truncate max-w-[64px]">
                    {link.label.split(" ")[0]}
                  </span>
                </Link>
              );
            })}
          </nav>
        </div>

        <Link
          href="/profile"
          className="w-10 h-10 rounded-full bg-gradient-to-tr from-amber-400 to-orange-500 p-0.5 shadow-sm"
          title={displayName}
        >
          <div className="w-full h-full rounded-full bg-white flex items-center justify-center font-bold text-xs text-una-orange">
            {getInitials(displayName)}
          </div>
        </Link>
      </aside>

      {/* 2. Desktop Left Sidebar */}
      <aside className="hidden lg:flex flex-col justify-between w-64 min-h-screen p-6 bg-surface border-r border-subtle shrink-0 sticky top-0 h-screen">
        {renderContent(false)}
      </aside>

      {/* 2. Mobile Slide-Over Drawer Sidebar */}
      {isMobileSidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          {/* Backdrop Blur */}
          <div
            className="fixed inset-0 bg-ink/40 backdrop-blur-sm transition-opacity"
            onClick={closeMobileSidebar}
          />

          {/* Drawer Panel */}
          <div className="relative w-[300px] max-w-[85vw] bg-surface h-full p-6 shadow-dock z-10 border-r border-subtle flex flex-col justify-between overflow-y-auto animate-in slide-in-from-left duration-200">
            {renderContent(true)}
          </div>
        </div>
      )}

      {/* Logout Confirmation Dialog */}
      <LogoutDialog
        isOpen={isLogoutDialogOpen}
        onClose={() => setIsLogoutDialogOpen(false)}
      />
    </>
  );
}
