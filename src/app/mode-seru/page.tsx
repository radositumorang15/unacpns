"use client";

import { useState, useEffect } from "react";
import {
  Gamepad2,
  Zap,
  Check,
  X,
  RotateCcw,
  Flame,
  Shield,
  Shapes,
  Briefcase,
  Swords,
  Trophy,
  Clock,
  Heart,
} from "lucide-react";

type GameMode = "hub" | "swipe-twk" | "sprint-tiu" | "puzzle-figural" | "cerita-tkp" | "boss-fight";

// 1. Data Kartu Geser TWK (Benar / Salah + Combo)
const TWK_CARDS = [
  {
    stmt: "Pasal 7C UUD NRI 1945 menyatakan Presiden tidak dapat membekukan dan/atau membubarkan DPR.",
    isTrue: true,
    note: "Benar! Pasal 7C hasil Amandemen ke-3 memperkuat sistem presidensial.",
  },
  {
    stmt: "UU ASN terbaru yang menggantikan UU No. 5 Tahun 2014 adalah UU No. 20 Tahun 2023.",
    isTrue: true,
    note: "Benar! UU No. 20 Tahun 2023 mengatur 7 agenda transformasi ASN.",
  },
  {
    stmt: "Berdasarkan KepmenPAN-RB 674/2026, ambang batas TKP formasi Umum CPNS 2026 adalah 156.",
    isTrue: false,
    note: "Salah! 156 adalah TKP Sekolah Kedinasan (KepmenPAN-RB 406/2026). Untuk CPNS Umum (674/2026) adalah 166.",
  },
  {
    stmt: "Kata baku menurut EYD V adalah 'apotik', 'praktek', dan 'resiko'.",
    isTrue: false,
    note: "Salah! Bentuk bakunya adalah 'apotek', 'praktik', dan 'risiko'.",
  },
  {
    stmt: "Pasal 30 ayat (1) UUD 1945 mengatur hak dan kewajiban warga negara dalam usaha pertahanan dan keamanan negara.",
    isTrue: true,
    note: "Benar! Sedangkan Pasal 27 ayat (3) mengatur upaya pembelaan negara.",
  },
  {
    stmt: "Sila ke-5 Pancasila lebih menekankan keadilan sosial dan kesejahteraan bersama, sedangkan Sila ke-2 menekankan martabat kemanusiaan.",
    isTrue: true,
    note: "Benar! Pembeda klasik FR TWK Pilar Negara.",
  },
];

// 2. Generator soal Sprint Hitung 60 Detik (TIU Numerik)
function generateSprintQuestion() {
  const templates = [
    () => {
      const a = 12 + Math.floor(Math.random() * 18);
      const b = 4 + Math.floor(Math.random() * 9);
      const ans = a * b;
      return { q: `${a} × ${b} = ?`, ans, opts: shuffle([ans, ans + b, ans - b, ans + 10]) };
    },
    () => {
      const base = [12, 18, 24, 30, 36, 42, 48, 60][Math.floor(Math.random() * 8)];
      const ans = base / 6;
      return { q: `16⅔% dari ${base} = ?`, ans, opts: shuffle([ans, ans + 2, ans * 2, Math.max(1, ans - 1)]) };
    },
    () => {
      const n = 11 + Math.floor(Math.random() * 9);
      const ans = (n + 1) * (n + 1) - n * n; // (n+1)^2 - n^2 = 2n + 1
      return { q: `${n + 1}² − ${n}² = ?`, ans, opts: shuffle([ans, ans + 2, ans - 2, n * 2]) };
    },
    () => {
      const start = 3 + Math.floor(Math.random() * 6);
      const step = 3 + Math.floor(Math.random() * 5);
      const ans = start + step * 4;
      return {
        q: `Deret: ${start}, ${start + step}, ${start + step * 2}, ${start + step * 3}, ...`,
        ans,
        opts: shuffle([ans, ans + step, ans - 1, ans + 2]),
      };
    },
  ];
  return templates[Math.floor(Math.random() * templates.length)]();
}

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

