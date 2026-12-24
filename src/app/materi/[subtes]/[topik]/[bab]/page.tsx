"use client";

import { useState, useEffect, use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ChevronLeft,
  Bookmark,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  BookOpen,
  Sigma,
  Zap,
  AlertTriangle,
  Flag,
  StickyNote,
  X,
} from "lucide-react";
import { QuestionContentRenderer } from "@/components/ui/QuestionContentRenderer";
import { CURRICULUM_MODULES } from "@/data/curriculumData";

export default function ReadingRoomPage({
  params,
}: {
  params: Promise<{ subtes: string; topik: string; bab: string }>;
}) {
  const { subtes, topik, bab } = use(params);
  const router = useRouter();

  const [fontSize, setFontSize] = useState<"sm" | "base" | "lg">("base");
  const [scrollPct, setScrollPct] = useState(0);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [selectedText, setSelectedText] = useState("");
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportReason, setReportReason] = useState("Kesalahan konsep / pasal");
  const [reportNote, setReportNote] = useState("");
  const [reportSent, setReportSent] = useState(false);
  const [savedNotes, setSavedNotes] = useState<string[]>([]);

  const chapterKey = `${subtes}-${topik}-${bab}`;

  // Cari data modul/subtopik dari kurikulum jika cocok
  const matchedModule = CURRICULUM_MODULES.find(
    (m) => m.id.toLowerCase() === topik.toLowerCase() || m.subtest.toLowerCase() === subtes.toLowerCase()
  );
  const matchedSub =
    matchedModule?.subtopics.find((s) => s.sub_id.toLowerCase() === bab.toLowerCase()) ||
    matchedModule?.subtopics[0];

  const title = matchedSub?.title || bab.replace(/-/g, " ");
  const conceptMd =
    matchedSub?.summary ||
    "Perbandingan senilai adalah perbandingan dua besaran di mana jika satu besaran bertambah maka besaran lainnya juga bertambah secara proporsional.";
  const formulaMd =
    "$$\\frac{a_1}{b_1} = \\frac{a_2}{b_2} \\quad \\text{(Senilai)} \\qquad a_1 \\cdot b_1 = a_2 \\cdot b_2 \\quad \\text{(Berbalik Nilai)}$$";
  const trickMd =
    matchedSub?.quick_tip ||
    "1. Identifikasi hubungan searah (senilai) atau berlawanan (berbalik nilai).\n2. Gunakan perkalian silang atau kali lurus sesuai pola.\n3. Cek satuan sebelum memilih jawaban akhir.";

  // Load persisted bookmark, completion & notes
  useEffect(() => {
    try {
      const bms = JSON.parse(localStorage.getItem("unacpns_chapter_bookmarks") || "[]");
      setIsBookmarked(bms.includes(chapterKey));
      const done = JSON.parse(localStorage.getItem("unacpns_chapter_completed") || "[]");
      setIsCompleted(done.includes(chapterKey));
      const notes = JSON.parse(localStorage.getItem(`unacpns_notes_${chapterKey}`) || "[]");
      if (Array.isArray(notes)) setSavedNotes(notes);
    } catch {
      // ignore
    }
  }, [chapterKey]);

  // Real scroll progress bar
  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      if (total > 0) {
        setScrollPct(Math.min(100, Math.round((window.scrollY / total) * 100)));
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Text selection popover ("Tanya UnaBot" + "Catat") & Ctrl+Shift+U shortcut (DESIGN §11.4 & §11.11)
  useEffect(() => {
    const onSelectionChange = () => {
      const text = window.getSelection()?.toString().trim() || "";
      setSelectedText(text.length >= 6 ? text.slice(0, 260) : "");
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key.toUpperCase() === "U" && selectedText) {
        e.preventDefault();
        router.push(`/ai-tutor?q=${encodeURIComponent(selectedText)}&subtest=${subtes.toUpperCase()}`);
      }
    };
    document.addEventListener("selectionchange", onSelectionChange);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("selectionchange", onSelectionChange);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedText, router, subtes]);

  const toggleBookmark = () => {
    const next = !isBookmarked;
    setIsBookmarked(next);
    try {
      const bms: string[] = JSON.parse(localStorage.getItem("unacpns_chapter_bookmarks") || "[]");
      const updated = next ? Array.from(new Set([...bms, chapterKey])) : bms.filter((x) => x !== chapterKey);
      localStorage.setItem("unacpns_chapter_bookmarks", JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  const toggleCompleted = () => {
    const next = !isCompleted;
    setIsCompleted(next);
    try {
      const done: string[] = JSON.parse(localStorage.getItem("unacpns_chapter_completed") || "[]");
      const updated = next ? Array.from(new Set([...done, chapterKey])) : done.filter((x) => x !== chapterKey);
      localStorage.setItem("unacpns_chapter_completed", JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  const saveHighlightAsNote = () => {
    if (!selectedText) return;
    const updated = [selectedText, ...savedNotes];
    setSavedNotes(updated);
    setSelectedText("");
    try {
      localStorage.setItem(`unacpns_notes_${chapterKey}`, JSON.stringify(updated));
    } catch {
      // ignore
    }
  };

  const handleSubmitReport = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const existing = JSON.parse(localStorage.getItem("unacpns_content_reports") || "[]");
      existing.unshift({
        id: `rep-${Date.now()}`,
        target: chapterKey,
        reason: reportReason,
        note: reportNote,
        createdAt: new Date().toISOString(),
      });
      localStorage.setItem("unacpns_content_reports", JSON.stringify(existing));
    } catch {
      // ignore
    }
    setReportSent(true);
    setTimeout(() => {
      setShowReportModal(false);
      setReportSent(false);
      setReportNote("");
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-canvas pb-28">
      {/* Header Sticky + Real Scroll Progress Bar */}
      <header className="sticky top-0 z-30 bg-surface/95 backdrop-blur-md border-b border-subtle">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <Link
              href={`/materi/${subtes}`}
              className="w-9 h-9 rounded-full bg-subtle flex items-center justify-center text-ink shrink-0 hover:bg-zinc-200"
              aria-label="Kembali"
            >
              <ChevronLeft className="w-5 h-5" />
            </Link>
            <div className="min-w-0">
              <span className="text-[10px] font-extrabold uppercase text-una-orange block">
                {subtes.toUpperCase()} · {topik.toUpperCase()}
              </span>
              <h1 className="text-sm font-bold text-ink truncate">{title}</h1>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="flex items-center gap-0.5 p-1 bg-subtle rounded-lg text-xs font-bold text-ink">
              <button
                onClick={() => setFontSize("sm")}
                className={`px-2 py-0.5 rounded ${fontSize === "sm" ? "bg-surface shadow-sm" : ""}`}
              >
                A-
              </button>
              <button
                onClick={() => setFontSize("base")}
                className={`px-2 py-0.5 rounded ${fontSize === "base" ? "bg-surface shadow-sm" : ""}`}
              >
                A
              </button>
              <button
                onClick={() => setFontSize("lg")}
                className={`px-2 py-0.5 rounded ${fontSize === "lg" ? "bg-surface shadow-sm" : ""}`}
              >
                A+
              </button>
            </div>

            <button
              onClick={toggleBookmark}
              className={`w-9 h-9 rounded-full border flex items-center justify-center transition-colors ${
                isBookmarked
                  ? "bg-amber-50 border-amber-300 text-amber-600"
                  : "bg-surface border-subtle text-muted hover:text-ink"
              }`}
              aria-label="Simpan bab"
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? "fill-current" : ""}`} />
            </button>
          </div>
        </div>
        {/* Real Scroll Progress Bar (3px) */}
        <div className="w-full h-[3px] bg-subtle">
          <div
            className="h-full bg-una-orange transition-all duration-150"
            style={{ width: `${scrollPct}%` }}
          />
        </div>
      </header>

      {/* Contextual Text-Selection Popover ("Tanya UnaBot" & "Catat") */}
      {selectedText && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-40 flex items-center gap-1.5 px-3 py-2 rounded-full bg-zinc-900 text-white text-xs font-bold shadow-dock">
          <Link
            href={`/ai-tutor?q=${encodeURIComponent(selectedText)}&subtest=${subtes.toUpperCase()}`}
            className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-una-orange hover:bg-una-orange-hover"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Tanya UnaBot</span>
          </Link>
          <button
            type="button"
            onClick={saveHighlightAsNote}
            className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-zinc-700 hover:bg-zinc-600"
          >
            <StickyNote className="w-3.5 h-3.5" />
            <span>Catat</span>
          </button>
        </div>
      )}

      {/* Main Article */}
      <main className="max-w-[720px] mx-auto px-4 sm:px-6 py-6 space-y-5">
        {/* AI Disclosure Chip (DESIGN §11.4) */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-subtle text-[11px] font-semibold text-muted">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          <span>Dibantu AI · Diverifikasi editor · Kisi-kisi KepmenPAN-RB 321/2024</span>
        </div>

        {/* Blok 1: Konsep */}
        <section className="space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase text-una-orange">
            <BookOpen className="w-4 h-4" />
            <span>Konsep Dasar</span>
          </div>
          <div className="max-w-[75ch]">
            <QuestionContentRenderer content={conceptMd} fontSize={fontSize} />
          </div>
        </section>

        {/* Blok 2: Rumus KaTeX */}
        <section className="p-5 rounded-card bg-surface border border-subtle shadow-soft space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase text-ink">
            <Sigma className="w-4 h-4 text-una-orange" />
            <span>Rumus &amp; Pola Kunci</span>
          </div>
          <QuestionContentRenderer content={formulaMd} fontSize={fontSize} />
        </section>

        {/* Blok 3: Trik Cepat */}
        <section className="p-5 rounded-card bg-tryout border border-[#FFECB3] space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase text-[#8A4B00]">
            <Zap className="w-4 h-4" />
            <span>Trik 10 Detik</span>
          </div>
          <QuestionContentRenderer content={trickMd} fontSize={fontSize} />
        </section>

        {/* Blok 4: Awas Jebakan */}
        <section className="p-5 rounded-card bg-warn-soft border border-warn-border space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase text-rose-800">
            <AlertTriangle className="w-4 h-4" />
            <span>Awas Jebakan Soal</span>
          </div>
          <p className="text-sm text-ink leading-relaxed">
            Selalu periksa apakah pertanyaan menanyakan <strong>nilai akhir</strong>, <strong>selisih</strong>, atau <strong>sisa</strong>. Banyak peserta terjebak memilih hasil antara!
          </p>
        </section>

        {/* Catatan Pribadi */}
        {savedNotes.length > 0 && (
          <section className="p-5 rounded-card bg-surface border border-subtle shadow-soft space-y-2">
            <h2 className="text-xs font-extrabold uppercase text-ink flex items-center gap-1.5">
              <StickyNote className="w-4 h-4 text-una-orange" /> Catatan Pribadimu ({savedNotes.length})
            </h2>
            <ul className="space-y-2 text-xs text-ink/85">
              {savedNotes.map((n, i) => (
                <li key={i} className="p-2.5 rounded-xl bg-canvas border border-subtle">
                  &ldquo;{n}&rdquo;
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Footer: Flashcard & Lapor Kesalahan */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-subtle">
          <Link
            href="/flashcards"
            className="px-4 py-2 rounded-full bg-una-orange-soft text-una-orange text-xs font-bold hover:bg-una-orange hover:text-white transition-colors"
          >
            Ulas di Flashcards SRS →
          </Link>
          <button
            type="button"
            onClick={() => setShowReportModal(true)}
            className="inline-flex items-center gap-1 text-xs text-muted hover:text-rose-600 font-semibold"
          >
            <Flag className="w-3.5 h-3.5" />
            <span>Ada yang keliru? Laporkan</span>
          </button>
        </div>
      </main>

      {/* Bilah Aksi Bawah Melayang (DESIGN §11.4) */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 px-3 py-2 rounded-full bg-surface border border-subtle shadow-dock">
        <Link
          href={`/materi/${subtes}`}
          className="px-4 py-2 rounded-full bg-subtle text-ink text-xs font-bold hover:bg-zinc-200"
        >
          Daftar Bab
        </Link>
        <button
          type="button"
          onClick={toggleCompleted}
          className={`flex items-center gap-1.5 px-5 py-2 rounded-full text-xs font-bold transition-all ${
            isCompleted
              ? "bg-emerald-600 text-white"
              : "bg-una-orange text-white shadow-glow hover:bg-una-orange-hover"
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>{isCompleted ? "Selesai dibaca" : "Tandai selesai"}</span>
        </button>
      </div>

      {/* Modal Lapor Kesalahan */}
      {showReportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-surface rounded-hero p-6 max-w-md w-full border border-subtle shadow-dock space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-base text-ink">Laporkan Kesalahan Materi</h3>
              <button
                onClick={() => setShowReportModal(false)}
                className="p-1 rounded-full text-muted hover:text-ink"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {reportSent ? (
              <p className="text-sm font-bold text-emerald-700 bg-emerald-50 p-3 rounded-xl">
                Terima kasih! Laporanmu telah dicatat untuk ditinjau tim editor.
              </p>
            ) : (
              <form onSubmit={handleSubmitReport} className="space-y-3">
                <select
                  value={reportReason}
                  onChange={(e) => setReportReason(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl bg-canvas border border-subtle text-xs font-semibold text-ink"
                >
                  <option>Kesalahan konsep / pasal</option>
                  <option>Typo atau rumus kurang jelas</option>
                  <option>Kunci jawaban kuis keliru</option>
                  <option>Lainnya</option>
                </select>
                <textarea
                  rows={3}
                  required
                  value={reportNote}
                  onChange={(e) => setReportNote(e.target.value)}
                  placeholder="Jelaskan bagian yang perlu diperbaiki..."
                  className="w-full p-3 rounded-xl bg-canvas border border-subtle text-xs text-ink"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-full bg-una-orange text-white font-bold text-xs shadow-glow"
                >
                  Kirim Laporan
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
