"use client";

import { usePathname } from "next/navigation";

/**
 * Transisi halaman GPU-accelerated ramah perangkat (DESIGN §8.1 & §12):
 * - Hanya konten halaman (di dalam persistent AppShell) yang beranimasi
 * - Nonaktif di ruang ujian CAT (/ujian/*) dan di /admin/* (admin punya template sendiri di dalam AdminLayout)
 * - Otomatis menjadi fade 100ms tanpa gerak saat prefers-reduced-motion: reduce
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const skipAnimation = pathname.startsWith("/ujian") || pathname.startsWith("/admin");

  return (
    <div className={skipAnimation ? undefined : "animate-page-enter"}>
      {children}
    </div>
  );
}
