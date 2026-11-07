"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export function UpgradeBanner() {
  return (
    <div className="relative w-full p-4 sm:p-5 rounded-card bg-peach/80 border border-subtle shadow-soft overflow-hidden flex items-center justify-between gap-4">
      <div className="flex items-center gap-3.5">
        <div className="relative w-12 h-12 shrink-0 bg-white rounded-2xl p-2 shadow-sm border border-subtle">
          <Image
            src="/assets/3d/icon-3d-tryout-vip.webp"
            alt="Akses Gratis"
            fill
            className="object-contain"
          />
        </div>
        <div>
          <div className="flex items-center gap-1.5">
            <h4 className="font-extrabold text-sm sm:text-base text-ink tracking-tight">
              Akses Penuh 100% Gratis
            </h4>
            <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
              AKTIF
            </span>
          </div>
          <p className="text-xs text-muted font-medium line-clamp-1">
            Semua modul materi, 10 paket CAT SKD, dan UnaBot AI terbuka bebas biaya.
          </p>
        </div>
      </div>

      <Link
        href="/tryout"
        className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-una-orange text-white font-bold text-xs hover:bg-una-orange-hover transition-colors shrink-0 shadow-glow"
      >
        <span>Mulai Latihan</span>
        <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
      </Link>
    </div>
  );
}

