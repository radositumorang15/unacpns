"use client";

import { useEffect, useState, useMemo, use } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import {
  CheckCircle2,
  XCircle,
  ArrowRight,
  BookOpen,
  Bookmark,
  Share2,
  Sparkles,
  Zap,
  Filter,
  Check,
  X,
  Printer,
  Clock,
  RotateCcw,
} from "lucide-react";
import { QuestionContentRenderer } from "@/components/ui/QuestionContentRenderer";
import { useExamStore } from "@/store/useExamStore";
import { useUserStore } from "@/store/useUserStore";
import { getPassingGradeRule, normalizeFormation } from "@/lib/scoring";
import rawManifest from "@/data/packages/packages_manifest.json";

const TopicRadarChart = dynamic(() => import("@/components/cards/TopicRadarChart"), {
  ssr: false,
  loading: () => <div className="w-full h-full rounded-2xl bg-subtle animate-pulse" />,
});

interface OptionItem {
  label: string;
  body_md: string;
  weight: number;
}

interface QuestionReviewItem {
  id: string;
  number: number;
  subtest: "TWK" | "TIU" | "TKP";
  topic_name: string;
  body_md: string;
  options: OptionItem[];
  selected_label: string | null;
  correct_label: string;
  score: number;
  max_score: number;
  is_correct: boolean;
  is_doubtful?: boolean;
  explanation_md: string;
  shortcut_md?: string;
}

interface HasilData {
  session_id: string;
  formation: string;
  score_twk: number;
  score_tiu: number;
  score_tkp: number;
  total_score: number;
  is_passed: boolean;
  subtest_times?: { TWK: number; TIU: number; TKP: number };
  question_times?: Record<string, number>;
  items?: QuestionReviewItem[];
}

