"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Home, Compass, BookMarked, User, Sparkles, Trophy, LogOut } from "lucide-react";
import { useUserStore } from "@/store/useUserStore";
import { LogoutDialog } from "@/components/ui/LogoutDialog";

export function DesktopSidebar() {
  const pathname = usePathname();
  const { profile, user, fetchUser } = useUserStore();
  const [isLogoutDialogOpen, setIsLogoutDialogOpen] = useState(false);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  if (pathname.startsWith("/ujian") || pathname === "/welcome" || pathname.startsWith("/admin")) {
    return null;
  }

  const navLinks = [
    { label: "Dashboard", href: "/dashboard", icon: Home },
    { label: "Materi & Topik", href: "/materi", icon: Compass },
    { label: "Koleksi Saya", href: "/library", icon: BookMarked },
    { label: "Leaderboard", href: "/leaderboard", icon: Trophy },
    { label: "Profil Pejuang", href: "/profile", icon: User },
  ];

  const displayName = profile?.full_name || user?.user_metadata?.full_name || "Pejuang NIP";
  const displayFormation = profile?.target_formation || "UMUM";

  const getInitials = (name?: string) => {
    if (!name) return "PN";
    const parts = name.trim().split(" ");
    if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  };

  return (
    <aside className="hidden lg:flex flex-col justify-between w-64 min-h-screen p-6 bg-surface border-r border-subtle shrink-0 sticky top-0 h-screen">
      <div>
        {/* Brand Logo */}
        <Link href="/dashboard" className="flex items-center gap-2.5 mb-8">
          <div className="w-10 h-10 rounded-xl bg-una-orange flex items-center justify-center text-white font-extrabold text-xl shadow-glow">
            U
          </div>
          <div>
            <h1 className="font-extrabold text-xl tracking-tight text-ink">
              Una<span className="text-una-orange">CPNS</span>
            </h1>
            <p className="text-xs text-muted -mt-1 font-medium">Bimbel CAT Berbasis AI</p>
          </div>
        </Link>

        {/* CTA Tanya UnaBot */}
        <Link
          href="/ai-tutor"
          className="flex items-center justify-center gap-2 w-full py-3 px-4 mb-6 rounded-full bg-una-orange text-white font-semibold text-sm shadow-glow hover:bg-una-orange-hover transition-all active:scale-98"
        >
          <Sparkles className="w-4 h-4" />
          <span>Tanya UnaBot AI</span>
        </Link>

        {/* Navigation Links */}
        <nav className="space-y-1.5" aria-label="Menu Samping">
          {navLinks.map((link) => {
            const isActive = pathname === link.href || (link.href !== "/dashboard" && pathname.startsWith(link.href));
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-full text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-una-orange-soft text-una-orange font-semibold"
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

      <div className="space-y-3">
        {/* User Profile Mini Bar Terhubung Akun */}
        <div className="flex items-center justify-between p-2 rounded-2xl bg-canvas hover:bg-subtle/50 transition-colors border border-subtle">
          <Link
            href="/profile"
            className="flex items-center gap-2.5 min-w-0 flex-1 group"
          >
            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-amber-400 to-orange-500 p-0.5 shadow-sm shrink-0">
              <div className="w-full h-full rounded-full bg-white flex items-center justify-center font-bold text-xs text-una-orange group-hover:scale-105 transition-transform">
                {getInitials(displayName)}
              </div>
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-ink truncate">{displayName}</p>
              <p className="text-[10px] text-muted truncate">Formasi {displayFormation}</p>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setIsLogoutDialogOpen(true)}
            className="p-1.5 rounded-xl text-muted hover:text-rose-600 hover:bg-rose-50 transition-colors shrink-0"
            title="Keluar dari Akun"
            aria-label="Keluar dari Akun"
          >
            <LogOut className="w-4 h-4 stroke-[2]" />
          </button>
        </div>

        {/* Upgrade Banner Bottom Card */}
        <div className="p-3.5 rounded-card bg-gradient-to-br from-amber-50 to-orange-100 border border-amber-200">
          <div className="flex items-center gap-2 mb-1.5">
            <div className="relative w-6 h-6 shrink-0">
              <Image
                src="/assets/3d/icon-3d-tryout-vip.webp"
                alt="VIP"
                fill
                className="object-contain"
              />
            </div>
            <span className="text-[11px] font-bold text-[#8A4B00] uppercase tracking-wide">
              Pejuang NIP Pro
            </span>
          </div>
          <p className="text-[11px] text-ink/80 mb-2 leading-relaxed">
            Buka 110 paket tryout akbar & UnaBot 24/7.
          </p>
          <Link
            href="/profile"
            className="block w-full py-1.5 text-center text-[11px] font-bold text-white bg-zinc-900 rounded-full hover:bg-zinc-800 transition-colors"
          >
            Upgrade Sekarang
          </Link>
        </div>
      </div>

      <LogoutDialog
        isOpen={isLogoutDialogOpen}
        onClose={() => setIsLogoutDialogOpen(false)}
      />
    </aside>
  );
}
