"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { TopBar } from "@/components/nav/TopBar";
import { FloatingBottomDock } from "@/components/nav/FloatingBottomDock";
import { DesktopSidebar } from "@/components/nav/DesktopSidebar";
import { DesktopRightPanel } from "@/components/nav/DesktopRightPanel";
import { SubjectCard } from "@/components/cards/SubjectCard";
import { Search, Sparkles, BookOpen, Award, ArrowRight } from "lucide-react";

export default function MateriPage() {
  const [activeFilter, setActiveFilter] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");

  const filters = ["Semua", "TWK", "TIU", "TKP", "Terpopuler", "HOTS"];

  // 15 Topik Resmi Kurikulum SKD CPNS (KepmenPAN-RB 321/2024)
  // Jumlah soal sinkron dengan 3.000 bank soal yang tersimpan di Supabase
  const curriculumTopics = [
    // TWK (1-5)
    {
      id: "twk-1",
      topicId: 1,
      subtest: "TWK" as const,
      slug: "nasionalisme",
      title: "Nasionalisme & Wawasan Kebangsaan",
      description: "Menghayati nilai kebangsaan, cinta tanah air, sejarah pergerakan nasional, serta integrasi NKRI.",
      questionCount: 100,
      viewsCount: "12,4 rb",
      isHots: false,
    },
    {
      id: "twk-2",
      topicId: 2,
      subtest: "TWK" as const,
      slug: "integritas",
      title: "Integritas & Anti-Korupsi",
      description: "Kejujuran, keteguhan etika publik, nilai anti-korupsi KPK, dan transparansi aparatur sipil negara.",
      questionCount: 196,
      viewsCount: "9,8 rb",
      isHots: true,
    },
    {
      id: "twk-3",
      topicId: 3,
      subtest: "TWK" as const,
      slug: "bela-negara",
      title: "Bela Negara & Pertahanan",
      description: "Hak dan kewajiban warga negara, penanganan ancaman militer dan non-militer, serta cinta tanah air.",
      questionCount: 97,
      viewsCount: "8,1 rb",
      isHots: false,
    },
    {
      id: "twk-4",
      topicId: 4,
      subtest: "TWK" as const,
      slug: "pilar-negara",
      title: "Pilar Negara: Pancasila & UUD 1945",
      description: "Amandemen UUD 1945, hubungan lembaga tinggi negara, butir Pancasila, Bhinneka Tunggal Ika, dan NKRI.",
      questionCount: 336,
      viewsCount: "18,5 rb",
      isHots: true,
    },
    {
      id: "twk-5",
      topicId: 5,
      subtest: "TWK" as const,
      slug: "bahasa-indonesia",
      title: "Bahasa Indonesia & EYD V",
      description: "Penggunaan kalimat efektif, ejaan resmi EYD edisi V, pemahaman wacana paragraf, dan koherensi ide.",
      questionCount: 171,
      viewsCount: "7,3 rb",
      isHots: false,
    },

    // TIU (6-9)
    {
      id: "tiu-1",
      topicId: 6,
      subtest: "TIU" as const,
      slug: "kemampuan-verbal",
      title: "Kemampuan Verbal: Analogi & Silogisme",
      description: "Penalaran logis modus ponens/tollens, silogisme kuantor, analogi kata, dan penalaran analitis posisi.",
      questionCount: 391,
      viewsCount: "21,2 rb",
      isHots: true,
    },
    {
      id: "tiu-2",
      topicId: 7,
      subtest: "TIU" as const,
      slug: "kemampuan-numerik",
      title: "Kemampuan Numerik & Deret Angka",
      description: "Pola deret angka bertingkat, pola larik fibonacci, barisan aritmatika & geometri, dan trik hitung 10 detik.",
      questionCount: 350,
      viewsCount: "19,8 rb",
      isHots: true,
    },
    {
      id: "tiu-3",
      topicId: 8,
      subtest: "TIU" as const,
      slug: "berhitung-soal-cerita",
      title: "Berhitung Cepat & Aljabar Cerita",
      description: "Pecahan, persen, perbandingan senilai/berbalik nilai, kecepatan rata-rata, debit air, dan untung rugi.",
      questionCount: 245,
      viewsCount: "16,4 rb",
      isHots: false,
    },
    {
      id: "tiu-4",
      topicId: 9,
      subtest: "TIU" as const,
      slug: "kemampuan-figural",
      title: "Penalaran Figural: Pola 2D & 3D",
      description: "Serial pola gambar berputar, analogi bentuk, ketidaksamaan visual, serta pencerminan bangun ruang.",
      questionCount: 64,
      viewsCount: "14,7 rb",
      isHots: false,
    },

    // TKP (10-15)
    {
      id: "tkp-1",
      topicId: 10,
      subtest: "TKP" as const,
      slug: "pelayanan-publik",
      title: "Pelayanan Publik & Kepuasan Warga",
      description: "Orientasi melayani masyarakat tanpa pamrih, responsif menangani keluhan, dan integritas birokrasi ramah.",
      questionCount: 175,
      viewsCount: "15,2 rb",
      isHots: true,
    },
    {
      id: "tkp-2",
      topicId: 11,
      subtest: "TKP" as const,
      slug: "jejaring-kerja",
      title: "Jejaring Kerja & Kolaborasi Tim",
      description: "Membangun kemitraan strategis, negosiasi, sinergi lintas instansi, dan penyelesaian konflik kerja.",
      questionCount: 175,
      viewsCount: "11,9 rb",
      isHots: false,
    },
    {
      id: "tkp-3",
      topicId: 12,
      subtest: "TKP" as const,
      slug: "sosial-budaya",
      title: "Sosial Budaya & Perekat Bangsa",
      description: "Toleransi keberagaman suku & agama, adaptasi lingkungan baru, empati sosial, dan non-diskriminatif.",
      questionCount: 175,
      viewsCount: "10,8 rb",
      isHots: false,
    },
    {
      id: "tkp-4",
      topicId: 13,
      subtest: "TKP" as const,
      slug: "tik",
      title: "Teknologi Informasi & Komunikasi (TIK)",
      description: "Pemanfaatan sistem digital, adaptasi software pemerintahan (SPBE), kecerdasan buatan, dan keamanan data.",
      questionCount: 175,
      viewsCount: "13,6 rb",
      isHots: true,
    },
    {
      id: "tkp-5",
      topicId: 14,
      subtest: "TKP" as const,
      slug: "profesionalisme",
      title: "Profesionalisme ASN & Kinerja Unggul",
      description: "Dedikasi tugas kedinasan, disiplin waktu, target terukur, etos kerja tinggi, dan pemisahan urusan pribadi.",
      questionCount: 176,
      viewsCount: "14,1 rb",
      isHots: false,
    },
    {
      id: "tkp-6",
      topicId: 15,
      subtest: "TKP" as const,
      slug: "anti-radikalisme",
      title: "Anti-Radikalisme & Komitmen Negara",
      description: "Mendeteksi paham ekstremisme, membentengi lingkungan kerja dari intoleransi, dan setia pada Pancasila.",
      questionCount: 174,
      viewsCount: "12,9 rb",
      isHots: true,
    },
  ];

  const filteredTopics = curriculumTopics.filter((topic) => {
    // 1. Text Search Filter
    if (searchQuery.trim() !== "") {
      const q = searchQuery.toLowerCase();
      const matchTitle = topic.title.toLowerCase().includes(q);
      const matchDesc = topic.description.toLowerCase().includes(q);
      const matchSub = topic.subtest.toLowerCase().includes(q);
      if (!matchTitle && !matchDesc && !matchSub) return false;
    }

    // 2. Category Filter
    if (activeFilter === "TWK") return topic.subtest === "TWK";
    if (activeFilter === "TIU") return topic.subtest === "TIU";
    if (activeFilter === "TKP") return topic.subtest === "TKP";
    if (activeFilter === "HOTS") return topic.isHots;
    if (activeFilter === "Terpopuler") return parseInt(topic.viewsCount) >= 14;

    return true;
  });

  return (
    <div className="flex min-h-screen bg-canvas">
      <DesktopSidebar />

      <div className="flex-1 flex flex-col min-w-0 pb-28 md:pb-12">
        <TopBar />

        <main className="max-w-4xl w-full mx-auto px-4 sm:px-6 py-4 space-y-6">
          {/* Header Banner Kurikulum & Bank Soal */}
          <div className="relative p-5 sm:p-6 bg-peach rounded-hero overflow-hidden shadow-soft flex items-center justify-between">
            <div className="relative z-10 max-w-md">
              <span className="inline-flex items-center gap-1 text-xs font-bold text-una-orange mb-1">
                <Sparkles className="w-3.5 h-3.5" /> Kurikulum Resmi KepmenPAN-RB 321/2024
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-ink tracking-tight leading-snug">
                Bank Materi & Latihan <span className="text-una-orange">3.000 Soal SKD</span>
              </h2>
              <p className="text-xs text-ink/75 mt-1 font-medium">
                900 TWK · 1.050 TIU · 1.050 TKP terstruktur dalam 15 topik resmi lengkap dengan trik cepat.
              </p>
            </div>

            <div className="relative w-24 h-24 sm:w-28 sm:h-28 shrink-0 animate-3d-float">
              <Image
                src="/assets/3d/unabot-mascot.webp"
                alt="UnaBot Mascot"
                fill
                priority
                className="object-contain"
              />
            </div>
          </div>

          {/* Banner Pemisah Tryout CAT (Sesuai PRD: Tryout memiliki menu terpisah) */}
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200/80 shadow-soft flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-una-orange/15 text-una-orange flex items-center justify-center font-extrabold shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-extrabold text-ink">
                  Mencari Simulasi Tryout Akbar CAT 110 Soal?
                </h4>
                <p className="text-xs text-muted">
                  Simulasi CAT lengkap dengan timer 100 menit & passing grade resmi kini tersedia di menu khusus Tryout.
                </p>
              </div>
            </div>
            <Link
              href="/tryout"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-una-orange hover:bg-una-orange-hover text-white text-xs font-extrabold shadow-glow shrink-0 transition-all active:scale-95"
            >
              <span>Buka Menu Tryout</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Quick Subtest Counter Badges */}
          <div className="grid grid-cols-3 gap-3">
            <button
              onClick={() => setActiveFilter("TWK")}
              className={`p-3 rounded-2xl border text-center transition-all ${
                activeFilter === "TWK"
                  ? "bg-twk/60 border-twk shadow-md ring-2 ring-[#2E7D32]/30"
                  : "bg-surface border-subtle hover:bg-twk/20"
              }`}
            >
              <span className="text-[10px] font-bold text-[#1B5E20] uppercase block">TWK (5 Topik)</span>
              <span className="text-lg font-extrabold text-ink">900 Soal</span>
              <span className="text-[10px] text-muted block">Nasionalisme s/d Bhs Indo</span>
            </button>

            <button
              onClick={() => setActiveFilter("TIU")}
              className={`p-3 rounded-2xl border text-center transition-all ${
                activeFilter === "TIU"
                  ? "bg-tiu/60 border-tiu shadow-md ring-2 ring-[#1565C0]/30"
                  : "bg-surface border-subtle hover:bg-tiu/20"
              }`}
            >
              <span className="text-[10px] font-bold text-[#0D47A1] uppercase block">TIU (4 Topik)</span>
              <span className="text-lg font-extrabold text-ink">1.050 Soal</span>
              <span className="text-[10px] text-muted block">Verbal, Deret, Cerita, Figural</span>
            </button>

            <button
              onClick={() => setActiveFilter("TKP")}
              className={`p-3 rounded-2xl border text-center transition-all ${
                activeFilter === "TKP"
                  ? "bg-tkp/60 border-tkp shadow-md ring-2 ring-[#6A1B9A]/30"
                  : "bg-surface border-subtle hover:bg-tkp/20"
              }`}
            >
              <span className="text-[10px] font-bold text-[#4A148C] uppercase block">TKP (6 Topik)</span>
              <span className="text-lg font-extrabold text-ink">1.050 Soal</span>
              <span className="text-[10px] text-muted block">Pelayanan Publik s/d Anti-Radikalisme</span>
            </button>
          </div>

          {/* Search Input Bar */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari materi, rumus cepat, pasal, silogisme, atau topik..."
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
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-una-orange" />
                <h3 className="text-lg font-extrabold text-ink tracking-tight">
                  {activeFilter === "Semua" ? "15 Topik Resmi Kurikulum SKD" : `Daftar Modul Topik: ${activeFilter}`}
                </h3>
              </div>
              <span className="text-xs text-muted font-medium">
                {filteredTopics.length} modul aktif
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredTopics.map((item) => (
                <SubjectCard
                  key={item.id}
                  id={item.id}
                  subtest={item.subtest}
                  title={item.title}
                  description={item.description}
                  questionCount={item.questionCount}
                  viewsCount={item.viewsCount}
                  href={`/materi/${item.subtest.toLowerCase()}/${item.slug}/bab-1`}
                  actionText="Buka Modul"
                />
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
