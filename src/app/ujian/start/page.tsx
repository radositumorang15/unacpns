"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Loader2, AlertCircle, ArrowRight } from "lucide-react";
import { useUserStore } from "@/store/useUserStore";

export const dynamic = "force-dynamic";

function StartExamContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const packageId = searchParams.get("pkg") || "11111111-1111-1111-1111-111111111111";
  const subtestParam = searchParams.get("subtest");
  const { profile } = useUserStore();
  const [error] = useState<string | null>(null);
  const formation = profile?.target_formation || "UMUM";
  const subtestSuffix = subtestParam ? `?subtest=${encodeURIComponent(subtestParam)}` : "";
  const [fallbackUrl, setFallbackUrl] = useState<string>(
    `/ujian/demo-session-${packageId}-${formation}-${Date.now()}${subtestSuffix}`
  );

  useEffect(() => {
    let isMounted = true;
    const targetFallback = `/ujian/demo-session-${packageId}-${formation}-${Date.now()}${subtestSuffix}`;
    setFallbackUrl(targetFallback);

    // Timeout pengaman darurat jika API/jaringan tersendat > 2.5 detik
    const emergencyTimer = setTimeout(() => {
      if (isMounted) {
        window.location.href = targetFallback;
      }
    }, 2500);

    async function initSession() {
      try {
        const formation = profile?.target_formation || "UMUM";

        const res = await fetch("/api/exam/start", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ packageId, formation }),
        });

        const data = await res.json().catch(() => null);

        clearTimeout(emergencyTimer);

        if (!res.ok || !data?.session_id) {
          if (isMounted) {
            router.replace(targetFallback);
          }
          return;
        }

        if (isMounted) {
          router.replace(`/ujian/${data.session_id}${subtestSuffix}`);
        }
      } catch (err: any) {
        clearTimeout(emergencyTimer);
        if (isMounted) {
          router.replace(targetFallback);
        }
      }
    }

    initSession();

    return () => {
      isMounted = false;
      clearTimeout(emergencyTimer);
    };
  }, [packageId, profile, router]);

  return (
    <div className="min-h-screen bg-canvas flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-zinc-200 shadow-xl text-center space-y-5">
        <div className="relative w-32 h-32 mx-auto">
          <Image
            src="/assets/3d/banner-cat-toga.webp"
            alt="Memulai Ujian"
            fill
            sizes="128px"
            priority
            className="object-contain"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-center gap-2 text-una-orange font-extrabold text-base">
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>Menyiapkan Lembar Soal CAT BKN...</span>
          </div>
          <p className="text-xs text-zinc-500 leading-relaxed">
            Sistem sedang memuat paket soal resmi 110 butir dan menginisialisasi timer ujian. Mohon tunggu sejenak.
          </p>
        </div>

        {/* Tombol manual jika browser menahan auto-redirect */}
        <div className="pt-2 border-t border-zinc-100">
          <Link
            href={fallbackUrl}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-una-orange hover:bg-una-orange-hover text-white font-bold text-xs shadow-md transition-all active:scale-95"
          >
            <span>Masuk ke Lembar Ujian Langsung</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <div className="text-[11px] text-zinc-400 mt-2">
            Otomatis beralih dalam beberapa detik...
          </div>
        </div>

        {error && (
          <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-xl flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default function StartExamPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-canvas flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-una-orange" />
        </div>
      }
    >
      <StartExamContent />
    </Suspense>
  );
}

