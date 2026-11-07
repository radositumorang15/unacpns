"use client";

import { useState } from "react";
import Image from "next/image";
import { LogOut, X, Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

interface LogoutDialogProps {
  isOpen: boolean;
  onClose: () => void;
}

export function LogoutDialog({ isOpen, onClose }: LogoutDialogProps) {
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleConfirmLogout = async () => {
    setLoading(true);

    try {
      // 1. Client-side Supabase sign out
      const supabase = createClient();
      await supabase.auth.signOut();
    } catch (err) {
      console.warn("Client signOut warning:", err);
    }

    try {
      // 2. Server-side cookie clear
      await fetch("/api/auth/logout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });
    } catch (err) {
      console.warn("Server logout API warning:", err);
    }

    // 3. Clear guest cookie and local storage
    document.cookie = "unacpns_guest=; path=/; max-age=0; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    if (typeof window !== "undefined") {
      localStorage.removeItem("unacpns_profile");
      // 4. Force browser navigation to login page
      window.location.href = "/login";
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/50 backdrop-blur-md animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="logout-dialog-title"
    >
      <div className="relative w-full max-w-sm bg-surface rounded-hero p-6 sm:p-7 border border-subtle shadow-elevated text-center space-y-4 animate-in zoom-in-95 duration-200">
        {/* Close Button */}
        <button
          onClick={onClose}
          disabled={loading}
          className="absolute top-4 right-4 p-1 rounded-full text-muted hover:text-ink hover:bg-subtle transition-colors disabled:opacity-50"
          aria-label="Tutup dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {/* 3D Mascot / Icon Illustration */}
        <div className="relative w-20 h-20 mx-auto animate-3d-float my-1">
          <Image
            src="/assets/3d/unabot-mascot.webp"
            alt="UnaBot Pamit"
            fill
            className="object-contain drop-shadow-[0_8px_16px_rgba(0,0,0,0.12)]"
          />
        </div>

        {/* Header Content */}
        <div className="space-y-1.5">
          <h3
            id="logout-dialog-title"
            className="text-lg sm:text-xl font-extrabold text-ink tracking-tight"
          >
            Keluar dari Akun Pejuang NIP?
          </h3>
          <p className="text-xs text-muted leading-relaxed px-2">
            Seluruh catatan belajar dan progres tryout Anda aman tersimpan di cloud. Anda dapat masuk kembali kapan saja dengan email terdaftar.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2.5 pt-2">
          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="flex-1 py-2.5 px-4 rounded-full border border-subtle text-xs sm:text-sm font-bold text-ink hover:bg-subtle transition-colors disabled:opacity-50"
          >
            Batal
          </button>

          <button
            type="button"
            onClick={handleConfirmLogout}
            disabled={loading}
            className="flex-1 py-2.5 px-4 rounded-full bg-rose-600 hover:bg-rose-700 text-white text-xs sm:text-sm font-bold shadow-soft transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Keluar...</span>
              </>
            ) : (
              <>
                <LogOut className="w-4 h-4 stroke-[2.2]" />
                <span>Ya, Keluar</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

