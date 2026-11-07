"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import {
  ShieldAlert,
  ShieldCheck,
  Mail,
  Lock,
  ArrowRight,
  Loader2,
  AlertCircle,
  KeyRound,
  CheckCircle2,
  Eye,
  EyeOff,
  Sparkles,
} from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const supabase = createClient();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [canPromote, setCanPromote] = useState(false);
  const [promoteUserId, setPromoteUserId] = useState<string | null>(null);
  const [promotedSuccess, setPromotedSuccess] = useState(false);

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage(null);
    setCanPromote(false);

    const cleanEmail = email.trim().replace(/,com$/i, ".com");
    const cleanPassword = password.trim();

    try {
      // 1. Sign in with Supabase
      const { data, error } = await supabase.auth.signInWithPassword({
        email: cleanEmail,
        password: cleanPassword,
      });

      if (error) {
        setErrorMessage(error.message);
        setLoading(false);
        return;
      }

      if (!data.user) {
        setErrorMessage("Data autentikasi pengguna tidak ditemukan.");
        setLoading(false);
        return;
      }

      // 2. Check profile role
      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("role, full_name")
        .eq("id", data.user.id)
        .maybeSingle();

      if (profileError) {
        setErrorMessage("Gagal memverifikasi hak akses profil admin: " + profileError.message);
        setLoading(false);
        return;
      }

      // 3. Verify admin/editor privilege
      if (profile?.role === "admin" || profile?.role === "editor") {
        router.push("/admin");
        router.refresh();
      } else {
        // Akun terdaftar tapi masih bertaraf 'user' biasa
        setErrorMessage(
          `Akun ${email} terdaftar sebagai '${profile?.role || "user"}' (Bukan Administrator).`
        );
        setPromoteUserId(data.user.id);
        setCanPromote(true);
      }
    } catch (err: any) {
      setErrorMessage(err.message || "Terjadi kesalahan saat masuk ke panel admin.");
    } finally {
      setLoading(false);
    }
  };

  // Helper untuk pemilik proyek memberikan hak akses admin pada akunnya
  const handlePromoteToAdmin = async () => {
    if (!promoteUserId) return;
    setLoading(true);
    try {
      const res = await fetch("/api/admin/promote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: promoteUserId }),
      });

      const result = await res.json();
      if (res.ok && result.success) {
        setPromotedSuccess(true);
        setTimeout(() => {
          router.push("/admin");
          router.refresh();
        }, 1200);
      } else {
        setErrorMessage(result.error || "Gagal mempromosikan akun ke admin.");
      }
    } catch (err: any) {
      setErrorMessage(err.message || "Gagal menghubungi server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col justify-center py-10 px-4 sm:px-6">
      <div className="max-w-md w-full mx-auto bg-zinc-900 rounded-2xl border border-zinc-800 shadow-2xl p-6 sm:p-8 space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-una-orange/20 text-una-orange border border-una-orange/30 mb-2">
            <KeyRound className="w-6 h-6" />
          </div>
          <div className="flex items-center justify-center gap-2">
            <span className="font-extrabold text-xl tracking-tight text-white">
              Una<span className="text-una-orange">CPNS</span>
            </span>
            <span className="px-2 py-0.5 rounded-md bg-zinc-800 border border-zinc-700 text-[10px] font-bold text-zinc-300 uppercase tracking-wider">
              Staff Portal
            </span>
          </div>
          <h1 className="text-lg font-bold text-zinc-200">
            Masuk ke Panel Administrator
          </h1>
          <p className="text-xs text-zinc-400">
            Akses khusus tim editor soal, reviewer, dan administrator sistem.
          </p>
        </div>

        {/* Error Alert */}
        {errorMessage && (
          <div className="p-3.5 rounded-xl bg-rose-950/60 border border-rose-800 text-rose-200 text-xs space-y-2">
            <div className="flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>

            {/* Opsi Promosi Cepat untuk Pemilik Akun */}
            {canPromote && (
              <div className="pt-2 border-t border-rose-800/60">
                <p className="text-[11px] text-rose-300 mb-2">
                  Apakah Anda pemilik sistem ini dan ingin mengaktifkan peran <strong>Admin</strong> untuk akun ini?
                </p>
                <button
                  type="button"
                  onClick={handlePromoteToAdmin}
                  disabled={loading}
                  className="w-full py-2 px-3 rounded-lg bg-una-orange hover:bg-una-orange-hover text-white text-xs font-bold transition-all shadow-md flex items-center justify-center gap-1.5"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Jadikan Akun Ini Admin &amp; Masuk →</span>
                </button>
              </div>
            )}
          </div>
        )}

        {promotedSuccess && (
          <div className="p-3.5 rounded-xl bg-emerald-950/60 border border-emerald-800 text-emerald-200 text-xs flex items-center gap-2 font-bold">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Peran Admin berhasil diaktifkan! Mengalihkan ke dashboard...</span>
          </div>
        )}

        {/* Form Login Admin */}
        <form onSubmit={handleAdminLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-zinc-300 mb-1.5">
              Email Administrator
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@unacpns.id atau email Anda"
                className="w-full h-11 pl-10 pr-4 rounded-xl bg-zinc-800 border border-zinc-700 text-xs sm:text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-una-orange/40"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-bold text-zinc-300">
                Kata Sandi
              </label>
              <button
                type="button"
                onClick={() => {
                  setEmail("admin@gmail.com");
                  setPassword("12345678");
                }}
                className="text-[11px] text-una-orange hover:underline font-semibold flex items-center gap-1"
              >
                <Sparkles className="w-3 h-3" />
                <span>Isi Otomatis Kredensial Admin</span>
              </button>
            </div>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full h-11 pl-10 pr-11 rounded-xl bg-zinc-800 border border-zinc-700 text-xs sm:text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-una-orange/40"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-200"
                tabIndex={-1}
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-una-orange hover:bg-una-orange-hover text-white font-bold text-xs sm:text-sm shadow-glow transition-all flex items-center justify-center gap-2 disabled:opacity-50 mt-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Memverifikasi Akses Admin...</span>
              </>
            ) : (
              <>
                <span>Masuk ke Panel Admin</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <div className="pt-4 border-t border-zinc-800 text-center">
          <Link
            href="/dashboard"
            className="text-xs text-zinc-400 hover:text-white transition-colors"
          >
            ← Kembali ke Tampilan Peserta
          </Link>
        </div>
      </div>
    </div>
  );
}

