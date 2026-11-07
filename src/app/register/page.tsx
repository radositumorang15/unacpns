"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import {
  Mail,
  Lock,
  User,
  Target,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  Sparkles,
  AlertTriangle,
  ExternalLink,
} from "lucide-react";
import { FormationType } from "@/types/database";

export default function RegisterPage() {
  const router = useRouter();
  const supabase = createClient();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [formation, setFormation] = useState<FormationType>("UMUM");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isRateLimited, setIsRateLimited] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage(null);
    setIsRateLimited(false);

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName,
            target_formation: formation,
          },
        },
      });

      if (error) {
        setErrorMessage(error.message);
        // Supabase Auth membatasi 3 email/jam pada free tier bawaan SMTP
        setIsRateLimited(true);
      } else {
        if (data.session) {
          router.push("/onboarding");
        } else {
          // Berhasil signup tapi butuh konfirmasi
          document.cookie = "unacpns_guest=true; path=/; max-age=86400";
          router.push("/onboarding");
        }
      }
    } catch (err: any) {
      setErrorMessage(err.message || "Gagal melakukan pendaftaran.");
      setIsRateLimited(true);
    } finally {
      setLoading(false);
    }
  };

  const handleBypassDirect = () => {
    document.cookie = "unacpns_guest=true; path=/; max-age=86400";
    if (typeof window !== "undefined") {
      localStorage.setItem(
        "unacpns_profile",
        JSON.stringify({
          fullName: fullName || "Pejuang NIP",
          email: email || "user@cpns.id",
          formation,
        })
      );
    }
    router.push("/onboarding");
  };

  const handleGoogleSignUp = async () => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      });
      if (error) setErrorMessage(error.message);
    } catch (err: any) {
      setErrorMessage(err.message || "Gagal membuka pendaftaran Google.");
    }
  };

  return (
    <div className="min-h-screen bg-canvas flex flex-col justify-center py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 rounded-hero bg-surface border border-subtle shadow-soft overflow-hidden">
        {/* Kolom Kiri: Visual 3D & Benefit */}
        <div className="hidden lg:flex flex-col justify-between p-10 bg-gradient-to-br from-[#EAEFCB]/80 to-[#FDEBDD]/80 border-r border-subtle">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-una-orange text-white font-extrabold flex items-center justify-center text-lg shadow-glow">
              U
            </div>
            <span className="font-extrabold text-xl text-ink tracking-tight">
              Una<span className="text-una-orange">CPNS</span>
            </span>
          </div>

          <div className="my-auto text-center py-4">
            <div className="relative w-56 h-56 mx-auto mb-4 animate-3d-float">
              <Image
                src="/assets/3d/banner-cat-toga.webp"
                alt="Persiapan SKD CPNS"
                fill
                sizes="(max-width: 768px) 100vw, 250px"
                priority
                className="object-contain drop-shadow-[0_12px_16px_rgba(0,0,0,0.12)]"
              />
            </div>
            <h2 className="text-xl font-extrabold text-ink leading-snug">
              Mulai Perjalanan Menuju <span className="text-una-orange">NIP 2026</span>
            </h2>
            <div className="mt-4 space-y-2 text-left max-w-xs mx-auto text-xs text-ink/80">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Simulasi CAT 110 soal resmi server-side</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Asisten Belajar UnaBot AI 24/7</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Passing grade & radar evaluasi kelemahan</span>
              </div>
            </div>
          </div>

          <p className="text-[11px] text-muted text-center">
            Privasi data terjamin & aman sesuai regulasi UU PDP
          </p>
        </div>

        {/* Kolom Kanan: Form Pendaftaran */}
        <div className="p-6 sm:p-10 flex flex-col justify-center">
          <div className="mb-5">
            <h1 className="text-2xl font-extrabold text-ink tracking-tight">
              Buat Akun Pejuang NIP 🎯
            </h1>
            <p className="text-xs sm:text-sm text-muted mt-1">
              Daftar gratis dan mulai latihan tryout dengan sistem CAT BKN asli.
            </p>
          </div>

          {/* Banner Solusi Khusus Jika Terkena Rate Limit Supabase */}
          {isRateLimited ? (
            <div className="mb-5 p-4 rounded-2xl bg-amber-50 border-2 border-amber-300 text-amber-950 space-y-3 animate-in fade-in">
              <div className="flex items-start gap-2.5">
                <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-extrabold text-xs sm:text-sm text-amber-950">
                    Limit Pengiriman Email Supabase Tercapai ({errorMessage})
                  </h4>
                  <p className="text-[11px] text-amber-900/90 mt-1 leading-relaxed">
                    Server Supabase gratis membatasi maksimal <strong>3 email verifikasi per jam</strong>.
                  </p>
                  <p className="text-[11px] text-amber-900/90 mt-1 leading-relaxed">
                    <strong>Solusi di Supabase:</strong> Buka pengaturan email lalu matikan toggle <strong>&quot;Confirm email&quot;</strong> agar pendaftaran langsung aktif tanpa kirim email verifikasi:
                  </p>
                  <a
                    href="https://supabase.com/dashboard/project/vphjjtnngnafggcclnng/auth/providers"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-bold text-una-orange underline hover:text-una-orange-hover text-xs mt-1"
                  >
                    <span>Buka Supabase Auth Providers</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Tombol Solusi Instan */}
              <button
                type="button"
                onClick={handleBypassDirect}
                className="w-full py-3 px-4 rounded-xl bg-una-orange hover:bg-una-orange-hover text-white font-extrabold text-xs sm:text-sm transition-all shadow-glow flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>Lanjutkan Langsung Tanpa Verifikasi Email →</span>
              </button>
            </div>
          ) : errorMessage ? (
            <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          ) : null}

          {/* Tombol Google OAuth */}
          <button
            type="button"
            onClick={handleGoogleSignUp}
            className="w-full flex items-center justify-center gap-3 py-2.5 rounded-full bg-white border border-subtle text-ink font-bold text-xs sm:text-sm hover:bg-canvas shadow-sm transition-all mb-4"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            <span>Daftar Cepat dengan Google</span>
          </button>

          <div className="relative flex items-center justify-center my-3">
            <div className="border-t border-subtle w-full" />
            <span className="bg-surface px-3 text-[11px] text-muted uppercase tracking-wider font-semibold">
              atau isi data
            </span>
          </div>

          <form onSubmit={handleRegister} className="space-y-3.5">
            <div>
              <label className="block text-xs font-bold text-ink mb-1">
                Nama Lengkap
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Nama Lengkap Anda"
                  className="w-full h-10 pl-10 pr-4 rounded-xl bg-canvas border border-subtle text-xs sm:text-sm text-ink placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-una-orange/30"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-ink mb-1">
                Alamat Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@email.com"
                  className="w-full h-10 pl-10 pr-4 rounded-xl bg-canvas border border-subtle text-xs sm:text-sm text-ink placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-una-orange/30"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-ink mb-1">
                Kata Sandi
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimal 6 karakter"
                  className="w-full h-10 pl-10 pr-4 rounded-xl bg-canvas border border-subtle text-xs sm:text-sm text-ink placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-una-orange/30"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-ink mb-1">
                Target Formasi Seleksi
              </label>
              <div className="relative">
                <Target className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                <select
                  value={formation}
                  onChange={(e) => setFormation(e.target.value as FormationType)}
                  className="w-full h-10 pl-10 pr-4 rounded-xl bg-canvas border border-subtle text-xs sm:text-sm text-ink font-semibold focus:outline-none"
                >
                  <option value="UMUM">Formasi Umum / Penjaga Tahanan (Passing Grade: 65/80/166)</option>
                  <option value="CUMLAUDE">Lulusan Terbaik / Cumlaude (Total 311, TIU 85)</option>
                  <option value="DISABILITAS">Penyandang Disabilitas (Total 286, TIU 60, 130 Menit)</option>
                  <option value="PAPUA">Putra/Putri Papua & 3T (Total 286, TIU 60)</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-full bg-una-orange text-white font-bold text-xs sm:text-sm shadow-glow hover:bg-una-orange-hover active:scale-98 transition-all flex items-center justify-center gap-2 disabled:opacity-50 mt-1"
            >
              {loading ? (
                <span>Mendaftarkan...</span>
              ) : (
                <>
                  <span>Daftar Akun Sekarang</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Opsi Langsung Masuk Tamu */}
          <button
            type="button"
            onClick={handleBypassDirect}
            className="w-full mt-3 py-2 rounded-full bg-una-orange-soft text-ink font-semibold text-xs hover:bg-orange-100 transition-colors"
          >
            Lewati Pendaftaran (Mode Uji Coba)
          </button>

          <p className="text-center text-xs text-muted mt-4">
            Sudah punya akun?{" "}
            <Link href="/login" className="font-bold text-una-orange hover:underline">
              Masuk di sini
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
