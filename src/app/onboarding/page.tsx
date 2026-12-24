"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import {
  Target,
  Building,
  TrendingUp,
  ArrowRight,
  ChevronLeft,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { FormationType } from "@/types/database";

export default function OnboardingPage() {
  const router = useRouter();
  const supabase = createClient();

  const [step, setStep] = useState(1);
  const [formation, setFormation] = useState<FormationType>("UMUM");
  const [instansi, setInstansi] = useState("Kementerian Hukum dan HAM");
  const [targetScore, setTargetScore] = useState(450);
  const [saving, setSaving] = useState(false);

  const handleFinish = async () => {
    setSaving(true);
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        await supabase
          .from("profiles")
          .update({
            target_formation: formation,
            target_instansi: instansi,
            target_score: targetScore,
          })
          .eq("id", user.id);
      }

      if (typeof window !== "undefined") {
        localStorage.setItem(
          "unacpns_profile",
          JSON.stringify({
            fullName: user?.user_metadata?.full_name || "Pejuang NIP",
            formation,
            instansi,
            targetScore,
          })
        );
      }
    } catch {
      // Continue even if offline
    } finally {
      setSaving(false);
      router.push("/dashboard");
    }
  };

  return (
    <div className="min-h-screen bg-canvas flex flex-col justify-center py-10 px-4 sm:px-6">
      <div className="max-w-md w-full mx-auto bg-surface rounded-hero p-6 sm:p-8 border border-subtle shadow-soft">
        {/* Progress Step Bar */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex gap-1.5 flex-1 mr-4">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`h-2 flex-1 rounded-full transition-all ${
                  s <= step ? "bg-una-orange" : "bg-subtle"
                }`}
              />
            ))}
          </div>
          <span className="text-xs font-mono font-bold text-muted">Langkah {step} dari 3</span>
        </div>

        {/* STEP 1: Pilih Formasi Target */}
        {step === 1 && (
          <div className="space-y-4 animate-in fade-in duration-200">
            <div className="flex items-center gap-2 text-una-orange">
              <Target className="w-5 h-5" />
              <span className="text-xs font-bold uppercase tracking-wider">Langkah 1</span>
            </div>
            <h2 className="text-xl font-extrabold text-ink leading-tight">
              Pilih Jalur Formasi CPNS Anda
            </h2>
            <p className="text-xs text-muted leading-relaxed">
              Formasi menentukan syarat passing grade resmi dan ambang batas kelulusan SKD Anda.
            </p>

            <div className="space-y-2.5 pt-2">
              {[
                {
                  id: "UMUM",
                  title: "Formasi Umum & Teknis",
                  pg: "TWK 65 · TIU 80 · TKP 166",
                },
                {
                  id: "CUMLAUDE",
                  title: "Lulusan Terbaik (Cumlaude)",
                  pg: "Total Nilai ≥ 311 · TIU ≥ 85",
                },
                {
                  id: "DISABILITAS",
                  title: "Penyandang Disabilitas",
                  pg: "Total Nilai ≥ 286 · TIU ≥ 60 · 130 Menit",
                },
                {
                  id: "PAPUA",
                  title: "Putra/Putri Papua & 3T",
                  pg: "Total Nilai ≥ 286 · TIU ≥ 60",
                },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFormation(item.id as FormationType)}
                  className={`w-full p-4 rounded-2xl text-left border transition-all flex items-center justify-between ${
                    formation === item.id
                      ? "bg-una-orange-soft border-una-orange ring-2 ring-una-orange shadow-sm"
                      : "bg-canvas/50 border-subtle hover:bg-subtle"
                  }`}
                >
                  <div>
                    <span className="block font-bold text-sm text-ink">{item.title}</span>
                    <span className="text-xs text-muted font-mono">{item.pg}</span>
                  </div>
                  {formation === item.id && (
                    <CheckCircle2 className="w-5 h-5 text-una-orange shrink-0 ml-2" />
                  )}
                </button>
              ))}
            </div>

            <button
              onClick={() => setStep(2)}
              className="w-full mt-4 py-3.5 rounded-full bg-una-orange text-white font-bold text-sm shadow-glow hover:bg-una-orange-hover flex items-center justify-center gap-2 transition-all"
            >
              <span>Lanjutkan</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* STEP 2: Instansi / Jabatan Impian */}
        {step === 2 && (
          <div className="space-y-4 animate-in fade-in duration-200">
            <div className="flex items-center gap-2 text-una-orange">
              <Building className="w-5 h-5" />
              <span className="text-xs font-bold uppercase tracking-wider">Langkah 2</span>
            </div>
            <h2 className="text-xl font-extrabold text-ink leading-tight">
              Pilih Instansi Impian Anda
            </h2>
            <p className="text-xs text-muted leading-relaxed">
              UnaBot akan mempersonalisasi soal dan target persaingan berdasarkan instansi target.
            </p>

            <div className="space-y-2.5 pt-2">
              {[
                "Kementerian Hukum dan HAM (Kemenkumham)",
                "Kementerian Keuangan (Kemenkeu)",
                "Kejaksaan Republik Indonesia",
                "Badan Kepegawaian Negara (BKN)",
                "Pemerintah Daerah (Provinsi / Kabupaten / Kota)",
                "Kementerian Komunikasi dan Informatika",
              ].map((inst) => (
                <button
                  key={inst}
                  type="button"
                  onClick={() => setInstansi(inst)}
                  className={`w-full p-3.5 rounded-2xl text-left border text-xs sm:text-sm font-semibold transition-all flex items-center justify-between ${
                    instansi === inst
                      ? "bg-una-orange-soft border-una-orange ring-2 ring-una-orange shadow-sm text-ink"
                      : "bg-canvas/50 border-subtle text-ink/80 hover:bg-subtle"
                  }`}
                >
                  <span>{inst}</span>
                  {instansi === inst && (
                    <CheckCircle2 className="w-4 h-4 text-una-orange shrink-0 ml-2" />
                  )}
                </button>
              ))}
            </div>

            <div>
              <label className="block text-xs font-bold text-ink mb-1">
                Atau tulis Instansi &amp; Jabatan impianmu:
              </label>
              <input
                type="text"
                value={instansi}
                onChange={(e) => setInstansi(e.target.value)}
                placeholder="Contoh: Analis Kebijakan - Kemenkeu"
                className="w-full h-11 px-4 rounded-xl bg-canvas border border-subtle text-xs sm:text-sm text-ink focus:outline-none focus:ring-2 focus:ring-una-orange/30"
              />
            </div>

            <div className="flex gap-2 pt-2">
              <button
                onClick={() => setStep(1)}
                className="py-3 px-4 rounded-full bg-subtle text-ink font-bold text-sm hover:bg-zinc-200"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => setStep(3)}
                className="flex-1 py-3.5 rounded-full bg-una-orange text-white font-bold text-sm shadow-glow hover:bg-una-orange-hover flex items-center justify-center gap-2 transition-all"
              >
                <span>Lanjutkan</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Target Skor SKD */}
        {step === 3 && (
          <div className="space-y-5 animate-in fade-in duration-200 text-center">
            <div className="flex items-center justify-center gap-2 text-una-orange">
              <TrendingUp className="w-5 h-5" />
              <span className="text-xs font-bold uppercase tracking-wider">Langkah 3</span>
            </div>
            <h2 className="text-xl font-extrabold text-ink leading-tight">
              Tentukan Target Skor SKD Anda
            </h2>
            <p className="text-xs text-muted leading-relaxed max-w-xs mx-auto">
              Skor maksimal SKD adalah 550. Target minimal aman untuk lolos perankingan adalah 420–460.
            </p>

            <div className="py-4 p-5 rounded-2xl bg-canvas border border-subtle">
              <span className="text-xs text-muted block mb-1">Target Skor Anda</span>
              <div className="flex items-baseline justify-center gap-2">
                <span className="text-5xl font-mono font-extrabold text-una-orange">
                  {targetScore}
                </span>
                <span className="text-sm font-mono text-muted">/ 550</span>
              </div>

              <input
                type="range"
                min={320}
                max={520}
                step={5}
                value={targetScore}
                onChange={(e) => setTargetScore(parseInt(e.target.value))}
                className="w-full mt-5 accent-una-orange cursor-pointer"
              />

              <div className="flex justify-between text-[11px] text-muted font-mono mt-1">
                <span>320 (Passing Grade)</span>
                <span>450 (Aman)</span>
                <span>520 (Top 1%)</span>
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                onClick={() => setStep(2)}
                className="py-3 px-4 rounded-full bg-subtle text-ink font-bold text-sm hover:bg-zinc-200"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleFinish}
                disabled={saving}
                className="flex-1 py-3.5 rounded-full bg-una-orange text-white font-bold text-sm shadow-glow hover:bg-una-orange-hover flex items-center justify-center gap-2 transition-all disabled:opacity-50"
              >
                <Sparkles className="w-4 h-4" />
                <span>{saving ? "Menyimpan..." : "Mulai Belajar Sekarang"}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

