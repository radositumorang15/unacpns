"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronRight, Sparkles, UserPlus, LogIn } from "lucide-react";

export default function WelcomePage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-canvas flex flex-col justify-between p-6 max-w-md mx-auto relative overflow-hidden select-none">
      {/* 3D Hero Illustration */}
      <div className="relative w-full h-[48vh] sm:h-[52vh] flex items-center justify-center pt-4">
        {/* Floating Math Symbols */}
        <div className="absolute top-6 left-6 text-2xl font-mono font-extrabold text-amber-500 animate-3d-float opacity-85">
          π²
        </div>
        <div className="absolute top-10 right-8 text-2xl font-mono font-extrabold text-una-orange animate-3d-float delay-1000 opacity-85">
          ×
        </div>
        <div className="absolute top-28 left-8 text-3xl font-mono font-extrabold text-blue-500 animate-3d-float delay-700 opacity-85">
          ÷
        </div>
        <div className="absolute top-24 right-10 text-2xl font-mono font-extrabold text-emerald-500 animate-3d-float delay-500 opacity-85">
          +1
        </div>

        <div className="relative w-72 h-72 sm:w-80 sm:h-80">
          <Image
            src="/assets/3d/hero-pejuang-nip.webp"
            alt="Pejuang NIP CPNS"
            fill
            priority
            className="object-contain drop-shadow-[0_20px_25px_rgba(0,0,0,0.15)]"
          />
        </div>
      </div>

      {/* Bottom Card Content */}
      <div className="p-6 bg-surface/90 backdrop-blur-md rounded-hero border border-subtle shadow-soft text-center mt-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-una-orange-soft text-una-orange text-xs font-bold mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Platform Simulasi CAT #1 di Indonesia</span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight leading-tight mb-2">
          Tembus NIP impian dengan{" "}
          <span className="text-una-orange">10.000+ soal</span> dan simulasi CAT akurat!
        </h1>

        <p className="text-xs sm:text-sm text-muted mb-6 leading-relaxed">
          Ujian 110 soal berstandar BKN asli, didampingi AI Tutor UnaBot untuk bedah soal dalam hitungan detik.
        </p>

        {/* Action Buttons: Daftar & Masuk */}
        <div className="space-y-2.5">
          {/* Tombol Utama: Daftar Akun Baru */}
          <button
            onClick={() => router.push("/register")}
            className="group relative w-full h-14 rounded-full bg-una-orange text-white font-bold text-base shadow-glow hover:bg-una-orange-hover active:scale-98 transition-all flex items-center justify-between px-2 overflow-hidden"
          >
            <div className="w-10 h-10 rounded-full bg-white text-una-orange flex items-center justify-center shadow-md transition-transform group-hover:translate-x-1">
              <ChevronRight className="w-6 h-6 stroke-[3]" />
            </div>

            <span className="font-extrabold tracking-wide">Daftar Akun Baru</span>

            <div className="flex items-center text-white/70 pr-2 tracking-tighter font-mono font-bold">
              <span>&gt;&gt;&gt;</span>
            </div>
          </button>

          {/* Tombol Masuk untuk Akun yang Sudah Ada */}
          <button
            onClick={() => router.push("/login")}
            className="w-full py-3 rounded-full bg-surface border border-subtle text-ink font-bold text-xs sm:text-sm hover:bg-canvas transition-colors flex items-center justify-center gap-2"
          >
            <LogIn className="w-4 h-4 text-una-orange" />
            <span>Sudah Punya Akun? Masuk</span>
          </button>

          {/* Mode Tamu */}
          <button
            onClick={() => router.push("/dashboard")}
            className="w-full py-2 text-muted hover:text-ink font-semibold text-xs transition-colors"
          >
            Lewati (Coba Mode Tamu)
          </button>
        </div>
      </div>
    </div>
  );
}
