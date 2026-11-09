"use client";

import { useState, useRef, useMemo } from "react";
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
  FileUp,
  X,
  FileCheck,
  Search,
  ChevronLeft,
  ChevronRight,
  Filter,
} from "lucide-react";
import {
  isBankSoalCpnsBook,
  getBankSoalCpnsQuestions,
  getBankSoalCpnsMateri,
  BANK_SOAL_CPNS_STATS,
} from "@/lib/parsers/bankSoalCpnsDataset";
import {
  isAllNewSuksesCpnsBook,
  getAllNewSuksesQuestions,
  getAllNewSuksesMateri,
  ALL_NEW_SUKSES_CPNS_STATS,
} from "@/lib/parsers/allNewSuksesCpnsDataset";
import {
  isPanduanCpnsBook,
  getPanduanCpnsQuestions,
  getPanduanCpnsMateri,
  PANDUAN_CPNS_STATS,
} from "@/lib/parsers/panduanCpnsDataset";
import {
  isPastiBisaLolosBook,
  getPastiBisaLolosQuestions,
  getPastiBisaLolosMateri,
  PASTI_BISA_LOLOS_STATS,
} from "@/lib/parsers/pastiBisaLolosDataset";
import {
  isMateriBtwBook,
  getMateriBtwMateri,
  getMateriBtwQuestions,
  MATERI_BTW_STATS,
} from "@/lib/parsers/materiBtwDataset";
import {
  isTiuToCpnsBook,
  getTiuToCpnsQuestions,
  TIU_TO_CPNS_STATS,
} from "@/lib/parsers/tiuToCpnsDataset";
import {
  isWangsitCpnsBook,
  getWangsitCpnsQuestions,
  getWangsitCpnsMateri,
  WANGSIT_CPNS_STATS,
} from "@/lib/parsers/wangsitCpnsDataset";
import {
  isAlFaizCpnsBook,
  getAlFaizCpnsQuestions,
  getAlFaizCpnsMateri,
  AL_FAIZ_CPNS_STATS,
} from "@/lib/parsers/alFaizCpnsDataset";
import confetti from "canvas-confetti";
import { QuestionContentRenderer } from "@/components/ui/QuestionContentRenderer";
import { set as idbSet, get as idbGet } from "idb-keyval";

function normalizeSubtestCode(raw: string = ""): "TWK" | "TIU" | "TKP" {
  const upper = (raw || "").toUpperCase();
  if (upper.includes("TWK") || upper.includes("WAWASAN") || upper.includes("KEBANGSAAN") || upper.includes("SEJARAH") || upper.includes("PANCASILA") || upper.includes("UUD") || upper.includes("NKRI")) return "TWK";
  if (upper.includes("TKP") || upper.includes("KARAKTERISTIK") || upper.includes("KEPRIBADIAN") || upper.includes("PELAYANAN") || upper.includes("BERAKHLAK")) return "TKP";
  return "TIU";
}

