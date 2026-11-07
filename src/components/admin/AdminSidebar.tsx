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
  User,
} from "lucide-react";
import { useUserStore } from "@/store/useUserStore";
import { LogoutDialog } from "@/components/ui/LogoutDialog";

export function AdminSidebar() {
  const pathname = usePathname();
  const { user, profile, fetchUser } = useUserStore();
  const [isLogoutDialogOpen, setIsLogoutDialogOpen] = useState(false);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  const navLinks = [
    { label: "Dashboard", href: "/admin", icon: BarChart3 },
    { label: "Bank Soal (Manual)", href: "/admin/soal", icon: FileText },
    { label: "Impor Soal PDF", href: "/admin/impor", icon: Upload },
    { label: "Penyusun Paket 110", href: "/admin/paket", icon: Layers },
  ];

  const adminName = profile?.full_name || user?.email?.split("@")[0] || "Administrator";
  const adminEmail = user?.email || "admin@unacpns.id";
  const adminRole = profile?.role || "admin";

  return (
    <>
      <aside className="w-64 bg-zinc-900 text-white p-6 shrink-0 flex flex-col justify-between hidden md:flex sticky top-0 h-screen border-r border-zinc-800">
        <div>
          {/* Brand Logo */}
          <Link href="/admin" className="flex items-center gap-2.5 mb-8">
            <div className="w-8 h-8 rounded-lg bg-una-orange flex items-center justify-center font-extrabold text-white">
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
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all ${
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
        <div className="space-y-3 pt-4 border-t border-zinc-800">
          {/* Active Admin Info Card */}
          <div className="p-3 rounded-xl bg-zinc-800/80 border border-zinc-700/60 flex items-center justify-between">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-una-orange/20 text-una-orange border border-una-orange/30 flex items-center justify-center font-bold text-xs shrink-0">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-zinc-100 truncate">{adminName}</p>
                <div className="flex items-center gap-1.5">
                  <span className="px-1.5 py-0.2 rounded bg-una-orange text-white text-[9px] font-extrabold uppercase">
                    {adminRole}
                  </span>
                  <span className="text-[10px] text-zinc-400 truncate">{adminEmail}</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsLogoutDialogOpen(true)}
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
            className="flex items-center justify-center gap-1.5 w-full py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white text-xs font-bold transition-colors"
          >
            <span>Tampilan Peserta</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </aside>

      <LogoutDialog
        isOpen={isLogoutDialogOpen}
        onClose={() => setIsLogoutDialogOpen(false)}
      />
    </>
  );
}

