"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock, Award } from "lucide-react";

interface HeroCatCardProps {
  activeSessionId?: string | null;
  remainingMinutes?: number | null;
  packageId?: string;
}

export function HeroCatCard({
  activeSessionId,
  remainingMinutes,
  packageId = "11111111-1111-1111-1111-111111111111",
}: HeroCatCardProps) {
  const isResume = Boolean(activeSessionId);

  return (
    <div className="group relative w-full p-6 bg-hero-olive rounded-hero overflow-hidden shadow-soft transition-all duration-300 hover:shadow-md">
      {/* Top Tag */}
      <div className="flex items-center justify-between mb-2">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface/90 backdrop-blur-sm text-[11px] font-bold text-ink shadow-sm">
          <Award className="w-3.5 h-3.5 text-una-orange" />
          KepmenPAN-RB 321/2024
        </span>

        {isResume && remainingMinutes && (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-500 text-white font-mono font-bold text-xs shadow-sm animate-pulse">
            <Clock className="w-3.5 h-3.5" />
            Sisa {remainingMinutes} Menit
          </span>
        )}
      </div>

      {/* 3D Illustration Center */}
      <div className="relative w-full h-44 sm:h-52 my-2 flex items-center justify-center">
        <div className="relative w-48 h-40 sm:w-56 sm:h-48 transition-transform duration-300 group-hover:scale-105">
          <Image
            src="/assets/3d/banner-cat-toga.webp"
            alt="Simulasi CAT CPNS"
            fill
            priority
            className="object-contain drop-shadow-[0_12px_20px_rgba(0,0,0,0.12)]"
          />
        </div>
      </div>

      {/* Bottom Info & Action */}
      <div className="flex items-end justify-between pt-2">
        <div>
          <h3 className="text-xl sm:text-2xl font-extrabold text-ink tracking-tight leading-snug">
            {isResume ? (
              <>
                Lanjutkan <span className="text-una-orange">Tryout Aktif</span>
              </>
            ) : (
              <>
                Uji Kesiapan <span className="text-una-orange">Tryout SKD</span>
              </>
            )}
          </h3>
          <p className="text-xs sm:text-sm text-ink/75 font-medium mt-0.5">
            110 Soal · 100 Menit · Standar BKN Asli
          </p>
        </div>

        <Link
          href={isResume ? `/ujian/${activeSessionId}` : `/ujian/start?pkg=${packageId}`}
          className="flex items-center justify-center w-12 h-12 rounded-full bg-una-orange text-white shadow-glow hover:bg-una-orange-hover active:scale-95 transition-all group-hover:rotate-12 shrink-0 ml-3"
          aria-label={isResume ? "Lanjutkan Ujian" : "Mulai Tryout SKD"}
        >
          <ArrowUpRight className="w-6 h-6 stroke-[2.5]" />
        </Link>
      </div>
    </div>
  );
}