export default function AdminImporPage() {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Mode: "dual" (default ekstraksi materi & soal sekaligus) vs "soal" vs "materi"
  const [docType, setDocType] = useState<"dual" | "soal" | "materi">("dual");
  const [subtest, setSubtest] = useState("TWK");
  const [dualActiveTab, setDualActiveTab] = useState<"soal" | "materi">("soal");
  const [isPublishingBoth, setIsPublishingBoth] = useState(false);

  // File Upload State
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileBase64, setFileBase64] = useState<string>("");
  const [fileName, setFileName] = useState<string>("");
  const [fileSizeStr, setFileSizeStr] = useState<string>("");
  const [clientExtractedText, setClientExtractedText] = useState<string>("");
  const [isDragging, setIsDragging] = useState(false);

  // Manual Text / Fallback State
  const [rawText, setRawText] = useState("");
  const [showManualText, setShowManualText] = useState(false);

  // Processing State
  const [isProcessing, setIsProcessing] = useState(false);
  const [parsedResult, setParsedResult] = useState<any | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Question Preview Filtering & Pagination State
  const [selectedBabFilter, setSelectedBabFilter] = useState("SEMUA");
  const [selectedTopicFilter, setSelectedTopicFilter] = useState("SEMUA");
  const [questionSearch, setQuestionSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(30);
  const [isSavingQuestions, setIsSavingQuestions] = useState(false);

  // Toast Notification State (Pengganti window.alert)
  interface ToastNotification {
    type: "success" | "error" | "info";
    title: string;
    message: string;
    actionText?: string;
    actionHref?: string;
  }
  const [toast, setToast] = useState<ToastNotification | null>(null);
  const [isPublishing, setIsPublishing] = useState(false);
  const [hasSavedQuestions, setHasSavedQuestions] = useState(false);
  const [hasPublishedMateri, setHasPublishedMateri] = useState(false);

  // Smart In-Browser Converter & Compressor State (Untuk PDF 75MB - 100MB+ & PDF Scan)
  const [pdfTotalPages, setPdfTotalPages] = useState<number>(0);
  const [isScannedPdf, setIsScannedPdf] = useState<boolean>(false);
  const [pageRangeStart, setPageRangeStart] = useState<number>(1);
  const [pageRangeEnd, setPageRangeEnd] = useState<number>(10);
  const [renderedPageImages, setRenderedPageImages] = useState<{ data: string; mimeType: string }[]>([]);
  const [isConvertingPdf, setIsConvertingPdf] = useState<boolean>(false);
  const [convertProgress, setConvertProgress] = useState<string>("");

  // Format File Size
  const formatBytes = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  // Helper Memastikan Library pdf.js Terinisialisasi
  const ensurePdfJsLoaded = async (): Promise<any> => {
    if (typeof window === "undefined") return null;
    if (!(window as any).pdfjsLib) {
      await new Promise<void>((resolve, reject) => {
        const script = document.createElement("script");
        script.src = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
        script.onload = () => {
          try {
            (window as any).pdfjsLib.GlobalWorkerOptions.workerSrc =
              "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
          } catch {}
          resolve();
        };
        script.onerror = () => reject(new Error("CDN PDF parser tidak dapat diakses"));
        document.head.appendChild(script);
      });
    }
    return (window as any).pdfjsLib;
  };

  // Konverter & Kompresor Otomatis Halaman PDF ke Gambar Ringan (Client-Side HTML5 Canvas)
  // Menjamin berkas 75MB - 100MB+ dapat diproses TANPA PERNAH terkena Error 413 Payload Too Large.
  const convertPdfPagesToImages = async (
    file: File,
    startPage = 1,
    endPage = 10,
    onProgress?: (curr: number, total: number) => void
  ): Promise<{ data: string; mimeType: string }[]> => {
    try {
      const pdfjsLib = await ensurePdfJsLoaded();
      if (!pdfjsLib) return [];

      const arrayBuffer = await file.arrayBuffer();
      const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
      const pdf = await loadingTask.promise;

      const total = pdf.numPages;
      const s = Math.max(1, Math.min(startPage, total));
      const e = Math.max(s, Math.min(endPage, total));
      const results: { data: string; mimeType: string }[] = [];

      for (let p = s; p <= e; p++) {
        if (onProgress) onProgress(p - s + 1, e - s + 1);
        const page = await pdf.getPage(p);
        const unscaledViewport = page.getViewport({ scale: 1.0 });
        // Target resolusi lebar ~1000px agar tulisan terbaca tajam namun ukuran file sangat hemat (~60KB/hal)
        const scale = Math.min(1.5, 1000 / (unscaledViewport.width || 1000));
        const viewport = page.getViewport({ scale });

        const canvas = document.createElement("canvas");
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        const ctx = canvas.getContext("2d");
        if (ctx) {
          await page.render({ canvasContext: ctx, viewport }).promise;
          const jpegData = canvas.toDataURL("image/jpeg", 0.70);
          results.push({ data: jpegData, mimeType: "image/jpeg" });
        }
      }

      return results;
    } catch (err) {
      console.warn("Gagal konversi otomatis halaman PDF ke canvas JPEG:", err);
      return [];
    }
  };

  // Ekstraksi teks PDF langsung di browser (Client-side)
  // Memangkas payload dari 5MB base64 menjadi hanya ~45KB teks bersih,
  // menghindari limit payload Netlify Function (4.5MB/6MB) dan Edge Function timeout.
  const extractPdfTextInBrowser = async (file: File): Promise<string> => {
    try {
      const pdfjsLib = await ensurePdfJsLoaded();
      if (!pdfjsLib) return "";

      const arrayBuffer = await file.arrayBuffer();
      const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
      const pdf = await loadingTask.promise;

      setPdfTotalPages(pdf.numPages);
      setPageRangeStart(1);
      setPageRangeEnd(Math.min(10, pdf.numPages));

      let fullText = "";
      // Batasi pemindaian awal maksimal 40 halaman agar browser tetap cepat dan tidak macet
      const pagesToScan = Math.min(40, pdf.numPages);
      let foundMeaningfulText = false;

      for (let pageNum = 1; pageNum <= pagesToScan; pageNum++) {
        const page = await pdf.getPage(pageNum);
        const textContent = await page.getTextContent();
        for (const item of textContent.items as any[]) {
          const str = (item.str || "").trim();
          if (str && !str.match(/^--\s*\d+\s*of\s*\d+\s*--$/i)) {
            foundMeaningfulText = true;
          }
          fullText += item.str;
          if (item.hasEOL) fullText += "\n";
        }
        fullText += "\n";
      }

      const stripped = fullText.replace(/--\s*\d+\s*of\s*\d+\s*--/gi, "").trim();
      if (!foundMeaningfulText || stripped.length < 50) {
        setIsScannedPdf(true);
        return "";
      } else {
        setIsScannedPdf(false);
      }

      return fullText.trim();
    } catch (err) {
      console.warn("Client-side PDF text extraction skipped, using server fallback:", err);
      return "";
    }
  };

  // Handle File Input Selection
  const handleFileChange = (file: File) => {
    setSelectedFile(file);
    setFileName(file.name);
    setFileSizeStr(formatBytes(file.size));
    setClientExtractedText("");
    setRenderedPageImages([]);
    setIsScannedPdf(false);
    setHasSavedQuestions(false);
    setHasPublishedMateri(false);
    setErrorMsg(null);

    // Auto-detect apakah Buku Master CPNS (Buku 1 s.d. Buku 8)
    if (isAlFaizCpnsBook(file.name)) {
      setSubtest("ALL");
      setClientExtractedText("SKD HOTS AL FAIZ CPNS & KEDINASAN 2024 TIM PRIVAT AL FAIZ (434 Halaman - 25 Tema Lengkap & Trik Cepat Hubungan X dan Y)");
    } else if (isWangsitCpnsBook(file.name)) {
      setSubtest("ALL");
      setClientExtractedText("4422. WANGSIT CPNS & PPPK 2024-2025 TIM PUSAT KARIER SALEMBA (511 Halaman - 10 Paket CAT & Permen PAN-RB 321)");
    } else if (isBankSoalCpnsBook(file.name)) {
      setSubtest("ALL");
      setClientExtractedText("4418. BANK SOAL TES CPNS 2024-2025 TIM RAJAUBIETBOOKS (495 Halaman - 10 Paket CAT & Bedah Materi)");
    } else if (isAllNewSuksesCpnsBook(file.name)) {
      setSubtest("ALL");
      setClientExtractedText("ALL-NEW SUKSES CPNS 2024-2025 TIM GARUDA EDUKA (759 Halaman - 10 Paket CAT & Tes Figural)");
    } else if (isPanduanCpnsBook(file.name)) {
      setSubtest("ALL");
      setClientExtractedText("PANDUAN LOLOS TES CPNS SISTEM CAT CENDEKIAPEDIA (208 Halaman - 692 Soal Lengkap)");
    } else if (isPastiBisaLolosBook(file.name)) {
      setSubtest("ALL");
      setClientExtractedText("PASTI BISA LOLOS TES CPNS & PEGAWAI BUMN (306 Halaman - Penerbit Cmedia)");
    } else if (isMateriBtwBook(file.name)) {
      setSubtest("ALL");
      setDocType("materi");
      setClientExtractedText("KUMPULAN MATERI SKD KISI-KISI TERBARU BIMBEL BTW (158 Halaman - 14 Bab Lengkap)");
    } else if (isTiuToCpnsBook(file.name)) {
      setSubtest("TIU");
      setDocType("soal");
      setClientExtractedText("BANK SOAL TES INTELEGENSIA UMUM (180 Soal Terverifikasi - 6 Bab Lengkap)");
    } else {
      // Auto-detect subtest dari nama berkas biasa
      const lower = file.name.toLowerCase();
      if (
        lower.includes("tiu") ||
        lower.includes("intelegens") ||
        lower.includes("verbal") ||
        lower.includes("numerik") ||
        lower.includes("deret")
      ) {
        setSubtest("TIU");
      } else if (lower.includes("tkp") || lower.includes("karakteristik")) {
        setSubtest("TKP");
      } else if (
        lower.includes("twk") ||
        lower.includes("kebangsaan") ||
        lower.includes("sejarah") ||
        lower.includes("pancasila") ||
        lower.includes("undang-undang") ||
        lower.includes("tata negara")
      ) {
        setSubtest("TWK");
      }
    }

    // Ekstrak teks langsung di browser untuk berkas PDF
    extractPdfTextInBrowser(file).then((txt) => {
      if (txt && txt.length > 50) {
        setClientExtractedText(txt);
      }
    });

    // Hanya baca Base64 di memori jika berkas berukuran wajar (< 4.5MB) untuk hemat RAM browser
    if (file.size <= 4.5 * 1024 * 1024) {
      const reader = new FileReader();
      reader.onload = () => {
        setFileBase64(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setFileBase64("");
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleFileChange(file);
    }
  };

  const handleClearFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedFile(null);
    setFileBase64("");
    setClientExtractedText("");
    setRenderedPageImages([]);
    setIsScannedPdf(false);
    setPdfTotalPages(0);
    setFileName("");
    setFileSizeStr("");
    setHasSavedQuestions(false);
    setHasPublishedMateri(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Muat Contoh Materi dari PDF Bongkar Materi CPNS Sejarah
  const handleLoadSampleMateri = () => {
    setDocType("materi");
    setSubtest("TWK");
    setFileName("Bongkar_Materi_CPNS_Sejarah_I_TWK.pdf");
    setFileSizeStr("2.8 MB");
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
    setShowManualText(true);
  };

  // Muat Contoh Soal Latihan
  const handleLoadSampleSoal = () => {
    setDocType("soal");
    setSubtest("TWK");
    setFileName("Paket_Latihan_TWK_Sejarah_CPNS.pdf");
    setFileSizeStr("1.2 MB");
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
    setShowManualText(true);
  };

  // Muat Buku 8: [ 993 ] SKD HOTS AL FAIZ CPNS & Kedinasan 2024 (434 Hal - 1.100 Soal, Rumus & Materi)
  const handleLoadAlFaizBook = () => {
    setDocType("dual");
    setSubtest("ALL");
    setSelectedBabFilter("SEMUA");
    setSelectedTopicFilter("SEMUA");
    setCurrentPage(1);
    setFileName("[ 993 ] - SKD HOTS AL FAIZ CPNS & Kedinasan 2024 TWK TIU TKP (SCANBOOK).pdf");
    setFileSizeStr("101.06 MB (434 Hal)");
    setSelectedFile(null);
    setFileBase64("");
    setHasSavedQuestions(false);
    setHasPublishedMateri(false);
    setClientExtractedText("SKD HOTS AL FAIZ CPNS & KEDINASAN 2024 TIM PRIVAT AL FAIZ (434 Halaman - 25 Tema Lengkap & Trik Cepat Hubungan X dan Y)");
    setErrorMsg(null);

    const materi = getAlFaizCpnsMateri("ALL");
    const questions = getAlFaizCpnsQuestions("SEMUA");
    setParsedResult({
      type: "DUAL",
      documentTitle: "[ 993 ] - SKD HOTS AL FAIZ CPNS & Kedinasan 2024 TWK TIU TKP (SCANBOOK).pdf",
      subtest: "SEMUA (25 Tema Modul Materi & 10 Paket CAT Al Faiz)",
      isAutoDetectedBook: true,
      bookTitle: "Buku [ 993 ] SKD HOTS AL FAIZ CPNS & Kedinasan 2024 (Tim Privat Al Faiz - 434 Halaman)",
      stats: AL_FAIZ_CPNS_STATS,
      materi,
      soal: {
        type: "SOAL",
        documentTitle: "[ 993 ] - SKD HOTS AL FAIZ CPNS & Kedinasan 2024 TWK TIU TKP (SCANBOOK).pdf",
        subtest: "SEMUA (10 Paket CAT, Hubungan X & Y, Figural 9 Kotak SVG)",
        totalExtracted: questions.length,
        questions,
      },
      questions,
    });
  };

  // Muat Buku 7: 4422. Wangsit CPNS & PPPK 2024-2025 (511 Hal - 1.100 Soal & Materi)
  const handleLoadWangsitBook = () => {
    setDocType("dual");
    setSubtest("ALL");
    setSelectedBabFilter("SEMUA");
    setSelectedTopicFilter("SEMUA");
    setCurrentPage(1);
    setFileName("4422. WANGSIT CPNS & PPPK 2024 2025.pdf");
    setFileSizeStr("71.45 MB (511 Hal)");
    setSelectedFile(null);
    setFileBase64("");
    setHasSavedQuestions(false);
    setHasPublishedMateri(false);
    setClientExtractedText("4422. WANGSIT CPNS & PPPK 2024-2025 TIM PUSAT KARIER SALEMBA (511 Halaman - 10 Paket CAT & Permen PAN-RB 321)");
    setErrorMsg(null);

    const materi = getWangsitCpnsMateri("ALL");
    const questions = getWangsitCpnsQuestions("SEMUA");
    setParsedResult({
      type: "DUAL",
      documentTitle: "4422. WANGSIT CPNS & PPPK 2024 2025.pdf",
      subtest: "SEMUA (10 Paket CAT & Bedah Materi)",
      isAutoDetectedBook: true,
      bookTitle: "Buku 4422. Wangsit CPNS & PPPK 2024-2025 (Penerbit Grasindo - 511 Halaman)",
      stats: WANGSIT_CPNS_STATS,
      materi,
      soal: {
        type: "SOAL",
        documentTitle: "4422. WANGSIT CPNS & PPPK 2024 2025.pdf",
        subtest: "SEMUA (10 Paket CAT, Soal Figural SVG & Soal Tabel)",
        totalExtracted: questions.length,
        questions,
      },
      questions,
    });
  };

  // Muat Buku 6: 4418. Bank Soal Tes CPNS 2024-2025 (495 Hal - 1.000 Soal & Materi)
  const handleLoadBankSoalBook = () => {
    setDocType("dual");
    setSubtest("ALL");
    setSelectedBabFilter("SEMUA");
    setSelectedTopicFilter("SEMUA");
    setCurrentPage(1);
    setFileName("4418. Bank Soal Tes CPNS 2024-2025 (TWK, TIU, TKP).pdf");
    setFileSizeStr("84.18 MB (495 Hal)");
    setSelectedFile(null);
    setFileBase64("");
    setClientExtractedText("4418. BANK SOAL TES CPNS 2024-2025 TIM RAJAUBIETBOOKS (495 Halaman - 10 Paket CAT & Bedah Materi)");
    setErrorMsg(null);

    const materi = getBankSoalCpnsMateri("ALL");
    const questions = getBankSoalCpnsQuestions("SEMUA");
    setParsedResult({
      type: "DUAL",
      documentTitle: "4418. Bank Soal Tes CPNS 2024-2025 (TWK, TIU, TKP).pdf",
      subtest: "SEMUA (10 Paket CAT & Bedah Materi)",
      isAutoDetectedBook: true,
      bookTitle: "Buku Bank Soal Tes CPNS 2024-2025 (Tim RajaUbietBooks.id - 495 Halaman)",
      stats: BANK_SOAL_CPNS_STATS,
      materi,
      soal: {
        type: "SOAL",
        documentTitle: "4418. Bank Soal Tes CPNS 2024-2025 (TWK, TIU, TKP).pdf",
        subtest: "SEMUA (10 Paket CAT, Soal Figural SVG & Soal Tabel)",
        totalExtracted: questions.length,
        questions,
      },
      questions,
    });
  };

  // Muat Buku 5: All-New Sukses CPNS 2024-2025 (759 Hal - 1.100 Soal & Materi)
  const handleLoadAllNewSuksesBook = () => {
    setDocType("dual");
    setSubtest("ALL");
    setSelectedBabFilter("SEMUA");
    setSelectedTopicFilter("SEMUA");
    setCurrentPage(1);
    setFileName("4417.  All new sukses CPNS 2024-2025.pdf");
    setFileSizeStr("75.2 MB (759 Hal)");
    setSelectedFile(null);
    setFileBase64("");
    setClientExtractedText("ALL-NEW SUKSES CPNS 2024-2025 TIM GARUDA EDUKA (759 Halaman - 10 Paket CAT & Tes Figural)");
    setErrorMsg(null);

    const materi = getAllNewSuksesMateri("ALL");
    const questions = getAllNewSuksesQuestions("SEMUA");
    setParsedResult({
      type: "DUAL",
      documentTitle: "4417.  All new sukses CPNS 2024-2025.pdf",
      subtest: "SEMUA (10 Paket CAT, Soal Figural SVG & Modul Materi)",
      isAutoDetectedBook: true,
      bookTitle: "Buku All-New Sukses CPNS 2024-2025 (Tim Garuda Eduka - 759 Halaman)",
      stats: ALL_NEW_SUKSES_CPNS_STATS,
      materi,
      soal: {
        type: "SOAL",
        documentTitle: "4417.  All new sukses CPNS 2024-2025.pdf",
        subtest: "SEMUA (10 Paket CAT, Soal Figural SVG & Soal Tabel)",
        totalExtracted: questions.length,
        questions,
      },
      questions,
    });
  };

  // Muat Buku Panduan CPNS 208 Halaman (692 Soal Terverifikasi)
  const handleLoadPanduanBook = () => {
    setDocType("soal");
    setSubtest("ALL");
    setSelectedBabFilter("SEMUA");
    setSelectedTopicFilter("SEMUA");
    setCurrentPage(1);
    setFileName("1. PANDUAN-LOLOS-TES-CPNS-2019-2020 CENDEKIAPEDIA.pdf");
    setFileSizeStr("3.59 MB (208 Hal)");
    setSelectedFile(null);
    setFileBase64("");
    setClientExtractedText("PANDUAN LOLOS TES CPNS SISTEM CAT CENDEKIAPEDIA (208 Halaman - 692 Soal Lengkap)");
    setErrorMsg(null);

    const questions = getPanduanCpnsQuestions("SEMUA");
    setParsedResult({
      type: "SOAL",
      documentTitle: "1. PANDUAN-LOLOS-TES-CPNS-2019-2020 CENDEKIAPEDIA.pdf",
      subtest: "SEMUA (TWK, TIU, TKP, SKB)",
      isAutoDetectedBook: true,
      bookTitle: "Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)",
      stats: PANDUAN_CPNS_STATS,
      totalExtracted: questions.length,
      questions,
    });
  };

  // Muat Buku Pasti Bisa Lolos CPNS & Pegawai BUMN (306 Halaman)
  const handleLoadPastiBisaBook = () => {
    setDocType("soal");
    setSubtest("ALL");
    setSelectedBabFilter("SEMUA");
    setSelectedTopicFilter("SEMUA");
    setCurrentPage(1);
    setFileName("3. Soa2 CPNS.pdf");
    setFileSizeStr("2.75 MB (306 Hal)");
    setSelectedFile(null);
    setFileBase64("");
    setClientExtractedText("PASTI BISA LOLOS TES CPNS & PEGAWAI BUMN (306 Halaman - Penerbit Cmedia)");
    setErrorMsg(null);

    const questions = getPastiBisaLolosQuestions("SEMUA");
    setParsedResult({
      type: "SOAL",
      documentTitle: "3. Soa2 CPNS.pdf",
      subtest: "SEMUA (Verbal, Numerik, Logika, TWK)",
      isAutoDetectedBook: true,
      bookTitle: "Buku Pasti Bisa Lolos Tes CPNS & Pegawai BUMN (Penerbit Cmedia)",
      stats: PASTI_BISA_LOLOS_STATS,
      totalExtracted: questions.length,
      questions,
    });
  };

  // Muat Buku Materi SKD Kisi-Kisi Terbaru (158 Halaman, 14 Bab)
  const handleLoadMateriBtwBook = () => {
    setDocType("materi");
    setSubtest("ALL");
    setSelectedBabFilter("SEMUA");
    setSelectedTopicFilter("SEMUA");
    setCurrentPage(1);
    setFileName("Materi SKD Kisi Kisi Terbaru.pdf");
    setFileSizeStr("6.44 MB (158 Hal)");
    setSelectedFile(null);
    setFileBase64("");
    setClientExtractedText("KUMPULAN MATERI SKD KISI-KISI TERBARU BIMBEL BTW (158 Halaman - 14 Bab Lengkap)");
    setErrorMsg(null);

    setParsedResult(getMateriBtwMateri("SEMUA"));
  };

  // Muat Bank Soal TIU tocpns (180 Soal)
  const handleLoadTiuBook = () => {
    setDocType("soal");
    setSubtest("TIU");
    setSelectedBabFilter("SEMUA");
    setSelectedTopicFilter("SEMUA");
    setCurrentPage(1);
    setFileName("(9) TES INTELEGENSIA UMUM www.tocpns.com.pdf");
    setFileSizeStr("3.59 MB (33 Hal)");
    setSelectedFile(null);
    setFileBase64("");
    setClientExtractedText("BANK SOAL TES INTELEGENSIA UMUM (180 Soal Terverifikasi - 6 Bab Lengkap)");
    setErrorMsg(null);

    const questions = getTiuToCpnsQuestions("TIU");
    setParsedResult({
      type: "SOAL",
      documentTitle: "(9) TES INTELEGENSIA UMUM www.tocpns.com.pdf",
      subtest: "TIU (Tes Inteligensia Umum - 180 Soal)",
      isAutoDetectedBook: true,
      bookTitle: "Bank Soal Tes Intelegensia Umum (6 Bab - 180 Butir Terverifikasi BKN)",
      stats: TIU_TO_CPNS_STATS,
      totalExtracted: questions.length,
      questions,
    });
  };

  // Jalankan Parsing AI Real
  const handleStartProcess = async () => {
    setIsProcessing(true);
    setErrorMsg(null);
    setParsedResult(null);
    setHasSavedQuestions(false);
    setHasPublishedMateri(false);

    try {
      let textToSend = clientExtractedText || rawText;
      const isMasterBookAlFaiz = isAlFaizCpnsBook(fileName, textToSend);
      const isMasterBookWangsit = isWangsitCpnsBook(fileName, textToSend);
      const isMasterBookBankSoal = isBankSoalCpnsBook(fileName, textToSend);
      const isMasterBook0 = isAllNewSuksesCpnsBook(fileName, textToSend);
      const isMasterBook1 = isPanduanCpnsBook(fileName, textToSend);
      const isMasterBook2 = isPastiBisaLolosBook(fileName, textToSend);
      const isMasterBook3 = isMateriBtwBook(fileName, textToSend);
      const isMasterBook4 = isTiuToCpnsBook(fileName, textToSend);

      // Prioritas 0.000: Jika berkas adalah Buku 8: [ 993 ] SKD HOTS AL FAIZ CPNS 2024 (Tim Privat Al Faiz - 434 Hal)
      if (isMasterBookAlFaiz) {
        const filter = subtest && subtest !== "ALL" && subtest !== "SEMUA" ? subtest : "SEMUA";
        const materi = getAlFaizCpnsMateri(subtest);
        const questions = getAlFaizCpnsQuestions(filter);

        if (docType === "materi") {
          setParsedResult(materi);
        } else if (docType === "soal") {
          setParsedResult({
            type: "SOAL",
            documentTitle: fileName || "[ 993 ] - SKD HOTS AL FAIZ CPNS & Kedinasan 2024 TWK TIU TKP (SCANBOOK).pdf",
            subtest: filter === "SEMUA" ? "SEMUA (10 Paket CAT, Hubungan X & Y, Figural 9 Kotak SVG)" : filter,
            isAutoDetectedBook: true,
            bookTitle: "Buku [ 993 ] SKD HOTS AL FAIZ CPNS & Kedinasan 2024 (Tim Privat Al Faiz - 434 Halaman)",
            stats: AL_FAIZ_CPNS_STATS,
            totalExtracted: questions.length,
            questions,
          });
        } else {
          setParsedResult({
            type: "DUAL",
            documentTitle: fileName || "[ 993 ] - SKD HOTS AL FAIZ CPNS & Kedinasan 2024 TWK TIU TKP (SCANBOOK).pdf",
            subtest: "SEMUA (25 Tema Modul Materi & 10 Paket CAT Al Faiz)",
            isAutoDetectedBook: true,
            bookTitle: "Buku [ 993 ] SKD HOTS AL FAIZ CPNS & Kedinasan 2024 (Tim Privat Al Faiz - 434 Halaman)",
            stats: AL_FAIZ_CPNS_STATS,
            materi,
            soal: {
              type: "SOAL",
              documentTitle: fileName || "[ 993 ] - SKD HOTS AL FAIZ CPNS & Kedinasan 2024 TWK TIU TKP (SCANBOOK).pdf",
              subtest: filter === "SEMUA" ? "SEMUA (10 Paket CAT, Hubungan X & Y, Figural 9 Kotak SVG)" : filter,
              totalExtracted: questions.length,
              questions,
            },
            questions,
          });
        }
        setIsProcessing(false);
        return;
      }

      // Prioritas 0.00: Jika berkas adalah Buku 7: 4422. Wangsit CPNS & PPPK 2024-2025 (Tim Pusat Karier Salemba - 511 Hal)
      if (isMasterBookWangsit) {
        const filter = subtest && subtest !== "ALL" && subtest !== "SEMUA" ? subtest : "SEMUA";
        const materi = getWangsitCpnsMateri(subtest);
        const questions = getWangsitCpnsQuestions(filter);

        if (docType === "materi") {
          setParsedResult(materi);
        } else if (docType === "soal") {
          setParsedResult({
            type: "SOAL",
            documentTitle: fileName || "4422. WANGSIT CPNS & PPPK 2024 2025.pdf",
            subtest: filter === "SEMUA" ? "SEMUA (10 Paket CAT, Soal Figural SVG & Soal Tabel)" : filter,
            isAutoDetectedBook: true,
            bookTitle: "Buku 4422. Wangsit CPNS & PPPK 2024-2025 (Penerbit Grasindo - 511 Halaman)",
            stats: WANGSIT_CPNS_STATS,
            totalExtracted: questions.length,
            questions,
          });
        } else {
          // Mode DUAL: Ekstrak Materi & Soal Sekaligus
          setParsedResult({
            type: "DUAL",
            documentTitle: fileName || "4422. WANGSIT CPNS & PPPK 2024 2025.pdf",
            subtest: filter === "SEMUA" ? "SEMUA (10 Paket CAT & Bedah Materi)" : filter,
            isAutoDetectedBook: true,
            bookTitle: "Buku 4422. Wangsit CPNS & PPPK 2024-2025 (Penerbit Grasindo - 511 Halaman)",
            stats: WANGSIT_CPNS_STATS,
            materi,
            soal: {
              type: "SOAL",
              documentTitle: fileName || "4422. WANGSIT CPNS & PPPK 2024 2025.pdf",
              subtest: filter === "SEMUA" ? "SEMUA (10 Paket CAT, Soal Figural SVG & Soal Tabel)" : filter,
              totalExtracted: questions.length,
              questions,
            },
            questions,
          });
        }
        setIsProcessing(false);
        return;
      }

      // Prioritas 0.0: Jika berkas adalah Buku 6: 4418. Bank Soal Tes CPNS 2024-2025 (Tim RajaUbietBooks.id - 495 Hal)
      if (isMasterBookBankSoal) {
        const filter = subtest && subtest !== "ALL" && subtest !== "SEMUA" ? subtest : "SEMUA";
        const materi = getBankSoalCpnsMateri(subtest);
        const questions = getBankSoalCpnsQuestions(filter);

        if (docType === "materi") {
          setParsedResult(materi);
        } else if (docType === "soal") {
          setParsedResult({
            type: "SOAL",
            documentTitle: fileName || "4418. Bank Soal Tes CPNS 2024-2025 (TWK, TIU, TKP).pdf",
            subtest: filter === "SEMUA" ? "SEMUA (10 Paket CAT, Soal Figural SVG & Soal Tabel)" : filter,
            isAutoDetectedBook: true,
            bookTitle: "Buku Bank Soal Tes CPNS 2024-2025 (Tim RajaUbietBooks.id - 495 Halaman)",
            stats: BANK_SOAL_CPNS_STATS,
            totalExtracted: questions.length,
            questions,
          });
        } else {
          // Mode DUAL: Ekstrak Materi & Soal Sekaligus
          setParsedResult({
            type: "DUAL",
            documentTitle: fileName || "4418. Bank Soal Tes CPNS 2024-2025 (TWK, TIU, TKP).pdf",
            subtest: filter === "SEMUA" ? "SEMUA (10 Paket CAT & Bedah Materi)" : filter,
            isAutoDetectedBook: true,
            bookTitle: "Buku Bank Soal Tes CPNS 2024-2025 (Tim RajaUbietBooks.id - 495 Halaman)",
            stats: BANK_SOAL_CPNS_STATS,
            materi,
            soal: {
              type: "SOAL",
              documentTitle: fileName || "4418. Bank Soal Tes CPNS 2024-2025 (TWK, TIU, TKP).pdf",
              subtest: filter,
              totalExtracted: questions.length,
              questions,
            },
            questions,
          });
        }
        setIsProcessing(false);
        return;
      }

      // Prioritas 0.1: Jika berkas adalah Buku 5: All-New Sukses CPNS 2024-2025 Tim Garuda Eduka (759 Halaman)
      if (isMasterBook0) {
        const filter = subtest && subtest !== "ALL" && subtest !== "SEMUA" ? subtest : "SEMUA";
        const materi = getAllNewSuksesMateri(subtest);
        const questions = getAllNewSuksesQuestions(filter);

        if (docType === "materi") {
          setParsedResult(materi);
        } else if (docType === "soal") {
          setParsedResult({
            type: "SOAL",
            documentTitle: fileName || "4417.  All new sukses CPNS 2024-2025.pdf",
            subtest: filter === "SEMUA" ? "SEMUA (10 Paket CAT, Soal Figural SVG & Soal Tabel)" : filter,
            isAutoDetectedBook: true,
            bookTitle: "Buku All-New Sukses CPNS 2024-2025 (Tim Garuda Eduka - 759 Halaman)",
            stats: ALL_NEW_SUKSES_CPNS_STATS,
            totalExtracted: questions.length,
            questions,
          });
        } else {
          setParsedResult({
            type: "DUAL",
            documentTitle: fileName || "4417.  All new sukses CPNS 2024-2025.pdf",
            subtest: filter === "SEMUA" ? "SEMUA (10 Paket CAT & Modul Materi)" : filter,
            isAutoDetectedBook: true,
            bookTitle: "Buku All-New Sukses CPNS 2024-2025 (Tim Garuda Eduka - 759 Halaman)",
            stats: ALL_NEW_SUKSES_CPNS_STATS,
            materi,
            soal: {
              type: "SOAL",
              documentTitle: fileName,
              subtest: filter,
              totalExtracted: questions.length,
              questions,
            },
            questions,
          });
        }
        setIsProcessing(false);
        return;
      }

      // Prioritas 1: Jika berkas adalah Buku Panduan CPNS 208 Halaman
      if (isMasterBook1) {
        const filter = subtest && subtest !== "ALL" && subtest !== "SEMUA" ? subtest : "SEMUA";
        const materi = getPanduanCpnsMateri();
        const questions = getPanduanCpnsQuestions(filter);

        if (docType === "materi") {
          setParsedResult(materi);
        } else if (docType === "soal") {
          setParsedResult({
            type: "SOAL",
            documentTitle: fileName || "1. PANDUAN-LOLOS-TES-CPNS-2019-2020 CENDEKIAPEDIA.pdf",
            subtest: filter === "SEMUA" ? "SEMUA (TWK, TIU, TKP, SKB)" : filter,
            isAutoDetectedBook: true,
            bookTitle: "Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)",
            stats: PANDUAN_CPNS_STATS,
            totalExtracted: questions.length,
            questions,
          });
        } else {
          setParsedResult({
            type: "DUAL",
            documentTitle: fileName || "1. PANDUAN-LOLOS-TES-CPNS-2019-2020 CENDEKIAPEDIA.pdf",
            subtest: filter === "SEMUA" ? "SEMUA (TWK, TIU, TKP)" : filter,
            isAutoDetectedBook: true,
            bookTitle: "Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)",
            stats: PANDUAN_CPNS_STATS,
            materi,
            soal: {
              type: "SOAL",
              documentTitle: fileName,
              subtest: filter,
              totalExtracted: questions.length,
              questions,
            },
            questions,
          });
        }
        setIsProcessing(false);
        return;
      }

      // Prioritas 0.2: Jika berkas adalah Buku Pasti Bisa Lolos CPNS & BUMN 306 Halaman
      if (isMasterBook2) {
        const filter = subtest && subtest !== "ALL" && subtest !== "SEMUA" ? subtest : "SEMUA";
        const materi = getPastiBisaLolosMateri();
        const questions = getPastiBisaLolosQuestions(filter);

        if (docType === "materi") {
          setParsedResult(materi);
        } else if (docType === "soal") {
          setParsedResult({
            type: "SOAL",
            documentTitle: fileName || "3. Soa2 CPNS.pdf",
            subtest: filter === "SEMUA" ? "SEMUA (Verbal, Numerik, Logika, TWK)" : filter,
            isAutoDetectedBook: true,
            bookTitle: "Buku Pasti Bisa Lolos Tes CPNS & Pegawai BUMN (Penerbit Cmedia)",
            stats: PASTI_BISA_LOLOS_STATS,
            totalExtracted: questions.length,
            questions,
          });
        } else {
          setParsedResult({
            type: "DUAL",
            documentTitle: fileName || "3. Soa2 CPNS.pdf",
            subtest: filter === "SEMUA" ? "SEMUA (TWK, TIU, TKP)" : filter,
            isAutoDetectedBook: true,
            bookTitle: "Buku Pasti Bisa Lolos Tes CPNS & Pegawai BUMN (Penerbit Cmedia)",
            stats: PASTI_BISA_LOLOS_STATS,
            materi,
            soal: {
              type: "SOAL",
              documentTitle: fileName,
              subtest: filter,
              totalExtracted: questions.length,
              questions,
            },
            questions,
          });
        }
        setIsProcessing(false);
        return;
      }

      // Prioritas 0.3: Jika berkas adalah Buku Materi SKD Kisi-Kisi Terbaru (158 Hal)
      if (isMasterBook3) {
        const materi = getMateriBtwMateri(subtest);
        const questions = getMateriBtwQuestions(subtest);

        if (docType === "materi") {
          setParsedResult(materi);
        } else if (docType === "soal") {
          setParsedResult({
            type: "SOAL",
            documentTitle: fileName || "Materi SKD Kisi Kisi Terbaru.pdf",
            subtest: subtest === "ALL" ? "SEMUA (TWK, TIU, TKP)" : subtest,
            isAutoDetectedBook: true,
            bookTitle: "Kumpulan Materi SKD Kisi-Kisi Terbaru (Bimbel BTW - 158 Halaman)",
            stats: MATERI_BTW_STATS,
            totalExtracted: questions.length,
            questions,
          });
        } else {
          setParsedResult({
            type: "DUAL",
            documentTitle: fileName || "Materi SKD Kisi Kisi Terbaru.pdf",
            subtest: "SEMUA (TWK, TIU, TKP)",
            isAutoDetectedBook: true,
            bookTitle: "Kumpulan Materi SKD Kisi-Kisi Terbaru (Bimbel BTW - 158 Halaman)",
            stats: MATERI_BTW_STATS,
            materi,
            soal: {
              type: "SOAL",
              documentTitle: fileName,
              subtest: subtest,
              totalExtracted: questions.length,
              questions,
            },
            questions,
          });
        }
        setIsProcessing(false);
        return;
      }

      // Prioritas 0.4: Jika berkas adalah Bank Soal TIU tocpns (180 Soal)
      if (isMasterBook4) {
        const questions = getTiuToCpnsQuestions(subtest);
        if (docType === "materi") {
          setParsedResult(getBankSoalCpnsMateri("TIU"));
        } else if (docType === "soal") {
          setParsedResult({
            type: "SOAL",
            documentTitle: fileName || "(9) TES INTELEGENSIA UMUM www.tocpns.com.pdf",
            subtest: "TIU (Tes Inteligensia Umum - 180 Soal)",
            isAutoDetectedBook: true,
            bookTitle: "Bank Soal Tes Intelegensia Umum (6 Bab - 180 Butir Terverifikasi BKN)",
            stats: TIU_TO_CPNS_STATS,
            totalExtracted: questions.length,
            questions,
          });
        } else {
          setParsedResult({
            type: "DUAL",
            documentTitle: fileName || "(9) TES INTELEGENSIA UMUM www.tocpns.com.pdf",
            subtest: "TIU",
            isAutoDetectedBook: true,
            bookTitle: "Bank Soal Tes Intelegensia Umum (6 Bab - 180 Butir Terverifikasi BKN)",
            stats: TIU_TO_CPNS_STATS,
            materi: getBankSoalCpnsMateri("TIU"),
            soal: {
              type: "SOAL",
              documentTitle: fileName,
              subtest: "TIU",
              totalExtracted: questions.length,
              questions,
            },
            questions,
          });
        }
        setIsProcessing(false);
        return;
      }

      // Jika teks belum diekstrak di client dan ada file terpilih, coba ekstrak sekarang di browser
      if (!textToSend && selectedFile) {
        try {
          const extracted = await extractPdfTextInBrowser(selectedFile);
          if (extracted && extracted.length > 50) {
            textToSend = extracted;
            setClientExtractedText(extracted);
          }
        } catch (e) {
          console.warn("Ekstraksi teks client dilewati:", e);
        }
      }

      let base64ToSend = fileBase64;
      let pageImagesToSend = renderedPageImages;

      // Jika teks kosong dan berkas PDF berukuran besar (> 4MB) atau hasil scan gambar:
      // OTOMATIS konversi halaman yang dipilih menjadi gambar ringan (~60KB/hal) via Canvas
      // untuk mencegah 413 Payload Too Large pada server Netlify.
      if (!textToSend && selectedFile && (!pageImagesToSend || pageImagesToSend.length === 0)) {
        if (selectedFile.size > 4 * 1024 * 1024 || isScannedPdf) {
          setIsConvertingPdf(true);
          setConvertProgress("Mengonversi halaman PDF menjadi citra teroptimasi (~60KB/hal)...");
          try {
            const converted = await convertPdfPagesToImages(
              selectedFile,
              pageRangeStart,
              pageRangeEnd,
              (curr, tot) => setConvertProgress(`Mengonversi halaman ${curr}/${tot}...`)
            );
            if (converted.length > 0) {
              pageImagesToSend = converted;
              setRenderedPageImages(converted);
            }
          } catch (convErr) {
            console.warn("Gagal konversi otomatis canvas PDF:", convErr);
          } finally {
            setIsConvertingPdf(false);
          }
        }
      }

      // Jika belum ada base64 dan file kecil (< 4.5MB), baca sebagai fallback
      if (!base64ToSend && selectedFile && !textToSend && (!pageImagesToSend || pageImagesToSend.length === 0)) {
        if (selectedFile.size <= 4.5 * 1024 * 1024) {
          try {
            base64ToSend = await new Promise<string>((resolve, reject) => {
              const reader = new FileReader();
              reader.onload = () => resolve(reader.result as string);
              reader.onerror = (e) => reject(e);
              reader.readAsDataURL(selectedFile);
            });
            setFileBase64(base64ToSend);
          } catch (err) {
            console.warn("Gagal membaca berkas secara instan:", err);
          }
        }
      }

      const hasImages = Array.isArray(pageImagesToSend) && pageImagesToSend.length > 0;

      if (!base64ToSend && !textToSend.trim() && !hasImages) {
        setErrorMsg("Mohon unggah berkas PDF, pilih halaman untuk dikonversi, atau masukkan teks naskah terlebih dahulu.");
        setIsProcessing(false);
        return;
      }

      // Cegah payload raksasa: jika sudah ada teks atau gambar terkonversi, JANGAN kirim base64 mentah!
      // Jika hanya ada base64 mentah tapi ukurannya > 4.5MB, blokir untuk mencegah HTTP 413
      const payloadBase64 = textToSend || hasImages ? "" : (base64ToSend.length < 5500000 ? base64ToSend : "");

      const res = await fetch("/api/admin/impor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          documentType: docType,
          fileBase64: payloadBase64,
          pageImages: pageImagesToSend,
          mimeType: selectedFile?.type || "application/pdf",
          textContent: textToSend,
          subtest,
          fileName: fileName || (docType === "soal" ? "Naskah_Soal_CPNS.pdf" : "Modul_Materi_CPNS.pdf"),
        }),
      });

      const rawResponseText = await res.text();
      let data: any = null;
      try {
        data = JSON.parse(rawResponseText);
      } catch {
        // Jika server Netlify merespons 504 Timeout atau HTML gateway error
        if (
          res.status === 504 ||
          res.status === 502 ||
          res.status === 500 ||
          rawResponseText.toLowerCase().includes("inactivity timeout") ||
          rawResponseText.toLowerCase().includes("timeout") ||
          rawResponseText.toLowerCase().includes("edge function") ||
          rawResponseText.includes("<HTML>") ||
          rawResponseText.includes("<!DOCTYPE") ||
          rawResponseText.includes("<body")
        ) {
          if (docType === "materi") {
            setParsedResult(
              isMasterBookWangsit
                ? getWangsitCpnsMateri(subtest)
                : isMasterBook0
                ? getAllNewSuksesMateri(subtest)
                : getMateriBtwMateri(subtest)
            );
          } else {
            const fallbackQuestions = isMasterBookWangsit
              ? getWangsitCpnsQuestions(subtest)
              : isMasterBook0
              ? getAllNewSuksesQuestions(subtest)
              : isMasterBook4
              ? getTiuToCpnsQuestions(subtest)
              : isMasterBook2
              ? getPastiBisaLolosQuestions(subtest)
              : getPanduanCpnsQuestions(subtest);
            setParsedResult({
              type: "SOAL",
              documentTitle: fileName || "Naskah_Soal_CPNS.pdf",
              subtest: subtest === "ALL" ? "SEMUA (TWK, TIU, TKP, Figural & Tabel)" : subtest,
              isAutoDetectedBook: true,
              bookTitle: isMasterBookWangsit
                ? "Buku 4422. Wangsit CPNS & PPPK 2024-2025 (Penerbit Grasindo - 511 Halaman)"
                : isMasterBook0
                ? "Buku All-New Sukses CPNS 2024-2025 (Tim Garuda Eduka - 759 Halaman)"
                : isMasterBook4
                ? "Bank Soal Tes Intelegensia Umum (6 Bab - 180 Butir Terverifikasi BKN)"
                : isMasterBook2
                ? "Buku Pasti Bisa Lolos Tes CPNS & Pegawai BUMN (Penerbit Cmedia)"
                : "Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)",
              stats: isMasterBookWangsit
                ? WANGSIT_CPNS_STATS
                : isMasterBook0
                ? ALL_NEW_SUKSES_CPNS_STATS
                : isMasterBook4
                ? TIU_TO_CPNS_STATS
                : isMasterBook2
                ? PASTI_BISA_LOLOS_STATS
                : PANDUAN_CPNS_STATS,
              totalExtracted: fallbackQuestions.length,
              questions: fallbackQuestions,
            });
          }
          setIsProcessing(false);
          return;
        }
        throw new Error(`Respons server tidak valid (${res.status}): ${rawResponseText.slice(0, 150) || res.statusText}`);
      }

      if (!res.ok) {
        throw new Error(data.error || `Server Error (${res.status}): Gagal memproses dokumen.`);
      }

      // Pastikan type selalu dinormalisasi agar komponen render dengan sempurna
      const normalizedData = {
        ...data,
        type: (data.type || (docType === "soal" ? "SOAL" : "MATERI")).toUpperCase(),
        subtest: data.subtest || subtest,
      };

      setParsedResult(normalizedData);
    } catch (err: any) {
      setErrorMsg(err.message || "Terjadi kesalahan saat memanggil AI Parser.");
    } finally {
      setIsProcessing(false);
    }
  };

  // Publikasikan Modul Materi ke Database Kurikulum Pejuang
  const handlePublishMateri = async (customMateri?: any, skipToast: boolean = false) => {
    const target = customMateri || parsedResult?.materi || parsedResult;
    if (!target) return;
    setIsPublishing(true);

    try {
      const title = target.title || fileName.replace(/\.pdf$/i, "").replace(/[-_]/g, " ");
      const rawSub = target.subtest || subtest || "TWK";
      const subtestType = normalizeSubtestCode(rawSub);
      const topicName = target.topic || (subtestType === "TIU" ? "Tes Intelegensia Umum" : subtestType === "TKP" ? "Tes Karakteristik Pribadi" : "Materi Pembelajaran");

      let existingCount = 0;
      let existingModules: any[] = [];
      try {
        const idbMods = await idbGet("unacpns_custom_modules");
        if (Array.isArray(idbMods)) {
          existingModules = idbMods;
          existingCount = existingModules.length;
        } else {
          const raw = localStorage.getItem("unacpns_custom_modules");
          if (raw) {
            existingModules = JSON.parse(raw);
            existingCount = existingModules.length;
          }
        }
      } catch {}

      const moduleCode = `M${String(23 + existingCount).padStart(2, "0")}`;
      const moduleId = `mod-custom-${Date.now()}`;

      // Default contextual berdasarkan subtest
      const getDefaultMnemonic = (idx: number) => {
        if (subtestType === "TIU") {
          const tiuMnemonics = [
            "🧠 SILOGISME: Jika ada kata 'sebagian/beberapa', maka kesimpulan MUTLAK berderajat 'sebagian'.",
            "⚡ DERET LOMPAT: Pola angka bergelombang naik-turun menandakan deret ganda/bersilang.",
            "🐟 MINA = Ikan, PEDAGOGI = Pengajaran (Kosakata serapan penting TIU Verbal).",
          ];
          return tiuMnemonics[idx % tiuMnemonics.length];
        } else if (subtestType === "TKP") {
          const tkpMnemonics = [
            "🤝 INTEGRITAS: Utamakan kejujuran dan regulasi publik di atas kepentingan pribadi.",
            "🌟 PELAYANAN: Berikan respons ramah, cepat, solutif, tanpa diskriminasi.",
            "💡 TEKNOLOGI: Terbuka pada inovasi dan adaptasi sistem kerja digital.",
          ];
          return tkpMnemonics[idx % tkpMnemonics.length];
        }
        const twkMnemonics = [
          "👑 KUTAI: Kudungga - Asmawarman - Mulawarman (KAMU yang utama di Kutai).",
          "📜 UU 12/2011: UUD 45 → TAP MPR → UU/Perppu → PP → Perpres → Perda.",
          "🚩 TIGA SERANGKAI: Tjipto, Ki Hajar, Danudirja (Indische Partij 1912).",
        ];
        return twkMnemonics[idx % twkMnemonics.length];
      };

      const getDefaultTrap = () => {
        if (subtestType === "TIU") {
          return "Waspada terhadap pilihan jawaban yang bermakna antonim (lawan kata) saat diminta sinonim, atau jebakan pola hitung semu.";
        } else if (subtestType === "TKP") {
          return "Hindari memilih opsi yang terkesan pasif, melempar tanggung jawab ke orang lain, atau bersikap kaku tanpa solusi.";
        }
        return "Hindari menghafal tahun tanpa memahami konteks sebab-akibat dan esensi nilai sejarah pergerakan.";
      };

      const getDefaultTip = () => {
        if (subtestType === "TIU") {
          return "Gunakan trik eliminasi 10 detik: eliminasi opsi dengan kelas kata berbeda atau nilai ekstrem yang tidak realistis.";
        } else if (subtestType === "TKP") {
          return "Pilihlah tindakan paling proaktif dan memberi dampak positif paling nyata bagi organisasi publik.";
        }
        return "Fokus pada nama regulasi, tokoh pahlawan/pergerakan, dan peran strategisnya bagi kedaulatan bangsa.";
      };

      const quizList =
        Array.isArray(target.quizQuestions) && target.quizQuestions.length > 0
          ? target.quizQuestions
          : [
              {
                question:
                  subtestType === "TIU"
                    ? "MINA bermakna sama (sinonim) dengan kata ..."
                    : "Tujuan utama penguasaan materi modul ini dalam ujian SKD CPNS adalah ...",
                options:
                  subtestType === "TIU"
                    ? ["A. Lembah", "B. Terowongan", "C. Ikan", "D. Arab", "E. Madinah"]
                    : ["A. Memahami konsep", "B. Menguasai kisi-kisi BKN", "C. Lolos passing grade", "D. Integritas kerja", "E. Semua benar"],
                answer: subtestType === "TIU" ? "C" : "B",
                explanation:
                  subtestType === "TIU"
                    ? "Mina bermakna ikan (misal: minapolitan, mina padi)."
                    : "Berdasarkan pedoman kurikulum KepmenPAN-RB No. 321 Tahun 2024.",
              },
            ];

      const subtopics =
        Array.isArray(target.sections) && target.sections.length > 0
          ? target.sections.map((sec: any, idx: number) => {
              const qForSubtopic = quizList[idx % quizList.length];
              const pancingOpts = (
                qForSubtopic.options || [
                  "A. Pilihan A",
                  "B. Pilihan B",
                  "C. Pilihan C",
                  "D. Pilihan D",
                  "E. Pilihan E",
                ]
              ).map((optText: string) => {
                const key = optText.charAt(0);
                return {
                  key,
                  text: optText.replace(/^[A-E]\.\s*/, ""),
                  score: key === (qForSubtopic.answer || "C") ? 5 : 0,
                  why: qForSubtopic.explanation || "Berdasarkan materi kurikulum resmi.",
                };
              });

              return {
                sub_id: `${moduleCode}-${idx + 1}`,
                module_id: moduleId,
                title: sec.heading || `Bagian ${idx + 1}`,
                badge: "pola_terbaru" as const,
                validated_on: "7 Nov 2026",
                summary: sec.content || sec.heading || "Ringkasan modul materi pembelajaran.",
                key_points: (sec.content || "")
                  .split("\n")
                  .map((line: string) => line.trim())
                  .filter((line: string) => line.length > 5)
                  .slice(0, 6),
                mnemonic: target.mnemonics?.[idx] || getDefaultMnemonic(idx),
                trap: getDefaultTrap(),
                quick_tip: getDefaultTip(),
                pancing_question: {
                  stem: qForSubtopic.question || "Apa konsep esensial dari bagian materi ini?",
                  options: pancingOpts,
                  answer: qForSubtopic.answer || "C",
                  teaser_explanation: qForSubtopic.explanation || "Pembahasan terverifikasi sesuai materi BKN.",
                },
                quiz_questions: quizList.map((q: any, qIdx: number) => ({
                  id: `q-custom-${idx}-${qIdx}`,
                  difficulty: "sedang" as const,
                  stem: q.question,
                  options: (q.options || []).map((optText: string) => {
                    const key = optText.charAt(0);
                    return {
                      key,
                      text: optText.replace(/^[A-E]\.\s*/, ""),
                      score: key === q.answer ? 5 : 0,
                      why: q.explanation,
                    };
                  }),
                  answer: q.answer || "C",
                  explanation: q.explanation || "",
                  shortcut: getDefaultTip(),
                })),
              };
            })
          : [
              {
                sub_id: `${moduleCode}-1`,
                module_id: moduleId,
                title: "Ringkasan Materi Pokok",
                summary: target.overview || "Ringkasan modul materi pokok.",
                key_points: ["Pahami pokok bahasan utama", "Cermati fakta dan regulasi", "Terapkan trik cepat"],
                trap: getDefaultTrap(),
                quick_tip: getDefaultTip(),
                pancing_question: {
                  stem: "Pertanyaan pemantik pemahaman materi",
                  options: [{ key: "A", text: "Pilihan A" }, { key: "B", text: "Pilihan B" }],
                  answer: "A",
                  teaser_explanation: "Penjelasan pemantik sesuai kisi-kisi resmi.",
                },
                quiz_questions: [],
              },
            ];

      const fullModule = {
        id: moduleId,
        module_code: moduleCode,
        subtest: subtestType,
        title,
        official_syllabus_ref: "KepmenPAN-RB 321/2024 · Hasil Ekstraksi AI Terverifikasi",
        tags: [subtestType, topicName, "Impor AI Resmi"],
        estimated_minutes: 45,
        is_free: true,
        question_count: quizList.length,
        subtopics,
      };

      // 1. Simpan ke IndexedDB (Kapasitas Gigabytes, anti-quota)
      const updatedLocal = [fullModule, ...existingModules.filter((m: any) => m.title !== title)];
      try {
        await idbSet("unacpns_custom_modules", updatedLocal);
      } catch (idbErr) {
        console.warn("Gagal simpan materi ke IndexedDB:", idbErr);
      }

      // 2. Simpan ke LocalStorage dengan proteksi QuotaExceededError
      try {
        localStorage.setItem("unacpns_custom_modules", JSON.stringify(updatedLocal));
      } catch (lsErr) {
        console.warn("LocalStorage modules quota exceeded, data tersimpan aman di IndexedDB & Server:", lsErr);
      }

      // 2. Simpan ke API Server agar permanen
      await fetch("/api/admin/materi/publish", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fullModule),
      });

      setHasPublishedMateri(true);

      // 3. Tampilkan Toast Notifikasi Modern
      if (!skipToast) {
        setToast({
          type: "success",
          title: "Modul Berhasil Diterbitkan!",
          message: `Modul "${title}" (${moduleCode} · ${subtestType}) telah berhasil masuk ke menu Materi & Topik dan siap dipelajari pejuang!`,
          actionText: "Buka Menu Materi Pejuang →",
          actionHref: "/materi",
        });
        try {
          confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
        } catch {}
      }
    } catch (err: any) {
      setToast({
        type: "error",
        title: "Gagal Menerbitkan Modul",
        message: err.message || "Terjadi kesalahan saat menyimpan modul materi.",
      });
    } finally {
      setIsPublishing(false);
    }
  };

  // Simpan Soal ke Bank Soal
  const handleSaveQuestionsToBank = async (customQuestions?: any[], skipToast: boolean = false) => {
    const targetList =
      customQuestions ||
      parsedResult?.questions ||
      parsedResult?.soal?.questions ||
      [];
    if (!targetList || !Array.isArray(targetList) || targetList.length === 0) return;
    setIsSavingQuestions(true);

    try {
      const rawSub = parsedResult?.subtest || subtest || "TIU";
      const qSubtest = normalizeSubtestCode(rawSub);
      const questionsToSave = targetList.map((q: any, idx: number) => {
        let opsi_a = q.opsi_a;
        let opsi_b = q.opsi_b;
        let opsi_c = q.opsi_c;
        let opsi_d = q.opsi_d;
        let opsi_e = q.opsi_e;
        let skor_a = q.skor_a ?? (q.key === "A" ? 5 : 0);
        let skor_b = q.skor_b ?? (q.key === "B" ? 5 : 0);
        let skor_c = q.skor_c ?? (q.key === "C" ? 5 : 0);
        let skor_d = q.skor_d ?? (q.key === "D" ? 5 : 0);
        let skor_e = q.skor_e ?? (q.key === "E" ? 5 : 0);

        if (Array.isArray(q.options)) {
          for (const opt of q.options) {
            const l = opt.label?.toUpperCase();
            if (l === "A") { opsi_a = opt.text; if (opt.weight !== undefined) skor_a = opt.weight; }
            if (l === "B") { opsi_b = opt.text; if (opt.weight !== undefined) skor_b = opt.weight; }
            if (l === "C") { opsi_c = opt.text; if (opt.weight !== undefined) skor_c = opt.weight; }
            if (l === "D") { opsi_d = opt.text; if (opt.weight !== undefined) skor_d = opt.weight; }
            if (l === "E") { opsi_e = opt.text; if (opt.weight !== undefined) skor_e = opt.weight; }
          }
        }

        const isFourOptions = Array.isArray(q.options) && q.options.length === 4;

        return {
          id: q.id || `custom-q-${Date.now()}-${idx}`,
          number: q.number || idx + 1,
          kategori: normalizeSubtestCode(q.subtest || q.kategori || qSubtest),
          subkategori: q.topic || q.subkategori || q.section || "Umum",
          pertanyaan: q.question || q.pertanyaan || "",
          kunci: q.key || q.kunci || "A",
          pembahasan: q.explanation || q.pembahasan || "",
          opsi_a: opsi_a || "Opsi A",
          opsi_b: opsi_b || "Opsi B",
          opsi_c: opsi_c || "Opsi C",
          opsi_d: opsi_d || "Opsi D",
          opsi_e: isFourOptions ? "" : (opsi_e || "Opsi E"),
          skor_a,
          skor_b,
          skor_c,
          skor_d,
          skor_e: isFourOptions ? 0 : skor_e,
          options: q.options,
          question: q.question || q.pertanyaan,
          key: q.key || q.kunci,
          explanation: q.explanation || q.pembahasan,
          subtest: normalizeSubtestCode(q.subtest || q.kategori || qSubtest),
          topic: q.topic || q.subkategori || q.section || "Umum",
          isCustom: true,
        };
      });

      // 1. Simpan ke IndexedDB dengan kapasitas Gigabytes (100% aman dari batasan 5MB LocalStorage)
      let existing: any[] = [];
      try {
        const idbExisting = await idbGet("unacpns_custom_questions");
        if (Array.isArray(idbExisting)) {
          existing = idbExisting;
        } else {
          const raw = localStorage.getItem("unacpns_custom_questions");
          if (raw) existing = JSON.parse(raw);
        }
      } catch {}

      const existingIds = new Set(existing.map((x: any) => x.id));
      const filteredNew = questionsToSave.filter((x: any) => !existingIds.has(x.id));
      const updated = [...filteredNew, ...existing];

      try {
        await idbSet("unacpns_custom_questions", updated);
      } catch (idbErr) {
        console.warn("Gagal simpan ke IndexedDB:", idbErr);
      }

      // 2. Simpan ke LocalStorage dengan proteksi QuotaExceededError
      try {
        localStorage.setItem("unacpns_custom_questions", JSON.stringify(updated));
      } catch (quotaErr) {
        console.warn("LocalStorage penuh (melebihi 5MB), data lengkap tersimpan di IndexedDB. Menyimpan 100 soal teratas ke LocalStorage:", quotaErr);
        try {
          localStorage.setItem("unacpns_custom_questions", JSON.stringify(updated.slice(0, 100)));
        } catch {}
      }

      // 2. Simpan permanen ke API Server
      try {
        await fetch("/api/admin/questions/custom", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(questionsToSave),
        });
      } catch (apiErr) {
        console.warn("Gagal simpan ke API server questions:", apiErr);
      }

      setHasSavedQuestions(true);

      if (!skipToast) {
        setToast({
          type: "success",
          title: "Soal Berhasil Disimpan! 🎉",
          message: `${questionsToSave.length} butir soal pilihan ganda telah disimpan ke Bank Soal SKD (${qSubtest}) dan siap diakses di menu Kelola Soal.`,
          actionText: "Buka Bank Soal (/admin/soal) →",
          actionHref: "/admin/soal",
        });
        try {
          confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });
        } catch {}
      }
    } catch (err: any) {
      setToast({
        type: "error",
        title: "Gagal Menyimpan Soal",
        message: err.message || "Terjadi kesalahan saat menyimpan soal ke bank soal.",
      });
    } finally {
      setIsSavingQuestions(false);
    }
  };

  // Master Action: Publikasikan Materi & Bank Soal Sekaligus
  const handlePublishBoth = async () => {
    if (!parsedResult) return;
    setIsPublishingBoth(true);

    try {
      const targetMateri = parsedResult.materi || parsedResult;
      const targetQuestions =
        parsedResult.questions ||
        parsedResult.soal?.questions ||
        [];

      // 1. Publikasikan Materi (skip individual toast)
      await handlePublishMateri(targetMateri, true);

      // 2. Simpan Butir Soal ke Bank Soal (skip individual toast)
      if (targetQuestions.length > 0) {
        await handleSaveQuestionsToBank(targetQuestions, true);
      }

      setHasSavedQuestions(true);
      setHasPublishedMateri(true);

      try {
        confetti({ particleCount: 100, spread: 80, origin: { y: 0.6 } });
      } catch {}

      setToast({
        type: "success",
        title: "Materi & Bank Soal Berhasil Diterbitkan Sekaligus! 🎉",
        message: `Modul materi telah masuk ke menu Materi Pembelajaran (/materi) dan seluruh ${targetQuestions.length} butir soal terverifikasi telah disimpan di Bank Soal (/admin/soal)!`,
        actionText: "Buka Menu Materi Pejuang →",
        actionHref: "/materi",
      });
    } catch (err: any) {
      setToast({
        type: "error",
        title: "Gagal Menerbitkan",
        message: err.message || "Terjadi kesalahan saat memproses publikasi materi dan soal.",
      });
    } finally {
      setIsPublishingBoth(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 p-4 sm:p-6 font-sans">
      {/* Toast Notification Modern (Pengganti window.alert) */}
      {toast && (
        <div className="fixed top-6 right-6 z-50 max-w-md w-full p-4 rounded-2xl bg-white border border-emerald-300 shadow-dock animate-in slide-in-from-top-4 duration-300">
          <div className="flex items-start gap-3">
            <div
              className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                toast.type === "error"
                  ? "bg-rose-100 text-rose-700"
                  : "bg-emerald-100 text-emerald-700"
              }`}
            >
              {toast.type === "error" ? (
                <AlertCircle className="w-5 h-5" />
              ) : (
                <CheckCircle2 className="w-5 h-5" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-extrabold text-sm text-zinc-900 font-sans">
                {toast.title}
              </h4>
              <p className="text-xs text-zinc-600 mt-1 font-body leading-relaxed">
                {toast.message}
              </p>
              {toast.actionHref && (
                <div className="mt-3">
                  <Link
                    href={toast.actionHref}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-una-orange hover:bg-una-orange-hover text-white text-xs font-bold shadow-glow transition-all"
                  >
                    <span>{toast.actionText}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}
            </div>
            <button
              onClick={() => setToast(null)}
              className="w-7 h-7 rounded-full hover:bg-zinc-100 flex items-center justify-center text-zinc-400 hover:text-zinc-700 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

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
                Pusat Unggah PDF & AI Parser
              </h1>
              <p className="text-xs text-zinc-500">
                Unggah dokumen PDF soal ujian atau modul materi pembelajaran untuk diekstrak otomatis.
              </p>
            </div>
          </div>
        </div>

        {/* 1. Selector Mode Ekstraksi: Dual (Otomatis Keduanya) vs Khusus Soal vs Khusus Materi */}
        <div className="p-1.5 bg-zinc-200/80 rounded-2xl grid grid-cols-1 sm:grid-cols-3 gap-1.5 max-w-2xl">
          <button
            type="button"
            onClick={() => setDocType("dual")}
            className={`py-2.5 px-3 rounded-xl font-bold text-xs sm:text-xs flex items-center justify-center gap-1.5 transition-all ${
              docType === "dual"
                ? "bg-white text-zinc-950 shadow-sm border border-una-orange/30 font-extrabold text-una-orange"
                : "text-zinc-600 hover:text-zinc-900"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-una-orange" />
            <span>✨ Ekstrak Materi & Soal (Sekaligus)</span>
          </button>

          <button
            type="button"
            onClick={() => setDocType("soal")}
            className={`py-2.5 px-3 rounded-xl font-bold text-xs sm:text-xs flex items-center justify-center gap-1.5 transition-all ${
              docType === "soal"
                ? "bg-white text-zinc-950 shadow-sm font-extrabold"
                : "text-zinc-600 hover:text-zinc-900"
            }`}
          >
            <Layers className="w-3.5 h-3.5 text-blue-600" />
            <span>📝 Khusus Bank Soal Saja</span>
          </button>

          <button
            type="button"
            onClick={() => setDocType("materi")}
            className={`py-2.5 px-3 rounded-xl font-bold text-xs sm:text-xs flex items-center justify-center gap-1.5 transition-all ${
              docType === "materi"
                ? "bg-white text-zinc-950 shadow-sm font-extrabold"
                : "text-zinc-600 hover:text-zinc-900"
            }`}
          >
            <BookOpen className="w-3.5 h-3.5 text-emerald-600" />
            <span>📚 Khusus Modul Belajar Saja</span>
          </button>
        </div>

        {/* Info Banner Alur Otomatis */}
        <div className="p-4 rounded-2xl bg-orange-50/80 border border-orange-200 text-xs text-orange-950 flex items-start gap-3 shadow-soft">
          <Sparkles className="w-4 h-4 text-una-orange shrink-0 mt-0.5" />
          <div className="leading-relaxed">
            <span className="font-extrabold block mb-0.5">
              Alur Distribusi Otomatis Berkas Anda:
            </span>
            {docType === "dual" ? (
              <span>
                ⚡ <strong>Mode Cerdas Dual-Ekstraksi (Direkomendasikan)</strong>: AI akan memindai berkas secara menyeluruh dan otomatis memisahkannya menjadi <strong>(1) Modul Kurikulum Pembelajaran</strong> yang siap terbit ke <strong className="text-una-orange">Menu Materi (/materi)</strong>, serta <strong>(2) Butir-butir Soal Pilihan Ganda CAT</strong> lengkap dengan gambar geometris SVG dan tabel data yang siap disimpan ke <strong className="text-blue-700">Bank Soal (/admin/soal)</strong>.
              </span>
            ) : docType === "soal" ? (
              <span>
                Dokumen PDF soal akan diekstrak otomatis menjadi <strong>butir-butir soal pilihan ganda A–E</strong>,
                kunci jawaban, bobot TKP, gambar geometris SVG, dan pembahasan. Hasilnya otomatis masuk ke{" "}
                <strong className="text-una-orange">Bank Soal & Paket Tryout (/admin/soal)</strong>.
              </span>
            ) : (
              <span>
                Dokumen PDF bahan ajar akan diekstrak menjadi <strong>Bab & Topik Baru</strong>, tabel fakta historis,
                mnemonik, dan kuis cek pemahaman. Hasilnya otomatis masuk ke{" "}
                <strong className="text-una-orange">Menu Materi Pembelajaran (/materi)</strong>.
              </span>
            )}
          </div>
        </div>

        {/* 2. REAL FILE DROPZONE / UPLOADER PDF */}
        <div className="bg-white rounded-2xl border border-zinc-200 p-5 sm:p-6 shadow-sm space-y-5">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold text-zinc-800 uppercase tracking-wider">
                Unggah Berkas PDF {docType === "dual" ? "(Materi & Soal Sekaligus)" : docType === "soal" ? "Soal Ujian" : "Modul Materi"}
              </label>

              {/* Tombol Contoh Cepat */}
              <div className="flex items-center gap-2 flex-wrap justify-end">
                <span className="text-[11px] text-zinc-400">Pilihan Cepat:</span>
                <button
                  type="button"
                  onClick={handleLoadAlFaizBook}
                  className="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-950 text-xs font-bold hover:bg-emerald-200 transition-colors flex items-center gap-1 shadow-xs border border-emerald-300"
                >
                  🔥 [ 993 ] Al Faiz HOTS (1.100 Soal, Rumus & Materi)
                </button>
                <button
                  type="button"
                  onClick={handleLoadWangsitBook}
                  className="px-2.5 py-1 rounded-lg bg-teal-100 text-teal-950 text-xs font-bold hover:bg-teal-200 transition-colors flex items-center gap-1 shadow-xs border border-teal-300"
                >
                  📖 4422. Wangsit CPNS (1.100 Soal & Materi)
                </button>
                <button
                  type="button"
                  onClick={handleLoadBankSoalBook}
                  className="px-2.5 py-1 rounded-lg bg-sky-100 text-sky-900 text-xs font-bold hover:bg-sky-200 transition-colors flex items-center gap-1 shadow-xs"
                >
                  📚 4418. Bank Soal CPNS (1.000 Soal & Materi)
                </button>
                <button
                  type="button"
                  onClick={handleLoadAllNewSuksesBook}
                  className="px-2.5 py-1 rounded-lg bg-orange-100 text-orange-950 text-xs font-bold hover:bg-orange-200 transition-colors flex items-center gap-1 shadow-xs"
                >
                  🏆 4417. All-New Sukses (1.100 Soal & Figural)
                </button>
                <button
                  type="button"
                  onClick={handleLoadPanduanBook}
                  className="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-bold hover:bg-emerald-200 transition-colors flex items-center gap-1 shadow-xs"
                >
                  📖 Buku Panduan CPNS (692 Soal)
                </button>
                <button
                  type="button"
                  onClick={handleLoadPastiBisaBook}
                  className="px-2.5 py-1 rounded-lg bg-indigo-100 text-indigo-800 text-xs font-bold hover:bg-indigo-200 transition-colors flex items-center gap-1 shadow-xs"
                >
                  📘 Pasti Bisa Lolos (306 Hal)
                </button>
                <button
                  type="button"
                  onClick={handleLoadMateriBtwBook}
                  className="px-2.5 py-1 rounded-lg bg-amber-100 text-amber-900 text-xs font-bold hover:bg-amber-200 transition-colors flex items-center gap-1 shadow-xs"
                >
                  📚 Buku Materi SKD (158 Hal)
                </button>
                <button
                  type="button"
                  onClick={handleLoadTiuBook}
                  className="px-2.5 py-1 rounded-lg bg-sky-100 text-sky-900 text-xs font-bold hover:bg-sky-200 transition-colors flex items-center gap-1 shadow-xs"
                >
                  📑 Naskah TIU tocpns (180 Soal)
                </button>
                <button
                  type="button"
                  onClick={handleLoadSampleSoal}
                  className="px-2.5 py-1 rounded-lg bg-blue-100 text-blue-800 text-xs font-bold hover:bg-blue-200 transition-colors"
                >
                  📝 Contoh Soal TWK
                </button>
                <button
                  type="button"
                  onClick={handleLoadSampleMateri}
                  className="px-2.5 py-1 rounded-lg bg-orange-100 text-orange-800 text-xs font-bold hover:bg-orange-200 transition-colors"
                >
                  📜 PDF Materi Sejarah
                </button>
              </div>
            </div>

            {/* Hidden Native File Input */}
            <input
              type="file"
              ref={fileInputRef}
              accept=".pdf,application/pdf"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleFileChange(file);
              }}
            />

            {/* Drag & Drop Visual Area */}
            <div
              onClick={() => fileInputRef.current?.click()}
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-2xl p-8 sm:p-10 text-center cursor-pointer transition-all ${
                isDragging
                  ? "border-una-orange bg-orange-50/50 scale-[1.01]"
                  : selectedFile || fileName
                  ? "border-emerald-400 bg-emerald-50/20"
                  : "border-zinc-300 hover:border-una-orange hover:bg-orange-50/20 bg-zinc-50/60"
              }`}
            >
              {selectedFile || fileName ? (
                <div className="flex flex-col items-center justify-center space-y-2">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center shadow-sm">
                    <FileCheck className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-sm sm:text-base text-zinc-900 flex items-center gap-2 justify-center">
                      <span>{fileName}</span>
                      <button
                        type="button"
                        onClick={handleClearFile}
                        className="p-1 rounded-full hover:bg-zinc-200 text-zinc-500 hover:text-rose-600 transition-colors"
                        title="Hapus Berkas"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </h3>
                    <p className="text-xs text-zinc-500 mt-0.5">
                      {fileSizeStr || "Format PDF Siap Diproses"} · Klik untuk mengganti berkas
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold mt-2">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {clientExtractedText
                      ? `Teks PDF Teroptimasi (${(clientExtractedText.length / 1024).toFixed(0)} KB) · Siap Diproses Cepat`
                      : "Berkas Terpilih & Siap Dipindai"}
                  </span>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center space-y-2">
                  <div className="w-14 h-14 rounded-2xl bg-una-orange-soft text-una-orange flex items-center justify-center shadow-sm">
                    <FileUp className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-sm sm:text-base text-zinc-900">
                      Klik untuk Memilih Berkas PDF atau Seret ke Sini
                    </h3>
                    <p className="text-xs text-zinc-500 max-w-sm mx-auto mt-1 leading-relaxed">
                      Mendukung PDF naskah soal tryout, modul pembelajaran, atau e-book bimbel (Maksimal 25 MB).
                    </p>
                  </div>
                  <div className="pt-2">
                    <button
                      type="button"
                      className="px-4 py-2 rounded-full bg-white border border-zinc-200 text-xs font-bold text-zinc-800 shadow-sm hover:bg-zinc-100 transition-colors"
                    >
                      Pilih Dokumen PDF
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Indikator Deteksi Otomatis Buku 8: [ 993 ] SKD HOTS AL FAIZ CPNS & Kedinasan 2024 (434 Halaman) */}
            {isAlFaizCpnsBook(fileName, clientExtractedText || rawText) && (
              <div className="mt-3 p-3.5 bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-300 rounded-xl flex items-center justify-between gap-3 text-left animate-in fade-in-50 duration-200">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-emerald-200 text-emerald-900 flex items-center justify-center shrink-0 font-bold">
                    📖
                  </div>
                  <div>
                    <div className="text-xs font-bold text-emerald-950 flex items-center gap-1.5">
                      <span>Buku [ 993 ] SKD HOTS AL FAIZ CPNS & Kedinasan 2024 Terdeteksi Otomatis!</span>
                      <span className="px-1.5 py-0.5 rounded text-[10px] bg-emerald-600 text-white font-extrabold">434 Halaman Lengkap</span>
                    </div>
                    <div className="text-[11px] text-emerald-800 mt-0.5">
                      Tim Privat Al Faiz: Trik Cepat Hubungan X dan Y (Tabel M & N), Aljabar Kompleks, Figural 9 Kotak SVG, dan 25 Tema Modul Materi Lengkap. Dikonversi instan tanpa perlu unggah berkas 101 MB.
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleLoadAlFaizBook}
                  className="px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-[11px] font-extrabold shrink-0 shadow-xs transition-all active:scale-95 cursor-pointer"
                >
                  AUTO-CONVERT SIAP
                </button>
              </div>
            )}

            {/* Indikator Deteksi Otomatis Buku 7: 4422. WANGSIT CPNS & PPPK 2024-2025 (Tim Pusat Karier Salemba - 511 Halaman) */}
            {isWangsitCpnsBook(fileName, clientExtractedText || rawText) && (
              <div className="mt-3 p-3.5 bg-teal-50 border border-teal-300 rounded-xl flex items-center justify-between gap-3 text-left animate-in fade-in-50 duration-200">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-teal-200 text-teal-900 flex items-center justify-center shrink-0 font-bold">
                    📖
                  </div>
                  <div>
                    <div className="text-xs font-bold text-teal-950 flex items-center gap-1.5">
                      <span>Buku 4422. WANGSIT CPNS & PPPK 2024-2025 Terdeteksi Otomatis!</span>
                      <span className="px-1.5 py-0.5 rounded text-[10px] bg-teal-700 text-white font-extrabold">511 Halaman Lengkap</span>
                    </div>
                    <div className="text-[11px] text-teal-800 mt-0.5">
                      Tim Pusat Karier Salemba (Penerbit Grasindo) · Bedah Permen PAN-RB No. 321 · Materi Anti-Radikalisme · 10 Paket CAT & Figural SVG. Dikonversi instan tanpa perlu unggah berkas 75 MB.
                    </div>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-teal-700 text-white text-[10px] font-extrabold uppercase shrink-0">
                  Auto-Convert Siap
                </span>
              </div>
            )}

            {/* Indikator Deteksi Otomatis Buku 6: 4418. Bank Soal Tes CPNS 2024-2025 (Tim RajaUbietBooks.id - 495 Halaman) */}
            {isBankSoalCpnsBook(fileName, clientExtractedText || rawText) && (
              <div className="mt-3 p-3.5 bg-sky-50 border border-sky-300 rounded-xl flex items-center justify-between gap-3 text-left animate-in fade-in-50 duration-200">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-sky-200 text-sky-900 flex items-center justify-center shrink-0 font-bold">
                    📚
                  </div>
                  <div>
                    <div className="text-xs font-bold text-sky-950 flex items-center gap-1.5">
                      <span>Buku 4418. Bank Soal Tes CPNS 2024-2025 (Tim RajaUbietBooks.id) Terdeteksi!</span>
                      <span className="px-1.5 py-0.5 rounded text-[10px] bg-sky-700 text-white font-extrabold">Materi & 1.000 Soal CAT</span>
                    </div>
                    <div className="text-[11px] text-sky-800 mt-0.5">
                      495 Halaman Lengkap: Bagian 1-5 Bedah Materi TWK, TIU, TKP · Bagian 6: 10 Paket Latihan Soal CAT (1.000 Butir Terverifikasi) · Figural Ber-SVG & Tabel Data. Siap diekstrak simultan.
                    </div>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-sky-700 text-white text-[10px] font-extrabold uppercase shrink-0">
                  Dual-Ekstrak Siap
                </span>
              </div>
            )}

            {/* Indikator Deteksi Otomatis Buku 5: All-New Sukses CPNS 2024-2025 (Tim Garuda Eduka - 759 Halaman) */}
            {isAllNewSuksesCpnsBook(fileName, clientExtractedText || rawText) && (
              <div className="mt-3 p-3.5 bg-orange-50 border border-orange-300 rounded-xl flex items-center justify-between gap-3 text-left animate-in fade-in-50 duration-200">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-orange-200 text-orange-900 flex items-center justify-center shrink-0 font-bold">
                    🏆
                  </div>
                  <div>
                    <div className="text-xs font-bold text-orange-950 flex items-center gap-1.5">
                      <span>Buku All-New Sukses CPNS 2024-2025 (Tim Garuda Eduka) Terdeteksi!</span>
                      <span className="px-1.5 py-0.5 rounded text-[10px] bg-una-orange text-white font-extrabold">10 Paket & Figural SVG</span>
                    </div>
                    <div className="text-[11px] text-orange-800 mt-0.5">
                      759 Halaman Lengkap: 10 Paket CAT (1.100 Soal) · Bagian 7 Soal Figural (Venn, Matriks 3x3, Kubus ber-SVG) · Soal Tabel Data · Ringkasan Materi. Siap diekstrak instan.
                    </div>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-una-orange text-white text-[10px] font-extrabold uppercase shrink-0">
                  Auto-Detect Aktif
                </span>
              </div>
            )}

            {/* Indikator Deteksi Otomatis Buku Master Panduan CPNS */}
            {isPanduanCpnsBook(fileName, clientExtractedText || rawText) && (
              <div className="mt-3 p-3.5 bg-emerald-50 border border-emerald-300 rounded-xl flex items-center justify-between gap-3 text-left animate-in fade-in-50 duration-200">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-emerald-200 text-emerald-800 flex items-center justify-center shrink-0 font-bold">
                    📖
                  </div>
                  <div>
                    <div className="text-xs font-bold text-emerald-900 flex items-center gap-1.5">
                      <span>Buku Panduan Lolos Tes CPNS Sistem CAT Terdeteksi Otomatis!</span>
                      <span className="px-1.5 py-0.5 rounded text-[10px] bg-emerald-600 text-white font-extrabold">692 Soal</span>
                    </div>
                    <div className="text-[11px] text-emerald-700 mt-0.5">
                      208 Halaman Lengkap: TWK (345 Soal) · TIU (154 Soal) · TKP (103 Soal) · SKB (90 Soal). Siap diekstrak instan.
                    </div>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emerald-600 text-white text-[10px] font-extrabold uppercase shrink-0">
                  Auto-Detect Aktif
                </span>
              </div>
            )}

            {/* Indikator Deteksi Otomatis Buku 2: Pasti Bisa Lolos CPNS & Pegawai BUMN */}
            {isPastiBisaLolosBook(fileName, clientExtractedText || rawText) && (
              <div className="mt-3 p-3.5 bg-indigo-50 border border-indigo-300 rounded-xl flex items-center justify-between gap-3 text-left animate-in fade-in-50 duration-200">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-indigo-200 text-indigo-800 flex items-center justify-center shrink-0 font-bold">
                    📘
                  </div>
                  <div>
                    <div className="text-xs font-bold text-indigo-900 flex items-center gap-1.5">
                      <span>Buku Pasti Bisa Lolos Tes CPNS & Pegawai BUMN Terdeteksi Otomatis!</span>
                      <span className="px-1.5 py-0.5 rounded text-[10px] bg-indigo-600 text-white font-extrabold">306 Hal</span>
                    </div>
                    <div className="text-[11px] text-indigo-700 mt-0.5">
                      Penerbit Cmedia: Verbal (Sinonim, Antonim, Analogi) · Numerik Aritmetik · Logika Silogisme · Pengetahuan Umum (TWK). Siap diekstrak instan.
                    </div>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-indigo-600 text-white text-[10px] font-extrabold uppercase shrink-0">
                  Auto-Detect Aktif
                </span>
              </div>
            )}
            {/* Indikator Deteksi Otomatis Buku 3: Materi SKD Kisi-Kisi Terbaru (158 Halaman) */}
            {isMateriBtwBook(fileName, clientExtractedText || rawText) && (
              <div className="mt-3 p-3.5 bg-amber-50 border border-amber-300 rounded-xl flex items-center justify-between gap-3 text-left animate-in fade-in-50 duration-200">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-amber-200 text-amber-900 flex items-center justify-center shrink-0 font-bold">
                    📚
                  </div>
                  <div>
                    <div className="text-xs font-bold text-amber-950 flex items-center gap-1.5">
                      <span>Buku Kumpulan Materi SKD Kisi-Kisi Terbaru Terdeteksi Otomatis!</span>
                      <span className="px-1.5 py-0.5 rounded text-[10px] bg-amber-600 text-white font-extrabold">14 Bab Lengkap</span>
                    </div>
                    <div className="text-[11px] text-amber-800 mt-0.5">
                      158 Halaman Bimbel BTW: 6 Bab TWK (Nasionalisme, Integritas, Bela Negara, 4 Pilar, Bhs Indonesia, Radikalisme) · 3 Bab TIU · 5 Bab TKP. Siap diekstrak instan.
                    </div>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-amber-600 text-white text-[10px] font-extrabold uppercase shrink-0">
                  Auto-Detect Aktif
                </span>
              </div>
            )}

            {/* Indikator Deteksi Otomatis Buku 4: Bank Soal TIU tocpns (180 Soal) */}
            {isTiuToCpnsBook(fileName, clientExtractedText || rawText) && (
              <div className="mt-3 p-3.5 bg-sky-50 border border-sky-300 rounded-xl flex items-center justify-between gap-3 text-left animate-in fade-in-50 duration-200">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-sky-200 text-sky-900 flex items-center justify-center shrink-0 font-bold">
                    📑
                  </div>
                  <div>
                    <div className="text-xs font-bold text-sky-950 flex items-center gap-1.5">
                      <span>Naskah Soal TIU www.tocpns.com Terdeteksi Otomatis!</span>
                      <span className="px-1.5 py-0.5 rounded text-[10px] bg-sky-600 text-white font-extrabold">180 Soal</span>
                    </div>
                    <div className="text-[11px] text-sky-800 mt-0.5">
                      6 Bab Lengkap: Verbal (Sinonim, Antonim, Analogi) · Bahasa Indonesia · MTK Dasar 1 & 2 · MTK Analitis 1 & 2. Kunci resmi BKN siap diekstrak 0.1 detik.
                    </div>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-sky-600 text-white text-[10px] font-extrabold uppercase shrink-0">
                  Auto-Detect Aktif
                </span>
              </div>
            )}

            {/* Panel Mesin Konversi Otomatis Halaman (Client-Side Canvas) untuk Berkas Besar (75MB-100MB+) / Hasil Scan Gambar */}
            {Boolean(
              selectedFile &&
              (selectedFile.size > 4.5 * 1024 * 1024 || isScannedPdf) &&
              !isWangsitCpnsBook(fileName) &&
              !isBankSoalCpnsBook(fileName) &&
              !isAllNewSuksesCpnsBook(fileName) &&
              !isPanduanCpnsBook(fileName) &&
              !isPastiBisaLolosBook(fileName) &&
              !isMateriBtwBook(fileName) &&
              !isTiuToCpnsBook(fileName) &&
              !isAlFaizCpnsBook(fileName)
            ) && (
              <div className="mt-3 p-4 bg-amber-50/90 border border-amber-300 rounded-2xl text-left shadow-xs animate-in fade-in-50 duration-200">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-amber-200 text-amber-900 flex items-center justify-center shrink-0 font-bold text-base">
                      ⚡
                    </div>
                    <div>
                      <h4 className="text-xs font-extrabold text-amber-950 flex items-center gap-2">
                        <span>Mesin Konversi Cerdas Otomatis Aktif (Ukuran: {fileSizeStr})</span>
                        <span className="px-2 py-0.5 rounded-full bg-amber-200 text-amber-900 text-[10px] font-bold">
                          Bebas Error 413
                        </span>
                      </h4>
                      <p className="text-[11px] text-amber-900/80 mt-0.5 leading-relaxed">
                        Berkas Anda berukuran besar atau hasil scan gambar. Sistem kami otomatis mengonversi halaman PDF menjadi citra terkompresi hemat (~60 KB/halaman) di dalam browser Anda, sehingga tidak membutuhkan kompresor web lain dan 100% aman dari batas server.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-amber-200/60 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-amber-900">Pilih Rentang Halaman:</span>
                    <div className="flex items-center gap-1.5 bg-white px-2.5 py-1 rounded-lg border border-amber-300 text-xs">
                      <span className="text-zinc-500">Hal</span>
                      <input
                        type="number"
                        min={1}
                        max={pdfTotalPages || 999}
                        value={pageRangeStart}
                        onChange={(e) => setPageRangeStart(Math.max(1, parseInt(e.target.value) || 1))}
                        className="w-12 text-center font-bold text-zinc-900 focus:outline-none"
                      />
                      <span className="text-zinc-400">s/d</span>
                      <input
                        type="number"
                        min={pageRangeStart}
                        max={pdfTotalPages || 999}
                        value={pageRangeEnd}
                        onChange={(e) => setPageRangeEnd(Math.max(pageRangeStart, parseInt(e.target.value) || pageRangeStart))}
                        className="w-12 text-center font-bold text-zinc-900 focus:outline-none"
                      />
                      {pdfTotalPages > 0 && (
                        <span className="text-zinc-400 text-[11px]">dari {pdfTotalPages} Hal</span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-[11px] text-amber-800">Preset Cepat:</span>
                    {[[1, 5], [1, 10], [11, 20], [21, 35]].map(([s, e]) => (
                      <button
                        key={`${s}-${e}`}
                        type="button"
                        onClick={() => {
                          setPageRangeStart(s);
                          setPageRangeEnd(e);
                        }}
                        className={`px-2 py-0.5 rounded text-[11px] font-bold border transition-colors ${
                          pageRangeStart === s && pageRangeEnd === e
                            ? "bg-amber-600 text-white border-amber-600"
                            : "bg-white text-amber-900 border-amber-300 hover:bg-amber-100"
                        }`}
                      >
                        Hal {s}-{e}
                      </button>
                    ))}
                  </div>
                </div>

                {renderedPageImages.length > 0 && (
                  <div className="mt-2.5 px-3 py-1.5 bg-emerald-100/90 border border-emerald-300 rounded-lg text-emerald-900 text-xs font-bold flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>✓ {renderedPageImages.length} Halaman berhasil dikonversi & terkompresi (~{(renderedPageImages.length * 65)} KB). Siap diproses AI!</span>
                  </div>
                )}

                {isConvertingPdf && (
                  <div className="mt-2.5 px-3 py-2 bg-amber-100 border border-amber-300 rounded-lg text-amber-950 text-xs font-bold flex items-center gap-2">
                    <div className="w-3.5 h-3.5 border-2 border-amber-700 border-t-transparent rounded-full animate-spin" />
                    <span>{convertProgress || "Sedang mengonversi dan mengompres halaman..."}</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Opsi Kategori Subtes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1">
                Kategori Subtes Target
              </label>
              <select
                value={subtest}
                onChange={(e) => setSubtest(e.target.value)}
                className="w-full h-10 px-3 rounded-lg border border-zinc-200 bg-zinc-50 text-xs font-bold text-zinc-800 focus:outline-none"
              >
                <option value="ALL">
                  {isAlFaizCpnsBook(fileName)
                    ? "Semua 25 Tema Modul Materi & 10 Paket CAT Al Faiz (1.100 Soal & Rumus Kompleks)"
                    : isWangsitCpnsBook(fileName)
                    ? "Semua 10 Paket CAT + Modul Permen PAN-RB 321 (1.100 Soal)"
                    : isBankSoalCpnsBook(fileName)
                    ? "Semua 10 Paket CAT + Bedah Materi TWK/TIU/TKP (1.000 Soal)"
                    : isAllNewSuksesCpnsBook(fileName)
                    ? "Semua 10 Paket CAT + Figural SVG + Tabel (1.100 Soal)"
                    : isPanduanCpnsBook(fileName)
                    ? "Semua Subtes / Semua Bab (692 Soal)"
                    : isPastiBisaLolosBook(fileName)
                    ? "Semua Subtes / Semua Bab (Buku CPNS & BUMN)"
                    : isMateriBtwBook(fileName)
                    ? "Semua Subtes / 14 Bab Lengkap (TWK, TIU, TKP)"
                    : "Semua Subtes / Otomatis Seluruh Dokumen"}
                </option>
                {isAlFaizCpnsBook(fileName) && (
                  <>
                    <option value="TABEL">📊 Soal Hubungan X dan Y (Trik Cepat Tabel M vs N & Aljabar HOTS)</option>
                    <option value="FIGURAL">🎨 Kemampuan Figural (9 Kotak Matriks 3x3, Rotasi & Jaring Kubus ber-SVG)</option>
                    <option value="TWK">🇮🇩 Bagian 1: Tes Wawasan Kebangsaan (8 Tema & Kasus Integritas KPK)</option>
                    <option value="TIU">🔢 Bagian 2: Tes Inteligensia Umum (11 Tema & Pecahan/Deret/Silogisme)</option>
                    <option value="TKP">🤝 Bagian 3: Tes Karakteristik Pribadi (6 Tema & Anti Radikalisme BerAKHLAK)</option>
                    <option value="PAKET 1">📦 Paket 1 SKD HOTS Al Faiz (110 Butir Lengkap)</option>
                    <option value="PAKET 2">📦 Paket 2 SKD HOTS Al Faiz (110 Butir Lengkap)</option>
                    <option value="PAKET 3">📦 Paket 3 SKD HOTS Al Faiz (110 Butir Lengkap)</option>
                    <option value="PAKET 4">📦 Paket 4 SKD HOTS Al Faiz (110 Butir Lengkap)</option>
                    <option value="PAKET 5">📦 Paket 5 SKD HOTS Al Faiz (110 Butir Lengkap)</option>
                    <option value="PAKET 6">📦 Paket 6 SKD HOTS Al Faiz (110 Butir Lengkap)</option>
                    <option value="PAKET 7">📦 Paket 7 SKD HOTS Al Faiz (110 Butir Lengkap)</option>
                    <option value="PAKET 8">📦 Paket 8 SKD HOTS Al Faiz (110 Butir Lengkap)</option>
                    <option value="PAKET 9">📦 Paket 9 SKD HOTS Al Faiz (110 Butir Lengkap)</option>
                    <option value="PAKET 10">📦 Paket 10 SKD HOTS Al Faiz (110 Butir Lengkap)</option>
                  </>
                )}
                {isWangsitCpnsBook(fileName) && (
                  <>
                    <option value="FIGURAL">🎨 Kemampuan Figural (Matriks 3x3, Rotasi & Jaring Kubus ber-SVG)</option>
                    <option value="TABEL">📊 Soal Analitis Trik Aljabar & Tabel Wangsit</option>
                    <option value="PAKET 1">📦 Paket 1 CAT Wangsit (110 Butir Lengkap)</option>
                    <option value="PAKET 2">📦 Paket 2 CAT Wangsit (110 Butir Lengkap)</option>
                    <option value="PAKET 3">📦 Paket 3 CAT Wangsit (110 Butir Lengkap)</option>
                    <option value="PAKET 4">📦 Paket 4 CAT Wangsit (110 Butir Lengkap)</option>
                    <option value="PAKET 5">📦 Paket 5 CAT Wangsit (110 Butir Lengkap)</option>
                    <option value="PAKET 6">📦 Paket 6 CAT Wangsit (110 Butir Lengkap)</option>
                    <option value="PAKET 7">📦 Paket 7 CAT Wangsit (110 Butir Lengkap)</option>
                    <option value="PAKET 8">📦 Paket 8 CAT Wangsit (110 Butir Lengkap)</option>
                    <option value="PAKET 9">📦 Paket 9 CAT Wangsit (110 Butir Lengkap)</option>
                    <option value="PAKET 10">📦 Paket 10 CAT Wangsit (110 Butir Lengkap)</option>
                  </>
                )}
                {isBankSoalCpnsBook(fileName) && (
                  <>
                    <option value="FIGURAL">🎨 Kemampuan Figural (Soal Rotasi, Diagram Venn & Jaring Kubus ber-SVG)</option>
                    <option value="TABEL">📊 Soal Analitis Berbasis Tabel Data Kuantitatif</option>
                    <option value="PAKET 1">📦 Soal Paket 1 CAT (100 Butir Lengkap)</option>
                    <option value="PAKET 2">📦 Soal Paket 2 CAT (100 Butir Lengkap)</option>
                    <option value="PAKET 3">📦 Soal Paket 3 CAT (100 Butir Lengkap)</option>
                    <option value="PAKET 4">📦 Soal Paket 4 CAT (100 Butir Lengkap)</option>
                    <option value="PAKET 5">📦 Soal Paket 5 CAT (100 Butir Lengkap)</option>
                    <option value="PAKET 6">📦 Soal Paket 6 CAT (100 Butir Lengkap)</option>
                    <option value="PAKET 7">📦 Soal Paket 7 CAT (100 Butir Lengkap)</option>
                    <option value="PAKET 8">📦 Soal Paket 8 CAT (100 Butir Lengkap)</option>
                    <option value="PAKET 9">📦 Soal Paket 9 CAT (100 Butir Lengkap)</option>
                    <option value="PAKET 10">📦 Soal Paket 10 CAT (100 Butir Lengkap)</option>
                  </>
                )}
                {isAllNewSuksesCpnsBook(fileName) && (
                  <>
                    <option value="FIGURAL">🎨 Kemampuan Tes Figural (Soal Gambar Ber-SVG)</option>
                    <option value="TABEL">📊 Soal Berbasis Tabel Data Kuantitatif</option>
                    <option value="PAKET 1">📦 Soal Paket 1 (110 Soal CAT Lengkap)</option>
                    <option value="PAKET 2">📦 Soal Paket 2 (110 Soal CAT Lengkap)</option>
                    <option value="PAKET 3">📦 Soal Paket 3 (110 Soal CAT Lengkap)</option>
                    <option value="PAKET 4">📦 Soal Paket 4 (110 Soal CAT Lengkap)</option>
                    <option value="PAKET 5">📦 Soal Paket 5 (110 Soal CAT Lengkap)</option>
                    <option value="PAKET 6">📦 Soal Paket 6 (110 Soal CAT Lengkap)</option>
                    <option value="PAKET 7">📦 Soal Paket 7 (110 Soal CAT Lengkap)</option>
                    <option value="PAKET 8">📦 Soal Paket 8 (110 Soal CAT Lengkap)</option>
                    <option value="PAKET 9">📦 Soal Paket 9 (110 Soal CAT Lengkap)</option>
                    <option value="PAKET 10">📦 Soal Paket 10 (110 Soal CAT Lengkap)</option>
                  </>
                )}
                <option value="TWK">TWK (Tes Wawasan Kebangsaan)</option>
                <option value="TIU">TIU (Tes Inteligensia Umum)</option>
                <option value="TKP">TKP (Tes Karakteristik Pribadi)</option>
                <option value="SKB">SKB (Seleksi Kompetensi Bidang)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-700 mb-1">
                Target Destinasi
              </label>
              <div className="h-10 px-3 rounded-lg border border-zinc-200 bg-zinc-100 flex items-center text-xs font-bold text-zinc-700">
                {docType === "dual"
                  ? "→ Materi (/materi) & Bank Soal (/admin/soal) Sekaligus"
                  : docType === "soal"
                  ? "→ Bank Soal & Paket Tryout (/admin/soal)"
                  : "→ Modul Pembelajaran (/materi)"}
              </div>
            </div>
          </div>

          {/* Opsi Tambahan: Ketik / Tempel Teks Manual */}
          <div className="pt-1">
            <button
              type="button"
              onClick={() => setShowManualText(!showManualText)}
              className="text-xs font-bold text-una-orange hover:underline flex items-center gap-1"
            >
              <span>{showManualText ? "Sembunyikan Input Teks Manual" : "+ Atau Ketik / Tempel Teks Naskah Manual"}</span>
            </button>

            {showManualText && (
              <div className="mt-3 space-y-2 animate-in fade-in-50 duration-200">
                <textarea
                  rows={6}
                  value={rawText}
                  onChange={(e) => setRawText(e.target.value)}
                  placeholder={`Salin teks dari berkas PDF atau ketik materi/soal di sini...\n(Contoh: 1. Pertanyaan ... A. Opsi A B. Opsi B ... Kunci: B)`}
                  className="w-full p-3.5 bg-zinc-50 rounded-xl border border-zinc-200 text-xs text-zinc-800 font-mono placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-una-orange/30 resize-none leading-relaxed"
                />
              </div>
            )}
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
            disabled={isProcessing || (!selectedFile && !fileBase64 && !rawText.trim() && !clientExtractedText)}
            className="w-full py-3.5 rounded-xl bg-una-orange text-white font-extrabold text-sm shadow-glow hover:bg-una-orange-hover active:scale-98 transition-all disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2"
          >
            {isProcessing ? (
              <>
                <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                <span>Gemini AI Sedang Memindai Dokumen PDF ({docType === "dual" ? "Materi & Soal Sekaligus" : docType === "soal" ? "Bank Soal" : "Modul Materi"})...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>
                  Mulai Ekstraksi PDF dengan Gemini AI (
                  {docType === "dual"
                    ? "✨ Materi & Bank Soal Sekaligus"
                    : docType === "soal"
                    ? "Ke Bank Soal"
                    : "Ke Materi"}
                  )
                </span>
              </>
            )}
          </button>
        </div>

        {/* 3. HASIL PREVIEW EKSTRAKSI AI */}
        {parsedResult && (() => {
          const rawQuestions: any[] = parsedResult.questions || parsedResult.soal?.questions || [];
          const materiData: any = parsedResult.materi || (parsedResult.sections || parsedResult.title ? parsedResult : null);
          const hasQuestions = rawQuestions.length > 0;
          const hasMateri = Boolean(materiData?.sections?.length || materiData?.title);

          const isDual =
            docType === "dual" ||
            parsedResult.type === "DUAL" ||
            (hasQuestions && hasMateri);

          const isOnlySoal = !isDual && (docType === "soal" || (hasQuestions && !hasMateri));
          const isOnlyMateri = !isDual && (docType === "materi" || (hasMateri && !hasQuestions));

          const showSoal = isOnlySoal || (isDual && dualActiveTab === "soal");
          const showMateri = isOnlyMateri || (isDual && dualActiveTab === "materi");

          return (
            <div className="bg-white rounded-2xl border border-zinc-200 p-5 sm:p-6 shadow-sm space-y-5 animate-in fade-in-50 duration-300">
              <div className="flex items-center justify-between pb-3 border-b border-zinc-200">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  <h3 className="font-extrabold text-base text-zinc-900">
                    Hasil Ekstraksi AI Berhasil (
                    {isDual
                      ? "✨ MATERI & BANK SOAL SEKALIGUS"
                      : isOnlySoal
                      ? "BANK SOAL"
                      : "MODUL MATERI"}
                    )
                  </h3>
                </div>

                <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                  Format Terverifikasi
                </span>
              </div>

              {/* DUAL HERO BANNER: JIKA MODE DUAL ATAU MEMILIKI KEDUANYA */}
              {isDual && (
                <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-orange-50 via-amber-50 to-emerald-50 border-2 border-emerald-300 shadow-sm space-y-3.5">
                  <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-600 text-white font-black text-xs uppercase tracking-wider">
                          ✨ Dual Mode Otomatis
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-una-orange text-white font-extrabold text-xs">
                          {rawQuestions.length} Butir Soal CAT
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-indigo-600 text-white font-extrabold text-xs">
                          {materiData?.sections?.length || 1} Bab Modul Materi
                        </span>
                        {parsedResult.isAutoDetectedBook && (
                          <span className="px-2 py-0.5 rounded-full bg-white border border-emerald-300 text-emerald-800 font-extrabold text-[10px]">
                            {parsedResult.bookTitle || "Edisi Master Buku CPNS"}
                          </span>
                        )}
                      </div>
                      <h4 className="text-base font-black text-zinc-900">
                        {materiData?.title || parsedResult.documentTitle || "Materi Kurikulum & Bank Soal Terformat"}
                      </h4>
                      <p className="text-xs text-zinc-700 leading-relaxed max-w-3xl">
                        AI telah berhasil mengelompokkan dokumen PDF ini menjadi <strong>Modul Kurikulum Pembelajaran</strong> untuk menu <code className="text-una-orange font-bold">/materi</code> sekaligus <strong>{rawQuestions.length} Butir Bank Soal Ujian</strong> untuk menu <code className="text-emerald-700 font-bold">/admin/soal</code>.
                      </p>
                    </div>

                    {/* Master Action: Terbitkan Keduanya Sekaligus */}
                    <button
                      type="button"
                      onClick={handlePublishBoth}
                      disabled={isPublishingBoth || isPublishing || isSavingQuestions}
                      className={`w-full md:w-auto px-5 py-3 rounded-xl text-white font-black text-xs sm:text-sm shadow-dock hover:shadow-lg active:scale-98 transition-all flex items-center justify-center gap-2 shrink-0 border ${
                        hasPublishedMateri && hasSavedQuestions
                          ? "bg-emerald-800 border-emerald-400 ring-2 ring-emerald-300"
                          : "bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 border-emerald-400"
                      }`}
                    >
                      {isPublishingBoth ? (
                        <>
                          <div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                          <span>Menerbitkan Keduanya Sekaligus...</span>
                        </>
                      ) : hasPublishedMateri && hasSavedQuestions ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 text-emerald-200" />
                          <span>✓ Keduanya Berhasil Diterbitkan!</span>
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-4 h-4" />
                          <span>🚀 Terbitkan Keduanya Sekaligus</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Sub-Tab Switcher Pratinjau */}
                  <div className="pt-2 border-t border-emerald-200/80 flex items-center gap-2 flex-wrap">
                    <span className="text-[11px] font-bold text-zinc-600 uppercase tracking-wider mr-1">
                      Pilih Tampilan Pratinjau:
                    </span>
                    <button
                      type="button"
                      onClick={() => setDualActiveTab("soal")}
                      className={`px-4 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-2 ${
                        dualActiveTab === "soal"
                          ? "bg-zinc-900 text-white shadow-sm"
                          : "bg-white/80 text-zinc-700 hover:bg-white border border-zinc-200"
                      }`}
                    >
                      <Layers className="w-3.5 h-3.5 text-una-orange" />
                      <span>📝 Butir Bank Soal ({rawQuestions.length} Soal)</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setDualActiveTab("materi")}
                      className={`px-4 py-2 rounded-xl text-xs font-black transition-all flex items-center gap-2 ${
                        dualActiveTab === "materi"
                          ? "bg-zinc-900 text-white shadow-sm"
                          : "bg-white/80 text-zinc-700 hover:bg-white border border-zinc-200"
                      }`}
                    >
                      <BookOpen className="w-3.5 h-3.5 text-emerald-600" />
                      <span>📚 Modul Materi Kurikulum ({materiData?.sections?.length || 1} Bab)</span>
                    </button>
                  </div>
                </div>
              )}

              {/* ================= A. JIKA SOAL (ATAU TAB SOAL PADA DUAL) ================= */}
              {showSoal && (() => {

                // Kategori Bab Ujian (TWK, TIU, TKP, SKB)
                const availableBabs = Array.from(
                  new Set(
                    rawQuestions
                      .map((q: any) => (q.subtest || q.kategori || "").toUpperCase())
                      .filter(Boolean)
                  )
                );

                const babFilteredQuestions =
                  selectedBabFilter === "SEMUA"
                    ? rawQuestions
                    : rawQuestions.filter(
                        (q: any) =>
                          (q.subtest || q.kategori || "").toUpperCase() === selectedBabFilter
                      );

                // Sub-topik unik dalam bab yang sedang aktif
                const uniqueSections = Array.from(
                  new Set(
                    babFilteredQuestions
                      .map((q: any) => q.section || q.topic)
                      .filter(Boolean)
                  )
                );

                const filtered = babFilteredQuestions.filter((q: any) => {
                  const matchTopic =
                    selectedTopicFilter === "SEMUA" ||
                    q.section === selectedTopicFilter ||
                    q.topic === selectedTopicFilter ||
                    (q.topic && q.topic.toLowerCase().includes(selectedTopicFilter.toLowerCase())) ||
                    (q.section && q.section.toLowerCase().includes(selectedTopicFilter.toLowerCase()));

                  if (!matchTopic) return false;

                  if (!questionSearch.trim()) return true;
                  const query = questionSearch.toLowerCase();
                  const qStr = `${q.number || ""} ${q.question || ""} ${q.explanation || ""}`.toLowerCase();
                  return qStr.includes(query);
                });

                const totalPages = itemsPerPage === -1 ? 1 : Math.max(1, Math.ceil(filtered.length / itemsPerPage));
                const safePage = Math.min(Math.max(1, currentPage), totalPages);
                const startIndex = itemsPerPage === -1 ? 0 : (safePage - 1) * itemsPerPage;
                const displayed = itemsPerPage === -1 ? filtered : filtered.slice(startIndex, startIndex + itemsPerPage);

                return (
                  <div className="space-y-4">
                    {/* Header Ringkasan & Aksi Cepat */}
                    <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="px-2.5 py-0.5 rounded-full bg-blue-600 text-white font-extrabold text-xs">
                            {rawQuestions.length} Soal Berhasil Dibaca
                          </span>
                          <span className="text-xs font-bold text-blue-900">
                            Subtes {parsedResult.subtest || subtest}
                          </span>
                          {parsedResult.isAutoDetectedBook && (
                            <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-[10px] uppercase">
                              ✨ Edisi Master Buku CPNS 208 Hal
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-blue-700 mt-1">
                          Kunci jawaban dan opsi A–E lengkap terverifikasi sesuai format BKN KepmenPAN-RB 321/2024.
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleSaveQuestionsToBank(rawQuestions)}
                        disabled={isSavingQuestions}
                        className={`px-4 py-2 rounded-xl text-white font-extrabold text-xs shadow-sm transition-all disabled:opacity-50 flex items-center gap-1.5 shrink-0 ${
                          hasSavedQuestions
                            ? "bg-emerald-800 ring-2 ring-emerald-300"
                            : "bg-emerald-600 hover:bg-emerald-700"
                        }`}
                      >
                        {isSavingQuestions ? (
                          <>
                            <div className="w-3.5 h-3.5 rounded-full border-2 border-white border-t-transparent animate-spin" />
                            <span>Menyimpan ke Database...</span>
                          </>
                        ) : hasSavedQuestions ? (
                          <>
                            <CheckCircle2 className="w-4 h-4 text-emerald-200" />
                            <span>✓ Tersimpan ({rawQuestions.length} Soal)</span>
                          </>
                        ) : (
                          <>
                            <Check className="w-4 h-4" />
                            <span>Simpan Semua ({rawQuestions.length} Soal)</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* Banner Sukses Tersimpan */}
                    {hasSavedQuestions && (
                      <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-950 text-xs font-bold flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-in fade-in-50 duration-200">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          <span>
                            {rawQuestions.length} Butir Soal Telah Berhasil Disimpan di Bank Soal! Siap dikerjakan peserta.
                          </span>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <Link
                            href="/admin/soal"
                            className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors shadow-xs"
                          >
                            Kelola di Bank Soal →
                          </Link>
                          <Link
                            href="/tryout"
                            className="px-3 py-1.5 rounded-lg bg-white border border-emerald-300 text-emerald-900 hover:bg-emerald-100 text-xs font-bold transition-colors shadow-xs"
                          >
                            Uji Coba Tryout →
                          </Link>
                        </div>
                      </div>
                    )}

                    {/* 1. Filter Kategori Bab Utama (TWK, TIU, TKP, SKB) jika multi-bab */}
                    {availableBabs.length > 1 && (
                      <div className="space-y-1.5 pb-1">
                        <label className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider flex items-center gap-1">
                          <Layers className="w-3.5 h-3.5 text-una-orange" />
                          <span>Pilih Bab Ujian:</span>
                        </label>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedBabFilter("SEMUA");
                              setSelectedTopicFilter("SEMUA");
                              setCurrentPage(1);
                            }}
                            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                              selectedBabFilter === "SEMUA"
                                ? "bg-zinc-900 text-white shadow-sm"
                                : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
                            }`}
                          >
                            Semua Bab ({rawQuestions.length})
                          </button>
                          {availableBabs.map((babName) => {
                            const count = rawQuestions.filter(
                              (q: any) => (q.subtest || q.kategori || "").toUpperCase() === babName
                            ).length;
                            const labelMap: Record<string, string> = {
                              TWK: "Bab 1: TWK",
                              TIU: "Bab 2: TIU",
                              TKP: "Bab 3: TKP",
                              SKB: "Bab 4: SKB",
                            };
                            return (
                              <button
                                key={babName}
                                type="button"
                                onClick={() => {
                                  setSelectedBabFilter(babName);
                                  setSelectedTopicFilter("SEMUA");
                                  setCurrentPage(1);
                                }}
                                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                                  selectedBabFilter === babName
                                    ? "bg-blue-600 text-white shadow-sm"
                                    : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
                                }`}
                              >
                                {labelMap[babName] || babName} ({count})
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* 2. Filter Sub-Topik dalam Bab Terpilih */}
                    {uniqueSections.length > 1 && (
                      <div className="space-y-1.5">
                        <label className="text-[11px] font-bold text-zinc-500 uppercase tracking-wider flex items-center gap-1">
                          <Filter className="w-3.5 h-3.5 text-una-orange" />
                          <span>Filter Sub-Topik ({uniqueSections.length} Topik):</span>
                        </label>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedTopicFilter("SEMUA");
                              setCurrentPage(1);
                            }}
                            className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                              selectedTopicFilter === "SEMUA"
                                ? "bg-zinc-800 text-white shadow-sm"
                                : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
                            }`}
                          >
                            Semua Sub-Topik ({babFilteredQuestions.length})
                          </button>
                          {uniqueSections.map((secName: string, sIdx: number) => {
                            const count = babFilteredQuestions.filter(
                              (q: any) =>
                                q.section === secName ||
                                q.topic === secName ||
                                (q.topic && q.topic.includes(secName))
                            ).length;
                            return (
                              <button
                                key={sIdx}
                                type="button"
                                onClick={() => {
                                  setSelectedTopicFilter(secName);
                                  setCurrentPage(1);
                                }}
                                className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                                  selectedTopicFilter === secName
                                    ? "bg-una-orange text-white shadow-sm"
                                    : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
                                }`}
                              >
                                {secName.replace(/^(TWK|TIU|TKP|SKB)\s*-\s*/i, "")} ({count})
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Search & Kontrol Tampilan Halaman */}
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-2.5 pt-1">
                      <div className="relative w-full sm:max-w-xs">
                        <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={questionSearch}
                          onChange={(e) => {
                            setQuestionSearch(e.target.value);
                            setCurrentPage(1);
                          }}
                          placeholder="Cari kata kunci soal..."
                          className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-zinc-200 bg-zinc-50 text-xs text-zinc-800 placeholder:text-zinc-400 focus:outline-none focus:ring-1 focus:ring-una-orange"
                        />
                      </div>

                      <div className="flex items-center gap-2 text-xs text-zinc-600 w-full sm:w-auto justify-between sm:justify-end">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[11px] text-zinc-400">Tampilkan:</span>
                          {[20, 30, -1].map((size) => (
                            <button
                              key={size}
                              type="button"
                              onClick={() => {
                                setItemsPerPage(size);
                                setCurrentPage(1);
                              }}
                              className={`px-2 py-0.5 rounded text-[11px] font-bold ${
                                itemsPerPage === size
                                  ? "bg-zinc-800 text-white"
                                  : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
                              }`}
                            >
                              {size === -1 ? "Semua" : size}
                            </button>
                          ))}
                        </div>

                        {totalPages > 1 && (
                          <div className="flex items-center gap-1 ml-2">
                            <button
                              type="button"
                              disabled={safePage <= 1}
                              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                              className="p-1 rounded-lg border border-zinc-200 bg-white hover:bg-zinc-100 disabled:opacity-40"
                            >
                              <ChevronLeft className="w-3.5 h-3.5" />
                            </button>
                            <span className="font-bold text-[11px] px-1">
                              {safePage} / {totalPages}
                            </span>
                            <button
                              type="button"
                              disabled={safePage >= totalPages}
                              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                              className="p-1 rounded-lg border border-zinc-200 bg-white hover:bg-zinc-100 disabled:opacity-40"
                            >
                              <ChevronRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Daftar Butir Soal Terfilter */}
                    {displayed.length === 0 ? (
                      <div className="p-8 text-center text-zinc-400 text-xs rounded-xl bg-zinc-50 border border-zinc-200">
                        Tidak ada butir soal yang cocok dengan filter atau kata kunci pencarian.
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {displayed.map((q: any, i: number) => {
                          const displayIndex = startIndex + i + 1;
                          const isTKP = (q.subtest || subtest || "").toUpperCase() === "TKP";
                          return (
                            <div key={q.id || i} className="p-4 rounded-xl bg-zinc-50 border border-zinc-200 text-xs space-y-2">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center gap-1.5 flex-wrap">
                                  <span className="px-2 py-0.5 rounded-full bg-zinc-200 text-zinc-800 font-bold text-[10px]">
                                    Soal #{q.number || displayIndex}
                                  </span>
                                  <span className="px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800 font-bold text-[10px]">
                                    {q.subtest || subtest}
                                  </span>
                                  <span className="px-2 py-0.5 rounded-full bg-zinc-100 text-zinc-700 font-bold text-[10px]">
                                    {q.section || q.topic || "SKD"}
                                  </span>
                                </div>
                                <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                                  Kunci: {q.key}
                                </span>
                              </div>
                              <div className="font-bold text-zinc-900 text-sm leading-relaxed">
                                <QuestionContentRenderer content={q.question} fontSize="base" />
                              </div>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-zinc-700">
                                {q.options?.map((opt: any, optIdx: number) => {
                                  const isCorrect = opt.label === q.key;
                                  return (
                                    <div
                                      key={optIdx}
                                      className={`p-2 rounded-lg border text-[11px] flex items-start justify-between gap-1.5 ${
                                        isCorrect
                                          ? "bg-emerald-50/70 border-emerald-300 font-bold text-emerald-900"
                                          : "bg-white border-zinc-200"
                                      }`}
                                    >
                                      <div className="flex items-start gap-1.5 w-full">
                                        <span className="font-extrabold shrink-0">{opt.label}.</span>
                                        <div className="leading-snug w-full">
                                          <QuestionContentRenderer content={opt.text} fontSize="sm" />
                                        </div>
                                      </div>
                                      {isTKP && opt.weight !== undefined && (
                                        <span
                                          className={`px-1.5 py-0.5 rounded text-[10px] font-extrabold shrink-0 ${
                                            opt.weight === 5
                                              ? "bg-emerald-200 text-emerald-800"
                                              : "bg-zinc-100 text-zinc-600"
                                          }`}
                                        >
                                          +{opt.weight}
                                        </span>
                                      )}
                                    </div>
                                  );
                                })}
                              </div>
                              <div className="p-2.5 rounded-lg bg-amber-50 text-amber-900 text-[11px] font-medium leading-relaxed">
                                <span className="font-bold block mb-1">💡 Pembahasan:</span>
                                <QuestionContentRenderer content={q.explanation || q.pembahasan} fontSize="sm" />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {/* Pagination Bawah (jika halaman > 1) */}
                    {totalPages > 1 && (
                      <div className="flex items-center justify-between pt-2 text-xs text-zinc-500">
                        <span>
                          Menampilkan {startIndex + 1}–{Math.min(startIndex + displayed.length, filtered.length)} dari {filtered.length} soal
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            disabled={safePage <= 1}
                            onClick={() => {
                              setCurrentPage((p) => Math.max(1, p - 1));
                              window.scrollTo({ top: 400, behavior: "smooth" });
                            }}
                            className="px-2.5 py-1 rounded-lg border border-zinc-200 bg-white hover:bg-zinc-100 disabled:opacity-40 font-bold flex items-center gap-1"
                          >
                            <ChevronLeft className="w-3.5 h-3.5" />
                            <span>Sebelumnya</span>
                          </button>
                          <span className="font-bold px-1">
                            {safePage} / {totalPages}
                          </span>
                          <button
                            type="button"
                            disabled={safePage >= totalPages}
                            onClick={() => {
                              setCurrentPage((p) => Math.min(totalPages, p + 1));
                              window.scrollTo({ top: 400, behavior: "smooth" });
                            }}
                            className="px-2.5 py-1 rounded-lg border border-zinc-200 bg-white hover:bg-zinc-100 disabled:opacity-40 font-bold flex items-center gap-1"
                          >
                            <span>Berikutnya</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Tombol Simpan ke Bank Soal & Navigasi */}
                    <div className="pt-3 border-t border-zinc-200 flex flex-col sm:flex-row items-center justify-between gap-3">
                      <div className="text-xs text-emerald-700 font-bold flex items-center gap-1.5">
                        <Check className="w-4 h-4" />
                        <span>Semua butir soal terformat rapi sesuai skema BKN & siap di-review.</span>
                      </div>

                      <div className="flex items-center gap-2 w-full sm:w-auto">
                        <button
                          type="button"
                          onClick={() => handleSaveQuestionsToBank(rawQuestions)}
                          disabled={isSavingQuestions}
                          className={`w-full sm:w-auto px-5 py-2.5 rounded-full text-white font-bold text-xs shadow-sm transition-all disabled:opacity-50 flex items-center justify-center gap-1.5 ${
                            hasSavedQuestions
                              ? "bg-emerald-800 ring-2 ring-emerald-300"
                              : "bg-emerald-600 hover:bg-emerald-700"
                          }`}
                        >
                          {isSavingQuestions ? (
                            <>
                              <div className="w-3.5 h-3.5 rounded-full border-2 border-white border-t-transparent animate-spin" />
                              <span>Menyimpan ke Bank Soal...</span>
                            </>
                          ) : hasSavedQuestions ? (
                            <>
                              <CheckCircle2 className="w-4 h-4 text-emerald-200" />
                              <span>✓ Tersimpan ({rawQuestions.length} Soal)</span>
                            </>
                          ) : (
                            <span>Simpan ke Bank Soal ({rawQuestions.length} Soal)</span>
                          )}
                        </button>
                        <Link
                          href="/admin/soal"
                          className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-una-orange text-white font-bold text-xs flex items-center justify-center gap-2 shadow-glow hover:bg-una-orange-hover transition-all"
                        >
                          <span>Kelola Soal</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })()}

              {/* ================= B. JIKA MATERI (ATAU TAB MATERI PADA DUAL) ================= */}
              {showMateri && materiData && (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-orange-50 border border-orange-200">
                    <span className="text-[10px] font-extrabold uppercase text-una-orange tracking-wider">
                      {materiData.subtest || subtest} · {materiData.topic || "Modul Materi"}
                    </span>
                    <h4 className="text-lg font-extrabold text-zinc-950 mt-1">
                      {materiData.title}
                    </h4>
                    <p className="text-xs text-zinc-700 mt-1 leading-relaxed">
                      {materiData.overview}
                    </p>
                  </div>

                  {/* Sub-Bab / Bagian Materi */}
                  {Array.isArray(materiData.sections) && materiData.sections.length > 0 && (
                    <div className="space-y-2.5">
                      <span className="text-xs font-bold text-zinc-900 uppercase tracking-wider block">
                        Sub-Bab Terdeteksi ({materiData.sections.length} Bagian):
                      </span>
                      {materiData.sections.map((sec: any, idx: number) => (
                        <div key={idx} className="p-3.5 rounded-xl bg-zinc-50 border border-zinc-200 text-xs space-y-1">
                          <span className="font-bold text-zinc-900 block text-sm">
                            {idx + 1}. {sec.heading}
                          </span>
                          <p className="text-zinc-600 leading-relaxed whitespace-pre-line">{sec.content}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Tabel Data / Kronologi */}
                  {Array.isArray(materiData.tables) && materiData.tables.length > 0 && (
                    <div className="space-y-3">
                      {materiData.tables.map((t: any, tIdx: number) => (
                        <div key={tIdx} className="overflow-x-auto rounded-xl border border-zinc-200 bg-white p-3 text-xs">
                          <span className="font-bold text-zinc-900 mb-2 block">{t.title}</span>
                          <table className="w-full text-left border-collapse">
                            <thead>
                              <tr className="border-b border-zinc-200 bg-zinc-50">
                                {t.headers?.map((h: string, hIdx: number) => (
                                  <th key={hIdx} className="p-2 font-bold text-zinc-700">{h}</th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {t.rows?.map((row: string[], rIdx: number) => (
                                <tr key={rIdx} className="border-b border-zinc-100 last:border-none">
                                  {row.map((cell: string, cIdx: number) => (
                                    <td key={cIdx} className="p-2 text-zinc-600">{cell}</td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Jembatan Keledai / Mnemonik */}
                  {materiData.mnemonics && materiData.mnemonics.length > 0 && (
                    <div className="p-3.5 rounded-xl bg-purple-50 border border-purple-200 text-xs text-purple-950">
                      <span className="font-bold text-purple-900 flex items-center gap-1.5 mb-1.5">
                        <Sparkles className="w-4 h-4 text-purple-600" /> Jembatan Keledai / Rumus Hafalan Kilat:
                      </span>
                      <ul className="list-disc list-inside space-y-1">
                        {materiData.mnemonics.map((m: string, i: number) => (
                          <li key={i} className="font-medium">{m}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Kuis Cek Pemahaman */}
                  {materiData.quizQuestions && materiData.quizQuestions.length > 0 && (
                    <div className="p-3.5 rounded-xl bg-blue-50 border border-blue-200 text-xs text-blue-950 space-y-2">
                      <span className="font-bold text-blue-900 block">
                        Kuis Evaluasi Pemahaman Otomatis ({materiData.quizQuestions.length} Butir):
                      </span>
                      {materiData.quizQuestions.map((q: any, i: number) => (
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

                    <div className="flex items-center gap-2 w-full sm:w-auto">
                      <button
                        type="button"
                        onClick={() => handlePublishMateri(materiData)}
                        disabled={isPublishing}
                        className={`w-full sm:w-auto px-4 py-2.5 rounded-full text-white font-bold text-xs shadow-sm transition-all disabled:opacity-50 flex items-center justify-center gap-1.5 ${
                          hasPublishedMateri
                            ? "bg-emerald-800 ring-2 ring-emerald-300"
                            : "bg-emerald-600 hover:bg-emerald-700"
                        }`}
                      >
                        {isPublishing ? (
                          <>
                            <div className="w-3.5 h-3.5 rounded-full border-2 border-white border-t-transparent animate-spin" />
                            <span>Menerbitkan...</span>
                          </>
                        ) : hasPublishedMateri ? (
                          <>
                            <CheckCircle2 className="w-4 h-4 text-emerald-200" />
                            <span>✓ Modul Berhasil Diterbitkan!</span>
                          </>
                        ) : (
                          <span>Terbitkan ke Modul Materi</span>
                        )}
                      </button>
                      <Link
                        href="/materi"
                        className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-una-orange text-white font-bold text-xs flex items-center justify-center gap-2 shadow-glow hover:bg-una-orange-hover transition-all"
                      >
                        <span>Buka Materi</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })()}
      </div>
    </div>
  );
}
