"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ChevronRight, Sparkles, LogIn, CheckCircle2 } from "lucide-react";

export default function WelcomePage() {
  const router = useRouter();
  const trackRef = useRef<HTMLDivElement>(null);
  const [dragPct, setDragPct] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging || !trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const knobWidth = 48;
    const maxTravel = Math.max(1, rect.width - knobWidth - 16);
    const offset = Math.max(0, Math.min(maxTravel, e.clientX - rect.left - knobWidth / 2 - 8));
    const pct = (offset / maxTravel) * 100;
    setDragPct(pct);

    if (pct >= 80) {
      setIsDragging(false);
      setDragPct(100);
      router.push("/register");
    }
  };

  const handlePointerUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    if (dragPct < 80) {
      setDragPct(0);
    }
  };

  return (
    <div className="min-h-screen bg-canvas flex items-center justify-center p-4 sm:p-6 select-none">
      <div className="w-full max-w-md lg:max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 lg:gap-8 lg:items-center">
        {/* Kiri (Desktop) / Atas (Mobile): 3D Hero Illustration + Testimoni */}
        <div className="relative flex flex-col items-center justify-center pt-4 lg:p-8 lg:bg-peach/60 lg:rounded-hero lg:border lg:border-subtle">
          <div className="relative w-full h-[42vh] sm:h-[46vh] lg:h-[420px] flex items-center justify-center">
            <div className="absolute top-4 left-6 text-2xl font-mono font-extrabold text-amber-500 animate-3d-float opacity-85">
              π²
            </div>
            <div className="absolute top-8 right-8 text-2xl font-mono font-extrabold text-una-orange animate-3d-float opacity-85">
              ×
            </div>
            <div className="absolute top-28 left-8 text-3xl font-mono font-extrabold text-blue-500 animate-3d-float opacity-85">
              ÷
            </div>
            <div className="absolute top-24 right-10 text-2xl font-mono font-extrabold text-emerald-500 animate-3d-float opacity-85">
              +1
            </div>

            <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
              <Image
                src="/assets/3d/hero-pejuang-nip.webp"
                alt="Pejuang NIP CPNS"
                fill
                priority
                className="object-contain drop-shadow-[0_20px_25px_rgba(0,0,0,0.15)]"
              />
            </div>
          </div>

          {/* Kartu Testimoni Ringkas (Desktop sesuai DESIGN §5.1) */}
          <div className="hidden lg:flex items-center gap-3 w-full mt-4 p-4 rounded-2xl bg-surface/90 border border-subtle shadow-soft">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <p className="text-xs text-ink/80 leading-relaxed">
              &ldquo;Simulasi CAT-nya persis BKN asli. Setelah 4× tryout dan bedah soal bareng UnaBot, skor SKD saya naik dari 365 ke 448!&rdquo; — <strong>Rina, CPNS Kemenkeu</strong>
            </p>
          </div>
        </div>

        {/* Kanan (Desktop) / Bawah (Mobile): Panel CTA + Slide-to-Start */}
        <div className="p-6 sm:p-8 bg-surface/95 backdrop-blur-md rounded-hero border border-subtle shadow-soft text-center">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-una-orange-soft text-una-orange text-xs font-bold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Platform Simulasi CAT CPNS Berbasis AI</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight leading-tight mb-2">
            Tembus NIP impian dengan{" "}
            <span className="text-una-orange">10.000+ soal</span> dan simulasi CAT yang akurat
          </h1>

          <p className="text-xs sm:text-sm text-muted mb-6 leading-relaxed">
            Ujian 110 soal berstandar BKN asli, didampingi AI Tutor UnaBot untuk bedah soal dalam hitungan detik.
          </p>

          <div className="space-y-3">
            {/* Slide-to-Start Interaktif (geser >= 80% atau klik/Enter untuk aksesibilitas) */}
            <div
              ref={trackRef}
              role="button"
              tabIndex={0}
              aria-label="Geser atau tekan Enter untuk mulai mendaftar"
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  router.push("/register");
                }
              }}
              onClick={() => {
                if (dragPct === 0) router.push("/register");
              }}
              className="relative w-full h-14 rounded-full bg-una-orange text-white font-bold text-base shadow-glow hover:bg-una-orange-hover transition-colors flex items-center justify-center px-2 overflow-hidden cursor-pointer touch-none"
            >
              <div
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                style={{
                  transform: `translateX(calc(${dragPct}% * 4.5))`,
                }}
                className="absolute left-2 w-10 h-10 rounded-full bg-white text-una-orange flex items-center justify-center shadow-md cursor-grab active:cursor-grabbing transition-transform"
              >
                <ChevronRight className="w-6 h-6 stroke-[3]" />
              </div>

              <span className="font-extrabold tracking-wide pointer-events-none">
                {dragPct >= 80 ? "Membuka..." : "Geser untuk Mulai"}
              </span>

              <div className="absolute right-4 flex items-center text-white/70 tracking-tighter font-mono font-bold pointer-events-none">
                <span>&gt;&gt;&gt;</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => router.push("/login")}
              className="w-full py-3 rounded-full bg-surface border border-subtle text-ink font-bold text-xs sm:text-sm hover:bg-canvas transition-colors flex items-center justify-center gap-2"
            >
              <LogIn className="w-4 h-4 text-una-orange" />
              <span>Sudah Punya Akun? Masuk</span>
            </button>

            <button
              type="button"
              onClick={() => {
                document.cookie = "unacpns_guest=true; path=/; max-age=86400";
                router.push("/dashboard");
              }}
              className="w-full py-2.5 rounded-full bg-una-orange-soft text-ink font-semibold text-xs hover:bg-orange-100 transition-colors"
            >
              Lewati
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
