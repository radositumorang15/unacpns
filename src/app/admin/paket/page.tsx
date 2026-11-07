"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Layers,
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  Save,
  Plus,
  Trash2,
} from "lucide-react";

export default function AdminPaketPage() {
  const [title, setTitle] = useState("Tryout Akbar Nasional SKD CPNS 2026 #2");
  const [duration, setDuration] = useState(100);
  const [twkCount, setTwkCount] = useState(30);
  const [tiuCount, setTiuCount] = useState(35);
  const [tkpCount, setTkpCount] = useState(45);
  const [isPublished, setIsPublished] = useState(false);

  const totalQuestions = twkCount + tiuCount + tkpCount;
  const isValidComposition =
    twkCount === 30 && tiuCount === 35 && tkpCount === 45 && totalQuestions === 110;

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Top Header */}
        <div className="flex items-center justify-between pb-4 border-b border-zinc-200 mb-6">
          <div className="flex items-center gap-3">
            <Link
              href="/admin"
              className="w-9 h-9 rounded-lg bg-white border border-zinc-200 flex items-center justify-center hover:bg-zinc-100 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div>
              <h1 className="text-xl font-extrabold text-zinc-900">
                Penyusun Paket Simulasi CAT 110 Soal
              </h1>
              <p className="text-xs text-zinc-500">
                Validator komposisi resmi BKN: 30 TWK (No 1–30), 35 TIU (No 31–65), 45 TKP (No 66–110).
              </p>
            </div>
          </div>

          <button
            disabled={!isValidComposition}
            onClick={() => setIsPublished(true)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-una-orange text-white font-bold text-xs hover:bg-una-orange-hover disabled:opacity-50 transition-all shadow-sm"
          >
            <Save className="w-4 h-4" />
            <span>Terbitkan Paket Ujian</span>
          </button>
        </div>

        {isPublished && (
          <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            <span>Paket "{title}" berhasil divalidasi 110 soal dan diterbitkan ke peserta!</span>
          </div>
        )}

        {/* Status Komposisi Card */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="p-4 bg-white rounded-xl border border-zinc-200 shadow-sm">
            <span className="text-xs font-semibold text-zinc-500">Komposisi TWK</span>
            <div className="flex items-baseline justify-between mt-1">
              <span className="text-xl font-mono font-extrabold text-[#1B5E20]">
                {twkCount} / 30
              </span>
              <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                Lengkap
              </span>
            </div>
          </div>

          <div className="p-4 bg-white rounded-xl border border-zinc-200 shadow-sm">
            <span className="text-xs font-semibold text-zinc-500">Komposisi TIU</span>
            <div className="flex items-baseline justify-between mt-1">
              <span className="text-xl font-mono font-extrabold text-[#0D47A1]">
                {tiuCount} / 35
              </span>
              <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                Lengkap
              </span>
            </div>
          </div>

          <div className="p-4 bg-white rounded-xl border border-zinc-200 shadow-sm">
            <span className="text-xs font-semibold text-zinc-500">Komposisi TKP</span>
            <div className="flex items-baseline justify-between mt-1">
              <span className="text-xl font-mono font-extrabold text-[#4A148C]">
                {tkpCount} / 45
              </span>
              <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                Lengkap
              </span>
            </div>
          </div>

          <div className="p-4 bg-white rounded-xl border border-zinc-200 shadow-sm">
            <span className="text-xs font-semibold text-zinc-500">Total Soal & Durasi</span>
            <div className="flex items-baseline justify-between mt-1">
              <span className="text-xl font-mono font-extrabold text-una-orange">
                {totalQuestions} / 110
              </span>
              <span className="text-[11px] font-mono text-zinc-500">100 Menit</span>
            </div>
          </div>
        </div>

        {/* Form Setelan Paket */}
        <div className="bg-white rounded-xl border border-zinc-200 p-6 shadow-sm space-y-4 mb-6">
          <h3 className="font-extrabold text-sm text-zinc-900">Informasi Paket Ujian</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1">
                Judul Paket
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full h-10 px-3 rounded-lg border border-zinc-200 text-xs font-semibold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1">
                Durasi Standar (Menit)
              </label>
              <input
                type="number"
                value={duration}
                onChange={(e) => setDuration(parseInt(e.target.value))}
                className="w-full h-10 px-3 rounded-lg border border-zinc-200 text-xs font-mono font-bold"
              />
            </div>
          </div>
        </div>

        {/* Slot Nomor Soal 1-110 Visualizer */}
        <div className="bg-white rounded-xl border border-zinc-200 p-6 shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-zinc-200">
            <h3 className="font-extrabold text-sm text-zinc-900">
              Peta Susunan Slot 110 Nomor
            </h3>
            <span className="text-xs text-zinc-500 font-mono">1–30 TWK · 31–65 TIU · 66–110 TKP</span>
          </div>

          {/* Bagian TWK 1-30 */}
          <div>
            <span className="text-xs font-bold text-[#1B5E20] block mb-2">
              Slot 1 – 30: Tes Wawasan Kebangsaan (TWK)
            </span>
            <div className="grid grid-cols-6 sm:grid-cols-10 md:grid-cols-15 gap-1.5">
              {Array.from({ length: 30 }, (_, i) => (
                <div
                  key={i + 1}
                  className="h-8 rounded bg-twk border border-[#C8E6C9] flex items-center justify-center font-mono text-[11px] font-bold text-[#1B5E20]"
                >
                  {i + 1}
                </div>
              ))}
            </div>
          </div>

          {/* Bagian TIU 31-65 */}
          <div>
            <span className="text-xs font-bold text-[#0D47A1] block mb-2">
              Slot 31 – 65: Tes Inteligensia Umum (TIU)
            </span>
            <div className="grid grid-cols-6 sm:grid-cols-10 md:grid-cols-15 gap-1.5">
              {Array.from({ length: 35 }, (_, i) => (
                <div
                  key={i + 31}
                  className="h-8 rounded bg-tiu border border-[#BBDEFB] flex items-center justify-center font-mono text-[11px] font-bold text-[#0D47A1]"
                >
                  {i + 31}
                </div>
              ))}
            </div>
          </div>

          {/* Bagian TKP 66-110 */}
          <div>
            <span className="text-xs font-bold text-[#4A148C] block mb-2">
              Slot 66 – 110: Tes Karakteristik Pribadi (TKP)
            </span>
            <div className="grid grid-cols-6 sm:grid-cols-10 md:grid-cols-15 gap-1.5">
              {Array.from({ length: 45 }, (_, i) => (
                <div
                  key={i + 66}
                  className="h-8 rounded bg-tkp border border-[#E1BEE7] flex items-center justify-center font-mono text-[11px] font-bold text-[#4A148C]"
                >
                  {i + 66}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

