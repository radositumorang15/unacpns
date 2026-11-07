"use client";

import { useState } from "react";
import Image from "next/image";
import { TopBar } from "@/components/nav/TopBar";
import { FloatingBottomDock } from "@/components/nav/FloatingBottomDock";
import { DesktopSidebar } from "@/components/nav/DesktopSidebar";
import { DesktopRightPanel } from "@/components/nav/DesktopRightPanel";
import { SubjectCard } from "@/components/cards/SubjectCard";
import { Search, Sparkles } from "lucide-react";

export default function MateriPage() {
  const [activeFilter, setActiveFilter] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");

  const filters = ["Semua", "Coba gratis", "Terpopuler", "TWK", "TIU", "TKP", "Tryout Akbar"];

  const subjects = [
    {
      id: "twk-1",
      subtest: "TWK" as const,
      title: "Nasionalisme & Wawasan Kebangsaan",
      description: "Memahami sejarah pergerakan nasional, nilai Pancasila, dan integrasi bangsa dalam konteks NKRI.",
      questionCount: 30,
      viewsCount: "8,4 rb",
    },
    {
      id: "tiu-1",
      subtest: "TIU" as const,
      title: "Kemampuan Numerik & Deret Cepat",
      description: "Pola bilangan, aljabar praktis, pecahan, dan rumus trik 10 detik tanpa hitung manual panjang.",
      questionCount: 35,
      viewsCount: "12,1 rb",
    },
    {
      id: "tkp-1",
      subtest: "TKP" as const,
      title: "Pelayanan Publik & Jejaring Kerja",
      description: "Kupas tuntas pola jawaban dengan skor maksimal 5 pada studi kasus birokrasi dan etika ASN.",
      questionCount: 45,
      viewsCount: "9,6 rb",
    },
    {
      id: "vip-1",
      subtest: "VIP" as const,
      title: "Tryout Akbar Nasional SKD CPNS 2026",
      description: "Paket simulasi 110 soal resmi sesuai KepmenPAN-RB 321/2024. Lengkap dengan sistem CAT & perangkingan.",
      questionCount: 110,
      viewsCount: "15,8 rb",
      href: "/ujian/start?pkg=11111111-1111-1111-1111-111111111111",
      actionText: "Mulai CAT",
    },
    {
      id: "twk-2",
      subtest: "TWK" as const,
      title: "Pilar Negara & Amandemen UUD 1945",
      description: "Hafalan pasal penting, tugas lembaga negara MPR/DPR/Presiden/MK/MA, dan sistem ketatanegaraan.",
      questionCount: 30,
      viewsCount: "7,9 rb",
    },
    {
      id: "tiu-2",
      subtest: "TIU" as const,
      title: "Logika Silogisme & Kemampuan Figural",
      description: "Penarikan kesimpulan modus ponens/tollens, silogisme kuantor, dan rotasi pencerminan pola 3D.",
      questionCount: 35,
      viewsCount: "11,3 rb",
    },
  ];

  const filteredSubjects = subjects.filter((s) => {
    if (activeFilter === "TWK") return s.subtest === "TWK";
    if (activeFilter === "TIU") return s.subtest === "TIU";
    if (activeFilter === "TKP") return s.subtest === "TKP";
    if (activeFilter === "Tryout Akbar") return s.subtest === "VIP";
    return true;
  });

  return (
    <div className="flex min-h-screen bg-canvas">
      <DesktopSidebar />

      <div className="flex-1 flex flex-col min-w-0 pb-28 md:pb-12">
        <TopBar />

        <main className="max-w-4xl w-full mx-auto px-4 sm:px-6 py-4 space-y-6">
          {/* Header Banner Inspiratif */}
          <div className="relative p-5 sm:p-6 bg-peach rounded-hero overflow-hidden shadow-soft flex items-center justify-between">
            <div className="relative z-10 max-w-md">
              <span className="inline-flex items-center gap-1 text-xs font-bold text-una-orange mb-1">
                <Sparkles className="w-3.5 h-3.5" /> Eksplorasi Kurikulum
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-ink tracking-tight leading-snug">
                Siap bantu kamu tembus NIP dengan{" "}
                <span className="text-una-orange">10.000+ pembahasan</span>
              </h2>
            </div>

            <div className="relative w-24 h-24 sm:w-28 sm:h-28 shrink-0 animate-3d-float">
              <Image
                src="/assets/3d/unabot-mascot.webp"
                alt="UnaBot Mascot"
                fill
                className="object-contain"
              />
            </div>
          </div>

          {/* Search Input Bar */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari rumus, pasal, atau kata kunci topik..."
              className="w-full h-12 pl-11 pr-4 bg-surface rounded-full border border-subtle shadow-soft text-sm text-ink placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-una-orange/40"
            />
          </div>

          {/* Filter Pills (Scroll Horizontal di Mobile) */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
            {filters.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all shadow-sm ${
                    isActive
                      ? "bg-una-orange text-white shadow-glow"
                      : "bg-surface text-ink hover:bg-subtle border border-subtle"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>

          {/* Grid Subjek Cards */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-extrabold text-ink tracking-tight">
                Subjek & Topik Pilihan
              </h3>
              <span className="text-xs text-muted font-medium">
                {filteredSubjects.length} modul aktif
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredSubjects.map((item) => (
                <SubjectCard key={item.id} {...item} />
              ))}
            </div>
          </section>
        </main>
      </div>

      <DesktopRightPanel />
      <FloatingBottomDock />
    </div>
  );
}

