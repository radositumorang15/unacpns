"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import {
  Mail,
  Lock,
  ArrowRight,
  Sparkles,
  AlertCircle,
  Eye,
  EyeOff,
  CheckCircle2,
  Wand2,
} from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const supabase = createClient();

  const [authMode, setAuthMode] = useState<"password" | "magic">("password");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage(null);
    setInfoMessage(null);

    const cleanEmail = email.trim().replace(/,com$/i, ".com");
    const cleanPassword = password.trim();

    try {
      if (authMode === "magic") {
        const { error } = await supabase.auth.signInWithOtp({
          email: cleanEmail,
          options: {
            emailRedirectTo: `${window.location.origin}/auth/callback`,
          },
        });
        if (error) {
          setErrorMessage(error.message);
        } else {
          setInfoMessage(
            `Tautan masuk (Magic Link) telah dikirim ke ${cleanEmail}. Silakan cek kotak masuk atau folder spam.`
          );
        }
        return;
      }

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

  const handleGoogleLogin = async () => {
    setLoading(true);
    setErrorMessage(null);
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      });
      if (error) setErrorMessage(error.message);
    } catch (err: any) {
      setErrorMessage(err.message || "Gagal memulai login Google.");
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    const cleanEmail = email.trim().replace(/,com$/i, ".com");
    if (!cleanEmail) {
      setErrorMessage("Masukkan alamat email Anda terlebih dahulu lalu klik Lupa sandi.");
      return;
    }
    setLoading(true);
    setErrorMessage(null);
    setInfoMessage(null);
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(cleanEmail, {
        redirectTo: `${window.location.origin}/auth/callback`,
      });
      if (error) {
        setErrorMessage(error.message);
      } else {
        setInfoMessage(`Tautan reset kata sandi telah dikirim ke ${cleanEmail}.`);
      }
    } catch (err: any) {
      setErrorMessage(err.message || "Gagal mengirim tautan reset sandi.");
    } finally {
      setLoading(false);
    }
  };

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
            <span>Sesuai KepmenPAN-RB 321/2024 &amp; Standar CAT BKN</span>
          </div>
        </div>

        {/* Kolom Kanan: Form Masuk */}
        <div className="p-6 sm:p-10 flex flex-col justify-center">
          <div className="mb-5">
            <h1 className="text-2xl font-extrabold text-ink tracking-tight">
              Selamat Datang Kembali!
            </h1>
            <p className="text-xs sm:text-sm text-muted mt-1">
              Masuk dengan Google, Magic Link, atau Email &amp; Kata Sandi.
            </p>
          </div>

          {/* Google OAuth Button (FR-A1) */}
          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={loading}
            className="w-full py-2.5 px-4 rounded-full bg-surface border border-subtle text-ink font-bold text-xs sm:text-sm hover:bg-canvas transition-colors flex items-center justify-center gap-2.5 shadow-soft mb-4 disabled:opacity-50"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z" />
              <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z" />
              <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z" />
              <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z" />
            </svg>
            <span>Lanjutkan dengan Google</span>
          </button>

          <div className="flex items-center gap-3 mb-4">
            <div className="h-px bg-subtle flex-1" />
            <span className="text-[11px] font-semibold text-muted">atau masuk via email</span>
            <div className="h-px bg-subtle flex-1" />
          </div>

          {/* Mode Toggle: Password vs Magic Link */}
          <div className="grid grid-cols-2 p-1 rounded-full bg-subtle mb-4 text-xs font-bold">
            <button
              type="button"
              onClick={() => setAuthMode("password")}
              className={`py-1.5 rounded-full transition-all ${
                authMode === "password" ? "bg-surface text-ink shadow-sm" : "text-muted"
              }`}
            >
              Email &amp; Sandi
            </button>
            <button
              type="button"
              onClick={() => setAuthMode("magic")}
              className={`py-1.5 rounded-full transition-all flex items-center justify-center gap-1 ${
                authMode === "magic" ? "bg-surface text-ink shadow-sm" : "text-muted"
              }`}
            >
              <Wand2 className="w-3.5 h-3.5 text-una-orange" />
              <span>Magic Link</span>
            </button>
          </div>

          {errorMessage && (
            <div className="mb-4 p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
              <span>{errorMessage}</span>
            </div>
          )}

          {infoMessage && (
            <div className="mb-4 p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600" />
              <span>{infoMessage}</span>
            </div>
          )}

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

            {authMode === "password" && (
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-bold text-ink">Kata Sandi</label>
                  <button
                    type="button"
                    onClick={handleForgotPassword}
                    className="text-[11px] text-una-orange font-semibold hover:underline"
                  >
                    Lupa sandi?
                  </button>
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
                    aria-label={showPassword ? "Sembunyikan sandi" : "Tampilkan sandi"}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-full bg-una-orange text-white font-bold text-xs sm:text-sm shadow-glow hover:bg-una-orange-hover active:scale-98 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <span>Memproses...</span>
              ) : authMode === "magic" ? (
                <>
                  <span>Kirim Magic Link ke Email</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              ) : (
                <>
                  <span>Masuk ke Akun</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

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
