"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Camera, Mic, ArrowRight } from "lucide-react";
import { useUserStore } from "@/store/useUserStore";

export function AiBuddyBanner() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const { profile, user } = useUserStore();
  const firstName = profile?.full_name?.split(" ")[0] || user?.user_metadata?.full_name?.split(" ")[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/ai-tutor?q=${encodeURIComponent(query)}`);
    } else {
      router.push("/ai-tutor");
    }
  };

  return (
    <div className="relative w-full p-5 bg-peach rounded-hero overflow-visible shadow-soft">
      {/* 3D Mascot Overflowing on the top right */}
      <div className="absolute -top-6 right-2 sm:right-4 w-24 h-24 sm:w-28 sm:h-28 z-10 pointer-events-none animate-3d-float">
        <Image
          src="/assets/3d/unabot-mascot.webp"
          alt="UnaBot Mascot"
          fill
          priority
          className="object-contain drop-shadow-[0_10px_16px_rgba(0,0,0,0.12)]"
        />
      </div>

      {/* Left Content Area */}
      <div className="pr-20 sm:pr-24 mb-4">
        <div className="flex items-center gap-2 mb-1.5">
          <div className="w-8 h-8 rounded-full bg-una-orange-soft border border-una-orange/30 flex items-center justify-center text-xs font-bold text-una-orange">
            AI
          </div>
          <span className="text-xs font-medium text-muted">Teman belajar AI-mu</span>
        </div>
        <h2 className="text-lg sm:text-xl font-extrabold text-ink tracking-tight">
          {firstName ? `Halo Kak ${firstName}, ` : "Mulai bareng "}
          <span className="text-una-orange">UnaBot</span> Siap Bantu
        </h2>
      </div>

      {/* Pill Input Bar */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center h-13 p-1.5 pl-3 bg-surface rounded-full shadow-soft border border-subtle/80"
      >
        <button
          type="button"
          onClick={() => router.push("/scanner")}
          className="flex items-center justify-center w-9 h-9 rounded-full bg-subtle text-muted hover:text-ink hover:bg-zinc-200 transition-colors shrink-0 mr-1"
          title="Foto Soal (AI Scanner)"
          aria-label="Pindai Soal dengan Kamera"
        >
          <Camera className="w-4 h-4 stroke-[2]" />
        </button>

        <button
          type="button"
          onClick={() => router.push("/ai-tutor?voice=true")}
          className="flex items-center justify-center w-9 h-9 rounded-full bg-subtle text-muted hover:text-ink hover:bg-zinc-200 transition-colors shrink-0 mr-2"
          title="Suara"
          aria-label="Tanya dengan Suara"
        >
          <Mic className="w-4 h-4 stroke-[2]" />
        </button>

        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Tanya soal atau trik cepat..."
          className="flex-1 bg-transparent text-sm text-ink placeholder:text-muted/80 focus:outline-none min-w-0"
        />

        <button
          type="submit"
          className="flex items-center justify-center w-10 h-10 rounded-full bg-una-orange text-white shadow-glow hover:bg-una-orange-hover active:scale-95 transition-all shrink-0 ml-1.5"
          aria-label="Kirim pertanyaan ke UnaBot"
        >
          <ArrowRight className="w-4 h-4 stroke-[2.5]" />
        </button>
      </form>
    </div>
  );
}

