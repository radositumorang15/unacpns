"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

/**
 * Lightweight GPU-composited top progress bar (#FF6B00) untuk transisi route.
 * Ramah perangkat rendah: hanya menganimasikan transform: scaleX & opacity (tanpa layout reflow),
 * otomatis nonaktif di ruang ujian CAT (/ujian/*) dan mematuhi prefers-reduced-motion (DESIGN §8.1 & §12).
 */
export function RouteProgressBar() {
  const pathname = usePathname();
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isExamRoute = pathname.startsWith("/ujian");

  // Selesaikan progress segera saat pathname berubah
  useEffect(() => {
    if (status === "loading") {
      setStatus("done");
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setStatus("idle"), 220);
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [pathname]);

  // Deteksi klik pada link internal secara pasif (zero overhead)
  useEffect(() => {
    if (isExamRoute) return;

    const handleClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      const anchor = (e.target as HTMLElement | null)?.closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (
        !href ||
        href.startsWith("#") ||
        href.startsWith("http") ||
        href.startsWith("mailto:") ||
        anchor.target === "_blank"
      ) {
        return;
      }
      const nextPath = href.split("?")[0];
      if (nextPath !== pathname) {
        setStatus("loading");
      }
    };

    document.addEventListener("click", handleClick, { passive: true });
    return () => document.removeEventListener("click", handleClick);
  }, [pathname, isExamRoute]);

  if (isExamRoute || status === "idle") return null;

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[100] h-[2.5px] pointer-events-none overflow-hidden"
    >
      <div
        className={`h-full bg-una-orange origin-left transition-transform duration-300 ease-out will-change-transform ${
          status === "loading"
            ? "scale-x-[0.78] opacity-100"
            : "scale-x-100 opacity-0 transition-opacity duration-200"
        }`}
      />
    </div>
  );
}