// 3. Data Puzzle Figural (Rotasi 90° Searah Jarum Jam)
const FIGURAL_PUZZLES = [
  {
    prompt: "Putar panah berikut sebesar 90° SEARAH jarum jam (kanan):",
    startAngle: 0,
    targetAngle: 90,
    options: [90, 180, 270, 0],
    tip: "0° (atas) diputar +90° searah jarum jam -> 90° (kanan).",
  },
  {
    prompt: "Putar panah berikut sebesar 180°:",
    startAngle: 45,
    targetAngle: 225,
    options: [135, 225, 315, 45],
    tip: "Rotasi 180° selalu mengarah tepat berlawanan (45° + 180° = 225°).",
  },
  {
    prompt: "Putar panah berikut sebesar 90° BERLAWANAN arah jarum jam (kiri):",
    startAngle: 90,
    targetAngle: 0,
    options: [0, 180, 270, 135],
    tip: "90° (kanan) diputar -90° berlawanan jarum jam -> 0° (atas).",
  },
];

// 4. Data Cerita Kantor (TKP Bercabang 1–5)
const TKP_SCENARIOS = [
  {
    title: "Kasus 1: Antrean Lansia & Sistem Digital Baru",
    story:
      "Loket pelayanan baru beralih ke antrean QR online. Seorang warga lansia kebingungan dan tidak membawa ponsel pintar, sementara antrean di belakangnya mulai panjang.",
    choices: [
      { text: "Menyuruh lansia tersebut pulang dan meminta anaknya mendaftar online", score: 1, why: "Menolak pelayanan kelompok rentan." },
      { text: "Meminta satpam menyuruhnya menunggu sampai antrean habis", score: 2, why: "Pasif dan kurang empatik." },
      { text: "Mengumumkan antrean prioritas kepada warga lain lalu membantu input data lansia tersebut hingga tuntas", score: 5, why: "Skor 5! Inklusif, transparan ke antrean lain, dan tuntas sesuai SOP." },
      { text: "Melayaninya diam-diam dari pintu belakang agar warga tidak tahu", score: 3, why: "Niat baik tapi kurang transparan dan rawan komplain." },
    ],
  },
  {
    title: "Kasus 2: Foto KTP Warga di Grup Chat",
    story:
      "Rekan satu tim memfoto KTP pemohon yang namanya dianggap lucu lalu mengirimkannya ke grup WhatsApp santai kantor.",
    choices: [
      { text: "Ikut menertawakan agar suasana ruangan tetap cair", score: 1, why: "Melanggar kode etik ASN dan UU PDP." },
      { text: "Menegurnya secara santun dan memintanya segera menghapus foto karena melanggar perlindungan data pribadi (UU PDP)", score: 5, why: "Skor 5! Integritas tinggi, patuh UU PDP, dan tetap menjaga etika komunikasi." },
      { text: "Diam saja supaya tidak merusak hubungan pertemanan", score: 2, why: "Membiarkan pelanggaran data pribadi." },
      { text: "Memintanya memburamkan sedikit foto wajahnya saja", score: 3, why: "NIK dan data lain tetap bocor." },
    ],
  },
];

// 5. Data Boss Fight (3 Ronde: TWK, TIU, TKP)
const BOSS_QUESTIONS = [
  {
    subtest: "TWK",
    q: "Pemeringkatan peserta yang lulus ambang batas SKD untuk melaju ke tahap SKB dibatasi maksimal berapa kali jumlah formasi?",
    opts: ["2 kali formasi", "3 kali formasi", "4 kali formasi", "5 kali formasi"],
    ansIdx: 1,
  },
  {
    subtest: "TIU",
    q: "Jika semua ASN jujur dan sebagian ASN adalah auditor, maka simpulan yang paling sah adalah...",
    opts: [
      "Semua auditor adalah ASN yang jujur",
      "Sebagian auditor jujur",
      "Tidak ada auditor yang jujur",
      "Semua yang jujur adalah auditor",
    ],
    ansIdx: 1,
  },
  {
    subtest: "TKP",
    q: "Vendor proyek menawarkan voucher belanja sebagai ucapan terima kasih setelah rapat selesai. Sikap bernilai 5 adalah...",
    opts: [
      "Menerima lalu dibagikan ke seluruh staf",
      "Menolak tegas secara sopan dan melaporkan ke UPG instansi",
      "Menyimpan dulu untuk kegiatan sosial kantor",
      "Menerima karena nilainya kecil",
    ],
    ansIdx: 1,
  },
];

