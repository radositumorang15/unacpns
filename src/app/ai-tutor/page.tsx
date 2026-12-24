"use client";

import { useState, useEffect, Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { TopBar } from "@/components/nav/TopBar";
import { FloatingBottomDock } from "@/components/nav/FloatingBottomDock";
import { DesktopSidebar } from "@/components/nav/DesktopSidebar";
import { DesktopRightPanel } from "@/components/nav/DesktopRightPanel";
import {
  Camera,
  Sparkles,
  Zap,
  BookOpen,
  Bookmark,
  CheckCircle2,
  Lightbulb,
  Mic,
  MicOff,
} from "lucide-react";
import { SubtestType } from "@/types/database";
import { QuestionContentRenderer } from "@/components/ui/QuestionContentRenderer";

function AiTutorContent() {
  const searchParams = useSearchParams();
  const [subtest, setSubtest] = useState<SubtestType>("TIU");
  const [questionText, setQuestionText] = useState("");
  const [additionalNotes, setAdditionalNotes] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<any | null>(null);
  const [activeTab, setActiveTab] = useState<"konsep" | "cepat" | "tkp">("cepat");
  const [savedToast, setSavedToast] = useState(false);
  const [isListening, setIsListening] = useState(false);

  const toggleVoiceInput = () => {
    if (typeof window === "undefined") return;
    const SpeechRec = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRec) {
      alert("Browser Anda belum mendukung Speech-to-Text. Gunakan Chrome/Edge versi terbaru.");
      return;
    }
    if (isListening) {
      setIsListening(false);
      return;
    }
    const recognition = new SpeechRec();
    recognition.lang = "id-ID";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    setIsListening(true);
    recognition.onresult = (event: any) => {
      const transcript = event.results?.[0]?.[0]?.transcript || "";
      if (transcript) {
        setQuestionText((prev) => (prev ? `${prev} ${transcript}` : transcript));
      }
      setIsListening(false);
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
    recognition.start();
  };

  useEffect(() => {
    const qParam = searchParams.get("q");
    const subParam = searchParams.get("subtest");
    if (qParam) {
      setQuestionText(qParam);
    }
    if (subParam && ["TWK", "TIU", "TKP"].includes(subParam)) {
      setSubtest(subParam as SubtestType);
    }
  }, [searchParams]);

  const handleSaveToBookmarks = () => {
    if (!result || !questionText.trim()) return;

    const topicLabel =
      subtest === "TIU"
        ? "Aljabar & Perbandingan"
        : subtest === "TWK"
        ? "Pilar Negara & Sejarah"
        : "Pelayanan Publik & Jejaring Kerja";

    const newBookmark = {
      id: "bm-" + Date.now(),
      number: Math.floor(Math.random() * 50) + 1,
      subtest: subtest,
      topic: topicLabel,
      title: questionText.slice(0, 120) + (questionText.length > 120 ? "..." : ""),
      rating: "Sukar",
      savedAt: "Baru saja",
      srsDue: "Ulangi Besok (H+1)",
      bg: subtest === "TIU" ? "bg-tiu" : subtest === "TWK" ? "bg-twk" : "bg-tkp",
      border:
        subtest === "TIU"
          ? "border-[#FFCBA4]"
          : subtest === "TWK"
          ? "border-[#D6E5A8]"
          : "border-[#E1BEE7]",
      chipText:
        subtest === "TIU"
          ? "text-una-orange"
          : subtest === "TWK"
          ? "text-twk-text"
          : "text-tkp-text",
      icon3d:
        subtest === "TIU"
          ? "/assets/3d/icon-3d-tiu.webp"
          : subtest === "TWK"
          ? "/assets/3d/icon-3d-twk.webp"
          : "/assets/3d/icon-3d-tkp.webp",
      link: "/ai-tutor",
    };

    try {
      const existing = JSON.parse(localStorage.getItem("unacpns_bookmarks") || "[]");
      localStorage.setItem("unacpns_bookmarks", JSON.stringify([newBookmark, ...existing]));
      setSavedToast(true);
      setTimeout(() => setSavedToast(false), 3500);
    } catch (e) {
      console.error("Gagal menyimpan bookmark:", e);
    }
  };

  const setSampleQuestion = (type: "perbandingan" | "twk" | "tkp") => {
    if (type === "perbandingan") {
      setSubtest("TIU");
      setQuestionText(
        "Diketahui perbandingan pengunjung laki-laki dan perempuan di sebuah bank pada awalnya adalah 3 : 5. Satu jam berselang 5 orang laki-laki dan 8 orang perempuan meninggalkan bank, serta terdapat 2 orang laki-laki dan 9 orang perempuan yang masuk. Jika perbandingan banyak pengunjung laki-laki dan perempuan saat ini adalah 3 : 7 maka banyak pengunjung bank saat ini adalah ..."
      );
      setAdditionalNotes("Jawabannya apa dan berikan trik cepat eliminasi pilihan 10 detik.");
    } else if (type === "twk") {
      setSubtest("TWK");
      setQuestionText(
        "Berdasarkan Pasal 7C UUD 1945 hasil amandemen, Presiden tidak dapat membekukan dan/atau membubarkan ..."
      );
      setAdditionalNotes("Jelaskan latar belakang historis Dekrit Presiden 1959 dan mnemonik hafalannya.");
    } else {
      setSubtest("TKP");
      setQuestionText(
        "Anda bertugas di loket pelayanan perizinan publik. Menjelang jam istirahat siang, seorang lansia datang dengan membawa berkas yang belum lengkap dan kebingungan. Rekan kerja Anda menyuruhnya datang kembali besok. Sikap Anda adalah ..."
      );
      setAdditionalNotes("Analisis bobot 5 poin berdasarkan core values BerAKHLAK.");
    }
  };

  const handleAnalyze = async () => {
    if (!questionText.trim()) return;
    setIsAnalyzing(true);
    setResult(null);

    try {
      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: questionText,
          subtest,
          notes: additionalNotes,
        }),
      });

      const data = await res.json();
      setResult(data);

      if (subtest === "TKP" && data.tkpBreakdown) {
        setActiveTab("tkp");
      } else if (data.quickTrick) {
        setActiveTab("cepat");
      } else {
        setActiveTab("konsep");
      }
    } catch {
      // Fallback
      setResult({
        subtest,
        summary: "Jawaban yang benar telah dianalisis oleh UnaBot.",
        concept: "Perhatikan pola dasar dan kata kunci dalam soal.",
        quickTrick: "Trik Cepat: Cari kata kunci dan eliminasi opsi yang tidak relevan.",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-canvas">
      <DesktopSidebar />

      <div className="flex-1 flex flex-col min-w-0 pb-28 md:pb-12">
        <TopBar />

        <main className="max-w-4xl w-full mx-auto px-4 sm:px-6 py-4 space-y-6">
          {/* Header Tanya UnaBot dengan Maskot Kanan Atas */}
          <div className="relative p-5 sm:p-6 bg-peach rounded-hero overflow-visible shadow-soft">
            <div className="absolute -top-5 right-3 w-20 h-20 sm:w-24 sm:h-24 animate-3d-float pointer-events-none">
              <Image
                src="/assets/3d/unabot-mascot.webp"
                alt="UnaBot Mascot"
                fill
                className="object-contain drop-shadow-md"
              />
            </div>

            <div className="pr-20">
              <span className="inline-flex items-center gap-1 text-xs font-bold text-una-orange mb-1">
                <Sparkles className="w-3.5 h-3.5" /> Ditenagai Gemini API
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-ink tracking-tight">
                Tanya <span className="text-una-orange">UnaBot</span>
              </h2>
              <p className="text-xs sm:text-sm text-muted mt-0.5">
                Bedah soal sulit, dapatkan trik cepat 10 detik, dan alasan bobot nilai TKP secara instan.
              </p>
            </div>
          </div>

          {/* Form Bedah Soal */}
          <div className="p-5 sm:p-6 bg-surface rounded-hero border border-subtle shadow-soft space-y-5">
            {/* Quick Inspiration Pills */}
            <div className="flex items-center gap-2 flex-wrap pb-1">
              <span className="text-[11px] font-bold text-muted uppercase tracking-wider">
                Contoh Cepat:
              </span>
              <button
                type="button"
                onClick={() => setSampleQuestion("perbandingan")}
                className="px-2.5 py-1 rounded-full bg-tiu/60 border border-[#FFCBA4] text-xs font-bold text-ink hover:bg-tiu transition-colors"
              >
                🔢 Perbandingan TIU (Bank)
              </button>
              <button
                type="button"
                onClick={() => setSampleQuestion("twk")}
                className="px-2.5 py-1 rounded-full bg-twk/60 border border-[#D6E5A8] text-xs font-bold text-ink hover:bg-twk transition-colors"
              >
                📜 Pasal 7C UUD 45
              </button>
              <button
                type="button"
                onClick={() => setSampleQuestion("tkp")}
                className="px-2.5 py-1 rounded-full bg-tkp/60 border border-[#E1BEE7] text-xs font-bold text-ink hover:bg-tkp transition-colors"
              >
                ⭐ Studi Kasus Pelayanan Publik
              </button>
            </div>

            {/* Input Teks Soal + Tombol Suara */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-ink uppercase tracking-wider">
                  Ketik atau Dikte Soal Anda
                </label>
                <button
                  type="button"
                  onClick={toggleVoiceInput}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-colors ${
                    isListening
                      ? "bg-rose-500 text-white"
                      : "bg-subtle text-ink hover:bg-zinc-200"
                  }`}
                >
                  {isListening ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5 text-una-orange" />}
                  <span>{isListening ? "Mendengarkan..." : "Dikte Suara"}</span>
                </button>
              </div>
              <textarea
                rows={4}
                value={questionText}
                onChange={(e) => setQuestionText(e.target.value)}
                placeholder="Salin atau ketik teks soal di sini... (Contoh: Diketahui perbandingan pengunjung laki-laki dan perempuan...)"
                className="w-full p-3.5 bg-canvas rounded-2xl border border-subtle text-sm text-ink placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-una-orange/30 resize-none font-sans"
              />
            </div>

            {/* Unggah Foto / AI Scanner Card (Sesuai Screenshot 3) */}
            <div>
              <label className="block text-xs font-bold text-ink mb-1.5 uppercase tracking-wider">
                Foto Soal (Opsional)
              </label>
              <div className="flex flex-col sm:flex-row items-center justify-between p-4 rounded-2xl border-2 border-dashed border-subtle bg-canvas/60 gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-surface border border-subtle flex items-center justify-center text-una-orange">
                    <Camera className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-ink">
                      Unggah foto lembar soal atau modul bimbel
                    </span>
                    <span className="text-[11px] text-muted">
                      OCR otomatis memindai teks & rumus matematika
                    </span>
                  </div>
                </div>

                <Link
                  href="/scanner"
                  className="px-4 py-2 rounded-full bg-una-orange text-white font-bold text-xs shadow-glow hover:bg-una-orange-hover transition-colors shrink-0"
                >
                  Buka AI Scanner
                </Link>
              </div>
            </div>

            {/* Pilihan Subtes & Catatan */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-ink mb-1.5 uppercase tracking-wider">
                  Kategori Subtes
                </label>
                <select
                  value={subtest}
                  onChange={(e) => setSubtest(e.target.value as SubtestType)}
                  className="w-full h-11 px-3 bg-canvas rounded-xl border border-subtle text-sm text-ink font-semibold focus:outline-none"
                >
                  <option value="TIU">TIU (Tes Inteligensia Umum)</option>
                  <option value="TWK">TWK (Tes Wawasan Kebangsaan)</option>
                  <option value="TKP">TKP (Tes Karakteristik Pribadi)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-ink mb-1.5 uppercase tracking-wider">
                  Catatan Tambahan
                </label>
                <input
                  type="text"
                  value={additionalNotes}
                  onChange={(e) => setAdditionalNotes(e.target.value)}
                  placeholder="Misal: Jelaskan cara cepat tanpa rumus panjang"
                  className="w-full h-11 px-3 bg-canvas rounded-xl border border-subtle text-sm text-ink focus:outline-none"
                />
              </div>
            </div>

            {/* Tombol Utama */}
            <button
              onClick={handleAnalyze}
              disabled={isAnalyzing || !questionText.trim()}
              className="w-full py-3.5 rounded-full bg-una-orange text-white font-bold text-sm shadow-glow hover:bg-una-orange-hover active:scale-98 transition-all disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2"
            >
              {isAnalyzing ? (
                <>
                  <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                  <span>Gemini API Sedang Menganalisis...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Bedah Soal Sekarang</span>
                </>
              )}
            </button>
          </div>

          {/* Hasil Analisis Gemini AI UnaBot */}
          {result && (
            <div className="p-5 sm:p-6 bg-surface rounded-hero border border-subtle shadow-soft space-y-4 animate-in fade-in-50 duration-300">
              <div className="flex items-center justify-between pb-3 border-b border-subtle">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-una-orange-soft flex items-center justify-center text-una-orange font-bold text-xs">
                    AI
                  </div>
                  <div>
                    <h3 className="font-extrabold text-base text-ink">Pembahasan UnaBot</h3>
                    <span className="text-[10px] text-muted font-medium">Model: Google Gemini</span>
                  </div>
                </div>

                <button
                  onClick={handleSaveToBookmarks}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-peach text-xs font-bold text-una-orange hover:bg-peach/80 transition-colors shadow-soft"
                >
                  <Bookmark className="w-3.5 h-3.5 fill-current" />
                  <span>Simpan ke Koleksi Saya</span>
                </button>
              </div>

              {/* Toast Notifikasi Berhasil Disimpan */}
              {savedToast && (
                <div className="p-3 rounded-xl bg-una-orange text-white text-xs font-bold flex items-center justify-between shadow-soft animate-in slide-in-from-top-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-white" />
                    <span>Soal berhasil disimpan ke tab &quot;Soal Tersimpan&quot; di Koleksi Saya!</span>
                  </div>
                  <Link
                    href="/library"
                    className="underline text-[11px] text-white/90 hover:text-white"
                  >
                    Buka Koleksi →
                  </Link>
                </div>
              )}

              {/* Ringkasan Singkat Jawaban */}
              {result.summary && (
                <div className="p-4 rounded-card bg-emerald-50 border border-emerald-200 text-xs text-emerald-950 font-semibold flex items-start gap-3 shadow-soft">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-bold text-emerald-900 uppercase text-[10px] tracking-wider mb-0.5">
                      Kesimpulan / Jawaban Kunci
                    </span>
                    <span className="text-sm font-bold text-emerald-900 leading-snug">
                      {result.summary}
                    </span>
                  </div>
                </div>
              )}

              {/* Tab Selector */}
              <div className="flex gap-2 flex-wrap">
                {result.quickTrick && (
                  <button
                    onClick={() => setActiveTab("cepat")}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all ${
                      activeTab === "cepat"
                        ? "bg-amber-500 text-white shadow-sm"
                        : "bg-subtle text-muted hover:text-ink"
                    }`}
                  >
                    <Zap className="w-3.5 h-3.5" />
                    <span>Trik 10 Detik</span>
                  </button>
                )}

                <button
                  onClick={() => setActiveTab("konsep")}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all ${
                    activeTab === "konsep"
                      ? "bg-una-orange text-white shadow-sm"
                      : "bg-subtle text-muted hover:text-ink"
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Konsep Dasar</span>
                </button>

                {result.tkpBreakdown && (
                  <button
                    onClick={() => setActiveTab("tkp")}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all ${
                      activeTab === "tkp"
                        ? "bg-[#8A4B00] text-white shadow-sm"
                        : "bg-subtle text-muted hover:text-ink"
                    }`}
                  >
                    <span>Bobot Nilai TKP (1-5)</span>
                  </button>
                )}
              </div>

              {/* Konten Tab */}
              <div className="p-4 rounded-2xl bg-canvas border border-subtle leading-relaxed text-sm text-ink">
                {activeTab === "cepat" && result.quickTrick && (
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold mb-2">
                      CARA CEPAT & ELIMINASI
                    </span>
                    <QuestionContentRenderer content={result.quickTrick} fontSize="sm" />
                  </div>
                )}

                {activeTab === "konsep" && (
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-800 text-[10px] font-bold mb-2">
                      PEMBAHASAN MENYELURUH
                    </span>
                    <QuestionContentRenderer content={result.concept || ""} fontSize="sm" />

                    {result.twkMnemonic && (
                      <div className="mt-3 p-3 rounded-xl bg-purple-50 border border-purple-200 text-xs text-purple-900">
                        <span className="flex items-center gap-1 font-bold mb-1">
                          <Lightbulb className="w-3.5 h-3.5 text-purple-700" /> Jembatan Keledai (Mnemonik):
                        </span>
                        <p>{result.twkMnemonic}</p>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === "tkp" && result.tkpBreakdown && (
                  <div className="space-y-2">
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-800 text-[10px] font-bold mb-1">
                      ANALISIS BOBOT OPSI TKP
                    </span>
                    {result.tkpBreakdown.map((item: any, i: number) => (
                      <div
                        key={i}
                        className="flex items-start gap-2.5 p-2.5 rounded-xl bg-surface border border-subtle"
                      >
                        <span
                          className={`w-6 h-6 rounded-full flex items-center justify-center font-mono font-bold text-xs shrink-0 ${
                            item.score === 5
                              ? "bg-emerald-500 text-white"
                              : item.score === 4
                              ? "bg-emerald-100 text-emerald-800"
                              : item.score === 3
                              ? "bg-amber-100 text-amber-800"
                              : "bg-zinc-100 text-zinc-600"
                          }`}
                        >
                          {item.score}
                        </span>
                        <div>
                          <span className="font-bold text-xs text-ink block">{item.label}</span>
                          <span className="text-xs text-muted leading-tight">{item.note}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </main>
      </div>

      <DesktopRightPanel />
      <FloatingBottomDock />
    </div>
  );
}

export default function AiTutorPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-canvas flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border-2 border-una-orange border-t-transparent animate-spin" />
        </div>
      }
    >
      <AiTutorContent />
    </Suspense>
  );
}
