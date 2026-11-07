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
} from "lucide-react";

export default function AdminImporPage() {
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const [subtest, setSubtest] = useState("ALL");
  const [keyMode, setKeyMode] = useState("in_document");
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [detectedCount, setDetectedCount] = useState(0);

  const handleStartImport = () => {
    setIsProcessing(true);
    setProgress(15);
    setDetectedCount(18);

    setTimeout(() => {
      setProgress(50);
      setDetectedCount(55);
    }, 1000);

    setTimeout(() => {
      setProgress(85);
      setDetectedCount(94);
    }, 2000);

    setTimeout(() => {
      setProgress(100);
      setDetectedCount(110);
      setIsProcessing(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 p-6">
      <div className="max-w-4xl mx-auto">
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
                Impor Bank Soal dari Dokumen PDF
              </h1>
              <p className="text-xs text-zinc-500">
                Segmentasi soal otomatis, ekstraksi gambar figural, dan pemetaan kunci jawaban.
              </p>
            </div>
          </div>
        </div>

        {/* Upload Dropzone Area */}
        <div className="bg-white rounded-2xl border border-zinc-200 p-6 sm:p-8 shadow-sm space-y-6 mb-6">
          <div
            onClick={() => setSelectedFile("Paket_Tryout_SKD_CPNS_2026_Nasional.pdf")}
            className="border-2 border-dashed border-zinc-300 rounded-2xl p-8 sm:p-12 text-center hover:border-una-orange hover:bg-orange-50/20 cursor-pointer transition-all"
          >
            <div className="w-14 h-14 rounded-2xl bg-una-orange-soft text-una-orange flex items-center justify-center mx-auto mb-3">
              <Upload className="w-7 h-7" />
            </div>
            <h3 className="font-extrabold text-base text-zinc-900 mb-1">
              {selectedFile ? selectedFile : "Klik atau seret berkas PDF soal ke sini"}
            </h3>
            <p className="text-xs text-zinc-500 max-w-sm mx-auto">
              Ukuran maksimal 25 MB, teks digital maupun hasil pindaian (scan) didukung.
            </p>
          </div>

          {/* Opsi Impor */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1">
                Kategori Subtes Paket
              </label>
              <select
                value={subtest}
                onChange={(e) => setSubtest(e.target.value)}
                className="w-full h-10 px-3 rounded-lg border border-zinc-200 bg-zinc-50 text-xs font-bold text-zinc-800 focus:outline-none"
              >
                <option value="ALL">Paket Lengkap 110 Soal (TWK, TIU, TKP)</option>
                <option value="TWK">Hanya Subtes TWK (30 Soal)</option>
                <option value="TIU">Hanya Subtes TIU (35 Soal)</option>
                <option value="TKP">Hanya Subtes TKP (45 Soal)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1">
                Mode Deteksi Kunci & Bobot
              </label>
              <select
                value={keyMode}
                onChange={(e) => setKeyMode(e.target.value)}
                className="w-full h-10 px-3 rounded-lg border border-zinc-200 bg-zinc-50 text-xs font-bold text-zinc-800 focus:outline-none"
              >
                <option value="in_document">Kunci & Pembahasan Ada di Dalam PDF</option>
                <option value="separate">Unggah PDF Kunci Jawaban Terpisah</option>
                <option value="manual">Tanpa Kunci (Tandai Perlu Kunci untuk Review)</option>
              </select>
            </div>
          </div>

          {/* Legal Compliance Checkbox */}
          <div className="flex items-start gap-2.5 p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
            <AlertCircle className="w-4 h-4 shrink-0 text-amber-700 mt-0.5" />
            <label className="leading-relaxed cursor-pointer">
              <input type="checkbox" defaultChecked className="mr-2" />
              Saya menyatakan bahwa berkas soal ini bersumber dari kisi-kisi resmi atau materi yang berhak digunakan untuk keperluan pembelajaran UnaCPNS.
            </label>
          </div>

          {/* Start Import Button */}
          <button
            onClick={handleStartImport}
            disabled={isProcessing}
            className="w-full py-3.5 rounded-xl bg-una-orange text-white font-bold text-sm hover:bg-una-orange-hover shadow-sm transition-all flex items-center justify-center gap-2"
          >
            {isProcessing ? (
              <>
                <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                <span>Memproses Dokumen PDF ({progress}%)...</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-white" />
                <span>Mulai Proses Parsing Otomatis</span>
              </>
            )}
          </button>
        </div>

        {/* Realtime Progress Card */}
        {(isProcessing || progress > 0) && (
          <div className="p-5 bg-white rounded-xl border border-zinc-200 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-extrabold text-sm text-zinc-900">
                  Status Pipeline Pemrosesan
                </h4>
                <p className="text-xs text-zinc-500">
                  Ekstraksi OCR Vision & segmentasi Gemini API 3.5
                </p>
              </div>

              <span className="font-mono font-bold text-sm text-una-orange">
                {detectedCount} Soal Terdeteksi
              </span>
            </div>

            <div className="w-full h-3 bg-zinc-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-una-orange rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="flex items-center justify-between pt-2 text-xs text-zinc-500">
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {progress < 100 ? "Sedang memproses halaman 42 dari 60..." : "Selesai! 110 draf soal siap di-review."}
              </span>

              {progress === 100 && (
                <Link
                  href="/admin/soal"
                  className="font-bold text-una-orange hover:underline flex items-center gap-1"
                >
                  Buka Layar Review Draf →
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

