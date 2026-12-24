"use client";

import { createContext, useContext } from "react";
import { usePathname } from "next/navigation";
import { DesktopSidebar } from "@/components/nav/DesktopSidebar";
import { DesktopRightPanel } from "@/components/nav/DesktopRightPanel";
import { FloatingBottomDock } from "@/components/nav/FloatingBottomDock";
import { TopBar } from "@/components/nav/TopBar";

const AppShellContext = createContext(false);

export function useIsInsideAppShell() {
  return useContext(AppShellContext);
}

function shouldShowParticipantShell(pathname: string): boolean {
  if (
    pathname === "/" ||
    pathname.startsWith("/ujian") ||
    pathname.startsWith("/admin") ||
    pathname.startsWith("/welcome") ||
    pathname.startsWith("/login") ||
    pathname.startsWith("/register") ||
    pathname.startsWith("/onboarding") ||
    pathname.startsWith("/flashcards") ||
    pathname.startsWith("/scanner") ||
    pathname.startsWith("/materi/belajar")
  ) {
    return false;
  }

  // Ruang baca /materi/[subtes]/[topik]/[bab] (4 segmen) menggunakan shell baca sendiri
  if (pathname.startsWith("/materi/")) {
    const segments = pathname.split("/").filter(Boolean);
    if (segments.length >= 4) return false;
  }

  return true;
}

/**
 * Persistent AppShell yang hidup di RootLayout (di luar template.tsx & loading.tsx).
 * Sidebar, TopBar, RightPanel, dan FloatingBottomDock tetap diam & seamless
 * saat berpindah route — hanya konten halaman di dalam <main> yang beranimasi / skeleton!
 */
export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const showShell = shouldShowParticipantShell(pathname);

  if (!showShell) {
    return <>{children}</>;
  }

  return (
    <AppShellContext.Provider value={true}>
      <div className="flex min-h-screen bg-canvas">
        <DesktopSidebar fromShell />
        <div className="flex-1 flex flex-col min-w-0">
          <TopBar fromShell />
          <div className="flex-1 min-w-0">{children}</div>
        </div>
        <DesktopRightPanel fromShell />
        <FloatingBottomDock fromShell />
      </div>
    </AppShellContext.Provider>
  );
}
