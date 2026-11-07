"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ChevronLeft,
  Image as ImageIcon,
  Mic,
  Bookmark,
  History,
  Sparkles,
  Loader2,
} from "lucide-react";

export default function ScannerPage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [scanning, setScanning] = useState(false);
  const [progress, setProgress] = useState(75);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const processImageFile = async (file: File) => {
    setScanning(true);
    setProgress(30);

    const reader = new FileReader();
    reader.onload = async () => {
      const base64 = reader.result as string;
      setPreviewUrl(base64);
      setProgress(60);

      try {
        const res = await fetch("/api/ai/scanner", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ imageBase64: base64, mimeType: file.type || "image/jpeg" }),
        });

        setProgress(90);
        const data = await res.json();
        setProgress(100);

        setTimeout(() => {
          setScanning(false);
          const qText = data.extractedQuestion || "Analisis soal CPNS dari pindaian kamera";
          const sub = data.subtest || "TIU";
          router.push(`/ai-tutor?q=${encodeURIComponent(qText)}&subtest=${encodeURIComponent(sub)}`);
        }, 500);
      } catch {
        setProgress(100);
        setTimeout(() => {
          setScanning(false);
          router.push("/ai-tutor");
        }, 500);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleCapture = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    } else {
      setScanning(true);
      setProgress(40);
      setTimeout(() => setProgress(85), 600);
      setTimeout(() => {
        setProgress(100);
        setScanning(false);
        router.push("/ai-tutor");
      }, 1400);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processImageFile(file);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex flex-col justify-between p-4 sm:p-6 max-w-md mx-auto relative select-none">
      <input
        type="file"
        ref={fileInputRef}
        accept="image/*"
        capture="environment"
        onChange={handleFileChange}
        className="hidden"
      />

      {/* 1. TOP HEADER */}
      <header className="flex items-center justify-between py-2">
        <Link
          href="/dashboard"
          className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
        >
          <ChevronLeft className="w-6 h-6" />
        </Link>

        <div className="text-center">
          <span className="text-[11px] font-bold text-una-orange tracking-wider uppercase block">
            AI Scanner Gemini
          </span>
          <h2 className="text-base font-extrabold text-white">
            Pindai <span className="text-una-orange">soalmu...</span>
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => router.push("/library")}
            className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            title="Riwayat"
          >
            <History className="w-4 h-4" />
          </button>
          <button
            onClick={() => router.push("/library")}
            className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            title="Tersimpan"
          >
            <Bookmark className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* 2. VIEWFINDER AREA DENGAN CORNER BRACKETS & LASER SCAN */}
      <div className="relative flex-1 my-6 flex flex-col items-center justify-center">
        <div className="relative w-full aspect-[3/4] max-h-[55vh] rounded-3xl bg-zinc-900/80 border border-white/10 overflow-hidden flex items-center justify-center shadow-2xl">
          {/* 4 Corner Framing Brackets */}
          <div className="absolute top-4 left-4 w-8 h-8 border-t-4 border-l-4 border-una-orange rounded-tl-xl z-20" />
          <div className="absolute top-4 right-4 w-8 h-8 border-t-4 border-r-4 border-una-orange rounded-tr-xl z-20" />
          <div className="absolute bottom-4 left-4 w-8 h-8 border-b-4 border-l-4 border-una-orange rounded-bl-xl z-20" />
          <div className="absolute bottom-4 right-4 w-8 h-8 border-b-4 border-r-4 border-una-orange rounded-br-xl z-20" />

          {/* Animated Scanning Laser Line */}
          <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-una-orange to-transparent shadow-[0_0_15px_#FF6B00] animate-[bounce_3s_infinite] z-20" />

          {/* Live Preview / Placeholder */}
          {previewUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={previewUrl}
              alt="Pratinjau Soal"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="p-6 text-center space-y-2 text-zinc-400 z-10">
              <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto text-una-orange mb-2">
                <Sparkles className="w-6 h-6" />
              </div>
              <p className="text-xs font-semibold text-zinc-300">
                Arahkan kamera ke lembar soal cetak atau layar
              </p>
              <p className="text-[11px] text-zinc-500">
                Mendukung soal teks, gambar figural, dan rumus matematika
              </p>
            </div>
          )}
        </div>

        {/* Progress Bar (Sesuai Screenshot 3) */}
        <div className="w-full mt-5 px-4">
          <div className="w-full h-2.5 bg-zinc-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-una-orange rounded-full transition-all duration-300 shadow-glow"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-xs mt-2 text-zinc-400 font-medium">
            <span>
              {scanning ? "Menganalisis soal dengan Gemini Vision..." : "Memindai teks dan rumus"}
            </span>
            <span className="font-mono font-bold text-una-orange">{progress}%</span>
          </div>
        </div>
      </div>

      {/* 3. BOTTOM CAMERA CONTROLS */}
      <footer className="flex items-center justify-around py-4">
        {/* Gallery / File Picker */}
        <button
          onClick={() => fileInputRef.current?.click()}
          className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-300 hover:text-white hover:bg-zinc-700 transition-colors"
          aria-label="Pilih dari Galeri"
          title="Unggah Foto dari Galeri"
        >
          <ImageIcon className="w-5 h-5" />
        </button>

        {/* Large Black Shutter Button with Orange Ring */}
        <button
          onClick={handleCapture}
          disabled={scanning}
          className="w-20 h-20 rounded-full bg-zinc-900 border-4 border-una-orange shadow-glow flex items-center justify-center active:scale-95 transition-transform disabled:opacity-50"
          aria-label="Ambil Foto Soal"
        >
          {scanning ? (
            <Loader2 className="w-8 h-8 text-una-orange animate-spin" />
          ) : (
            <div className="w-14 h-14 rounded-full bg-white/90" />
          )}
        </button>

        {/* Voice Input */}
        <button
          onClick={() => router.push("/ai-tutor?voice=true")}
          className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-300 hover:text-white hover:bg-zinc-700 transition-colors"
          aria-label="Tanya dengan Suara"
          title="Tanya dengan Suara"
        >
          <Mic className="w-5 h-5" />
        </button>
      </footer>
    </div>
  );
}