export default function HasilUjianPage({
  params,
}: {
  params: Promise<{ sessionId: string }>;
}) {
  const { sessionId } = use(params);
  const { answers, formation: examFormation, subtestTimes } = useExamStore();
  const { profile } = useUserStore();
  const targetFormation = profile?.target_formation;

  const [data, setData] = useState<HasilData | null>(null);
  const [activeTab, setActiveTab] = useState<"ringkasan" | "pembahasan">("ringkasan");
  const [subtestFilter, setSubtestFilter] = useState<string>("ALL");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [bookmarkedIds, setBookmarkedIds] = useState<Set<number>>(new Set());

  useEffect(() => {
    async function fetchResults() {
      try {
        // Cek cache lokal jika user me-refresh halaman hasil sesi demo/lokal
        if (typeof window !== "undefined") {
          const cached = localStorage.getItem(`unacpns_result_${sessionId}`);
          if (cached && Object.keys(answers).length === 0) {
            const parsed = JSON.parse(cached);
            if (parsed?.total_score !== undefined) {
              setData(parsed);
              return;
            }
          }
        }

        const effectiveFormation = examFormation || targetFormation || "UMUM";
        const res = await fetch(`/api/exam/submit`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            sessionId,
            answers,
            formation: effectiveFormation,
            subtestTimes,
          }),
        });
        const result = await res.json();
        setData(result);

        if (typeof window !== "undefined" && result?.total_score !== undefined) {
          try {
            localStorage.setItem(`unacpns_result_${sessionId}`, JSON.stringify(result));
            const raw = localStorage.getItem("unacpns_exam_history") || "[]";
            const history = JSON.parse(raw);
            let packageTitle = "Tryout Akbar CAT SKD CPNS 2026 #1";
            for (const m of rawManifest as any[]) {
              if (sessionId.includes(m.id)) {
                packageTitle = m.title;
                break;
              }
            }

            // Hitung ringkasan akurasi per topik untuk rekomendasi dashboard
            const topicMap: Record<string, { sub: string; score: number; max: number }> = {};
            (result.items || []).forEach((it: QuestionReviewItem) => {
              const key = it.topic_name || it.subtest;
              if (!topicMap[key]) topicMap[key] = { sub: it.subtest, score: 0, max: 0 };
              topicMap[key].score += it.score;
              topicMap[key].max += it.max_score;
            });

            const weakestTopics = Object.entries(topicMap)
              .map(([topic, v]) => ({
                topic,
                subtest: v.sub,
                accuracy: Math.round((v.score / (v.max || 1)) * 100),
              }))
              .sort((a, b) => a.accuracy - b.accuracy)
              .slice(0, 5);

            const entry = {
              id: sessionId,
              packageTitle,
              date: new Date().toLocaleDateString("id-ID", {
                day: "numeric",
                month: "short",
                hour: "2-digit",
                minute: "2-digit",
              }),
              totalScore: result.total_score,
              scoreTwk: result.score_twk,
              scoreTiu: result.score_tiu,
              scoreTkp: result.score_tkp,
              isPassed: Boolean(result.is_passed),
              formation: result.formation || effectiveFormation,
              weakestTopics,
            };
            const filtered = history.filter((h: any) => h.id !== sessionId);
            filtered.unshift(entry);
            localStorage.setItem("unacpns_exam_history", JSON.stringify(filtered));
          } catch (e) {
            console.error("Gagal simpan exam history:", e);
          }
        }

        if (result.is_passed) {
          import("canvas-confetti")
            .then((m) =>
              m.default({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 },
              })
            )
            .catch(() => {});
        }
      } catch (err) {
        console.error("Gagal memuat hasil:", err);
      }
    }

    fetchResults();
  }, [sessionId, answers, examFormation, targetFormation, subtestTimes]);

  const toggleBookmark = (num: number) => {
    setBookmarkedIds((prev) => {
      const next = new Set(prev);
      const isRemoving = next.has(num);
      if (isRemoving) next.delete(num);
      else next.add(num);

      if (typeof window !== "undefined" && data?.items) {
        try {
          const raw = localStorage.getItem("unacpns_bookmarks") || "[]";
          let bms = JSON.parse(raw);
          if (isRemoving) {
            bms = bms.filter((b: any) => b.number !== num);
          } else {
            const item = data.items.find((it) => it.number === num);
            if (item) {
              const sub = item.subtest;
              bms.unshift({
                id: `bm-${item.id || num}`,
                number: num,
                subtest: sub,
                topic: item.topic_name || sub,
                title: item.body_md ? item.body_md.slice(0, 85) + "..." : `Soal Nomor ${num}`,
                note: "",
                rating: "4.9",
                savedAt: "Baru saja",
                srsDue: "Ulas Besok (H+1)",
                bg: sub === "TWK" ? "bg-twk" : sub === "TIU" ? "bg-tiu" : "bg-tkp",
                border:
                  sub === "TWK"
                    ? "border-[#C8E6C9]"
                    : sub === "TIU"
                    ? "border-[#BBDEFB]"
                    : "border-[#E1BEE7]",
                chipText:
                  sub === "TWK"
                    ? "text-[#1B5E20]"
                    : sub === "TIU"
                    ? "text-[#0D47A1]"
                    : "text-[#4A148C]",
                icon3d:
                  sub === "TWK"
                    ? "/assets/3d/icon-3d-twk.webp"
                    : sub === "TIU"
                    ? "/assets/3d/icon-3d-tiu.webp"
                    : "/assets/3d/icon-3d-tkp.webp",
                link: `/ujian/${sessionId}/hasil`,
              });
            }
          }
          localStorage.setItem("unacpns_bookmarks", JSON.stringify(bms));
        } catch (e) {
          console.error("Gagal simpan bookmark:", e);
        }
      }

      return next;
    });
  };

  // Radar Chart semua sub-topik (hingga 15 sub-topik) + 3 topik terlemah dinamis
  const { radarData, weakestTopics } = useMemo(() => {
    if (!data?.items || data.items.length === 0) {
      return {
        radarData: [
          { subject: "Nasionalisme", A: 0, fullMark: 100 },
          { subject: "Integritas", A: 0, fullMark: 100 },
          { subject: "Bela Negara", A: 0, fullMark: 100 },
          { subject: "Pilar Negara", A: 0, fullMark: 100 },
          { subject: "Bahasa Indo", A: 0, fullMark: 100 },
          { subject: "Verbal", A: 0, fullMark: 100 },
          { subject: "Numerik", A: 0, fullMark: 100 },
          { subject: "Figural", A: 0, fullMark: 100 },
          { subject: "Pelayanan Publik", A: 0, fullMark: 100 },
          { subject: "Jejaring Kerja", A: 0, fullMark: 100 },
          { subject: "Sosial Budaya", A: 0, fullMark: 100 },
          { subject: "TIK", A: 0, fullMark: 100 },
          { subject: "Profesionalisme", A: 0, fullMark: 100 },
          { subject: "Anti Radikalisme", A: 0, fullMark: 100 },
        ],
        weakestTopics: [],
      };
    }

    const topicScores: Record<string, { sub: string; total: number; max: number }> = {};
    data.items.forEach((item) => {
      const topic = item.topic_name || item.subtest;
      if (!topicScores[topic]) {
        topicScores[topic] = { sub: item.subtest, total: 0, max: 0 };
      }
      topicScores[topic].total += item.score;
      topicScores[topic].max += item.max_score;
    });

    const entries = Object.entries(topicScores).map(([topic, val]) => ({
      topic,
      sub: val.sub,
      acc: Math.round((val.total / (val.max || 1)) * 100),
    }));

    const radar = entries.slice(0, 15).map((e) => ({
      subject: e.topic.length > 14 ? e.topic.substring(0, 14) + "…" : e.topic,
      A: e.acc,
      fullMark: 100,
    }));

    const weakest = [...entries].sort((a, b) => a.acc - b.acc).slice(0, 3);

    return { radarData: radar, weakestTopics: weakest };
  }, [data]);

  const filteredItems = useMemo(() => {
    if (!data?.items) return [];

    return data.items.filter((item) => {
      if (subtestFilter !== "ALL" && item.subtest !== subtestFilter) return false;
      if (statusFilter === "CORRECT") return item.is_correct;
      if (statusFilter === "WRONG") return !item.is_correct && item.selected_label !== null;
      if (statusFilter === "EMPTY") return item.selected_label === null;
      if (statusFilter === "DOUBT") return item.is_doubtful;
      return true;
    });
  }, [data?.items, subtestFilter, statusFilter]);

  if (!data) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-canvas p-6">
        <div className="w-12 h-12 rounded-full border-4 border-una-orange border-t-transparent animate-spin mb-4" />
        <h2 className="text-lg font-bold text-ink">Menghitung Hasil Evaluasi KepmenPAN-RB...</h2>
        <p className="text-xs text-muted mt-1">
          Menganalisis 110 soal, passing grade formasi, dan radar kekuatan sub-topik
        </p>
      </div>
    );
  }

  const rule = getPassingGradeRule(normalizeFormation(data.formation));
  const isSpecialFormation = rule.formation !== "UMUM";

  const formatDuration = (sec?: number) => {
    if (!sec || sec <= 0) return "—";
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}m ${s}d`;
  };

  return (
    <div className="min-h-screen bg-canvas pb-24">
      {/* Top Header */}
      <header className="sticky top-0 z-30 flex items-center justify-between px-4 sm:px-8 py-3.5 bg-surface border-b border-subtle shadow-soft print:hidden">
        <Link href="/dashboard" className="text-sm font-bold text-una-orange hover:underline">
          ← Kembali ke Dashboard
        </Link>

        <div className="flex items-center p-1 bg-subtle rounded-full border border-subtle text-xs font-bold">
          <button
            onClick={() => setActiveTab("ringkasan")}
            className={`px-3.5 py-1.5 rounded-full transition-all ${
              activeTab === "ringkasan"
                ? "bg-una-orange text-white shadow-sm"
                : "text-muted hover:text-ink"
            }`}
          >
            Rapor & Radar
          </button>
          <button
            onClick={() => setActiveTab("pembahasan")}
            className={`px-3.5 py-1.5 rounded-full transition-all flex items-center gap-1.5 ${
              activeTab === "pembahasan"
                ? "bg-una-orange text-white shadow-sm"
                : "text-muted hover:text-ink"
            }`}
          >
            <span>Pembahasan ({data.items?.length || 110})</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => window.print()}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-una-orange-soft text-una-orange font-bold text-xs hover:bg-una-orange hover:text-white transition-colors"
            title="Cetak / Simpan sebagai PDF"
          >
            <Printer className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Unduh PDF</span>
          </button>

          <button
            onClick={() => {
              if (navigator.share) {
                navigator.share({
                  title: "Hasil Tryout SKD CPNS - UnaCPNS",
                  text: `Saya baru saja menyelesaikan simulasi CAT CPNS (${rule.label}) dengan skor ${data.total_score}/550 di UnaCPNS!`,
                  url: window.location.href,
                });
              }
            }}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-subtle text-ink font-semibold text-xs border border-subtle hover:bg-zinc-200 transition-colors"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Bagikan</span>
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-4 sm:p-6 space-y-6">
        {activeTab === "ringkasan" ? (
          <>
            {/* 1. KARTU HERO SKOR UTAMA */}
            <div
              className={`relative rounded-hero p-6 sm:p-8 text-center border shadow-soft overflow-hidden ${
                data.is_passed
                  ? "bg-gradient-to-b from-[#E8F5E9] to-[#C8E6C9]/40 border-emerald-300"
                  : "bg-gradient-to-b from-[#FFEBEE] to-[#FFCDD2]/40 border-rose-300"
              }`}
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4 shadow-sm font-bold text-xs uppercase tracking-wider bg-surface">
                {data.is_passed ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 fill-emerald-100" />
                    <span className="text-emerald-700">Lulus Passing Grade ({rule.label})</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-4 h-4 text-rose-600 fill-rose-100" />
                    <span className="text-rose-700">Belum Lulus Passing Grade ({rule.label})</span>
                  </>
                )}
              </div>

              <p className="text-xs font-semibold text-muted uppercase tracking-widest mb-1">
                Total Skor Akhir (Simulasi Latihan Tidak Resmi · KepmenPAN-RB 674/2026)
              </p>
              <div className="flex items-baseline justify-center gap-2 mb-3">
                <span className="text-5xl sm:text-6xl font-extrabold font-mono tabular-nums text-ink tracking-tight">
                  {data.total_score}
                </span>
                <span className="text-lg font-bold text-muted font-mono">/ 550</span>
              </div>

              <p className="text-xs sm:text-sm text-ink/80 max-w-md mx-auto leading-relaxed">
                {data.is_passed
                  ? "Luar biasa! Skor Anda melampaui ambang batas SKD formasi. Catatan: lulus ambang batas belum otomatis lanjut SKB (pemeringkatan maks. 3× jumlah formasi)."
                  : "Tetap semangat! Fokuskan latihan pada subtes atau ulangi langsung soal-soal yang masih salah di bawah ini."}
              </p>

              {/* Tombol Ulang Soal yang Salah (P1 Retensi) */}
              {data.items && data.items.some((it) => !it.is_correct) && (
                <div className="mt-4 print:hidden">
                  <button
                    type="button"
                    onClick={() => {
                      const wrongList = (data.items || []).filter((it) => !it.is_correct);
                      try {
                        localStorage.setItem("unacpns_wrong_questions", JSON.stringify(wrongList));
                      } catch {}
                      window.location.href = "/ujian/start?mode=retry-wrong";
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-900 hover:bg-black text-white text-xs font-bold shadow-soft transition-all"
                  >
                    <RotateCcw className="w-3.5 h-3.5 text-una-orange" />
                    <span>
                      Ulang {data.items.filter((it) => !it.is_correct).length} Soal yang Salah
                    </span>
                  </button>
                </div>
              )}

              {/* Waktu per subtes (FR-R1) */}
              {data.subtest_times && (
                <div className="mt-5 inline-flex items-center gap-4 px-4 py-2 rounded-full bg-surface/80 border border-subtle text-xs font-mono text-ink">
                  <span className="flex items-center gap-1 text-muted">
                    <Clock className="w-3.5 h-3.5" /> Waktu:
                  </span>
                  <span>TWK {formatDuration(data.subtest_times.TWK)}</span>
                  <span>·</span>
                  <span>TIU {formatDuration(data.subtest_times.TIU)}</span>
                  <span>·</span>
                  <span>TKP {formatDuration(data.subtest_times.TKP)}</span>
                </div>
              )}
            </div>

            {/* 2. BAR AMBANG BATAS SESUAI FORMASI (DESIGN §9) */}
            <div className="bg-surface rounded-card p-5 sm:p-6 border border-subtle shadow-soft space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-base text-ink">
                  Rincian Nilai &amp; Ambang Batas ({rule.formation})
                </h3>
                <span className="text-[11px] text-muted">
                  Garis vertikal = ambang lulus
                </span>
              </div>

              {isSpecialFormation && rule.minTotal !== null && (
                <div>
                  <div className="flex justify-between items-center text-xs mb-1.5 font-medium">
                    <span className="font-bold text-una-orange">
                      Total SKD (Maks 550)
                    </span>
                    <span className="font-mono font-bold text-ink">
                      {data.total_score} / 550{" "}
                      <span className="text-muted font-normal">(Ambang: {rule.minTotal})</span>
                    </span>
                  </div>
                  <div className="w-full h-3.5 bg-subtle rounded-full overflow-hidden relative">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        data.total_score >= rule.minTotal ? "bg-emerald-500" : "bg-rose-400"
                      }`}
                      style={{ width: `${Math.min(100, (data.total_score / 550) * 100)}%` }}
                    />
                    <div
                      className="absolute top-0 bottom-0 w-0.5 bg-ink"
                      style={{ left: `${(rule.minTotal / 550) * 100}%` }}
                      title={`Ambang Total: ${rule.minTotal}`}
                    />
                  </div>
                </div>
              )}

              {/* TWK Bar */}
              <div>
                <div className="flex justify-between items-center text-xs mb-1.5 font-medium">
                  <span className="font-bold text-[#1B5E20]">
                    TWK (30 Soal · Maks 150)
                  </span>
                  <span className="font-mono font-bold text-ink">
                    {data.score_twk} / 150{" "}
                    <span className="text-muted font-normal">
                      {rule.minTwk !== null ? `(Ambang: ${rule.minTwk})` : "(Tanpa ambang khusus)"}
                    </span>
                  </span>
                </div>
                <div className="w-full h-3.5 bg-subtle rounded-full overflow-hidden relative">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      rule.minTwk === null || data.score_twk >= rule.minTwk
                        ? "bg-emerald-500"
                        : "bg-rose-400"
                    }`}
                    style={{ width: `${Math.min(100, (data.score_twk / 150) * 100)}%` }}
                  />
                  {rule.minTwk !== null && (
                    <div
                      className="absolute top-0 bottom-0 w-0.5 bg-ink"
                      style={{ left: `${(rule.minTwk / 150) * 100}%` }}
                      title={`Ambang TWK: ${rule.minTwk}`}
                    />
                  )}
                </div>
              </div>

              {/* TIU Bar */}
              <div>
                <div className="flex justify-between items-center text-xs mb-1.5 font-medium">
                  <span className="font-bold text-[#0D47A1]">
                    TIU (35 Soal · Maks 175)
                  </span>
                  <span className="font-mono font-bold text-ink">
                    {data.score_tiu} / 175{" "}
                    <span className="text-muted font-normal">
                      {rule.minTiu !== null ? `(Ambang: ${rule.minTiu})` : ""}
                    </span>
                  </span>
                </div>
                <div className="w-full h-3.5 bg-subtle rounded-full overflow-hidden relative">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      rule.minTiu === null || data.score_tiu >= rule.minTiu
                        ? "bg-emerald-500"
                        : "bg-rose-400"
                    }`}
                    style={{ width: `${Math.min(100, (data.score_tiu / 175) * 100)}%` }}
                  />
                  {rule.minTiu !== null && (
                    <div
                      className="absolute top-0 bottom-0 w-0.5 bg-ink"
                      style={{ left: `${(rule.minTiu / 175) * 100}%` }}
                      title={`Ambang TIU: ${rule.minTiu}`}
                    />
                  )}
                </div>
              </div>

              {/* TKP Bar */}
              <div>
                <div className="flex justify-between items-center text-xs mb-1.5 font-medium">
                  <span className="font-bold text-[#4A148C]">
                    TKP (45 Soal · Maks 225)
                  </span>
                  <span className="font-mono font-bold text-ink">
                    {data.score_tkp} / 225{" "}
                    <span className="text-muted font-normal">
                      {rule.minTkp !== null ? `(Ambang: ${rule.minTkp})` : "(Tanpa ambang khusus)"}
                    </span>
                  </span>
                </div>
                <div className="w-full h-3.5 bg-subtle rounded-full overflow-hidden relative">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      rule.minTkp === null || data.score_tkp >= rule.minTkp
                        ? "bg-emerald-500"
                        : "bg-rose-400"
                    }`}
                    style={{ width: `${Math.min(100, (data.score_tkp / 225) * 100)}%` }}
                  />
                  {rule.minTkp !== null && (
                    <div
                      className="absolute top-0 bottom-0 w-0.5 bg-ink"
                      style={{ left: `${(rule.minTkp / 225) * 100}%` }}
                      title={`Ambang TKP: ${rule.minTkp}`}
                    />
                  )}
                </div>
              </div>
            </div>

            {/* 3. RADAR CHART PERFORMA SUB-TOPIK */}
            <div className="bg-surface rounded-card p-5 sm:p-6 border border-subtle shadow-soft">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-extrabold text-base text-ink">Peta Radar 15 Sub-Topik</h3>
                  <p className="text-xs text-muted">Evaluasi akurasi per sub-topik resmi SKD CPNS</p>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-una-orange-soft text-una-orange font-bold text-xs">
                  AI Analytics
                </span>
              </div>

              <div className="w-full h-72 sm:h-80">
                <TopicRadarChart data={radarData} />
              </div>

              {/* Rekomendasi 3 Topik Terlemah (Dinamis dari hasil sesi ini) */}
              {weakestTopics.length > 0 && (
                <div className="pt-4 border-t border-subtle mt-2">
                  <h4 className="text-xs font-bold text-ink mb-2 uppercase tracking-wider">
                    3 Topik Prioritas yang Perlu Ditingkatkan:
                  </h4>
                  <div className="space-y-2">
                    {weakestTopics.map((item, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between p-3 rounded-xl bg-canvas border border-subtle"
                      >
                        <div>
                          <span className="text-xs font-bold text-ink block">{item.topic}</span>
                          <span className="text-[10px] text-muted">
                            Subtes {item.sub} · Akurasi {item.acc}%
                          </span>
                        </div>
                        <Link
                          href={`/materi/${item.sub.toLowerCase()}`}
                          className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-una-orange text-white font-bold text-xs hover:bg-una-orange-hover transition-colors"
                        >
                          <span>Latihan topik ini</span>
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Quick Button to Tab Pembahasan */}
            <div className="p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-amber-500/10 border border-amber-300 flex flex-col sm:flex-row items-center justify-between gap-4 print:hidden">
              <div className="flex items-center gap-3 text-center sm:text-left">
                <div className="w-10 h-10 rounded-xl bg-una-orange text-white flex items-center justify-center font-bold shrink-0">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-extrabold text-sm text-ink">
                    Buka Pembahasan Lengkap 110 Soal
                  </h4>
                  <p className="text-xs text-muted">
                    Pelajari konsep kunci, trik cepat eliminasi, dan bobot nilai TKP 1–5.
                  </p>
                </div>
              </div>
              <button
                onClick={() => setActiveTab("pembahasan")}
                className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-una-orange hover:bg-una-orange-hover text-white text-xs font-bold shadow-glow transition-all shrink-0"
              >
                Lihat Pembahasan →
              </button>
            </div>
          </>
        ) : (
          /* TAB 2: PEMBAHASAN LENGKAP PER SOAL */
          <div className="space-y-6">
            <div className="bg-surface rounded-card p-4 sm:p-5 border border-subtle shadow-soft space-y-4 print:hidden">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-una-orange" />
                  <span className="text-xs font-extrabold text-ink uppercase tracking-wider">
                    Filter Pembahasan
                  </span>
                </div>
                <div className="text-xs text-muted">
                  Menampilkan <strong>{filteredItems.length}</strong> dari {data.items?.length || 110} soal
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {[
                  { label: "Semua Subtes", val: "ALL" },
                  { label: "TWK (No 1-30)", val: "TWK" },
                  { label: "TIU (No 31-65)", val: "TIU" },
                  { label: "TKP (No 66-110)", val: "TKP" },
                ].map((pill) => (
                  <button
                    key={pill.val}
                    onClick={() => setSubtestFilter(pill.val)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                      subtestFilter === pill.val
                        ? "bg-una-orange text-white shadow-sm"
                        : "bg-subtle text-muted hover:text-ink"
                    }`}
                  >
                    {pill.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 pt-2 border-t border-subtle">
                {[
                  { label: "Semua Status", val: "ALL" },
                  { label: "✓ Benar / Nilai 5", val: "CORRECT" },
                  { label: "✗ Salah / Belum Maks", val: "WRONG" },
                  { label: "○ Kosong", val: "EMPTY" },
                ].map((pill) => (
                  <button
                    key={pill.val}
                    onClick={() => setStatusFilter(pill.val)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                      statusFilter === pill.val
                        ? "bg-zinc-900 text-white"
                        : "bg-canvas text-muted hover:text-ink border border-subtle"
                    }`}
                  >
                    {pill.label}
                  </button>
                ))}
              </div>

              <div className="pt-3 border-t border-subtle">
                <p className="text-[11px] font-bold text-muted mb-2 uppercase tracking-wider">
                  Navigasi Cepat Nomor Soal:
                </p>
                <div className="grid grid-cols-10 sm:grid-cols-15 md:grid-cols-20 gap-1.5 max-h-36 overflow-y-auto p-1 bg-canvas rounded-xl border border-subtle">
                  {data.items?.map((item) => {
                    const isCorrect = item.is_correct;
                    const isSelected = item.selected_label !== null;
                    const isTkp = item.subtest === "TKP";

                    let bgClass = "bg-zinc-200 text-zinc-600";
                    if (isSelected) {
                      if (isTkp) {
                        bgClass =
                          item.score >= 4
                            ? "bg-emerald-500 text-white"
                            : "bg-amber-500 text-white";
                      } else {
                        bgClass = isCorrect
                          ? "bg-emerald-500 text-white"
                          : "bg-rose-500 text-white";
                      }
                    }

                    return (
                      <button
                        key={item.number}
                        onClick={() => {
                          const el = document.getElementById(`soal-card-${item.number}`);
                          if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
                        }}
                        className={`h-7 rounded-lg text-xs font-bold font-mono transition-transform hover:scale-105 ${bgClass}`}
                        title={`Soal No ${item.number} (${item.subtest})`}
                      >
                        {item.number}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="space-y-5">
              {filteredItems.map((item) => {
                const isTkp = item.subtest === "TKP";
                const isBookmarked = bookmarkedIds.has(item.number);

                return (
                  <div
                    key={item.number}
                    id={`soal-card-${item.number}`}
                    className="bg-surface rounded-card p-5 sm:p-6 border border-subtle shadow-soft transition-all break-inside-avoid"
                  >
                    <div className="flex items-center justify-between pb-3 border-b border-subtle mb-4">
                      <div className="flex items-center gap-2.5">
                        <span className="w-8 h-8 rounded-xl bg-ink text-white font-extrabold text-sm flex items-center justify-center font-mono">
                          {item.number}
                        </span>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider ${
                            item.subtest === "TWK"
                              ? "bg-twk text-[#1B5E20] border border-[#C8E6C9]"
                              : item.subtest === "TIU"
                              ? "bg-tiu text-[#0D47A1] border border-[#BBDEFB]"
                              : "bg-tkp text-[#4A148C] border border-[#E1BEE7]"
                          }`}
                        >
                          {item.subtest} · {item.topic_name}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-bold ${
                            isTkp
                              ? item.score >= 4
                                ? "bg-emerald-100 text-emerald-800 border border-emerald-300"
                                : "bg-amber-100 text-amber-800 border border-amber-300"
                              : item.is_correct
                              ? "bg-emerald-100 text-emerald-800 border border-emerald-300"
                              : "bg-rose-100 text-rose-800 border border-rose-300"
                          }`}
                        >
                          Skor: +{item.score} / {item.max_score}
                        </span>

                        <button
                          onClick={() => toggleBookmark(item.number)}
                          className={`p-2 rounded-xl border transition-colors print:hidden ${
                            isBookmarked
                              ? "bg-amber-50 border-amber-300 text-amber-600"
                              : "bg-canvas border-subtle text-muted hover:text-ink"
                          }`}
                          title="Simpan ke Koleksi Saya"
                        >
                          <Bookmark className={`w-4 h-4 ${isBookmarked ? "fill-current" : ""}`} />
                        </button>
                      </div>
                    </div>

                    <div className="mb-5">
                      <QuestionContentRenderer content={item.body_md} fontSize="base" />
                    </div>

                    <div className="space-y-2 mb-5">
                      {item.options.map((opt) => {
                        const isUserChoice = item.selected_label === opt.label;
                        const isCorrectKey = opt.label === item.correct_label;

                        let cardStyle = "bg-canvas border-subtle text-ink/90";
                        let badge = null;

                        if (isTkp) {
                          if (isUserChoice) {
                            cardStyle = "bg-amber-50 border-amber-400 font-semibold text-amber-950";
                            badge = (
                              <span className="px-2 py-0.5 rounded bg-amber-500 text-white text-[10px] font-bold">
                                Pilihan Anda (Skor {opt.weight})
                              </span>
                            );
                          } else if (opt.weight === 5) {
                            cardStyle = "bg-emerald-50/70 border-emerald-300";
                            badge = (
                              <span className="px-2 py-0.5 rounded bg-emerald-600 text-white text-[10px] font-bold">
                                Skor 5 (Terbaik)
                              </span>
                            );
                          } else {
                            badge = (
                              <span className="px-1.5 py-0.5 rounded bg-zinc-200 text-zinc-700 text-[10px] font-mono font-semibold">
                                Skor {opt.weight}
                              </span>
                            );
                          }
                        } else {
                          if (isCorrectKey) {
                            cardStyle =
                              "bg-emerald-50 border-emerald-400 font-semibold text-emerald-950";
                            badge = (
                              <span className="flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-600 text-white text-[10px] font-bold">
                                <Check className="w-3 h-3" /> Kunci Jawaban (+5)
                              </span>
                            );
                          } else if (isUserChoice && !isCorrectKey) {
                            cardStyle = "bg-rose-50 border-rose-300 text-rose-950";
                            badge = (
                              <span className="flex items-center gap-1 px-2 py-0.5 rounded bg-rose-600 text-white text-[10px] font-bold">
                                <X className="w-3 h-3" /> Jawaban Anda (0)
                              </span>
                            );
                          }
                        }

                        return (
                          <div
                            key={opt.label}
                            className={`p-3 rounded-xl border flex items-start justify-between gap-3 text-xs sm:text-sm ${cardStyle}`}
                          >
                            <div className="flex items-start gap-2.5 flex-1 w-full">
                              <span className="w-6 h-6 rounded-lg bg-surface border border-subtle flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                                {opt.label}
                              </span>
                              <div className="leading-relaxed w-full">
                                <QuestionContentRenderer content={opt.body_md} fontSize="sm" />
                              </div>
                            </div>
                            {badge && <div className="shrink-0 mt-0.5">{badge}</div>}
                          </div>
                        );
                      })}
                    </div>

                    <div className="p-4 sm:p-5 rounded-2xl bg-[#FFF9F3] border border-orange-200 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="font-extrabold text-xs sm:text-sm text-[#8A4B00] uppercase tracking-wide">
                          Pembahasan Resmi &amp; Analisis
                        </span>

                        <Link
                          href={`/ai-tutor?q=${encodeURIComponent(
                            item.body_md
                          )}&subtest=${item.subtest}`}
                          className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-una-orange text-white text-xs font-bold shadow-sm hover:bg-una-orange-hover transition-all print:hidden"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>Tanya UnaBot AI</span>
                        </Link>
                      </div>

                      <div className="text-xs sm:text-sm text-ink leading-relaxed">
                        <QuestionContentRenderer content={item.explanation_md} fontSize="sm" />
                      </div>

                      {item.shortcut_md && (
                        <div className="pt-2 border-t border-orange-200/60 flex items-center gap-2 text-xs text-orange-950">
                          <Zap className="w-3.5 h-3.5 text-una-orange shrink-0" />
                          <span className="font-bold text-una-orange">Trik Cepat:</span>
                          <span className="italic">{item.shortcut_md}</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
