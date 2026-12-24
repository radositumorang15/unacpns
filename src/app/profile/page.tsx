"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { TopBar } from "@/components/nav/TopBar";
import { FloatingBottomDock } from "@/components/nav/FloatingBottomDock";
import { DesktopSidebar } from "@/components/nav/DesktopSidebar";
import { DesktopRightPanel } from "@/components/nav/DesktopRightPanel";
import { StatBox } from "@/components/cards/StatBox";
import { UpgradeBanner } from "@/components/cards/UpgradeBanner";
import { LogoutDialog } from "@/components/ui/LogoutDialog";
import { useUserStore } from "@/store/useUserStore";
import { FormationType } from "@/types/database";
import {
  Bell,
  HelpCircle,
  Settings,
  LogOut,
  ChevronRight,
  ShieldCheck,
  Target,
  Building,
  User,
  X,
  Check,
  Loader2,
  TrendingUp,
} from "lucide-react";

export default function ProfilePage() {
  const router = useRouter();
  const { user, profile, stats, loading, initialized, fetchUser, updateProfile, signOut } =
    useUserStore();

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isLogoutDialogOpen, setIsLogoutDialogOpen] = useState(false);
  const [editName, setEditName] = useState("");
  const [editFormation, setEditFormation] = useState<FormationType>("UMUM");
  const [editInstansi, setEditInstansi] = useState("");
  const [editTargetScore, setEditTargetScore] = useState(450);
  const [editExamDate, setEditExamDate] = useState("");
  const [notifEnabled, setNotifEnabled] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  useEffect(() => {
    if (profile) {
      setEditName(profile.full_name || "");
      setEditFormation(profile.target_formation || "UMUM");
      setEditInstansi(profile.target_instansi || "Kementerian Keuangan (Kemenkeu)");
      setEditTargetScore(profile.target_score || 450);
      setEditExamDate(profile.exam_date || "");
    }
    if (typeof window !== "undefined") {
      setNotifEnabled(localStorage.getItem("unacpns_notif_enabled") !== "false");
    }
  }, [profile]);

  const handleOpenEdit = () => {
    if (profile) {
      setEditName(profile.full_name || "");
      setEditFormation(profile.target_formation || "UMUM");
      setEditInstansi(profile.target_instansi || "Kementerian Keuangan (Kemenkeu)");
      setEditTargetScore(profile.target_score || 450);
    }
    setSaveSuccess(false);
    setSaveError(null);
    setIsEditModalOpen(true);
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSaveError(null);

    const res = await updateProfile({
      full_name: editName,
      target_formation: editFormation,
      target_instansi: editInstansi,
      target_score: editTargetScore,
      exam_date: editExamDate || undefined,
    });

    setSaving(false);
    if (res.error) {
      setSaveError(res.error);
    } else {
      setSaveSuccess(true);
      setTimeout(() => {
        setIsEditModalOpen(false);
        setSaveSuccess(false);
      }, 1200);
    }
  };

  const handleLogout = () => {
    setIsLogoutDialogOpen(true);
  };

  // Get Initials
  const getInitials = (name?: string) => {
    if (!name) return "PN";
    const parts = name.trim().split(" ");
    if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  };

  const displayName = profile?.full_name || user?.user_metadata?.full_name || "Pejuang NIP";
  const displayEmail = user?.email || (profile ? "Akun Terverifikasi" : "Tamu");
  const displayPlan = profile?.plan === "pro" ? "Pejuang Pro" : "Free Plan";
  const displayFormation = profile?.target_formation || "UMUM";
  const displayInstansi = profile?.target_instansi || "Belum ditentukan";
  const displayScore = profile?.target_score || 450;

  return (
    <div className="flex min-h-screen bg-canvas">
      <DesktopSidebar />

      <div className="flex-1 flex flex-col min-w-0 pb-28 md:pb-12">
        <TopBar />

        <main className="max-w-4xl w-full mx-auto px-4 sm:px-6 py-4 space-y-6">
          {/* 1. KARTU IDENTITAS PENGGUNA TERHUBUNG DENGAN SUPABASE */}
          <div className="p-5 sm:p-6 bg-surface rounded-hero border border-subtle shadow-soft flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-amber-400 to-orange-500 p-0.5 shadow-md shrink-0">
                <div className="w-full h-full rounded-full bg-white flex items-center justify-center font-extrabold text-xl text-una-orange">
                  {getInitials(displayName)}
                </div>
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-extrabold text-ink leading-tight">
                  {displayName}
                </h3>
                <p className="text-xs sm:text-sm text-muted">{displayEmail}</p>

                <div className="flex flex-wrap items-center gap-1.5 mt-2">
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                    <Target className="w-3 h-3" /> Formasi {displayFormation}
                  </span>
                  {profile?.target_instansi && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                      <Building className="w-3 h-3" /> {displayInstansi}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
                    <TrendingUp className="w-3 h-3" /> Target Skor: {displayScore}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-2">
              <span className="px-3.5 py-1 rounded-full bg-subtle text-ink font-bold text-xs border border-subtle">
                {displayPlan}
              </span>
              <button
                onClick={handleOpenEdit}
                className="text-xs font-bold text-una-orange hover:text-una-orange-hover hover:underline transition-colors"
              >
                Ubah Profil Target →
              </button>
            </div>
          </div>

          {/* 2. TIGA KOTAK STATISTIK PASTEL DENGAN DATA NYATA */}
          <div className="grid grid-cols-3 gap-3">
            <StatBox
              value={stats.completedTryouts > 0 ? String(stats.completedTryouts).padStart(2, "0") : "00"}
              label="Tryout Selesai"
              bgColor="bg-[#EDE7F6]"
              textColor="text-[#4A148C]"
            />
            <StatBox
              value={stats.passedTryouts > 0 ? String(stats.passedTryouts).padStart(2, "0") : "00"}
              label="Lulus PG"
              bgColor="bg-[#E8F5E9]"
              textColor="text-[#1B5E20]"
            />
            <StatBox
              value={stats.highestScore > 0 ? String(stats.highestScore) : "-"}
              label="Skor Tertinggi"
              bgColor="bg-[#E1F5FE]"
              textColor="text-[#0D47A1]"
            />
          </div>

          {/* 3. STATUS AKSES PENUH GRATIS */}
          <UpgradeBanner />

          {/* 4. DAFTAR SETELAN APLIKASI */}
          <div className="bg-surface rounded-hero border border-subtle shadow-soft divide-y divide-subtle overflow-hidden">
            {[
              {
                icon: ShieldCheck,
                title: "Target Formasi & Instansi",
                desc: `Formasi ${displayFormation} · ${displayInstansi} · Target ${displayScore}`,
                onClick: handleOpenEdit,
              },
              {
                icon: Settings,
                title: "Pengaturan Akun & Profil",
                desc: "Ubah nama, email, dan preferensi akun pejuang",
                onClick: handleOpenEdit,
              },
              {
                icon: Bell,
                title: "Notifikasi Belajar",
                desc: notifEnabled
                  ? "Aktif — pengingat latihan harian & jadwal tryout akbar menyala (klik untuk ubah)"
                  : "Nonaktif — klik untuk mengaktifkan kembali pengingat harian",
                onClick: () => {
                  const next = !notifEnabled;
                  setNotifEnabled(next);
                  if (typeof window !== "undefined") {
                    localStorage.setItem("unacpns_notif_enabled", String(next));
                  }
                },
              },
              {
                icon: HelpCircle,
                title: "Bantuan & FAQ",
                desc: "Tanya jawab seputar CAT BKN dan kendala aplikasi",
                onClick: () => router.push("/ai-tutor?q=" + encodeURIComponent("Bagaimana aturan passing grade CPNS 2026?")),
              },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <button
                  key={i}
                  onClick={item.onClick}
                  className="w-full flex items-center justify-between p-4 sm:p-5 hover:bg-canvas transition-colors text-left"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-full bg-subtle flex items-center justify-center text-ink shrink-0">
                      <Icon className="w-5 h-5 stroke-[1.8]" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-ink">{item.title}</h4>
                      <p className="text-xs text-muted leading-tight mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted shrink-0" />
                </button>
              );
            })}
          </div>

          {/* 5. TOMBOL KELUAR */}
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 py-3.5 rounded-full bg-surface border border-rose-200 text-rose-600 font-bold text-sm hover:bg-rose-50 transition-colors shadow-soft"
          >
            <LogOut className="w-4 h-4" />
            <span>Keluar dari Akun</span>
          </button>
        </main>
      </div>

      <DesktopRightPanel />
      <FloatingBottomDock />

      {/* DIALOG KONFIRMASI LOGOUT MODERN */}
      <LogoutDialog
        isOpen={isLogoutDialogOpen}
        onClose={() => setIsLogoutDialogOpen(false)}
      />

      {/* MODAL EDIT PROFIL TARGET */}
      {isEditModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/40 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-md bg-surface rounded-hero p-6 border border-subtle shadow-elevated relative">
            <button
              onClick={() => setIsEditModalOpen(false)}
              className="absolute top-5 right-5 p-1 rounded-full text-muted hover:text-ink hover:bg-subtle transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-una-orange/10 text-una-orange flex items-center justify-center">
                <Target className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-extrabold text-lg text-ink">Ubah Profil Pejuang NIP</h3>
                <p className="text-xs text-muted">Sesuaikan data target formasi dan instansi Anda</p>
              </div>
            </div>

            {saveSuccess && (
              <div className="mb-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600" />
                <span>Profil Pejuang berhasil diperbarui ke Supabase!</span>
              </div>
            )}

            {saveError && (
              <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
                {saveError}
              </div>
            )}

            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-ink mb-1">Nama Lengkap</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                  <input
                    type="text"
                    required
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="w-full h-10 pl-10 pr-4 rounded-xl bg-canvas border border-subtle text-xs sm:text-sm text-ink font-medium focus:outline-none focus:ring-2 focus:ring-una-orange/30"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-ink mb-1">Target Jalur Formasi</label>
                <select
                  value={editFormation}
                  onChange={(e) => setEditFormation(e.target.value as FormationType)}
                  className="w-full h-10 px-3 rounded-xl bg-canvas border border-subtle text-xs sm:text-sm text-ink font-semibold focus:outline-none focus:ring-2 focus:ring-una-orange/30"
                >
                  <option value="UMUM">Formasi Umum / Teknis (TWK 65 / TIU 80 / TKP 166)</option>
                  <option value="CUMLAUDE">Lulusan Terbaik / Cumlaude (Total 311, TIU 85)</option>
                  <option value="DISABILITAS">Penyandang Disabilitas (Total 286, TIU 60, 130 Menit)</option>
                  <option value="PAPUA">Putra/Putri Papua & 3T (Total 286, TIU 60)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-ink mb-1">Target Instansi Pilihan</label>
                <div className="relative">
                  <Building className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                  <input
                    type="text"
                    required
                    value={editInstansi}
                    onChange={(e) => setEditInstansi(e.target.value)}
                    placeholder="Contoh: Kementerian Keuangan, Kejaksaan RI, dll."
                    className="w-full h-10 pl-10 pr-4 rounded-xl bg-canvas border border-subtle text-xs sm:text-sm text-ink font-medium focus:outline-none focus:ring-2 focus:ring-una-orange/30"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-bold text-ink">Target Skor SKD</label>
                  <span className="font-mono font-bold text-sm text-una-orange">{editTargetScore} / 550</span>
                </div>
                <input
                  type="range"
                  min={320}
                  max={520}
                  step={5}
                  value={editTargetScore}
                  onChange={(e) => setEditTargetScore(Number(e.target.value))}
                  className="w-full accent-una-orange"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-ink mb-1">Perkiraan Tanggal Tes SKD</label>
                <input
                  type="date"
                  value={editExamDate}
                  onChange={(e) => setEditExamDate(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl bg-canvas border border-subtle text-xs sm:text-sm text-ink font-medium focus:outline-none focus:ring-2 focus:ring-una-orange/30"
                />
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="flex-1 py-2.5 rounded-full border border-subtle text-xs font-bold text-ink hover:bg-subtle transition-colors"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 py-2.5 rounded-full bg-una-orange text-white text-xs font-bold shadow-glow hover:bg-una-orange-hover transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {saving ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Menyimpan...</span>
                    </>
                  ) : (
                    <span>Simpan Perubahan</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