export default function ModeSeruPage() {
  const [mode, setMode] = useState<GameMode>("hub");

  // State Kartu Geser TWK
  const [twkIdx, setTwkIdx] = useState(0);
  const [twkCombo, setTwkCombo] = useState(0);
  const [twkScore, setTwkScore] = useState(0);
  const [twkFeedback, setTwkFeedback] = useState<{ ok: boolean; note: string } | null>(null);

  // State Sprint Hitung 60 Detik
  const [sprintSec, setSprintSec] = useState(60);
  const [sprintActive, setSprintActive] = useState(false);
  const [sprintScore, setSprintScore] = useState(0);
  const [sprintBest, setSprintBest] = useState(0);
  const [sprintQ, setSprintQ] = useState<{ q: string; ans: number; opts: number[] } | null>(null);

  // State Puzzle Figural
  const [figIdx, setFigIdx] = useState(0);
  const [figFeedback, setFigFeedback] = useState<string | null>(null);

  // State Cerita Kantor TKP
  const [tkpIdx, setTkpIdx] = useState(0);
  const [tkpChoice, setTkpChoice] = useState<{ score: number; why: string } | null>(null);

  // State Boss Fight
  const [bossIdx, setBossIdx] = useState(0);
  const [bossHp, setBossHp] = useState(100);
  const [playerHp, setPlayerHp] = useState(100);
  const [bossMsg, setBossMsg] = useState<string | null>(null);

  useEffect(() => {
    try {
      const best = Number(localStorage.getItem("unacpns_sprint_best") || "0");
      if (best > 0) setSprintBest(best);
    } catch {}
  }, []);

  useEffect(() => {
    if (!sprintActive || sprintSec <= 0) return;
    const t = setInterval(() => {
      setSprintSec((prev) => {
        if (prev <= 1) {
          setSprintActive(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [sprintActive, sprintSec]);

  const recordStreak = () => {
    try {
      const todayKey = new Date().toISOString().slice(0, 10);
      const streakRaw = JSON.parse(localStorage.getItem("unacpns_streak") || '{"count":0,"lastDate":""}');
      if (streakRaw.lastDate !== todayKey) {
        const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
        const nextCount = streakRaw.lastDate === yesterday ? (streakRaw.count || 0) + 1 : 1;
        localStorage.setItem("unacpns_streak", JSON.stringify({ count: nextCount, lastDate: todayKey }));
      }
    } catch {}
  };

  const startSprint = () => {
    setSprintSec(60);
    setSprintScore(0);
    setSprintQ(generateSprintQuestion());
    setSprintActive(true);
    recordStreak();
  };

  const answerSprint = (val: number) => {
    if (!sprintQ || !sprintActive) return;
    if (val === sprintQ.ans) {
      const next = sprintScore + 1;
      setSprintScore(next);
      if (next > sprintBest) {
        setSprintBest(next);
        try {
          localStorage.setItem("unacpns_sprint_best", String(next));
        } catch {}
      }
    }
    setSprintQ(generateSprintQuestion());
  };

  return (
    <main className="max-w-4xl w-full mx-auto px-4 sm:px-6 py-4 pb-28 md:pb-12 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1 text-xs font-extrabold text-una-orange uppercase tracking-wider">
            <Gamepad2 className="w-4 h-4" /> Mode Seru · Terpisah dari CAT
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-ink tracking-tight mt-0.5">
            Arena Latihan <span className="text-una-orange">Anti-Bosan</span>
          </h1>
          <p className="text-xs sm:text-sm text-muted mt-0.5">
            Latih refleks TWK, kecepatan hitung TIU, logika figural, dan insting TKP sambil jaga streak harianmu!
          </p>
        </div>

        {mode !== "hub" && (
          <button
            onClick={() => setMode("hub")}
            className="px-4 py-2 rounded-full bg-surface border border-subtle text-xs font-bold text-ink hover:bg-subtle shrink-0"
          >
            ← Pilih Mode
          </button>
        )}
      </div>

      {/* HUB 5 MODE SERU */}
      {mode === "hub" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            onClick={() => {
              setTwkIdx(0);
              setTwkCombo(0);
              setTwkScore(0);
              setTwkFeedback(null);
              setMode("swipe-twk");
              recordStreak();
            }}
            className="p-5 rounded-card card-texture bg-twk border border-[#C8E6C9] shadow-soft text-left hover:-translate-y-0.5 transition-all space-y-2"
          >
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-0.5 rounded-full bg-white/80 text-[#1B5E20] text-[10px] font-extrabold uppercase">
                TWK · Combo
              </span>
              <Shield className="w-5 h-5 text-[#1B5E20]" />
            </div>
            <h2 className="font-extrabold text-lg text-ink">Kartu Geser TWK</h2>
            <p className="text-xs text-ink/75">
              Tebak Benar atau Salah pernyataan pasal UUD 1945, UU ASN 20/2023, dan EYD V. Kumpulkan combo!
            </p>
          </button>

          <button
            onClick={() => {
              setMode("sprint-tiu");
              startSprint();
            }}
            className="p-5 rounded-card card-texture bg-tiu border border-[#BBDEFB] shadow-soft text-left hover:-translate-y-0.5 transition-all space-y-2"
          >
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-0.5 rounded-full bg-white/80 text-[#0D47A1] text-[10px] font-extrabold uppercase">
                TIU Numerik · 60 Detik
              </span>
              <Zap className="w-5 h-5 text-[#0D47A1]" />
            </div>
            <h2 className="font-extrabold text-lg text-ink">Sprint Hitung 60 Detik</h2>
            <p className="text-xs text-ink/75">
              Selesaikan sebanyak mungkin soal berhitung cepat &amp; deret dalam 60 detik. Rekor terbaikmu: <strong>{sprintBest}</strong>!
            </p>
          </button>

          <button
            onClick={() => {
              setFigIdx(0);
              setFigFeedback(null);
              setMode("puzzle-figural");
              recordStreak();
            }}
            className="p-5 rounded-card card-texture bg-peach border border-orange-200 shadow-soft text-left hover:-translate-y-0.5 transition-all space-y-2"
          >
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-0.5 rounded-full bg-white/80 text-una-orange text-[10px] font-extrabold uppercase">
                TIU Figural
              </span>
              <Shapes className="w-5 h-5 text-una-orange" />
            </div>
            <h2 className="font-extrabold text-lg text-ink">Puzzle Figural</h2>
            <p className="text-xs text-ink/75">
              Latih insting rotasi 90°/180° dan pencerminan bangun ruang secara visual.
            </p>
          </button>

          <button
            onClick={() => {
              setTkpIdx(0);
              setTkpChoice(null);
              setMode("cerita-tkp");
              recordStreak();
            }}
            className="p-5 rounded-card card-texture bg-tkp border border-[#E1BEE7] shadow-soft text-left hover:-translate-y-0.5 transition-all space-y-2"
          >
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-0.5 rounded-full bg-white/80 text-[#4A148C] text-[10px] font-extrabold uppercase">
                TKP · Skor 1–5
              </span>
              <Briefcase className="w-5 h-5 text-[#4A148C]" />
            </div>
            <h2 className="font-extrabold text-lg text-ink">Cerita Kantor</h2>
            <p className="text-xs text-ink/75">
              Simulasi dilema ASN di kantor (layanan lansia, UU PDP, netralitas) dengan evaluasi bobot 1–5.
            </p>
          </button>

          <button
            onClick={() => {
              setBossIdx(0);
              setBossHp(100);
              setPlayerHp(100);
              setBossMsg(null);
              setMode("boss-fight");
              recordStreak();
            }}
            className="sm:col-span-2 p-5 rounded-card card-texture bg-tryout border border-[#FFECB3] shadow-soft text-left hover:-translate-y-0.5 transition-all flex items-center justify-between gap-4"
          >
            <div className="space-y-1.5">
              <span className="px-2.5 py-0.5 rounded-full bg-una-orange text-white text-[10px] font-extrabold uppercase">
                Semua Subtes · HP Bar
              </span>
              <h2 className="font-extrabold text-lg text-ink">Boss Fight SKD 2026</h2>
              <p className="text-xs text-ink/75">
                Kalahkan Boss SKD 3 tahap (TWK → TIU → TKP)! Jawaban benar mengurangi HP Boss, salah mengurangi HP-mu.
              </p>
            </div>
            <Swords className="w-10 h-10 text-una-orange shrink-0" />
          </button>
        </div>
      )}

      {/* 1. KARTU GESER TWK */}
      {mode === "swipe-twk" && (
        <div className="bg-surface rounded-hero p-6 border border-subtle shadow-soft space-y-5 max-w-xl mx-auto">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="text-muted">
              Kartu {Math.min(twkIdx + 1, TWK_CARDS.length)} / {TWK_CARDS.length}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-una-orange-soft text-una-orange">
              <Flame className="w-3.5 h-3.5" /> Combo ×{twkCombo} · Skor {twkScore}
            </span>
          </div>

          {twkIdx < TWK_CARDS.length ? (
            <>
              <div className="p-6 rounded-card bg-twk border border-[#C8E6C9] min-h-[180px] flex items-center justify-center text-center">
                <p className="text-base sm:text-lg font-extrabold text-ink leading-relaxed">
                  &ldquo;{TWK_CARDS[twkIdx].stmt}&rdquo;
                </p>
              </div>

              {twkFeedback ? (
                <div className="space-y-3">
                  <div
                    className={`p-3.5 rounded-xl text-xs font-bold border ${
                      twkFeedback.ok
                        ? "bg-emerald-50 border-emerald-300 text-emerald-900"
                        : "bg-rose-50 border-rose-300 text-rose-900"
                    }`}
                  >
                    {twkFeedback.note}
                  </div>
                  <button
                    onClick={() => {
                      setTwkFeedback(null);
                      setTwkIdx((i) => i + 1);
                    }}
                    className="w-full py-3 rounded-full bg-una-orange text-white font-bold text-xs shadow-glow"
                  >
                    Kartu Berikutnya →
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => {
                      const ok = TWK_CARDS[twkIdx].isTrue === false;
                      setTwkCombo(ok ? twkCombo + 1 : 0);
                      setTwkScore(ok ? twkScore + 10 * (twkCombo + 1) : twkScore);
                      setTwkFeedback({ ok, note: TWK_CARDS[twkIdx].note });
                    }}
                    className="py-3.5 rounded-full bg-rose-100 hover:bg-rose-200 text-rose-900 font-extrabold text-sm flex items-center justify-center gap-2"
                  >
                    <X className="w-5 h-5" /> SALAH
                  </button>
                  <button
                    onClick={() => {
                      const ok = TWK_CARDS[twkIdx].isTrue === true;
                      setTwkCombo(ok ? twkCombo + 1 : 0);
                      setTwkScore(ok ? twkScore + 10 * (twkCombo + 1) : twkScore);
                      setTwkFeedback({ ok, note: TWK_CARDS[twkIdx].note });
                    }}
                    className="py-3.5 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-sm flex items-center justify-center gap-2"
                  >
                    <Check className="w-5 h-5" /> BENAR
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-6 space-y-3">
              <Trophy className="w-12 h-12 text-una-gold mx-auto" />
              <h3 className="text-xl font-extrabold text-ink">Ronde TWK Selesai!</h3>
              <p className="text-sm font-mono font-bold text-una-orange">Skor Akhir: {twkScore}</p>
              <button
                onClick={() => {
                  setTwkIdx(0);
                  setTwkCombo(0);
                  setTwkScore(0);
                }}
                className="px-6 py-2.5 rounded-full bg-una-orange text-white font-bold text-xs shadow-glow"
              >
                Main Lagi
              </button>
            </div>
          )}
        </div>
      )}

      {/* 2. SPRINT HITUNG 60 DETIK */}
      {mode === "sprint-tiu" && (
        <div className="bg-surface rounded-hero p-6 border border-subtle shadow-soft space-y-5 max-w-xl mx-auto text-center">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tiu text-[#0D47A1] font-mono">
              <Clock className="w-3.5 h-3.5" /> {sprintSec}s
            </span>
            <span className="font-mono text-una-orange">
              Benar: {sprintScore} · Rekor: {sprintBest}
            </span>
          </div>

          {sprintActive && sprintQ ? (
            <>
              <div className="p-8 rounded-card bg-canvas border border-subtle">
                <span className="text-2xl sm:text-3xl font-mono font-extrabold text-ink">
                  {sprintQ.q}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {sprintQ.opts.map((opt, i) => (
                  <button
                    key={i}
                    onClick={() => answerSprint(opt)}
                    className="py-4 rounded-2xl bg-subtle hover:bg-una-orange hover:text-white font-mono font-extrabold text-lg text-ink transition-colors"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className="py-6 space-y-3">
              <Trophy className="w-12 h-12 text-una-gold mx-auto" />
              <h3 className="text-xl font-extrabold text-ink">Waktu Habis!</h3>
              <p className="text-sm text-muted">
                Kamu menjawab benar <strong className="text-una-orange">{sprintScore} soal</strong> dalam 60 detik!
              </p>
              <button
                onClick={startSprint}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-una-orange text-white font-bold text-xs shadow-glow"
              >
                <RotateCcw className="w-4 h-4" /> Ulangi Sprint 60 Detik
              </button>
            </div>
          )}
        </div>
      )}

      {/* 3. PUZZLE FIGURAL */}
      {mode === "puzzle-figural" && (
        <div className="bg-surface rounded-hero p-6 border border-subtle shadow-soft space-y-5 max-w-xl mx-auto text-center">
          <p className="text-sm font-extrabold text-ink">{FIGURAL_PUZZLES[figIdx].prompt}</p>
          <div className="w-28 h-28 mx-auto rounded-2xl bg-canvas border border-subtle flex items-center justify-center">
            <svg
              viewBox="0 0 64 64"
              className="w-16 h-16 text-una-orange"
              style={{ transform: `rotate(${FIGURAL_PUZZLES[figIdx].startAngle}deg)` }}
            >
              <path d="M32 8 L50 32 L38 32 L38 56 L26 56 L26 32 L14 32 Z" fill="currentColor" />
            </svg>
          </div>
          <div className="grid grid-cols-4 gap-3">
            {FIGURAL_PUZZLES[figIdx].options.map((ang) => (
              <button
                key={ang}
                onClick={() => {
                  const ok = ang === FIGURAL_PUZZLES[figIdx].targetAngle;
                  setFigFeedback(
                    ok
                      ? `Tepat! ${FIGURAL_PUZZLES[figIdx].tip}`
                      : `Belum tepat. ${FIGURAL_PUZZLES[figIdx].tip}`
                  );
                }}
                className="p-3 rounded-2xl bg-canvas hover:bg-una-orange-soft border border-subtle flex items-center justify-center"
              >
                <svg
                  viewBox="0 0 64 64"
                  className="w-10 h-10 text-ink"
                  style={{ transform: `rotate(${ang}deg)` }}
                >
                  <path d="M32 8 L50 32 L38 32 L38 56 L26 56 L26 32 L14 32 Z" fill="currentColor" />
                </svg>
              </button>
            ))}
          </div>
          {figFeedback && (
            <div className="space-y-3">
              <p className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs font-bold text-ink">
                {figFeedback}
              </p>
              <button
                onClick={() => {
                  setFigFeedback(null);
                  setFigIdx((i) => (i + 1) % FIGURAL_PUZZLES.length);
                }}
                className="px-6 py-2.5 rounded-full bg-una-orange text-white font-bold text-xs shadow-glow"
              >
                Puzzle Berikutnya →
              </button>
            </div>
          )}
        </div>
      )}

      {/* 4. CERITA KANTOR TKP */}
      {mode === "cerita-tkp" && (
        <div className="bg-surface rounded-hero p-6 border border-subtle shadow-soft space-y-4 max-w-xl mx-auto">
          <span className="px-2.5 py-0.5 rounded-full bg-tkp text-[#4A148C] text-[10px] font-extrabold uppercase">
            {TKP_SCENARIOS[tkpIdx].title}
          </span>
          <p className="text-sm text-ink leading-relaxed font-medium">
            {TKP_SCENARIOS[tkpIdx].story}
          </p>
          <div className="space-y-2.5">
            {TKP_SCENARIOS[tkpIdx].choices.map((c, idx) => (
              <button
                key={idx}
                onClick={() => setTkpChoice({ score: c.score, why: c.why })}
                className="w-full p-3.5 rounded-2xl bg-canvas hover:bg-una-orange-soft border border-subtle text-left text-xs sm:text-sm font-semibold text-ink transition-colors"
              >
                {c.text}
              </button>
            ))}
          </div>
          {tkpChoice && (
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 space-y-2">
              <p className="text-xs font-extrabold text-emerald-900">
                Bobot Pilihanmu: {tkpChoice.score} / 5 Poin
              </p>
              <p className="text-xs text-emerald-800">{tkpChoice.why}</p>
              <button
                onClick={() => {
                  setTkpChoice(null);
                  setTkpIdx((i) => (i + 1) % TKP_SCENARIOS.length);
                }}
                className="mt-2 px-4 py-2 rounded-full bg-una-orange text-white text-xs font-bold"
              >
                Kasus Berikutnya →
              </button>
            </div>
          )}
        </div>
      )}

      {/* 5. BOSS FIGHT SKD */}
      {mode === "boss-fight" && (
        <div className="bg-surface rounded-hero p-6 border border-subtle shadow-soft space-y-5 max-w-xl mx-auto">
          <div className="grid grid-cols-2 gap-4 text-xs font-bold">
            <div>
              <div className="flex justify-between mb-1">
                <span className="flex items-center gap-1 text-emerald-700">
                  <Heart className="w-3.5 h-3.5 fill-current" /> HP Pejuang
                </span>
                <span className="font-mono">{playerHp}%</span>
              </div>
              <div className="h-3 bg-subtle rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 transition-all" style={{ width: `${playerHp}%` }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span className="flex items-center gap-1 text-rose-700">
                  <Swords className="w-3.5 h-3.5" /> HP Boss SKD
                </span>
                <span className="font-mono">{bossHp}%</span>
              </div>
              <div className="h-3 bg-subtle rounded-full overflow-hidden">
                <div className="h-full bg-rose-500 transition-all" style={{ width: `${bossHp}%` }} />
              </div>
            </div>
          </div>

          {bossHp > 0 && playerHp > 0 && bossIdx < BOSS_QUESTIONS.length ? (
            <div className="space-y-4">
              <span className="px-2.5 py-0.5 rounded-full bg-una-orange-soft text-una-orange text-[11px] font-extrabold">
                Tahap {bossIdx + 1}/3 · {BOSS_QUESTIONS[bossIdx].subtest}
              </span>
              <p className="text-sm sm:text-base font-bold text-ink">
                {BOSS_QUESTIONS[bossIdx].q}
              </p>
              <div className="space-y-2">
                {BOSS_QUESTIONS[bossIdx].opts.map((opt, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      const ok = idx === BOSS_QUESTIONS[bossIdx].ansIdx;
                      if (ok) {
                        setBossHp((h) => Math.max(0, h - 34));
                        setBossMsg("Serangan telak! Boss SKD kehilangan 34% HP!");
                      } else {
                        setPlayerHp((h) => Math.max(0, h - 35));
                        setBossMsg("Meleset! HP-mu berkurang 35%.");
                      }
                      setBossIdx((i) => i + 1);
                    }}
                    className="w-full p-3.5 rounded-2xl bg-canvas hover:bg-una-orange-soft border border-subtle text-left text-xs sm:text-sm font-semibold text-ink transition-colors"
                  >
                    {opt}
                  </button>
                ))}
              </div>
              {bossMsg && <p className="text-xs font-bold text-una-orange">{bossMsg}</p>}
            </div>
          ) : (
            <div className="text-center py-6 space-y-3">
              <Trophy className="w-12 h-12 text-una-gold mx-auto" />
              <h3 className="text-xl font-extrabold text-ink">
                {bossHp <= 0 ? "Boss SKD Tumbang! Kamu Menang!" : "Pertarungan Selesai!"}
              </h3>
              <p className="text-xs text-muted">
                HP Pejuang tersisa {playerHp}% · HP Boss tersisa {bossHp}%
              </p>
              <button
                onClick={() => {
                  setBossIdx(0);
                  setBossHp(100);
                  setPlayerHp(100);
                  setBossMsg(null);
                }}
                className="px-6 py-2.5 rounded-full bg-una-orange text-white font-bold text-xs shadow-glow"
              >
                Tantang Ulang Boss SKD
              </button>
            </div>
          )}
        </div>
      )}
    </main>
  );
}
