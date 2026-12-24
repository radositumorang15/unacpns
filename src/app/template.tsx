"use client";

import { usePathname } from "next/navigation";

/**
 * Transisi halaman GPU-accelerated ramah perangkat (DESIGN §8.1 & §12):
 * - 180ms fade + subtle 6px translateY (compositor-only, zero reflow)
 * - Nonaktif sepenuhnya di ruang ujian CAT (/ujian/*)
 * - Otomatis menjadi fade 100ms tanpa gerak saat prefers-reduced-motion: reduce
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isExam = pathname.startsWith("/ujian");

  return (
    <div className={isExam ? undefined : "animate-page-enter"}>
      {children}
    </div>
  );
}
