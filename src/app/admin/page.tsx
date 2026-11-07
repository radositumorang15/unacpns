"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FileText,
  Upload,
  Layers,
  Users,
  ShieldAlert,
  ArrowUpRight,
  ShieldCheck,
  AlertCircle,
  KeyRound,
  Database,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { useUserStore } from "@/store/useUserStore";

export default function AdminDashboardPage() {
  const router = useRouter();
  const { user, profile, loading, initialized, fetchUser } = useUserStore();

  const [seeding, setSeeding] = useState(false);
  const [seedResult, setSeedResult] = useState<string | null>(null);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  const handleSeedDatabase = async () => {
    setSeeding(true);
    setSeedResult(null);

    try {
      const res = await fetch("/api/admin/seed", { method: "POST" });
      const data = await res.json();
      if (res.ok) {
        setSeedResult(`Berhasil! ${data.insertedCount || 8} soal resmi terbit ke Supabase.`);
      } else {
        setSeedResult(data.error || "Gagal melakukan seeding.");
      }
    } catch (err: any) {
      setSeedResult(err.message || "Gagal menghubungi server.");
    } finally {
      setSeeding(false);
      setTimeout(() => setSeedResult(null), 6000);
    }
  };

  const stats = [
    { label: "Pengguna Aktif Hari Ini", value: "3.420", icon: Users, change: "+12%" },
    { label: "Sesi Tryout Selesai", value: "1.180", icon: Layers, change: "+8%" },
    { label: "Soal Bank Terbit", value: "850", icon: FileText, change: "110 siap" },
    { label: "Draf Perlu Review", value: "14", icon: ShieldAlert, change: "Prioritas" },
  ];

  // Role Gate check
  const isAuthorizedAdmin =
    profile?.role === "admin" || profile?.role === "editor";

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 flex">
      {/* Admin Sidebar */}
      <AdminSidebar />

      {/* Admin Main Content */}
      <main className="flex-1 p-6 sm:p-8 overflow-y-auto">
        {/* Warning Banner if user is not yet promoted to admin */}
        {initialized && !isAuthorizedAdmin && (
          <div className="mb-6 p-4 rounded-xl bg-amber-50 border border-amber-300 text-amber-950 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-extrabold text-sm">
                  Mode Pengembang: Peran Akun Anda Saat Ini Adalah &apos;{profile?.role || "user"}&apos;
                </h4>
                <p className="text-xs text-amber-900 mt-0.5">
                  Untuk mengaktifkan hak akses Administrator penuh pada akun Anda, silakan masuk melalui portal admin.
                </p>
              </div>
            </div>
            <Link
              href="/admin/login"
              className="px-4 py-2 rounded-lg bg-una-orange hover:bg-una-orange-hover text-white text-xs font-bold transition-all shrink-0 flex items-center gap-1.5"
            >
              <KeyRound className="w-4 h-4" />
              <span>Login Portal Admin</span>
            </Link>
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-200 mb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h1 className="text-2xl font-extrabold tracking-tight text-zinc-900">
                Panel Pengelola UnaCPNS
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold uppercase border border-emerald-300">
                Live Supabase
              </span>
            </div>
            <p className="text-xs text-zinc-500">
              Pengelolaan bank soal resmi BKN, impor PDF otomatis, validasi bobot TKP 1-5, dan paket ujian 110 soal.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleSeedDatabase}
              disabled={seeding}
              className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors flex items-center gap-1.5 shadow-sm disabled:opacity-50"
              title="Isi database dengan paket soal resmi SKD awal"
            >
              {seeding ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Memproses Seed...</span>
                </>
              ) : (
                <>
                  <Database className="w-3.5 h-3.5" />
                  <span>Seed Bank Soal Awal</span>
                </>
              )}
            </button>

            <Link
              href="/dashboard"
              className="px-4 py-2 rounded-lg bg-zinc-900 text-white font-bold text-xs hover:bg-zinc-800 transition-colors flex items-center gap-1.5"
            >
              <span>Buka Tampilan Peserta</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {seedResult && (
          <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{seedResult}</span>
          </div>
        )}

        {/* Top Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={i}
                className="p-5 bg-white rounded-xl border border-zinc-200 shadow-sm flex flex-col justify-between"
              >
                <div className="flex items-center justify-between mb-3 text-zinc-500">
                  <span className="text-xs font-semibold">{s.label}</span>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-2xl font-mono font-extrabold text-zinc-900">
                    {s.value}
                  </span>
                  <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                    {s.change}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card Impor PDF */}
          <div className="p-6 bg-white rounded-xl border border-zinc-200 shadow-sm">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-una-orange-soft text-una-orange flex items-center justify-center font-bold">
                <Upload className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-base text-zinc-900">
                  Pipeline Impor Soal dari PDF
                </h3>
                <p className="text-xs text-zinc-500">
                  Parsing otomatis 110 nomor, opsi A-E, dan deteksi gambar figural
                </p>
              </div>
            </div>
            <p className="text-xs text-zinc-600 leading-relaxed my-4">
              Unggah dokumen PDF soal tryout atau kisi-kisi. Sistem akan memisahkan soal secara paralel, mengekstrak gambar, dan menyajikan layar review berdampingan.
            </p>
            <Link
              href="/admin/impor"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-una-orange text-white font-bold text-xs hover:bg-una-orange-hover transition-colors"
            >
              <span>Buka Menu Impor PDF</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Card Bank Soal */}
          <div className="p-6 bg-white rounded-xl border border-zinc-200 shadow-sm">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-base text-zinc-900">
                  Input Soal Manual & Bobot TKP
                </h3>
                <p className="text-xs text-zinc-500">
                  Editor Markdown KaTeX dengan validasi bobot unik 5 sampai 1
                </p>
              </div>
            </div>
            <p className="text-xs text-zinc-600 leading-relaxed my-4">
              Kunci jawaban dan pembahasan langsung disimpan terisolasi di tabel khusus yang tidak bisa diakses selama ujian peserta berlangsung.
            </p>
            <Link
              href="/admin/soal"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-zinc-900 text-white font-bold text-xs hover:bg-zinc-800 transition-colors"
            >
              <span>Kelola Bank Soal</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
