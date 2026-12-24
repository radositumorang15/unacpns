"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Compass, Sparkles, BookMarked, User } from "lucide-react";
import { useIsInsideAppShell } from "@/components/nav/AppShell";

export function FloatingBottomDock({ fromShell = false }: { fromShell?: boolean }) {
  const pathname = usePathname();
  const insideShell = useIsInsideAppShell();

  if (insideShell && !fromShell) {
    return null;
  }

  if (pathname.startsWith("/ujian") || pathname === "/welcome" || pathname.startsWith("/admin")) {
    return null;
  }

  // Sesuai DESIGN §4.1: Home, Materi/Eksplorasi, UnaBot FAB (tengah), Library, Profil
  const navItems = [
    { label: "Home", href: "/dashboard", icon: Home },
    { label: "Materi", href: "/materi", icon: Compass },
    { label: "UnaBot", href: "/ai-tutor", icon: Sparkles, isCenter: true },
    { label: "Koleksi", href: "/library", icon: BookMarked },
    { label: "Profil", href: "/profile", icon: User },
  ];

  return (
    <nav
      aria-label="Navigasi Utama"
      className="fixed bottom-3 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-md md:hidden pb-[env(safe-area-inset-bottom)]"
    >
      <div className="relative flex items-center justify-around h-16 px-3 bg-surface/95 backdrop-blur-md rounded-full shadow-dock border border-subtle">
        {navItems.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/dashboard" && pathname.startsWith(item.href));
          const Icon = item.icon;

          if (item.isCenter) {
            return (
              <Link
                key={item.href}
                href={item.href}
                className="relative -top-3.5 flex items-center justify-center w-14 h-14 rounded-full bg-una-orange text-white shadow-glow hover:bg-una-orange-hover active:scale-95 transition-all duration-200"
                aria-label="Tanya UnaBot AI"
              >
                <Sparkles className="w-6 h-6 stroke-[2]" />
              </Link>
            );
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center w-11 h-11 rounded-full transition-colors duration-150 ${
                isActive
                  ? "bg-una-orange-soft text-una-orange"
                  : "text-muted hover:text-ink"
              }`}
              aria-label={item.label}
            >
              <Icon className="w-5 h-5 stroke-[1.8]" />
              <span className="sr-only">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
