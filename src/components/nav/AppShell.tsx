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
 * Persistent AppShell di RootLayout.
 * PENTING: Posisi {children} di dalam tree React HARUS selalu konsisten
 * (tidak boleh berbeda kedalaman DOM antara showShell=true dan showShell=false),
 * agar Next.js App Router tidak pernah unmount/remount LayoutRouter saat berpindah
 * dari /tryout ke /ujian/start!
 */
export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() || "/";
  const showShell = shouldShowParticipantShell(pathname);

  return (
    <AppShellContext.Provider value={showShell}>
      <div className={showShell ? "flex min-h-screen bg-canvas" : "min-h-screen"}>
        {showShell ? <DesktopSidebar fromShell /> : null}
        <div className={showShell ? "flex-1 flex flex-col min-w-0" : "min-h-screen"}>
          {showShell ? <TopBar fromShell /> : null}
          <div className="flex-1 min-w-0">{children}</div>
        </div>
        {showShell ? <DesktopRightPanel fromShell /> : null}
        {showShell ? <FloatingBottomDock fromShell /> : null}
      </div>
    </AppShellContext.Provider>
  );
}
