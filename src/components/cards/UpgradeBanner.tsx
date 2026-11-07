"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function UpgradeBanner() {
  return (
    <div className="relative w-full p-4 sm:p-5 rounded-card bg-gradient-to-r from-[#FFF3E0] via-[#FFB74D] to-[#FF6B00] shadow-soft overflow-hidden flex items-center justify-between gap-4">
      <div className="flex items-center gap-3.5">
        <div className="relative w-12 h-12 shrink-0 bg-white/80 backdrop-blur-sm rounded-2xl p-2 shadow-sm border border-white/40">
          <Image
            src="/assets/3d/icon-3d-tryout-vip.webp"
            alt="VIP Upgrade"
            fill
            className="object-contain"
          />
        </div>
        <div>
          <h4 className="font-extrabold text-sm sm:text-base text-zinc-950 tracking-tight">
            Upgrade ke Pejuang NIP Pro
          </h4>
          <p className="text-xs text-zinc-900/80 font-medium line-clamp-1">
            Buka semua Tryout Akbar & UnaBot AI tanpa batas
          </p>
        </div>
      </div>

      <Link
        href="/profile"
        className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-zinc-950 text-white font-bold text-xs hover:bg-zinc-800 transition-colors shrink-0 shadow-sm"
      >
        <span>Upgrade</span>
        <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
      </Link>
    </div>
  );
}

