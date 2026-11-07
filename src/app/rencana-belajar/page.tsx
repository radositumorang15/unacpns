"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { TopBar } from "@/components/nav/TopBar";
import { FloatingBottomDock } from "@/components/nav/FloatingBottomDock";
import { DesktopSidebar } from "@/components/nav/DesktopSidebar";
import { DesktopRightPanel } from "@/components/nav/DesktopRightPanel";
import {
  Calendar,
  CheckCircle2,
  Clock,
  Sparkles,
  BookOpen,
  HelpCircle,
  RotateCcw,
} from "lucide-react";

export default function RencanaBelajarPage() {
  const [selectedDay, setSelectedDay] = useState("Sen");
  const [tasks, setTasks] = useState([
    {
      id: "t-1",
      title: "Baca Bab: Pilar Negara & Amandemen UUD 1945",
      subtest: "TWK",
      duration: "15 Menit",
      completed: true,
      color: "bg-twk text-[#1B5E20] border-[#C8E6C9]",
    },
    {
      id: "t-2",
      title: "Selesaikan 10 Kartu Flashcard Deret Angka",
      subtest: "TIU",
      duration: "8 Menit",
      completed: false,
      color: "bg-tiu text-[#0D47A1] border-[#BBDEFB]",
    },
    {
      id: "t-3",
      title: "Kuis Mikro 5 Soal: Studi Kasus Pelayanan Publik",
      subtest: "TKP",
      duration: "10 Menit",
      completed: false,
      color: "bg-tkp text-[#4A148C] border-[#E1BEE7]",
    },
    {
      id: "t-4",
      title: "Simulasi CAT 110 Soal (Tryout Akbar Mingguan)",
      subtest: "CAT",
      duration: "100 Menit",
      completed: false,
      color: "bg-tryout text-[#8A4B00] border-[#FFE082]",
    },
  ]);

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const days = [
    { label: "Sen", date: "9 Nov", isToday: true },
    { label: "Sel", date: "10 Nov", isToday: false },
    { label: "Rab", date: "11 Nov", isToday: false },
    { label: "Kam", date: "12 Nov", isToday: false },
    { label: "Jum", date: "13 Nov", isToday: false },
    { label: "Sab", date: "14 Nov", isToday: false },
    { label: "Min", date: "15 Nov", isToday: false },
  ];

  return (
    <div className="flex min-h-screen bg-canvas">
      <DesktopSidebar />

      <div className="flex-1 flex flex-col min-w-0 pb-28 md:pb-12">
        <TopBar />

        <main className="max-w-4xl w-full mx-auto px-4 sm:px-6 py-4 space-y-6">
          {/* Header Banner Jadwal Belajar */}
          <div className="relative p-5 sm:p-6 bg-peach rounded-hero overflow-hidden shadow-soft flex items-center justify-between">
            <div className="relative z-10 max-w-md">
              <span className="inline-flex items-center gap-1 text-xs font-bold text-una-orange mb-1">
                <Calendar className="w-3.5 h-3.5" /> Kalender Persiapan NIP
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-ink tracking-tight leading-snug">
                Rencanamu menuju <span className="text-una-orange">Hari Tes SKD</span>
              </h2>
              <p className="text-xs sm:text-sm text-muted mt-1">
                Tersisa 48 hari menuju seleksi CPNS 2026. Selesaikan target harianmu!
              </p>
            </div>

            <div className="relative w-20 h-20 sm:w-24 sm:h-24 shrink-0 animate-3d-float">
              <Image
                src="/assets/3d/unabot-mascot.webp"
                alt="UnaBot Mascot"
                fill
                className="object-contain drop-shadow-md"
              />
            </div>
          </div>

          {/* Horizontal Week Strip (Sesuai DESIGN.md 11.6) */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
            {days.map((d) => {
              const isSelected = selectedDay === d.label;
              return (
                <button
                  key={d.label}
                  onClick={() => setSelectedDay(d.label)}
                  className={`flex-1 min-w-[70px] py-3 px-2 rounded-2xl flex flex-col items-center justify-center transition-all border shadow-sm ${
                    isSelected
                      ? "bg-una-orange text-white shadow-glow border-una-orange"
                      : d.isToday
                      ? "bg-surface text-ink border-2 border-una-orange"
                      : "bg-surface text-muted border-subtle hover:bg-subtle"
                  }`}
                >
                  <span className="text-[11px] font-bold uppercase tracking-wider">
                    {d.label}
                  </span>
                  <span className="text-xs font-mono font-bold mt-0.5">{d.date}</span>
                </button>
              );
            })}
          </div>

          {/* Checklist Tugas Hari Ini */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-base text-ink">
                Target Belajar Hari Ini ({selectedDay})
              </h3>
              <span className="text-xs text-muted font-medium">
                {tasks.filter((t) => t.completed).length} dari {tasks.length} selesai
              </span>
            </div>

            <div className="space-y-2.5">
              {tasks.map((task) => (
                <div
                  key={task.id}
                  onClick={() => toggleTask(task.id)}
                  className={`p-4 rounded-card border shadow-soft flex items-center justify-between cursor-pointer transition-all ${
                    task.completed
                      ? "bg-zinc-50 border-subtle opacity-75"
                      : "bg-surface border-subtle hover:border-una-orange/50"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors ${
                        task.completed
                          ? "bg-emerald-500 text-white"
                          : "border-2 border-zinc-300 bg-white"
                      }`}
                    >
                      {task.completed && <CheckCircle2 className="w-4 h-4" />}
                    </div>

                    <div>
                      <h4
                        className={`text-xs sm:text-sm font-bold ${
                          task.completed ? "line-through text-muted" : "text-ink"
                        }`}
                      >
                        {task.title}
                      </h4>
                      <div className="flex items-center gap-2 mt-1">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase border ${task.color}`}
                        >
                          {task.subtest}
                        </span>
                        <span className="flex items-center gap-1 text-[11px] text-muted">
                          <Clock className="w-3 h-3" /> {task.duration}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Quick Actions */}
          <div className="p-4 rounded-card bg-surface border border-subtle flex flex-col sm:flex-row items-center justify-between gap-3 shadow-soft">
            <div className="flex items-center gap-2 text-xs text-muted">
              <Sparkles className="w-4 h-4 text-una-orange shrink-0" />
              <span>Rencana otomatis disesuaikan UnaBot setelah tiap tryout.</span>
            </div>
            <Link
              href="/ai-tutor"
              className="px-4 py-2 rounded-full bg-una-orange text-white font-bold text-xs shadow-glow hover:bg-una-orange-hover transition-colors whitespace-nowrap"
            >
              Atur Ulang Rencana dengan UnaBot
            </Link>
          </div>
        </main>
      </div>

      <DesktopRightPanel />
      <FloatingBottomDock />
    </div>
  );
}

