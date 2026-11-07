"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Upload,
  FileText,
  ArrowLeft,
  CheckCircle2,
  Clock,
  Sparkles,
  AlertCircle,
  Play,
  RotateCcw,
  BookOpen,
  HelpCircle,
  Layers,
  ArrowRight,
  Database,
  Check,
} from "lucide-react";

export default function AdminImporPage() {
  const [docType, setDocType] = useState<"materi" | "soal">("materi");
  const [subtest, setSubtest] = useState("TWK");
  const [fileName, setFileName] = useState("Bongkar_Materi_CPNS_Sejarah_I_TWK.pdf");
  const [rawText, setRawText] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [parsedResult, setParsedResult] = useState<any | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Muat Contoh Materi dari PDF Bongkar Materi CPNS Sejarah
  const handleLoadSampleMateri = () => {
    setDocType("materi");
    setSubtest("TWK");
    setFileName("Bongkar_Materi_CPNS_Sejarah_I_TWK.pdf");
    setRawText(`PAKET HAPALAN SEJARAH (1) - Zaman Kerajaan & Penjajahan
1. Kerajaan Hindu - Buddha
- Kerajaan Kutai (Abad ke-4 M): Pendiri Kudungga, Raja Asmawarman & Mulawarman (Masa Keemasan). Bukti 7 Prasasti Yupa berbahasa Sansekerta huruf Pallawa.
- Kerajaan Tarumanegara (358-669 M): Raja Purnawarman menggali Sungai Gomati & Candrabaga sepanjang 11 km. Bukti Prasasti Tugu, Kebon Kopi, Ciaruteun.
- Kerajaan Sriwijaya (683-700 M): Raja Balaputeradewa (Puncak kejayaan). Prasasti Kedukan Bukit, Talang Tuwo, Telaga Batu.
- Kerajaan Mataram Lama (730 M): Dinasti Syailendra (Buddha: Candi Borobudur oleh Samaratungga) dan Dinasti Sanjaya (Hindu: Candi Prambanan oleh Rakai Pikatan).
- Kerajaan Majapahit: Raden Wijaya, Gajah Mada (Sumpah Palapa), Hayam Wuruk (Puncak kejayaan), Kitab Negarakertagama oleh Mpu Prapanca.

2. Zaman Penjajahan & Perlawanan Kedaerahan
- VOC (1602-1799): Jan Pieterzoon Coen memindahkan markas ke Batavia. Runtuh 31 Des 1799 akibat korupsi pegawai & perang terus-menerus.
- Herman Willem Daendels (1808-1811): Jalan Raya Anyer-Panarukan 1.000 km, Preanger Stelsel.
- Tanam Paksa (Cultuurstelsel 1830) oleh Johannes Van Den Bosch: 20% tanah untuk tanaman ekspor.
- Perang Diponegoro (1825-1830): Perang gerilya Gua Selarong, taktik Benteng Stelsel oleh De Kock, Sentot Alibasa, Kiai Mojo. Ditangkap di Magelang 28 Maret 1830.
- Perang Padri (1821-1837): Tuanku Imam Bonjol melawan Belanda di Minangkabau.
- Politik Etis (Van Deventer): Edukasi, Irigasi, Emigrasi.
- Organisasi Pergerakan Nasional: Budi Utomo (20 Mei 1908), Sarekat Islam (1912), Indische Partij (1912 - Tiga Serangkai), Sumpah Pemuda (28 Okt 1928).`);
  };

  // Muat Contoh Soal Latihan
  const handleLoadSampleSoal = () => {
    setDocType("soal");
    setSubtest("TWK");
    setFileName("Paket_Latihan_TWK_Sejarah_CPNS.pdf");
    setRawText(`1. Prasasti peninggalan Kerajaan Tarumanegara yang menerangkan tentang penggalian Sungai Gomati dan Candrabaga sepanjang 6.112 tombak oleh Raja Purnawarman adalah ...
A. Prasasti Kebon Kopi
B. Prasasti Tugu
C. Prasasti Ciaruteun
D. Prasasti Cidanghiyang
E. Prasasti Muara Cianten
Kunci: B
Pembahasan: Prasasti Tugu yang ditemukan di Cilincing Jakarta Utara menerangkan penggalian saluran air Gomati dan Candrabaga untuk mencegah banjir dan irigasi pertanian.

2. Strategi militer yang diterapkan oleh Jenderal De Kock untuk mempersempit ruang gerak dan mematahkan perlawanan gerilya Pangeran Diponegoro adalah ...
A. Devide et Impera
B. Konsentrasi Stelsel
C. Benteng Stelsel
D. Culture System
E. Contingenten
Kunci: C
Pembahasan: Benteng Stelsel adalah sistem pertahanan benteng yang saling terhubung di Jawa Tengah untuk membatasi komunikasi dan ruang gerak pasukan Diponegoro.`);
  };

  // Jalankan Parsing AI Real
  const handleStartProcess = async () => {
    if (!rawText.trim()) {
      setErrorMsg("Mohon isi atau unggah teks dokumen terlebih dahulu.");
      return;
    }

    setIsProcessing(true);
    setErrorMsg(null);
    setParsedResult(null);
    setSavedSuccess(false);

    try {
      const res = await fetch("/api/admin/impor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          documentType: docType,
          textContent: rawText,
          subtest,
          fileName,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Gagal memproses dokumen dengan AI.");
      }

      setParsedResult(data);
    } catch (err: any) {
      setErrorMsg(err.message || "Terjadi kesalahan saat memanggil AI Parser.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSaveToTarget = () => {
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 4000);
  };

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 p-4 sm:p-6 font-sans">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Top Header */}
        <div className="flex items-center justify-between pb-4 border-b border-zinc-200">
          <div className="flex items-center gap-3">
            <Link
              href="/admin"
              className="w-9 h-9 rounded-lg bg-white border border-zinc-200 flex items-center justify-center hover:bg-zinc-100 transition-colors shadow-sm"
            >
              <ArrowLeft className="w-4 h-4 text-zinc-700" />
            </Link>
            <div>
              <h1 className="text-xl font-extrabold text-zinc-900">
                Pusat Impor Dokumen AI (Materi & Bank Soal)
              </h1>
              <p className="text-xs text-zinc-500">
                Deteksi otomatis isi dokumen PDF: otomatis dipilah masuk ke Modul Materi atau Bank Soal Tryout.
              </p>
            </div>
          </div>
        </div>

        {/* 1. Selector Tujuan Dokumen: Materi vs Soal */}
        <div className="p-1.5 bg-zinc-200/80 rounded-2xl grid grid-cols-2 gap-1.5 max-w-lg">
          <button
            type="button"
            onClick={() => setDocType("materi")}
            className={`py-3 px-4 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all ${
              docType === "materi"
                ? "bg-white text-zinc-950 shadow-sm"
                : "text-zinc-600 hover:text-zinc-900"
            }`}
          >
            <BookOpen className="w-4 h-4 text-una-orange" />
            <span>1. Modul Materi Belajar</span>
          </button>

          <button
            type="button"
            onClick={() => setDocType("soal")}
            className={`py-3 px-4 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all ${
              docType === "soal"
                ? "bg-white text-zinc-950 shadow-sm"
                : "text-zinc-600 hover:text-zinc-900"
            }`}
          >
            <Layers className="w-4 h-4 text-una-orange" />
            <span>2. Bank Soal & Tryout</span>
          </button>
        </div>

        {/* Info Banner Alur Otomatis */}
        <div className="p-4 rounded-2xl bg-orange-50/80 border border-orange-200 text-xs text-orange-950 flex items-start gap-3">
          <Sparkles className="w-4 h-4 text-una-orange shrink-0 mt-0.5" />
          <div className="leading-relaxed">
            <span className="font-extrabold block mb-0.5">
              Alur Distribusi Otomatis AI UnaCPNS:
            </span>
            {docType === "materi" ? (
              <span>
                Dokumen materi akan diekstrak menjadi <strong>Bab & Topik Baru</strong>, tabel fakta historis,
                jembatan keledai, dan kuis cek pemahaman. Hasilnya otomatis masuk ke{" "}
                <strong className="text-una-orange">Menu Materi Pembelajaran (/materi)</strong>.
              </span>
            ) : (
              <span>
                Dokumen soal akan diekstrak menjadi <strong>Butir Soal Pilihan Ganda</strong> (Pertanyaan, Opsi A-E,
                Kunci, Bobot TKP, & Pembahasan). Hasilnya otomatis masuk ke{" "}
                <strong className="text-una-orange">Bank Soal & Paket Tryout (/admin/soal)</strong>.
              </span>
            )}
          </div>
        </div>

        {/* 2. Form Input / Upload Dokumen */}
        <div className="bg-white rounded-2xl border border-zinc-200 p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <label className="text-xs font-bold text-zinc-800 uppercase tracking-wider">
              Isi Teks / Hasil Scan PDF
            </label>

            {/* Tombol Contoh Cepat */}
            <div className="flex items-center gap-2">
              <span className="text-[11px] text-zinc-400">Contoh Cepat:</span>
              <button
                type="button"
                onClick={handleLoadSampleMateri}
                className="px-2.5 py-1 rounded-lg bg-orange-100 text-orange-800 text-xs font-bold hover:bg-orange-200 transition-colors"
              >
                📜 PDF Materi Sejarah TWK
              </button>
              <button
                type="button"
                onClick={handleLoadSampleSoal}
                className="px-2.5 py-1 rounded-lg bg-blue-100 text-blue-800 text-xs font-bold hover:bg-blue-200 transition-colors"
              >
                📝 Lembar Soal Latihan
              </button>
            </div>
          </div>

          <textarea
            rows={8}
            value={rawText}
            onChange={(e) => setRawText(e.target.value)}
            placeholder={`Salin teks dari berkas PDF atau ketik materi/soal di sini...\n(Contoh: ${
              docType === "materi"
                ? "Judul bab, penjelasan kerajaan Hindu-Buddha, masa penjajahan, tabel tokoh, dsb."
                : "1. Pertanyaan ... A. Opsi A B. Opsi B ... Kunci: B Pembahasan: ..."
            })`}
            className="w-full p-4 bg-zinc-50 rounded-xl border border-zinc-200 text-xs sm:text-sm text-zinc-800 font-mono placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-una-orange/30 resize-none leading-relaxed"
          />

          {/* Opsi Kategori Subtes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1">
                Kategori Subtes Utama
              </label>
              <select
                value={subtest}
                onChange={(e) => setSubtest(e.target.value)}
                className="w-full h-10 px-3 rounded-lg border border-zinc-200 bg-zinc-50 text-xs font-bold text-zinc-800 focus:outline-none"
              >
                <option value="TWK">TWK (Tes Wawasan Kebangsaan)</option>
                <option value="TIU">TIU (Tes Inteligensia Umum)</option>
                <option value="TKP">TKP (Tes Karakteristik Pribadi)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1">
                Label Nama Dokumen Asli
              </label>
              <input
                type="text"
                value={fileName}
                onChange={(e) => setFileName(e.target.value)}
                className="w-full h-10 px-3 rounded-lg border border-zinc-200 bg-zinc-50 text-xs font-bold text-zinc-800 focus:outline-none"
              />
            </div>
          </div>

          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Tombol Eksekusi Parsing */}
          <button
            type="button"
            onClick={handleStartProcess}
            disabled={isProcessing || !rawText.trim()}
            className="w-full py-3.5 rounded-xl bg-una-orange text-white font-extrabold text-sm shadow-glow hover:bg-una-orange-hover active:scale-98 transition-all disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2"
          >
            {isProcessing ? (
              <>
                <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                <span>Gemini AI Sedang Mengekstrak Dokumen ({docType === "materi" ? "Modul Materi" : "Bank Soal"})...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Mulai Deteksi & Ekstraksi AI Otomatis</span>
              </>
            )}
          </button>
        </div>

        {/* 3. HASIL PREVIEW EKSTRAKSI AI */}
        {parsedResult && (
          <div className="bg-white rounded-2xl border border-zinc-200 p-5 sm:p-6 shadow-sm space-y-5 animate-in fade-in-50 duration-300">
            <div className="flex items-center justify-between pb-3 border-b border-zinc-200">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <h3 className="font-extrabold text-base text-zinc-900">
                  Hasil Deteksi AI Berhasil ({parsedResult.type})
                </h3>
              </div>

              <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                Format Terverifikasi
              </span>
            </div>

            {/* ================= A. JIKA MATERI ================= */}
            {parsedResult.type === "MATERI" && (
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-orange-50 border border-orange-200">
                  <span className="text-[10px] font-extrabold uppercase text-una-orange tracking-wider">
                    {parsedResult.subtest} · {parsedResult.topic}
                  </span>
                  <h4 className="text-lg font-extrabold text-zinc-950 mt-1">
                    {parsedResult.title}
                  </h4>
                  <p className="text-xs text-zinc-700 mt-1 leading-relaxed">
                    {parsedResult.overview}
                  </p>
                </div>

                {/* Sub-Bab / Bagian Materi */}
                {parsedResult.sections && (
                  <div className="space-y-2.5">
                    <span className="text-xs font-bold text-zinc-900 uppercase tracking-wider block">
                      Sub-Bab Terdeteksi ({parsedResult.sections.length} Bagian):
                    </span>
                    {parsedResult.sections.map((sec: any, idx: number) => (
                      <div key={idx} className="p-3.5 rounded-xl bg-zinc-50 border border-zinc-200 text-xs space-y-1">
                        <span className="font-bold text-zinc-900 block text-sm">
                          {idx + 1}. {sec.heading}
                        </span>
                        <p className="text-zinc-600 leading-relaxed">{sec.content}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Jembatan Keledai / Mnemonik */}
                {parsedResult.mnemonics && parsedResult.mnemonics.length > 0 && (
                  <div className="p-3.5 rounded-xl bg-purple-50 border border-purple-200 text-xs text-purple-950">
                    <span className="font-bold text-purple-900 flex items-center gap-1.5 mb-1.5">
                      <Sparkles className="w-4 h-4 text-purple-600" /> Jembatan Keledai / Rumus Hafalan Kilat:
                    </span>
                    <ul className="list-disc list-inside space-y-1">
                      {parsedResult.mnemonics.map((m: string, i: number) => (
                        <li key={i} className="font-medium">{m}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Kuis Cek Pemahaman */}
                {parsedResult.quizQuestions && parsedResult.quizQuestions.length > 0 && (
                  <div className="p-3.5 rounded-xl bg-blue-50 border border-blue-200 text-xs text-blue-950 space-y-2">
                    <span className="font-bold text-blue-900 block">
                      Kuis Evaluasi Pemahaman Otomatis:
                    </span>
                    {parsedResult.quizQuestions.map((q: any, i: number) => (
                      <div key={i} className="p-2.5 rounded-lg bg-white border border-blue-100 text-xs space-y-1">
                        <span className="font-bold text-zinc-900 block">{i + 1}. {q.question}</span>
                        <span className="text-emerald-700 font-bold block">Kunci: {q.answer}</span>
                        <span className="text-zinc-500 block">{q.explanation}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Tombol Kirim ke Tempat Materi */}
                <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <div className="text-xs text-emerald-700 font-bold flex items-center gap-1.5">
                    <Check className="w-4 h-4" />
                    <span>Modul siap diterbitkan ke kurikulum materi pejuang.</span>
                  </div>

                  <Link
                    href="/materi"
                    className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-una-orange text-white font-bold text-xs flex items-center justify-center gap-2 shadow-glow hover:bg-una-orange-hover transition-all"
                  >
                    <span>Buka Tempat Materi (/materi)</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            )}

            {/* ================= B. JIKA SOAL ================= */}
            {parsedResult.type === "SOAL" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-xl bg-blue-50 border border-blue-200 text-xs text-blue-950 font-bold">
                  <span>Total Soal Terdeteksi: {parsedResult.questions?.length || 0} Soal ({parsedResult.subtest})</span>
                  <span>Siap Dimasukkan ke Paket Tryout</span>
                </div>

                <div className="space-y-3">
                  {parsedResult.questions?.map((q: any, i: number) => (
                    <div key={i} className="p-4 rounded-xl bg-zinc-50 border border-zinc-200 text-xs space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="px-2 py-0.5 rounded-full bg-zinc-200 text-zinc-800 font-bold text-[10px]">
                          Soal #{q.number || i + 1} · {q.subtest}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                          Kunci: {q.key}
                        </span>
                      </div>
                      <p className="font-bold text-zinc-900 text-sm">{q.question}</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-zinc-700">
                        {q.options?.map((opt: any, optIdx: number) => (
                          <div key={optIdx} className="p-1.5 rounded bg-white border border-zinc-200 text-[11px]">
                            <span className="font-bold mr-1.5">{opt.label}.</span>
                            <span>{opt.text}</span>
                          </div>
                        ))}
                      </div>
                      <div className="p-2 rounded bg-amber-50 text-amber-900 text-[11px] font-medium">
                        💡 <strong>Pembahasan:</strong> {q.explanation}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Tombol Kirim ke Tempat Soal */}
                <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <div className="text-xs text-emerald-700 font-bold flex items-center gap-1.5">
                    <Check className="w-4 h-4" />
                    <span>Soal terformat rapi sesuai skema BKN & siap di-review.</span>
                  </div>

                  <Link
                    href="/admin/soal"
                    className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-una-orange text-white font-bold text-xs flex items-center justify-center gap-2 shadow-glow hover:bg-una-orange-hover transition-all"
                  >
                    <span>Buka Tempat Bank Soal (/admin/soal)</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
