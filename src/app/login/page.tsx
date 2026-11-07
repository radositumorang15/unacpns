"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Mail, Lock, ArrowRight, Sparkles, AlertCircle, Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const supabase = createClient();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage(null);

    const cleanEmail = email.trim().replace(/,com$/i, ".com");
    const cleanPassword = password.trim();

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: cleanEmail,
        password: cleanPassword,
      });

      if (error) {
        setErrorMessage(error.message);
      } else if (data.session) {
        router.push("/dashboard");
        router.refresh();
      }
    } catch (err: any) {
      setErrorMessage(err.message || "Gagal masuk ke akun.");
    } finally {
      setLoading(false);
    }
  };

  // Login demo cepat tanpa registrasi jika sedang testing
  const handleQuickDemoLogin = () => {
    document.cookie = "unacpns_guest=true; path=/; max-age=86400";
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen bg-canvas flex flex-col justify-center py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 rounded-hero bg-surface border border-subtle shadow-soft overflow-hidden">
        {/* Kolom Kiri: Ilustrasi 3D & Motivasi (Desktop) */}
        <div className="hidden lg:flex flex-col justify-between p-10 bg-peach/70 border-r border-subtle relative overflow-hidden">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-una-orange text-white font-extrabold flex items-center justify-center text-lg shadow-glow">
              U
            </div>
            <span className="font-extrabold text-xl text-ink tracking-tight">
              Una<span className="text-una-orange">CPNS</span>
            </span>
          </div>

          <div className="my-auto text-center py-6">
            <div className="relative w-64 h-64 mx-auto mb-4 animate-3d-float">
              <Image
                src="/assets/3d/hero-pejuang-nip.webp"
                alt="Pejuang NIP CPNS"
                fill
                sizes="(max-width: 768px) 100vw, 300px"
                priority
                className="object-contain drop-shadow-[0_15px_20px_rgba(0,0,0,0.12)]"
              />
            </div>
            <h2 className="text-xl font-extrabold text-ink leading-snug">
              Raih NIP Impian dengan <span className="text-una-orange">Simulasi Akurat</span>
            </h2>
            <p className="text-xs text-muted mt-2 max-w-xs mx-auto">
              Simulasi CAT 110 soal resmi dan asistensi pintar UnaBot AI membantu persiapanmu setiap hari.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs text-ink/70">
            <Sparkles className="w-4 h-4 text-una-orange shrink-0" />
            <span>Sesuai KepmenPAN-RB 321/2024 & Standar CAT BKN</span>
          </div>
        </div>

        {/* Kolom Kanan: Form Masuk */}
        <div className="p-6 sm:p-10 flex flex-col justify-center">
          <div className="mb-6">
            <h1 className="text-2xl font-extrabold text-ink tracking-tight">
              Selamat Datang Kembali! 👋
            </h1>
            <p className="text-xs sm:text-sm text-muted mt-1">
              Masuk untuk melanjutkan latihan soal dan memantau progres belajarmu.
            </p>
          </div>

          {errorMessage && (
            <div className="mb-5 p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs space-y-1.5">
              <div className="flex items-center gap-2 font-bold text-rose-700">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
              <p className="text-[11px] text-rose-700/90 leading-relaxed">
                Pastikan penulisan email dan kata sandi sudah benar. Jika akun dibuat sebelum verifikasi email dimatikan, akun mungkin berstatus belum terkonfirmasi di database.
              </p>
            </div>
          )}

          {/* Form Email & Password */}
          <form onSubmit={handleEmailLogin} className="space-y-4">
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
                  className="w-full h-11 pl-10 pr-4 rounded-xl bg-canvas border border-subtle text-xs sm:text-sm text-ink placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-una-orange/30"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-bold text-ink">
                  Kata Sandi
                </label>
                <a href="#" className="text-[11px] text-una-orange font-semibold hover:underline">
                  Lupa sandi?
                </a>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full h-11 pl-10 pr-11 rounded-xl bg-canvas border border-subtle text-xs sm:text-sm text-ink placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-una-orange/30"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted hover:text-ink"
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
              className="w-full py-3 rounded-full bg-una-orange text-white font-bold text-xs sm:text-sm shadow-glow hover:bg-una-orange-hover active:scale-98 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <span>Memproses...</span>
              ) : (
                <>
                  <span>Masuk ke Akun</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Demo Login Shortcut */}
          <button
            type="button"
            onClick={handleQuickDemoLogin}
            className="w-full mt-3 py-2.5 rounded-full bg-una-orange-soft text-ink font-semibold text-xs hover:bg-orange-100 transition-colors"
          >
            Coba Mode Tamu (Tanpa Akun)
          </button>

          <p className="text-center text-xs text-muted mt-6">
            Belum punya akun?{" "}
            <Link href="/register" className="font-bold text-una-orange hover:underline">
              Daftar Sekarang
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
