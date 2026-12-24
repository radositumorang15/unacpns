"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  FileText,
  Upload,
  Layers,
  ArrowUpRight,
  LogOut,
  ShieldCheck,
  Menu,
  X,
  BookOpen,
  Sparkles,
  Database,
  Users,
  Activity,
  DollarSign,
  Flag,
  Settings,
  ClipboardList,
} from "lucide-react";
import { useUserStore } from "@/store/useUserStore";
import { LogoutDialog } from "@/components/ui/LogoutDialog";

export function AdminSidebar() {
  const pathname = usePathname();
  const { user, profile, fetchUser } = useUserStore();
  const [isLogoutDialogOpen, setIsLogoutDialogOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  // Otomatis tutup drawer mobile saat rute berganti
  useEffect(() => {
    setIsMobileOpen(false);
  }, [pathname]);

  const navLinks = [
    { label: "Dashboard", href: "/admin", icon: BarChart3 },
    { label: "Bank Soal (Manual)", href: "/admin/soal", icon: FileText },
    { label: "Impor Soal PDF", href: "/admin/impor", icon: Upload },
    { label: "Penyusun Paket 110", href: "/admin/paket", icon: Layers },
    { label: "Materi (CMS)", href: "/admin/materi", icon: BookOpen },
    { label: "Generator Materi AI", href: "/admin/materi/generate", icon: Sparkles },
    { label: "Sumber Pengetahuan", href: "/admin/sumber", icon: Database },
    { label: "Pengguna & Peran", href: "/admin/pengguna", icon: Users },
    { label: "Analitik Soal", href: "/admin/analitik", icon: Activity },
    { label: "Biaya AI", href: "/admin/biaya-ai", icon: DollarSign },
    { label: "Laporan Konten", href: "/admin/laporan", icon: Flag },
    { label: "Pengaturan", href: "/admin/pengaturan", icon: Settings },
    { label: "Audit Log", href: "/admin/audit", icon: ClipboardList },
  ];

  const adminName =
    profile?.full_name || user?.email?.split("@")[0] || "Administrator";
  const adminEmail = user?.email || "admin@unacpns.id";
  const adminRole = profile?.role || "admin";

  const renderNavContent = (isMobile = false) => (
    <div className="flex flex-col justify-between h-full min-h-0">
      <div>
        {/* Brand Logo & Mobile Close Button */}
        <div className="flex items-center justify-between mb-8">
          <Link
            href="/admin"
            onClick={isMobile ? () => setIsMobileOpen(false) : undefined}
            className="flex items-center gap-2.5"
          >
            <div className="w-8 h-8 rounded-lg bg-una-orange flex items-center justify-center font-extrabold text-white text-base">
              U
            </div>
            <div>
              <span className="font-extrabold text-base tracking-tight text-white block">
                Una<span className="text-una-orange">CPNS</span> Admin
              </span>
              <span className="text-[10px] text-zinc-400 font-mono uppercase tracking-wider block">
                Backoffice Portal
              </span>
            </div>
          </Link>

          {isMobile && (
            <button
              type="button"
              onClick={() => setIsMobileOpen(false)}
              className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
              aria-label="Tutup menu admin"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Navigation Links */}
        <nav className="space-y-1.5 text-sm font-medium">
          {navLinks.map((item) => {
            const isActive =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname.startsWith(item.href);
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={isMobile ? () => setIsMobileOpen(false) : undefined}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl transition-all ${
                  isActive
                    ? "bg-zinc-800 text-white font-bold border border-zinc-700/80"
                    : "text-zinc-400 hover:text-white hover:bg-zinc-800/60"
                }`}
              >
                <Icon
                  className={`w-4 h-4 ${
                    isActive ? "text-una-orange" : "text-zinc-400"
                  }`}
                />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom Section: Admin Profile & Actions */}
      <div className="space-y-3 pt-4 border-t border-zinc-800 mt-6">
        {/* Active Admin Info Card */}
        <div className="p-3 rounded-xl bg-zinc-800/80 border border-zinc-700/60 flex items-center justify-between">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-una-orange/20 text-una-orange border border-una-orange/30 flex items-center justify-center font-bold text-xs shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-zinc-100 truncate">
                {adminName}
              </p>
              <div className="flex items-center gap-1.5">
                <span className="px-1.5 py-0.2 rounded bg-una-orange text-white text-[9px] font-extrabold uppercase">
                  {adminRole}
                </span>
                <span className="text-[10px] text-zinc-400 truncate">
                  {adminEmail}
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              if (isMobile) setIsMobileOpen(false);
              setIsLogoutDialogOpen(true);
            }}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-rose-400 hover:bg-rose-950/40 transition-colors shrink-0"
            title="Keluar Admin"
            aria-label="Keluar dari Panel Admin"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>

        {/* Quick link to participant dashboard */}
        <Link
          href="/dashboard"
          onClick={isMobile ? () => setIsMobileOpen(false) : undefined}
          className="flex items-center justify-center gap-1.5 w-full py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white text-xs font-bold transition-colors"
        >
          <span>Tampilan Peserta</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );

  return (
    <>
      {/* 1. Mobile Top Header Bar (< md) */}
      <div className="md:hidden sticky top-0 z-40 flex items-center justify-between px-4 py-3 bg-zinc-900 border-b border-zinc-800 text-white shadow-sm">
        <Link href="/admin" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-una-orange flex items-center justify-center font-extrabold text-white text-sm">
            U
          </div>
          <span className="font-extrabold text-sm tracking-tight text-white">
            Una<span className="text-una-orange">CPNS</span> Admin
          </span>
        </Link>

        <button
          type="button"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="p-2 rounded-lg bg-zinc-800 text-zinc-300 hover:text-white active:scale-95 transition-all"
          aria-label="Toggle menu admin"
        >
          {isMobileOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* 2. Mobile Slide-Over Drawer (< md) */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            onClick={() => setIsMobileOpen(false)}
          />

          {/* Drawer Sheet */}
          <div className="relative w-[280px] max-w-[85vw] bg-zinc-900 text-white h-full p-6 flex flex-col justify-between border-r border-zinc-800 shadow-2xl z-10 overflow-y-auto animate-in slide-in-from-left duration-200">
            {renderNavContent(true)}
          </div>
        </div>
      )}

      {/* 3. Desktop Sticky Left Aside (>= md) */}
      <aside className="hidden md:flex w-64 bg-zinc-900 text-white p-6 shrink-0 flex-col justify-between sticky top-0 h-screen border-r border-zinc-800">
        {renderNavContent(false)}
      </aside>

      {/* Logout Confirmation Dialog */}
      <LogoutDialog
        isOpen={isLogoutDialogOpen}
        onClose={() => setIsLogoutDialogOpen(false)}
      />
    </>
  );
}
