/**
 * DATASET RESMI BUKU PANDUAN LOLOS TES CPNS SISTEM CAT (EDISI TERUPDATE - BIP GRAMEDIA)
 * 208 Halaman, Penulis: Dwi Shanty Proboningrum, S.Pd., S.Psi. & Mohammad Jauhar, S.Pd.
 * 
 * Total: 692 Butir Soal Terverifikasi:
 * - BAB 1: TWK (345 Soal, 9 Sub-Topik)
 * - BAB 2: TIU (154 Soal, 13 Sub-Topik)
 * - BAB 3: TKP (103 Soal, 11 Sub-Topik)
 * - BAB 4: SKB (90 Soal, 9 Formasi Jabatan)
 */

export interface PanduanOption {
  label: string;
  text: string;
  weight: number;
}

export interface PanduanQuestion {
  id: string;
  number: number;
  sectionNumber: number;
  subtest: "TWK" | "TIU" | "TKP" | "SKB";
  topic: string;
  section: string;
  question: string;
  options: PanduanOption[];
  answer: string;
  key: string;
  explanation: string;
  kategori: string;
  subkategori: string;
  kunci: string;
  pembahasan: string;
}

export const PANDUAN_CPNS_STATS = {
  "total": 692,
  "twk": 345,
  "tiu": 154,
  "tkp": 103,
  "skb": 90,
  "sectionsCount": 42
};

export const PANDUAN_CPNS_QUESTIONS: PanduanQuestion[] = [
  {
    "id": "cpns-bip-twk-pancasila-1-1",
    "number": 1,
    "sectionNumber": 1,
    "subtest": "TWK",
    "topic": "Pancasila",
    "section": "BAB 1: TWK - Pancasila",
    "question": "Dalam kehidupan bernegara, Pancasila berperan sebagai...",
    "options": [
      {
        "label": "A",
        "text": "Dasar negara",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Dasar kenegaraan",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Dasar beragama",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Dasar ketatanegaraan",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pancasila",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pancasila-2-2",
    "number": 2,
    "sectionNumber": 2,
    "subtest": "TWK",
    "topic": "Pancasila",
    "section": "BAB 1: TWK - Pancasila",
    "question": "Rumusan Pancasila yang resmi terdapat dalam...",
    "options": [
      {
        "label": "A",
        "text": "Pidato Bung Karno",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Proklamasi 17 Agustus 1945",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Pembukaan UUD 1945",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Piagam Jakarta",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pancasila",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pancasila-3-3",
    "number": 3,
    "sectionNumber": 3,
    "subtest": "TWK",
    "topic": "Pancasila",
    "section": "BAB 1: TWK - Pancasila",
    "question": "Dalam sumber tata hukum di Indonesia, Pancasila dijadikan sebagai...",
    "options": [
      {
        "label": "A",
        "text": "Sumber dari segala sumber hukum",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Hukum tertinggi di Indonesia",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Hukum tertulis tertinggi di Indonesia",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Setingkat dengan UUD 1945",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pancasila",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pancasila-4-4",
    "number": 4,
    "sectionNumber": 4,
    "subtest": "TWK",
    "topic": "Pancasila",
    "section": "BAB 1: TWK - Pancasila",
    "question": "Pancasila bagi bangsa Indonesia merupakan:",
    "options": [
      {
        "label": "A",
        "text": "Pandangan hidup",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Falsafah dan dasar negara",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Sumber hukum",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Semua benar",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pancasila",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pancasila-5-5",
    "number": 5,
    "sectionNumber": 5,
    "subtest": "TWK",
    "topic": "Pancasila",
    "section": "BAB 1: TWK - Pancasila",
    "question": "Tata cara mengucapkan Pancasila pada upacara-upacara resmi ditetapkan pada :",
    "options": [
      {
        "label": "A",
        "text": "TAP MPR RI No.II/MPR/1978",
        "weight": 0
      },
      {
        "label": "B",
        "text": "INPRES No.12 Tahun 1968",
        "weight": 0
      },
      {
        "label": "C",
        "text": "UU No.5 Tahun 1985",
        "weight": 0
      },
      {
        "label": "D",
        "text": "TAP MPR No.I/MPR/1983",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pancasila",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pancasila-6-6",
    "number": 6,
    "sectionNumber": 6,
    "subtest": "TWK",
    "topic": "Pancasila",
    "section": "BAB 1: TWK - Pancasila",
    "question": "Hubungan sosial yang selaras, serasi, seimbang antara individu dan masyarakat dijiwai oleh nilai-nilai Pancasila, yaitu:",
    "options": [
      {
        "label": "A",
        "text": "Sila kedua",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Sila ketiga",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Sila keempat",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Sila kelima",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pancasila",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pancasila-7-7",
    "number": 7,
    "sectionNumber": 7,
    "subtest": "TWK",
    "topic": "Pancasila",
    "section": "BAB 1: TWK - Pancasila",
    "question": "Bangsa Indonesia merasa dirinya sebagai bagian dari seluruh umat manusia, oleh karena itu dikembangkan sikap hormat-menghormati dan bekerja sama dengan bangsa lain. Hal ini adalah penjabaran",
    "options": [
      {
        "label": "A",
        "text": "Sila pertama",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Sila kedua",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Sila ketiga",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Sila kelima",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pancasila",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pancasila-8-8",
    "number": 8,
    "sectionNumber": 8,
    "subtest": "TWK",
    "topic": "Pancasila",
    "section": "BAB 1: TWK - Pancasila",
    "question": "Dengan dicabutnya ketetapan MPR RI No.11/MPR/1978 berarti:",
    "options": [
      {
        "label": "A",
        "text": "Bebas menafsirkan Pancasila",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Pancasila menjadi tidak bermakna",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Nilai-nilai dasar Pancasila tetap harus dilaksanakan",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Pancasila tinggal sejarah",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pancasila",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pancasila-9-9",
    "number": 9,
    "sectionNumber": 9,
    "subtest": "TWK",
    "topic": "Pancasila",
    "section": "BAB 1: TWK - Pancasila",
    "question": "Berdasarkan pengalaman sejarah, Pancasila sebagai dasar negara ternyata tetap tegak walaupun mengalami berbagai cobaan. Adapun kekuatannya terletak pada:",
    "options": [
      {
        "label": "A",
        "text": "Posisi negara yang terdiri dari pulau-pulau yang terpisah oleh laut",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Keyakinan bangsa Indonesia akan kebenaran Pancasila",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Pegawai Negeri Sipil yang menjaganya",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Kekuatan TNI",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pancasila",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pancasila-10-10",
    "number": 10,
    "sectionNumber": 10,
    "subtest": "TWK",
    "topic": "Pancasila",
    "section": "BAB 1: TWK - Pancasila",
    "question": "Pancasila yang benar dan perlu dihayati serta diamalkan adalah Pancasila yang rumusannya tercantum dalam...",
    "options": [
      {
        "label": "A",
        "text": "Pembukaan UUD 1945",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Konstitusi RIS",
        "weight": 0
      },
      {
        "label": "C",
        "text": "TAP MPR RI No.II/MPR/1978",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Buku Sutasoma",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pancasila",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pancasila-11-11",
    "number": 11,
    "sectionNumber": 11,
    "subtest": "TWK",
    "topic": "Pancasila",
    "section": "BAB 1: TWK - Pancasila",
    "question": "Pangkal tolak penghayatan dan pengamalan Pancasila adalah...",
    "options": [
      {
        "label": "A",
        "text": "Keamanan dan kemampuan mengadakan tuntutan dan kebutuhan masyarakat modern",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Kemauan dan kemampuan mengembangkan pertengkaran antar umat beragama",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Kemauan dan kemampuan manusia Indonesia dalam mengendalikan diri",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Kemauan dan kemampuan manusia Indonesia mengembangkan kebudayaan asing",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pancasila",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pancasila-12-12",
    "number": 12,
    "sectionNumber": 12,
    "subtest": "TWK",
    "topic": "Pancasila",
    "section": "BAB 1: TWK - Pancasila",
    "question": "Pedoman Penghayatan dan Pengamalan Pancasila ditetapkan pada tanggal...",
    "options": [
      {
        "label": "A",
        "text": "2 Maret 1978",
        "weight": 0
      },
      {
        "label": "B",
        "text": "4 Maret 1978",
        "weight": 0
      },
      {
        "label": "C",
        "text": "12 Maret 1978",
        "weight": 0
      },
      {
        "label": "D",
        "text": "22 Maret 1978",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pancasila",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pancasila-13-13",
    "number": 13,
    "sectionNumber": 13,
    "subtest": "TWK",
    "topic": "Pancasila",
    "section": "BAB 1: TWK - Pancasila",
    "question": "Dalam rangka membina rasa nasionalisme di kalangan masyarakat Indonesia hendaknya dilakukan dengan menghindari hal-hal di bawah ini, kecuali...",
    "options": [
      {
        "label": "A",
        "text": "Patriotisme",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Sukuisme",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Chauvinisme",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Ekstrimisme",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pancasila",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pancasila-14-14",
    "number": 14,
    "sectionNumber": 14,
    "subtest": "TWK",
    "topic": "Pancasila",
    "section": "BAB 1: TWK - Pancasila",
    "question": "Keseimbangan antara hak dan kewajiban mengandung pengertian bahwa:",
    "options": [
      {
        "label": "A",
        "text": "Mengatur batas hak asasi manusia",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Mengatur kepentingan bersama",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Sesuai dengan harkat dan martabat manusia",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Hak asasi manusia setiap manusia",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pancasila",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pancasila-15-15",
    "number": 15,
    "sectionNumber": 15,
    "subtest": "TWK",
    "topic": "Pancasila",
    "section": "BAB 1: TWK - Pancasila",
    "question": "Dalam mempertahankan kehidupan serta mengupayakan kehidupan yang lebih baik, manusia hidup bermasyarakat. Dalam hidup bermasyarakat tersebut perlu dijaga keserasian hubungan antar manusia dan ketertiban masyarakat itu sendiri. Untuk itu perlu sikap dan perbuatan...",
    "options": [
      {
        "label": "A",
        "text": "Menghormati hak-hak orang lain",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Semangat perjuangan yang tinggi",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Tekad yang bulat",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Pengendalian diri",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pancasila",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pancasila-16-16",
    "number": 16,
    "sectionNumber": 16,
    "subtest": "TWK",
    "topic": "Pancasila",
    "section": "BAB 1: TWK - Pancasila",
    "question": "Berani membela kebenaran dan keadilan adalah pedoman pengamalan untuk sila",
    "options": [
      {
        "label": "A",
        "text": "Sila pertama",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Sila kedua",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Sila ketiga",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Sila keempat",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pancasila",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pancasila-17-17",
    "number": 17,
    "sectionNumber": 17,
    "subtest": "TWK",
    "topic": "Pancasila",
    "section": "BAB 1: TWK - Pancasila",
    "question": "Pancasila sebagai Dasar Negara kita terdapat dalam pembukaan UUD 1945 yang ditetapkan pada tanggal...",
    "options": [
      {
        "label": "A",
        "text": "1 Juni 1945",
        "weight": 0
      },
      {
        "label": "B",
        "text": "22 Juni 1945",
        "weight": 0
      },
      {
        "label": "C",
        "text": "18 Agustus 1945",
        "weight": 5
      },
      {
        "label": "D",
        "text": "17 Agustus 1945",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pancasila",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pancasila-18-18",
    "number": 18,
    "sectionNumber": 18,
    "subtest": "TWK",
    "topic": "Pancasila",
    "section": "BAB 1: TWK - Pancasila",
    "question": "Pembahasan dasar Negara dikaji pada dua badan, yaitu BPUPKI dan PPKI. Panitia Persiapan Kemerdekaan Indonesia dibentuk pada:",
    "options": [
      {
        "label": "A",
        "text": "9 Agustus 1945",
        "weight": 5
      },
      {
        "label": "B",
        "text": "1 Juni 1945",
        "weight": 0
      },
      {
        "label": "C",
        "text": "17 Agustus 1845",
        "weight": 0
      },
      {
        "label": "D",
        "text": "18 Agustus 1945",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pancasila",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pancasila-19-19",
    "number": 19,
    "sectionNumber": 19,
    "subtest": "TWK",
    "topic": "Pancasila",
    "section": "BAB 1: TWK - Pancasila",
    "question": "Beribadah dan menganut suatu agama atau kepercayaan adalah merupakan asasi ..",
    "options": [
      {
        "label": "A",
        "text": "Pribadi",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Perlakuan dan perlindungan",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Politik",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Sosial budaya",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pancasila",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pancasila-20-20",
    "number": 20,
    "sectionNumber": 20,
    "subtest": "TWK",
    "topic": "Pancasila",
    "section": "BAB 1: TWK - Pancasila",
    "question": "Secara formal Pancasila disahkan sebagai dasar negara republik Indonesia pada tanggal:",
    "options": [
      {
        "label": "A",
        "text": "1 Juni 1945",
        "weight": 0
      },
      {
        "label": "B",
        "text": "17 Agustus 1945",
        "weight": 0
      },
      {
        "label": "C",
        "text": "18 Agustus 1945",
        "weight": 5
      },
      {
        "label": "D",
        "text": "20 Agustus 1945",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pancasila",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pancasila-21-21",
    "number": 21,
    "sectionNumber": 21,
    "subtest": "TWK",
    "topic": "Pancasila",
    "section": "BAB 1: TWK - Pancasila",
    "question": "Kekuasaan negara yang tertinggi berada di tangan...",
    "options": [
      {
        "label": "A",
        "text": "Presiden",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Presiden dan wakil presiden",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Dewan Perwakilan Rakyat",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Majelis Permusyawaratan Rakyat",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pancasila",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pancasila-22-22",
    "number": 22,
    "sectionNumber": 22,
    "subtest": "TWK",
    "topic": "Pancasila",
    "section": "BAB 1: TWK - Pancasila",
    "question": "Undang-undang Dasar 1945 dirancang oleh suatu badan yang dibentuk oleh bala tentara Jepang pada tahun 1945, yaitu...",
    "options": [
      {
        "label": "A",
        "text": "PPKI",
        "weight": 0
      },
      {
        "label": "B",
        "text": "DPR",
        "weight": 0
      },
      {
        "label": "C",
        "text": "BPUPKI",
        "weight": 5
      },
      {
        "label": "D",
        "text": "MPR",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pancasila",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pancasila-23-23",
    "number": 23,
    "sectionNumber": 23,
    "subtest": "TWK",
    "topic": "Pancasila",
    "section": "BAB 1: TWK - Pancasila",
    "question": "Landasan idiil negara kita adalah...",
    "options": [
      {
        "label": "A",
        "text": "UUD 1945",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Tap MPR",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Pancasila",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Proklamasi Kemerdekaan",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pancasila",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pancasila-24-24",
    "number": 24,
    "sectionNumber": 24,
    "subtest": "TWK",
    "topic": "Pancasila",
    "section": "BAB 1: TWK - Pancasila",
    "question": "Pancasila sebagai dasar negara digali dari nilai-nilai budaya dan agama bangsa Indonesia, dengan demikian Pancasila memenuhi syarat empat kausalitas, sebagai mana tercantum di bawah ini, kecuali causa ...",
    "options": [
      {
        "label": "A",
        "text": "Prima",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Materialis",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Formalis",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Efisien",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pancasila",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pancasila-25-25",
    "number": 25,
    "sectionNumber": 25,
    "subtest": "TWK",
    "topic": "Pancasila",
    "section": "BAB 1: TWK - Pancasila",
    "question": "Sebelum secara resmi disahkan pada 1945 sebagai dasar filsafat negara, unsur-unsur Pancasila telah dimiliki dan telah melekat pada bangsa Indonesia sebagai asas dalam adat-istiadat, kebudayaan dan religius yang terangkum pada...",
    "options": [
      {
        "label": "A",
        "text": "Ma Lima",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Sutasoma",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Tripakara",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Gotong royong",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pancasila",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pancasila-26-26",
    "number": 26,
    "sectionNumber": 26,
    "subtest": "TWK",
    "topic": "Pancasila",
    "section": "BAB 1: TWK - Pancasila",
    "question": "Bangsa Indonesia melakukan hubungan dan kerja sama yang baik dengan negara lain di dunia. Hal ini merupakan cerminan...",
    "options": [
      {
        "label": "A",
        "text": "Sila pertama",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Sila kedua",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Sila ketiga",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Sila keempat",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pancasila",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pancasila-27-27",
    "number": 27,
    "sectionNumber": 27,
    "subtest": "TWK",
    "topic": "Pancasila",
    "section": "BAB 1: TWK - Pancasila",
    "question": "Kondisi dinamik suatu bangsa berisi keuletan dan ketangguhan, yang mengandung kemampuan mengembangkan kekuatan nasional dalam menghadapi dan mengatasi segala tantangan, ancaman, hambatan serta gangguan baik yang datang dari luar maupun dari dalam yang langsung maupun tidak langsung membahayakan integritas, identitas, kelangsungan hidup bangsa dan negara serta perjuangan mengejar tujuan nasional, disebut dengan...",
    "options": [
      {
        "label": "A",
        "text": "Ketahanan nasional",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Keuletan nasional",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Integritas nasional",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Identitas nasional",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pancasila",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pancasila-28-28",
    "number": 28,
    "sectionNumber": 28,
    "subtest": "TWK",
    "topic": "Pancasila",
    "section": "BAB 1: TWK - Pancasila",
    "question": "Berikut ini merupakan asas pengembangan ketahanan nasional bangsa Indonesia, kecuali ....",
    "options": [
      {
        "label": "A",
        "text": "Kesejahteraan dan keamanan",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Memperkuat rasa keadilan",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Kekeluargaan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Mawas diri",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pancasila",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pancasila-29-29",
    "number": 29,
    "sectionNumber": 29,
    "subtest": "TWK",
    "topic": "Pancasila",
    "section": "BAB 1: TWK - Pancasila",
    "question": "Keseluruhan cara hidup masyarakat yang perwujudannya tampak pada tingkah laku para anggotanya disebut dengan...",
    "options": [
      {
        "label": "A",
        "text": "Kebudayaan",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Kepercayaan",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Ideologi",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Struktur sosial",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pancasila",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pancasila-30-30",
    "number": 30,
    "sectionNumber": 30,
    "subtest": "TWK",
    "topic": "Pancasila",
    "section": "BAB 1: TWK - Pancasila",
    "question": "Tujuan pembangunan nasional adalah mewujudkan suatu masyarakat adil dan makmur yang merata materiil dan spiritual berdasarkan...",
    "options": [
      {
        "label": "A",
        "text": "TAP MPR",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Keputusan presiden",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Pancasila dan UUD 1945",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Wilayah Indonesia",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pancasila",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pancasila-31-31",
    "number": 31,
    "sectionNumber": 31,
    "subtest": "TWK",
    "topic": "Pancasila",
    "section": "BAB 1: TWK - Pancasila",
    "question": "Pancasila sebagai way of life dalam kehidupan berbangsa, bernegara, dan bermasyarakat. Dalam hal ini, Pancasila memiliki makna sebagai...",
    "options": [
      {
        "label": "A",
        "text": "Karakteristik bangsa",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Kepribadian Bangsa",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Ciri-ciri warga negara",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Pedoman hidup",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Kristalisasi nilai",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pancasila",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pancasila-32-32",
    "number": 32,
    "sectionNumber": 32,
    "subtest": "TWK",
    "topic": "Pancasila",
    "section": "BAB 1: TWK - Pancasila",
    "question": "Perwujudan hak asasi manusia dalam kehidupan berbangsa dapat dilihat dalam bentuk...",
    "options": [
      {
        "label": "A",
        "text": "Menentukan kerja sama dengan dengan bangsa lain",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Menyatakan pendapat dan bernegosiasi",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Menentukan ketertiban lingkungan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Mengakui kebebasan beragama",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Menentukan sistem perekonomian",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pancasila",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pancasila-33-33",
    "number": 33,
    "sectionNumber": 33,
    "subtest": "TWK",
    "topic": "Pancasila",
    "section": "BAB 1: TWK - Pancasila",
    "question": "Konsekuensi dari hubungan kausal organis antara Pancasila, Pembukaan UUD 1945, dan Batang Tubuh UUD 1945 yang tidak dapat dipisahkan ialah...",
    "options": [
      {
        "label": "A",
        "text": "UUD harus merangkum sila-sila Pancasila",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Tiap unsur tersebut harus saling mengisi",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Tiap pasal tidak boleh saling bertentangan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Nilai Pancasila harus ada dalam tiap pasal",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Batang Tubuh merupakan penjelasan Pancasila",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pancasila",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pancasila-34-34",
    "number": 34,
    "sectionNumber": 34,
    "subtest": "TWK",
    "topic": "Pancasila",
    "section": "BAB 1: TWK - Pancasila",
    "question": "Mana yang terkandung dalam nilai patriotisme dalam kehidupan bangsa...",
    "options": [
      {
        "label": "A",
        "text": "Rela berkorban untuk kepentingan keluarga",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Selalu berjuang untuk kepentingan negara",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Mau meyumbangkan harta untuk masyarakat",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Selalu menentang pada negara penjajah",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Selalu mengupayakan persatuan bangsa",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pancasila",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pancasila-35-35",
    "number": 35,
    "sectionNumber": 35,
    "subtest": "TWK",
    "topic": "Pancasila",
    "section": "BAB 1: TWK - Pancasila",
    "question": "Karena nilai dasar Pancasila tetap tidak mengalami perubahan, maka Pancasila tergolong pada ideologi yang...",
    "options": [
      {
        "label": "A",
        "text": "Terbuka",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Kaku",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Progresif",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Kontemporer",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Inovatif",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pancasila",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pancasila-36-36",
    "number": 36,
    "sectionNumber": 36,
    "subtest": "TWK",
    "topic": "Pancasila",
    "section": "BAB 1: TWK - Pancasila",
    "question": "Pada amandemen keempat UUD 1945, pasal 29, telah disepakati...",
    "options": [
      {
        "label": "A",
        "text": "Adanya penambahan ayat",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Penjelasan lebih rinci",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Telah mengambil perubahan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Perubahan hanya pada ayat (1)",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Perubahan hanya pada ayat (2)",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pancasila",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pancasila-37-37",
    "number": 37,
    "sectionNumber": 37,
    "subtest": "TWK",
    "topic": "Pancasila",
    "section": "BAB 1: TWK - Pancasila",
    "question": "Contoh pelaksanaan politik luar negeri yang bebas dan aktif berdasarkan Pancasila adalah...",
    "options": [
      {
        "label": "A",
        "text": "Mengirim pasukan perdamaian ke wilayah konflik",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Ikut campur dan memihak salah satu blok",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Organisasi ekonomi yang Eropa sentris",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Menghimpun negara sepaham dan seideologi",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Memberikan bantuan senjata kepada negara yang bertikai",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pancasila",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pancasila-38-38",
    "number": 38,
    "sectionNumber": 38,
    "subtest": "TWK",
    "topic": "Pancasila",
    "section": "BAB 1: TWK - Pancasila",
    "question": "Dalam Pembukaan UUD 1945 tercantum tujuan negara, yaitu '...melindungi segenap bangsa Indonesia dan seluruh tumpah darah Indonesia...', hal ini menunjukkan bangsa Indonesia menganut sistem dalam arti...",
    "options": [
      {
        "label": "A",
        "text": "Negara hukum kesejahteraan",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Negara hukum dalam arti terbatas",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Negara sebagai penjaga malam",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Negara kepolisian dan jaksa",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Negara hukum demokrasi",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pancasila",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pancasila-39-39",
    "number": 39,
    "sectionNumber": 39,
    "subtest": "TWK",
    "topic": "Pancasila",
    "section": "BAB 1: TWK - Pancasila",
    "question": "Ir. Soekarno dalam sidang BPUPKI pertama, mengusulkan rumusan Pancasila, yaitu...",
    "options": [
      {
        "label": "A",
        "text": "Nasionalisme Internasional (Perikemanusiaan), Mufakat, Kesejahteraan Sosial dan Ketuhanan",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Nasionalisme, Ketuhanan Yang Maha Esa, Perikemanusiaan, Kebangsaan Indonesia, Mufakat, dan Kesejahteraan Sosial",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Kesejahteraan Sosial, Internasionalisme, Nasionalisme, Perikemanusiaan dan Ketuhanan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Internasionalisme, Nasionalisme, Mufakat, Demokrasi dan Ketuhanan",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Gotong-royong, Ketuhanan, Kerakyatan, Nasionalisme, dan Demokrasi",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pancasila",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pancasila-40-40",
    "number": 40,
    "sectionNumber": 40,
    "subtest": "TWK",
    "topic": "Pancasila",
    "section": "BAB 1: TWK - Pancasila",
    "question": "Pancasila tidak mengenal fasisme sebab fasisme bertitik tolak pada...",
    "options": [
      {
        "label": "A",
        "text": "Pemusatan kekuasaan pada beberapa orang",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Material modern dan individualism",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Mengutamakan individualisme radikal",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Memaksakan praktik liberalisme",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Pemusatan kekuasaan pada satu orang",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pancasila",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Pancasila pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-uud-1945-&-a-1-41",
    "number": 41,
    "sectionNumber": 1,
    "subtest": "TWK",
    "topic": "UUD 1945 & Amandemen",
    "section": "BAB 1: TWK - UUD 1945",
    "question": "Berapa kali UUD 1945 diamandemen...",
    "options": [
      {
        "label": "A",
        "text": "1 kali",
        "weight": 0
      },
      {
        "label": "B",
        "text": "2 kali",
        "weight": 0
      },
      {
        "label": "C",
        "text": "3 kali",
        "weight": 0
      },
      {
        "label": "D",
        "text": "4 kali",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "UUD 1945 & Amandemen",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-uud-1945-&-a-2-42",
    "number": 42,
    "sectionNumber": 2,
    "subtest": "TWK",
    "topic": "UUD 1945 & Amandemen",
    "section": "BAB 1: TWK - UUD 1945",
    "question": "Pasal berapa saja UUD 1945 pertama kali diamandemen...",
    "options": [
      {
        "label": "A",
        "text": "Pasal 5, 7, 9, 13, 14, 15, 17, 20, dan 21",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Pasal 5, 7, 9, 13, 14, 15, 17, 20, dan 22",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Pasal 5, 7, 9, 13, 14, 15, 17, 20, dan 23",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Pasal 5, 7, 9, 13, 14, 15, 17, 20, dan 24",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "UUD 1945 & Amandemen",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-uud-1945-&-a-3-43",
    "number": 43,
    "sectionNumber": 3,
    "subtest": "TWK",
    "topic": "UUD 1945 & Amandemen",
    "section": "BAB 1: TWK - UUD 1945",
    "question": "Pasal berapa saja UUD 1945 kedua kali diamandemen...",
    "options": [
      {
        "label": "A",
        "text": "Pasal 18, 19, 20, 22, 25, 26, 27, 28, 30, dan 35",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Pasal 18, 19, 20, 22, 25, 26, 27, 28, 30, dan 36",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Pasal 18, 19, 20, 22, 25, 26, 27, 28, 30, dan 37",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Pasal 18, 19, 20, 22, 25, 26, 27, 28, 30, dan 35",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "UUD 1945 & Amandemen",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-uud-1945-&-a-4-44",
    "number": 44,
    "sectionNumber": 4,
    "subtest": "TWK",
    "topic": "UUD 1945 & Amandemen",
    "section": "BAB 1: TWK - UUD 1945",
    "question": "Pasal berapa saja UUD 1945 ketiga kali diamandemen....",
    "options": [
      {
        "label": "A",
        "text": "Pasal 1, 3, 6, 11, 17, 23, dan 24",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Pasal 1, 3, 6, 11, 17, 23, dan 25",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Pasal 1, 3, 6, 11, 17, 23, dan 26",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Pasal 1, 3, 6, 11, 17, 23, dan 27",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "UUD 1945 & Amandemen",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-uud-1945-&-a-5-45",
    "number": 45,
    "sectionNumber": 5,
    "subtest": "TWK",
    "topic": "UUD 1945 & Amandemen",
    "section": "BAB 1: TWK - UUD 1945",
    "question": "Kapan amandemen pertama dilakukan...",
    "options": [
      {
        "label": "A",
        "text": "19 Oktober 1998",
        "weight": 0
      },
      {
        "label": "B",
        "text": "19 Oktober 1999",
        "weight": 5
      },
      {
        "label": "C",
        "text": "19 Oktober 2000",
        "weight": 0
      },
      {
        "label": "D",
        "text": "19 Oktober 2002",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "UUD 1945 & Amandemen",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-uud-1945-&-a-6-46",
    "number": 46,
    "sectionNumber": 6,
    "subtest": "TWK",
    "topic": "UUD 1945 & Amandemen",
    "section": "BAB 1: TWK - UUD 1945",
    "question": "Kapan amandemen kedua dilakukan...",
    "options": [
      {
        "label": "A",
        "text": "18 Agustus 2000",
        "weight": 5
      },
      {
        "label": "B",
        "text": "18 Agustus 2001",
        "weight": 0
      },
      {
        "label": "C",
        "text": "18 Agustus 2002",
        "weight": 0
      },
      {
        "label": "D",
        "text": "18 Agustus 2003",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "UUD 1945 & Amandemen",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-uud-1945-&-a-7-47",
    "number": 47,
    "sectionNumber": 7,
    "subtest": "TWK",
    "topic": "UUD 1945 & Amandemen",
    "section": "BAB 1: TWK - UUD 1945",
    "question": "Kapan amandemen ketiga dilakukan...",
    "options": [
      {
        "label": "A",
        "text": "9 November 2001",
        "weight": 5
      },
      {
        "label": "B",
        "text": "9 November 2002",
        "weight": 0
      },
      {
        "label": "C",
        "text": "9 November 2003",
        "weight": 0
      },
      {
        "label": "D",
        "text": "9 November 2004",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "UUD 1945 & Amandemen",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-uud-1945-&-a-8-48",
    "number": 48,
    "sectionNumber": 8,
    "subtest": "TWK",
    "topic": "UUD 1945 & Amandemen",
    "section": "BAB 1: TWK - UUD 1945",
    "question": "Kapan amandemen keempat dilakukan...",
    "options": [
      {
        "label": "A",
        "text": "11 Agustus 2001",
        "weight": 0
      },
      {
        "label": "B",
        "text": "11 Agustus 2002",
        "weight": 5
      },
      {
        "label": "C",
        "text": "11 Agustus 2003",
        "weight": 0
      },
      {
        "label": "D",
        "text": "11 Agustus 2004",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "UUD 1945 & Amandemen",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-uud-1945-&-a-9-49",
    "number": 49,
    "sectionNumber": 9,
    "subtest": "TWK",
    "topic": "UUD 1945 & Amandemen",
    "section": "BAB 1: TWK - UUD 1945",
    "question": "Pasal berapa UUD 1945 keempat kali di amandemen...",
    "options": [
      {
        "label": "A",
        "text": "Pasal 2, 6, 8, 11, 16, 23, 24, 29, 31, 32, 33, 34, dan 30",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Pasal 2, 6, 8, 11, 16, 23, 24, 29, 31, 32, 33, 34, dan 35",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Pasal 2, 6, 8, 11, 16, 23, 24, 29, 31, 32, 33, 34, dan 37",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Pasal 2, 6, 8, 11, 16, 23, 24, 29, 31, 32, 33, 34, dan 36",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "UUD 1945 & Amandemen",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-uud-1945-&-a-10-50",
    "number": 50,
    "sectionNumber": 10,
    "subtest": "TWK",
    "topic": "UUD 1945 & Amandemen",
    "section": "BAB 1: TWK - UUD 1945",
    "question": "Di bagian mana dalam UUD 1945, disebutkan tata cara pembentukan Mahkamah Konstitusi...",
    "options": [
      {
        "label": "A",
        "text": "Aturan Peralihan Pasal I",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Aturan Peralihan Pasal II",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Aturan Peralihan Pasal III",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Aturan Peralihan Pasal IV",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "UUD 1945 & Amandemen",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-uud-1945-&-a-11-51",
    "number": 51,
    "sectionNumber": 11,
    "subtest": "TWK",
    "topic": "UUD 1945 & Amandemen",
    "section": "BAB 1: TWK - UUD 1945",
    "question": "Apa dasar hukum pembentukan Mahkamah Konstitusi ...",
    "options": [
      {
        "label": "A",
        "text": "UU Nomor 21 tahun 2003",
        "weight": 0
      },
      {
        "label": "B",
        "text": "UU Nomor 22 tahun 2003",
        "weight": 0
      },
      {
        "label": "C",
        "text": "UU Nomor 23 tahun 2003",
        "weight": 0
      },
      {
        "label": "D",
        "text": "UU Nomor 24 tahun 2003",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "UUD 1945 & Amandemen",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-uud-1945-&-a-12-52",
    "number": 52,
    "sectionNumber": 12,
    "subtest": "TWK",
    "topic": "UUD 1945 & Amandemen",
    "section": "BAB 1: TWK - UUD 1945",
    "question": "Di bawah ini merupakan kewenangan dari Mahkamah Konstitusi, kecuali:",
    "options": [
      {
        "label": "A",
        "text": "menguji UU terhadap Undang-undang Dasar Negara RI tahun 1945",
        "weight": 0
      },
      {
        "label": "B",
        "text": "memutus sengketa kewenangan lembaga negara yang kewenangannya diberikan oleh Undang-Undang Dasar Negara RI tahun 1945",
        "weight": 0
      },
      {
        "label": "C",
        "text": "memutus pembubaran partai politik; dan memutus perselisihan tentang hasil pemilihan umum",
        "weight": 0
      },
      {
        "label": "D",
        "text": "memutus sengketa peradilan pidana dan perdata",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "UUD 1945 & Amandemen",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-uud-1945-&-a-13-53",
    "number": 53,
    "sectionNumber": 13,
    "subtest": "TWK",
    "topic": "UUD 1945 & Amandemen",
    "section": "BAB 1: TWK - UUD 1945",
    "question": "Yang dimaksud dengan alat bukti dalam UU No 24 tahun 2003 adalah...",
    "options": [
      {
        "label": "A",
        "text": "Surat atau tulisan",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Keterangan saksi",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Keterangan ahli",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Semua jawaban benar",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "UUD 1945 & Amandemen",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-uud-1945-&-a-14-54",
    "number": 54,
    "sectionNumber": 14,
    "subtest": "TWK",
    "topic": "UUD 1945 & Amandemen",
    "section": "BAB 1: TWK - UUD 1945",
    "question": "Macam dan harga mata uang ditetapkan dalam UUD 1945 pasal:",
    "options": [
      {
        "label": "A",
        "text": "23A",
        "weight": 0
      },
      {
        "label": "B",
        "text": "23B",
        "weight": 5
      },
      {
        "label": "C",
        "text": "23C",
        "weight": 0
      },
      {
        "label": "D",
        "text": "23D",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "UUD 1945 & Amandemen",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-uud-1945-&-a-15-55",
    "number": 55,
    "sectionNumber": 15,
    "subtest": "TWK",
    "topic": "UUD 1945 & Amandemen",
    "section": "BAB 1: TWK - UUD 1945",
    "question": "Menurut pasal 1 UUD 1945 amandemen, MPR tidak lagi melakukan sepenuhnya kedaulatan rakyat, karena ...",
    "options": [
      {
        "label": "A",
        "text": "Kedaulatan berada di tanga rakyat",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Kedaulatan sepenuhnya dilakukan melalui pilpres langsung",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Kedaulatan berada ditangan legeslatif dan presiden/wapres yang dilakukan melalui mekanisme pemilihan langsung",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Kedaulatan berada di tangan Mahkamah Konstitusi",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "UUD 1945 & Amandemen",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-uud-1945-&-a-16-56",
    "number": 56,
    "sectionNumber": 16,
    "subtest": "TWK",
    "topic": "UUD 1945 & Amandemen",
    "section": "BAB 1: TWK - UUD 1945",
    "question": "Setiap warga negara berhak mendapat pendidikan. Hal ini tercantum dalam UUD 1945 pasal...",
    "options": [
      {
        "label": "A",
        "text": "31 ayat 1",
        "weight": 5
      },
      {
        "label": "B",
        "text": "31 ayat 2",
        "weight": 0
      },
      {
        "label": "C",
        "text": "31 ayat 3",
        "weight": 0
      },
      {
        "label": "D",
        "text": "31 ayat 4",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "UUD 1945 & Amandemen",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-uud-1945-&-a-17-57",
    "number": 57,
    "sectionNumber": 17,
    "subtest": "TWK",
    "topic": "UUD 1945 & Amandemen",
    "section": "BAB 1: TWK - UUD 1945",
    "question": "Setiap warga negara wajib mengikuti pendidikan dasar dan pemerintah wajib membiayainya. Hal ini tercantum dalam UUD 1945 pasal...",
    "options": [
      {
        "label": "A",
        "text": "31 ayat 1",
        "weight": 0
      },
      {
        "label": "B",
        "text": "31 ayat 2",
        "weight": 5
      },
      {
        "label": "C",
        "text": "31 ayat 3",
        "weight": 0
      },
      {
        "label": "D",
        "text": "31 ayat 4",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "UUD 1945 & Amandemen",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-uud-1945-&-a-18-58",
    "number": 58,
    "sectionNumber": 18,
    "subtest": "TWK",
    "topic": "UUD 1945 & Amandemen",
    "section": "BAB 1: TWK - UUD 1945",
    "question": "Bunyi pasal 32 ayat 1 mengenai kebudayaan nasional Indonesia adalah...",
    "options": [
      {
        "label": "A",
        "text": "Setiap warga negara berhak mendapatkan pengetahuan kebudayaan Indonesia",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Negara Indonesia dilandasai oleh beragam budaya",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Negara memajukan kebudayaan nasional Indonesia di tengah peradaban dunia dengan menjamin kebebasan masyarakat dalam memeliharadan mengembangkan nilai-nilai budayanya",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Negara menghormati dan memelihara bahasa daerah sebagai kekayaan budaya nasional",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "UUD 1945 & Amandemen",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-uud-1945-&-a-19-59",
    "number": 59,
    "sectionNumber": 19,
    "subtest": "TWK",
    "topic": "UUD 1945 & Amandemen",
    "section": "BAB 1: TWK - UUD 1945",
    "question": "Dewan Perwakilan Rakyat memiliki fungsi legislasi, fungsi anggaran, dan fungsi pengawasan. Hal ini diatur dalam pasal ...",
    "options": [
      {
        "label": "A",
        "text": "20 A",
        "weight": 5
      },
      {
        "label": "B",
        "text": "20 B",
        "weight": 0
      },
      {
        "label": "C",
        "text": "20 C",
        "weight": 0
      },
      {
        "label": "D",
        "text": "20 D",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "UUD 1945 & Amandemen",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-uud-1945-&-a-20-60",
    "number": 60,
    "sectionNumber": 20,
    "subtest": "TWK",
    "topic": "UUD 1945 & Amandemen",
    "section": "BAB 1: TWK - UUD 1945",
    "question": "Berikut adalah hak-hak Dewan Perwakilan Rakyat, kecuali:",
    "options": [
      {
        "label": "A",
        "text": "Hak interplasi",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Hak angket",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Hak menyatakan pendapat",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Hak mosi tidak percaya",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "UUD 1945 & Amandemen",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-uud-1945-&-a-21-61",
    "number": 61,
    "sectionNumber": 21,
    "subtest": "TWK",
    "topic": "UUD 1945 & Amandemen",
    "section": "BAB 1: TWK - UUD 1945",
    "question": "Setiap orang berhak mengembangkan diri melalui pemenuhan kebutuhan dasarnya, berhak mendapatkan pendidikan dan memperoleh manfaat dari ilmu pengetahuan dan teknologi, seni dan budaya, demi meningkatkan kualitas hidupnya dan demi kesejahteraan umat manusia, aturan ini dimuat dalam UUD 1945 pasal...",
    "options": [
      {
        "label": "A",
        "text": "28 A",
        "weight": 0
      },
      {
        "label": "B",
        "text": "28 B",
        "weight": 0
      },
      {
        "label": "C",
        "text": "28 C",
        "weight": 5
      },
      {
        "label": "D",
        "text": "28 D",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "UUD 1945 & Amandemen",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-uud-1945-&-a-22-62",
    "number": 62,
    "sectionNumber": 22,
    "subtest": "TWK",
    "topic": "UUD 1945 & Amandemen",
    "section": "BAB 1: TWK - UUD 1945",
    "question": "Menurut UUD 1945 amandemen, Pemerintah Daerah Provinsi, Daerah Kabupaten, dan Kota memiliki Dewan Perwakilan Rakyat Daerah yang anggota-anggotanya dipilih melalui...",
    "options": [
      {
        "label": "A",
        "text": "Pemilu",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Pemilihan oleh DPRD",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Pemilihan oleh Partai Politik",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Organisasi massa",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "UUD 1945 & Amandemen",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-uud-1945-&-a-23-63",
    "number": 63,
    "sectionNumber": 23,
    "subtest": "TWK",
    "topic": "UUD 1945 & Amandemen",
    "section": "BAB 1: TWK - UUD 1945",
    "question": "Gubernur, Bupati, dan Walikota masing-masing sebagai kepala pemerintah daerah provinsi, kabupaten, dan kota dipilih melalui...",
    "options": [
      {
        "label": "A",
        "text": "Mekanisme demokratis",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Pemilihan langsung",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Pemilihan oleh parpol mayoritas",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Tidak ada jawaban yang benar",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "UUD 1945 & Amandemen",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-uud-1945-&-a-24-64",
    "number": 64,
    "sectionNumber": 24,
    "subtest": "TWK",
    "topic": "UUD 1945 & Amandemen",
    "section": "BAB 1: TWK - UUD 1945",
    "question": "Siapa yang berwenang memberi gelar, tanda jasa, dan lain-lain tanda kehormatan...",
    "options": [
      {
        "label": "A",
        "text": "DPR",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Presiden",
        "weight": 5
      },
      {
        "label": "C",
        "text": "MPR",
        "weight": 0
      },
      {
        "label": "D",
        "text": "DPD",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "UUD 1945 & Amandemen",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-uud-1945-&-a-25-65",
    "number": 65,
    "sectionNumber": 25,
    "subtest": "TWK",
    "topic": "UUD 1945 & Amandemen",
    "section": "BAB 1: TWK - UUD 1945",
    "question": "Siapa yang berwenang memberi grasi dan rehabilitasi.",
    "options": [
      {
        "label": "A",
        "text": "Presiden",
        "weight": 5
      },
      {
        "label": "B",
        "text": "DPR",
        "weight": 0
      },
      {
        "label": "C",
        "text": "MPR",
        "weight": 0
      },
      {
        "label": "D",
        "text": "DPD",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "UUD 1945 & Amandemen",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-uud-1945-&-a-26-66",
    "number": 66,
    "sectionNumber": 26,
    "subtest": "TWK",
    "topic": "UUD 1945 & Amandemen",
    "section": "BAB 1: TWK - UUD 1945",
    "question": "Berkenaan dengan perubahan isi dari UUD 1945, sebenarnya telah diatur oleh TAP MPR No IV/MPR/1983 tentang...",
    "options": [
      {
        "label": "A",
        "text": "Interpelasi",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Budget",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Mosi tidak percaya",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Referendum",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "UUD 1945 & Amandemen",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-uud-1945-&-a-27-67",
    "number": 67,
    "sectionNumber": 27,
    "subtest": "TWK",
    "topic": "UUD 1945 & Amandemen",
    "section": "BAB 1: TWK - UUD 1945",
    "question": "Apa yang dimaksud dengan referendum...",
    "options": [
      {
        "label": "A",
        "text": "Referendum adalah kegiatan untuk meminta pendapat rakyat secara Langsung yang menyatakan setuju atau tidak setuju terhadap kehendak MPR untuk mengubah UUD 1945",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Referendum adalah kegiatan untuk meminta pendapat rakyat secara langsung yang menyatakan setuju atau tidak setuju untuk menyatakan perang",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Referendum adalah kegiatan untuk meminta pendapat rakyat secara langsung yang menyatakan setuju atau tidak setuju untuk meminjam bantuan ekonomi",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Referendum adalah kegiatan untuk meminta pendapat rakyat secara langsung yang menyatakan setuju atau tidak setuju untuk pengunduran diri seorang Presiden",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "UUD 1945 & Amandemen",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-uud-1945-&-a-28-68",
    "number": 68,
    "sectionNumber": 28,
    "subtest": "TWK",
    "topic": "UUD 1945 & Amandemen",
    "section": "BAB 1: TWK - UUD 1945",
    "question": "Upaya pemberantasan KKN harus dilaksanakan secara tegas terhadap siapa pun, baik pejabat negara, mantan pejabat negara, keluarga, dan kroninya maupun pihak swasta/konglomerat..... adalah isi ketetapan MPR RI...",
    "options": [
      {
        "label": "A",
        "text": "Pasal 3 TAP MPR RI No XI/1998",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Pasal 4 TAP MPR RI No XI/1998",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Pasal 5 TAP MPR RI No XI/1998",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Pasal 6 TAP MPR RI No XI/1998",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "UUD 1945 & Amandemen",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-uud-1945-&-a-29-69",
    "number": 69,
    "sectionNumber": 29,
    "subtest": "TWK",
    "topic": "UUD 1945 & Amandemen",
    "section": "BAB 1: TWK - UUD 1945",
    "question": "Pemisahan TNI dan Kepolisian Republik Indonesia, dimuat dalam...",
    "options": [
      {
        "label": "A",
        "text": "TAP MPR RI No VI/2000",
        "weight": 5
      },
      {
        "label": "B",
        "text": "TAP MPR RI No VII/2000",
        "weight": 0
      },
      {
        "label": "C",
        "text": "TAP MPR RI No VIII/2000",
        "weight": 0
      },
      {
        "label": "D",
        "text": "TAP MPR RI No IX/2000",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "UUD 1945 & Amandemen",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-uud-1945-&-a-30-70",
    "number": 70,
    "sectionNumber": 30,
    "subtest": "TWK",
    "topic": "UUD 1945 & Amandemen",
    "section": "BAB 1: TWK - UUD 1945",
    "question": "Negara Indonesia ialah Negara Kesatuan yang berbentuk Republik, pernyataan tersebut isi dari UUD 1945...",
    "options": [
      {
        "label": "A",
        "text": "Pasal 1 ayat 1",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Pasal 1 ayat 2",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Pasal 1 ayat 3",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Pasal 2 ayat 1",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "UUD 1945 & Amandemen",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-uud-1945-&-a-31-71",
    "number": 71,
    "sectionNumber": 31,
    "subtest": "TWK",
    "topic": "UUD 1945 & Amandemen",
    "section": "BAB 1: TWK - UUD 1945",
    "question": "Sumber Hukum dan Tata Urutan Perundang-undangan telah diatur dalam...",
    "options": [
      {
        "label": "A",
        "text": "UU No 10 tahun 2001",
        "weight": 0
      },
      {
        "label": "B",
        "text": "UU No 10 tahun 2002",
        "weight": 0
      },
      {
        "label": "C",
        "text": "UU No 10 tahun 2003",
        "weight": 0
      },
      {
        "label": "D",
        "text": "UU No 10 tahun 2004",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "UUD 1945 & Amandemen",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-uud-1945-&-a-32-72",
    "number": 72,
    "sectionNumber": 32,
    "subtest": "TWK",
    "topic": "UUD 1945 & Amandemen",
    "section": "BAB 1: TWK - UUD 1945",
    "question": "PP No 19 tahun 2005 tentang SNP, menegaskan bahwa setiap satuan pendidikan wajib memiliki perpustakaan dan sarana pendidikan yang memadai, kepanjangan SNP adalah...",
    "options": [
      {
        "label": "A",
        "text": "Satuan Nasional Pendidikan",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Standar Nasional Pendidikan",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Sistem Nasional Pendidikan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Sarana Nasional Pendidikan",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "UUD 1945 & Amandemen",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-uud-1945-&-a-33-73",
    "number": 73,
    "sectionNumber": 33,
    "subtest": "TWK",
    "topic": "UUD 1945 & Amandemen",
    "section": "BAB 1: TWK - UUD 1945",
    "question": "Majelis Permusyawaratan Rakyat terdiri atas anggota Dewan Perwakilan Rakyat dan anggota Perwakilan Daerah yang dipilih melalui pemilihan umum, dan diatur lebih lanjut dengan undang-undang, adalah isi UUD 1945 yang telah diamandemen...",
    "options": [
      {
        "label": "A",
        "text": "Pasal 1 ayat 2",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Pasal 1 ayat 3",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Pasal 2 ayat 1",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Pasal 2 ayat 2",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "UUD 1945 & Amandemen",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-uud-1945-&-a-34-74",
    "number": 74,
    "sectionNumber": 34,
    "subtest": "TWK",
    "topic": "UUD 1945 & Amandemen",
    "section": "BAB 1: TWK - UUD 1945",
    "question": "Ketetapan MPR tentang penjaminan terhadap materi dan status hukum TAP MPRS/1960 dan TAP MPR RI/2002 adalah ...",
    "options": [
      {
        "label": "A",
        "text": "TAP MPR RI No I/MPR/2003",
        "weight": 5
      },
      {
        "label": "B",
        "text": "TAP MPR RI No II/MPR/2003",
        "weight": 0
      },
      {
        "label": "C",
        "text": "TAP MPR RI No III/MPR/2003",
        "weight": 0
      },
      {
        "label": "D",
        "text": "TAP MPR RI No IV/MPR/2003",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "UUD 1945 & Amandemen",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-uud-1945-&-a-35-75",
    "number": 75,
    "sectionNumber": 35,
    "subtest": "TWK",
    "topic": "UUD 1945 & Amandemen",
    "section": "BAB 1: TWK - UUD 1945",
    "question": "Setiap produk hukum yang dihasilkan di negara Indonesia haruslah tidak bertentangan dengan Pancasila, karena Pancasila merupakan sumber dari segala sumber hukum, pernyataan ini termuat di dalam Ketetapan Majelis...",
    "options": [
      {
        "label": "A",
        "text": "TAP MPRS No XXV/1966",
        "weight": 0
      },
      {
        "label": "B",
        "text": "TAP MPR No II/1978",
        "weight": 0
      },
      {
        "label": "C",
        "text": "TAP MPR No IV/1973",
        "weight": 0
      },
      {
        "label": "D",
        "text": "TAP MPRS No XX/1966",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "UUD 1945 & Amandemen",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-uud-1945-&-a-36-76",
    "number": 76,
    "sectionNumber": 36,
    "subtest": "TWK",
    "topic": "UUD 1945 & Amandemen",
    "section": "BAB 1: TWK - UUD 1945",
    "question": "Kaitan Undang-Undang Pemilu dengan UUD 1945 yang menyatakan penetapan anggota DPD dipilih dari setiap Provinsi melalui Pemilu adalah...",
    "options": [
      {
        "label": "A",
        "text": "Pasal 22 A ayat 1 UUD 1945",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Pasal 22 B ayat 1 UUD 1945",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Pasal 22 C ayat 1 UUD 1945",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Pasal 22 D ayat 1 UUD 1945",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "UUD 1945 & Amandemen",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-uud-1945-&-a-37-77",
    "number": 77,
    "sectionNumber": 37,
    "subtest": "TWK",
    "topic": "UUD 1945 & Amandemen",
    "section": "BAB 1: TWK - UUD 1945",
    "question": "Undang-Undang Pemilu No. 15 Tahun 1969 adalah untuk melaksanakan pemilihan umum...",
    "options": [
      {
        "label": "A",
        "text": "tahun 1971",
        "weight": 5
      },
      {
        "label": "B",
        "text": "tahun 1977",
        "weight": 0
      },
      {
        "label": "C",
        "text": "tahun 1982",
        "weight": 0
      },
      {
        "label": "D",
        "text": "tahun 1987",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "UUD 1945 & Amandemen",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-uud-1945-&-a-38-78",
    "number": 78,
    "sectionNumber": 38,
    "subtest": "TWK",
    "topic": "UUD 1945 & Amandemen",
    "section": "BAB 1: TWK - UUD 1945",
    "question": "Undang-Undang Pemilu No. 2 Tahun 1980 adalah untuk melaksanakan pemilihan umum...",
    "options": [
      {
        "label": "A",
        "text": "tahun 1982",
        "weight": 5
      },
      {
        "label": "B",
        "text": "tahun 1987",
        "weight": 0
      },
      {
        "label": "C",
        "text": "tahun 1992",
        "weight": 0
      },
      {
        "label": "D",
        "text": "tahun 1997",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "UUD 1945 & Amandemen",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-uud-1945-&-a-39-79",
    "number": 79,
    "sectionNumber": 39,
    "subtest": "TWK",
    "topic": "UUD 1945 & Amandemen",
    "section": "BAB 1: TWK - UUD 1945",
    "question": "Pemilu Legislatif yang diselenggarakan pada 9 April 2009, berdasarkan Undang-Undang Pemilu...",
    "options": [
      {
        "label": "A",
        "text": "No 9 tahun 2008",
        "weight": 0
      },
      {
        "label": "B",
        "text": "No 10 tahun 2008",
        "weight": 5
      },
      {
        "label": "C",
        "text": "No 11 tahun 2008",
        "weight": 0
      },
      {
        "label": "D",
        "text": "No 12 tahun 2008",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "UUD 1945 & Amandemen",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-uud-1945-&-a-40-80",
    "number": 80,
    "sectionNumber": 40,
    "subtest": "TWK",
    "topic": "UUD 1945 & Amandemen",
    "section": "BAB 1: TWK - UUD 1945",
    "question": "Dalam kehidupan bernegara, Pancasila berperan sebagai...",
    "options": [
      {
        "label": "A",
        "text": "Dasar negara",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Dasar kenegaraan",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Dasar beragama",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Dasar ketatanegaraan",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "UUD 1945 & Amandemen",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi UUD 1945 & Amandemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bhinneka-tun-1-81",
    "number": 81,
    "sectionNumber": 1,
    "subtest": "TWK",
    "topic": "Bhinneka Tunggal Ika",
    "section": "BAB 1: TWK - Bhinneka Tunggal Ika",
    "question": "Anggota PWI (Persatuan Wartawan Indonesia) berasal dari berbagai suku-bangsa di Indonesia. Mereka mempunyai kesetiaan dalam kelompok kesukuan masing-masing dan kesetiaan dalam kelompok profesi sehingga terjadi interseksi sosial atas dasar...",
    "options": [
      {
        "label": "A",
        "text": "Pendidikan dan pekerjaan",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Profesi dan kesukuan",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Organisasi dan profesi",
        "weight": 0
      },
      {
        "label": "D",
        "text": "PWI dan suku-bangsa",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Kesetiaan dan keanggotaan",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bhinneka Tunggal Ika",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bhinneka-tun-2-82",
    "number": 82,
    "sectionNumber": 2,
    "subtest": "TWK",
    "topic": "Bhinneka Tunggal Ika",
    "section": "BAB 1: TWK - Bhinneka Tunggal Ika",
    "question": "Untuk menjaga kerukunan hidup antarumat beragama adalah dengan toleransi, yaitu dengan jalan...",
    "options": [
      {
        "label": "A",
        "text": "Bertanggung jawab terhadap agama yang dianut oleh anggota keluarganya",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Menaati segala aturan agama dan menjauhi larangan-larangan-Nya",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Berkewajiban menyatukan agama yang berbeda-beda di masyarakat",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Harus menyiarkan ajaran agamanya masing-masing dengan baik",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Saling hormat menghormati antarsesama umat beragama",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bhinneka Tunggal Ika",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bhinneka-tun-3-83",
    "number": 83,
    "sectionNumber": 3,
    "subtest": "TWK",
    "topic": "Bhinneka Tunggal Ika",
    "section": "BAB 1: TWK - Bhinneka Tunggal Ika",
    "question": "Kesetiaan tradisional merupakan sikap masyarakat yang berpegang teguh kepada hal-hal yang dibawa sejak lahir dalam kelompoknya, disebut...",
    "options": [
      {
        "label": "A",
        "text": "Chouvinisme",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Patriotisme",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Idealisme",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Primordialisme",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Moralitas",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bhinneka Tunggal Ika",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bhinneka-tun-4-84",
    "number": 84,
    "sectionNumber": 4,
    "subtest": "TWK",
    "topic": "Bhinneka Tunggal Ika",
    "section": "BAB 1: TWK - Bhinneka Tunggal Ika",
    "question": "Salah satu sarana yang dapat mempersatukan suku-suku bangsa Indonesia yang paling dominan adalah",
    "options": [
      {
        "label": "A",
        "text": "Bahasa Indonesia",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Kesenian",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Pelabuhan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Pasar",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Transportasi",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bhinneka Tunggal Ika",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bhinneka-tun-5-85",
    "number": 85,
    "sectionNumber": 5,
    "subtest": "TWK",
    "topic": "Bhinneka Tunggal Ika",
    "section": "BAB 1: TWK - Bhinneka Tunggal Ika",
    "question": "Salah satu fungsi etnosentrisme pada suatu suku bangsa adalah untuk...",
    "options": [
      {
        "label": "A",
        "text": "Mempertahankan kebudayaan sendiri",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Membudayakan kebudayaan asing",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Mempertahankan kebudayaan nasional",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Membentuk kebudayaan modern",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Menggabungkan dua kebudayaan",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bhinneka Tunggal Ika",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bhinneka-tun-6-86",
    "number": 86,
    "sectionNumber": 6,
    "subtest": "TWK",
    "topic": "Bhinneka Tunggal Ika",
    "section": "BAB 1: TWK - Bhinneka Tunggal Ika",
    "question": "Perbedaan suku bangsa di Indonesia tidak mengganggu keutuhan dan kesinambungan masyarakat sejauh telah terakomodasi dalam semangat...",
    "options": [
      {
        "label": "A",
        "text": "Nasionalisme",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Patriotisme",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Heroisme",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Integralisme",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Etnosentrisme",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bhinneka Tunggal Ika",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bhinneka-tun-7-87",
    "number": 87,
    "sectionNumber": 7,
    "subtest": "TWK",
    "topic": "Bhinneka Tunggal Ika",
    "section": "BAB 1: TWK - Bhinneka Tunggal Ika",
    "question": "Berikut ini adalah salah satu contoh integrasi budaya...",
    "options": [
      {
        "label": "A",
        "text": "Keris pusaka",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Kebaya wanita",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Lemari buku",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Tari Bali",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Tari sekapur sirih",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bhinneka Tunggal Ika",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bhinneka-tun-8-88",
    "number": 88,
    "sectionNumber": 8,
    "subtest": "TWK",
    "topic": "Bhinneka Tunggal Ika",
    "section": "BAB 1: TWK - Bhinneka Tunggal Ika",
    "question": "Masyarakat Indonesia disebut etnik pluralistik, karena merupakan masyarakat yang...",
    "options": [
      {
        "label": "A",
        "text": "Persatuan suku-suku bangsanya kuat",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Agama dan kepercayaan bervariasi",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Terdiri atas berbagai ras",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Beraneka ragam adat istiadat",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Terdiri atas beraneka ragam suku bangsa",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bhinneka Tunggal Ika",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bhinneka-tun-9-89",
    "number": 89,
    "sectionNumber": 9,
    "subtest": "TWK",
    "topic": "Bhinneka Tunggal Ika",
    "section": "BAB 1: TWK - Bhinneka Tunggal Ika",
    "question": "Dalam masyarakat majemuk terdapat banyak kelompok atas dasar kesukuan, keagamaan, maupun kedaerahan; sehingga terdapat keanggotaan rangkap dalam berbagai kelompok sosial tersebut. Perbedaan suku bangsa disatukan oleh kesamaan agama, perbedaan agama/suku disatukan oleh kesamaan daerah, dan seterusnya. Secara sosiologis struktur sosial tersebut dapat mempermudah ...",
    "options": [
      {
        "label": "A",
        "text": "Koordinasi",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Konflik",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Konsolidasi",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Integrasi",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Akomodasi",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bhinneka Tunggal Ika",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bhinneka-tun-10-90",
    "number": 90,
    "sectionNumber": 10,
    "subtest": "TWK",
    "topic": "Bhinneka Tunggal Ika",
    "section": "BAB 1: TWK - Bhinneka Tunggal Ika",
    "question": "Kemajemukan masyarakat Indonesia merupakan potensi yang memperkaya budaya nasional, tetapi juga dapat mengancam persatuan nasional karena...",
    "options": [
      {
        "label": "A",
        "text": "Wilayah Indonesia yang terdiri atas banyak pulau",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Semua penduduk memiliki kedudukan sama di mata hukum",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Hubungan kerja sama antarkelompok masyarakat berjalan dengan harmonis",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Perbedaan etnis tidak membedakan kedudukan warga negara",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Masyarakat majemuk terdiri atas berbagai kelompok kultural",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bhinneka Tunggal Ika",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bhinneka-tun-11-91",
    "number": 91,
    "sectionNumber": 11,
    "subtest": "TWK",
    "topic": "Bhinneka Tunggal Ika",
    "section": "BAB 1: TWK - Bhinneka Tunggal Ika",
    "question": "Pengaruh kemajemukan masyarakat Indonesia dapat mengakibatkan konflik apabila...",
    "options": [
      {
        "label": "A",
        "text": "Para pemimpin kurang akomodatif dan responsif",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Semangat kebangsaan anggota masyarakat lemah",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Pendapatan per kapita rendah dan banyak pengangguran",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Banyak tergantung kepada kemampuan bangsa lain",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Moral masyarakat tidak berdasarkan agama",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bhinneka Tunggal Ika",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bhinneka-tun-12-92",
    "number": 92,
    "sectionNumber": 12,
    "subtest": "TWK",
    "topic": "Bhinneka Tunggal Ika",
    "section": "BAB 1: TWK - Bhinneka Tunggal Ika",
    "question": "Salah satu fungsi keanekaragaman suku bangsa dalam pembentukan budaya nasional adalah...",
    "options": [
      {
        "label": "A",
        "text": "Menolak setiap unsur kebudayaan lain",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Untuk mengolah kebudayaan lain yang sesuai dengan kepribadian bangsa",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Mengubah total kebudayaan yang ada dengan kebudayaan yang baru",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Mengambil kebudayaan lain secara menyeluruh",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Dapat memperkaya kehidupan bangsa",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bhinneka Tunggal Ika",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bhinneka-tun-13-93",
    "number": 93,
    "sectionNumber": 13,
    "subtest": "TWK",
    "topic": "Bhinneka Tunggal Ika",
    "section": "BAB 1: TWK - Bhinneka Tunggal Ika",
    "question": "Suku Sunda dan Jawa tinggal di pulau yang sama, tetapi terdapat perbedaan yang mendasar dalam hal...",
    "options": [
      {
        "label": "A",
        "text": "Sistem kekerabatannya",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Tingkah laku individunya",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Sistem pelapisan masyarakatnya",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Ras dan keturunannya",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Corak adat istiadatnya",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bhinneka Tunggal Ika",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bhinneka-tun-14-94",
    "number": 94,
    "sectionNumber": 14,
    "subtest": "TWK",
    "topic": "Bhinneka Tunggal Ika",
    "section": "BAB 1: TWK - Bhinneka Tunggal Ika",
    "question": "Contoh primordialisme yang terjadi pada masyarakat Indonesia adalah...",
    "options": [
      {
        "label": "A",
        "text": "Keanggotaan paguyuban atau perkumpulan berdasarkan asal daerah",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Pembentukan kelompok pencinta alam berdasarkan minat dan hobi",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Pembentukan organisasi profesi berdasarkan keahlian",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Pembentukan badan usaha koperasi berdasarkan kepentingan bersama",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Keanggotaan rukun tetangga berdasarkan rumah yang berdekatan",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bhinneka Tunggal Ika",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bhinneka-tun-15-95",
    "number": 95,
    "sectionNumber": 15,
    "subtest": "TWK",
    "topic": "Bhinneka Tunggal Ika",
    "section": "BAB 1: TWK - Bhinneka Tunggal Ika",
    "question": "Dalam masyarakat yang plural/multikultural terdapat kelompok suku bangsa Sunda, Jawa, Batak, dan sebagainya. Penggolongan masyarakat selalu didasarkan pada ciri-ciri...",
    "options": [
      {
        "label": "A",
        "text": "Kekuasaan",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Kebudayaan",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Wilayah",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Kekayaan",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Kelas sosial",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bhinneka Tunggal Ika",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bhinneka-tun-16-96",
    "number": 96,
    "sectionNumber": 16,
    "subtest": "TWK",
    "topic": "Bhinneka Tunggal Ika",
    "section": "BAB 1: TWK - Bhinneka Tunggal Ika",
    "question": "Tanggung jawab individu dalam kehidupan beragama pada masyarakat multukultural adalah...",
    "options": [
      {
        "label": "A",
        "text": "Kebebasan memilih agama yang diyakini",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Memperoleh kebahagiaan di dunia dan akhirat",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Berdoa menurut keyakinannya",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Merayakan hari besar agama masing-masing",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Saling menghormati sesama umat beragama",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bhinneka Tunggal Ika",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bhinneka-tun-17-97",
    "number": 97,
    "sectionNumber": 17,
    "subtest": "TWK",
    "topic": "Bhinneka Tunggal Ika",
    "section": "BAB 1: TWK - Bhinneka Tunggal Ika",
    "question": "Kemajemukan masyarakat Indonesia memiliki sumber yang paling dasar dalam keanekaragaman...",
    "options": [
      {
        "label": "A",
        "text": "Mata pencaharian masyarakat",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Kondisi ekonomi",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Kondisi geografis",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Kondisi budaya",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Kondisi politik",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bhinneka Tunggal Ika",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bhinneka-tun-18-98",
    "number": 98,
    "sectionNumber": 18,
    "subtest": "TWK",
    "topic": "Bhinneka Tunggal Ika",
    "section": "BAB 1: TWK - Bhinneka Tunggal Ika",
    "question": "Hasil teknologi modern yang paling tepat mempersatukan rakyat Indonesia adalah...",
    "options": [
      {
        "label": "A",
        "text": "Televisi",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Majalah",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Radio",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Surat kabar",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Tape recorder",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bhinneka Tunggal Ika",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bhinneka-tun-19-99",
    "number": 99,
    "sectionNumber": 19,
    "subtest": "TWK",
    "topic": "Bhinneka Tunggal Ika",
    "section": "BAB 1: TWK - Bhinneka Tunggal Ika",
    "question": "Salah satu pengaruh primordialisme terhadap kehidupan berbangsa dan bernegara adalah...",
    "options": [
      {
        "label": "A",
        "text": "Menghambat proses integrasi nasional",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Mempertajam perbedaan pandangan",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Menghilangkan sentimen kedaerahan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Membangkitkan rasa permusuhan",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Mendorong proses integrasi nasional",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bhinneka Tunggal Ika",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bhinneka-tun-20-100",
    "number": 100,
    "sectionNumber": 20,
    "subtest": "TWK",
    "topic": "Bhinneka Tunggal Ika",
    "section": "BAB 1: TWK - Bhinneka Tunggal Ika",
    "question": "Salah satu faktor yang menyebabkan terbentuknya masyarakat Indonesia yang ber-Bhineka Tunggal Ika ialah adanya persamaan...",
    "options": [
      {
        "label": "A",
        "text": "Ras",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Pandangan hidup",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Adat istiadat",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Nenek moyang",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Kepentingan",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bhinneka Tunggal Ika",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bhinneka-tun-21-101",
    "number": 101,
    "sectionNumber": 21,
    "subtest": "TWK",
    "topic": "Bhinneka Tunggal Ika",
    "section": "BAB 1: TWK - Bhinneka Tunggal Ika",
    "question": "Masyarakat Indonesia adalah masyarakat yang majemuk atau multikultural. Kemajemukan masyarakat Indonesia ditandai dengan...",
    "options": [
      {
        "label": "A",
        "text": "Tingginya angka kematian dan kelahiran",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Banyaknya suku, agama, dan budaya",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Strategisnya letak wilayah Indonesia",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Besarnya jumlah penduduk Indonesia",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Luasnya wilayah negara Indonesia",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bhinneka Tunggal Ika",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bhinneka-tun-22-102",
    "number": 102,
    "sectionNumber": 22,
    "subtest": "TWK",
    "topic": "Bhinneka Tunggal Ika",
    "section": "BAB 1: TWK - Bhinneka Tunggal Ika",
    "question": "Anggapan subjektif bahwa kelompoknya lebih religius dibanding kelompok masyarakat lain merupakan perilaku masyarakat multikultural yang disebut...",
    "options": [
      {
        "label": "A",
        "text": "Narsisme",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Ekstrimisme",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Nasionalisme",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Etnosentrisme",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Egoisme",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bhinneka Tunggal Ika",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bhinneka-tun-23-103",
    "number": 103,
    "sectionNumber": 23,
    "subtest": "TWK",
    "topic": "Bhinneka Tunggal Ika",
    "section": "BAB 1: TWK - Bhinneka Tunggal Ika",
    "question": "Mahasiswa di Indonesia berasal dari berbagai suku bangsa. Mereka mendapatkan pelayanan administrasi dan akademi yang sama. Berdasarkan kenyataan tersebut dapat disimpulkan bahwa...",
    "options": [
      {
        "label": "A",
        "text": "Kesempatan mendapatkan pendidikan tinggi tidak dipengaruhi oleh perbedaan suku bangsa",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Setiap suku bangsa mempunyai kesempatan memasuki perguruan tinggi",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Berbagai suku bangsa dapat mengirimkan generasi mudanya ke perguruan tinggi",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Hak mendapatkan pendidikan tinggi diatur dan disesuaikan dengan kebutuhan semua suku bangsa",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Setiap mahasiswa berasal dari suku bangsa yang beraneka ragam",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bhinneka Tunggal Ika",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bhinneka-tun-24-104",
    "number": 104,
    "sectionNumber": 24,
    "subtest": "TWK",
    "topic": "Bhinneka Tunggal Ika",
    "section": "BAB 1: TWK - Bhinneka Tunggal Ika",
    "question": "Masyarakat Indonesia bersifat majemuk terdiri berbagai suku bangsa, adat istiadat, agama, dan kebudayaan. Dalam perbedaan tersebut proses hubungan kerja sama dan terbentuk kesatuan yang harmonis. Berdasarkan itu dapat diketahui adanya proses menuju...",
    "options": [
      {
        "label": "A",
        "text": "Integrasi",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Persaingan",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Kristalisasi",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Kerja sama",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Disintegrasi",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bhinneka Tunggal Ika",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bhinneka-tun-25-105",
    "number": 105,
    "sectionNumber": 25,
    "subtest": "TWK",
    "topic": "Bhinneka Tunggal Ika",
    "section": "BAB 1: TWK - Bhinneka Tunggal Ika",
    "question": "Pengaruh perkembangan ilmu pengetahuan terhadap modernisasi antara lain...",
    "options": [
      {
        "label": "A",
        "text": "Menimbulkan pemikiran yang rasional pada masyarakat",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Menjadikan masyarakat lebih menghargai waktu",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Memberikan perasaan percaya diri pada masyarakat",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Meningkatnya kontrol sosial sehingga terwujud keteraturan",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Dapat meningkatkan kesejahteraan masyarakat",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bhinneka Tunggal Ika",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bhinneka-tun-26-106",
    "number": 106,
    "sectionNumber": 26,
    "subtest": "TWK",
    "topic": "Bhinneka Tunggal Ika",
    "section": "BAB 1: TWK - Bhinneka Tunggal Ika",
    "question": "Perbedaan suku bangsa di Indonesia tidak mengganggu keutuhan dan kesinambungan masyarakat sejauh telah terakomodasi dalam semangat...",
    "options": [
      {
        "label": "A",
        "text": "Etnosentrisme",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Heroisme",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Nasionalisme",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Integralisme",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Patriotisme",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bhinneka Tunggal Ika",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bhinneka-tun-27-107",
    "number": 107,
    "sectionNumber": 27,
    "subtest": "TWK",
    "topic": "Bhinneka Tunggal Ika",
    "section": "BAB 1: TWK - Bhinneka Tunggal Ika",
    "question": "Berikut ini yang termasuk contoh interseksi dengan parameter profesi dan etnis adalah...",
    "options": [
      {
        "label": "A",
        "text": "sejak tinggal di Jakarta Ani dan Dewi memiliki hobi dan pekerjaan yang sama",
        "weight": 0
      },
      {
        "label": "B",
        "text": "sebagai sahabat karib Tono dan Dewo meskipun bekerja di tempat yang berbeda mereka tetap berhubungan",
        "weight": 0
      },
      {
        "label": "C",
        "text": "sejak mereka bekerja di tempat yang sama dan berasal dari daerah yang sama hubungan mereka kian akrab",
        "weight": 5
      },
      {
        "label": "D",
        "text": "konflik antara kakak dan adik itu dapat diselesaikan karena mereka sadar adanya hubungan keluarga",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Tigor yang berasal dari Batak akhirnya menikah dengan teman sekerjanya yang berasal dari Bugis",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bhinneka Tunggal Ika",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bhinneka-tun-28-108",
    "number": 108,
    "sectionNumber": 28,
    "subtest": "TWK",
    "topic": "Bhinneka Tunggal Ika",
    "section": "BAB 1: TWK - Bhinneka Tunggal Ika",
    "question": "Peranan bahasa nasional dalam pergaulan antarsuku bangsa seperti pernyataan di bawah ini, kecuali...",
    "options": [
      {
        "label": "A",
        "text": "mempersatukan pendapat",
        "weight": 5
      },
      {
        "label": "B",
        "text": "merupakan sarana pergaulan",
        "weight": 0
      },
      {
        "label": "C",
        "text": "mempererat tali persaudaraan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "alat untuk mengembangkan kesenian",
        "weight": 0
      },
      {
        "label": "E",
        "text": "alat komunikasi dan pemersatu",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bhinneka Tunggal Ika",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bhinneka-tun-29-109",
    "number": 109,
    "sectionNumber": 29,
    "subtest": "TWK",
    "topic": "Bhinneka Tunggal Ika",
    "section": "BAB 1: TWK - Bhinneka Tunggal Ika",
    "question": "Beberapa agama diakui oleh pemerintah Indonesia secara resmi dan dijamin keberadaannya. Kemajemukan atau keberagaman tersebut dapat menjadi sumber munculnya perilaku primordial dalam bentuk...",
    "options": [
      {
        "label": "A",
        "text": "Stereotip",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Hedonisme",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Kebebasan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Separatisme",
        "weight": 0
      },
      {
        "label": "E",
        "text": "fanatisme",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bhinneka Tunggal Ika",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bhinneka-tun-30-110",
    "number": 110,
    "sectionNumber": 30,
    "subtest": "TWK",
    "topic": "Bhinneka Tunggal Ika",
    "section": "BAB 1: TWK - Bhinneka Tunggal Ika",
    "question": "Faktor penyebab adanya primordialisme adalah...",
    "options": [
      {
        "label": "A",
        "text": "letak yang terisolasi sehingga tidak terpengaruh budaya asing",
        "weight": 0
      },
      {
        "label": "B",
        "text": "takut keseimbangan sistem masyarakatnya goyah",
        "weight": 0
      },
      {
        "label": "C",
        "text": "fanatisme yang berlebihan dan meremehkan budaya asing",
        "weight": 0
      },
      {
        "label": "D",
        "text": "kesetiaan terhadap sesuatu yang dimiliki sejak lahir",
        "weight": 5
      },
      {
        "label": "E",
        "text": "sikap tertutup terhadap budaya asing karena rasa curiga",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bhinneka Tunggal Ika",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bhinneka-tun-31-111",
    "number": 111,
    "sectionNumber": 31,
    "subtest": "TWK",
    "topic": "Bhinneka Tunggal Ika",
    "section": "BAB 1: TWK - Bhinneka Tunggal Ika",
    "question": "Tindakan sosial masyarakat idealnya diarahkan untuk mewujudkan...",
    "options": [
      {
        "label": "A",
        "text": "kaidah",
        "weight": 0
      },
      {
        "label": "B",
        "text": "interaksi",
        "weight": 5
      },
      {
        "label": "C",
        "text": "pranata",
        "weight": 0
      },
      {
        "label": "D",
        "text": "norma",
        "weight": 0
      },
      {
        "label": "E",
        "text": "nilai",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bhinneka Tunggal Ika",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bhinneka-tun-32-112",
    "number": 112,
    "sectionNumber": 32,
    "subtest": "TWK",
    "topic": "Bhinneka Tunggal Ika",
    "section": "BAB 1: TWK - Bhinneka Tunggal Ika",
    "question": "Perhatikan contoh berikut! 1. Pertandingan sepakbola antarklub di Jakarta. 2. Pabrik itu dirikan secara patungan. 3. Di antara pihak-pihak yang bertikai timbul rasa benci. 4. Terjadi perang urat saraf antara A dan B. Dari contoh di atas yang termasuk kontravensi adalah:",
    "options": [
      {
        "label": "A",
        "text": "1 dan 2",
        "weight": 0
      },
      {
        "label": "B",
        "text": "1 dan 3",
        "weight": 0
      },
      {
        "label": "C",
        "text": "1 dan 4",
        "weight": 0
      },
      {
        "label": "D",
        "text": "2 dan 3",
        "weight": 0
      },
      {
        "label": "E",
        "text": "3 dan 4",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bhinneka Tunggal Ika",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bhinneka-tun-33-113",
    "number": 113,
    "sectionNumber": 33,
    "subtest": "TWK",
    "topic": "Bhinneka Tunggal Ika",
    "section": "BAB 1: TWK - Bhinneka Tunggal Ika",
    "question": "Nilai dalam interaksi sosial berperan sebagai...",
    "options": [
      {
        "label": "A",
        "text": "Pengendali tingkah laku",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Pedoman pola pikir",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Pendorong tindakan sosial",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Petunjuk kehidupan sosial",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Pembentuk budaya baru",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bhinneka Tunggal Ika",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bhinneka-tun-34-114",
    "number": 114,
    "sectionNumber": 34,
    "subtest": "TWK",
    "topic": "Bhinneka Tunggal Ika",
    "section": "BAB 1: TWK - Bhinneka Tunggal Ika",
    "question": "Fungsi nilai sosial dalam kehidupan masyarakat adalah...",
    "options": [
      {
        "label": "A",
        "text": "Memberi contoh tentang perilaku yang baik",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Sebagai pengawas perilaku manusia",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Membedakan hal-hal yang disukai dan tidak disukai",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Gambaran tentang anjuran dan larangan",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Memberi arah tentang perilaku baik",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bhinneka Tunggal Ika",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bhinneka-tun-35-115",
    "number": 115,
    "sectionNumber": 35,
    "subtest": "TWK",
    "topic": "Bhinneka Tunggal Ika",
    "section": "BAB 1: TWK - Bhinneka Tunggal Ika",
    "question": "Norma dijadikan pedoman hidup dalam memenuhi kebutuhan sosial sebab...",
    "options": [
      {
        "label": "A",
        "text": "Mengembangkan nilai persatuan dan patriotisme",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Mengungkapkan rasa estetika",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Mengatur berbagai aktivitas",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Mengembangkan prinsip benar salah",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Menimbulkan keyakinan diri yang amat kurang",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bhinneka Tunggal Ika",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bhinneka-tun-36-116",
    "number": 116,
    "sectionNumber": 36,
    "subtest": "TWK",
    "topic": "Bhinneka Tunggal Ika",
    "section": "BAB 1: TWK - Bhinneka Tunggal Ika",
    "question": "Suami istri berhak berciuman. Akan tetapi, di Indonesia pasangan suami istri ini tidak melakukannya di depan umum karena bertentang dengan dengan norma...",
    "options": [
      {
        "label": "A",
        "text": "Agama",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Hukum",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Kesusilaan",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Kesopanan",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Kebiasaan",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bhinneka Tunggal Ika",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bhinneka-tun-37-117",
    "number": 117,
    "sectionNumber": 37,
    "subtest": "TWK",
    "topic": "Bhinneka Tunggal Ika",
    "section": "BAB 1: TWK - Bhinneka Tunggal Ika",
    "question": "Perhatikan hal-hal berikut! 1) Menanamkan nilai dan norma yang dianut masyarakat 2) Membentuk kemampuan beradaptasi dengan lingkungan yang lebih luas 3) Sarana pemenuhan kebutuhan hidup individu dan kelompok 4) Sebagai dasar pembentukan kepribadian seseorang. Dari pernyataan di atas yang termasuk peran sosialisasi primer dan sosialisasi sekunder adalah...",
    "options": [
      {
        "label": "A",
        "text": "1 dan 2",
        "weight": 5
      },
      {
        "label": "B",
        "text": "1 dan 3",
        "weight": 0
      },
      {
        "label": "C",
        "text": "1 dan 4",
        "weight": 0
      },
      {
        "label": "D",
        "text": "2 dan 3",
        "weight": 0
      },
      {
        "label": "E",
        "text": "3 dan 4",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bhinneka Tunggal Ika",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bhinneka-tun-38-118",
    "number": 118,
    "sectionNumber": 38,
    "subtest": "TWK",
    "topic": "Bhinneka Tunggal Ika",
    "section": "BAB 1: TWK - Bhinneka Tunggal Ika",
    "question": "Salah satu faktor yang memengaruhi kepribadian seseorang yang berkaitan dengan kondisi fisik tempat tinggal adalah...",
    "options": [
      {
        "label": "A",
        "text": "Warisan biologis",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Lingkungan geografis",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Lingkungan budaya",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Lingkungan sosial",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Lingkungan bermain",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bhinneka Tunggal Ika",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bhinneka-tun-39-119",
    "number": 119,
    "sectionNumber": 39,
    "subtest": "TWK",
    "topic": "Bhinneka Tunggal Ika",
    "section": "BAB 1: TWK - Bhinneka Tunggal Ika",
    "question": "Salah satu contoh fungsi media massa dalam sosialisasi sekunder adalah...",
    "options": [
      {
        "label": "A",
        "text": "Memicu masyarakat menjadi konsumtif",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Menanamkan nilai-nilai fundamental",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Membudayakan masyarakat secara formal",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Menanamkan rasa tenteram dan damai",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Menjaga ketertiban dan keamanan masyarakat",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bhinneka Tunggal Ika",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bhinneka-tun-40-120",
    "number": 120,
    "sectionNumber": 40,
    "subtest": "TWK",
    "topic": "Bhinneka Tunggal Ika",
    "section": "BAB 1: TWK - Bhinneka Tunggal Ika",
    "question": "Perhatikan pernyataan di bawah ini! 1. Kerusuhan dan kebakaran pada Mei 1998. 2. Mabuk-mabukan saat pesta. 3. Pemerkosaan terhadap pembantu rumah tangga. 4. Terganggunya keamanan di daerah perbatasan. Dari perilaku-perilaku di atas yang termasuk penyimpangan sekunder adalah nomor...",
    "options": [
      {
        "label": "A",
        "text": "1 dan 2",
        "weight": 0
      },
      {
        "label": "B",
        "text": "1 dan 3",
        "weight": 5
      },
      {
        "label": "C",
        "text": "1 dan 4",
        "weight": 0
      },
      {
        "label": "D",
        "text": "2 dan 3",
        "weight": 0
      },
      {
        "label": "E",
        "text": "3 dan 4",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bhinneka Tunggal Ika",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Bhinneka Tunggal Ika pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sistem-tata--1-121",
    "number": 121,
    "sectionNumber": 1,
    "subtest": "TWK",
    "topic": "Sistem Tata Negara",
    "section": "BAB 1: TWK - Tata Negara",
    "question": "Negara Indonesia berdasar atas Hukum (Rechtsstaat), tidak berdasar atas...",
    "options": [
      {
        "label": "A",
        "text": "Kekuasaan belaka",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Lembaga negara",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Kedaulatan rakyat",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Majelis Permusyawaratan Rakyat",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sistem Tata Negara",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sistem-tata--2-122",
    "number": 122,
    "sectionNumber": 2,
    "subtest": "TWK",
    "topic": "Sistem Tata Negara",
    "section": "BAB 1: TWK - Tata Negara",
    "question": "Pemerintah berdasar atas sistem konstitusi (hukum dasar), tidak bersifat absolutisme. Apa yang dimaksud dengan absolutisme...",
    "options": [
      {
        "label": "A",
        "text": "Kekuasaan yang terbatas",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Kekuasaan yang sangat terbatas",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Kekuasaan yang tidak tak terbatas",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Kekuasaan yang tidak terbatas",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sistem Tata Negara",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sistem-tata--3-123",
    "number": 123,
    "sectionNumber": 3,
    "subtest": "TWK",
    "topic": "Sistem Tata Negara",
    "section": "BAB 1: TWK - Tata Negara",
    "question": "Presiden ialah penyelenggara pemerintah negara yang tertinggi di bawahnya...",
    "options": [
      {
        "label": "A",
        "text": "Ketua MPR",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Ketua DPR",
        "weight": 0
      },
      {
        "label": "C",
        "text": "MPR",
        "weight": 5
      },
      {
        "label": "D",
        "text": "DPR",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sistem Tata Negara",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sistem-tata--4-124",
    "number": 124,
    "sectionNumber": 4,
    "subtest": "TWK",
    "topic": "Sistem Tata Negara",
    "section": "BAB 1: TWK - Tata Negara",
    "question": "Presiden ialah penyelenggara pemerintah negara yang tertinggi, sehingga menjalankan roda pemerintahan dengan cara consentration of power and responsibility upon the President. Apa yang dimaksud dengan istilah di atas...",
    "options": [
      {
        "label": "A",
        "text": "Pemusatan kekuasaan dan tanggung jawab oleh Presiden",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Kekuasaan Presiden tidak terbatas",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Presiden memiliki kekuasaan dan tanggung jawab yang lebih tinggi dari lembaga tinggi negara lainnya",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Dalam menjalankan pemerintahan negara kekuasaan dan tanggung jawab adalah di tangan Presiden",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sistem Tata Negara",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sistem-tata--5-125",
    "number": 125,
    "sectionNumber": 5,
    "subtest": "TWK",
    "topic": "Sistem Tata Negara",
    "section": "BAB 1: TWK - Tata Negara",
    "question": "Meskipun Kepala negara tidak bertanggung jawab kepada Dewan Perwakilan Rakyat, ia bukan 'diktator'. Pernyataan ini artinya...",
    "options": [
      {
        "label": "A",
        "text": "Kekuasaan terbatas",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Kekuasaan tidak terbatas",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Kekuasaan tidak tak terbatas",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Semua jawaban salah",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sistem Tata Negara",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sistem-tata--6-126",
    "number": 126,
    "sectionNumber": 6,
    "subtest": "TWK",
    "topic": "Sistem Tata Negara",
    "section": "BAB 1: TWK - Tata Negara",
    "question": "Presiden ialah Kepala kekuasaan eksekutif dalam Negara. Untuk itu Presiden memiliki pouvoir reglementair. Apa maksudnya...",
    "options": [
      {
        "label": "A",
        "text": "Kekuasaan untuk menetapkan peraturan pemerintah",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Kekuasaan untuk menjalankan undang-undang",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Kekuasaan untuk menetapkan undang-undang",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Semua jawaban salah",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sistem Tata Negara",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sistem-tata--7-127",
    "number": 127,
    "sectionNumber": 7,
    "subtest": "TWK",
    "topic": "Sistem Tata Negara",
    "section": "BAB 1: TWK - Tata Negara",
    "question": "Kekuasaan Kehakiman ialah kekuasaan yang merdeka artinya...",
    "options": [
      {
        "label": "A",
        "text": "Terlepas dari pengaruh kekuasaan pemerintah",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Tidak bertanggung jawab kepada Presiden",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Ditetapkan oleh DPR",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Ditetapkan oleh MPR",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sistem Tata Negara",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sistem-tata--8-128",
    "number": 128,
    "sectionNumber": 8,
    "subtest": "TWK",
    "topic": "Sistem Tata Negara",
    "section": "BAB 1: TWK - Tata Negara",
    "question": "Prof. L.J Van Apeldoorn menyatakan bahwa dalam istilah negara terkandung berbagai pengertian, antara lain penguasa, yang menyatakan...",
    "options": [
      {
        "label": "A",
        "text": "Organisasi yang mengelola segala kekayaan alam dalam wilayah negara",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Lembaga yang memiliki kewenangan tertinggi dalam penyelenggaraan negara",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Orang-orang yang melakukan kekuasaan tertinggi atas persetujuan rakyat",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Lembaga-lembaga yang melaksanakan kekuasaan pemerintahan dalam arti luas",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sistem Tata Negara",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sistem-tata--9-129",
    "number": 129,
    "sectionNumber": 9,
    "subtest": "TWK",
    "topic": "Sistem Tata Negara",
    "section": "BAB 1: TWK - Tata Negara",
    "question": "Bentuk negara monarki konstitusional lahir dari perjanjian masyarakat berdasarkan pikiran yang dilontarkan...",
    "options": [
      {
        "label": "A",
        "text": "Aristoteles",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Thomas Hobbes",
        "weight": 0
      },
      {
        "label": "C",
        "text": "J.J. Rousseau",
        "weight": 0
      },
      {
        "label": "D",
        "text": "John Locke",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sistem Tata Negara",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sistem-tata--10-130",
    "number": 130,
    "sectionNumber": 10,
    "subtest": "TWK",
    "topic": "Sistem Tata Negara",
    "section": "BAB 1: TWK - Tata Negara",
    "question": "Rakyat sebagai salah satu unsur dari negara pada hakikatnya adalah...",
    "options": [
      {
        "label": "A",
        "text": "Sekumpulan manusia yang hidup dalam wilayah suatu negara",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Orang-orang yang menerima nilai-nilai budaya dan falsafah negara",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Sekumpulan orang yang menurut hukum menjadi warga negara",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Penduduk asli yang secara turun-temurun hidup dalam Negara",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sistem Tata Negara",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sistem-tata--11-131",
    "number": 131,
    "sectionNumber": 11,
    "subtest": "TWK",
    "topic": "Sistem Tata Negara",
    "section": "BAB 1: TWK - Tata Negara",
    "question": "Batas laut teritorial suatu negara yang diakui secara hukum internasional pada saat ini adalah...",
    "options": [
      {
        "label": "A",
        "text": "1 mil",
        "weight": 0
      },
      {
        "label": "B",
        "text": "3 mil",
        "weight": 0
      },
      {
        "label": "C",
        "text": "5 mil",
        "weight": 0
      },
      {
        "label": "D",
        "text": "12 mil",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sistem Tata Negara",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sistem-tata--12-132",
    "number": 132,
    "sectionNumber": 12,
    "subtest": "TWK",
    "topic": "Sistem Tata Negara",
    "section": "BAB 1: TWK - Tata Negara",
    "question": "Pembukaan UUD 1945 bagi bangsa dan negara Republik Indonesia antara lain mempunyai makna sebagai...",
    "options": [
      {
        "label": "A",
        "text": "Pernyataan tentang hak-hak asasi manusia",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Deklarasi terbentuknya bangsa dan negara",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Peraturan perundang-undangan tertinggi",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Pernyataan kemerdekaan yang terperinci",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sistem Tata Negara",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sistem-tata--13-133",
    "number": 133,
    "sectionNumber": 13,
    "subtest": "TWK",
    "topic": "Sistem Tata Negara",
    "section": "BAB 1: TWK - Tata Negara",
    "question": "Batang tubuh UUD 1945, dalam hubungannya dengan Pembukaan, seperti ditegaskan dalam penjelasan pada hakikatnya merupakan...",
    "options": [
      {
        "label": "A",
        "text": "Penjabaran lebih rinci dari pokok-pokok pikiran yang terkandung dalam pembukaan",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Norma-norma dasar dalam kehidupan bernegara bagi bangsa Indonesia",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Dua dokumen historis dalam kehidupan berbangsa dan bernegara bagi bangsa Indonesia",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Penjabaran seluruh konsepsi tentang negara yang terkandung dalam Pembukaan",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sistem Tata Negara",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sistem-tata--14-134",
    "number": 134,
    "sectionNumber": 14,
    "subtest": "TWK",
    "topic": "Sistem Tata Negara",
    "section": "BAB 1: TWK - Tata Negara",
    "question": "Penjelasan UUD 1945 merupakan penafsiran otentik dari UUD 1945, karena penjelasan tersebut...",
    "options": [
      {
        "label": "A",
        "text": "Diterima secara yuridis sebagai satu kesatuan hukum dasar",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Terdapat dalam satu rangkaian utuh dengan batang tubuhnya",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Merupakan penafsiran resmi dari lembaga yang merumuskannya",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Tidak dapat diubah dan tidak dapat dipisahkan dari batang tubuhnya",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sistem Tata Negara",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sistem-tata--15-135",
    "number": 135,
    "sectionNumber": 15,
    "subtest": "TWK",
    "topic": "Sistem Tata Negara",
    "section": "BAB 1: TWK - Tata Negara",
    "question": "Ciri utama dari suatu negara kesatuan jika dibandingkan dengan negara serikat, yaitu bahwa negara kesatuan...",
    "options": [
      {
        "label": "A",
        "text": "Memiliki konstitusi yang tertulis",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Kepala negaranya merupakan pilihan rakyat",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Pemerintahannya bersifat demokratis",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Terbagi-bagi dalam bagian-bagian Negara",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sistem Tata Negara",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sistem-tata--16-136",
    "number": 136,
    "sectionNumber": 16,
    "subtest": "TWK",
    "topic": "Sistem Tata Negara",
    "section": "BAB 1: TWK - Tata Negara",
    "question": "Sistem pemerintahan kabinet presidensiil ditandai oleh...",
    "options": [
      {
        "label": "A",
        "text": "Kepala negaranya seorang presiden",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Presiden merupakan kepala pemerintahan",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Kedudukan kabinet sederajat dengan parlemen",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Presiden memegang kekuasaan tertinggi dalam Negara",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sistem Tata Negara",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sistem-tata--17-137",
    "number": 137,
    "sectionNumber": 17,
    "subtest": "TWK",
    "topic": "Sistem Tata Negara",
    "section": "BAB 1: TWK - Tata Negara",
    "question": "Berikut ini Negara-negara yang menganut pemerintahan sistem kabinet parlementer, kecuali...",
    "options": [
      {
        "label": "A",
        "text": "Australia",
        "weight": 0
      },
      {
        "label": "B",
        "text": "India",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Jepang",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Amerika Serikat",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sistem Tata Negara",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sistem-tata--18-138",
    "number": 138,
    "sectionNumber": 18,
    "subtest": "TWK",
    "topic": "Sistem Tata Negara",
    "section": "BAB 1: TWK - Tata Negara",
    "question": "Di antara kelebihan dari pemerintahan sistem kabinet presidensiil jika dibandingkan dengan sistem kabinet parlementer, pada sistem presidensiil...",
    "options": [
      {
        "label": "A",
        "text": "Pemerintahannya lebih sesuai dengan aspirasi rakyat",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Jalannya pemerintahan dan pembangunan relatif stabil",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Kebijakan pemerintah dan pembangunan sangat tergantung pada presiden",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Presiden dan menteri dapat bekerja sama dengan baik",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sistem Tata Negara",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sistem-tata--19-139",
    "number": 139,
    "sectionNumber": 19,
    "subtest": "TWK",
    "topic": "Sistem Tata Negara",
    "section": "BAB 1: TWK - Tata Negara",
    "question": "Dibandingkan dengan norma sosial lainnya, kelebihan norma hukum adalah memiliki sifat...",
    "options": [
      {
        "label": "A",
        "text": "Tertulis dan mengatur",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Mengatur dan memaksa",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Memaksa dan bersanksi",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Tegas dan tertulis",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sistem Tata Negara",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sistem-tata--20-140",
    "number": 140,
    "sectionNumber": 20,
    "subtest": "TWK",
    "topic": "Sistem Tata Negara",
    "section": "BAB 1: TWK - Tata Negara",
    "question": "Norma hukum sangat diperlukan dalam kehidupan bermasyarakat dan bernegara, terutama untuk...",
    "options": [
      {
        "label": "A",
        "text": "Mengayomi pihak-pihak yang lemah",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Mengatur pergaulan sesama manusia",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Mewujudkan kelancaran pembangunan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Menjamin kepentingan seluruh warga",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sistem Tata Negara",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sistem-tata--21-141",
    "number": 141,
    "sectionNumber": 21,
    "subtest": "TWK",
    "topic": "Sistem Tata Negara",
    "section": "BAB 1: TWK - Tata Negara",
    "question": "Berikut ini hal-hal yang termasuk dalam bidang hukum privat, kecuali...",
    "options": [
      {
        "label": "A",
        "text": "Seseorang mengadakan perjanjian jual beli sepetak tanah",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Seseorang tidak menepati perjanjian sewa menyewa rumah",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Seseorang dengan sengaja menipu orang lain",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Seorang anak menuntut hak waris dari orangtuanya",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sistem Tata Negara",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sistem-tata--22-142",
    "number": 142,
    "sectionNumber": 22,
    "subtest": "TWK",
    "topic": "Sistem Tata Negara",
    "section": "BAB 1: TWK - Tata Negara",
    "question": "Hukum publik antara lain mengatur hubungan antara...",
    "options": [
      {
        "label": "A",
        "text": "Seseorang warga negara dengan warga negara lain",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Orang-orang yang menjadi pejabat pemerintahan",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Seseorang dengan benda yang menjadi hak miliknya",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Warga negara sebagai organisasi kekuasaan",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sistem Tata Negara",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sistem-tata--23-143",
    "number": 143,
    "sectionNumber": 23,
    "subtest": "TWK",
    "topic": "Sistem Tata Negara",
    "section": "BAB 1: TWK - Tata Negara",
    "question": "Kedudukan Dewan Pertimbangan Agung menurut UUD 1945 adalah sebagai lembaga...",
    "options": [
      {
        "label": "A",
        "text": "Eksekutif",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Legislatif",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Yudikatif",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Konsultatif",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sistem Tata Negara",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sistem-tata--24-144",
    "number": 144,
    "sectionNumber": 24,
    "subtest": "TWK",
    "topic": "Sistem Tata Negara",
    "section": "BAB 1: TWK - Tata Negara",
    "question": "Berdasarkan ketentuan yang terkandung dalam UUD 1945 bahwa Indonesia menganut sistem pembagian kekuasaan, bukan pemisahan kekuasaan. Hal itu dapat dibuktikan, antara lain adanya campur tangan suatu lembaga tinggi negara dalam kekuasaan lembaga negara lainnya. Contoh-contohnya sebagai berikut, kecuali...",
    "options": [
      {
        "label": "A",
        "text": "DPR ikut menetapkan APBN",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Presiden memberi grasi",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Presiden mengesahkan undang-undang",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Presiden mengangkat duta dan konsul",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sistem Tata Negara",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sistem-tata--25-145",
    "number": 145,
    "sectionNumber": 25,
    "subtest": "TWK",
    "topic": "Sistem Tata Negara",
    "section": "BAB 1: TWK - Tata Negara",
    "question": "Mahkamah Agung mempunyai hak untuk menguji terhadap peraturan perundang-undangan yang berlaku, kecuali terhadap...",
    "options": [
      {
        "label": "A",
        "text": "Peraturan Pemerintah",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Keputusan Presiden",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Keputusan Menteri",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Peraturan Daerah",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sistem Tata Negara",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sistem-tata--26-146",
    "number": 146,
    "sectionNumber": 26,
    "subtest": "TWK",
    "topic": "Sistem Tata Negara",
    "section": "BAB 1: TWK - Tata Negara",
    "question": "Menurut pasal 118 ayat 1 Konstitusi Republik Indonesia Serikat, Presiden tidak dapat diganggu gugat. Pernyataan tersebut mengandung makna bahwa Presiden...",
    "options": [
      {
        "label": "A",
        "text": "Memiliki kekuasaan yang cukup luas",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Berkedudukan sebagai kepala negara",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Berkedudukan sebagai kepala pemerintahan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Merupakan lembaga tertinggi Negara",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sistem Tata Negara",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sistem-tata--27-147",
    "number": 147,
    "sectionNumber": 27,
    "subtest": "TWK",
    "topic": "Sistem Tata Negara",
    "section": "BAB 1: TWK - Tata Negara",
    "question": "Menurut Undang-Undang Dasar Sementara 1950, pengesahan UUD dilakukan oleh...",
    "options": [
      {
        "label": "A",
        "text": "Konstituante",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Presiden",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Kabinet",
        "weight": 0
      },
      {
        "label": "D",
        "text": "DPR",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sistem Tata Negara",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sistem-tata--28-148",
    "number": 148,
    "sectionNumber": 28,
    "subtest": "TWK",
    "topic": "Sistem Tata Negara",
    "section": "BAB 1: TWK - Tata Negara",
    "question": "Menurut peraturan perundang-undangan yang berlaku, manakah di antara orang-orang dalam kasus berikut yang menjadi warga negara Indonesia?",
    "options": [
      {
        "label": "A",
        "text": "Seorang wanita Indonesia kawin dengan laki-laki asing",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Seseorang diangkat sebagai anak oleh orang asing",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Orang Indonesia yang tinggal di luar negeri selama tiga tahun",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Wanita asing yang putus perkawinan dengan laki-laki Indonesia",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sistem Tata Negara",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sistem-tata--29-149",
    "number": 149,
    "sectionNumber": 29,
    "subtest": "TWK",
    "topic": "Sistem Tata Negara",
    "section": "BAB 1: TWK - Tata Negara",
    "question": "Yang dimaksud dengan stelsel aktif berhubungan dengan kewarganegaraan, untuk menjadi warga negara, seseorang perlu...",
    "options": [
      {
        "label": "A",
        "text": "Memenuhi segala ketentuan yang berlaku",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Berpartisipasi dalam pembangunan",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Memberi sumbangan nyata kepada negara",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Mempunyai inisiatif sebagai warga Negara",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sistem Tata Negara",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sistem-tata--30-150",
    "number": 150,
    "sectionNumber": 30,
    "subtest": "TWK",
    "topic": "Sistem Tata Negara",
    "section": "BAB 1: TWK - Tata Negara",
    "question": "Pernyataan berikut yang tidak sesuai dengan prinsip politik luar negeri bebas aktif adalah...",
    "options": [
      {
        "label": "A",
        "text": "Melakukan kerja sama dengan negara-negara besar",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Mengirimkan pasukan ke luar negeri untuk kepentingan perdamaian",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Membantu salah satu pihak yang dirugikan alam politik nasional",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Memutuskan hubungan diplomatik dengan suatu negara lain",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sistem Tata Negara",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sistem-tata--31-151",
    "number": 151,
    "sectionNumber": 31,
    "subtest": "TWK",
    "topic": "Sistem Tata Negara",
    "section": "BAB 1: TWK - Tata Negara",
    "question": "Subjek hukum perdata internasional adalah...",
    "options": [
      {
        "label": "A",
        "text": "Negara",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Gabungan negara",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Organisasi internasional",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Manusia pribadi",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sistem Tata Negara",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sistem-tata--32-152",
    "number": 152,
    "sectionNumber": 32,
    "subtest": "TWK",
    "topic": "Sistem Tata Negara",
    "section": "BAB 1: TWK - Tata Negara",
    "question": "Tantangan mendesak yang dihadapi bangsa Indonesia dalam rangka menyongsong era perdagangan bebas pada 2020, seperti yang telah disepakati oleh Negara-negara anggota APEC adalah mempersiapkan...",
    "options": [
      {
        "label": "A",
        "text": "Jenis dan mutu barang-barang produksi yang lebih kompetitif",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Tenaga kerja terampil dan mampu bekerja dalam lintas sektoral",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Kerja sama yang lebih menguntungkan bagi ekonomi nasional",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Barang produksi yang lebih unggul dalam kualitas dan kuantitas",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sistem Tata Negara",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sistem-tata--33-153",
    "number": 153,
    "sectionNumber": 33,
    "subtest": "TWK",
    "topic": "Sistem Tata Negara",
    "section": "BAB 1: TWK - Tata Negara",
    "question": "Yang dimaksud dengan hukum publik adalah...",
    "options": [
      {
        "label": "A",
        "text": "Sesuatu yang berhubungan dengan tata negara",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Sesuatu yang berhubungan dengan tata usaha negara",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Sesuatu yang berhubungan dengan kepentingan negara",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Semua jawaban benar",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sistem Tata Negara",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sistem-tata--34-154",
    "number": 154,
    "sectionNumber": 34,
    "subtest": "TWK",
    "topic": "Sistem Tata Negara",
    "section": "BAB 1: TWK - Tata Negara",
    "question": "Yang dimaksud dengan hukum private adalah...",
    "options": [
      {
        "label": "A",
        "text": "Sesuatu yang berkenaan dengan kepentingan orang-orang",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Sesuatu yang berkenaan dengan kepentingan perseorangan",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Sesuatu yang berkenaan dengan hukum perdata dan hukum dagang",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Semua jawaban benar",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sistem Tata Negara",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sistem-tata--35-155",
    "number": 155,
    "sectionNumber": 35,
    "subtest": "TWK",
    "topic": "Sistem Tata Negara",
    "section": "BAB 1: TWK - Tata Negara",
    "question": "Teori Perjanjian Masyarakat, diuraikan dengan jelas oleh...",
    "options": [
      {
        "label": "A",
        "text": "John Locke",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Montesquieu",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Machiavelli",
        "weight": 0
      },
      {
        "label": "D",
        "text": "J.J. Rousseau",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sistem Tata Negara",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sistem-tata--36-156",
    "number": 156,
    "sectionNumber": 36,
    "subtest": "TWK",
    "topic": "Sistem Tata Negara",
    "section": "BAB 1: TWK - Tata Negara",
    "question": "Teori Pemisahan Kekuasaan (Trias Politika), dikemukakan oleh...",
    "options": [
      {
        "label": "A",
        "text": "John Locke",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Montesquieu",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Machiav elli",
        "weight": 0
      },
      {
        "label": "D",
        "text": "J.J. Rousseau",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sistem Tata Negara",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sistem-tata--37-157",
    "number": 157,
    "sectionNumber": 37,
    "subtest": "TWK",
    "topic": "Sistem Tata Negara",
    "section": "BAB 1: TWK - Tata Negara",
    "question": "Teori Kedaulatan Rakyat, dikemukakan oleh...",
    "options": [
      {
        "label": "A",
        "text": "John Locke",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Montesquieu",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Machiav elli",
        "weight": 0
      },
      {
        "label": "D",
        "text": "J.J. Rousseau",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sistem Tata Negara",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sistem-tata--38-158",
    "number": 158,
    "sectionNumber": 38,
    "subtest": "TWK",
    "topic": "Sistem Tata Negara",
    "section": "BAB 1: TWK - Tata Negara",
    "question": "Teori Rule of Law menurut Dicey (1835-1922), mengandung unsur-unsur...",
    "options": [
      {
        "label": "A",
        "text": "Supremasi hukum",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Kesederajatan di depan hukum",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Hak asasi manusia",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Semua jawaban benar",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sistem Tata Negara",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sistem-tata--39-159",
    "number": 159,
    "sectionNumber": 39,
    "subtest": "TWK",
    "topic": "Sistem Tata Negara",
    "section": "BAB 1: TWK - Tata Negara",
    "question": "Tujuan negara menurut Immanuel Kant (1724-1804) adalah...",
    "options": [
      {
        "label": "A",
        "text": "Untuk melindungi hak dan kewajiban warga negara",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Untuk mengatur kehidupan masyarakat bernegara",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Untuk menjaga kesejahteraan masyarakat",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Semua jawaban benar",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sistem Tata Negara",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sistem-tata--40-160",
    "number": 160,
    "sectionNumber": 40,
    "subtest": "TWK",
    "topic": "Sistem Tata Negara",
    "section": "BAB 1: TWK - Tata Negara",
    "question": "Ciri-ciri negara hukum adalah...",
    "options": [
      {
        "label": "A",
        "text": "Pengakuan atas HAM termasuk pemisahan kekuasaan untuk menjamin HAM",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Pemerintah berdasarkan hukum",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Pengadilan untuk menyelesaikan masalah akibat pelanggaran HAM",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Semua jawaban benar",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sistem Tata Negara",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Sistem Tata Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pemerintah-p-1-161",
    "number": 161,
    "sectionNumber": 1,
    "subtest": "TWK",
    "topic": "Pemerintah Pusat & Daerah",
    "section": "BAB 1: TWK - Pemerintah Pusat & Daerah",
    "question": "Pemerintahan daerah adalah penyelenggaraan urusan pemerintahan oleh pemerintah daerah dan DPRD menurut asas otonomi dan tugas pembantuan. Yang dimaksud dengan tugas pembantuan adalah...",
    "options": [
      {
        "label": "A",
        "text": "Penyerahan wewenang pemerintahan oleh pemerintah kepada daerah otonom untuk mengurus pemerintahan dalam NKRI.",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Pelimpahan wewenang pemerintahan oleh pemerintah kepada gubernur sebagai wakil pemerintah kepada instansi vertikal di wilayah tertentu.",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Penugasan dari pemerintah kepada daerah dan atau desa dari pemerintah provinsi kepada kabupaten/kota dan atau desa untuk melakukan tugas tertentu.",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Wewenang, hak dan kewajiban daerah otonom untuk mengatur dan mengurus sendiri urusan pemerintah sesuai dengan peraturan perundang-undangan.",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pemerintah Pusat & Daerah",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pemerintah-p-2-162",
    "number": 162,
    "sectionNumber": 2,
    "subtest": "TWK",
    "topic": "Pemerintah Pusat & Daerah",
    "section": "BAB 1: TWK - Pemerintah Pusat & Daerah",
    "question": "Hak, wewenang dan kewajiban daerah otonomi untuk memgatur dan mengurus sendiri urusan pemerintahan dan kepentingan setempat sesuai dengan peraturan perundang-undangan disebut...",
    "options": [
      {
        "label": "A",
        "text": "Daerah otonomi",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Prinsip otonomi daerah",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Otonomi daerah",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Asas-asas otonomi daerah",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pemerintah Pusat & Daerah",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pemerintah-p-3-163",
    "number": 163,
    "sectionNumber": 3,
    "subtest": "TWK",
    "topic": "Pemerintah Pusat & Daerah",
    "section": "BAB 1: TWK - Pemerintah Pusat & Daerah",
    "question": "Daerah otonom adalah...",
    "options": [
      {
        "label": "A",
        "text": "Kesatuan masyarakat hukum yang mempunyai batas wilayah tertentu berwenang mengatur dan mengurus kepentingan masyarakat setempat menurut prakarsa sendiri.",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Kesatuan daerah yang mempunyai perangkat dan pemerintahan sendiri, mengurus kepentingan masyarakat di daerah menurut prakarsa sendiri.",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Kesatuan masyarakat hukum yang mempunyai batas wilayah tertentu berwenang mengatur dan mengurus kepentingan masyarakat setempat menurut prakarsa sendiri berdasarkan aspirasi masyarakat dalam sistem NKRI.",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Hak wewenang, dan kewajiban untuk mengatur dan mengurus sendiri urusan pemerintah dan kepentingan masyarakat setempat sesuai dengan peraturan perundang-undangan.",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pemerintah Pusat & Daerah",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pemerintah-p-4-164",
    "number": 164,
    "sectionNumber": 4,
    "subtest": "TWK",
    "topic": "Pemerintah Pusat & Daerah",
    "section": "BAB 1: TWK - Pemerintah Pusat & Daerah",
    "question": "Peraturan yang mengatur tentang pelaksanaan otonomi daerah, yaitu...",
    "options": [
      {
        "label": "A",
        "text": "UU No. 20 Tahun 2003",
        "weight": 0
      },
      {
        "label": "B",
        "text": "UU No. 32 Tahun 2004",
        "weight": 5
      },
      {
        "label": "C",
        "text": "UU No. 9 Tahun 1998",
        "weight": 0
      },
      {
        "label": "D",
        "text": "UU No. 39 Tahun 1999",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pemerintah Pusat & Daerah",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pemerintah-p-5-165",
    "number": 165,
    "sectionNumber": 5,
    "subtest": "TWK",
    "topic": "Pemerintah Pusat & Daerah",
    "section": "BAB 1: TWK - Pemerintah Pusat & Daerah",
    "question": "Undang-Undang No. 32 Tahun 2004 mengatur tentang...",
    "options": [
      {
        "label": "A",
        "text": "Pemerintahan Daerah",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Otonomi Daerah",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Pemerintahan Otonomi",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Daerah Otonom",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pemerintah Pusat & Daerah",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pemerintah-p-6-166",
    "number": 166,
    "sectionNumber": 6,
    "subtest": "TWK",
    "topic": "Pemerintah Pusat & Daerah",
    "section": "BAB 1: TWK - Pemerintah Pusat & Daerah",
    "question": "Yang disebut daerah otonom adalah...",
    "options": [
      {
        "label": "A",
        "text": "Negara",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Kabupaten",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Kecamatan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Kelurahan",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pemerintah Pusat & Daerah",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pemerintah-p-7-167",
    "number": 167,
    "sectionNumber": 7,
    "subtest": "TWK",
    "topic": "Pemerintah Pusat & Daerah",
    "section": "BAB 1: TWK - Pemerintah Pusat & Daerah",
    "question": "Yang termasuk ketentuan Otonomi Daerah, yaitu...",
    "options": [
      {
        "label": "A",
        "text": "Pemegang kekuasaan pemerintah daerah",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Kekuasaan tetap milik pemerintah pusat",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Kekuasaan milik negara bagian",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Kekuasaan milik pemerintah daerah",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pemerintah Pusat & Daerah",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pemerintah-p-8-168",
    "number": 168,
    "sectionNumber": 8,
    "subtest": "TWK",
    "topic": "Pemerintah Pusat & Daerah",
    "section": "BAB 1: TWK - Pemerintah Pusat & Daerah",
    "question": "Adapun pertimbangan-pertimbangan yang dijadikan dasar pembentukan daerah otonom menurut UU No. 32 Tahun 2004 adalah sebagai berikut, kecuali...",
    "options": [
      {
        "label": "A",
        "text": "Kemampuan ekonomi",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Potensi daerah",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Jumlah penduduk dan luas wilayah",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Keinginan pemerintah pusat",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pemerintah Pusat & Daerah",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pemerintah-p-9-169",
    "number": 169,
    "sectionNumber": 9,
    "subtest": "TWK",
    "topic": "Pemerintah Pusat & Daerah",
    "section": "BAB 1: TWK - Pemerintah Pusat & Daerah",
    "question": "Pengertian dekonsentrasi adalah ...",
    "options": [
      {
        "label": "A",
        "text": "Wewenang, hak dan kewajiban daerah otonom untuk mengatur dan mengurus sendiri urusan pemerintah sesuai dengan peraturan perundang-undangan.",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Penyerahan wewenang pemerintahan oleh pemerintah kepada daerah otonom untuk mengurus pemerintahan dalam NKRI.",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Pelimpahan wewenang pemerintahan oleh pemerintah kepada gubernur sebagai wakil pemerintah kepada instansi vertikal di wilayah tertentu.",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Kesatuan masyarakat hukum yang mempunyai batas-batas wilayah yang berwenang mengatur dan mengurus urusan pemerintahan dalam sistem NKRI.",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pemerintah Pusat & Daerah",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pemerintah-p-10-170",
    "number": 170,
    "sectionNumber": 10,
    "subtest": "TWK",
    "topic": "Pemerintah Pusat & Daerah",
    "section": "BAB 1: TWK - Pemerintah Pusat & Daerah",
    "question": "Penyerahan wewenang oleh pemerintah kepada daerah otonom dalam kerangka Negara Kesatuan Republik Indonesia merupakan pengertian...",
    "options": [
      {
        "label": "A",
        "text": "Desentralisasi",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Dekonsentrasi",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Tugas Pembantuan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Otonomi daerah",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pemerintah Pusat & Daerah",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pemerintah-p-11-171",
    "number": 171,
    "sectionNumber": 11,
    "subtest": "TWK",
    "topic": "Pemerintah Pusat & Daerah",
    "section": "BAB 1: TWK - Pemerintah Pusat & Daerah",
    "question": "Pelimpahan wewenang dari pemerintah kepada gubernur sebagai wakil pemerintah dan/atau perangkat pusat di daerah dinamakan...",
    "options": [
      {
        "label": "A",
        "text": "Tugas pembantuan",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Dekonsentrasi",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Otonomi daerah",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Desentralisasi",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pemerintah Pusat & Daerah",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pemerintah-p-12-172",
    "number": 172,
    "sectionNumber": 12,
    "subtest": "TWK",
    "topic": "Pemerintah Pusat & Daerah",
    "section": "BAB 1: TWK - Pemerintah Pusat & Daerah",
    "question": "Kesatuan masyarakat yang mempunyai batas daerah tertentu dan berwenang mengatur dan mengurus kepentingan masyarakat setempat menurut prakarsa sendiri berdasarkan aspirasi masyarakat dalam ikatan Negara Kesatuan Republik Indonesia merupakan pengertian dari...",
    "options": [
      {
        "label": "A",
        "text": "Daerah Administrasi",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Daerah Otonom",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Desa",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Daerah Propinsi",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pemerintah Pusat & Daerah",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pemerintah-p-13-173",
    "number": 173,
    "sectionNumber": 13,
    "subtest": "TWK",
    "topic": "Pemerintah Pusat & Daerah",
    "section": "BAB 1: TWK - Pemerintah Pusat & Daerah",
    "question": "Penugasan dari pemerintah kepada daerah dan desa serta dari daerah ke desa untuk melaksanakan tugas tertentu yang disertai pembiayaan, sarana, prasarana serta sumber daya manusia dengan kewajiban melaporkan pelaksanaannya dan mempertanggung-jawabkannya kepada yang menugaskan disebut...",
    "options": [
      {
        "label": "A",
        "text": "Tugas pemerintah",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Wilayah Administrasi",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Tugas Pembantuan",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Penugasan Daerah dan Desa",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pemerintah Pusat & Daerah",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pemerintah-p-14-174",
    "number": 174,
    "sectionNumber": 14,
    "subtest": "TWK",
    "topic": "Pemerintah Pusat & Daerah",
    "section": "BAB 1: TWK - Pemerintah Pusat & Daerah",
    "question": "Undang-Undang yang mengatur tentang Perimbangan Keuangan Pemerintah Pusat dan Daerah adalah...",
    "options": [
      {
        "label": "A",
        "text": "UU No. 20 Tahun 2004",
        "weight": 0
      },
      {
        "label": "B",
        "text": "UU No. 21 Tahun 2004",
        "weight": 0
      },
      {
        "label": "C",
        "text": "UU No. 32 Tahun 2004",
        "weight": 0
      },
      {
        "label": "D",
        "text": "UU No. 33 Tahun 2004",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pemerintah Pusat & Daerah",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pemerintah-p-15-175",
    "number": 175,
    "sectionNumber": 15,
    "subtest": "TWK",
    "topic": "Pemerintah Pusat & Daerah",
    "section": "BAB 1: TWK - Pemerintah Pusat & Daerah",
    "question": "Perangkat departemen dan atau lembaga pemerintah nondepartemen di daerah dinamakan...",
    "options": [
      {
        "label": "A",
        "text": "Instansi berwenang",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Instansi horizontal",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Instansi departemen",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Instansi vertikal",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pemerintah Pusat & Daerah",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pemerintah-p-16-176",
    "number": 176,
    "sectionNumber": 16,
    "subtest": "TWK",
    "topic": "Pemerintah Pusat & Daerah",
    "section": "BAB 1: TWK - Pemerintah Pusat & Daerah",
    "question": "Di bawah ini bidang-bidang yang masih menjadi kewenangan pemerintah pusat di daerah, kecuali ...",
    "options": [
      {
        "label": "A",
        "text": "Politik",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Agama",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Sosial budaya",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Keuangan",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pemerintah Pusat & Daerah",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pemerintah-p-17-177",
    "number": 177,
    "sectionNumber": 17,
    "subtest": "TWK",
    "topic": "Pemerintah Pusat & Daerah",
    "section": "BAB 1: TWK - Pemerintah Pusat & Daerah",
    "question": "Alasan yang tepat bagi bangsa Indonesia untuk melaksanakan otonomi daerah karena Indonesia ...",
    "options": [
      {
        "label": "A",
        "text": "Negara demokrasi berdasar hukum.",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Negara demokrasi berpenduduk besar",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Negara yang subur dan rakyatnya ramah",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Negara besar yang penduduknya majemuk",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pemerintah Pusat & Daerah",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pemerintah-p-18-178",
    "number": 178,
    "sectionNumber": 18,
    "subtest": "TWK",
    "topic": "Pemerintah Pusat & Daerah",
    "section": "BAB 1: TWK - Pemerintah Pusat & Daerah",
    "question": "Perhatikan pernyataan di bawah ini! 1. Keadilan 2. Pemerataan 3. Pengembangan kehidupan demokrasi 4. Pemanfaatan/eksploitasi sumber daya alam sebesar-besarnya. Dari pernyataan di atas yang merupakan tujuan pemberian otonomi kepada daerah ditunjukkan pada nomor...",
    "options": [
      {
        "label": "A",
        "text": "1, 2 dan 3",
        "weight": 5
      },
      {
        "label": "B",
        "text": "1 dan 3",
        "weight": 0
      },
      {
        "label": "C",
        "text": "2 dan 4",
        "weight": 0
      },
      {
        "label": "D",
        "text": "4",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pemerintah Pusat & Daerah",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pemerintah-p-19-179",
    "number": 179,
    "sectionNumber": 19,
    "subtest": "TWK",
    "topic": "Pemerintah Pusat & Daerah",
    "section": "BAB 1: TWK - Pemerintah Pusat & Daerah",
    "question": "Perhatikan pernyataan di bawah ini! 1. Adanya kewenangan pemerintah daerah 2. Adanya tugas pembantuan dari pusat 3. Adanya partisipasi aktif masyarakat daerah 4. Adanya pemilihan kepala daerah yang jujur dan adil. Dari pernyataan di atas yang menjadi nilai dasar hakikat terwujudnya otonomi daerah ditunjukkan pada nomor...",
    "options": [
      {
        "label": "A",
        "text": "1, 2 dan 3",
        "weight": 0
      },
      {
        "label": "B",
        "text": "1 dan 3",
        "weight": 5
      },
      {
        "label": "C",
        "text": "2 dan 4",
        "weight": 0
      },
      {
        "label": "D",
        "text": "4",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pemerintah Pusat & Daerah",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pemerintah-p-20-180",
    "number": 180,
    "sectionNumber": 20,
    "subtest": "TWK",
    "topic": "Pemerintah Pusat & Daerah",
    "section": "BAB 1: TWK - Pemerintah Pusat & Daerah",
    "question": "Perhatikan pernyataan di bawah ini ! 1. Moneter 2. Kesehatan 3. Politik luar negeri 4. Pekerjaan umum. Dari pernyataan di atas yang merupakan kewenangan daerah otonom menurut UU No. 32/2004 tentang Pemerintahan Daerah ditunjukkan pada nomor...",
    "options": [
      {
        "label": "A",
        "text": "1,2 dan 3",
        "weight": 0
      },
      {
        "label": "B",
        "text": "1 dan 3",
        "weight": 0
      },
      {
        "label": "C",
        "text": "2 dan 4",
        "weight": 5
      },
      {
        "label": "D",
        "text": "4 benar",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pemerintah Pusat & Daerah",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pemerintah-p-21-181",
    "number": 181,
    "sectionNumber": 21,
    "subtest": "TWK",
    "topic": "Pemerintah Pusat & Daerah",
    "section": "BAB 1: TWK - Pemerintah Pusat & Daerah",
    "question": "Berikut adalah prinsip-prinsip yang harus diperhatikan dalam menyelenggarakan otonomi daerah, kecuali...",
    "options": [
      {
        "label": "A",
        "text": "Didasarkan otonomi luas, nyata dan bertanggung jawab.",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Harus meningkatkan kemandirian daerah.",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Kekuasaan daerah untuk menyelenggarakan pemerintahan mencakup kewenangan semua bidang.",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Memperhatikan aspek demokrasi, keadilan, pemerataan potensi dan keragaman daerah.",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pemerintah Pusat & Daerah",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pemerintah-p-22-182",
    "number": 182,
    "sectionNumber": 22,
    "subtest": "TWK",
    "topic": "Pemerintah Pusat & Daerah",
    "section": "BAB 1: TWK - Pemerintah Pusat & Daerah",
    "question": "Dalam menyelenggarakan otonomi daerah harus mempertimbangkan hal-hal di bawah ini, kecuali...",
    "options": [
      {
        "label": "A",
        "text": "Harus menjamin hubungan yang serasi dengan pemerintah.",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Harus berorientasi pada peningkatan kesejahteraan masyarakat.",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Harus menjamin pembagian kekuasaan dan hasil dengan daerah lain.",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Harus menjamin terciptanya peluang kerja demi kesejahteraan masyarakat setempat.",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pemerintah Pusat & Daerah",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pemerintah-p-23-183",
    "number": 183,
    "sectionNumber": 23,
    "subtest": "TWK",
    "topic": "Pemerintah Pusat & Daerah",
    "section": "BAB 1: TWK - Pemerintah Pusat & Daerah",
    "question": "Otonomi daerah mendorong pemerintah daerah untuk memberdayakan masyarakat, menumbuhkan prakarsa dan kreativitas, meningkatkan partisipasi masyarakat serta...",
    "options": [
      {
        "label": "A",
        "text": "Meningkatkan peran dan fungsi DPRD.",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Menumbuhkan kemakmuran masyarakat setempat.",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Meningkatkan partisipasi dan peran perangkat daerah.",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Memberdayakan kepala daerah dan perangkat daerah otonom lainnya.",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pemerintah Pusat & Daerah",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pemerintah-p-24-184",
    "number": 184,
    "sectionNumber": 24,
    "subtest": "TWK",
    "topic": "Pemerintah Pusat & Daerah",
    "section": "BAB 1: TWK - Pemerintah Pusat & Daerah",
    "question": "Pemerintah daerah dalam menyelenggarakan wawasan pemerintahan memiliki hubungan dengan pemerintah dan dengan pemerintah daerah lainnya. Adapun hubungan pemerintah provinsi dengan pemerintah kabupaten/kota bersifat...",
    "options": [
      {
        "label": "A",
        "text": "Khusus",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Hierarkis",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Koordinatif",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Substantif",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pemerintah Pusat & Daerah",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pemerintah-p-25-185",
    "number": 185,
    "sectionNumber": 25,
    "subtest": "TWK",
    "topic": "Pemerintah Pusat & Daerah",
    "section": "BAB 1: TWK - Pemerintah Pusat & Daerah",
    "question": "Urusan pemerintah secara nyata ada dan berpotensi untuk meningkatkan kesejahteraan masyarakat sesuai dengan kondisi kekhasan dan potensi unggulan daerah merupakan urusan pemerintah kabupaten/kota yang bersifat...",
    "options": [
      {
        "label": "A",
        "text": "Wajib",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Sukarela",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Pilihan",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Khusus",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pemerintah Pusat & Daerah",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pemerintah-p-26-186",
    "number": 186,
    "sectionNumber": 26,
    "subtest": "TWK",
    "topic": "Pemerintah Pusat & Daerah",
    "section": "BAB 1: TWK - Pemerintah Pusat & Daerah",
    "question": "Pelaku utama dalam pelaksanaan otonomi daerah yaitu...",
    "options": [
      {
        "label": "A",
        "text": "Kepala Daerah",
        "weight": 0
      },
      {
        "label": "B",
        "text": "DPRD",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Pemerintah Daerah",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Masyarakat",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pemerintah Pusat & Daerah",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pemerintah-p-27-187",
    "number": 187,
    "sectionNumber": 27,
    "subtest": "TWK",
    "topic": "Pemerintah Pusat & Daerah",
    "section": "BAB 1: TWK - Pemerintah Pusat & Daerah",
    "question": "Dengan dibentuknya otonomi daerah maka pihak yang berwenang membuat peraturan daerah ialah...",
    "options": [
      {
        "label": "A",
        "text": "DPRD dan Kepala Daerah",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Presiden dan MPR",
        "weight": 0
      },
      {
        "label": "C",
        "text": "MPR dan DPR",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Bupati dan gubernur",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pemerintah Pusat & Daerah",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pemerintah-p-28-188",
    "number": 188,
    "sectionNumber": 28,
    "subtest": "TWK",
    "topic": "Pemerintah Pusat & Daerah",
    "section": "BAB 1: TWK - Pemerintah Pusat & Daerah",
    "question": "Pelaksanaan otonomi daerah harus didasarkan pada otonomi yang luas, nyata dan...",
    "options": [
      {
        "label": "A",
        "text": "Bertanggung jawab",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Terprogram",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Terkendali",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Seimbang",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pemerintah Pusat & Daerah",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pemerintah-p-29-189",
    "number": 189,
    "sectionNumber": 29,
    "subtest": "TWK",
    "topic": "Pemerintah Pusat & Daerah",
    "section": "BAB 1: TWK - Pemerintah Pusat & Daerah",
    "question": "Kedudukan DPRD terhadap kepala daerah dalam pemerintahan otonomi daerah adalah...",
    "options": [
      {
        "label": "A",
        "text": "Sejajar",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Lebih tinggi",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Lebih rendah",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Lembaga otonom",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pemerintah Pusat & Daerah",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pemerintah-p-30-190",
    "number": 190,
    "sectionNumber": 30,
    "subtest": "TWK",
    "topic": "Pemerintah Pusat & Daerah",
    "section": "BAB 1: TWK - Pemerintah Pusat & Daerah",
    "question": "Dengan diberlakukannya otonomi daerah, pemerintah daerah mempunyai kewenangan yang besar sehingga dapat melaksanakan pembangunan yang...",
    "options": [
      {
        "label": "A",
        "text": "Menguntungkan pejabat daerah",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Membantu pejabat di daerah",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Sesuai aspirasi masyarakat di daerah",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Meringankan pemerintah pusat",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pemerintah Pusat & Daerah",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pemerintah-p-31-191",
    "number": 191,
    "sectionNumber": 31,
    "subtest": "TWK",
    "topic": "Pemerintah Pusat & Daerah",
    "section": "BAB 1: TWK - Pemerintah Pusat & Daerah",
    "question": "Tugas dan wewenang DPRD antara lain...",
    "options": [
      {
        "label": "A",
        "text": "Membantu kepala daerah dalam mengelola keuangan daerah",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Membantu kepala daerah dalam melakukan seleksi pejabat di daerah",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Membentuk panitia pengawas pemilihan kepala daerah",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Memberhentikan kepala daerah apabila terjadi perselisihan pendapat",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pemerintah Pusat & Daerah",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pemerintah-p-32-192",
    "number": 192,
    "sectionNumber": 32,
    "subtest": "TWK",
    "topic": "Pemerintah Pusat & Daerah",
    "section": "BAB 1: TWK - Pemerintah Pusat & Daerah",
    "question": "Menurut UU No. 32 Tahun 2004 tentang pemerintahan daerah, yang menjadi kewajiban daerah dalam penyelenggaraan otonomi, yaitu...",
    "options": [
      {
        "label": "A",
        "text": "Memilih pemimpin daerah",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Mengatur dan mengurus sendiri urusan pemerintahannya",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Mengelola kekayaan daerah",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Mengembangkan kehidupan yang demokratis",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pemerintah Pusat & Daerah",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pemerintah-p-33-193",
    "number": 193,
    "sectionNumber": 33,
    "subtest": "TWK",
    "topic": "Pemerintah Pusat & Daerah",
    "section": "BAB 1: TWK - Pemerintah Pusat & Daerah",
    "question": "Di bawah ini merupakan asas penyelenggaraan pemerintahan di daerah, kecuali...",
    "options": [
      {
        "label": "A",
        "text": "Asas efisiensi",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Asas keterbukaan",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Asas kepatutan",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Asas kepastian hukum",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pemerintah Pusat & Daerah",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pemerintah-p-34-194",
    "number": 194,
    "sectionNumber": 34,
    "subtest": "TWK",
    "topic": "Pemerintah Pusat & Daerah",
    "section": "BAB 1: TWK - Pemerintah Pusat & Daerah",
    "question": "Pemerintah pusat dalam menyelenggarakan pemerintahan di daerah otonom menggunakan asas...",
    "options": [
      {
        "label": "A",
        "text": "Desentralisasi, tugas pembantuan dan otonomi",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Dekonsentrasi, desentralisasi dan tugas pembantuan",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Otonomi, tugas pembantuan dan dekonsentrasi",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Tugas pembantuan, kemajemukan, dan kepatutan",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pemerintah Pusat & Daerah",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pemerintah-p-35-195",
    "number": 195,
    "sectionNumber": 35,
    "subtest": "TWK",
    "topic": "Pemerintah Pusat & Daerah",
    "section": "BAB 1: TWK - Pemerintah Pusat & Daerah",
    "question": "Pemerintah daerah dalam mengatur dan menyelenggarakan urusan sendiri pemerintahannya menggunakan asas...",
    "options": [
      {
        "label": "A",
        "text": "Otonomi, dekonsentrasi dan tugas pembantuan",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Kepastian hukum, dekonsentrasi dan desentralisasi",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Tugas pembantuan, dekonsentrasi dan desentralisasi",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Kepastian hukum, otonomi dan tugas pembantuan",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pemerintah Pusat & Daerah",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pemerintah-p-36-196",
    "number": 196,
    "sectionNumber": 36,
    "subtest": "TWK",
    "topic": "Pemerintah Pusat & Daerah",
    "section": "BAB 1: TWK - Pemerintah Pusat & Daerah",
    "question": "Berikut ini yang bukan termasuk asas penyelenggaraan otonomi daerah adalah...",
    "options": [
      {
        "label": "A",
        "text": "Asas efisiensi",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Asas kepemimpinan",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Asas akuntabilitas",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Asas profesionalitas",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pemerintah Pusat & Daerah",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pemerintah-p-37-197",
    "number": 197,
    "sectionNumber": 37,
    "subtest": "TWK",
    "topic": "Pemerintah Pusat & Daerah",
    "section": "BAB 1: TWK - Pemerintah Pusat & Daerah",
    "question": "DPRD dalam menyelenggarakan pemerintahan daerah mempunyai fungsi yang strategis, yaitu...",
    "options": [
      {
        "label": "A",
        "text": "Legislasi, anggaran dan pengawasan",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Kebijakan, pengawasan dan organisasi",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Manajemen, legislasi dan anggaran",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Kontrol, pengawasan dan legislasi",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pemerintah Pusat & Daerah",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pemerintah-p-38-198",
    "number": 198,
    "sectionNumber": 38,
    "subtest": "TWK",
    "topic": "Pemerintah Pusat & Daerah",
    "section": "BAB 1: TWK - Pemerintah Pusat & Daerah",
    "question": "Perhatikan pernyataan di bawah ini ! 1. Mengelola aparatur daerah 2. Memungut pajak daerah dan retribusi daerah 3. Mendapatkan sumber-sumber pendapatan lain yang sah 4. Mewujudkan keadilan dan pemerataan. Dari pernyataan di atas yang merupakan hak daerah dalam penyelenggaraan otonomi ditunjukkan pada nomor...",
    "options": [
      {
        "label": "A",
        "text": "1,2 dan 3",
        "weight": 5
      },
      {
        "label": "B",
        "text": "1 dan 3",
        "weight": 0
      },
      {
        "label": "C",
        "text": "2 dan 4",
        "weight": 0
      },
      {
        "label": "D",
        "text": "4 benar",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pemerintah Pusat & Daerah",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pemerintah-p-39-199",
    "number": 199,
    "sectionNumber": 39,
    "subtest": "TWK",
    "topic": "Pemerintah Pusat & Daerah",
    "section": "BAB 1: TWK - Pemerintah Pusat & Daerah",
    "question": "Perhatikan pernyataan di bawah ini ! 1. Dekonsentrasi 2. Desentralisasi 3. Tugas Pembantuan 4. Otonomi. Pemerintah pusat dalam menyelenggarakan pemerintahan di daerah otonom menggunakan asas yang ditunjukkan pada nomor...",
    "options": [
      {
        "label": "A",
        "text": "1,2 dan 3",
        "weight": 5
      },
      {
        "label": "B",
        "text": "1 dan 3",
        "weight": 0
      },
      {
        "label": "C",
        "text": "2 dan 4",
        "weight": 0
      },
      {
        "label": "D",
        "text": "4 benar",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pemerintah Pusat & Daerah",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-pemerintah-p-40-200",
    "number": 200,
    "sectionNumber": 40,
    "subtest": "TWK",
    "topic": "Pemerintah Pusat & Daerah",
    "section": "BAB 1: TWK - Pemerintah Pusat & Daerah",
    "question": "Perhatikan pernyataan di bawah ini ! 1. Memimpin penyelenggaraan pemerintahan daerah berdasarkan kebijakan yang ditetapkan bersama dengan DPRD 2. Menyusun dan mengajukan rancangan Perda tentang APBD kepada DPRD untuk dibahas dan ditetapkan bersama 3. Mengupayakan terlaksananya kewajiban-kewajiban daerah 4. Memimpin penyelenggaraan pemerintahan daerah berdasarkan kepemimpinan yang adil, tegas dan berwibawa. Kepala daerah dalam mengatur dan menyelenggarakan urusan sendiri pemerintahannya mempunyai tugas dan wewenang yang ditunjukkan pada nomor...",
    "options": [
      {
        "label": "A",
        "text": "1,2 dan 3",
        "weight": 5
      },
      {
        "label": "B",
        "text": "1 dan 3",
        "weight": 0
      },
      {
        "label": "C",
        "text": "2 dan 4",
        "weight": 0
      },
      {
        "label": "D",
        "text": "4 benar",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Pemerintah Pusat & Daerah",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Pemerintah Pusat & Daerah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sejarah-indo-1-201",
    "number": 201,
    "sectionNumber": 1,
    "subtest": "TWK",
    "topic": "Sejarah Indonesia",
    "section": "BAB 1: TWK - Sejarah Indonesia",
    "question": "Bangsa Indonesia menggunakan sistem Demokrasi Liberal dengan UUDS 1950 pada tahun...",
    "options": [
      {
        "label": "A",
        "text": "1950 – 1965",
        "weight": 0
      },
      {
        "label": "B",
        "text": "1949 – 1950",
        "weight": 0
      },
      {
        "label": "C",
        "text": "1950 – 1959",
        "weight": 5
      },
      {
        "label": "D",
        "text": "1950 – 1960",
        "weight": 0
      },
      {
        "label": "E",
        "text": "1950 – 1955",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sejarah Indonesia",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sejarah-indo-2-202",
    "number": 202,
    "sectionNumber": 2,
    "subtest": "TWK",
    "topic": "Sejarah Indonesia",
    "section": "BAB 1: TWK - Sejarah Indonesia",
    "question": "Pemilihan umum (Pemilu) yang pertama di Indonesia pada 1955 dilaksanakan pada masa kabinet...",
    "options": [
      {
        "label": "A",
        "text": "Sukiman",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Ali Sastroamijoyo",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Natsir",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Burhanudin Harahap",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Wilopo",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sejarah Indonesia",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sejarah-indo-3-203",
    "number": 203,
    "sectionNumber": 3,
    "subtest": "TWK",
    "topic": "Sejarah Indonesia",
    "section": "BAB 1: TWK - Sejarah Indonesia",
    "question": "Latar belakang lahirnya Dekrit Presiden 5 Juli 1959 adalah... 1. Adanya konfrontasi dengan Malaysia karena masalah perbatasan 2. Semakin banyaknya organisasi PKI pada masa pemerintahan Soekarno 3. Gagalnya Konstituante melaksanakan tugas menyusun Undang-undang baru 4. Kabinet sering berganti-ganti karena kurangnya dukungan partai terhadap partai yang berkuasa 5. Banyaknya gerakan separatis yang ingin melepaskan diri dari negara kesatuan Republik Indonesia. Pernyataan yang benar...",
    "options": [
      {
        "label": "A",
        "text": "3, 4 dan 5",
        "weight": 5
      },
      {
        "label": "B",
        "text": "2, 3, dan 4",
        "weight": 0
      },
      {
        "label": "C",
        "text": "3 dan 5",
        "weight": 0
      },
      {
        "label": "D",
        "text": "2 dan 4",
        "weight": 0
      },
      {
        "label": "E",
        "text": "1, 2 dan 3",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sejarah Indonesia",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sejarah-indo-4-204",
    "number": 204,
    "sectionNumber": 4,
    "subtest": "TWK",
    "topic": "Sejarah Indonesia",
    "section": "BAB 1: TWK - Sejarah Indonesia",
    "question": "Sesuai hasil KMB bahwa masalah Irian Barat ditunda dalam jangka waktu 1 tahun, akan tetapi hingga waktu yang ditentukan Irian tetap belum dikembalikan oleh Belanda, untuk itulah bangsa Indonesia mengusahakan kembalinya Irian Barat diawali oleh...",
    "options": [
      {
        "label": "A",
        "text": "Kabinet Natsir",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Kabinet Burhanudin Harahap",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Kabinet Wilopo",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Kabinet Ali Sastroamijoyo",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Kabinet Sukiman",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sejarah Indonesia",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sejarah-indo-5-205",
    "number": 205,
    "sectionNumber": 5,
    "subtest": "TWK",
    "topic": "Sejarah Indonesia",
    "section": "BAB 1: TWK - Sejarah Indonesia",
    "question": "Di era Demokrasi terpimpin Soekarno sering berpidato mengatakan slogan Nefo and Oldefo. Oldefo menurut konsep Presiden Sukarno adalah...",
    "options": [
      {
        "label": "A",
        "text": "Negara-negara blok Timur",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Negara-negara yang tergabung dalam Gerakan Non Blok",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Negara-negara Imperialis Barat",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Negara-negara terbelakang",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Negara-negara yang tertindas oleh negara-negara Imperialis",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sejarah Indonesia",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sejarah-indo-6-206",
    "number": 206,
    "sectionNumber": 6,
    "subtest": "TWK",
    "topic": "Sejarah Indonesia",
    "section": "BAB 1: TWK - Sejarah Indonesia",
    "question": "Dekrit Presiden 5 Juli 1959 berisi tentang: 1. Kembali ke UUD 1945 2. Tidak berlakunya UUDS 1950 3. Pembentukan MPRS dan DPAS 4. Pembentukan Kabinet Presidensiil dan Demokrasi Terpimpin. Pernyataan yang benar adalah...",
    "options": [
      {
        "label": "A",
        "text": "1, 3, 4",
        "weight": 0
      },
      {
        "label": "B",
        "text": "2, 3, 4",
        "weight": 0
      },
      {
        "label": "C",
        "text": "3 dan 4",
        "weight": 0
      },
      {
        "label": "D",
        "text": "1, 2, 3",
        "weight": 5
      },
      {
        "label": "E",
        "text": "2 dan 3",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sejarah Indonesia",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sejarah-indo-7-207",
    "number": 207,
    "sectionNumber": 7,
    "subtest": "TWK",
    "topic": "Sejarah Indonesia",
    "section": "BAB 1: TWK - Sejarah Indonesia",
    "question": "Peran aktif Indonesia di dunia internasional pada masa Demokrasi Terpimpin adalah... kecuali",
    "options": [
      {
        "label": "A",
        "text": "Indonesia berhasil melaksanakan Asean Games IV di Jakarta berlangsung pada 24 Agustus sampai 4 September 1962",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Indonesia ikut aktif mengirimkan Pasukan Garuda II ke Kongo tergabung dalam pasukan perdamaian PBB UNOC",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Indonesia ikut memprakarsai berdirinya Gerakan Non Blok 1963",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Indonesia mengambil sikap konfrontasi dengan barat, dengan alasan negara-negara barat tidak mendukung Indonesia mendapatkan kembali Irian Barat",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Pidato Soekarno dalam sidang umum PBB pada 30 September 1960 berjudul 'Membangun Dunia Baru' (To Build The World a New) mendapat sambutan positif dari negara-negara lain",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sejarah Indonesia",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sejarah-indo-8-208",
    "number": 208,
    "sectionNumber": 8,
    "subtest": "TWK",
    "topic": "Sejarah Indonesia",
    "section": "BAB 1: TWK - Sejarah Indonesia",
    "question": "Salah satu pelaksanaan Dekrit Presiden 5 Juli 1959 adalah pembentukan Kabinet Kerja. Adapun yang menjabat sebagai Wakil Presiden pada kabinet tersebut adalah...",
    "options": [
      {
        "label": "A",
        "text": "A.H. Nasution",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Ir. Djuanda",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Soebandrio",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Moch. Hatta",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Moh. Yamin",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sejarah Indonesia",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sejarah-indo-9-209",
    "number": 209,
    "sectionNumber": 9,
    "subtest": "TWK",
    "topic": "Sejarah Indonesia",
    "section": "BAB 1: TWK - Sejarah Indonesia",
    "question": "Tujuan dari peristiwa Gerakan 30 September adalah...",
    "options": [
      {
        "label": "A",
        "text": "Melanggengkan ideologi Pancasila",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Memajukan kesejahteraan masyarakat",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Membantu memberantas penyelewengan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Mewujudkan tatanan kehidupan Pancasila",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Mengganti ideologi Pancasila menjadi Komunis",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sejarah Indonesia",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sejarah-indo-10-210",
    "number": 210,
    "sectionNumber": 10,
    "subtest": "TWK",
    "topic": "Sejarah Indonesia",
    "section": "BAB 1: TWK - Sejarah Indonesia",
    "question": "Berikut ini yang termasuk partai-partai Nasakom pemikiran Presiden Soekarno yaitu...",
    "options": [
      {
        "label": "A",
        "text": "Masyumi, NU dan PKI",
        "weight": 0
      },
      {
        "label": "B",
        "text": "PNI, NU dan PKI",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Masyumi, NU dan Muhammadiyah",
        "weight": 0
      },
      {
        "label": "D",
        "text": "PNI, Masyumi dan PKI",
        "weight": 0
      },
      {
        "label": "E",
        "text": "PNI, Muhammadiyah dan PKI",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sejarah Indonesia",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sejarah-indo-11-211",
    "number": 211,
    "sectionNumber": 11,
    "subtest": "TWK",
    "topic": "Sejarah Indonesia",
    "section": "BAB 1: TWK - Sejarah Indonesia",
    "question": "Gerakan separatis merupakan ancaman disintegrasi bangsa. Salah satunya adanya gerakan Darul Islam/Tentara Islam Indonesia (DI/TII), yang pertama kali muncul di daerah...",
    "options": [
      {
        "label": "A",
        "text": "Jawa Tengah",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Aceh",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Sulawesi Selatan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Jawa Barat",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Kalimantan Selatan",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sejarah Indonesia",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sejarah-indo-12-212",
    "number": 212,
    "sectionNumber": 12,
    "subtest": "TWK",
    "topic": "Sejarah Indonesia",
    "section": "BAB 1: TWK - Sejarah Indonesia",
    "question": "Terdapat beberapa alasan untuk mendukung pelaksanaan Demokrasi Terpimpin. Legitimasi munculnya Demokrasi Terpimpin di Indonesia adalah berdasarkan...",
    "options": [
      {
        "label": "A",
        "text": "Dekrit Presiden 5 Juli 1959",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Pancasila terutama sila ke-4",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Pembukaan UUD 1945 alinea ke-4",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Keputusan Presiden sebagai Pemimpin Besar Revolusi",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Hasil Pemilu tahun 1955",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sejarah Indonesia",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sejarah-indo-13-213",
    "number": 213,
    "sectionNumber": 13,
    "subtest": "TWK",
    "topic": "Sejarah Indonesia",
    "section": "BAB 1: TWK - Sejarah Indonesia",
    "question": "Pemilu 1955 dan Dekrit 1959 merupakan momen penting dalam menguatkan isu munculnya Demokrasi Terpimpin. Salah satu latar belakang munculnya Demokrasi Terpimpin adalah adanya kegagalan Konstituante dalam merumuskan...",
    "options": [
      {
        "label": "A",
        "text": "UUD RIS",
        "weight": 0
      },
      {
        "label": "B",
        "text": "UUD 1945",
        "weight": 0
      },
      {
        "label": "C",
        "text": "UUDS 1950",
        "weight": 0
      },
      {
        "label": "D",
        "text": "UUD Baru",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Konstitusi",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sejarah Indonesia",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sejarah-indo-14-214",
    "number": 214,
    "sectionNumber": 14,
    "subtest": "TWK",
    "topic": "Sejarah Indonesia",
    "section": "BAB 1: TWK - Sejarah Indonesia",
    "question": "Sebagai bagian dari aksi menentang terhadap OLDEFO (Barat) Indonesia juga melakukan politik konfrontasi dengan Malaysia dengan alasan... 1. Malaysia dianggap sebagai proyek Nekolim (Neo Kolonialisme-Imperialisme) 2. Indonesia merasa tidak cocok dengan barat maka sewajarnya kalau keluar dari PBB 3. Diangkatnya Malaysia sebagai anggota tidak tetap Dewan Keamanan PBB 4. Dwikora dibentuk dalam rangka menghadapi Malaysia, namun anggota-anggotanya banyak yang terbunuh 5. Sikap yang tidak bersahabat dari Malaysia ini ditunjukkan sampai saat ini, yaitu masalah TKI/TKW. Alasan Indonesia melakukan konfrontasi dengan Malaysia adalah...",
    "options": [
      {
        "label": "A",
        "text": "2, 3, dan 5",
        "weight": 0
      },
      {
        "label": "B",
        "text": "2, 4 dan 5",
        "weight": 0
      },
      {
        "label": "C",
        "text": "1 dan 3",
        "weight": 5
      },
      {
        "label": "D",
        "text": "2 dan 4",
        "weight": 0
      },
      {
        "label": "E",
        "text": "1, 2 dan 3",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sejarah Indonesia",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sejarah-indo-15-215",
    "number": 215,
    "sectionNumber": 15,
    "subtest": "TWK",
    "topic": "Sejarah Indonesia",
    "section": "BAB 1: TWK - Sejarah Indonesia",
    "question": "Gerakan 30 September 1965 yang dilakukan oleh PKI dipimpin oleh...",
    "options": [
      {
        "label": "A",
        "text": "Jenderal A.H Nasution",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Kolonel Sarwo Edhi Wibowo",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Letkol Untung",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Mayjen Soeharto",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Kolonel Katamso",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sejarah Indonesia",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sejarah-indo-16-216",
    "number": 216,
    "sectionNumber": 16,
    "subtest": "TWK",
    "topic": "Sejarah Indonesia",
    "section": "BAB 1: TWK - Sejarah Indonesia",
    "question": "Indonesia keluar sebagai anggota organisasi PBB saat masa pemerintahan Presiden Soekarno pada ...",
    "options": [
      {
        "label": "A",
        "text": "28 September 1966",
        "weight": 0
      },
      {
        "label": "B",
        "text": "7 Januari 1965",
        "weight": 5
      },
      {
        "label": "C",
        "text": "28 September 1950",
        "weight": 0
      },
      {
        "label": "D",
        "text": "7 Januari 1964",
        "weight": 0
      },
      {
        "label": "E",
        "text": "7 Januari 1966",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sejarah Indonesia",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sejarah-indo-17-217",
    "number": 217,
    "sectionNumber": 17,
    "subtest": "TWK",
    "topic": "Sejarah Indonesia",
    "section": "BAB 1: TWK - Sejarah Indonesia",
    "question": "Yang dimaksud dengan Angkatan Kelima yang disampaikan PKI pada masa Demokrasi Terpimpin adalah...",
    "options": [
      {
        "label": "A",
        "text": "Laskar-laskar perjuangan yang dibentuk oleh para pemuda di berbagai daerah",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Buruh dan petani yang dipersenjatai",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Kekuatan pertahanan yang dimobilisasi pemerintah",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Kekuatan pertahanan di luar empat angkatan yang sudah ada",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Kekuatan militer yang digalang oleh rakyat",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sejarah Indonesia",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sejarah-indo-18-218",
    "number": 218,
    "sectionNumber": 18,
    "subtest": "TWK",
    "topic": "Sejarah Indonesia",
    "section": "BAB 1: TWK - Sejarah Indonesia",
    "question": "Faktor utama yang menyebabkan Indonesia keluar dari keanggotaan PBB karena...",
    "options": [
      {
        "label": "A",
        "text": "PBB tidak membantu kemelut politik di Indonesia",
        "weight": 0
      },
      {
        "label": "B",
        "text": "PBB tidak dapat membantu menyelesaikan masalah Irian Barat",
        "weight": 0
      },
      {
        "label": "C",
        "text": "PBB dikuasai negara-negara imperialis",
        "weight": 0
      },
      {
        "label": "D",
        "text": "PBB secara diam-diam membantu pemberontakan PRRI/Permesta",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Malaysia diangkat menjadi anggota tidak tetap Dewan Keamanan PBB",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sejarah Indonesia",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sejarah-indo-19-219",
    "number": 219,
    "sectionNumber": 19,
    "subtest": "TWK",
    "topic": "Sejarah Indonesia",
    "section": "BAB 1: TWK - Sejarah Indonesia",
    "question": "Konsep pemikiran Presiden Soekarno masa Demokrasi Terpimpin di masa beliau mempersatukan masyarakat Indonesia dari berbagai golongan nasionalis, agama dan komunis, dikenal dengan istilah...",
    "options": [
      {
        "label": "A",
        "text": "OLDEFO",
        "weight": 0
      },
      {
        "label": "B",
        "text": "NEFO",
        "weight": 0
      },
      {
        "label": "C",
        "text": "NASAKOM",
        "weight": 5
      },
      {
        "label": "D",
        "text": "USDEK",
        "weight": 0
      },
      {
        "label": "E",
        "text": "MANIKEBU",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sejarah Indonesia",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sejarah-indo-20-220",
    "number": 220,
    "sectionNumber": 20,
    "subtest": "TWK",
    "topic": "Sejarah Indonesia",
    "section": "BAB 1: TWK - Sejarah Indonesia",
    "question": "Pada masa sistem Demokrasi Terpimpin yang berlangsung di Indonesia pada 1959 sampai 1965, politik luar negeri Indonesia adalah...",
    "options": [
      {
        "label": "A",
        "text": "politik luar negeri yang bebas dan aktif",
        "weight": 0
      },
      {
        "label": "B",
        "text": "politik luar negeri memihak Blok Barat",
        "weight": 0
      },
      {
        "label": "C",
        "text": "politik luar negeri memihak pada Blok Timur",
        "weight": 5
      },
      {
        "label": "D",
        "text": "politik luar negeri memihak Blok Timur Tengah",
        "weight": 0
      },
      {
        "label": "E",
        "text": "politik luar negeri dapat menguntungkan Indonesia",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sejarah Indonesia",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sejarah-indo-21-221",
    "number": 221,
    "sectionNumber": 21,
    "subtest": "TWK",
    "topic": "Sejarah Indonesia",
    "section": "BAB 1: TWK - Sejarah Indonesia",
    "question": "Seorang Polisi yang memberikan petunjuk tempat jenazah para petinggi AD dikuburkan, bernama...",
    "options": [
      {
        "label": "A",
        "text": "Letkol Untung",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Kopral Satu Sukitman",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Kopral Joko",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Kapten Sunaryo",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Kapten Suroso",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sejarah Indonesia",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sejarah-indo-22-222",
    "number": 222,
    "sectionNumber": 22,
    "subtest": "TWK",
    "topic": "Sejarah Indonesia",
    "section": "BAB 1: TWK - Sejarah Indonesia",
    "question": "Gedung RRI dan Telekomunikasi dapat diambilalih oleh AD dari tangan PKI, di bawah pimpinan...",
    "options": [
      {
        "label": "A",
        "text": "Kolonel Sarwo Edhi Wibowo",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Jenderal A.H. Nasution",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Kolonel Katamso",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Brigjen Sutoyo Siswanto",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Mayjen Soeharto",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sejarah Indonesia",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sejarah-indo-23-223",
    "number": 223,
    "sectionNumber": 23,
    "subtest": "TWK",
    "topic": "Sejarah Indonesia",
    "section": "BAB 1: TWK - Sejarah Indonesia",
    "question": "Banyak tokoh sejarawan yang berpendapat mengenai definisi sejarah. Secara umum definisi sejarah adalah...",
    "options": [
      {
        "label": "A",
        "text": "Ilmu pengetahuan yang mempelajari peradaban manusia dari bentuk yang paling sederhana sampai dengan yang paling maju",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Ilmu pengetahuan yang mempelajari asal-usul terjadinya dan perkembangan kehidupan manusia pada masa lampau",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Ilmu pengetahuan yang mempelajari makhluk hidup yang punah",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Ilmu pengetahuan yang mempelajari segala peristiwa atau kejadian yang terjadi pada masa lampau dalam kehidupan manusia",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Ilmu pengetahuan yang mempelajari keadaan dan sifat-sifat makhluk hidup",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sejarah Indonesia",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sejarah-indo-24-224",
    "number": 224,
    "sectionNumber": 24,
    "subtest": "TWK",
    "topic": "Sejarah Indonesia",
    "section": "BAB 1: TWK - Sejarah Indonesia",
    "question": "Kepercayaan yang dianut masyarakat pada masa perundagian tentang kehidupan setelah mati dapat dilihat dari peralatan yang mereka buat yaitu...",
    "options": [
      {
        "label": "A",
        "text": "Nekara perunggu",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Bejana perunggu",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Manik-manik",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Chopper",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Kapak corong",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sejarah Indonesia",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sejarah-indo-25-225",
    "number": 225,
    "sectionNumber": 25,
    "subtest": "TWK",
    "topic": "Sejarah Indonesia",
    "section": "BAB 1: TWK - Sejarah Indonesia",
    "question": "Tindakan pertama yang dilakukan Mayjen Soeharto setelah menerima Supersemar adalah...",
    "options": [
      {
        "label": "A",
        "text": "Membentuk Kabinet Ampera",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Meredam demonstrasi mahasiswa di Jakarta",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Membubarkan PKI dan ormas-ormasnya",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Melakukan pendekatan terhadap tokoh-tokoh yang terlibat G.30.S/PKI 1965",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Mengadili tokoh-tokoh yang terlibat dalam penculikan petinggi AD",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sejarah Indonesia",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sejarah-indo-26-226",
    "number": 226,
    "sectionNumber": 26,
    "subtest": "TWK",
    "topic": "Sejarah Indonesia",
    "section": "BAB 1: TWK - Sejarah Indonesia",
    "question": "Strategi PKI untuk mengembangkan sayap komunisnya di Indonesia adalah dengan jalan infiltrasi (menyusupkan) orang-orangnya ke dalam partai dan pemerintah untuk membuat kekacauan, menghembuskan isu dan fitnah, melakukan konfrontasi secara terbuka bagi upaya mengkomuniskan Indonesia. Dalam rangka memperluas pengaruhnya, PKI membentuk Biro Khusus yang dipimpin oleh tokoh ketua PKI itu sendiri, yang waktu itu dipimpin oleh...",
    "options": [
      {
        "label": "A",
        "text": "Muso",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Darsono",
        "weight": 0
      },
      {
        "label": "C",
        "text": "D.N. Aidit",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Semaun",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Subandrio",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sejarah Indonesia",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sejarah-indo-27-227",
    "number": 227,
    "sectionNumber": 27,
    "subtest": "TWK",
    "topic": "Sejarah Indonesia",
    "section": "BAB 1: TWK - Sejarah Indonesia",
    "question": "Perhatikan data berikut: 1. Marshall Plan 2. Molotov Plan 3. Truman Doctrine 4. Doktrin Brezhnev 5. Monroe Doctrine. Dari data di atas, yang termasuk containment policy dari Amerika Serikat untuk membendung perluasan komunisme Uni Soviet adalah...",
    "options": [
      {
        "label": "A",
        "text": "1, 3 dan 5",
        "weight": 5
      },
      {
        "label": "B",
        "text": "3, 4 dan 5",
        "weight": 0
      },
      {
        "label": "C",
        "text": "1, 2 dan 4",
        "weight": 0
      },
      {
        "label": "D",
        "text": "1, 2, 3 dan 4",
        "weight": 0
      },
      {
        "label": "E",
        "text": "1, 2 dan 3",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sejarah Indonesia",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sejarah-indo-28-228",
    "number": 228,
    "sectionNumber": 28,
    "subtest": "TWK",
    "topic": "Sejarah Indonesia",
    "section": "BAB 1: TWK - Sejarah Indonesia",
    "question": "Demokrasi Terpimpin membawa efek domino bagi pemerintahan yang dipimpin oleh Sukarno. Hal ini dikarenakan Sukarno tidak menggunakan GBHN dalam menjalankan pemerintahannya, serta sikap dan sifat otoriter pimpinan yang di lakukan oleh Sukarno menyebabkan Parlemen (DPR/MPR) mulai tidak respek kepada Sukarno. Dalam salah satu pertanggungjawaban Presiden sebagai mandataris MPR, Soekarno berpidato. Pidato pertanggungjawaban Presiden Soekarno dihadapan sidang MPRS diberi judul...",
    "options": [
      {
        "label": "A",
        "text": "Gestapu",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Ampera",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Trikora",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Nawaksara",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Manifesto",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sejarah Indonesia",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sejarah-indo-29-229",
    "number": 229,
    "sectionNumber": 29,
    "subtest": "TWK",
    "topic": "Sejarah Indonesia",
    "section": "BAB 1: TWK - Sejarah Indonesia",
    "question": "Tiga tokoh perwira tinggi militer yang mengawal Supersemar adalah...",
    "options": [
      {
        "label": "A",
        "text": "Simbolon, Ahmad Husein, M. Yusuf",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Basuki Rahmat, M. Panggabean, A. Yani",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Amir Mahmud, Amir Fatah, Tan Malaka",
        "weight": 0
      },
      {
        "label": "D",
        "text": "M. Yusuf, Basuki Rahmat, Amir Mahmud",
        "weight": 5
      },
      {
        "label": "E",
        "text": "A. Yani, R. Suprapto, D.I. Panjaitan",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sejarah Indonesia",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sejarah-indo-30-230",
    "number": 230,
    "sectionNumber": 30,
    "subtest": "TWK",
    "topic": "Sejarah Indonesia",
    "section": "BAB 1: TWK - Sejarah Indonesia",
    "question": "Salah satu tuntutan dari kesatuan-kesatuan aksi dalam Tritura, yang mengacu dalam penyempurnaan aparatur pemerintahan Orde Lama adalah...",
    "options": [
      {
        "label": "A",
        "text": "Turunkan harga-harga barang",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Siap untuk mobilisasi umum",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Bubarkan PKI beserta ormasnya",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Bubarkan Kabinet Dwikora",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Perhebat ketahanan revolusi",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sejarah Indonesia",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sejarah-indo-31-231",
    "number": 231,
    "sectionNumber": 31,
    "subtest": "TWK",
    "topic": "Sejarah Indonesia",
    "section": "BAB 1: TWK - Sejarah Indonesia",
    "question": "Kegiatan dalam penelitian sejarah yang terkait dengan mengumpulkan dokumen, arsip atau bahan yang bersifat arkeologis disebut...",
    "options": [
      {
        "label": "A",
        "text": "Heuristik",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Interpretasi",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Artefak",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Verifikatif",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Historiografi",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sejarah Indonesia",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sejarah-indo-32-232",
    "number": 232,
    "sectionNumber": 32,
    "subtest": "TWK",
    "topic": "Sejarah Indonesia",
    "section": "BAB 1: TWK - Sejarah Indonesia",
    "question": "Alasan sejarah sebagai suatu peristiwa tidak dapat berulang adalah...",
    "options": [
      {
        "label": "A",
        "text": "Peristiwa di masa lampau tidak dapat diteliti secara berulang-ulang",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Setiap peristiwa selalu terjadi di dalam ruang dan waktu yang berbeda dengan peristiwa yang lain",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Setiap kisah dari suatu peristiwa sejarah tidak dapat mengulang kisah sejarah yang sama",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Sulit menemukan bukti-bukti yang dapat digunakan untuk mengulang peristiwa di masa lampau",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Pelaku dan saksi sejarah tidak dapat menceritakan peristiwa yang sama dengan tafsir yang sama",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sejarah Indonesia",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sejarah-indo-33-233",
    "number": 233,
    "sectionNumber": 33,
    "subtest": "TWK",
    "topic": "Sejarah Indonesia",
    "section": "BAB 1: TWK - Sejarah Indonesia",
    "question": "Sumber sejarah berupa prasasti, kronik, babad, hikayat termasuk dalam...",
    "options": [
      {
        "label": "A",
        "text": "Sumber lisan",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Sumber benda",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Sumber rekaman",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Sumber tertulis",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Sumber primer",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sejarah Indonesia",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sejarah-indo-34-234",
    "number": 234,
    "sectionNumber": 34,
    "subtest": "TWK",
    "topic": "Sejarah Indonesia",
    "section": "BAB 1: TWK - Sejarah Indonesia",
    "question": "Indonesia merupakan salah satu tempat yang banyak ditemukan fosil manusia purba. Salah satu fosil manusia purba yang ditemukan pada kala Holosen adalah...",
    "options": [
      {
        "label": "A",
        "text": "Homo Wajakensis",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Homo Sapiens",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Meganthropus Palaeojavanicus",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Pithecanthropus Erectus",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Homo Soloensis",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sejarah Indonesia",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sejarah-indo-35-235",
    "number": 235,
    "sectionNumber": 35,
    "subtest": "TWK",
    "topic": "Sejarah Indonesia",
    "section": "BAB 1: TWK - Sejarah Indonesia",
    "question": "Kebudayaan Megalitikum telah menghasilkan banyak bangunan-bangunan. Bangunan yang berupa tiang atau tugu batu yang dibuat sebagai tanda peringatan terhadap arwah nenek moyang adalah...",
    "options": [
      {
        "label": "A",
        "text": "Waruga",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Menhir",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Dolmen",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Punden berundak",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Arca batu",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sejarah Indonesia",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sejarah-indo-36-236",
    "number": 236,
    "sectionNumber": 36,
    "subtest": "TWK",
    "topic": "Sejarah Indonesia",
    "section": "BAB 1: TWK - Sejarah Indonesia",
    "question": "Dalam agama Hindu bersifat Polytheisme yaitu menyembah banyak dewa, namun yang paling banyak disembah adalah Dewa Trimurti yang terdiri atas...",
    "options": [
      {
        "label": "A",
        "text": "Dewa Wisnu, Dewa Syiwa, Dewa Brahma",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Dewa Ganesha, Dewa Wisnu, Dewa Siwa",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Dewa Syiwa, Dewa Brahma, Dewa Krisna",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Dewa Krisna, Dewa Brahma, Dewa Ganesha",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Dewa Brahma, Dewa Ganesha, Dewa Indra",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sejarah Indonesia",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sejarah-indo-37-237",
    "number": 237,
    "sectionNumber": 37,
    "subtest": "TWK",
    "topic": "Sejarah Indonesia",
    "section": "BAB 1: TWK - Sejarah Indonesia",
    "question": "Letak geografis Sriwijaya yang berada di antara Tiongkok dan India menjadikan kerajaan tersebut...",
    "options": [
      {
        "label": "A",
        "text": "Terlibat dalam peperangan dengan kerajaan-kerajaan di Jawa dan Sumatra",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Ingin menguasai seluruh wilayah Nusantara",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Bersaing dengan Kerajaan Singosari di Jawa Timur",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Memegang peranan penting dalam perdagangan internasional Asia Tenggara",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Terkenal sebagai kerajaan maritim yang disegani",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sejarah Indonesia",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sejarah-indo-38-238",
    "number": 238,
    "sectionNumber": 38,
    "subtest": "TWK",
    "topic": "Sejarah Indonesia",
    "section": "BAB 1: TWK - Sejarah Indonesia",
    "question": "Penyebaran agama Islam di Indonesia berjalan cepat karena...",
    "options": [
      {
        "label": "A",
        "text": "Pengaruh Hindu hanya dirasakan para bangsawan",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Ajaran Islam mempunyai toleransi sangat tinggi",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Bangsa Indonesia mampu menyeleksi budaya",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Proses pelayaran perdagangan",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Dasar-dasar keimanan sudah dimiliki",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sejarah Indonesia",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sejarah-indo-39-239",
    "number": 239,
    "sectionNumber": 39,
    "subtest": "TWK",
    "topic": "Sejarah Indonesia",
    "section": "BAB 1: TWK - Sejarah Indonesia",
    "question": "Sunan Ampel merupakan salah satu Wali Sanga yang menyebarkan agama Islam di Pulau Jawa. Nama asli Sunan Ampel adalah...",
    "options": [
      {
        "label": "A",
        "text": "Mahdum Ibrahim",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Syarif Hidayatullah",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Raden Rahmat",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Raden Umar Said",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Raden Paku",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sejarah Indonesia",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-sejarah-indo-40-240",
    "number": 240,
    "sectionNumber": 40,
    "subtest": "TWK",
    "topic": "Sejarah Indonesia",
    "section": "BAB 1: TWK - Sejarah Indonesia",
    "question": "Bukti adanya akulturasi kebudayaan Islam dan Hindu di Indonesia antara lain...",
    "options": [
      {
        "label": "A",
        "text": "Candi bentar sebagai simbol menuju kompleks keraton",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Macapat yang menggunakan petuah ajaran agama",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Tempat peribadatan yang berdekatan di sekitar alun-alun",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Masjid beratap tumpang",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Kesenian hadrah yang diikuti bacaan sholawat",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Sejarah Indonesia",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Sejarah Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-kebijakan-pe-1-241",
    "number": 241,
    "sectionNumber": 1,
    "subtest": "TWK",
    "topic": "Kebijakan Pemerintah",
    "section": "BAB 1: TWK - Kebijakan Pemerintah",
    "question": "Kebijakan pemerintah sehubungan dengan upaya privatisasi BUMN pada saat ini, apabila dikaji secara mendalam dapat dipahami bahwa tujuan utamanya adalah:",
    "options": [
      {
        "label": "A",
        "text": "Mewujudkan efisiensi birokrasi",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Mencapai peningkatan produksi",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Mengatasi kelemahan manajemen",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Mengoptimalkan penggunaan tenaga",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Kebijakan Pemerintah",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-kebijakan-pe-2-242",
    "number": 242,
    "sectionNumber": 2,
    "subtest": "TWK",
    "topic": "Kebijakan Pemerintah",
    "section": "BAB 1: TWK - Kebijakan Pemerintah",
    "question": "Apabila diperhatikan dengan saksama, kunci utama bagi keberhasilan berbagai upaya dan kebijakan pemerintah dalam mengatasi masalah ekonomi yang dihadapi bangsa Indonesia saat ini adalah...",
    "options": [
      {
        "label": "A",
        "text": "Pembinaan kesadaran warga negara",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Pengembangan proyek-proyek yang strategis",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Pungutan pajak yang proporsional",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Penegakan hukum secara konsisten",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Kebijakan Pemerintah",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-kebijakan-pe-3-243",
    "number": 243,
    "sectionNumber": 3,
    "subtest": "TWK",
    "topic": "Kebijakan Pemerintah",
    "section": "BAB 1: TWK - Kebijakan Pemerintah",
    "question": "Berikut ini adalah unsur-unsur utama dari program stabilisasi dan reformasi ekonomi nasional yang mendesak dan perlu dilakukan oleh pemerintah yang baru adalah, kecuali...",
    "options": [
      {
        "label": "A",
        "text": "Pembangunan lembaga keuangan",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Penyelesaian utang dunia usaha",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Mewujudkan efisiensi ekonomi",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Meningkatkan keterbukaan",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Kebijakan Pemerintah",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-kebijakan-pe-4-244",
    "number": 244,
    "sectionNumber": 4,
    "subtest": "TWK",
    "topic": "Kebijakan Pemerintah",
    "section": "BAB 1: TWK - Kebijakan Pemerintah",
    "question": "Sistem pemerintah negara menurut UUD 1945 pada hakikatnya merupakan sistem penyelenggaraan pemerintahan negara, penyelenggaraan kekuasaan eksekutif yang kekuasaan dan tanggung jawabnya ada pada",
    "options": [
      {
        "label": "A",
        "text": "MPR",
        "weight": 0
      },
      {
        "label": "B",
        "text": "DPR",
        "weight": 0
      },
      {
        "label": "C",
        "text": "DPD",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Presiden",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Kebijakan Pemerintah",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-kebijakan-pe-5-245",
    "number": 245,
    "sectionNumber": 5,
    "subtest": "TWK",
    "topic": "Kebijakan Pemerintah",
    "section": "BAB 1: TWK - Kebijakan Pemerintah",
    "question": "Sistem pemerintahan negara didasarkan atas asas-asas sebagai berikut, kecuali...",
    "options": [
      {
        "label": "A",
        "text": "Indonesia adalah negara yang berdasarkan atas hukum",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Sistem konstitusi",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Kekuasaan negara yang tertinggi di tangan MPR",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Presiden ialah pemegang kekuasaan pemerintah negara",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Kebijakan Pemerintah",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-kebijakan-pe-6-246",
    "number": 246,
    "sectionNumber": 6,
    "subtest": "TWK",
    "topic": "Kebijakan Pemerintah",
    "section": "BAB 1: TWK - Kebijakan Pemerintah",
    "question": "Kekuasaan kepala negara dalam sistem pemerintahan negara adalah...",
    "options": [
      {
        "label": "A",
        "text": "Otoriter",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Tidak terbatas",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Tidak tak terbatas",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Absolut",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Kebijakan Pemerintah",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-kebijakan-pe-7-247",
    "number": 247,
    "sectionNumber": 7,
    "subtest": "TWK",
    "topic": "Kebijakan Pemerintah",
    "section": "BAB 1: TWK - Kebijakan Pemerintah",
    "question": "Pembentukan Komisi Pemeriksa Kekayaan Penyelenggaraan Negara (KPKPN) berdasarkan :",
    "options": [
      {
        "label": "A",
        "text": "Keputusan presiden No.27 tahun 1999",
        "weight": 5
      },
      {
        "label": "B",
        "text": "UU nomor 2 tahun 1999",
        "weight": 0
      },
      {
        "label": "C",
        "text": "TAP MPR No.II/MPR/1978",
        "weight": 0
      },
      {
        "label": "D",
        "text": "TAP MPR NO.IV/MPR/1978",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Kebijakan Pemerintah",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-kebijakan-pe-8-248",
    "number": 248,
    "sectionNumber": 8,
    "subtest": "TWK",
    "topic": "Kebijakan Pemerintah",
    "section": "BAB 1: TWK - Kebijakan Pemerintah",
    "question": "Kewenangan pemerintah dan kewenangan provinsi sebagai daerah otonom diatur dalam :",
    "options": [
      {
        "label": "A",
        "text": "TAP NO.V/MPR/2000",
        "weight": 0
      },
      {
        "label": "B",
        "text": "PP No.25 tahun 2000",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Keppres No.30 tahun 2003",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Keppres No. 102 tahun 2001",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Kebijakan Pemerintah",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-kebijakan-pe-9-249",
    "number": 249,
    "sectionNumber": 9,
    "subtest": "TWK",
    "topic": "Kebijakan Pemerintah",
    "section": "BAB 1: TWK - Kebijakan Pemerintah",
    "question": "Pokok-pokok penyelenggaraan pemerintahan daerah berdasarkan...",
    "options": [
      {
        "label": "A",
        "text": "Keppres No.30 tahun 2003",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Keppres No.102 tahun 2001",
        "weight": 0
      },
      {
        "label": "C",
        "text": "UU No.22 tahun 1999",
        "weight": 5
      },
      {
        "label": "D",
        "text": "UU No.20 tahun 2002",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Kebijakan Pemerintah",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-kebijakan-pe-10-250",
    "number": 250,
    "sectionNumber": 10,
    "subtest": "TWK",
    "topic": "Kebijakan Pemerintah",
    "section": "BAB 1: TWK - Kebijakan Pemerintah",
    "question": "Asas yang diterapkan dalam pemerintahan daerah adalah sebagai berikut, kecuali...",
    "options": [
      {
        "label": "A",
        "text": "Asas desentralisasi",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Asas hukum",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Asas dekosentrasi",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Asas tugas perbantuan",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Kebijakan Pemerintah",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-kebijakan-pe-11-251",
    "number": 251,
    "sectionNumber": 11,
    "subtest": "TWK",
    "topic": "Kebijakan Pemerintah",
    "section": "BAB 1: TWK - Kebijakan Pemerintah",
    "question": "Asas pemerintahan yang mengutamakan keseimbangan antara hak dan kewajiban penyelenggara negara disebut...",
    "options": [
      {
        "label": "A",
        "text": "Asas keterbukaan",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Asas proporsionalitas",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Asas profesionalitas",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Asa akuntabilitas",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Kebijakan Pemerintah",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-kebijakan-pe-12-252",
    "number": 252,
    "sectionNumber": 12,
    "subtest": "TWK",
    "topic": "Kebijakan Pemerintah",
    "section": "BAB 1: TWK - Kebijakan Pemerintah",
    "question": "Dasar-dasar pemerintahan yang baik adalah mencakup hal-hal di antaranya sebagai berikut, kecuali...",
    "options": [
      {
        "label": "A",
        "text": "Partisipasi",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Aturan hukum",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Transparansi",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Individualis",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Kebijakan Pemerintah",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-kebijakan-pe-13-253",
    "number": 253,
    "sectionNumber": 13,
    "subtest": "TWK",
    "topic": "Kebijakan Pemerintah",
    "section": "BAB 1: TWK - Kebijakan Pemerintah",
    "question": "Teori atau model kebijakan pemerintah yang memandang kebijakan sebagai variasi terhadap kebijakan pemerintah masa lampau disebut...",
    "options": [
      {
        "label": "A",
        "text": "Teori institusionalisme",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Teori kelompok",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Teori inkrementalisme",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Teori rasionalisme",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Kebijakan Pemerintah",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-kebijakan-pe-14-254",
    "number": 254,
    "sectionNumber": 14,
    "subtest": "TWK",
    "topic": "Kebijakan Pemerintah",
    "section": "BAB 1: TWK - Kebijakan Pemerintah",
    "question": "Menurut seorang ahli, James R Anderson (1978) yang dimaksud dengan perilaku dari sejumlah aktor pemain kelompok instansi pemerintah atau serangkaian aktor dalam suatu bidang kegiatan tertentu adalah...",
    "options": [
      {
        "label": "A",
        "text": "Keadilan",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Kebijakan",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Musyawarah",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Gotong royong",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Kebijakan Pemerintah",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-kebijakan-pe-15-255",
    "number": 255,
    "sectionNumber": 15,
    "subtest": "TWK",
    "topic": "Kebijakan Pemerintah",
    "section": "BAB 1: TWK - Kebijakan Pemerintah",
    "question": "Kebijakan yang dilakukan oleh pemerintah yang diwujudkan dalam tindakan-tindakan menurut Simons bertujuan sebagai berikut, kecuali...",
    "options": [
      {
        "label": "A",
        "text": "Meningkatkan pemuasan kepentingan umum",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Menerapkan proses administrasi yang tepat",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Menghindari konflik sosial yang bersifat destruktif",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Mencapai keadilan sosial di lapisan masyarakat",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Kebijakan Pemerintah",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-kebijakan-pe-16-256",
    "number": 256,
    "sectionNumber": 16,
    "subtest": "TWK",
    "topic": "Kebijakan Pemerintah",
    "section": "BAB 1: TWK - Kebijakan Pemerintah",
    "question": "Kebijakan pemerintah paling tidak dalam bentuknya yang positif pada umumnya dibuat berdasarkan...",
    "options": [
      {
        "label": "A",
        "text": "Adat istiadat",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Hukum dan kewenangan tertentu",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Agama dan kepercayaan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Musyawarah untuk mufakat",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Kebijakan Pemerintah",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-kebijakan-pe-17-257",
    "number": 257,
    "sectionNumber": 17,
    "subtest": "TWK",
    "topic": "Kebijakan Pemerintah",
    "section": "BAB 1: TWK - Kebijakan Pemerintah",
    "question": "Sistem kebijakan meliputi 3 unsur yang saling berkaitan yaitu sebagai berikut, kecuali...",
    "options": [
      {
        "label": "A",
        "text": "Pelaku kebijakan",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Kebijakan pemerintah",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Lingkungan kebijakan",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Dana kebijakan",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Kebijakan Pemerintah",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-kebijakan-pe-18-258",
    "number": 258,
    "sectionNumber": 18,
    "subtest": "TWK",
    "topic": "Kebijakan Pemerintah",
    "section": "BAB 1: TWK - Kebijakan Pemerintah",
    "question": "Semua pilihan atau tindakan yang dilakukan oleh pemerintah dalam arti pilihan-pilihan apa pun baik untuk dilakukan ataupun untuk tidak dilakukan biasa disebut dengan...",
    "options": [
      {
        "label": "A",
        "text": "Keadilan pemerintah",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Kebijakan pemerintah",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Peraturan pemerintah",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Strategi pemerintah",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Kebijakan Pemerintah",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-kebijakan-pe-19-259",
    "number": 259,
    "sectionNumber": 19,
    "subtest": "TWK",
    "topic": "Kebijakan Pemerintah",
    "section": "BAB 1: TWK - Kebijakan Pemerintah",
    "question": "Menurut Undang-Undang No.22 Tahun 1999 tentang Otonomi Daerah, di antara kewenangan pemerintah pusat yang tidak diotonomikan...",
    "options": [
      {
        "label": "A",
        "text": "Pendidikan",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Agama",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Sosial",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Pertahanan",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Kebijakan Pemerintah",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-kebijakan-pe-20-260",
    "number": 260,
    "sectionNumber": 20,
    "subtest": "TWK",
    "topic": "Kebijakan Pemerintah",
    "section": "BAB 1: TWK - Kebijakan Pemerintah",
    "question": "Susunan kebijakan pemerintah daerah otonomi menurut Undang-undang No.22 tahun 1999 terdiri dari...",
    "options": [
      {
        "label": "A",
        "text": "Kepala daerah dan DPRD",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Kepala daerah, DPRD dan Badan Eksekutif Daerah",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Kepala daerah dan dinas-dinas",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Kepala daerah dan Tripida/Muspida",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Kebijakan Pemerintah",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-kebijakan-pe-21-261",
    "number": 261,
    "sectionNumber": 21,
    "subtest": "TWK",
    "topic": "Kebijakan Pemerintah",
    "section": "BAB 1: TWK - Kebijakan Pemerintah",
    "question": "Undang-undang terbaru tentang minyak dan gas bumi adalah...",
    "options": [
      {
        "label": "A",
        "text": "UU No.21 tahun 2001",
        "weight": 5
      },
      {
        "label": "B",
        "text": "UU No.22 tahun 2002",
        "weight": 0
      },
      {
        "label": "C",
        "text": "UU No.21 tahun 2002",
        "weight": 0
      },
      {
        "label": "D",
        "text": "UU No.21 tahun 2001",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Kebijakan Pemerintah",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-kebijakan-pe-22-262",
    "number": 262,
    "sectionNumber": 22,
    "subtest": "TWK",
    "topic": "Kebijakan Pemerintah",
    "section": "BAB 1: TWK - Kebijakan Pemerintah",
    "question": "Undang-undang terbaru tentang ketenagalistrikan adalah...",
    "options": [
      {
        "label": "A",
        "text": "UU No.21 tahun 2001",
        "weight": 0
      },
      {
        "label": "B",
        "text": "UU No.22 tahun 2002",
        "weight": 5
      },
      {
        "label": "C",
        "text": "UU No.21 tahun 2002",
        "weight": 0
      },
      {
        "label": "D",
        "text": "UU No.21 tahun 2001",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Kebijakan Pemerintah",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-kebijakan-pe-23-263",
    "number": 263,
    "sectionNumber": 23,
    "subtest": "TWK",
    "topic": "Kebijakan Pemerintah",
    "section": "BAB 1: TWK - Kebijakan Pemerintah",
    "question": "Waktu beban puncak sistem kelistrikan JAMALI terjadi pada jam:",
    "options": [
      {
        "label": "A",
        "text": "Antara 18:00 WIB sampai 22:00 WIB",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Antara 19:00 WIB sampai 22:00 WIB",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Antara 17:00 WIB sampai 21:00 WIB",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Antara 18:00 WIB sampai 21:00 WIB",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Kebijakan Pemerintah",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-kebijakan-pe-24-264",
    "number": 264,
    "sectionNumber": 24,
    "subtest": "TWK",
    "topic": "Kebijakan Pemerintah",
    "section": "BAB 1: TWK - Kebijakan Pemerintah",
    "question": "Badan yang mengatur pasar tenaga listrik adalah :",
    "options": [
      {
        "label": "A",
        "text": "Indonesia Power",
        "weight": 0
      },
      {
        "label": "B",
        "text": "BP Migas",
        "weight": 0
      },
      {
        "label": "C",
        "text": "PLN",
        "weight": 0
      },
      {
        "label": "D",
        "text": "BAPETAL",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Kebijakan Pemerintah",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-kebijakan-pe-25-265",
    "number": 265,
    "sectionNumber": 25,
    "subtest": "TWK",
    "topic": "Kebijakan Pemerintah",
    "section": "BAB 1: TWK - Kebijakan Pemerintah",
    "question": "Undang-undang yang mengatur perimbangan antara keuangan pusat dengan daerah diatur dalam:",
    "options": [
      {
        "label": "A",
        "text": "UU No.25 tahun 1999",
        "weight": 5
      },
      {
        "label": "B",
        "text": "UU No.20 tahun 2002",
        "weight": 0
      },
      {
        "label": "C",
        "text": "UU No.20 tahun 1999",
        "weight": 0
      },
      {
        "label": "D",
        "text": "UU No.17 tahun 2003",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Kebijakan Pemerintah",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-kebijakan-pe-26-266",
    "number": 266,
    "sectionNumber": 26,
    "subtest": "TWK",
    "topic": "Kebijakan Pemerintah",
    "section": "BAB 1: TWK - Kebijakan Pemerintah",
    "question": "Visi kebijakan energi nasional adalah:",
    "options": [
      {
        "label": "A",
        "text": "Terjaminnya penyediaan energi untuk kepentingan nasional",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Menurunnya intensitas penggunaan energi",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Menerapkan struktur asar yang kompetitif",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Menciptakan open access pada sistem penyaluran energi, khususnya untuk BBM, gas dan listrik",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Kebijakan Pemerintah",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-kebijakan-pe-27-267",
    "number": 267,
    "sectionNumber": 27,
    "subtest": "TWK",
    "topic": "Kebijakan Pemerintah",
    "section": "BAB 1: TWK - Kebijakan Pemerintah",
    "question": "Pelaksanaan Demand Side Management (DSM) melalui peningkatan efisiensi pemanfaat listrik, penerapan standar dan pengendalian pemakaian energi, pada dasarnya bertujuan untuk...",
    "options": [
      {
        "label": "A",
        "text": "Peningkatan efisiensi energi",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Peningkatan penguasaan teknologi energi",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Peningkatan usaha penunjang energi nasional",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Peningkatan kualitas jasa penunjang energi nasional",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Kebijakan Pemerintah",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-kebijakan-pe-28-268",
    "number": 268,
    "sectionNumber": 28,
    "subtest": "TWK",
    "topic": "Kebijakan Pemerintah",
    "section": "BAB 1: TWK - Kebijakan Pemerintah",
    "question": "Langkah kebijakan energi yang dilakukan dengan meningkatkan efisiensi pemakaian energi dengan mengembangkan dan memanfaatkan teknologi hemat energi baik di sisi hulu maupun di sisi hilir:",
    "options": [
      {
        "label": "A",
        "text": "Intensifikasi",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Diversifikasi",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Konversi",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Regulasi",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Kebijakan Pemerintah",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-kebijakan-pe-29-269",
    "number": 269,
    "sectionNumber": 29,
    "subtest": "TWK",
    "topic": "Kebijakan Pemerintah",
    "section": "BAB 1: TWK - Kebijakan Pemerintah",
    "question": "Penanaman modal bagi perusahaan asing di Indonesia dan kesempatan kepada perusahaan asing melakukan usaha melalui pembentukan badan hukum Indonesia diatur dalam:",
    "options": [
      {
        "label": "A",
        "text": "UU No.1 tahun 1967",
        "weight": 5
      },
      {
        "label": "B",
        "text": "UU No.25 tahun 1999",
        "weight": 0
      },
      {
        "label": "C",
        "text": "UU No.20 tahun 2002",
        "weight": 0
      },
      {
        "label": "D",
        "text": "UU No.20 tahun 1999",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Kebijakan Pemerintah",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-kebijakan-pe-30-270",
    "number": 270,
    "sectionNumber": 30,
    "subtest": "TWK",
    "topic": "Kebijakan Pemerintah",
    "section": "BAB 1: TWK - Kebijakan Pemerintah",
    "question": "Badan yang mengatur tentang pengawasan terhadap kegiatan usaha hulu migas agar pengambilan sumber daya migas yang merupakan milik negara dapat memberikan manfaat dan penerimaan yang maksimal bagi negara untuk sebesar-besarnya kemakmuran rakyat adalah...",
    "options": [
      {
        "label": "A",
        "text": "Badan Pelaksana Migas",
        "weight": 5
      },
      {
        "label": "B",
        "text": "PERTAMINA",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Badan Pengatur Migas",
        "weight": 0
      },
      {
        "label": "D",
        "text": "BPH Migas",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Kebijakan Pemerintah",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-kebijakan-pe-31-271",
    "number": 271,
    "sectionNumber": 31,
    "subtest": "TWK",
    "topic": "Kebijakan Pemerintah",
    "section": "BAB 1: TWK - Kebijakan Pemerintah",
    "question": "Konferensi Tingkat Tinggi Asia Afrika pada 2005 diadakan di...",
    "options": [
      {
        "label": "A",
        "text": "Kuala Lumpur",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Bangkok",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Bandung",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Mesir",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Kebijakan Pemerintah",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-kebijakan-pe-32-272",
    "number": 272,
    "sectionNumber": 32,
    "subtest": "TWK",
    "topic": "Kebijakan Pemerintah",
    "section": "BAB 1: TWK - Kebijakan Pemerintah",
    "question": "Indonesia keluar dari OPEC pada tahun...",
    "options": [
      {
        "label": "A",
        "text": "2008",
        "weight": 5
      },
      {
        "label": "B",
        "text": "2000",
        "weight": 0
      },
      {
        "label": "C",
        "text": "2014",
        "weight": 0
      },
      {
        "label": "D",
        "text": "2004",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Kebijakan Pemerintah",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-kebijakan-pe-33-273",
    "number": 273,
    "sectionNumber": 33,
    "subtest": "TWK",
    "topic": "Kebijakan Pemerintah",
    "section": "BAB 1: TWK - Kebijakan Pemerintah",
    "question": "KUBE adalah kependekan dari...",
    "options": [
      {
        "label": "A",
        "text": "Kebijakan Umum Bersama Energi",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Keputusan Umum Bidang Energi",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Kebijakan Umum Bidang Energi",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Keputusan Untuk Bidang Energi",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Kebijakan Pemerintah",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-kebijakan-pe-34-274",
    "number": 274,
    "sectionNumber": 34,
    "subtest": "TWK",
    "topic": "Kebijakan Pemerintah",
    "section": "BAB 1: TWK - Kebijakan Pemerintah",
    "question": "UUD 1945 sampai sekarang telah mengalami amandemen sebanyak...",
    "options": [
      {
        "label": "A",
        "text": "Dua kali",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Tiga kali",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Empat kali",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Lima kali",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Kebijakan Pemerintah",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-kebijakan-pe-35-275",
    "number": 275,
    "sectionNumber": 35,
    "subtest": "TWK",
    "topic": "Kebijakan Pemerintah",
    "section": "BAB 1: TWK - Kebijakan Pemerintah",
    "question": "Berikut ini BUMN yang bergerak dalam bidang energi atau kelistrikan, kecuali...",
    "options": [
      {
        "label": "A",
        "text": "PT. Indonesia Power",
        "weight": 0
      },
      {
        "label": "B",
        "text": "PT. ANTAM",
        "weight": 0
      },
      {
        "label": "C",
        "text": "PT. PGN",
        "weight": 0
      },
      {
        "label": "D",
        "text": "PT. PG Paiton",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Kebijakan Pemerintah",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-kebijakan-pe-36-276",
    "number": 276,
    "sectionNumber": 36,
    "subtest": "TWK",
    "topic": "Kebijakan Pemerintah",
    "section": "BAB 1: TWK - Kebijakan Pemerintah",
    "question": "Propenas adalah kependekan dari...",
    "options": [
      {
        "label": "A",
        "text": "Program Pembangunan Nasional",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Proyek Pembangunan Nasional",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Program Pendidikan Nasional",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Proyek Pendidikan Nasional",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Kebijakan Pemerintah",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-kebijakan-pe-37-277",
    "number": 277,
    "sectionNumber": 37,
    "subtest": "TWK",
    "topic": "Kebijakan Pemerintah",
    "section": "BAB 1: TWK - Kebijakan Pemerintah",
    "question": "Yang dimaksud dengan SNI adalah :",
    "options": [
      {
        "label": "A",
        "text": "Sertifikat Nasional Indonesia",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Standar Nasional Indonesia",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Sertifikasi Nasional Indonesia",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Standarisasi Nasional Indonesia",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Kebijakan Pemerintah",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-kebijakan-pe-38-278",
    "number": 278,
    "sectionNumber": 38,
    "subtest": "TWK",
    "topic": "Kebijakan Pemerintah",
    "section": "BAB 1: TWK - Kebijakan Pemerintah",
    "question": "Ketua pemilihan umum nasional yang dilantik pada 2012 adalah...",
    "options": [
      {
        "label": "A",
        "text": "Nazaruddin Syamsudin",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Husni Kamil Malik",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Rudini",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Bambang Sulistyo",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Kebijakan Pemerintah",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-kebijakan-pe-39-279",
    "number": 279,
    "sectionNumber": 39,
    "subtest": "TWK",
    "topic": "Kebijakan Pemerintah",
    "section": "BAB 1: TWK - Kebijakan Pemerintah",
    "question": "Kabinet yang dipimpin oleh Presiden Jokowi dinamakan...",
    "options": [
      {
        "label": "A",
        "text": "Kabinet Kerja",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Kabinet Indonesia Bersatu",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Kabinet Persatuan Nasional",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Kabinet Gotong Royong",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Kebijakan Pemerintah",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-kebijakan-pe-40-280",
    "number": 280,
    "sectionNumber": 40,
    "subtest": "TWK",
    "topic": "Kebijakan Pemerintah",
    "section": "BAB 1: TWK - Kebijakan Pemerintah",
    "question": "Pelaksanaan politik luar negeri bebas aktif Indonesia diabadikan untuk ...",
    "options": [
      {
        "label": "A",
        "text": "Kepentingan internasional",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Kepentingan regional",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Kerja sama regional",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Keamanan hubungan luar negeri",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Kebijakan Pemerintah",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Kebijakan Pemerintah pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-falsafah-dan-1-281",
    "number": 281,
    "sectionNumber": 1,
    "subtest": "TWK",
    "topic": "Falsafah dan Ideologi",
    "section": "BAB 1: TWK - Falsafah dan Ideologi",
    "question": "Secara etimologis, filsafat berasal dari kata philein dan sophos. Perpaduan kata tersebut mengandung arti...",
    "options": [
      {
        "label": "A",
        "text": "Cinta ilmu pengetahuan",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Teman dari kebijakan",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Kumpulan orang bijaksana",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Pemikiran yang selalu menginginkan kebijakan",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Falsafah dan Ideologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Falsafah dan Ideologi",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Falsafah dan Ideologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-falsafah-dan-2-282",
    "number": 282,
    "sectionNumber": 2,
    "subtest": "TWK",
    "topic": "Falsafah dan Ideologi",
    "section": "BAB 1: TWK - Falsafah dan Ideologi",
    "question": "Kedudukan dan fungsi Pancasila sebagai falsafah hidup bangsa Indonesia merupakan...",
    "options": [
      {
        "label": "A",
        "text": "Keyakinan yang memiliki kebenaran",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Sikap mental, tingkah laku, dan amal",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Penunjuk, penuntun, dan pegangan sikap",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Pandangan hidup",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Falsafah dan Ideologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Falsafah dan Ideologi",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Falsafah dan Ideologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-falsafah-dan-3-283",
    "number": 283,
    "sectionNumber": 3,
    "subtest": "TWK",
    "topic": "Falsafah dan Ideologi",
    "section": "BAB 1: TWK - Falsafah dan Ideologi",
    "question": "Pancasila dikatakan sebagai suatu sistem filsafat bila...",
    "options": [
      {
        "label": "A",
        "text": "Sila-sila Pancasila itu harus kita lihat sebagai satu rangkaian kesatuan",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Harus kita pahami sebagai totalitas",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Susunan dan bentuknya hierarkis piramidal",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Semua jawaban benar",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Falsafah dan Ideologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Falsafah dan Ideologi",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Falsafah dan Ideologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-falsafah-dan-4-284",
    "number": 284,
    "sectionNumber": 4,
    "subtest": "TWK",
    "topic": "Falsafah dan Ideologi",
    "section": "BAB 1: TWK - Falsafah dan Ideologi",
    "question": "Nilai-nilai yang terkandung dalam Pancasila, menurut Prof. Notonagoro dapat dibagi menjadi...",
    "options": [
      {
        "label": "A",
        "text": "Nilai materiil",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Nilai vital",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Nilai kerohanian",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Semua jawaban benar",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Falsafah dan Ideologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Falsafah dan Ideologi",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Falsafah dan Ideologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-falsafah-dan-5-285",
    "number": 285,
    "sectionNumber": 5,
    "subtest": "TWK",
    "topic": "Falsafah dan Ideologi",
    "section": "BAB 1: TWK - Falsafah dan Ideologi",
    "question": "Menurut Prof. Notonagoro, apa yang dimaksud dengan nilai vital...",
    "options": [
      {
        "label": "A",
        "text": "Segala sesuatu yang benar-benar penting bagi manusia",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Segala sesuatu yang berguna bagi manusia untuk dapat mengadakan kegiatan dan aktivitas",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Segala sesuatu yang dapat menyebabkan hal yang genting bila tidak terpenuhi",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Semua jawaban benar",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Falsafah dan Ideologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Falsafah dan Ideologi",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Falsafah dan Ideologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-falsafah-dan-6-286",
    "number": 286,
    "sectionNumber": 6,
    "subtest": "TWK",
    "topic": "Falsafah dan Ideologi",
    "section": "BAB 1: TWK - Falsafah dan Ideologi",
    "question": "Berkenaan dengan Pancasila sebagai falsafah bangsa Indonesia, maka terdapat beberapa teori di negara lain yang dapat menjelaskan perbedaan yang mencolok terhadap ideologi suatu negara. Falsafah negara-negara Eropa Barat dan Amerika cenderung menganut paham individualistik yang dikemukakan oleh...",
    "options": [
      {
        "label": "A",
        "text": "Thomas Hobbes",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Marx",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Spinoza",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Semua jawaban salah",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Falsafah dan Ideologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Falsafah dan Ideologi",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Falsafah dan Ideologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-falsafah-dan-7-287",
    "number": 287,
    "sectionNumber": 7,
    "subtest": "TWK",
    "topic": "Falsafah dan Ideologi",
    "section": "BAB 1: TWK - Falsafah dan Ideologi",
    "question": "Secara etimologi, ideologi berasal dari bahasa Yunani idein yang berarti...",
    "options": [
      {
        "label": "A",
        "text": "Melihat",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Ide",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Ajaran",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Ideal",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Falsafah dan Ideologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Falsafah dan Ideologi",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Falsafah dan Ideologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-falsafah-dan-8-288",
    "number": 288,
    "sectionNumber": 8,
    "subtest": "TWK",
    "topic": "Falsafah dan Ideologi",
    "section": "BAB 1: TWK - Falsafah dan Ideologi",
    "question": "Sedangkan logia berarti...",
    "options": [
      {
        "label": "A",
        "text": "Melihat",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Ide",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Ajaran",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Ideal",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Falsafah dan Ideologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Falsafah dan Ideologi",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Falsafah dan Ideologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-falsafah-dan-9-289",
    "number": 289,
    "sectionNumber": 9,
    "subtest": "TWK",
    "topic": "Falsafah dan Ideologi",
    "section": "BAB 1: TWK - Falsafah dan Ideologi",
    "question": "Secara harfiah, ideologi diartikan...",
    "options": [
      {
        "label": "A",
        "text": "Ilmu tentang idea",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Ilmu tentang cita-cita",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Ilmu tentang gagasan atau buah pikiran",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Semua jawaban benar",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Falsafah dan Ideologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Falsafah dan Ideologi",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Falsafah dan Ideologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-falsafah-dan-10-290",
    "number": 290,
    "sectionNumber": 10,
    "subtest": "TWK",
    "topic": "Falsafah dan Ideologi",
    "section": "BAB 1: TWK - Falsafah dan Ideologi",
    "question": "Secara ilmiah populer, Pancasila dapat dikaji, sebab syarat-syarat ilmiah teksnya dimiliki oleh Pancasila, sebagaimana tercantum di bawah ini, kecuali...",
    "options": [
      {
        "label": "A",
        "text": "Objek",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Metode",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Sistem",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Empirisme",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Falsafah dan Ideologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Falsafah dan Ideologi",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Falsafah dan Ideologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-falsafah-dan-11-291",
    "number": 291,
    "sectionNumber": 11,
    "subtest": "TWK",
    "topic": "Falsafah dan Ideologi",
    "section": "BAB 1: TWK - Falsafah dan Ideologi",
    "question": "Manfaat filsafat Pancasila bagi setiap bidang kehidupan bangsa dan negara Indonesia adalah...",
    "options": [
      {
        "label": "A",
        "text": "Memperdalam pengetahuan dan pengertian Pancasila sebagai dasar Negara, pandangan hidup bangsa, dan ideologi Negara",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Menangkal budaya asing yang masuk ke Indonesia, baik secara langsung maupun melalui perantara teknologi",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Perwujudan dan pelaksanaan setiap warga negara dalam bermasyarakat, berbangsa, dan bernegara",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Sebagai pandangan hidup bangsa dan negara Indonesia serta akan menjiwai setiap warga negaranya",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Falsafah dan Ideologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Falsafah dan Ideologi",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Falsafah dan Ideologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-falsafah-dan-12-292",
    "number": 292,
    "sectionNumber": 12,
    "subtest": "TWK",
    "topic": "Falsafah dan Ideologi",
    "section": "BAB 1: TWK - Falsafah dan Ideologi",
    "question": "Pada 1365, Empu Prapanca menulis Nagara Kertagama yang menyebutkan istilah Pancasila, dan Empu Tantular menulis kitab yang menggambarkan kejayaan Majapahit, yaitu...",
    "options": [
      {
        "label": "A",
        "text": "Bhinneka Tunggal Ika",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Kertaningbumi",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Sutasoma",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Tan Hana Dharma Mangrua",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Falsafah dan Ideologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Falsafah dan Ideologi",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Falsafah dan Ideologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-falsafah-dan-13-293",
    "number": 293,
    "sectionNumber": 13,
    "subtest": "TWK",
    "topic": "Falsafah dan Ideologi",
    "section": "BAB 1: TWK - Falsafah dan Ideologi",
    "question": "Sidang BPUPKI pertama mengkaji tentang dasar negara yang akan dijadikan landasan pada saat Indonesia merdeka. Pada saat itu Ir. Soekarno mengusulkan Pancasila dengan urutan...",
    "options": [
      {
        "label": "A",
        "text": "Nasionalisme, Ketuhanan Yang Maha Esa, Perikemanusiaan, Kebangsaan Indonesia, Mufakat, dan Kesejahteraan Sosial",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Internasionalisme, Nasionalisme, Mufakat, Demokrasi, dan Ketuhanan",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Nasionalisme, Internasionalisme, Mufakat, Kesejahteraan Sosial, dan Ketuhanan yang Berkebudayaan",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Kesejahteraan Sosial, Internasionalisme, Nasionalisme, Perikemanusiaan, dan Ketuhanan",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Falsafah dan Ideologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Falsafah dan Ideologi",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Falsafah dan Ideologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-falsafah-dan-14-294",
    "number": 294,
    "sectionNumber": 14,
    "subtest": "TWK",
    "topic": "Falsafah dan Ideologi",
    "section": "BAB 1: TWK - Falsafah dan Ideologi",
    "question": "Pembahasan dasar negara dikaji pada dua badan, yaitu BPUPKI dan PPKI. Panitia Persiapan Kemerdekaan Indonesia dibentuk pada...",
    "options": [
      {
        "label": "A",
        "text": "7 Agustus 1945",
        "weight": 5
      },
      {
        "label": "B",
        "text": "1 Juni 1945",
        "weight": 0
      },
      {
        "label": "C",
        "text": "10 Juli 1945",
        "weight": 0
      },
      {
        "label": "D",
        "text": "18 Agustus 1945",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Falsafah dan Ideologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Falsafah dan Ideologi",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Falsafah dan Ideologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-falsafah-dan-15-295",
    "number": 295,
    "sectionNumber": 15,
    "subtest": "TWK",
    "topic": "Falsafah dan Ideologi",
    "section": "BAB 1: TWK - Falsafah dan Ideologi",
    "question": "Pancasila sebagai dasar negara digali dari nilai-nilai budaya dan agama bangsa Indonesia. Dengan demikian Pancasila memenuhi syarat empat kausalitas sebagaimana tercantum di bawah ini, kecuali...",
    "options": [
      {
        "label": "A",
        "text": "Prima",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Materialis",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Formalis",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Efisien",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Falsafah dan Ideologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Falsafah dan Ideologi",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Falsafah dan Ideologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-falsafah-dan-16-296",
    "number": 296,
    "sectionNumber": 16,
    "subtest": "TWK",
    "topic": "Falsafah dan Ideologi",
    "section": "BAB 1: TWK - Falsafah dan Ideologi",
    "question": "Sebelum secara resmi disahkan pada 1945 sebagai dasar filsafat negara, unsur-unsur Pancasila telah dimiliki dan telah melekat pada bangsa Indonesia sebagai asas dalam adat istiadat, kebudayaan, dan religius yang terakumulasi pada...",
    "options": [
      {
        "label": "A",
        "text": "Lima",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Bhinneka Tunggal Ika",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Triprakara",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Gotong royong",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Falsafah dan Ideologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Falsafah dan Ideologi",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Falsafah dan Ideologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-falsafah-dan-17-297",
    "number": 297,
    "sectionNumber": 17,
    "subtest": "TWK",
    "topic": "Falsafah dan Ideologi",
    "section": "BAB 1: TWK - Falsafah dan Ideologi",
    "question": "Pancasila sebagai way of life dalam kehidupan bermasyarakat, berbangsa, dan bernegara. Dalam konteks ini Pancasila memiliki makna sebagai...",
    "options": [
      {
        "label": "A",
        "text": "Kristalisasi nilai",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Pedoman hidup",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Karakteristik bangsa",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Kepribadian bangsa",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Falsafah dan Ideologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Falsafah dan Ideologi",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Falsafah dan Ideologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-falsafah-dan-18-298",
    "number": 298,
    "sectionNumber": 18,
    "subtest": "TWK",
    "topic": "Falsafah dan Ideologi",
    "section": "BAB 1: TWK - Falsafah dan Ideologi",
    "question": "Pembukaan UUD 1945 alinea IV mencantumkan dasar negara yang tersusun secara hierarkis dan piramidal. Hal ini merupakan...",
    "options": [
      {
        "label": "A",
        "text": "Sumber kebudayaan bangsa",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Filter bagi masuk nya budaya asing",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Ciri dan k arakteristik bangsa",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Petunjuk pelaksana peraturan",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Falsafah dan Ideologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Falsafah dan Ideologi",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Falsafah dan Ideologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-falsafah-dan-19-299",
    "number": 299,
    "sectionNumber": 19,
    "subtest": "TWK",
    "topic": "Falsafah dan Ideologi",
    "section": "BAB 1: TWK - Falsafah dan Ideologi",
    "question": "Hubungan kausal-organis antara Pancasila, Pembukaan UUD 1945, dan Batang Tubuh UUD 1945 terkandung empat hubungan seperti di bawah ini, kecuali...",
    "options": [
      {
        "label": "A",
        "text": "Ditetapkannya dasar negara Pancasila",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Negara Indonesia ialah berbentuk Republik",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Kedaulatan negara berada di tangan rakyat",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Keberadaaan UUD lebih tinggi dari Pancasila",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Falsafah dan Ideologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Falsafah dan Ideologi",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Falsafah dan Ideologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-falsafah-dan-20-300",
    "number": 300,
    "sectionNumber": 20,
    "subtest": "TWK",
    "topic": "Falsafah dan Ideologi",
    "section": "BAB 1: TWK - Falsafah dan Ideologi",
    "question": "Pancasila pernah ditetapkan sebagai satu-satunya asas dalam berbagai bentuk organisasi, baik massa maupun parpol. Saat ini Pancasila telah dikembalikan fungsinya, yaitu...",
    "options": [
      {
        "label": "A",
        "text": "Tetap sebagai satu-satunya asas",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Cita-cita organisasi massa dan politik",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Sebagai dasar negara",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Sebagai pandangan hidup bangsa",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Falsafah dan Ideologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Falsafah dan Ideologi",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Falsafah dan Ideologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-falsafah-dan-21-301",
    "number": 301,
    "sectionNumber": 21,
    "subtest": "TWK",
    "topic": "Falsafah dan Ideologi",
    "section": "BAB 1: TWK - Falsafah dan Ideologi",
    "question": "Setiap produk hukum yang dihasilkan di negara Indonesia tidak boleh bertentangan dengan Pancasila. Pancasila sebagai sumber dari segala sumber hukum tercantum pada...",
    "options": [
      {
        "label": "A",
        "text": "TAP MPR NO. V/MPR/1973",
        "weight": 0
      },
      {
        "label": "B",
        "text": "TAP MPR NO. II/MPR/1978",
        "weight": 0
      },
      {
        "label": "C",
        "text": "TAP MPR NO. IV/MPR/1978",
        "weight": 0
      },
      {
        "label": "D",
        "text": "TAPMPRS NO. XX/MPRS/1966",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Falsafah dan Ideologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Falsafah dan Ideologi",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Falsafah dan Ideologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-falsafah-dan-22-302",
    "number": 302,
    "sectionNumber": 22,
    "subtest": "TWK",
    "topic": "Falsafah dan Ideologi",
    "section": "BAB 1: TWK - Falsafah dan Ideologi",
    "question": "Perwujudan kesadaran manusia sebagai makhluk berakal budi yang menunjukkan harkat dan martabatnya dan dengan tingkat kesadaran inilah maka harkat martabat manusia tetap luhur atau sebaliknya. Perwujudan kesadaran tersebut adalah berbentuk...",
    "options": [
      {
        "label": "A",
        "text": "Konsep hidup",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Akal sehat",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Norma",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Nilai",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Falsafah dan Ideologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Falsafah dan Ideologi",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Falsafah dan Ideologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-falsafah-dan-23-303",
    "number": 303,
    "sectionNumber": 23,
    "subtest": "TWK",
    "topic": "Falsafah dan Ideologi",
    "section": "BAB 1: TWK - Falsafah dan Ideologi",
    "question": "Dalam paham filsafat Pancasila harkat dan martabat manusia ditentukan oleh perilaku dan moral manusia itu sendiri, yakni...",
    "options": [
      {
        "label": "A",
        "text": "Sikap kesungguhan manusia dalam memperjuangkan sesuatu yang menurutnya baik dan benar",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Perilaku yang senantiasa merujuk pada setiap situasi yang sedang dihadapi",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Sikap kepribadian manusia yang baik, benar, semangat dan tercermin pada mental dan batin pelaku",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Sikap manusia yang bersumber pada kebutuhan hidup sehari-hari",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Falsafah dan Ideologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Falsafah dan Ideologi",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Falsafah dan Ideologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-falsafah-dan-24-304",
    "number": 304,
    "sectionNumber": 24,
    "subtest": "TWK",
    "topic": "Falsafah dan Ideologi",
    "section": "BAB 1: TWK - Falsafah dan Ideologi",
    "question": "Pokok-pokok pikiran yang tercantum dalam Pembukaan UUD 1945 dapat dikategorisasikan ke dalam empat pokok. Pokok pikiran kedua adalah bahwa...",
    "options": [
      {
        "label": "A",
        "text": "Negara hendak mewujudkan keadilan sosial bagi seluruh rakyat Indonesia",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Negara melindungi segenap bangsa Indonesia dan seluruh tumpah darah Indonesia",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Negara berkedaulatan rakyat berdasar atas kerakyatan dan permusyawaratan/perwakilan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Negara berdasar atas ketuhanan Yang Maha Esa menurut dasar kemanusiaan yang adil dan beradab.",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Falsafah dan Ideologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Falsafah dan Ideologi",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Falsafah dan Ideologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-falsafah-dan-25-305",
    "number": 305,
    "sectionNumber": 25,
    "subtest": "TWK",
    "topic": "Falsafah dan Ideologi",
    "section": "BAB 1: TWK - Falsafah dan Ideologi",
    "question": "Sumber tertib hukum yang dianut di dalam negara Republik Indonesia adalah sebagaimana tercantum di bawah ini, kecuali...",
    "options": [
      {
        "label": "A",
        "text": "UUDS",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Proklamasi",
        "weight": 5
      },
      {
        "label": "C",
        "text": "UUD",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Dekrit",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Falsafah dan Ideologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Falsafah dan Ideologi",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Falsafah dan Ideologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bahasa-indon-1-306",
    "number": 306,
    "sectionNumber": 1,
    "subtest": "TWK",
    "topic": "Bahasa Indonesia",
    "section": "BAB 1: TWK - Bahasa Indonesia",
    "question": "Contoh kalimat yang benar di bawah ini adalah...",
    "options": [
      {
        "label": "A",
        "text": "Ayah Paula bernama Markus Domma.",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Goncangan gempa kemarin berasal dari Gunung Merapi.",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Teman saya, Sdr. Heru Sudirman, pandai sekali.",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Adik bersekolah di SMP Nusa Nipah, Jalan Pendidikan 4, Ende.",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Kitab suci agama Kristen adalah injil.",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bahasa Indonesia",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bahasa-indon-2-307",
    "number": 307,
    "sectionNumber": 2,
    "subtest": "TWK",
    "topic": "Bahasa Indonesia",
    "section": "BAB 1: TWK - Bahasa Indonesia",
    "question": "Penggunaan tanda titik (.) yang benar terletak pada kalimat...",
    "options": [
      {
        "label": "A",
        "text": "Dosen Psikologi Perkembangan bernama Muh Asron.",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Jumlah penduduk kota ini mencapai 120.000 jiwa.",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Dik, di mana rumahmu.?",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Dr Pius Rahardjo sedang memeriksa pasien.",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Yth. Bpk. Herry Gunawan. Jl. Utan Kayu 20. Jakarta.",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bahasa Indonesia",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bahasa-indon-3-308",
    "number": 308,
    "sectionNumber": 3,
    "subtest": "TWK",
    "topic": "Bahasa Indonesia",
    "section": "BAB 1: TWK - Bahasa Indonesia",
    "question": "Bila seorang kepala bagian di kantor kedatangan tamu yang ingin menanyakan sesuatu, ia sebaiknya menyambut tamunya dengan ucapan...",
    "options": [
      {
        "label": "A",
        "text": "Silakan masuk!",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Silakan!",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Masuk!",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Urusannya apa?",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Saudara siapa?",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bahasa Indonesia",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bahasa-indon-4-309",
    "number": 309,
    "sectionNumber": 4,
    "subtest": "TWK",
    "topic": "Bahasa Indonesia",
    "section": "BAB 1: TWK - Bahasa Indonesia",
    "question": "'Saudara moderator yang terhormat, perkenankan saya menanggapi uraian pembicara tentang....'. Ungkapan pernyataan seperti di atas biasa diucapkan dalam situasi...",
    "options": [
      {
        "label": "A",
        "text": "Berpidato",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Berdiskusi",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Memberikan laporan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Membuka rapat",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Berwawancara",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bahasa Indonesia",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bahasa-indon-5-310",
    "number": 310,
    "sectionNumber": 5,
    "subtest": "TWK",
    "topic": "Bahasa Indonesia",
    "section": "BAB 1: TWK - Bahasa Indonesia",
    "question": "Ejaan bahasa Indonesia yang disempurnakan (EYD) diresmikan Presiden Soeharto di depan DPR pada...",
    "options": [
      {
        "label": "A",
        "text": "Tanggal 17 Agustus 1978",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Tanggal 28 Oktober 1975",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Tanggal 16 Agustus 1972",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Seminar Bahasa Indonesia 1968",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Kongres Bahasa Indonesia III, 1978",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bahasa Indonesia",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bahasa-indon-6-311",
    "number": 311,
    "sectionNumber": 6,
    "subtest": "TWK",
    "topic": "Bahasa Indonesia",
    "section": "BAB 1: TWK - Bahasa Indonesia",
    "question": "Salah satu isi Sumpah Pemuda pada 28 Oktober 1928 berniat...",
    "options": [
      {
        "label": "A",
        "text": "Bahasa Melayu sudah mati",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Lahirnya bahasa Indonesia sebagai bahasa baku",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Bahasa Belanda sudah dilarang pemakaiannya di Indonesia",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Lahirnya bahasa Indonesia sebagai bahasa persatuan",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Larangan pemakaian bahasa daerah dalam pembicaraan-pembicaraan",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bahasa Indonesia",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bahasa-indon-7-312",
    "number": 312,
    "sectionNumber": 7,
    "subtest": "TWK",
    "topic": "Bahasa Indonesia",
    "section": "BAB 1: TWK - Bahasa Indonesia",
    "question": "Penggunaan tanda baca yang benar terdapat dalam kalimat...",
    "options": [
      {
        "label": "A",
        "text": "'Saya sangat gembira,' kata ayah, karena kamu lulus",
        "weight": 0
      },
      {
        "label": "B",
        "text": "'Saya sangat gembira, kata ayah,'karena kamu lulus",
        "weight": 0
      },
      {
        "label": "C",
        "text": "'Saya sangat gembira,'kata ayah karena kamu lulus.",
        "weight": 0
      },
      {
        "label": "D",
        "text": "'Saya sangat gembira,' kata ayah. Karena kamu lulus.",
        "weight": 5
      },
      {
        "label": "E",
        "text": "'Saya sangat gembira, kata ayah, karena kamu lulus'",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bahasa Indonesia",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bahasa-indon-8-313",
    "number": 313,
    "sectionNumber": 8,
    "subtest": "TWK",
    "topic": "Bahasa Indonesia",
    "section": "BAB 1: TWK - Bahasa Indonesia",
    "question": "Penggunaan huruf kapital yang benar terdapat pada...",
    "options": [
      {
        "label": "A",
        "text": "Tinggal di Jalan M.T. Haryono",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Pergi ke arah Barat",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Sebagian Suku Sunda",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Pulang pada Hari Natal",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Makan pisang Ambon",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bahasa Indonesia",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bahasa-indon-9-314",
    "number": 314,
    "sectionNumber": 9,
    "subtest": "TWK",
    "topic": "Bahasa Indonesia",
    "section": "BAB 1: TWK - Bahasa Indonesia",
    "question": "Cara penulisan yang sesuai dengan ketentuan EYD ialah...",
    "options": [
      {
        "label": "A",
        "text": "Setiap hari Sabtu, bus Jakarta Semarang penuh sesak",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Setiap hari Sabtu, bus Jakarta/Semarang penuh sesak",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Setiap hari Sabtu, bus Jakarta-Semarang penuh sesak",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Setiap hari Sabtu, bus Jakarta ke Semarang penuh sesak",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Setiap hari Sabtu, bus Jakarta-Semarang penuh sesak",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bahasa Indonesia",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bahasa-indon-10-315",
    "number": 315,
    "sectionNumber": 10,
    "subtest": "TWK",
    "topic": "Bahasa Indonesia",
    "section": "BAB 1: TWK - Bahasa Indonesia",
    "question": "Di bawah ini kata-kata yang sama dengan kata kapal terbang adalah...",
    "options": [
      {
        "label": "A",
        "text": "Kaki tangan, mata gelap",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Rumah makan, kamar tidur",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Makan hati, besar kepala",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Lampu neon, besar kepala",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Mata hati, orang besar",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bahasa Indonesia",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bahasa-indon-11-316",
    "number": 316,
    "sectionNumber": 11,
    "subtest": "TWK",
    "topic": "Bahasa Indonesia",
    "section": "BAB 1: TWK - Bahasa Indonesia",
    "question": "Perulangan kata pukul-memukul sama maknanya dengan perulangan kata...",
    "options": [
      {
        "label": "A",
        "text": "Jahit-menjahit",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Masak-memasak",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Tunggu-menunggu",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Karang-mengarang",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Tari-menari",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bahasa Indonesia",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bahasa-indon-12-317",
    "number": 317,
    "sectionNumber": 12,
    "subtest": "TWK",
    "topic": "Bahasa Indonesia",
    "section": "BAB 1: TWK - Bahasa Indonesia",
    "question": "Kata memantapkan bermakna gramatika 'membuat jadi'. Makna tersebut disebut juga makna...",
    "options": [
      {
        "label": "A",
        "text": "Refleksi",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Intransitif",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Resiprok",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Repetitif",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Resposif",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bahasa Indonesia",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bahasa-indon-13-318",
    "number": 318,
    "sectionNumber": 13,
    "subtest": "TWK",
    "topic": "Bahasa Indonesia",
    "section": "BAB 1: TWK - Bahasa Indonesia",
    "question": "Penulisan yang sesuai dengan EYD yang benar pada kata bercetak miring berikut ini adalah...",
    "options": [
      {
        "label": "A",
        "text": "Kita perlu melakukan analisa secara tajam terhadap suatu permasalahan",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Penggandaan naskah ujian itu cukup dilakukan dengan cara fotokopi",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Penilaian terhadap hasil penelitian itu dilakukan secara objektif",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Harga obat yang dijual di warung obat belum tentu lebih murah dibandingkan dengan harga obat apotek",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Orang yang cerdas belum tentu berhasil dalam meniti karier pekerjaannya",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bahasa Indonesia",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bahasa-indon-14-319",
    "number": 319,
    "sectionNumber": 14,
    "subtest": "TWK",
    "topic": "Bahasa Indonesia",
    "section": "BAB 1: TWK - Bahasa Indonesia",
    "question": "Contoh imbuhan serapan yang sesuai dengan EYD terdapat pada kalimat...",
    "options": [
      {
        "label": "A",
        "text": "Fasilitas yang diberikan kepada para penyandang tuna-netra perlu ditingkatkan",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Banyak supir bus antar kota yang tidak memiliki SIM",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Setiap kepala sub rayon akan mengadakan pertemuan di hotel itu",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Pertemuan antara kedua tokoh masyarakat itu dilakukan secara nonformal",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Pertandingan sepakbola itu baru pada tahap semi-final",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bahasa Indonesia",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bahasa-indon-15-320",
    "number": 320,
    "sectionNumber": 15,
    "subtest": "TWK",
    "topic": "Bahasa Indonesia",
    "section": "BAB 1: TWK - Bahasa Indonesia",
    "question": "Contoh penulisan yang benar lambang bilangan terdapat pada kalimat...",
    "options": [
      {
        "label": "A",
        "text": "Ulang tahun kemerdekaan RI yang ke-50 diperingati secara meriah",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Petenis kita harus puas memperoleh juara ketiga saja",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Mahasiswa semester ke-enam akan melakukan demonstrasi",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Sri Sultan Hamengku Buwono ke-X dikenal sebagai tokoh yang dekat dengan rakyat kecil",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Pada tahun ke enam mahasiswa itu baru menyelesaikan studinya",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bahasa Indonesia",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bahasa-indon-16-321",
    "number": 321,
    "sectionNumber": 16,
    "subtest": "TWK",
    "topic": "Bahasa Indonesia",
    "section": "BAB 1: TWK - Bahasa Indonesia",
    "question": "Contoh penulisan yang benar mengenai nama dengan gelar terdapat pada kalimat...",
    "options": [
      {
        "label": "A",
        "text": "Amalia Tahono MA, dipilih putri mahkota tahun ini.",
        "weight": 0
      },
      {
        "label": "B",
        "text": "PT Maju Lancar saat ini dipimpin oleh Dr. Eka Gunawan.",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Warga desa Gebang mengadakan pertemuan di rumah Rendra SH.",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Rumah milik bapak Kurniawan M Sc. sedang diperbaiki",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Guru teladan tahun ini adalah Benediktus Sunardi Ph.D.",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bahasa Indonesia",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bahasa-indon-17-322",
    "number": 322,
    "sectionNumber": 17,
    "subtest": "TWK",
    "topic": "Bahasa Indonesia",
    "section": "BAB 1: TWK - Bahasa Indonesia",
    "question": "Penggunaan tanda koma (,) yang tepat terdapat dalam kalimat...",
    "options": [
      {
        "label": "A",
        "text": "Jika tuduhan jaksa itu tidak terbukti, maka dia dapat dibebaskan",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Perlu diakui, bahwa demonstrasi ini sudah diberitahu kepada pihak yang berwajib",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Hari hujan, sehingga banyak siswa yang belum bisa pulang ke rumah",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Di desa kami, misalnya penanaman padi hanya dapat dilakukan setahun sekali",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Para peserta belum hadir, maka pertemuan rapat ditunda",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bahasa Indonesia",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bahasa-indon-18-323",
    "number": 323,
    "sectionNumber": 18,
    "subtest": "TWK",
    "topic": "Bahasa Indonesia",
    "section": "BAB 1: TWK - Bahasa Indonesia",
    "question": "Pemakaian kata penghubung antar kalimat yang benar terdapat pada kalimat...",
    "options": [
      {
        "label": "A",
        "text": "Namun demikian harus tetap ditegakan disiplin sekolah",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Akan tetapi masalah itu belum dipikirkan secara mendalam",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Di sampingnya ada masalah ekonomi yang belum dipecahkan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Oleh karena itu, perlu didukung semangat anak itu",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Sebab, apa yang didiskusikan belum memperoleh hasil",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bahasa Indonesia",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bahasa-indon-19-324",
    "number": 324,
    "sectionNumber": 19,
    "subtest": "TWK",
    "topic": "Bahasa Indonesia",
    "section": "BAB 1: TWK - Bahasa Indonesia",
    "question": "Contoh penulisan perincian yang tidak mengikuti EYD adalah...",
    "options": [
      {
        "label": "A",
        "text": "Universitas itu memiliki tiga fakultas; Ekonomi, Teknik, dan pertanian",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Fakultas itu memiliki jurusan: Bahasa Indonesia, Bahasa Jerman, dan Bahasa Jepang",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Dalam rapat pertemuan itu tidak hadir tiga orang: Anton, Dharma, dan Yani",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Kita memerlukan barang-barang: paku, gergaji, dan papan",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Bahasa Indonesia berfungsi sebagai: lambang kebanggaan nasional, lambang identitas nasional, dan alat pemersatu bangsa.",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bahasa Indonesia",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bahasa-indon-20-325",
    "number": 325,
    "sectionNumber": 20,
    "subtest": "TWK",
    "topic": "Bahasa Indonesia",
    "section": "BAB 1: TWK - Bahasa Indonesia",
    "question": "Kata baku terdapat pada kalimat...",
    "options": [
      {
        "label": "A",
        "text": "Pemandangan gunung itu nampak indah",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Laporan itu akan dianalisis secara mendalam",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Patung itu diukir dari tanah",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Sebaiknya transkrip nilai itu dilegalisir oleh pejabat yang berwenang",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Rombongan mahasiswa dikoordinir oleh pimpinan fakultas",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bahasa Indonesia",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bahasa-indon-21-326",
    "number": 326,
    "sectionNumber": 21,
    "subtest": "TWK",
    "topic": "Bahasa Indonesia",
    "section": "BAB 1: TWK - Bahasa Indonesia",
    "question": "Berbagai suku bangsa yang berbeda dapat saling berkomunikasi dengan satu bahasa yang dapat dipahami bersama yaitu bahasa Indonesia, tanpa menghilangkan identitas kesukuan dan kesetiaannya pada nilai-nilai sosial budaya serta bahasa daerahnya. Pernyataan di atas menyatakan fungsi bahasa Indonesia sebagai...",
    "options": [
      {
        "label": "A",
        "text": "Lambang kebanggaan kebangsaan",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Lambang identitas nasional",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Alat pemersatu berbagai suku bangsa",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Alat perhubungan antardaerah dan antar budaya",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bahasa Indonesia",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bahasa-indon-22-327",
    "number": 327,
    "sectionNumber": 22,
    "subtest": "TWK",
    "topic": "Bahasa Indonesia",
    "section": "BAB 1: TWK - Bahasa Indonesia",
    "question": "Di samping bendera dan Negara Indonesia yang kita junjung tinggi sebagai bagian dari identitas RI, bahasa Indonesia pun merupakan unsur identitas bangsa yang harus dijunjung tinggi pula. Pernyataan di atas menyatakan fungsi bahasa Indonesia sebagai...",
    "options": [
      {
        "label": "A",
        "text": "Lambang kebanggaan kebangsaan",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Lambang identitas nasional",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Alat pemersatu berbagai suku bangsa",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Alat perhubungan antardaerah dan antarbudaya",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bahasa Indonesia",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bahasa-indon-23-328",
    "number": 328,
    "sectionNumber": 23,
    "subtest": "TWK",
    "topic": "Bahasa Indonesia",
    "section": "BAB 1: TWK - Bahasa Indonesia",
    "question": "Pada upacara-upacara resmi seperti memperingati hari ulang tahun kemerdekaan, Pembina upacara berpidato dengan menggunakan bahasa Indonesia. Pernyataan di atas menunjukkan fungsi bahasa Indonesia sebagai...",
    "options": [
      {
        "label": "A",
        "text": "Bahasa resmi kenegaraan",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Bahasa pengantar dalam dunia pendidikan",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Alat kepentingan pembangunan nasional",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Alat pengembangan kebudayaan",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bahasa Indonesia",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bahasa-indon-24-329",
    "number": 329,
    "sectionNumber": 24,
    "subtest": "TWK",
    "topic": "Bahasa Indonesia",
    "section": "BAB 1: TWK - Bahasa Indonesia",
    "question": "Yang dimaksud dengan kegiatan surat-menyurat, yaitu...",
    "options": [
      {
        "label": "A",
        "text": "Kegiatan berkomunikasi dengan alat isyarat",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Kegiatan berkomunikasi dengan alat telegram",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Kegiatan berkomunikasi dengan alat faksimil",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Kegiatan berkomunikasi dengan alat telepon",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bahasa Indonesia",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bahasa-indon-25-330",
    "number": 330,
    "sectionNumber": 25,
    "subtest": "TWK",
    "topic": "Bahasa Indonesia",
    "section": "BAB 1: TWK - Bahasa Indonesia",
    "question": "Penyajian buku pelajaran, penulisan buku atau penerjemahan, dilakukan dalam bahasa Indonesia. Pernyataan di atas menunjukkan fungsi bahasa Indonesia sebagai...",
    "options": [
      {
        "label": "A",
        "text": "Bahasa resmi kenegaraan",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Bahasa pengantar dalam dunia pendidikan",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Alat kepentingan pembangunan nasional",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Alat pengembangan kebudayaan",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bahasa Indonesia",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bahasa-indon-26-331",
    "number": 331,
    "sectionNumber": 26,
    "subtest": "TWK",
    "topic": "Bahasa Indonesia",
    "section": "BAB 1: TWK - Bahasa Indonesia",
    "question": "Semua pernyataan di bawah ini merupakan fungsi surat, kecuali...",
    "options": [
      {
        "label": "A",
        "text": "Alat/sarana komunikasi tertulis",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Bukti tertulis yang mempunyai kekuatan hukum",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Bukti historis",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Duta masyarakat",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bahasa Indonesia",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bahasa-indon-27-332",
    "number": 332,
    "sectionNumber": 27,
    "subtest": "TWK",
    "topic": "Bahasa Indonesia",
    "section": "BAB 1: TWK - Bahasa Indonesia",
    "question": "Akta jual beli, surat wasiat, surat perjanjian, dan lain sebagainya, menduduki fungsi-fungsi sebagai berikut, kecuali...",
    "options": [
      {
        "label": "A",
        "text": "Bukti sarana komunikasi tertulis",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Bukti tertulis yang mempunyai hukum tetap",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Bukti histori",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Bukti pedoman kerja lembaga",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bahasa Indonesia",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bahasa-indon-28-333",
    "number": 333,
    "sectionNumber": 28,
    "subtest": "TWK",
    "topic": "Bahasa Indonesia",
    "section": "BAB 1: TWK - Bahasa Indonesia",
    "question": "Isi surat harus dinyatakan secara ringkas, jelas dan eksplisit, agar...",
    "options": [
      {
        "label": "A",
        "text": "Penerima dapat memahami isinya dengan tepat dan cepat",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Penerima tertarik dengan surat tersebut",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Penerima ingin cepat membalasnya",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Penerima merasa senang",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bahasa Indonesia",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bahasa-indon-29-334",
    "number": 334,
    "sectionNumber": 29,
    "subtest": "TWK",
    "topic": "Bahasa Indonesia",
    "section": "BAB 1: TWK - Bahasa Indonesia",
    "question": "Dari pernyataan di bawah ini, mana contoh-contoh kalimat yang TIDAK menyatakan tanggapan?",
    "options": [
      {
        "label": "A",
        "text": "Pendapat Adik benar adanya",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Saya tidak bisa memenuhi saran-saran Anda",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Seolah-olah pendapat dia itu benar, padahal tidak",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Sebaiknya Anda tidak mundur dalam menghadapi masalah ini",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Kemarin pagi saya menyalaminya dengan bahagia",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bahasa Indonesia",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bahasa-indon-30-335",
    "number": 335,
    "sectionNumber": 30,
    "subtest": "TWK",
    "topic": "Bahasa Indonesia",
    "section": "BAB 1: TWK - Bahasa Indonesia",
    "question": "Bahasa Indonesia yang baku tidak digunakan dalam...",
    "options": [
      {
        "label": "A",
        "text": "Surat resmi",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Surat keputusan",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Surat pribadi",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Surat lamaran kerja",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bahasa Indonesia",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bahasa-indon-31-336",
    "number": 336,
    "sectionNumber": 31,
    "subtest": "TWK",
    "topic": "Bahasa Indonesia",
    "section": "BAB 1: TWK - Bahasa Indonesia",
    "question": "Penulisan tanggal surat yang benar adalah...",
    "options": [
      {
        "label": "A",
        "text": "Jakarta, 24-11-2004",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Jakarta, 24 November 2004.",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Jakarta, 24-November 2004",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Jakarta, 24 November 2004",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bahasa Indonesia",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bahasa-indon-32-337",
    "number": 337,
    "sectionNumber": 32,
    "subtest": "TWK",
    "topic": "Bahasa Indonesia",
    "section": "BAB 1: TWK - Bahasa Indonesia",
    "question": "Penulisan alamat surat yang benar adalah...",
    "options": [
      {
        "label": "A",
        "text": "Yth. Kepala SMU BPI 3 Jalan Burangrang 8 BANDUNG",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Yth. Sdr. Kepala SMU BPI 3 Jalan Burangrang 8 Bandung",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Yth. Sdr. Kepala SMU BPI 3 Jalan Burangrang 8 Bandung",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Yth. Bapak Kepala SMU BPI 3 Jalan Burangrang 8, Bandung.",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bahasa Indonesia",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bahasa-indon-33-338",
    "number": 338,
    "sectionNumber": 33,
    "subtest": "TWK",
    "topic": "Bahasa Indonesia",
    "section": "BAB 1: TWK - Bahasa Indonesia",
    "question": "Penulisan perihal surat yang benar adalah...",
    "options": [
      {
        "label": "A",
        "text": "Perihal: Permohonan Bantuan Tenaga Pengajar Bahasa Indonesia dan Sejarah.",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Perihal: Permohonan bantuan tenaga pengajar bahasa Indonesia dan Sejarah.",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Perihal: Permohonan bantuan tenaga pengajar bahasa Indonesia dan sejarah",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Perihal: Permohonan Bantuan Tenaga Pengajar Bahasa Indonesia dan Sejarah",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bahasa Indonesia",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bahasa-indon-34-339",
    "number": 339,
    "sectionNumber": 34,
    "subtest": "TWK",
    "topic": "Bahasa Indonesia",
    "section": "BAB 1: TWK - Bahasa Indonesia",
    "question": "Penulisan salam pembuka yang benar adalah...",
    "options": [
      {
        "label": "A",
        "text": "Dengan Hormat",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Dengan hormat,",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Dengan hormat",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Dengan Hormat,",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bahasa Indonesia",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bahasa-indon-35-340",
    "number": 340,
    "sectionNumber": 35,
    "subtest": "TWK",
    "topic": "Bahasa Indonesia",
    "section": "BAB 1: TWK - Bahasa Indonesia",
    "question": "Bentuk yang benar dari pernyataan berikut adalah...",
    "options": [
      {
        "label": "A",
        "text": "Surat saudara kami sudah terima dengan baik.",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Surat Saudara kami sudah terima dengan baik.",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Surat Saudara sudah kami terima dengan baik.",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Surat saudara sudah kami terima dengan baik.",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bahasa Indonesia",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bahasa-indon-36-341",
    "number": 341,
    "sectionNumber": 36,
    "subtest": "TWK",
    "topic": "Bahasa Indonesia",
    "section": "BAB 1: TWK - Bahasa Indonesia",
    "question": "Penulisan nama gelar yang benar adalah...",
    "options": [
      {
        "label": "A",
        "text": "Prof. Dr. Surya Sumantri SH",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Prof. Dr. Surya Sumantri, SH.",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Prof Dr Surya Sumantri S.H.",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Prof. Dr. Surya Sumantri, S.H.",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bahasa Indonesia",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bahasa-indon-37-342",
    "number": 342,
    "sectionNumber": 37,
    "subtest": "TWK",
    "topic": "Bahasa Indonesia",
    "section": "BAB 1: TWK - Bahasa Indonesia",
    "question": "Penulisan NIP yang benar adalah...",
    "options": [
      {
        "label": "A",
        "text": "NOP: 090 004 105",
        "weight": 0
      },
      {
        "label": "B",
        "text": "NIP 090004105",
        "weight": 5
      },
      {
        "label": "C",
        "text": "NIP. 090004105",
        "weight": 0
      },
      {
        "label": "D",
        "text": "NIP. 09004105",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bahasa Indonesia",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bahasa-indon-38-343",
    "number": 343,
    "sectionNumber": 38,
    "subtest": "TWK",
    "topic": "Bahasa Indonesia",
    "section": "BAB 1: TWK - Bahasa Indonesia",
    "question": "Pernyataan yang benar adalah...",
    "options": [
      {
        "label": "A",
        "text": "Dengan ini kami beritahukan kepada Saudara bahwa Ujian Dinas TK.II akan diselenggarakan dari tangga 24 s.d. 26 November 2004.",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Dengan ini kami beritahukan kepada Saudara bahwa Ujian dinas TK.II akan diselenggarakan dari tanggal 24 s.d. 26 November 2004.",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Dengan ini kami beritahukan kepada saudara bahwa ujian dinas TK.II akan diselenggarakan dari tangga 24 s.d. 26 November 2004.",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Dengan ini kami beritahukan kepada saudara bahwa Ujian Dinas TK.II akan diselenggarakan dari tangga 24 s.d. 26 November 2004.",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bahasa Indonesia",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bahasa-indon-39-344",
    "number": 344,
    "sectionNumber": 39,
    "subtest": "TWK",
    "topic": "Bahasa Indonesia",
    "section": "BAB 1: TWK - Bahasa Indonesia",
    "question": "Ucapan terima kasih yang benar adalah...",
    "options": [
      {
        "label": "A",
        "text": "Kami menghaturkan terima kasih atas kehadirannya.",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Kami mengucapkan terima kasih atas kehadirannya.",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Kami mengucapkan terima kasih atas kehadiran Saudara.",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Kami menghaturkan terima kasih atas kehadiran Saudara.",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bahasa Indonesia",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-twk-bahasa-indon-40-345",
    "number": 345,
    "sectionNumber": 40,
    "subtest": "TWK",
    "topic": "Bahasa Indonesia",
    "section": "BAB 1: TWK - Bahasa Indonesia",
    "question": "Contoh kalimat efektif di bawah ini adalah...",
    "options": [
      {
        "label": "A",
        "text": "Saudara tinggal membubuhkan tanda tangan pada surat tersebut.",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Saudara tinggal mencantumkan tanda tangan pada surat tersebut.",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Saudara tinggal menandatangani surat tersebut.",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Saudara tinggal menandatangankan surat tersebut.",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TWK",
    "subkategori": "Bahasa Indonesia",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Bahasa Indonesia pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-sinonim-(per-1-346",
    "number": 346,
    "sectionNumber": 1,
    "subtest": "TIU",
    "topic": "Sinonim (Persamaan Kata)",
    "section": "BAB 2: TIU - Sinonim",
    "question": "RANCU = ...",
    "options": [
      {
        "label": "A",
        "text": "Persamaan",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Semu",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Kacau",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Ranjau",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Ragu-ragu",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Sinonim (Persamaan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Sinonim (Persamaan Kata)",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Sinonim (Persamaan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-sinonim-(per-2-347",
    "number": 347,
    "sectionNumber": 2,
    "subtest": "TIU",
    "topic": "Sinonim (Persamaan Kata)",
    "section": "BAB 2: TIU - Sinonim",
    "question": "RANDOM = ...",
    "options": [
      {
        "label": "A",
        "text": "Secara acak",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Mendasar",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Minimal",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Keseluruhan",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Maksimal",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Sinonim (Persamaan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Sinonim (Persamaan Kata)",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Sinonim (Persamaan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-sinonim-(per-3-348",
    "number": 348,
    "sectionNumber": 3,
    "subtest": "TIU",
    "topic": "Sinonim (Persamaan Kata)",
    "section": "BAB 2: TIU - Sinonim",
    "question": "SIKLUS = ...",
    "options": [
      {
        "label": "A",
        "text": "Derajat",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Proses",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Kelas",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Rangkaian",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Daur",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Sinonim (Persamaan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Sinonim (Persamaan Kata)",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Sinonim (Persamaan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-sinonim-(per-4-349",
    "number": 349,
    "sectionNumber": 4,
    "subtest": "TIU",
    "topic": "Sinonim (Persamaan Kata)",
    "section": "BAB 2: TIU - Sinonim",
    "question": "RELASI = ...",
    "options": [
      {
        "label": "A",
        "text": "Tetangga",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Langganan",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Kontak",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Rekanan",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Urusan",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Sinonim (Persamaan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Sinonim (Persamaan Kata)",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Sinonim (Persamaan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-sinonim-(per-5-350",
    "number": 350,
    "sectionNumber": 5,
    "subtest": "TIU",
    "topic": "Sinonim (Persamaan Kata)",
    "section": "BAB 2: TIU - Sinonim",
    "question": "FUTURISTIS = ...",
    "options": [
      {
        "label": "A",
        "text": "Indah dan nyaman",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Menuju masa depan",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Teknologi tinggi",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Canggih",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Nyaman",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Sinonim (Persamaan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Sinonim (Persamaan Kata)",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Sinonim (Persamaan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-sinonim-(per-6-351",
    "number": 351,
    "sectionNumber": 6,
    "subtest": "TIU",
    "topic": "Sinonim (Persamaan Kata)",
    "section": "BAB 2: TIU - Sinonim",
    "question": "ASA = ...",
    "options": [
      {
        "label": "A",
        "text": "Tampak",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Harapan",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Diri",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Percaya",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Perasaan",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Sinonim (Persamaan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Sinonim (Persamaan Kata)",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Sinonim (Persamaan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-sinonim-(per-7-352",
    "number": 352,
    "sectionNumber": 7,
    "subtest": "TIU",
    "topic": "Sinonim (Persamaan Kata)",
    "section": "BAB 2: TIU - Sinonim",
    "question": "IMAJINASI = ...",
    "options": [
      {
        "label": "A",
        "text": "Inkarnasi",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Khayalan",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Harapan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Bohong",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Ingatan",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Sinonim (Persamaan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Sinonim (Persamaan Kata)",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Sinonim (Persamaan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-sinonim-(per-8-353",
    "number": 353,
    "sectionNumber": 8,
    "subtest": "TIU",
    "topic": "Sinonim (Persamaan Kata)",
    "section": "BAB 2: TIU - Sinonim",
    "question": "RABAT = ...",
    "options": [
      {
        "label": "A",
        "text": "Harga jual",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Nilai jual",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Pembayaran",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Potongan harga",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Keuntungan",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Sinonim (Persamaan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Sinonim (Persamaan Kata)",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Sinonim (Persamaan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-sinonim-(per-9-354",
    "number": 354,
    "sectionNumber": 9,
    "subtest": "TIU",
    "topic": "Sinonim (Persamaan Kata)",
    "section": "BAB 2: TIU - Sinonim",
    "question": "OVAL = ...",
    "options": [
      {
        "label": "A",
        "text": "Busur",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Bundar",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Bulat",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Bulat telur",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Lonjong",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Sinonim (Persamaan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Sinonim (Persamaan Kata)",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Sinonim (Persamaan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-sinonim-(per-10-355",
    "number": 355,
    "sectionNumber": 10,
    "subtest": "TIU",
    "topic": "Sinonim (Persamaan Kata)",
    "section": "BAB 2: TIU - Sinonim",
    "question": "PROTEKSI = ...",
    "options": [
      {
        "label": "A",
        "text": "Bantuan",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Pengawasan",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Perlindungan",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Penjagaan",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Pengamanan",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Sinonim (Persamaan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Sinonim (Persamaan Kata)",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Sinonim (Persamaan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-sinonim-(per-11-356",
    "number": 356,
    "sectionNumber": 11,
    "subtest": "TIU",
    "topic": "Sinonim (Persamaan Kata)",
    "section": "BAB 2: TIU - Sinonim",
    "question": "INSINUASI = ...",
    "options": [
      {
        "label": "A",
        "text": "Perasaan halus",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Lembaga",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Sindiran",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Kesempatan",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Keadaan",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Sinonim (Persamaan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Sinonim (Persamaan Kata)",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Sinonim (Persamaan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-sinonim-(per-12-357",
    "number": 357,
    "sectionNumber": 12,
    "subtest": "TIU",
    "topic": "Sinonim (Persamaan Kata)",
    "section": "BAB 2: TIU - Sinonim",
    "question": "CITRA = ...",
    "options": [
      {
        "label": "A",
        "text": "Cinta",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Bayangan",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Mutu",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Dimensi",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Gambaran",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Sinonim (Persamaan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Sinonim (Persamaan Kata)",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Sinonim (Persamaan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-sinonim-(per-13-358",
    "number": 358,
    "sectionNumber": 13,
    "subtest": "TIU",
    "topic": "Sinonim (Persamaan Kata)",
    "section": "BAB 2: TIU - Sinonim",
    "question": "RELATIF = ...",
    "options": [
      {
        "label": "A",
        "text": "Objektif",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Ukuran",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Nasib",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Fokus",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Nisbi",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Sinonim (Persamaan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Sinonim (Persamaan Kata)",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Sinonim (Persamaan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-sinonim-(per-14-359",
    "number": 359,
    "sectionNumber": 14,
    "subtest": "TIU",
    "topic": "Sinonim (Persamaan Kata)",
    "section": "BAB 2: TIU - Sinonim",
    "question": "ABSOLUT = ...",
    "options": [
      {
        "label": "A",
        "text": "Harus",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Benar",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Pasti",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Nyata",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Mutlak",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Sinonim (Persamaan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Sinonim (Persamaan Kata)",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Sinonim (Persamaan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-sinonim-(per-15-360",
    "number": 360,
    "sectionNumber": 15,
    "subtest": "TIU",
    "topic": "Sinonim (Persamaan Kata)",
    "section": "BAB 2: TIU - Sinonim",
    "question": "KEDAP = ...",
    "options": [
      {
        "label": "A",
        "text": "Tetap",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Menembus",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Kurap",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Rapat",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Keras",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Sinonim (Persamaan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Sinonim (Persamaan Kata)",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Sinonim (Persamaan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-antonim-(law-1-361",
    "number": 361,
    "sectionNumber": 1,
    "subtest": "TIU",
    "topic": "Antonim (Lawan Kata)",
    "section": "BAB 2: TIU - Antonim",
    "question": "OTOMATIS x ...",
    "options": [
      {
        "label": "A",
        "text": "Canggih",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Praktis",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Futuristis",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Modern",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Manual",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Antonim (Lawan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Antonim (Lawan Kata)",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Antonim (Lawan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-antonim-(law-2-362",
    "number": 362,
    "sectionNumber": 2,
    "subtest": "TIU",
    "topic": "Antonim (Lawan Kata)",
    "section": "BAB 2: TIU - Antonim",
    "question": "IMIGRASI x ...",
    "options": [
      {
        "label": "A",
        "text": "Transparansi",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Migrasi",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Emigrasi",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Koalisi",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Transportasi",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Antonim (Lawan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Antonim (Lawan Kata)",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Antonim (Lawan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-antonim-(law-3-363",
    "number": 363,
    "sectionNumber": 3,
    "subtest": "TIU",
    "topic": "Antonim (Lawan Kata)",
    "section": "BAB 2: TIU - Antonim",
    "question": "GASAL x ...",
    "options": [
      {
        "label": "A",
        "text": "Gemar",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Genap",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Gambar",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Ganjil",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Garuk",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Antonim (Lawan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Antonim (Lawan Kata)",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Antonim (Lawan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-antonim-(law-4-364",
    "number": 364,
    "sectionNumber": 4,
    "subtest": "TIU",
    "topic": "Antonim (Lawan Kata)",
    "section": "BAB 2: TIU - Antonim",
    "question": "PERINTIS x ...",
    "options": [
      {
        "label": "A",
        "text": "Penemu",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Pendahulu",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Pewaris",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Pionir",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Pemula",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Antonim (Lawan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Antonim (Lawan Kata)",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Antonim (Lawan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-antonim-(law-5-365",
    "number": 365,
    "sectionNumber": 5,
    "subtest": "TIU",
    "topic": "Antonim (Lawan Kata)",
    "section": "BAB 2: TIU - Antonim",
    "question": "SIMPATI x ...",
    "options": [
      {
        "label": "A",
        "text": "Kasih sayang",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Antipati",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Melawan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Menahan",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Setuju",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Antonim (Lawan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Antonim (Lawan Kata)",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Antonim (Lawan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-antonim-(law-6-366",
    "number": 366,
    "sectionNumber": 6,
    "subtest": "TIU",
    "topic": "Antonim (Lawan Kata)",
    "section": "BAB 2: TIU - Antonim",
    "question": "OFENSIF x ...",
    "options": [
      {
        "label": "A",
        "text": "Menghancurkan",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Menghabisi",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Menahan",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Menyerang",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Mengalahkan",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Antonim (Lawan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Antonim (Lawan Kata)",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Antonim (Lawan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-antonim-(law-7-367",
    "number": 367,
    "sectionNumber": 7,
    "subtest": "TIU",
    "topic": "Antonim (Lawan Kata)",
    "section": "BAB 2: TIU - Antonim",
    "question": "REVOLUSI x ...",
    "options": [
      {
        "label": "A",
        "text": "Pendobrakan",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Penggusuran secara mendadak",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Pengusiran penduduk",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Evolusi",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Perubahan yang sangat cepat",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Antonim (Lawan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Antonim (Lawan Kata)",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Antonim (Lawan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-antonim-(law-8-368",
    "number": 368,
    "sectionNumber": 8,
    "subtest": "TIU",
    "topic": "Antonim (Lawan Kata)",
    "section": "BAB 2: TIU - Antonim",
    "question": "INDEPENDEN x ...",
    "options": [
      {
        "label": "A",
        "text": "Dependen",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Berdiri sendiri",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Bekerja mandiri",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Tidak bergantung kepada orang lain",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Swadaya",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Antonim (Lawan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Antonim (Lawan Kata)",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Antonim (Lawan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-antonim-(law-9-369",
    "number": 369,
    "sectionNumber": 9,
    "subtest": "TIU",
    "topic": "Antonim (Lawan Kata)",
    "section": "BAB 2: TIU - Antonim",
    "question": "KONTRA x ...",
    "options": [
      {
        "label": "A",
        "text": "Pro-kontra",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Kontradiksi",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Setuju",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Lawan",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Kontraksi",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Antonim (Lawan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Antonim (Lawan Kata)",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Antonim (Lawan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-antonim-(law-10-370",
    "number": 370,
    "sectionNumber": 10,
    "subtest": "TIU",
    "topic": "Antonim (Lawan Kata)",
    "section": "BAB 2: TIU - Antonim",
    "question": "KENDALA x ...",
    "options": [
      {
        "label": "A",
        "text": "Pendukung",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Rintangan",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Hambatan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Halangan",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Penghalang",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Antonim (Lawan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Antonim (Lawan Kata)",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Antonim (Lawan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-antonim-(law-11-371",
    "number": 371,
    "sectionNumber": 11,
    "subtest": "TIU",
    "topic": "Antonim (Lawan Kata)",
    "section": "BAB 2: TIU - Antonim",
    "question": "KAPABEL x ...",
    "options": [
      {
        "label": "A",
        "text": "Pintar",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Pandai",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Cakap",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Bodoh",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Piawai",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Antonim (Lawan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Antonim (Lawan Kata)",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Antonim (Lawan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-antonim-(law-12-372",
    "number": 372,
    "sectionNumber": 12,
    "subtest": "TIU",
    "topic": "Antonim (Lawan Kata)",
    "section": "BAB 2: TIU - Antonim",
    "question": "PEJUANG x ...",
    "options": [
      {
        "label": "A",
        "text": "Pendukung",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Pahlawan",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Pengkhianat",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Pendobrak",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Pewaris",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Antonim (Lawan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Antonim (Lawan Kata)",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Antonim (Lawan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-antonim-(law-13-373",
    "number": 373,
    "sectionNumber": 13,
    "subtest": "TIU",
    "topic": "Antonim (Lawan Kata)",
    "section": "BAB 2: TIU - Antonim",
    "question": "HEMAT x ...",
    "options": [
      {
        "label": "A",
        "text": "Ekonomis",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Beres",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Irit",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Boros",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Cerdas",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Antonim (Lawan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Antonim (Lawan Kata)",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Antonim (Lawan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-antonim-(law-14-374",
    "number": 374,
    "sectionNumber": 14,
    "subtest": "TIU",
    "topic": "Antonim (Lawan Kata)",
    "section": "BAB 2: TIU - Antonim",
    "question": "PROMINEN x ...",
    "options": [
      {
        "label": "A",
        "text": "Tertinggi",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Terkemuka",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Utama",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Kelas Elit",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Biasa",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Antonim (Lawan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Antonim (Lawan Kata)",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Antonim (Lawan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-antonim-(law-15-375",
    "number": 375,
    "sectionNumber": 15,
    "subtest": "TIU",
    "topic": "Antonim (Lawan Kata)",
    "section": "BAB 2: TIU - Antonim",
    "question": "MUFAKAT x ...",
    "options": [
      {
        "label": "A",
        "text": "Rapat",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Akur",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Setuju",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Pertemuan",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Tidak setuju",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Antonim (Lawan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Antonim (Lawan Kata)",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Antonim (Lawan Kata) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-padanan-hubu-1-376",
    "number": 376,
    "sectionNumber": 1,
    "subtest": "TIU",
    "topic": "Padanan Hubungan Kata (Analogi)",
    "section": "BAB 2: TIU - Analogi",
    "question": "KEPALA : HELM = ...",
    "options": [
      {
        "label": "A",
        "text": "Album : Foto",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Kaki : Kaus",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Rumah : Atap",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Sarung : Bantal",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Pintu : Kunci",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Padanan Hubungan Kata (Analogi) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Padanan Hubungan Kata (Analogi)",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Padanan Hubungan Kata (Analogi) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-padanan-hubu-2-377",
    "number": 377,
    "sectionNumber": 2,
    "subtest": "TIU",
    "topic": "Padanan Hubungan Kata (Analogi)",
    "section": "BAB 2: TIU - Analogi",
    "question": "LAPAR : MAKAN : KENYANG = ...",
    "options": [
      {
        "label": "A",
        "text": "Minum : Haus : Puas",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Tidur : Bangun : Segar",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Belajar : Ujian : Lulus",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Sakit : Berobat : Sembuh",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Bekerja : Istirahat : Lelah",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Padanan Hubungan Kata (Analogi) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Padanan Hubungan Kata (Analogi)",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Padanan Hubungan Kata (Analogi) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-padanan-hubu-3-378",
    "number": 378,
    "sectionNumber": 3,
    "subtest": "TIU",
    "topic": "Padanan Hubungan Kata (Analogi)",
    "section": "BAB 2: TIU - Analogi",
    "question": "INSANG : IKAN = ...",
    "options": [
      {
        "label": "A",
        "text": "Hidung : Paru-paru",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Sirip : Kaki",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Burung : Sayap",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Paru-paru : Manusia",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Sisik : Kulit",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Padanan Hubungan Kata (Analogi) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Padanan Hubungan Kata (Analogi)",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Padanan Hubungan Kata (Analogi) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-padanan-hubu-4-379",
    "number": 379,
    "sectionNumber": 4,
    "subtest": "TIU",
    "topic": "Padanan Hubungan Kata (Analogi)",
    "section": "BAB 2: TIU - Analogi",
    "question": "RAMBUT : GUNDUL = ...",
    "options": [
      {
        "label": "A",
        "text": "Bulu : Kulit",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Kepala : Botak",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Topi : Terbuka",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Pakaian : Bugil",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Daun : Ranting",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Padanan Hubungan Kata (Analogi) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Padanan Hubungan Kata (Analogi)",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Padanan Hubungan Kata (Analogi) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-padanan-hubu-5-380",
    "number": 380,
    "sectionNumber": 5,
    "subtest": "TIU",
    "topic": "Padanan Hubungan Kata (Analogi)",
    "section": "BAB 2: TIU - Analogi",
    "question": "PETINJU : SARUNG TANGAN = ...",
    "options": [
      {
        "label": "A",
        "text": "Kiper : Sepatu",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Sopir : Mobil",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Nahkoda : Jangkar",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Petenis : Raket",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Koki : Wajan",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Padanan Hubungan Kata (Analogi) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Padanan Hubungan Kata (Analogi)",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Padanan Hubungan Kata (Analogi) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-padanan-hubu-6-381",
    "number": 381,
    "sectionNumber": 6,
    "subtest": "TIU",
    "topic": "Padanan Hubungan Kata (Analogi)",
    "section": "BAB 2: TIU - Analogi",
    "question": "PELUKIS : GALERI : LUKISAN = ...",
    "options": [
      {
        "label": "A",
        "text": "Guru : Sekolah : Murid",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Dokter : Pasien : Obat",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Sutradara : Teater : Artis",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Musisi : Panggung : Musik",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Pengarang : Penerbit : Buku",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Padanan Hubungan Kata (Analogi) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Padanan Hubungan Kata (Analogi)",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Padanan Hubungan Kata (Analogi) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-padanan-hubu-7-382",
    "number": 382,
    "sectionNumber": 7,
    "subtest": "TIU",
    "topic": "Padanan Hubungan Kata (Analogi)",
    "section": "BAB 2: TIU - Analogi",
    "question": "ANTISEPTIK : KUMAN = ...",
    "options": [
      {
        "label": "A",
        "text": "Panas : Dingin",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Racun : Hama",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Api : Air",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Singa : Kucing",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Harimau : Rusa",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Padanan Hubungan Kata (Analogi) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Padanan Hubungan Kata (Analogi)",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Padanan Hubungan Kata (Analogi) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-padanan-hubu-8-383",
    "number": 383,
    "sectionNumber": 8,
    "subtest": "TIU",
    "topic": "Padanan Hubungan Kata (Analogi)",
    "section": "BAB 2: TIU - Analogi",
    "question": "LAPAR : NASI = ...",
    "options": [
      {
        "label": "A",
        "text": "Haus : Air",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Mengantuk : Selimut",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Sakit : Istirahat",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Lelah : Kasur",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Dingin : Jaket",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Padanan Hubungan Kata (Analogi) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Padanan Hubungan Kata (Analogi)",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Padanan Hubungan Kata (Analogi) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-padanan-hubu-9-384",
    "number": 384,
    "sectionNumber": 9,
    "subtest": "TIU",
    "topic": "Padanan Hubungan Kata (Analogi)",
    "section": "BAB 2: TIU - Analogi",
    "question": "CUACA : METEOROLOGI = ...",
    "options": [
      {
        "label": "A",
        "text": "Bintang : Astronom",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Gempa : Seismograf",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Gunung berapi : Vulkanologi",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Hewan : Botani",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Bahasa : Fonologi",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Padanan Hubungan Kata (Analogi) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Padanan Hubungan Kata (Analogi)",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Padanan Hubungan Kata (Analogi) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-padanan-hubu-10-385",
    "number": 385,
    "sectionNumber": 10,
    "subtest": "TIU",
    "topic": "Padanan Hubungan Kata (Analogi)",
    "section": "BAB 2: TIU - Analogi",
    "question": "MERPATI : NURI = ...",
    "options": [
      {
        "label": "A",
        "text": "Burung : Sayap",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Ikan : Air",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Bawal : Tongkol",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Elang : Mangsa",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Kucing : Anjing",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Padanan Hubungan Kata (Analogi) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Padanan Hubungan Kata (Analogi)",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Padanan Hubungan Kata (Analogi) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-padanan-hubu-11-386",
    "number": 386,
    "sectionNumber": 11,
    "subtest": "TIU",
    "topic": "Padanan Hubungan Kata (Analogi)",
    "section": "BAB 2: TIU - Analogi",
    "question": "IKAN : INSANG : LAUT = ...",
    "options": [
      {
        "label": "A",
        "text": "Manusia : Paru-paru : Darat",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Katak : Kulit : Kolam",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Burung : Paru-paru : Pohon",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Harimau : Taring : Hutan",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Ular : Sisik : Rumput",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Padanan Hubungan Kata (Analogi) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Padanan Hubungan Kata (Analogi)",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Padanan Hubungan Kata (Analogi) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-padanan-hubu-12-387",
    "number": 387,
    "sectionNumber": 12,
    "subtest": "TIU",
    "topic": "Padanan Hubungan Kata (Analogi)",
    "section": "BAB 2: TIU - Analogi",
    "question": "PENGACARA : HAKIM : HUKUM = ...",
    "options": [
      {
        "label": "A",
        "text": "Dokter : Perawat : Obat",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Polisi : Jaksa : Tilang",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Guru : Dosen : Pendidikan",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Insinyur : Arsitek : Pasir",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Pilot : Masinis : Stasiun",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Padanan Hubungan Kata (Analogi) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Padanan Hubungan Kata (Analogi)",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Padanan Hubungan Kata (Analogi) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-padanan-hubu-13-388",
    "number": 388,
    "sectionNumber": 13,
    "subtest": "TIU",
    "topic": "Padanan Hubungan Kata (Analogi)",
    "section": "BAB 2: TIU - Analogi",
    "question": "LAMPU : GELAP = ...",
    "options": [
      {
        "label": "A",
        "text": "Kacamata : Buta",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Jas Hujan : Badai",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Payung : Basah",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Selimut : Panas",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Makanan : Lapar",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Padanan Hubungan Kata (Analogi) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Padanan Hubungan Kata (Analogi)",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Padanan Hubungan Kata (Analogi) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-padanan-hubu-14-389",
    "number": 389,
    "sectionNumber": 14,
    "subtest": "TIU",
    "topic": "Padanan Hubungan Kata (Analogi)",
    "section": "BAB 2: TIU - Analogi",
    "question": "PESAWAT TERBANG : PILOT : UDARA = ...",
    "options": [
      {
        "label": "A",
        "text": "Kapal selam : Nahkoda : Samudra",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Delman : Kuda : Aspal",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Sepeda : Atlet : Jalur",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Kereta api : Masinis : Rel",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Mobil : Driver : Garasi",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Padanan Hubungan Kata (Analogi) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Padanan Hubungan Kata (Analogi)",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Padanan Hubungan Kata (Analogi) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-padanan-hubu-15-390",
    "number": 390,
    "sectionNumber": 15,
    "subtest": "TIU",
    "topic": "Padanan Hubungan Kata (Analogi)",
    "section": "BAB 2: TIU - Analogi",
    "question": "BENANG : TENUN : KAIN = ...",
    "options": [
      {
        "label": "A",
        "text": "Gandum : Roti : Tepung",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Besi : Las : Baja",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Kayu : Gergaji : Pohon",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Kain : Jahit : Baju",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Kertas : Tulis : Buku",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Padanan Hubungan Kata (Analogi) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Padanan Hubungan Kata (Analogi)",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Padanan Hubungan Kata (Analogi) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-pengelompoka-1-391",
    "number": 391,
    "sectionNumber": 1,
    "subtest": "TIU",
    "topic": "Pengelompokan Kata",
    "section": "BAB 2: TIU - Pengelompokan Kata",
    "question": "Pilihlah satu kata yang tidak termasuk kelompoknya:",
    "options": [
      {
        "label": "A",
        "text": "Ardy Bernardus Wiranata",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Hendra Setiawan",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Lisa Rumbewas",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Mia Audina",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Liem Swie King",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Pengelompokan Kata pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Pengelompokan Kata",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Pengelompokan Kata pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-pengelompoka-2-392",
    "number": 392,
    "sectionNumber": 2,
    "subtest": "TIU",
    "topic": "Pengelompokan Kata",
    "section": "BAB 2: TIU - Pengelompokan Kata",
    "question": "Pilihlah satu kata yang tidak termasuk kelompoknya:",
    "options": [
      {
        "label": "A",
        "text": "Kereta api",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Komputer",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Kapal",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Mobil",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Pesawat terbang",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Pengelompokan Kata pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Pengelompokan Kata",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Pengelompokan Kata pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-pengelompoka-3-393",
    "number": 393,
    "sectionNumber": 3,
    "subtest": "TIU",
    "topic": "Pengelompokan Kata",
    "section": "BAB 2: TIU - Pengelompokan Kata",
    "question": "Pilihlah satu kata yang tidak termasuk kelompoknya:",
    "options": [
      {
        "label": "A",
        "text": "Thomas Alfa Edison",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Lin Dan",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Alexander Graham Bell",
        "weight": 0
      },
      {
        "label": "D",
        "text": "James Watt",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Rudolf Diesel",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Pengelompokan Kata pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Pengelompokan Kata",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Pengelompokan Kata pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-pengelompoka-4-394",
    "number": 394,
    "sectionNumber": 4,
    "subtest": "TIU",
    "topic": "Pengelompokan Kata",
    "section": "BAB 2: TIU - Pengelompokan Kata",
    "question": "Pilihlah satu kata yang tidak termasuk kelompoknya:",
    "options": [
      {
        "label": "A",
        "text": "Rupiah",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Ringgit",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Yen",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Luanda",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Dolar",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Pengelompokan Kata pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Pengelompokan Kata",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Pengelompokan Kata pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-pengelompoka-5-395",
    "number": 395,
    "sectionNumber": 5,
    "subtest": "TIU",
    "topic": "Pengelompokan Kata",
    "section": "BAB 2: TIU - Pengelompokan Kata",
    "question": "Pilihlah satu kata yang tidak termasuk kelompoknya:",
    "options": [
      {
        "label": "A",
        "text": "Rusa",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Harimau",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Serigala",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Singa",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Macan tutul",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Pengelompokan Kata pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Pengelompokan Kata",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Pengelompokan Kata pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-pengelompoka-6-396",
    "number": 396,
    "sectionNumber": 6,
    "subtest": "TIU",
    "topic": "Pengelompokan Kata",
    "section": "BAB 2: TIU - Pengelompokan Kata",
    "question": "Pilihlah satu kata yang tidak termasuk kelompoknya:",
    "options": [
      {
        "label": "A",
        "text": "Masinis",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Pilot",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Sopir",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Nahkoda",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Kendaraan",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Pengelompokan Kata pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Pengelompokan Kata",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Pengelompokan Kata pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-pengelompoka-7-397",
    "number": 397,
    "sectionNumber": 7,
    "subtest": "TIU",
    "topic": "Pengelompokan Kata",
    "section": "BAB 2: TIU - Pengelompokan Kata",
    "question": "Pilihlah satu kata yang tidak termasuk kelompoknya:",
    "options": [
      {
        "label": "A",
        "text": "Asia",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Afrika",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Amerika",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Austria",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Eropa",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Pengelompokan Kata pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Pengelompokan Kata",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Pengelompokan Kata pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-pengelompoka-8-398",
    "number": 398,
    "sectionNumber": 8,
    "subtest": "TIU",
    "topic": "Pengelompokan Kata",
    "section": "BAB 2: TIU - Pengelompokan Kata",
    "question": "Pilihlah satu kata yang tidak termasuk kelompoknya:",
    "options": [
      {
        "label": "A",
        "text": "Jenderal",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Mayor",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Tentara",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Sersan",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Kopral",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Pengelompokan Kata pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Pengelompokan Kata",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Pengelompokan Kata pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-pengelompoka-9-399",
    "number": 399,
    "sectionNumber": 9,
    "subtest": "TIU",
    "topic": "Pengelompokan Kata",
    "section": "BAB 2: TIU - Pengelompokan Kata",
    "question": "Pilihlah satu kata yang tidak termasuk kelompoknya:",
    "options": [
      {
        "label": "A",
        "text": "Volga",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Mount Everest",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Kilimanjaro",
        "weight": 0
      },
      {
        "label": "D",
        "text": "North Peak",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Huandoy",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Pengelompokan Kata pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Pengelompokan Kata",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Pengelompokan Kata pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-pengelompoka-10-400",
    "number": 400,
    "sectionNumber": 10,
    "subtest": "TIU",
    "topic": "Pengelompokan Kata",
    "section": "BAB 2: TIU - Pengelompokan Kata",
    "question": "Pilihlah satu kata yang tidak termasuk kelompoknya:",
    "options": [
      {
        "label": "A",
        "text": "Siamang",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Simpanse",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Sapi",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Singa",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Kuda",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Pengelompokan Kata pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Pengelompokan Kata",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Pengelompokan Kata pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-perbendahara-1-401",
    "number": 401,
    "sectionNumber": 1,
    "subtest": "TIU",
    "topic": "Perbendaharaan Kata",
    "section": "BAB 2: TIU - Perbendaharaan Kata",
    "question": "Manakah cara penulisan yang benar dari kata-kata bahasa Inggris di bawah ini:",
    "options": [
      {
        "label": "A",
        "text": "Maladjustmen",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Maladjussment",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Maladjustment",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Maldjustment",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Maladjusment",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Perbendaharaan Kata pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Perbendaharaan Kata",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Perbendaharaan Kata pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-perbendahara-2-402",
    "number": 402,
    "sectionNumber": 2,
    "subtest": "TIU",
    "topic": "Perbendaharaan Kata",
    "section": "BAB 2: TIU - Perbendaharaan Kata",
    "question": "Sebutkanlah satu kata yang bukan merupakan kelompok dari kata-kata lainnya:",
    "options": [
      {
        "label": "A",
        "text": "Krom",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Hidrogen",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Mangan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Natrium",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Magnesium",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Perbendaharaan Kata pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Perbendaharaan Kata",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Perbendaharaan Kata pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-perbendahara-3-403",
    "number": 403,
    "sectionNumber": 3,
    "subtest": "TIU",
    "topic": "Perbendaharaan Kata",
    "section": "BAB 2: TIU - Perbendaharaan Kata",
    "question": "Pilihlah kata mana yang tidak merupakan kelompoknya:",
    "options": [
      {
        "label": "A",
        "text": "Domba",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Gajah",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Komodo",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Badak",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Jerapah",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Perbendaharaan Kata pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Perbendaharaan Kata",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Perbendaharaan Kata pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-perbendahara-4-404",
    "number": 404,
    "sectionNumber": 4,
    "subtest": "TIU",
    "topic": "Perbendaharaan Kata",
    "section": "BAB 2: TIU - Perbendaharaan Kata",
    "question": "Manakah penulisan kata bahasa Inggris yang benar:",
    "options": [
      {
        "label": "A",
        "text": "Hypothesize",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Hipothesize",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Hypotesize",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Hipotese",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Hypotesis",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Perbendaharaan Kata pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Perbendaharaan Kata",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Perbendaharaan Kata pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-perbendahara-5-405",
    "number": 405,
    "sectionNumber": 5,
    "subtest": "TIU",
    "topic": "Perbendaharaan Kata",
    "section": "BAB 2: TIU - Perbendaharaan Kata",
    "question": "Manakah kata yang bukan termasuk alat musik tiup:",
    "options": [
      {
        "label": "A",
        "text": "Terompet",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Mandolin",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Saksofon",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Seruling",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Harmonika",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Perbendaharaan Kata pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Perbendaharaan Kata",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Perbendaharaan Kata pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-perbendahara-6-406",
    "number": 406,
    "sectionNumber": 6,
    "subtest": "TIU",
    "topic": "Perbendaharaan Kata",
    "section": "BAB 2: TIU - Perbendaharaan Kata",
    "question": "Pilihlah ejaan kata serapan baku yang benar:",
    "options": [
      {
        "label": "A",
        "text": "Apotik",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Ijin",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Kuitansi",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Jadwal",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Kwitansi",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Perbendaharaan Kata pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Perbendaharaan Kata",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Perbendaharaan Kata pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-perbendahara-7-407",
    "number": 407,
    "sectionNumber": 7,
    "subtest": "TIU",
    "topic": "Perbendaharaan Kata",
    "section": "BAB 2: TIU - Perbendaharaan Kata",
    "question": "Manakah kata yang merupakan antonim dari kata FERTIL:",
    "options": [
      {
        "label": "A",
        "text": "Subur",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Tandus",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Makmur",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Kaya",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Lembab",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Perbendaharaan Kata pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Perbendaharaan Kata",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Perbendaharaan Kata pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-perbendahara-8-408",
    "number": 408,
    "sectionNumber": 8,
    "subtest": "TIU",
    "topic": "Perbendaharaan Kata",
    "section": "BAB 2: TIU - Perbendaharaan Kata",
    "question": "Manakah kelompok kata yang bermakna sama:",
    "options": [
      {
        "label": "A",
        "text": "Galat, eror, kekeliruan",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Pandir, cerdik, pintar",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Evaporasi, beku, cair",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Monoton, beragam, variatif",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Defisit, surplus, laba",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Perbendaharaan Kata pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Perbendaharaan Kata",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Perbendaharaan Kata pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-perbendahara-9-409",
    "number": 409,
    "sectionNumber": 9,
    "subtest": "TIU",
    "topic": "Perbendaharaan Kata",
    "section": "BAB 2: TIU - Perbendaharaan Kata",
    "question": "Manakah penulisan kata bahasa Inggris yang benar:",
    "options": [
      {
        "label": "A",
        "text": "Commission",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Comsion",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Commition",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Commision",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Committion",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Perbendaharaan Kata pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Perbendaharaan Kata",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Perbendaharaan Kata pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-perbendahara-10-410",
    "number": 410,
    "sectionNumber": 10,
    "subtest": "TIU",
    "topic": "Perbendaharaan Kata",
    "section": "BAB 2: TIU - Perbendaharaan Kata",
    "question": "Manakah bentang alam yang berbeda dari pilihan lainnya:",
    "options": [
      {
        "label": "A",
        "text": "Sahara",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Amazon",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Kalahari",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Gobi",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Sinai",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Perbendaharaan Kata pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Perbendaharaan Kata",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Perbendaharaan Kata pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-aritmetika-(-1-411",
    "number": 411,
    "sectionNumber": 1,
    "subtest": "TIU",
    "topic": "Aritmetika (Hitungan)",
    "section": "BAB 2: TIU - Aritmetika",
    "question": "Hasil dari (14 × 12) + (182 : 14) - 45 adalah...",
    "options": [
      {
        "label": "A",
        "text": "126",
        "weight": 0
      },
      {
        "label": "B",
        "text": "136",
        "weight": 5
      },
      {
        "label": "C",
        "text": "146",
        "weight": 0
      },
      {
        "label": "D",
        "text": "156",
        "weight": 0
      },
      {
        "label": "E",
        "text": "166",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Aritmetika (Hitungan) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Aritmetika (Hitungan)",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Aritmetika (Hitungan) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-aritmetika-(-2-412",
    "number": 412,
    "sectionNumber": 2,
    "subtest": "TIU",
    "topic": "Aritmetika (Hitungan)",
    "section": "BAB 2: TIU - Aritmetika",
    "question": "Jika x = 25% dari 120 dan y = 1/3 dari 90, maka hubungan x dan y yang tepat adalah...",
    "options": [
      {
        "label": "A",
        "text": "x > y",
        "weight": 0
      },
      {
        "label": "B",
        "text": "x = y",
        "weight": 0
      },
      {
        "label": "C",
        "text": "x = y",
        "weight": 5
      },
      {
        "label": "D",
        "text": "2x = y",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Hubungan tidak dapat ditentukan",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Aritmetika (Hitungan) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Aritmetika (Hitungan)",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Aritmetika (Hitungan) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-aritmetika-(-3-413",
    "number": 413,
    "sectionNumber": 3,
    "subtest": "TIU",
    "topic": "Aritmetika (Hitungan)",
    "section": "BAB 2: TIU - Aritmetika",
    "question": "Sebuah proyek dikerjakan 15 pekerja selesai dalam 30 hari. Berapa pekerja yang harus ditambah jika proyek ingin selesai dalam 18 hari?",
    "options": [
      {
        "label": "A",
        "text": "10 orang",
        "weight": 5
      },
      {
        "label": "B",
        "text": "12 orang",
        "weight": 0
      },
      {
        "label": "C",
        "text": "15 orang",
        "weight": 0
      },
      {
        "label": "D",
        "text": "20 orang",
        "weight": 0
      },
      {
        "label": "E",
        "text": "25 orang",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Aritmetika (Hitungan) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Aritmetika (Hitungan)",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Aritmetika (Hitungan) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-aritmetika-(-4-414",
    "number": 414,
    "sectionNumber": 4,
    "subtest": "TIU",
    "topic": "Aritmetika (Hitungan)",
    "section": "BAB 2: TIU - Aritmetika",
    "question": "Dari suatu barisan aritmatika diketahui U1 + U10 + U19 = 96. Maka suku ke-10 (U10) barisan tersebut adalah...",
    "options": [
      {
        "label": "A",
        "text": "28",
        "weight": 0
      },
      {
        "label": "B",
        "text": "30",
        "weight": 0
      },
      {
        "label": "C",
        "text": "32",
        "weight": 5
      },
      {
        "label": "D",
        "text": "34",
        "weight": 0
      },
      {
        "label": "E",
        "text": "36",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Aritmetika (Hitungan) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Aritmetika (Hitungan)",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Aritmetika (Hitungan) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-aritmetika-(-5-415",
    "number": 415,
    "sectionNumber": 5,
    "subtest": "TIU",
    "topic": "Aritmetika (Hitungan)",
    "section": "BAB 2: TIU - Aritmetika",
    "question": "Diketahui U2 + U15 + U40 = 165. Maka suku ke-19 barisan aritmatika tersebut adalah...",
    "options": [
      {
        "label": "A",
        "text": "45",
        "weight": 0
      },
      {
        "label": "B",
        "text": "48",
        "weight": 0
      },
      {
        "label": "C",
        "text": "50",
        "weight": 0
      },
      {
        "label": "D",
        "text": "55",
        "weight": 5
      },
      {
        "label": "E",
        "text": "60",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Aritmetika (Hitungan) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Aritmetika (Hitungan)",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Aritmetika (Hitungan) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-aritmetika-(-6-416",
    "number": 416,
    "sectionNumber": 6,
    "subtest": "TIU",
    "topic": "Aritmetika (Hitungan)",
    "section": "BAB 2: TIU - Aritmetika",
    "question": "Berapakah hasil dari (55 + 30)^2?",
    "options": [
      {
        "label": "A",
        "text": "6.225",
        "weight": 0
      },
      {
        "label": "B",
        "text": "7.225",
        "weight": 5
      },
      {
        "label": "C",
        "text": "7.125",
        "weight": 0
      },
      {
        "label": "D",
        "text": "7.325",
        "weight": 0
      },
      {
        "label": "E",
        "text": "8.225",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Aritmetika (Hitungan) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Aritmetika (Hitungan)",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Aritmetika (Hitungan) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-aritmetika-(-7-417",
    "number": 417,
    "sectionNumber": 7,
    "subtest": "TIU",
    "topic": "Aritmetika (Hitungan)",
    "section": "BAB 2: TIU - Aritmetika",
    "question": "Berapakah nilai dari 3/20 × 100?",
    "options": [
      {
        "label": "A",
        "text": "12",
        "weight": 0
      },
      {
        "label": "B",
        "text": "15",
        "weight": 5
      },
      {
        "label": "C",
        "text": "18",
        "weight": 0
      },
      {
        "label": "D",
        "text": "20",
        "weight": 0
      },
      {
        "label": "E",
        "text": "25",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Aritmetika (Hitungan) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Aritmetika (Hitungan)",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Aritmetika (Hitungan) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-aritmetika-(-8-418",
    "number": 418,
    "sectionNumber": 8,
    "subtest": "TIU",
    "topic": "Aritmetika (Hitungan)",
    "section": "BAB 2: TIU - Aritmetika",
    "question": "Roda I berputar 9 kali saat roda II berputar 24 kali. Jika roda I berputar 27 kali, berapa kali roda II berputar?",
    "options": [
      {
        "label": "A",
        "text": "48 kali",
        "weight": 0
      },
      {
        "label": "B",
        "text": "54 kali",
        "weight": 0
      },
      {
        "label": "C",
        "text": "64 kali",
        "weight": 0
      },
      {
        "label": "D",
        "text": "72 kali",
        "weight": 5
      },
      {
        "label": "E",
        "text": "81 kali",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Aritmetika (Hitungan) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Aritmetika (Hitungan)",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Aritmetika (Hitungan) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-aritmetika-(-9-419",
    "number": 419,
    "sectionNumber": 9,
    "subtest": "TIU",
    "topic": "Aritmetika (Hitungan)",
    "section": "BAB 2: TIU - Aritmetika",
    "question": "Di dalam suatu kelas, peringkat nilai Rudi dari atas adalah 16 dan dari bawah adalah 16. Berapa jumlah siswa di kelas tersebut?",
    "options": [
      {
        "label": "A",
        "text": "29 orang",
        "weight": 0
      },
      {
        "label": "B",
        "text": "30 orang",
        "weight": 0
      },
      {
        "label": "C",
        "text": "31 orang",
        "weight": 5
      },
      {
        "label": "D",
        "text": "32 orang",
        "weight": 0
      },
      {
        "label": "E",
        "text": "33 orang",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Aritmetika (Hitungan) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Aritmetika (Hitungan)",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Aritmetika (Hitungan) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-aritmetika-(-10-420",
    "number": 420,
    "sectionNumber": 10,
    "subtest": "TIU",
    "topic": "Aritmetika (Hitungan)",
    "section": "BAB 2: TIU - Aritmetika",
    "question": "Berapakah hasil dari 2 1/4 : 4/11?",
    "options": [
      {
        "label": "A",
        "text": "5 3/16",
        "weight": 0
      },
      {
        "label": "B",
        "text": "5 5/16",
        "weight": 0
      },
      {
        "label": "C",
        "text": "6 3/16",
        "weight": 5
      },
      {
        "label": "D",
        "text": "6 7/16",
        "weight": 0
      },
      {
        "label": "E",
        "text": "7 1/16",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Aritmetika (Hitungan) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Aritmetika (Hitungan)",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Aritmetika (Hitungan) pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-seri-angka-d-1-421",
    "number": 421,
    "sectionNumber": 1,
    "subtest": "TIU",
    "topic": "Seri Angka dan Huruf",
    "section": "BAB 2: TIU - Seri Angka dan Huruf",
    "question": "A B C B C D C D E D E F E ... ...",
    "options": [
      {
        "label": "A",
        "text": "G F",
        "weight": 5
      },
      {
        "label": "B",
        "text": "H G",
        "weight": 0
      },
      {
        "label": "C",
        "text": "E F",
        "weight": 0
      },
      {
        "label": "D",
        "text": "G H",
        "weight": 0
      },
      {
        "label": "E",
        "text": "F G",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Seri Angka dan Huruf pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Seri Angka dan Huruf",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Seri Angka dan Huruf pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-seri-angka-d-2-422",
    "number": 422,
    "sectionNumber": 2,
    "subtest": "TIU",
    "topic": "Seri Angka dan Huruf",
    "section": "BAB 2: TIU - Seri Angka dan Huruf",
    "question": "3 5 9 17 33 ...",
    "options": [
      {
        "label": "A",
        "text": "55",
        "weight": 0
      },
      {
        "label": "B",
        "text": "65",
        "weight": 5
      },
      {
        "label": "C",
        "text": "67",
        "weight": 0
      },
      {
        "label": "D",
        "text": "71",
        "weight": 0
      },
      {
        "label": "E",
        "text": "75",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Seri Angka dan Huruf pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Seri Angka dan Huruf",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Seri Angka dan Huruf pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-seri-angka-d-3-423",
    "number": 423,
    "sectionNumber": 3,
    "subtest": "TIU",
    "topic": "Seri Angka dan Huruf",
    "section": "BAB 2: TIU - Seri Angka dan Huruf",
    "question": "2 4 8 16 32 ...",
    "options": [
      {
        "label": "A",
        "text": "48",
        "weight": 0
      },
      {
        "label": "B",
        "text": "56",
        "weight": 0
      },
      {
        "label": "C",
        "text": "60",
        "weight": 0
      },
      {
        "label": "D",
        "text": "62",
        "weight": 0
      },
      {
        "label": "E",
        "text": "64",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Seri Angka dan Huruf pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Seri Angka dan Huruf",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Seri Angka dan Huruf pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-seri-angka-d-4-424",
    "number": 424,
    "sectionNumber": 4,
    "subtest": "TIU",
    "topic": "Seri Angka dan Huruf",
    "section": "BAB 2: TIU - Seri Angka dan Huruf",
    "question": "1 4 9 16 25 ...",
    "options": [
      {
        "label": "A",
        "text": "30",
        "weight": 0
      },
      {
        "label": "B",
        "text": "32",
        "weight": 0
      },
      {
        "label": "C",
        "text": "36",
        "weight": 5
      },
      {
        "label": "D",
        "text": "40",
        "weight": 0
      },
      {
        "label": "E",
        "text": "49",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Seri Angka dan Huruf pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Seri Angka dan Huruf",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Seri Angka dan Huruf pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-seri-angka-d-5-425",
    "number": 425,
    "sectionNumber": 5,
    "subtest": "TIU",
    "topic": "Seri Angka dan Huruf",
    "section": "BAB 2: TIU - Seri Angka dan Huruf",
    "question": "2 4 6 8 ... ...",
    "options": [
      {
        "label": "A",
        "text": "9 dan 11",
        "weight": 0
      },
      {
        "label": "B",
        "text": "10 dan 11",
        "weight": 0
      },
      {
        "label": "C",
        "text": "10 dan 12",
        "weight": 5
      },
      {
        "label": "D",
        "text": "12 dan 14",
        "weight": 0
      },
      {
        "label": "E",
        "text": "10 dan 14",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Seri Angka dan Huruf pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Seri Angka dan Huruf",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Seri Angka dan Huruf pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-seri-angka-d-6-426",
    "number": 426,
    "sectionNumber": 6,
    "subtest": "TIU",
    "topic": "Seri Angka dan Huruf",
    "section": "BAB 2: TIU - Seri Angka dan Huruf",
    "question": "A B C F E D G H I L K J ... ...",
    "options": [
      {
        "label": "A",
        "text": "M N",
        "weight": 5
      },
      {
        "label": "B",
        "text": "N O",
        "weight": 0
      },
      {
        "label": "C",
        "text": "O P",
        "weight": 0
      },
      {
        "label": "D",
        "text": "M P",
        "weight": 0
      },
      {
        "label": "E",
        "text": "N P",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Seri Angka dan Huruf pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Seri Angka dan Huruf",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Seri Angka dan Huruf pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-seri-angka-d-7-427",
    "number": 427,
    "sectionNumber": 7,
    "subtest": "TIU",
    "topic": "Seri Angka dan Huruf",
    "section": "BAB 2: TIU - Seri Angka dan Huruf",
    "question": "10 13 11 12 14 14 14 15 17 16 ... ...",
    "options": [
      {
        "label": "A",
        "text": "15 dan 18",
        "weight": 0
      },
      {
        "label": "B",
        "text": "16 dan 18",
        "weight": 0
      },
      {
        "label": "C",
        "text": "17 dan 19",
        "weight": 0
      },
      {
        "label": "D",
        "text": "18 dan 20",
        "weight": 0
      },
      {
        "label": "E",
        "text": "16 dan 20",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Seri Angka dan Huruf pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Seri Angka dan Huruf",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Seri Angka dan Huruf pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-seri-angka-d-8-428",
    "number": 428,
    "sectionNumber": 8,
    "subtest": "TIU",
    "topic": "Seri Angka dan Huruf",
    "section": "BAB 2: TIU - Seri Angka dan Huruf",
    "question": "A B C Z D E F Z G H I Z ... ... ...",
    "options": [
      {
        "label": "A",
        "text": "J K L",
        "weight": 5
      },
      {
        "label": "B",
        "text": "J K Z",
        "weight": 0
      },
      {
        "label": "C",
        "text": "K L M",
        "weight": 0
      },
      {
        "label": "D",
        "text": "J L M",
        "weight": 0
      },
      {
        "label": "E",
        "text": "K L Z",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Seri Angka dan Huruf pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Seri Angka dan Huruf",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Seri Angka dan Huruf pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-seri-angka-d-9-429",
    "number": 429,
    "sectionNumber": 9,
    "subtest": "TIU",
    "topic": "Seri Angka dan Huruf",
    "section": "BAB 2: TIU - Seri Angka dan Huruf",
    "question": "2 4 6 5 8 10 12 11 14 16 ... ...",
    "options": [
      {
        "label": "A",
        "text": "15 dan 18",
        "weight": 0
      },
      {
        "label": "B",
        "text": "16 dan 18",
        "weight": 0
      },
      {
        "label": "C",
        "text": "17 dan 20",
        "weight": 0
      },
      {
        "label": "D",
        "text": "18 dan 17",
        "weight": 5
      },
      {
        "label": "E",
        "text": "18 dan 19",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Seri Angka dan Huruf pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Seri Angka dan Huruf",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Seri Angka dan Huruf pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-seri-angka-d-10-430",
    "number": 430,
    "sectionNumber": 10,
    "subtest": "TIU",
    "topic": "Seri Angka dan Huruf",
    "section": "BAB 2: TIU - Seri Angka dan Huruf",
    "question": "2 3 5 8 13 21 ...",
    "options": [
      {
        "label": "A",
        "text": "34",
        "weight": 5
      },
      {
        "label": "B",
        "text": "32",
        "weight": 0
      },
      {
        "label": "C",
        "text": "30",
        "weight": 0
      },
      {
        "label": "D",
        "text": "29",
        "weight": 0
      },
      {
        "label": "E",
        "text": "28",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Seri Angka dan Huruf pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Seri Angka dan Huruf",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Seri Angka dan Huruf pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-seri-angka-d-11-431",
    "number": 431,
    "sectionNumber": 11,
    "subtest": "TIU",
    "topic": "Seri Angka dan Huruf",
    "section": "BAB 2: TIU - Seri Angka dan Huruf",
    "question": "10 13 11 14 12 15 13 16 14 17 15 18 16 ... ...",
    "options": [
      {
        "label": "A",
        "text": "19 dan 17",
        "weight": 5
      },
      {
        "label": "B",
        "text": "18 dan 16",
        "weight": 0
      },
      {
        "label": "C",
        "text": "17 dan 19",
        "weight": 0
      },
      {
        "label": "D",
        "text": "19 dan 18",
        "weight": 0
      },
      {
        "label": "E",
        "text": "20 dan 17",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Seri Angka dan Huruf pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Seri Angka dan Huruf",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Seri Angka dan Huruf pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-seri-angka-d-12-432",
    "number": 432,
    "sectionNumber": 12,
    "subtest": "TIU",
    "topic": "Seri Angka dan Huruf",
    "section": "BAB 2: TIU - Seri Angka dan Huruf",
    "question": "B A D C F E H G J I ... ...",
    "options": [
      {
        "label": "A",
        "text": "K L",
        "weight": 0
      },
      {
        "label": "B",
        "text": "L K",
        "weight": 5
      },
      {
        "label": "C",
        "text": "K M",
        "weight": 0
      },
      {
        "label": "D",
        "text": "M L",
        "weight": 0
      },
      {
        "label": "E",
        "text": "L M",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Seri Angka dan Huruf pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Seri Angka dan Huruf",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Seri Angka dan Huruf pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-seri-angka-d-13-433",
    "number": 433,
    "sectionNumber": 13,
    "subtest": "TIU",
    "topic": "Seri Angka dan Huruf",
    "section": "BAB 2: TIU - Seri Angka dan Huruf",
    "question": "100 5 90 10 80 ... ...",
    "options": [
      {
        "label": "A",
        "text": "12 dan 75",
        "weight": 0
      },
      {
        "label": "B",
        "text": "15 dan 70",
        "weight": 5
      },
      {
        "label": "C",
        "text": "20 dan 70",
        "weight": 0
      },
      {
        "label": "D",
        "text": "15 dan 65",
        "weight": 0
      },
      {
        "label": "E",
        "text": "20 dan 60",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Seri Angka dan Huruf pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Seri Angka dan Huruf",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Seri Angka dan Huruf pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-seri-angka-d-14-434",
    "number": 434,
    "sectionNumber": 14,
    "subtest": "TIU",
    "topic": "Seri Angka dan Huruf",
    "section": "BAB 2: TIU - Seri Angka dan Huruf",
    "question": "3 8 14 21 29 38 ...",
    "options": [
      {
        "label": "A",
        "text": "45",
        "weight": 0
      },
      {
        "label": "B",
        "text": "46",
        "weight": 0
      },
      {
        "label": "C",
        "text": "48",
        "weight": 5
      },
      {
        "label": "D",
        "text": "50",
        "weight": 0
      },
      {
        "label": "E",
        "text": "52",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Seri Angka dan Huruf pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Seri Angka dan Huruf",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Seri Angka dan Huruf pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-seri-angka-d-15-435",
    "number": 435,
    "sectionNumber": 15,
    "subtest": "TIU",
    "topic": "Seri Angka dan Huruf",
    "section": "BAB 2: TIU - Seri Angka dan Huruf",
    "question": "Z Y X W V U T S R ... ... ...",
    "options": [
      {
        "label": "A",
        "text": "P Q O",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Q P O",
        "weight": 5
      },
      {
        "label": "C",
        "text": "P O N",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Q O P",
        "weight": 0
      },
      {
        "label": "E",
        "text": "R Q P",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Seri Angka dan Huruf pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Seri Angka dan Huruf",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Seri Angka dan Huruf pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-logika-angka-1-436",
    "number": 436,
    "sectionNumber": 1,
    "subtest": "TIU",
    "topic": "Logika Angka",
    "section": "BAB 2: TIU - Logika Angka",
    "question": "Hitunglah berapa hasil dari 94 + 49 + 44 - 18?",
    "options": [
      {
        "label": "A",
        "text": "205",
        "weight": 0
      },
      {
        "label": "B",
        "text": "196",
        "weight": 5
      },
      {
        "label": "C",
        "text": "197",
        "weight": 0
      },
      {
        "label": "D",
        "text": "169",
        "weight": 0
      },
      {
        "label": "E",
        "text": "189",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Logika Angka pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Logika Angka",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Logika Angka pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-logika-angka-2-437",
    "number": 437,
    "sectionNumber": 2,
    "subtest": "TIU",
    "topic": "Logika Angka",
    "section": "BAB 2: TIU - Logika Angka",
    "question": "Berapakah hasil dari (4 × 8 + 8 + 5) : 15?",
    "options": [
      {
        "label": "A",
        "text": "1",
        "weight": 0
      },
      {
        "label": "B",
        "text": "2",
        "weight": 0
      },
      {
        "label": "C",
        "text": "3",
        "weight": 5
      },
      {
        "label": "D",
        "text": "4",
        "weight": 0
      },
      {
        "label": "E",
        "text": "5",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Logika Angka pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Logika Angka",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Logika Angka pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-logika-angka-3-438",
    "number": 438,
    "sectionNumber": 3,
    "subtest": "TIU",
    "topic": "Logika Angka",
    "section": "BAB 2: TIU - Logika Angka",
    "question": "Berapakah hasil dari 9 × 0 + 25 + 75 - 40?",
    "options": [
      {
        "label": "A",
        "text": "50",
        "weight": 0
      },
      {
        "label": "B",
        "text": "60",
        "weight": 5
      },
      {
        "label": "C",
        "text": "70",
        "weight": 0
      },
      {
        "label": "D",
        "text": "80",
        "weight": 0
      },
      {
        "label": "E",
        "text": "100",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Logika Angka pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Logika Angka",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Logika Angka pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-logika-angka-4-439",
    "number": 439,
    "sectionNumber": 4,
    "subtest": "TIU",
    "topic": "Logika Angka",
    "section": "BAB 2: TIU - Logika Angka",
    "question": "Berapakah hasil dari 100 × 10 : 100 - 9?",
    "options": [
      {
        "label": "A",
        "text": "1",
        "weight": 5
      },
      {
        "label": "B",
        "text": "2",
        "weight": 0
      },
      {
        "label": "C",
        "text": "3",
        "weight": 0
      },
      {
        "label": "D",
        "text": "4",
        "weight": 0
      },
      {
        "label": "E",
        "text": "5",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Logika Angka pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Logika Angka",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Logika Angka pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-logika-angka-5-440",
    "number": 440,
    "sectionNumber": 5,
    "subtest": "TIU",
    "topic": "Logika Angka",
    "section": "BAB 2: TIU - Logika Angka",
    "question": "Berapakah hasil dari (5 + 35 + 45 + 15) : 10?",
    "options": [
      {
        "label": "A",
        "text": "8",
        "weight": 0
      },
      {
        "label": "B",
        "text": "10",
        "weight": 5
      },
      {
        "label": "C",
        "text": "12",
        "weight": 0
      },
      {
        "label": "D",
        "text": "15",
        "weight": 0
      },
      {
        "label": "E",
        "text": "20",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Logika Angka pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Logika Angka",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Logika Angka pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-logika-angka-6-441",
    "number": 441,
    "sectionNumber": 6,
    "subtest": "TIU",
    "topic": "Logika Angka",
    "section": "BAB 2: TIU - Logika Angka",
    "question": "Berapakah hasil dari 4 × 25 : 5 + 30 - 10?",
    "options": [
      {
        "label": "A",
        "text": "25",
        "weight": 0
      },
      {
        "label": "B",
        "text": "30",
        "weight": 0
      },
      {
        "label": "C",
        "text": "35",
        "weight": 0
      },
      {
        "label": "D",
        "text": "40",
        "weight": 5
      },
      {
        "label": "E",
        "text": "45",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Logika Angka pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Logika Angka",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Logika Angka pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-logika-angka-7-442",
    "number": 442,
    "sectionNumber": 7,
    "subtest": "TIU",
    "topic": "Logika Angka",
    "section": "BAB 2: TIU - Logika Angka",
    "question": "Berapakah hasil dari 1000 : 500 + 98 - 90?",
    "options": [
      {
        "label": "A",
        "text": "6",
        "weight": 0
      },
      {
        "label": "B",
        "text": "8",
        "weight": 0
      },
      {
        "label": "C",
        "text": "10",
        "weight": 5
      },
      {
        "label": "D",
        "text": "12",
        "weight": 0
      },
      {
        "label": "E",
        "text": "14",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Logika Angka pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Logika Angka",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Logika Angka pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-logika-angka-8-443",
    "number": 443,
    "sectionNumber": 8,
    "subtest": "TIU",
    "topic": "Logika Angka",
    "section": "BAB 2: TIU - Logika Angka",
    "question": "Berapakah hasil dari (7 + 17 + 6 - 5) : 25?",
    "options": [
      {
        "label": "A",
        "text": "0,5",
        "weight": 0
      },
      {
        "label": "B",
        "text": "0,8",
        "weight": 0
      },
      {
        "label": "C",
        "text": "1",
        "weight": 5
      },
      {
        "label": "D",
        "text": "2",
        "weight": 0
      },
      {
        "label": "E",
        "text": "4",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Logika Angka pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Logika Angka",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Logika Angka pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-logika-angka-9-444",
    "number": 444,
    "sectionNumber": 9,
    "subtest": "TIU",
    "topic": "Logika Angka",
    "section": "BAB 2: TIU - Logika Angka",
    "question": "Berapakah hasil dari 36 + 72 - 28?",
    "options": [
      {
        "label": "A",
        "text": "60",
        "weight": 0
      },
      {
        "label": "B",
        "text": "70",
        "weight": 0
      },
      {
        "label": "C",
        "text": "80",
        "weight": 5
      },
      {
        "label": "D",
        "text": "90",
        "weight": 0
      },
      {
        "label": "E",
        "text": "100",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Logika Angka pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Logika Angka",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Logika Angka pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-logika-angka-10-445",
    "number": 445,
    "sectionNumber": 10,
    "subtest": "TIU",
    "topic": "Logika Angka",
    "section": "BAB 2: TIU - Logika Angka",
    "question": "Berapakah hasil dari (3 × 20 + 20 - 10) : 10?",
    "options": [
      {
        "label": "A",
        "text": "5",
        "weight": 0
      },
      {
        "label": "B",
        "text": "7",
        "weight": 5
      },
      {
        "label": "C",
        "text": "8",
        "weight": 0
      },
      {
        "label": "D",
        "text": "9",
        "weight": 0
      },
      {
        "label": "E",
        "text": "10",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Logika Angka pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Logika Angka",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Logika Angka pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-logika-angka-11-446",
    "number": 446,
    "sectionNumber": 11,
    "subtest": "TIU",
    "topic": "Logika Angka",
    "section": "BAB 2: TIU - Logika Angka",
    "question": "Berapakah hasil dari 6 × 7 : 6 + 17 + 20?",
    "options": [
      {
        "label": "A",
        "text": "38",
        "weight": 0
      },
      {
        "label": "B",
        "text": "40",
        "weight": 0
      },
      {
        "label": "C",
        "text": "42",
        "weight": 0
      },
      {
        "label": "D",
        "text": "44",
        "weight": 5
      },
      {
        "label": "E",
        "text": "46",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Logika Angka pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Logika Angka",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Logika Angka pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-logika-angka-12-447",
    "number": 447,
    "sectionNumber": 12,
    "subtest": "TIU",
    "topic": "Logika Angka",
    "section": "BAB 2: TIU - Logika Angka",
    "question": "Berapakah hasil dari 75 : 15 + 25 - 31?",
    "options": [
      {
        "label": "A",
        "text": "3",
        "weight": 0
      },
      {
        "label": "B",
        "text": "1",
        "weight": 0
      },
      {
        "label": "C",
        "text": "0",
        "weight": 0
      },
      {
        "label": "D",
        "text": "-2",
        "weight": 0
      },
      {
        "label": "E",
        "text": "-1",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Logika Angka pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Logika Angka",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Logika Angka pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-logika-angka-13-448",
    "number": 448,
    "sectionNumber": 13,
    "subtest": "TIU",
    "topic": "Logika Angka",
    "section": "BAB 2: TIU - Logika Angka",
    "question": "Berapakah hasil dari 4 × 4 × 4 × 4?",
    "options": [
      {
        "label": "A",
        "text": "64",
        "weight": 0
      },
      {
        "label": "B",
        "text": "128",
        "weight": 0
      },
      {
        "label": "C",
        "text": "196",
        "weight": 0
      },
      {
        "label": "D",
        "text": "216",
        "weight": 0
      },
      {
        "label": "E",
        "text": "256",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Logika Angka pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Logika Angka",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Logika Angka pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-logika-angka-14-449",
    "number": 449,
    "sectionNumber": 14,
    "subtest": "TIU",
    "topic": "Logika Angka",
    "section": "BAB 2: TIU - Logika Angka",
    "question": "Berapakah hasil dari 6 × 5 × 3 - 20 - 5?",
    "options": [
      {
        "label": "A",
        "text": "45",
        "weight": 0
      },
      {
        "label": "B",
        "text": "50",
        "weight": 0
      },
      {
        "label": "C",
        "text": "55",
        "weight": 0
      },
      {
        "label": "D",
        "text": "60",
        "weight": 0
      },
      {
        "label": "E",
        "text": "65",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Logika Angka pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Logika Angka",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Logika Angka pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-logika-angka-15-450",
    "number": 450,
    "sectionNumber": 15,
    "subtest": "TIU",
    "topic": "Logika Angka",
    "section": "BAB 2: TIU - Logika Angka",
    "question": "Berapakah hasil dari 2 × 5 × 2 × 5?",
    "options": [
      {
        "label": "A",
        "text": "50",
        "weight": 0
      },
      {
        "label": "B",
        "text": "60",
        "weight": 0
      },
      {
        "label": "C",
        "text": "80",
        "weight": 0
      },
      {
        "label": "D",
        "text": "90",
        "weight": 0
      },
      {
        "label": "E",
        "text": "100",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Logika Angka pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Logika Angka",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Logika Angka pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-angka-dalam--1-451",
    "number": 451,
    "sectionNumber": 1,
    "subtest": "TIU",
    "topic": "Angka dalam Cerita",
    "section": "BAB 2: TIU - Angka dalam Cerita",
    "question": "Suatu pipa air mempunyai 625 cabang saluran air untuk memenuhi keperluan keluarga dalam satu minggu tercapai 112.500 liter. Berapa rata-rata dipakai tiap keluarga dalam satu minggu?",
    "options": [
      {
        "label": "A",
        "text": "210 liter",
        "weight": 0
      },
      {
        "label": "B",
        "text": "320 liter",
        "weight": 0
      },
      {
        "label": "C",
        "text": "150 liter",
        "weight": 0
      },
      {
        "label": "D",
        "text": "220 liter",
        "weight": 0
      },
      {
        "label": "E",
        "text": "180 liter",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Angka dalam Cerita pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Angka dalam Cerita",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Angka dalam Cerita pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-angka-dalam--2-452",
    "number": 452,
    "sectionNumber": 2,
    "subtest": "TIU",
    "topic": "Angka dalam Cerita",
    "section": "BAB 2: TIU - Angka dalam Cerita",
    "question": "Seorang siswa telah mengikuti tes sebanyak n kali dan memperoleh nilai rata-rata 80. Berapakah nilai yang harus dia peroleh pada tes selanjutnya agar nilai rata-ratanya menjadi 82?",
    "options": [
      {
        "label": "A",
        "text": "2n - 82",
        "weight": 0
      },
      {
        "label": "B",
        "text": "n + 82",
        "weight": 0
      },
      {
        "label": "C",
        "text": "2n + 82",
        "weight": 5
      },
      {
        "label": "D",
        "text": "2n + 80",
        "weight": 0
      },
      {
        "label": "E",
        "text": "2n - 80",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Angka dalam Cerita pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Angka dalam Cerita",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Angka dalam Cerita pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-angka-dalam--3-453",
    "number": 453,
    "sectionNumber": 3,
    "subtest": "TIU",
    "topic": "Angka dalam Cerita",
    "section": "BAB 2: TIU - Angka dalam Cerita",
    "question": "Sindit memperoleh nilai 91, 88, 86, dan 78 untuk empat mata pelajarannya. Berapa nilai yang harus diperoleh untuk mata pelajaran yang kelima agar ia memperoleh nilai rata-rata 85?",
    "options": [
      {
        "label": "A",
        "text": "86",
        "weight": 0
      },
      {
        "label": "B",
        "text": "85",
        "weight": 0
      },
      {
        "label": "C",
        "text": "84",
        "weight": 0
      },
      {
        "label": "D",
        "text": "82",
        "weight": 5
      },
      {
        "label": "E",
        "text": "80",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Angka dalam Cerita pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Angka dalam Cerita",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Angka dalam Cerita pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-angka-dalam--4-454",
    "number": 454,
    "sectionNumber": 4,
    "subtest": "TIU",
    "topic": "Angka dalam Cerita",
    "section": "BAB 2: TIU - Angka dalam Cerita",
    "question": "Harga 2 buah kemeja dan 3 celana adalah Rp 475.000, sedangkan harga 3 kemeja dan 1 celana adalah Rp 360.000. Berapa harga 1 buah kemeja?",
    "options": [
      {
        "label": "A",
        "text": "Rp 85.000",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Rp 90.000",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Rp 95.000",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Rp 100.000",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Rp 105.000",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Angka dalam Cerita pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Angka dalam Cerita",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Angka dalam Cerita pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-angka-dalam--5-455",
    "number": 455,
    "sectionNumber": 5,
    "subtest": "TIU",
    "topic": "Angka dalam Cerita",
    "section": "BAB 2: TIU - Angka dalam Cerita",
    "question": "Sebuah mobil memerlukan 8 liter bensin untuk menempuh jarak 96 km. Jika mobil menghabiskan 25 liter bensin, jarak yang dapat ditempuh mobil tersebut adalah...",
    "options": [
      {
        "label": "A",
        "text": "280 km",
        "weight": 0
      },
      {
        "label": "B",
        "text": "300 km",
        "weight": 5
      },
      {
        "label": "C",
        "text": "320 km",
        "weight": 0
      },
      {
        "label": "D",
        "text": "350 km",
        "weight": 0
      },
      {
        "label": "E",
        "text": "360 km",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Angka dalam Cerita pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Angka dalam Cerita",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Angka dalam Cerita pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-angka-dalam--6-456",
    "number": 456,
    "sectionNumber": 6,
    "subtest": "TIU",
    "topic": "Angka dalam Cerita",
    "section": "BAB 2: TIU - Angka dalam Cerita",
    "question": "Pak RT membagikan 120 kg beras kepada 15 kepala keluarga secara merata. Jika setiap kepala keluarga mendapat tambahan 2 kg beras lagi, berapa total beras yang diterima tiap keluarga?",
    "options": [
      {
        "label": "A",
        "text": "8 kg",
        "weight": 0
      },
      {
        "label": "B",
        "text": "10 kg",
        "weight": 5
      },
      {
        "label": "C",
        "text": "12 kg",
        "weight": 0
      },
      {
        "label": "D",
        "text": "14 kg",
        "weight": 0
      },
      {
        "label": "E",
        "text": "16 kg",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Angka dalam Cerita pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Angka dalam Cerita",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Angka dalam Cerita pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-angka-dalam--7-457",
    "number": 457,
    "sectionNumber": 7,
    "subtest": "TIU",
    "topic": "Angka dalam Cerita",
    "section": "BAB 2: TIU - Angka dalam Cerita",
    "question": "Seorang pedagang membeli sepeda seharga Rp 800.000 dan menjualnya kembali dengan keuntungan 15%. Berapa harga jual sepeda tersebut?",
    "options": [
      {
        "label": "A",
        "text": "Rp 880.000",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Rp 900.000",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Rp 920.000",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Rp 940.000",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Rp 960.000",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Angka dalam Cerita pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Angka dalam Cerita",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Angka dalam Cerita pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-angka-dalam--8-458",
    "number": 458,
    "sectionNumber": 8,
    "subtest": "TIU",
    "topic": "Angka dalam Cerita",
    "section": "BAB 2: TIU - Angka dalam Cerita",
    "question": "Seorang karyawan bekerja dari pukul 08.00 sampai 16.00 dengan upah Rp 800 per jam. Lembur dibayar Rp 1.200 per jam. Jika hari itu ia membawa pulang uang Rp 8.000, jam berapa karyawan tersebut pulang?",
    "options": [
      {
        "label": "A",
        "text": "Pukul 16.30",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Pukul 16.45",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Pukul 17.00",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Pukul 17.15",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Pukul 17.20 menit",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Angka dalam Cerita pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Angka dalam Cerita",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Angka dalam Cerita pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-angka-dalam--9-459",
    "number": 459,
    "sectionNumber": 9,
    "subtest": "TIU",
    "topic": "Angka dalam Cerita",
    "section": "BAB 2: TIU - Angka dalam Cerita",
    "question": "Jarak total yang ditempuh seorang pengendara motor selama 5 hari adalah 426 km. Jika pada hari ke-1 sampai ke-4 berturut-turut menempuh 90 km, 65 km, 110 km, dan 95 km, berapa jarak tempuh pada hari kelima?",
    "options": [
      {
        "label": "A",
        "text": "56 km",
        "weight": 0
      },
      {
        "label": "B",
        "text": "60 km",
        "weight": 0
      },
      {
        "label": "C",
        "text": "66 kilometer",
        "weight": 5
      },
      {
        "label": "D",
        "text": "70 km",
        "weight": 0
      },
      {
        "label": "E",
        "text": "76 km",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Angka dalam Cerita pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Angka dalam Cerita",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Angka dalam Cerita pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-angka-dalam--10-460",
    "number": 460,
    "sectionNumber": 10,
    "subtest": "TIU",
    "topic": "Angka dalam Cerita",
    "section": "BAB 2: TIU - Angka dalam Cerita",
    "question": "Dua buah tabung P dan Q memiliki tinggi tP = 2tQ dan jari-jari rP = 1/2 rQ. Berapakah perbandingan volume tabung P dan Q (VP : VQ)?",
    "options": [
      {
        "label": "A",
        "text": "1 : 1",
        "weight": 0
      },
      {
        "label": "B",
        "text": "1 berbanding 2",
        "weight": 5
      },
      {
        "label": "C",
        "text": "1 : 4",
        "weight": 0
      },
      {
        "label": "D",
        "text": "2 : 1",
        "weight": 0
      },
      {
        "label": "E",
        "text": "4 : 1",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Angka dalam Cerita pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Angka dalam Cerita",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Angka dalam Cerita pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-logika-umum-1-461",
    "number": 461,
    "sectionNumber": 1,
    "subtest": "TIU",
    "topic": "Logika Umum",
    "section": "BAB 2: TIU - Logika Umum",
    "question": "Tidak semua lulusan SMA yang pandai lolos ujian CPNS. Semua lulusan SMA yang bodoh tidak lolos ujian CPNS. Tidak semua lulusan SMA yang pandai selalu mempunyai nilai ijazah yang lebih baik daripada yang bodoh. Banu dan Dimas adalah lulusan SMA yang pandai. Kesimpulan:",
    "options": [
      {
        "label": "A",
        "text": "Banu pasti lolos ujian CPNS",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Dimas pasti tidak lolos ujian CPNS",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Nilai ijazah Banu lebih baik dari Dimas",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Banu dan Dimas pasti lolos ujian CPNS",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Mungkin Banu dan Dimas akan lolos ujian CPNS.",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Logika Umum pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Logika Umum",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Logika Umum pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-logika-umum-2-462",
    "number": 462,
    "sectionNumber": 2,
    "subtest": "TIU",
    "topic": "Logika Umum",
    "section": "BAB 2: TIU - Logika Umum",
    "question": "Sugiono mempunyai 4 saudara kandung, 2 laki-laki dan 2 perempuan. Kedua saudara perempuan Sugiono telah menikah dan masing-masing memiliki 2 anak. Kesimpulan:",
    "options": [
      {
        "label": "A",
        "text": "Sugiono memiliki 6 keponakan",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Saudara laki-laki Sugiono belum menikah",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Sugiono anak tertua",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Sugiono memiliki 2 orang adik kandung.",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Orang tua Sugiono memiliki 9 cucu",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Logika Umum pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Logika Umum",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Logika Umum pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-logika-umum-3-463",
    "number": 463,
    "sectionNumber": 3,
    "subtest": "TIU",
    "topic": "Logika Umum",
    "section": "BAB 2: TIU - Logika Umum",
    "question": "Semua siswa SMP Harapanjaya pandai. Sebagian siswa SMP Harapanjaya berasal dari keluarga kaya. Kesimpulan yang tepat:",
    "options": [
      {
        "label": "A",
        "text": "Semua siswa yang pandai berasal dari keluarga kaya",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Siswa yang tidak kaya tidak pandai",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Semua siswa kaya sekolah di SMP Harapanjaya",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Sebagian siswa yang kaya tidak pandai",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Sebagian besar siswa SMP Harapanjaya kaya dan pandai.",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Logika Umum pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Logika Umum",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Logika Umum pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-logika-umum-4-464",
    "number": 464,
    "sectionNumber": 4,
    "subtest": "TIU",
    "topic": "Logika Umum",
    "section": "BAB 2: TIU - Logika Umum",
    "question": "Semua burung bersayap dan bisa terbang. Beberapa hewan yang bersayap terbang ke arah barat saat musim dingin. Kesimpulan:",
    "options": [
      {
        "label": "A",
        "text": "Semua burung terbang ke barat",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Semua hewan bersayap adalah burung",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Beberapa burung terbang ke barat.",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Burung tidak bisa terbang ke timur",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Tidak ada kesimpulan yang benar",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Logika Umum pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Logika Umum",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Logika Umum pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-logika-umum-5-465",
    "number": 465,
    "sectionNumber": 5,
    "subtest": "TIU",
    "topic": "Logika Umum",
    "section": "BAB 2: TIU - Logika Umum",
    "question": "Jika jus buah disajikan, maka ayam goreng disajikan. Jika ayam goreng disajikan, maka nasi goreng juga disajikan. Kesimpulan:",
    "options": [
      {
        "label": "A",
        "text": "Jika jus buah disajikan, maka nasi goreng juga disajikan.",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Jika nasi goreng disajikan, maka jus buah disajikan",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Ayam goreng disajikan hanya bila jus buah disajikan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Jus buah dan nasi goreng tidak bisa disajikan bersama",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Tidak dapat disimpulkan",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Logika Umum pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Logika Umum",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Logika Umum pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-logika-umum-6-466",
    "number": 466,
    "sectionNumber": 6,
    "subtest": "TIU",
    "topic": "Logika Umum",
    "section": "BAB 2: TIU - Logika Umum",
    "question": "Semua mahasiswa yang mempersiapkan diri dengan baik dan mendapat nilai baik akan lulus ujian. Sebagian mahasiswa tidak mempersiapkan diri dan tidak mendapat nilai baik. Kesimpulan:",
    "options": [
      {
        "label": "A",
        "text": "Sebagian mahasiswa yang tidak mempersiapkan diri dan tidak mendapat nilai baik, tidak lulus ujian.",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Semua mahasiswa tidak lulus ujian",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Semua mahasiswa lulus ujian",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Sebagian mahasiswa mempersiapkan diri tetapi tidak lulus ujian",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Tidak ada kesimpulan",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Logika Umum pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Logika Umum",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Logika Umum pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-logika-umum-7-467",
    "number": 467,
    "sectionNumber": 7,
    "subtest": "TIU",
    "topic": "Logika Umum",
    "section": "BAB 2: TIU - Logika Umum",
    "question": "Komar Buana lahir sebelum Joko. Joko lahir sesudah Danu tetapi sebelum Bambang. Bambang lahir paling akhir. Siapakah yang paling tua?",
    "options": [
      {
        "label": "A",
        "text": "Komar Buana paling tua.",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Joko paling tua",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Danu paling tua",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Bambang paling tua",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Usia Komar dan Danu sama",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Logika Umum pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Logika Umum",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Logika Umum pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-logika-umum-8-468",
    "number": 468,
    "sectionNumber": 8,
    "subtest": "TIU",
    "topic": "Logika Umum",
    "section": "BAB 2: TIU - Logika Umum",
    "question": "Semua wisatawan mancanegara mempunyai paspor. Sebagian wisatawan mancanegara tidak membawa kamera. Kesimpulan:",
    "options": [
      {
        "label": "A",
        "text": "Semua orang yang punya paspor adalah wisatawan",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Wisatawan yang membawa kamera tidak punya paspor",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Semua wisatawan tidak membawa paspor",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Paspor hanya diperlukan untuk membawa kamera",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Sebagian wisatawan yang tidak membawa kamera mempunyai paspor.",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Logika Umum pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Logika Umum",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Logika Umum pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-logika-umum-9-469",
    "number": 469,
    "sectionNumber": 9,
    "subtest": "TIU",
    "topic": "Logika Umum",
    "section": "BAB 2: TIU - Logika Umum",
    "question": "Semua pegawai kantor mengikuti rapat rutin. Sebagian cleaning service adalah pegawai kantor. Kesimpulan:",
    "options": [
      {
        "label": "A",
        "text": "Semua cleaning service mengikuti rapat rutin",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Cleaning service tidak perlu rapat",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Semua yang ikut rapat adalah cleaning service",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Tidak ada cleaning service yang pegawai kantor",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Sementara peserta rapat rutin adalah cleaning service.",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Logika Umum pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Logika Umum",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Logika Umum pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-logika-umum-10-470",
    "number": 470,
    "sectionNumber": 10,
    "subtest": "TIU",
    "topic": "Logika Umum",
    "section": "BAB 2: TIU - Logika Umum",
    "question": "Semua sepeda motor dilengkapi spedometer. Sebagian sepeda motor berwarna hitam. Kesimpulan:",
    "options": [
      {
        "label": "A",
        "text": "Semua spedometer berwarna hitam",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Spedometer hanya ada di motor hitam",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Semua sepeda motor yang berwarna hitam dilengkapi spedometer.",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Motor yang tidak berwarna hitam tidak berspedometer",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Tidak dapat disimpulkan",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Logika Umum pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Logika Umum",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Logika Umum pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-logika-umum-11-471",
    "number": 471,
    "sectionNumber": 11,
    "subtest": "TIU",
    "topic": "Logika Umum",
    "section": "BAB 2: TIU - Logika Umum",
    "question": "Semua anak SDN 02 suka bakso. Sebagian anak yang suka bakso juga suka soto. Siswa yang suka soto pasti gemar makan kerupuk. Kesimpulan:",
    "options": [
      {
        "label": "A",
        "text": "Siswa SDN 02 yang suka bakso pasti juga suka soto.",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Semua siswa SDN 02 suka kerupuk",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Anak yang suka bakso tidak suka soto",
        "weight": 0
      },
      {
        "label": "D",
        "text": "SDN 02 hanya menjual bakso",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Siswa SDN 02 tidak ada yang suka kerupuk",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Logika Umum pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Logika Umum",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Logika Umum pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-logika-umum-12-472",
    "number": 472,
    "sectionNumber": 12,
    "subtest": "TIU",
    "topic": "Logika Umum",
    "section": "BAB 2: TIU - Logika Umum",
    "question": "Warung Mbak Yem hanya buka setiap hari Senin sampai Sabtu pukul 10.00 - 15.00. Hari ini hari Minggu pukul 12.00 siang. Kesimpulan:",
    "options": [
      {
        "label": "A",
        "text": "Warung Mbak Yem ramai pembeli",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Gunawan sedang memesan makanan di warung Mbak Yem",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Mbak Yem sedang melayani pelanggan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Warung Mbak Yem buka setengah hari",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Gunawan tidak dapat makan di warung Mbak Yem siang ini.",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Logika Umum pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Logika Umum",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Logika Umum pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-logika-umum-13-473",
    "number": 473,
    "sectionNumber": 13,
    "subtest": "TIU",
    "topic": "Logika Umum",
    "section": "BAB 2: TIU - Logika Umum",
    "question": "Lampu A lebih terang dari Lampu B. Lampu C tidak lebih terang dari Lampu D. Kesimpulan perbandingan Lampu A dan Lampu C:",
    "options": [
      {
        "label": "A",
        "text": "Lampu A lebih terang dari Lampu C",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Lampu C lebih terang dari Lampu A",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Lampu A sama terang dengan Lampu C",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Lampu D paling terang di antara semua",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Tidak dapat diambil kesimpulan.",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Logika Umum pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Logika Umum",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Logika Umum pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-logika-umum-14-474",
    "number": 474,
    "sectionNumber": 14,
    "subtest": "TIU",
    "topic": "Logika Umum",
    "section": "BAB 2: TIU - Logika Umum",
    "question": "Semua ban mobil terbuat dari karet. Semua benda terbuat dari karet bersifat elastis. Kesimpulan:",
    "options": [
      {
        "label": "A",
        "text": "Semua ban elastis dan terbuat dari karet.",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Sebagian ban mobil tidak elastis",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Benda elastis hanya ban mobil",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Ban mobil tidak elastis",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Tidak dapat disimpulkan",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Logika Umum pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Logika Umum",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Logika Umum pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-logika-umum-15-475",
    "number": 475,
    "sectionNumber": 15,
    "subtest": "TIU",
    "topic": "Logika Umum",
    "section": "BAB 2: TIU - Logika Umum",
    "question": "Semua guide pandai berbahasa asing. Anton bukanlah seorang guide. Kesimpulan:",
    "options": [
      {
        "label": "A",
        "text": "Anton bukan sarjana",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Anton pandai berbahasa asing",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Anton tidak pandai berbahasa asing",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Anton adalah sarjana sastra",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Tidak ada kesimpulan yang benar.",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Logika Umum pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Logika Umum",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Logika Umum pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-analisa-pern-1-476",
    "number": 476,
    "sectionNumber": 1,
    "subtest": "TIU",
    "topic": "Analisa Pernyataan dan Kesimpulan",
    "section": "BAB 2: TIU - Pernyataan & Kesimpulan",
    "question": "Pernyataan 1: Pabrik Makmur Abadi hanya memberikan kenaikan gaji karyawan maksimal 2 kali dalam setahun.\nPernyataan 2: Nanik adalah staf pemasaran berprestasi di Pabrik Makmur Abadi.\nKesimpulan: Nanik bisa mendapatkan kenaikan gaji lebih dari dua kali dalam setahun.",
    "options": [
      {
        "label": "A",
        "text": "Bila benar",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Bila salah pada pernyataan pertama",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Bila salah pada pernyataan kedua",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Bila pernyataan pertama dan kedua salah",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Bila salah pada kesimpulan",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Analisa Pernyataan dan Kesimpulan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Analisa Pernyataan dan Kesimpulan",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Analisa Pernyataan dan Kesimpulan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-analisa-pern-2-477",
    "number": 477,
    "sectionNumber": 2,
    "subtest": "TIU",
    "topic": "Analisa Pernyataan dan Kesimpulan",
    "section": "BAB 2: TIU - Pernyataan & Kesimpulan",
    "question": "Pernyataan 1: Semua manusia berhati baik.\nPernyataan 2: Ibu Sisilia adalah manusia.\nKesimpulan: Ibu Sisilia berhati baik.",
    "options": [
      {
        "label": "A",
        "text": "Bila benar",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Bila salah pada pernyataan pertama",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Bila salah pada pernyataan kedua",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Bila pernyataan pertama dan kedua salah",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Bila salah pada kesimpulan",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Analisa Pernyataan dan Kesimpulan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Analisa Pernyataan dan Kesimpulan",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Analisa Pernyataan dan Kesimpulan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-analisa-pern-3-478",
    "number": 478,
    "sectionNumber": 3,
    "subtest": "TIU",
    "topic": "Analisa Pernyataan dan Kesimpulan",
    "section": "BAB 2: TIU - Pernyataan & Kesimpulan",
    "question": "Pernyataan 1: Setiap hari minggu SD Al-Hikmah libur.\nPernyataan 2: Hari ini hari minggu.\nKesimpulan: Hari ini SD Al-Hikmah libur.",
    "options": [
      {
        "label": "A",
        "text": "Bila benar",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Bila salah pada pernyataan pertama",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Bila salah pada pernyataan kedua",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Bila pernyataan pertama dan kedua salah",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Bila salah pada kesimpulan",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Analisa Pernyataan dan Kesimpulan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Analisa Pernyataan dan Kesimpulan",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Analisa Pernyataan dan Kesimpulan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-analisa-pern-4-479",
    "number": 479,
    "sectionNumber": 4,
    "subtest": "TIU",
    "topic": "Analisa Pernyataan dan Kesimpulan",
    "section": "BAB 2: TIU - Pernyataan & Kesimpulan",
    "question": "Pernyataan 1: Semua pejabat Pemda mendapatkan mobil dinas.\nPernyataan 2: Pak Gunadi adalah mantan pejabat Pemda.\nKesimpulan: Pak Gunadi tidak lagi mendapatkan mobil dinas.",
    "options": [
      {
        "label": "A",
        "text": "Bila benar",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Bila salah pada pernyataan pertama",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Bila salah pada pernyataan kedua",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Bila pernyataan pertama dan kedua salah",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Bila salah pada kesimpulan",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Analisa Pernyataan dan Kesimpulan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Analisa Pernyataan dan Kesimpulan",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Analisa Pernyataan dan Kesimpulan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-analisa-pern-5-480",
    "number": 480,
    "sectionNumber": 5,
    "subtest": "TIU",
    "topic": "Analisa Pernyataan dan Kesimpulan",
    "section": "BAB 2: TIU - Pernyataan & Kesimpulan",
    "question": "Pernyataan 1: Ikan adalah binatang yang bernapas dengan insang.\nPernyataan 2: Paus adalah binatang yang bernapas dengan insang.\nKesimpulan: Paus adalah ikan.",
    "options": [
      {
        "label": "A",
        "text": "Bila benar",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Bila salah pada pernyataan pertama",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Bila salah pada pernyataan kedua",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Bila pernyataan pertama dan kedua salah",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Bila salah pada kesimpulan",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Analisa Pernyataan dan Kesimpulan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Analisa Pernyataan dan Kesimpulan",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Analisa Pernyataan dan Kesimpulan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-analisa-pern-6-481",
    "number": 481,
    "sectionNumber": 6,
    "subtest": "TIU",
    "topic": "Analisa Pernyataan dan Kesimpulan",
    "section": "BAB 2: TIU - Pernyataan & Kesimpulan",
    "question": "Pernyataan 1: Ukuran bunga tidak lebih besar daripada piring makan.\nPernyataan 2: Rafflesia Arnoldi adalah sejenis bunga.\nKesimpulan: Rafflesia Arnoldi ukurannya tidak lebih besar daripada piring makan.",
    "options": [
      {
        "label": "A",
        "text": "Bila benar",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Bila salah pada pernyataan pertama",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Bila salah pada pernyataan kedua",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Bila pernyataan pertama dan kedua salah",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Bila salah pada kesimpulan",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Analisa Pernyataan dan Kesimpulan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Analisa Pernyataan dan Kesimpulan",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Analisa Pernyataan dan Kesimpulan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-analisa-pern-7-482",
    "number": 482,
    "sectionNumber": 7,
    "subtest": "TIU",
    "topic": "Analisa Pernyataan dan Kesimpulan",
    "section": "BAB 2: TIU - Pernyataan & Kesimpulan",
    "question": "Pernyataan 1: Segala tentang hewan dapat dipelajari dalam ilmu Animologi.\nPernyataan 2: Rudiyanto tertarik mempelajari kehidupan macan, buaya, singa dan hewan lainnya.\nKesimpulan: Rudiyanto harus mempelajari ilmu Animologi.",
    "options": [
      {
        "label": "A",
        "text": "Bila benar",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Bila salah pada pernyataan pertama",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Bila salah pada pernyataan kedua",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Bila pernyataan pertama dan kedua salah",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Bila salah pada kesimpulan",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Analisa Pernyataan dan Kesimpulan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Analisa Pernyataan dan Kesimpulan",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Analisa Pernyataan dan Kesimpulan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-analisa-pern-8-483",
    "number": 483,
    "sectionNumber": 8,
    "subtest": "TIU",
    "topic": "Analisa Pernyataan dan Kesimpulan",
    "section": "BAB 2: TIU - Pernyataan & Kesimpulan",
    "question": "Pernyataan 1: Supriyono membenci barang asing dan orang asing.\nPernyataan 2: Membenci barang asing atau orang asing disebut xenophobia.\nKesimpulan: Supriyono termasuk seorang xenophobi.",
    "options": [
      {
        "label": "A",
        "text": "Bila benar",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Bila salah pada pernyataan pertama",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Bila salah pada pernyataan kedua",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Bila pernyataan pertama dan kedua salah",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Bila salah pada kesimpulan",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Analisa Pernyataan dan Kesimpulan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Analisa Pernyataan dan Kesimpulan",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Analisa Pernyataan dan Kesimpulan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-analisa-pern-9-484",
    "number": 484,
    "sectionNumber": 9,
    "subtest": "TIU",
    "topic": "Analisa Pernyataan dan Kesimpulan",
    "section": "BAB 2: TIU - Pernyataan & Kesimpulan",
    "question": "Pernyataan 1: Semua mamalia bernapas dengan paru-paru.\nPernyataan 2: Ikan salmon adalah mamalia.\nKesimpulan: Ikan salmon bernapas dengan paru-paru.",
    "options": [
      {
        "label": "A",
        "text": "Bila benar",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Bila salah pada pernyataan pertama",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Bila salah pada pernyataan kedua",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Bila pernyataan pertama dan kedua salah",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Bila salah pada kesimpulan",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Analisa Pernyataan dan Kesimpulan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Analisa Pernyataan dan Kesimpulan",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Analisa Pernyataan dan Kesimpulan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-kesimpulan-s-1-485",
    "number": 485,
    "sectionNumber": 1,
    "subtest": "TIU",
    "topic": "Kesimpulan Silogisme",
    "section": "BAB 2: TIU - Kesimpulan Silogisme",
    "question": "Beberapa guru bergabung dalam tim drama. Tim drama tidak ada yang menjadi pemain bulutangkis. Kesimpulan:",
    "options": [
      {
        "label": "A",
        "text": "Ada beberapa guru yang menjadi pemain bulutangkis",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Beberapa guru bukan pemain bulutangkis.",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Tidak ada guru yang menjadi pemain bulutangkis",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Beberapa pemain bulutangkis bukanlah tim drama",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Tim drama hanya cocok menjadi guru",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Kesimpulan Silogisme pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Kesimpulan Silogisme",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Kesimpulan Silogisme pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-kesimpulan-s-2-486",
    "number": 486,
    "sectionNumber": 2,
    "subtest": "TIU",
    "topic": "Kesimpulan Silogisme",
    "section": "BAB 2: TIU - Kesimpulan Silogisme",
    "question": "Pengurus koperasi seharusnya berjiwa sosial. Sebagian ketua RW pernah menjadi pengurus koperasi. Kesimpulan:",
    "options": [
      {
        "label": "A",
        "text": "Ketua RW itu selalu berjiwa sosial",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Semua orang yang pernah jadi ketua RW adalah pengurus koperasi",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Sebagian pengurus koperasi ingin menjadi ketua RW",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Semua pengurus koperasi berjiwa sosial",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Sebagian ketua RW seharusnya berjiwa sosial.",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Kesimpulan Silogisme pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Kesimpulan Silogisme",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Kesimpulan Silogisme pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-kesimpulan-s-3-487",
    "number": 487,
    "sectionNumber": 3,
    "subtest": "TIU",
    "topic": "Kesimpulan Silogisme",
    "section": "BAB 2: TIU - Kesimpulan Silogisme",
    "question": "Handoko, Bramantyo, Pramono, dan Melinda adalah mahasiswa satu angkatan. Handoko lulus sebelum Bramantyo tetapi sesudah Pramono, dan Melinda lulus sebelum Handoko. Kesimpulan yang benar:",
    "options": [
      {
        "label": "A",
        "text": "Handoko lulus sebelum Pramono",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Bramantyo lulus paling akhir",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Melinda lulus paling awal",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Pramono lulus paling awal.",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Pramono dan Melinda lulus pada waktu yang sama",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Kesimpulan Silogisme pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Kesimpulan Silogisme",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Kesimpulan Silogisme pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-kesimpulan-s-4-488",
    "number": 488,
    "sectionNumber": 4,
    "subtest": "TIU",
    "topic": "Kesimpulan Silogisme",
    "section": "BAB 2: TIU - Kesimpulan Silogisme",
    "question": "Semua buku tulis sangat berguna. Sebagian buku yang sangat berguna harganya murah. Kesimpulan:",
    "options": [
      {
        "label": "A",
        "text": "Semua buku tulis harganya murah",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Semua buku yang harganya murah adalah buku tulis",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Sebagian buku harganya murah.",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Buku yang murah sangat berguna",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Semua buku yang sangat berharga adalah buku tulis",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Kesimpulan Silogisme pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Kesimpulan Silogisme",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Kesimpulan Silogisme pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-kesimpulan-s-5-489",
    "number": 489,
    "sectionNumber": 5,
    "subtest": "TIU",
    "topic": "Kesimpulan Silogisme",
    "section": "BAB 2: TIU - Kesimpulan Silogisme",
    "question": "Semua siswa kelas XII lulus ujian nasional. Siswa yang lulus ujian nasional mendapatkan beasiswa kuliah. Kesimpulan:",
    "options": [
      {
        "label": "A",
        "text": "Semua yang dapat beasiswa kuliah adalah siswa kelas XII",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Semua siswa kelas XII mendapatkan beasiswa kuliah.",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Sebagian siswa kelas XII tidak dapat beasiswa",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Ada siswa kelas XII yang tidak lulus ujian",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Tidak dapat disimpulkan",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Kesimpulan Silogisme pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Kesimpulan Silogisme",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Kesimpulan Silogisme pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-kesimpulan-s-6-490",
    "number": 490,
    "sectionNumber": 6,
    "subtest": "TIU",
    "topic": "Kesimpulan Silogisme",
    "section": "BAB 2: TIU - Kesimpulan Silogisme",
    "question": "Bila cuaca mendung, petani tidak menjemur gabah. Hari ini petani menjemur gabah. Kesimpulan:",
    "options": [
      {
        "label": "A",
        "text": "Cuaca hari ini tidak mendung.",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Hari ini cuaca mendung",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Petani menjemur gabah saat mendung",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Cuaca cerah tetapi hujan",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Tidak dapat ditarik kesimpulan",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Kesimpulan Silogisme pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Kesimpulan Silogisme",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Kesimpulan Silogisme pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-kesimpulan-s-7-491",
    "number": 491,
    "sectionNumber": 7,
    "subtest": "TIU",
    "topic": "Kesimpulan Silogisme",
    "section": "BAB 2: TIU - Kesimpulan Silogisme",
    "question": "Irmawan memiliki saudara kandung dan tiri. Ayah dan ibu masing-masing membawa satu anak saat menikah. Setahun kemudian Irmawan lahir dan kini memiliki total 4 saudara. Kesimpulan:",
    "options": [
      {
        "label": "A",
        "text": "Irmawan memiliki 2 orang adik kandung.",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Irmawan memiliki 3 saudara kandung",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Semua saudaranya adalah saudara tiri",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Irmawan adalah anak tertua",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Irmawan tidak punya saudara kandung",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Kesimpulan Silogisme pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Kesimpulan Silogisme",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Kesimpulan Silogisme pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-kesimpulan-s-8-492",
    "number": 492,
    "sectionNumber": 8,
    "subtest": "TIU",
    "topic": "Kesimpulan Silogisme",
    "section": "BAB 2: TIU - Kesimpulan Silogisme",
    "question": "Semua aktor film terkenal. Sebagian komedian bukan aktor film. Kesimpulan:",
    "options": [
      {
        "label": "A",
        "text": "Semua komedian adalah aktor film terkenal",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Komedian tidak ada yang terkenal",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Semua komedian bukan bintang film",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Sementara komedian bukan bintang film.",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Tidak dapat diambil kesimpulan",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Kesimpulan Silogisme pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Kesimpulan Silogisme",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Kesimpulan Silogisme pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-kesimpulan-s-9-493",
    "number": 493,
    "sectionNumber": 9,
    "subtest": "TIU",
    "topic": "Kesimpulan Silogisme",
    "section": "BAB 2: TIU - Kesimpulan Silogisme",
    "question": "Semua peserta rapat rutin adalah staf kantor. Sebagian staf kantor adalah hansip. Kesimpulan:",
    "options": [
      {
        "label": "A",
        "text": "Semua hansip ikut rapat rutin",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Hansip tidak boleh ikut rapat",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Sementara peserta rapat rutin adalah hansip.",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Rapat rutin hanya untuk hansip",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Tidak dapat disimpulkan",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Kesimpulan Silogisme pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Kesimpulan Silogisme",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Kesimpulan Silogisme pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-kesimpulan-s-10-494",
    "number": 494,
    "sectionNumber": 10,
    "subtest": "TIU",
    "topic": "Kesimpulan Silogisme",
    "section": "BAB 2: TIU - Kesimpulan Silogisme",
    "question": "Felisa lebih pandai daripada Endah. Endah tidak lebih pandai daripada Citra. Citra sama pandainya dengan Diana. Kesimpulan:",
    "options": [
      {
        "label": "A",
        "text": "Endah paling pandai di antara semua",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Diana lebih pandai dari Felisa",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Citra lebih pandai dari Felisa",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Felisa lebih pandai daripada Endah.",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Felisa dan Citra sama pandai",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Kesimpulan Silogisme pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Kesimpulan Silogisme",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Kesimpulan Silogisme pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-logika-cerit-1-495",
    "number": 495,
    "sectionNumber": 1,
    "subtest": "TIU",
    "topic": "Logika Cerita",
    "section": "BAB 2: TIU - Logika Cerita",
    "question": "Terdapat 7 keranjang bernomor 1 sampai 7. Buah pir, melon, semangka, jeruk, mangga dan durian dimasukkan dengan aturan: Durian di keranjang 4; Semangka tidak boleh di samping melon; Jeruk harus di samping mangga. Jika melon diletakkan di keranjang nomor 2, maka mana yang tidak boleh dilakukan?",
    "options": [
      {
        "label": "A",
        "text": "Semangka diletakkan di nomor 3.",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Jeruk diletakkan di keranjang nomor 5.",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Mangga diletakkan di keranjang nomor 7.",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Semangka diletakkan di keranjang nomor 5.",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Pir diletakkan di keranjang nomor 1.",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Logika Cerita pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Logika Cerita",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Logika Cerita pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-logika-cerit-2-496",
    "number": 496,
    "sectionNumber": 2,
    "subtest": "TIU",
    "topic": "Logika Cerita",
    "section": "BAB 2: TIU - Logika Cerita",
    "question": "Jika semangka diletakkan di keranjang nomor 6, dan pir diletakkan di keranjang nomor 7, maka keranjang mana yang kosong?",
    "options": [
      {
        "label": "A",
        "text": "Keranjang nomor 5.",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Keranjang nomor 1.",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Keranjang nomor 2.",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Keranjang nomor 3.",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Keranjang nomor 4.",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Logika Cerita pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Logika Cerita",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Logika Cerita pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-logika-cerit-3-497",
    "number": 497,
    "sectionNumber": 3,
    "subtest": "TIU",
    "topic": "Logika Cerita",
    "section": "BAB 2: TIU - Logika Cerita",
    "question": "Jika semangka diletakkan di keranjang nomor 5 dan pir di nomor 6, dan melon di nomor 7, maka ada berapa kemungkinan pengaturan letak buah sesuai dengan aturan di atas?",
    "options": [
      {
        "label": "A",
        "text": "3",
        "weight": 0
      },
      {
        "label": "B",
        "text": "5",
        "weight": 0
      },
      {
        "label": "C",
        "text": "6",
        "weight": 0
      },
      {
        "label": "D",
        "text": "4",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Hanya 2",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Logika Cerita pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Logika Cerita",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Logika Cerita pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-logika-cerit-4-498",
    "number": 498,
    "sectionNumber": 4,
    "subtest": "TIU",
    "topic": "Logika Cerita",
    "section": "BAB 2: TIU - Logika Cerita",
    "question": "Jika pir diletakkan di nomor 1, jeruk di nomor 2, maka manakah yang tidak boleh?",
    "options": [
      {
        "label": "A",
        "text": "Semangka di nomor 3.",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Mangga di nomor 3.",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Semangka di nomor 5.",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Melon di nomor 7.",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Melon di nomor 5.",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Logika Cerita pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Logika Cerita",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Logika Cerita pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tiu-logika-cerit-5-499",
    "number": 499,
    "sectionNumber": 5,
    "subtest": "TIU",
    "topic": "Logika Cerita",
    "section": "BAB 2: TIU - Logika Cerita",
    "question": "Berapa kemungkinan peletakkan buah bila Jeruk diletakkan di nomor 6, Pir nomor 2?",
    "options": [
      {
        "label": "A",
        "text": "2",
        "weight": 0
      },
      {
        "label": "B",
        "text": "3",
        "weight": 0
      },
      {
        "label": "C",
        "text": "4",
        "weight": 5
      },
      {
        "label": "D",
        "text": "5",
        "weight": 0
      },
      {
        "label": "E",
        "text": "1 saja",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Logika Cerita pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TIU",
    "subkategori": "Logika Cerita",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Logika Cerita pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-integritas-d-1-500",
    "number": 500,
    "sectionNumber": 1,
    "subtest": "TKP",
    "topic": "Integritas Diri",
    "section": "BAB 3: TKP - Integritas Diri",
    "question": "Hampir semua pegawai di kantor instansi saya meminta uang tanda terima kasih atas pengurusan surat izin tertentu. Namun menurut peraturan kantor, hal itu tidaklah diperbolehkan, maka saya...",
    "options": [
      {
        "label": "A",
        "text": "Ikut melakukannya karena bagaimanapun juga kawan-kawan kantor juga melakukannya",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Melakukannya hanya jika terpaksa membutuhkan uang tambahan untuk keperluan keluarga, sebab gaji kantor memang kecil",
        "weight": 2
      },
      {
        "label": "C",
        "text": "Terkadang saja melakukan hal tersebut",
        "weight": 3
      },
      {
        "label": "D",
        "text": "Berusaha semampunya untuk tidak melakukannya",
        "weight": 4
      },
      {
        "label": "E",
        "text": "Tidak ingin melakukannya sama sekali",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Integritas Diri pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Integritas Diri",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Integritas Diri pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-integritas-d-2-501",
    "number": 501,
    "sectionNumber": 2,
    "subtest": "TKP",
    "topic": "Integritas Diri",
    "section": "BAB 3: TKP - Integritas Diri",
    "question": "Anda adalah seorang karyawan apotek. Seorang pembeli ingin membeli obat-obatan tertentu yang harus menggunakan resep dokter karena bisa membahayakan kesehatan. Dia tidak mempunyai resep itu. Namun pembeli tersebut memaksa ingin membelinya dan dia memberikan sejumlah uang agar mau memberikan obat tersebut. Apa yang Anda lakukan?",
    "options": [
      {
        "label": "A",
        "text": "Saya memberikan obat tersebut kepadanya, toh tak ada yang tahu",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Saya ragu-ragu keputusan apa yang saya ambil",
        "weight": 3
      },
      {
        "label": "C",
        "text": "Saya berkonsultasi kepada rekan sejawat dulu",
        "weight": 4
      },
      {
        "label": "D",
        "text": "Saya menolaknya dengan mantap",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Saya menerima uang tersebut dan memberikan obatnya",
        "weight": 4
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Integritas Diri pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Integritas Diri",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Integritas Diri pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-integritas-d-3-502",
    "number": 502,
    "sectionNumber": 3,
    "subtest": "TKP",
    "topic": "Integritas Diri",
    "section": "BAB 3: TKP - Integritas Diri",
    "question": "Atasan Anda melakukan rekayasa laporan keuangan kantor, maka Anda...",
    "options": [
      {
        "label": "A",
        "text": "Dalam hati tidak menyetujui hal tersebut",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Hal tersebut sering terjadi di kantor manapun",
        "weight": 4
      },
      {
        "label": "C",
        "text": "Mengingatkan dan melaporkan kepada yang berwenang",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Tidak ingin terlibat dalam proses rekayasa tersebut",
        "weight": 4
      },
      {
        "label": "E",
        "text": "Hal semacam itu memang sudah menjadi tradisi yang tidak baik di Indonesia",
        "weight": 3
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Integritas Diri pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Integritas Diri",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Integritas Diri pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-integritas-d-4-503",
    "number": 503,
    "sectionNumber": 4,
    "subtest": "TKP",
    "topic": "Integritas Diri",
    "section": "BAB 3: TKP - Integritas Diri",
    "question": "Ketika saya mengetahui ada rekan kerja yang menerima gratifikasi dari pihak rekanan, tindakan saya adalah...",
    "options": [
      {
        "label": "A",
        "text": "Membiarkannya karena itu urusan pribadinya",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Mengingatkannya agar berhati-hati jangan sampai ketahuan",
        "weight": 3
      },
      {
        "label": "C",
        "text": "Meminta bagian dari uang tersebut",
        "weight": 4
      },
      {
        "label": "D",
        "text": "Menegur dan melaporkan apa adanya kepada atasan",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Menjauhinya dalam pergaulan sehari-hari",
        "weight": 4
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Integritas Diri pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Integritas Diri",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Integritas Diri pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-integritas-d-5-504",
    "number": 504,
    "sectionNumber": 5,
    "subtest": "TKP",
    "topic": "Integritas Diri",
    "section": "BAB 3: TKP - Integritas Diri",
    "question": "Teman dekat saya mendesak saya membocorkan rahasia rapat yang berkaitan dengan promosi jabatan, sikap saya...",
    "options": [
      {
        "label": "A",
        "text": "Memberitahukannya sedikit gambaran",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Memberitahu dengan syarat jangan disebarluaskan",
        "weight": 2
      },
      {
        "label": "C",
        "text": "Menghindar untuk bertemu dengannya",
        "weight": 3
      },
      {
        "label": "D",
        "text": "Mengalihkan pembicaraan ke topik lain",
        "weight": 4
      },
      {
        "label": "E",
        "text": "Tidak akan membocorkan hasil keputusan rapat karena bukan wewenang saya",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Integritas Diri pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Integritas Diri",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Integritas Diri pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-integritas-d-6-505",
    "number": 505,
    "sectionNumber": 6,
    "subtest": "TKP",
    "topic": "Integritas Diri",
    "section": "BAB 3: TKP - Integritas Diri",
    "question": "Terjadi permasalahan internal yang cukup sensitif di unit kerja saya, maka sikap saya...",
    "options": [
      {
        "label": "A",
        "text": "Saya akan menjaga kerahasiaan permasalahan yang terjadi dan mencoba memberikan alternatif solusi kepada pimpinan",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Menceritakannya kepada keluarga di rumah",
        "weight": 4
      },
      {
        "label": "C",
        "text": "Menuliskan keluhan di media sosial",
        "weight": 3
      },
      {
        "label": "D",
        "text": "Membicarakan dengan rekan unit lain saat istirahat",
        "weight": 2
      },
      {
        "label": "E",
        "text": "Pura-pura tidak tahu",
        "weight": 1
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Integritas Diri pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Integritas Diri",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Integritas Diri pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-integritas-d-7-506",
    "number": 506,
    "sectionNumber": 7,
    "subtest": "TKP",
    "topic": "Integritas Diri",
    "section": "BAB 3: TKP - Integritas Diri",
    "question": "Untuk mempertahankan integritas dan kejujuran dalam bekerja, benteng utama bagi saya adalah...",
    "options": [
      {
        "label": "A",
        "text": "Beribadah dan berpegang teguh pada norma agama",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Takut terhadap hukuman disiplin PNS",
        "weight": 4
      },
      {
        "label": "C",
        "text": "Mengikuti apa kata mayoritas rekan kerja",
        "weight": 3
      },
      {
        "label": "D",
        "text": "Mengingat besarnya tunjangan kinerja",
        "weight": 2
      },
      {
        "label": "E",
        "text": "Pengawasan ketat dari pimpinan",
        "weight": 1
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Integritas Diri pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Integritas Diri",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Integritas Diri pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-integritas-d-8-507",
    "number": 507,
    "sectionNumber": 8,
    "subtest": "TKP",
    "topic": "Integritas Diri",
    "section": "BAB 3: TKP - Integritas Diri",
    "question": "Ada tawaran dari pihak ketiga untuk membantu kelulusan tes promosi jabatan dengan imbalan sejumlah uang, sikap saya...",
    "options": [
      {
        "label": "A",
        "text": "Mempertimbangkan tawaran tersebut jika persaingan sangat ketat",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Menanyakan kepada teman yang pernah lolos",
        "weight": 3
      },
      {
        "label": "C",
        "text": "Meminta diskon biaya imbalan",
        "weight": 4
      },
      {
        "label": "D",
        "text": "Menolaknya. Karena saya ingin diterima dengan cara yang sah, bukan dengan suap, agar rezeki saya sebagai karyawan nanti tetap halal",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Ragu-ragu mengambil keputusan",
        "weight": 4
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Integritas Diri pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Integritas Diri",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Integritas Diri pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-integritas-d-9-508",
    "number": 508,
    "sectionNumber": 9,
    "subtest": "TKP",
    "topic": "Integritas Diri",
    "section": "BAB 3: TKP - Integritas Diri",
    "question": "Sebagian rekan kerja pulang 20 menit lebih awal dari jadwal yang seharusnya, bagaimana dengan Anda?",
    "options": [
      {
        "label": "A",
        "text": "Karena banyak yang melakukannya, mungkin hal itu tidaklah mengapa",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Banyak yang melakukannya sehingga saya pun juga melakukannya",
        "weight": 2
      },
      {
        "label": "C",
        "text": "Demi toleransi, saya ikut melakukannya",
        "weight": 3
      },
      {
        "label": "D",
        "text": "Saya tidak melakukannya agar dinilai sebagai staf yang rajin oleh atasan",
        "weight": 4
      },
      {
        "label": "E",
        "text": "Saya tetap mengikuti aturan yang berlaku sehingga tetap pulang sesuai jadwal",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Integritas Diri pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Integritas Diri",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Integritas Diri pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-integritas-d-10-509",
    "number": 509,
    "sectionNumber": 10,
    "subtest": "TKP",
    "topic": "Integritas Diri",
    "section": "BAB 3: TKP - Integritas Diri",
    "question": "Saya sering mengingatkan bawahan saya untuk tidak melakukan kekeliruan pekerjaan kantor,...",
    "options": [
      {
        "label": "A",
        "text": "Saya pun tidak boleh melakukan kekeliruan tersebut",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Karena saya atasannya, peraturan tersebut tidak berlaku bagi saya sendiri",
        "weight": 4
      },
      {
        "label": "C",
        "text": "Saya sesekali melakukan kekeliruan tersebut",
        "weight": 3
      },
      {
        "label": "D",
        "text": "Peraturan tersebut khusus untuk pegawai setingkat dia",
        "weight": 2
      },
      {
        "label": "E",
        "text": "Lebih baik saya tidak melakukan kekeliruan tersebut",
        "weight": 1
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Integritas Diri pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Integritas Diri",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Integritas Diri pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-integritas-d-11-510",
    "number": 510,
    "sectionNumber": 11,
    "subtest": "TKP",
    "topic": "Integritas Diri",
    "section": "BAB 3: TKP - Integritas Diri",
    "question": "Ketika di kantor, saya tiba-tiba ingin mencetak 3 lembar data-data pribadi, yang tidak ada hubungannya dengan pekerjaan,...",
    "options": [
      {
        "label": "A",
        "text": "Maka saya langsung saja mencetak di kantor",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Saya mencetak di kantor namun dengan memakai kertas saya sendiri",
        "weight": 3
      },
      {
        "label": "C",
        "text": "Saya mencetak di kantor namun menunggu setelah jam kerja selesai",
        "weight": 4
      },
      {
        "label": "D",
        "text": "Saya mencetak di rumah saja memakai printer sendiri",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Saya mencetak di kantor pada saat printer tidak dipakai",
        "weight": 4
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Integritas Diri pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Integritas Diri",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Integritas Diri pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-integritas-d-12-511",
    "number": 511,
    "sectionNumber": 12,
    "subtest": "TKP",
    "topic": "Integritas Diri",
    "section": "BAB 3: TKP - Integritas Diri",
    "question": "Ketika banyak pegawai di kantor saya tidak mematuhi peraturan tentang larangan penggunaan fasilitas internet kantor untuk keperluan pribadi, pendapat saya...",
    "options": [
      {
        "label": "A",
        "text": "Saya pun tidak akan mematuhi peraturan yang sangat sulit untuk dipatuhi itu",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Jika hanya saya yang mematuhi peraturan tersebut, maka percuma saja",
        "weight": 3
      },
      {
        "label": "C",
        "text": "Saya akan terus mematuhi peraturan tersebut meskipun sebagian besar melanggarnya",
        "weight": 4
      },
      {
        "label": "D",
        "text": "Saya mematuhi peraturan tersebut dan berusaha mengajak pegawai lain untuk turut mematuhinya",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Sebaiknya peraturan yang sulit seperti itu harus diubah",
        "weight": 4
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Integritas Diri pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Integritas Diri",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Integritas Diri pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-semangat-ber-1-512",
    "number": 512,
    "sectionNumber": 1,
    "subtest": "TKP",
    "topic": "Semangat Berprestasi",
    "section": "BAB 3: TKP - Semangat Berprestasi",
    "question": "Atasan Anda menetapkan target tugas harus selesai pada deadline 27 bulan ini, maka...",
    "options": [
      {
        "label": "A",
        "text": "Saya akan selesaikan tepat pada tanggal 27",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Kalau tugas lain menumpuk, saya akan minta izin untuk menyelesaikan barang satu atau dua hari sesudah deadline",
        "weight": 4
      },
      {
        "label": "C",
        "text": "Saya mencoba menyelesaikan tanggal 26 jika memungkinkan",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Saya meminta tolong rekan lain agar tidak terlambat deadline",
        "weight": 4
      },
      {
        "label": "E",
        "text": "Saya menegosiasikan deadline yang ditetapkan atasan tersebut dengan baik-baik agar tidak terlalu memberatkan",
        "weight": 3
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Semangat Berprestasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Semangat Berprestasi",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Semangat Berprestasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-semangat-ber-2-513",
    "number": 513,
    "sectionNumber": 2,
    "subtest": "TKP",
    "topic": "Semangat Berprestasi",
    "section": "BAB 3: TKP - Semangat Berprestasi",
    "question": "Bulan depan ada kesempatan untuk ikut kompetisi dalam bidang yang saya senangi, maka saya...",
    "options": [
      {
        "label": "A",
        "text": "Tidak ikut kompetisi",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Mempersiapkan diri guna memenangkan persaingan",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Ikut jika ada teman yang menemani",
        "weight": 4
      },
      {
        "label": "D",
        "text": "Pasrah pada hasil yang akan didapat",
        "weight": 3
      },
      {
        "label": "E",
        "text": "Ikut sekadar mencari pengalaman",
        "weight": 2
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Semangat Berprestasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Semangat Berprestasi",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Semangat Berprestasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-semangat-ber-3-514",
    "number": 514,
    "sectionNumber": 3,
    "subtest": "TKP",
    "topic": "Semangat Berprestasi",
    "section": "BAB 3: TKP - Semangat Berprestasi",
    "question": "Ketika proposal proyek inovasi saya ditolak oleh tim penilai internal kantor, reaksi saya...",
    "options": [
      {
        "label": "A",
        "text": "Menganggap tim penilai tidak adil",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Menghentikan ide tersebut dan tidak mau mengajukan lagi",
        "weight": 3
      },
      {
        "label": "C",
        "text": "Kecewa dan mogok bekerja beberapa hari",
        "weight": 4
      },
      {
        "label": "D",
        "text": "Melakukan introspeksi dan memperbaiki kekurangan penyebab kegagalan",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Menyalahkan anggota tim saya",
        "weight": 4
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Semangat Berprestasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Semangat Berprestasi",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Semangat Berprestasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-semangat-ber-4-515",
    "number": 515,
    "sectionNumber": 4,
    "subtest": "TKP",
    "topic": "Semangat Berprestasi",
    "section": "BAB 3: TKP - Semangat Berprestasi",
    "question": "Untuk meningkatkan volume kerja dan kepuasan masyarakat terhadap layanan publik, inisiatif saya adalah...",
    "options": [
      {
        "label": "A",
        "text": "Saya mengusulkan kepada atasan untuk mengoptimalkan perdagangan produk-produk tersebut karena memiliki keunggulan harga murah dan ketersediaan barang",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Menunggu arahan resmi pimpinan baru bertindak",
        "weight": 4
      },
      {
        "label": "C",
        "text": "Mengerjakan seperti tahun-tahun sebelumnya tanpa perubahan",
        "weight": 3
      },
      {
        "label": "D",
        "text": "Meminta penambahan anggaran besar terlebih dahulu",
        "weight": 2
      },
      {
        "label": "E",
        "text": "Menyalin program kantor instansi tetangga",
        "weight": 1
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Semangat Berprestasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Semangat Berprestasi",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Semangat Berprestasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-semangat-ber-5-516",
    "number": 516,
    "sectionNumber": 5,
    "subtest": "TKP",
    "topic": "Semangat Berprestasi",
    "section": "BAB 3: TKP - Semangat Berprestasi",
    "question": "Dalam menjalankan tugas-tugas rutin harian di kantor, prinsip saya adalah...",
    "options": [
      {
        "label": "A",
        "text": "Yang penting jam kerja terpenuhi dan tidak dimarahi atasan",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Melakukan pekerjaan yang terbaik dengan standar kinerja yang tinggi",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Bekerja cepat agar lekas bisa santai",
        "weight": 4
      },
      {
        "label": "D",
        "text": "Mengikuti ritme kerja rekan paling lambat",
        "weight": 3
      },
      {
        "label": "E",
        "text": "Selesai asal-asalan tidak masalah",
        "weight": 2
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Semangat Berprestasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Semangat Berprestasi",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Semangat Berprestasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-semangat-ber-6-517",
    "number": 517,
    "sectionNumber": 6,
    "subtest": "TKP",
    "topic": "Semangat Berprestasi",
    "section": "BAB 3: TKP - Semangat Berprestasi",
    "question": "Bagi saya, kedisiplinan dan kerja keras dalam bekerja merupakan...",
    "options": [
      {
        "label": "A",
        "text": "Bekerja dengan disiplin dan selalu berusaha yang terbaik",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Beban yang memberatkan hidup",
        "weight": 4
      },
      {
        "label": "C",
        "text": "Kewajiban formal demi presensi",
        "weight": 3
      },
      {
        "label": "D",
        "text": "Sesuatu yang hanya dituntut pimpinan",
        "weight": 2
      },
      {
        "label": "E",
        "text": "Dilakukan jika ada penilaian saja",
        "weight": 1
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Semangat Berprestasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Semangat Berprestasi",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Semangat Berprestasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-semangat-ber-7-518",
    "number": 518,
    "sectionNumber": 7,
    "subtest": "TKP",
    "topic": "Semangat Berprestasi",
    "section": "BAB 3: TKP - Semangat Berprestasi",
    "question": "Saya ditugaskan memimpin proyek percontohan yang memiliki tantangan berat dan risiko tinggi, maka sikap saya...",
    "options": [
      {
        "label": "A",
        "text": "Menolak tugas tersebut karena takut gagal",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Menerima tawaran tersebut dengan konsekuensi mengikutkan keluarga yang merupakan tanggung jawab saya",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Mengalihkan tanggung jawab kepada rekan yang lebih senior",
        "weight": 4
      },
      {
        "label": "D",
        "text": "Meminta jaminan tidak akan disalahkan jika proyek gagal",
        "weight": 3
      },
      {
        "label": "E",
        "text": "Mengerjakan seadanya",
        "weight": 2
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Semangat Berprestasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Semangat Berprestasi",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Semangat Berprestasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-semangat-ber-8-519",
    "number": 519,
    "sectionNumber": 8,
    "subtest": "TKP",
    "topic": "Semangat Berprestasi",
    "section": "BAB 3: TKP - Semangat Berprestasi",
    "question": "Ketika rekan satu tim saya berhasil mencapai prestasi yang jauh melampaui saya, maka saya...",
    "options": [
      {
        "label": "A",
        "text": "Merasa iri dan mencari kelemahannya",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Pura-pura tidak tahu prestasinya",
        "weight": 4
      },
      {
        "label": "C",
        "text": "Tetap memberikan dukungan dengan penuh semangat",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Menjauh dari pergaulan tim",
        "weight": 4
      },
      {
        "label": "E",
        "text": "Menganggap ia hanya beruntung",
        "weight": 3
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Semangat Berprestasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Semangat Berprestasi",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Semangat Berprestasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-semangat-ber-9-520",
    "number": 520,
    "sectionNumber": 9,
    "subtest": "TKP",
    "topic": "Semangat Berprestasi",
    "section": "BAB 3: TKP - Semangat Berprestasi",
    "question": "Setelah mengalami kegagalan berulang kali dalam mencapai target kinerja individu,...",
    "options": [
      {
        "label": "A",
        "text": "Saya merasa putus asa dan ingin menyerah",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Justru meningkatkan ketangguhan saya untuk mencoba lagi dengan lebih baik",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Menyalahkan kondisi fasilitas kantor yang minim",
        "weight": 4
      },
      {
        "label": "D",
        "text": "Menurunkan target agar mudah tercapai",
        "weight": 3
      },
      {
        "label": "E",
        "text": "Meminta atasan tidak memberi target berat lagi",
        "weight": 2
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Semangat Berprestasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Semangat Berprestasi",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Semangat Berprestasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-semangat-ber-10-521",
    "number": 521,
    "sectionNumber": 10,
    "subtest": "TKP",
    "topic": "Semangat Berprestasi",
    "section": "BAB 3: TKP - Semangat Berprestasi",
    "question": "Melihat orang-orang sukses dalam karier dan kehidupan, pandangan saya terhadap mereka adalah...",
    "options": [
      {
        "label": "A",
        "text": "Mereka pasti memiliki koneksi orang dalam",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Mereka berusaha keras dalam hidupnya untuk sukses",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Mereka bernasib sangat mujur",
        "weight": 4
      },
      {
        "label": "D",
        "text": "Takdir mereka memang sudah digariskan demikian",
        "weight": 3
      },
      {
        "label": "E",
        "text": "Sukses hanya untuk segelintir orang",
        "weight": 2
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Semangat Berprestasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Semangat Berprestasi",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Semangat Berprestasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-semangat-ber-11-522",
    "number": 522,
    "sectionNumber": 11,
    "subtest": "TKP",
    "topic": "Semangat Berprestasi",
    "section": "BAB 3: TKP - Semangat Berprestasi",
    "question": "Setiap bangun tidur di pagi hari untuk bersiap berangkat ke kantor, perasaan saya...",
    "options": [
      {
        "label": "A",
        "text": "Malas dan ingin libur panjang",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Bersemangat untuk melaksanakan aktivitas sehari-hari",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Pusing memikirkan suasana kantor yang kurang nyaman",
        "weight": 4
      },
      {
        "label": "D",
        "text": "Khawatir atasan akan marah lagi hari ini",
        "weight": 3
      },
      {
        "label": "E",
        "text": "Berharap semoga hari ini hari baik saya",
        "weight": 2
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Semangat Berprestasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Semangat Berprestasi",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Semangat Berprestasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-semangat-ber-12-523",
    "number": 523,
    "sectionNumber": 12,
    "subtest": "TKP",
    "topic": "Semangat Berprestasi",
    "section": "BAB 3: TKP - Semangat Berprestasi",
    "question": "Saya akan turut memberikan kontribusi terhadap pembangunan nusa dan bangsa Indonesia...",
    "options": [
      {
        "label": "A",
        "text": "Jika saya berkarya sebagai Pegawai Negeri Sipil saja",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Di mana pun saya berkarya, saya akan turut memberikan kontribusi terhadap pembangunan bangsa",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Ketika saya menjadi seorang birokrat tingkat atas",
        "weight": 4
      },
      {
        "label": "D",
        "text": "Ketika saya menjabat menjadi anggota Dewan Perwakilan Rakyat, baik tingkat pusat maupun daerah",
        "weight": 3
      },
      {
        "label": "E",
        "text": "Di mana pun saya berkarya, saya akan turut memberikan kontribusi terhadap pembangunan bangsa dengan syarat didukung oleh pemerintah",
        "weight": 2
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Semangat Berprestasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Semangat Berprestasi",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Semangat Berprestasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-semangat-ber-13-524",
    "number": 524,
    "sectionNumber": 13,
    "subtest": "TKP",
    "topic": "Semangat Berprestasi",
    "section": "BAB 3: TKP - Semangat Berprestasi",
    "question": "Setelah mendapat penghargaan sebagai pegawai paling berprestasi tahun ini, saya...",
    "options": [
      {
        "label": "A",
        "text": "Puas dengan penghargaan tersebut",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Merasa tidak percaya bila saya mendapat penghargaan tersebut",
        "weight": 2
      },
      {
        "label": "C",
        "text": "Memberitahukan kepada seluruh keluarga berita bahagia ini",
        "weight": 3
      },
      {
        "label": "D",
        "text": "Saya bertanya-tanya mungkinkah tahun depan akan mendapatkannya lagi?",
        "weight": 4
      },
      {
        "label": "E",
        "text": "Saya senang dan berupaya untuk lebih berprestasi lagi",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Semangat Berprestasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Semangat Berprestasi",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Semangat Berprestasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-semangat-ber-14-525",
    "number": 525,
    "sectionNumber": 14,
    "subtest": "TKP",
    "topic": "Semangat Berprestasi",
    "section": "BAB 3: TKP - Semangat Berprestasi",
    "question": "Instansi kantor Anda mengadakan training yang sangat bermanfaat bagi peningkatan kemampuan Anda, namun training tersebut diadakan pada hari Sabtu dan Minggu.",
    "options": [
      {
        "label": "A",
        "text": "Lebih baik saya mengikuti training yang diadakan bukan pada hari libur",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Hari libur Sabtu dan Minggu adalah hak pegawai untuk libur dari urusan pekerjaan dan yang berhubungan dengannya",
        "weight": 4
      },
      {
        "label": "C",
        "text": "Saya bersedia mengorbankan dua hari libur tersebut untuk mengikuti training",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Saya bersedia mengikuti training namun hanya hari Sabtu saja",
        "weight": 4
      },
      {
        "label": "E",
        "text": "Saya menyarankan pegawai lain yang masih lajang saja untuk mengikuti training tersebut.",
        "weight": 3
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Semangat Berprestasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Semangat Berprestasi",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Semangat Berprestasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-orientasi-pa-1-526",
    "number": 526,
    "sectionNumber": 1,
    "subtest": "TKP",
    "topic": "Orientasi pada Pelayanan",
    "section": "BAB 3: TKP - Orientasi Pelayanan",
    "question": "Setiap hari, saya masuk kantor paling cepat dibandingkan pegawai lainnya. Yang saya lakukan setelah tiba adalah...",
    "options": [
      {
        "label": "A",
        "text": "Masuk ke ruangan dan membaca koran",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Santai di luar gedung kantor untuk menikmati udara pagi",
        "weight": 3
      },
      {
        "label": "C",
        "text": "Masuk ke ruangan dan mengobrol dengan rekan sejawat",
        "weight": 4
      },
      {
        "label": "D",
        "text": "Masuk ke ruangan dan membuat rencana kerja",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Masuk ke ruangan dan memulai pekerjaan yang tertunda kemarin",
        "weight": 4
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Orientasi pada Pelayanan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Orientasi pada Pelayanan",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Orientasi pada Pelayanan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-orientasi-pa-2-527",
    "number": 527,
    "sectionNumber": 2,
    "subtest": "TKP",
    "topic": "Orientasi pada Pelayanan",
    "section": "BAB 3: TKP - Orientasi Pelayanan",
    "question": "Saya diminta untuk lembur kerja sedangkan saya sudah berjanji kepada anak saya untuk mengantarnya ke pesta ulang tahun temannya. Sikap saya...",
    "options": [
      {
        "label": "A",
        "text": "Pulang dengan diam-diam tanpa sepengetahuan pimpinan",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Berpura-pura sakit agar dapat diizinkan untuk segera pulang",
        "weight": 2
      },
      {
        "label": "C",
        "text": "Menghubungi anak saya dengan menjelaskan agar naik taksi saja",
        "weight": 3
      },
      {
        "label": "D",
        "text": "Bekerja lembur, karena yakin anak saya pasti memaklumi",
        "weight": 4
      },
      {
        "label": "E",
        "text": "Meminta izin pimpinan mengantar anak saya kemudian kembali ke kantor untuk bekerja lembur",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Orientasi pada Pelayanan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Orientasi pada Pelayanan",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Orientasi pada Pelayanan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-orientasi-pa-3-528",
    "number": 528,
    "sectionNumber": 3,
    "subtest": "TKP",
    "topic": "Orientasi pada Pelayanan",
    "section": "BAB 3: TKP - Orientasi Pelayanan",
    "question": "Jika saya memiliki bawahan yang kompetensinya rendah, maka...",
    "options": [
      {
        "label": "A",
        "text": "Saya menuntutnya untuk meningkatkan kemampuannya",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Saya menegaskan bila dia tidak meningkatkan kemampuannya, maka saya tidak segan untuk memberhentikannya",
        "weight": 2
      },
      {
        "label": "C",
        "text": "Saya akan memberhentikannya dengan segera",
        "weight": 3
      },
      {
        "label": "D",
        "text": "Saya meminta atasan untuk memindahkannya ke unit lain",
        "weight": 4
      },
      {
        "label": "E",
        "text": "Saya membimbingnya dan memintanya untuk meningkatkan kemampuannya",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Orientasi pada Pelayanan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Orientasi pada Pelayanan",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Orientasi pada Pelayanan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-orientasi-pa-4-529",
    "number": 529,
    "sectionNumber": 4,
    "subtest": "TKP",
    "topic": "Orientasi pada Pelayanan",
    "section": "BAB 3: TKP - Orientasi Pelayanan",
    "question": "Seluruh pekerjaan telah selesai saya kerjakan namun jam kerja hari ini masih tersisa sekitar dua jam lebih.",
    "options": [
      {
        "label": "A",
        "text": "Mumpung masih di kantor dengan fasilitas internet, maka saya pergunakan untuk mengakses situs jaringan sosial facebook",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Setelah lelah bekerja hari ini, saya rasa tidak ada salahnya saya mengobrol dengan rekan-rekan kerja lain untuk sekadar mengisi waktu",
        "weight": 2
      },
      {
        "label": "C",
        "text": "Saya lebih suka membaca tabloid infotainment",
        "weight": 3
      },
      {
        "label": "D",
        "text": "Saya pergunakan chatting dengan kawan lama",
        "weight": 4
      },
      {
        "label": "E",
        "text": "Saya pergunakan untuk membaca buku-buku pengembangan diri",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Orientasi pada Pelayanan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Orientasi pada Pelayanan",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Orientasi pada Pelayanan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-orientasi-pa-5-530",
    "number": 530,
    "sectionNumber": 5,
    "subtest": "TKP",
    "topic": "Orientasi pada Pelayanan",
    "section": "BAB 3: TKP - Orientasi Pelayanan",
    "question": "Menurut rekan-rekan saya, saya ini adalah orang yang...",
    "options": [
      {
        "label": "A",
        "text": "Tidak memiliki ketekunan dalam pekerjaan rutin",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Memiliki ketekunan rendah",
        "weight": 2
      },
      {
        "label": "C",
        "text": "Terkadang tekun",
        "weight": 3
      },
      {
        "label": "D",
        "text": "Terkadang mudah jengkel dan kurang tekun mengerjakan sesuatu",
        "weight": 4
      },
      {
        "label": "E",
        "text": "Cukup tekun",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Orientasi pada Pelayanan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Orientasi pada Pelayanan",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Orientasi pada Pelayanan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-orientasi-pa-6-531",
    "number": 531,
    "sectionNumber": 6,
    "subtest": "TKP",
    "topic": "Orientasi pada Pelayanan",
    "section": "BAB 3: TKP - Orientasi Pelayanan",
    "question": "Setelah menyelesaikan pekerjaan tertentu, saya...",
    "options": [
      {
        "label": "A",
        "text": "Langsung melakukan aktivitas lain",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Istirahat sejenak",
        "weight": 2
      },
      {
        "label": "C",
        "text": "Mengakses situs jejaring sosial semacam facebook untuk mengetahui kabar terbaru dari kerabat dan kawan saya",
        "weight": 3
      },
      {
        "label": "D",
        "text": "Membaca koran",
        "weight": 4
      },
      {
        "label": "E",
        "text": "Meneliti pekerjaan tersebut apakah masih ada kekeliruan, lalu melakukan aktivitas lain",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Orientasi pada Pelayanan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Orientasi pada Pelayanan",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Orientasi pada Pelayanan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-orientasi-pa-7-532",
    "number": 532,
    "sectionNumber": 7,
    "subtest": "TKP",
    "topic": "Orientasi pada Pelayanan",
    "section": "BAB 3: TKP - Orientasi Pelayanan",
    "question": "Anda adalah seorang anggota unit biasa. Saat ini, unit Anda dihadapkan pada situasi rumit yang membutuhkan pengambilan keputusan saat ini juga dari pimpinan unit, padahal pimpinan unit baru tiba di kantor empat jam lagi. Sikap Anda adalah...",
    "options": [
      {
        "label": "A",
        "text": "Tetap menunggu pimpinan unit untuk datang",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Meminta rekan lain saja yang mengambil keputusan",
        "weight": 2
      },
      {
        "label": "C",
        "text": "Bagaimanapun juga, saya tidak bersedia mengambil keputusan karena hal itu berisiko tinggi bagi karier saya",
        "weight": 3
      },
      {
        "label": "D",
        "text": "Saya akan mengambil keputusan untuk menyelamatkan kondisi rumit tersebut",
        "weight": 4
      },
      {
        "label": "E",
        "text": "Saya menelepon dulu pimpinan lalu mengambil keputusan sesuai arahan pimpinan dan berdasarkan kondisi saat itu",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Orientasi pada Pelayanan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Orientasi pada Pelayanan",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Orientasi pada Pelayanan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-kemampuan-be-1-533",
    "number": 533,
    "sectionNumber": 1,
    "subtest": "TKP",
    "topic": "Kemampuan Beradaptasi",
    "section": "BAB 3: TKP - Adaptasi",
    "question": "Di lingkungan kerja yang baru,...",
    "options": [
      {
        "label": "A",
        "text": "Saya perlu waktu untuk mengenal rekan-rekan kerja",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Saya menunggu disapa terlebih dahulu",
        "weight": 4
      },
      {
        "label": "C",
        "text": "Saya langsung mampu akrab dengan rekan kerja",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Saya merasa canggung dan menyendiri",
        "weight": 4
      },
      {
        "label": "E",
        "text": "Saya hanya bergaul dengan yang satu almamater",
        "weight": 3
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Kemampuan Beradaptasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Kemampuan Beradaptasi",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Kemampuan Beradaptasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-kemampuan-be-2-534",
    "number": 534,
    "sectionNumber": 2,
    "subtest": "TKP",
    "topic": "Kemampuan Beradaptasi",
    "section": "BAB 3: TKP - Adaptasi",
    "question": "Ketika dimutasi ke unit kerja baru dengan sistem kerja dan aplikasi komputer yang berbeda, saya...",
    "options": [
      {
        "label": "A",
        "text": "Mengeluh karena harus belajar dari nol",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Meminta dipindahkan kembali ke unit lama",
        "weight": 3
      },
      {
        "label": "C",
        "text": "Mengerjakan tugas dengan cara lama",
        "weight": 4
      },
      {
        "label": "D",
        "text": "Berusaha mempelajari dan memahami mekanisme kerja unit melalui rekan sejawat",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Menunggu pelatihan resmi",
        "weight": 4
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Kemampuan Beradaptasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Kemampuan Beradaptasi",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Kemampuan Beradaptasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-kemampuan-be-3-535",
    "number": 535,
    "sectionNumber": 3,
    "subtest": "TKP",
    "topic": "Kemampuan Beradaptasi",
    "section": "BAB 3: TKP - Adaptasi",
    "question": "Bagaimana tanggapan Anda mengenai diterapkannya metode kerja baru di instansi Anda?",
    "options": [
      {
        "label": "A",
        "text": "Menolak karena sudah terbiasa dengan metode lama",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Ragu apakah metode baru bisa efektif",
        "weight": 2
      },
      {
        "label": "C",
        "text": "Mengikuti secara pasif",
        "weight": 3
      },
      {
        "label": "D",
        "text": "Menunggu orang lain memulainya",
        "weight": 4
      },
      {
        "label": "E",
        "text": "Keberhasilan pekerjaan tergantung jenis perubahan, ide, dan cara-cara baru tersebut",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Kemampuan Beradaptasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Kemampuan Beradaptasi",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Kemampuan Beradaptasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-kemampuan-be-4-536",
    "number": 536,
    "sectionNumber": 4,
    "subtest": "TKP",
    "topic": "Kemampuan Beradaptasi",
    "section": "BAB 3: TKP - Adaptasi",
    "question": "Instansi Anda baru saja dipimpin oleh pejabat baru yang memiliki gaya kepemimpinan tegas dan berbeda dari pejabat lama, maka...",
    "options": [
      {
        "label": "A",
        "text": "Mengkritik gaya kepemimpinannya di belakang",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Menghindar agar tidak sering berinteraksi",
        "weight": 3
      },
      {
        "label": "C",
        "text": "Mengabaikan kebijakan barunya",
        "weight": 4
      },
      {
        "label": "D",
        "text": "Berusaha mengenal pribadi pimpinan baru",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Menghasut rekan lain untuk menolak",
        "weight": 4
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Kemampuan Beradaptasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Kemampuan Beradaptasi",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Kemampuan Beradaptasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-kemampuan-be-5-537",
    "number": 537,
    "sectionNumber": 5,
    "subtest": "TKP",
    "topic": "Kemampuan Beradaptasi",
    "section": "BAB 3: TKP - Adaptasi",
    "question": "Dalam diklat prajabatan, panitia menentukan teman sekamar yang berasal dari suku dan latar belakang budaya yang sangat berbeda dengan Anda. Sikap Anda...",
    "options": [
      {
        "label": "A",
        "text": "Meminta panitia menukar kamar",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Menjaga jarak dan jarang berbicara",
        "weight": 3
      },
      {
        "label": "C",
        "text": "Mengatur kamar sesuai kebiasaan sendiri tanpa peduli teman",
        "weight": 4
      },
      {
        "label": "D",
        "text": "Menerima aturan panitia dan berusaha mengenal dan memahami teman sekamar",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Tidur di kamar peserta lain yang satu daerah",
        "weight": 4
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Kemampuan Beradaptasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Kemampuan Beradaptasi",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Kemampuan Beradaptasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-kemampuan-be-6-538",
    "number": 538,
    "sectionNumber": 6,
    "subtest": "TKP",
    "topic": "Kemampuan Beradaptasi",
    "section": "BAB 3: TKP - Adaptasi",
    "question": "Karena ruang kantor sempit, maka penambahan sekat untuk karyawan baru terpaksa mempersempit seluruh sekat yang sudah ada, termasuk sekat saya.",
    "options": [
      {
        "label": "A",
        "text": "Saya perlu waktu beberapa bulan untuk penyesuaian diri terhadap sempitnya sekat saya saat ini.",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Seharusnya tak perlu ada karyawan baru, karena hanya mempersempit ruang sekat yang sudah sempit.",
        "weight": 3
      },
      {
        "label": "C",
        "text": "Apa mau dikata, saya harus menerima kondisi ini",
        "weight": 4
      },
      {
        "label": "D",
        "text": "Saya menerima perubahan ini",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Saya mengajak rekan kerja lain untuk protes dan berdemo kepada atasan",
        "weight": 4
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Kemampuan Beradaptasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Kemampuan Beradaptasi",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Kemampuan Beradaptasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-kemampuan-be-7-539",
    "number": 539,
    "sectionNumber": 7,
    "subtest": "TKP",
    "topic": "Kemampuan Beradaptasi",
    "section": "BAB 3: TKP - Adaptasi",
    "question": "Jika rencana saya melakukan inovasi pekerjaan ditentang oleh rekan kerja saya, maka...",
    "options": [
      {
        "label": "A",
        "text": "Saya merasa kecewa",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Saya marah, karena bagaimanapun inovasi tersebut untuk kebaikan bersama",
        "weight": 3
      },
      {
        "label": "C",
        "text": "Saya sedih karena inovasi tersebut terhambat",
        "weight": 4
      },
      {
        "label": "D",
        "text": "Saya meminta penjelasan dari rekan tersebut dan mencari solusi terbaik",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Saya berani berdebat dengan rekan tersebut karena saya yakin bahwa rencana inovasi itu membawa angin perubahan yang positif",
        "weight": 4
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Kemampuan Beradaptasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Kemampuan Beradaptasi",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Kemampuan Beradaptasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-kemampuan-be-8-540",
    "number": 540,
    "sectionNumber": 8,
    "subtest": "TKP",
    "topic": "Kemampuan Beradaptasi",
    "section": "BAB 3: TKP - Adaptasi",
    "question": "Prediksi pengamat ekonomi bahwa bulan depan akan terjadi inflasi besar di Indonesia membuat saya,...",
    "options": [
      {
        "label": "A",
        "text": "Susah tidur",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Depresi berat, karena inflasi berarti harga barang naik",
        "weight": 4
      },
      {
        "label": "C",
        "text": "Mengambil langkah hati-hati dalam membelanjakan uang",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Biarlah yang akan terjadi terjadilah",
        "weight": 4
      },
      {
        "label": "E",
        "text": "Tidak percaya dengan prediksi yang menyusahkan itu",
        "weight": 3
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Kemampuan Beradaptasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Kemampuan Beradaptasi",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Kemampuan Beradaptasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-kemampuan-be-9-541",
    "number": 541,
    "sectionNumber": 9,
    "subtest": "TKP",
    "topic": "Kemampuan Beradaptasi",
    "section": "BAB 3: TKP - Adaptasi",
    "question": "Bila ada rekan kerja yang salah memanggil nama saya,...",
    "options": [
      {
        "label": "A",
        "text": "Saya sedikit tersinggung, karena nama adalah kehormatan seseorang",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Saya tak boleh tersinggung",
        "weight": 4
      },
      {
        "label": "C",
        "text": "Saya mengingatkannya",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Saya mengingatkannya dengan keras agar tidak diulang",
        "weight": 4
      },
      {
        "label": "E",
        "text": "Itu tidak menjadi masalah",
        "weight": 3
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Kemampuan Beradaptasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Kemampuan Beradaptasi",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Kemampuan Beradaptasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-kemampuan-be-10-542",
    "number": 542,
    "sectionNumber": 10,
    "subtest": "TKP",
    "topic": "Kemampuan Beradaptasi",
    "section": "BAB 3: TKP - Adaptasi",
    "question": "Rekan kerja saya kali ini lupa belum mengembalikan pulpen yang dipinjamnya.",
    "options": [
      {
        "label": "A",
        "text": "Saya akan menegurnya dengan keras agar tidak terulang lagi",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Saya membiarkannya terlebih dulu sebab ini yang pertama kalinya dia lupa",
        "weight": 3
      },
      {
        "label": "C",
        "text": "Saya mengikhlaskan pulpen tersebut, toh harganya murah",
        "weight": 4
      },
      {
        "label": "D",
        "text": "Saya mengingatkannya",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Saya menyindirnya agar ingat kelalaiannya",
        "weight": 4
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Kemampuan Beradaptasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Kemampuan Beradaptasi",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Kemampuan Beradaptasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-kemampuan-me-1-543",
    "number": 543,
    "sectionNumber": 1,
    "subtest": "TKP",
    "topic": "Kemampuan Mengendalikan Diri",
    "section": "BAB 3: TKP - Kendali Diri",
    "question": "Jika saya sedang marah kepada orang lain,...",
    "options": [
      {
        "label": "A",
        "text": "Saya susah memberitahukannya",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Saya marah dengan diam mengacuhkannya",
        "weight": 4
      },
      {
        "label": "C",
        "text": "Saya memberitahukan kesalahannya",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Saya tampar wajahnya",
        "weight": 4
      },
      {
        "label": "E",
        "text": "Kalau memang keterlaluan baru saya tampar wajahnya",
        "weight": 3
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Kemampuan Mengendalikan Diri pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Kemampuan Mengendalikan Diri",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Kemampuan Mengendalikan Diri pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-kemampuan-me-2-544",
    "number": 544,
    "sectionNumber": 2,
    "subtest": "TKP",
    "topic": "Kemampuan Mengendalikan Diri",
    "section": "BAB 3: TKP - Kendali Diri",
    "question": "Dibandingkan dengan rekan-rekan kerja saya yang lain, gaya kemarahan saya adalah...",
    "options": [
      {
        "label": "A",
        "text": "Saya sering marah seperti lazimnya rekan lain",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Kemarahan saya lebih dahsyat dari rekan lain",
        "weight": 3
      },
      {
        "label": "C",
        "text": "Saya tidak pernah marah",
        "weight": 4
      },
      {
        "label": "D",
        "text": "Saya marah jika memang diperlukan untuk perbaikan kondisi agar lebih baik",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Saya cenderung lebih pemarah dari rekan lain",
        "weight": 4
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Kemampuan Mengendalikan Diri pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Kemampuan Mengendalikan Diri",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Kemampuan Mengendalikan Diri pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-kemampuan-me-3-545",
    "number": 545,
    "sectionNumber": 3,
    "subtest": "TKP",
    "topic": "Kemampuan Mengendalikan Diri",
    "section": "BAB 3: TKP - Kendali Diri",
    "question": "Apa pendapat Anda tentang marah?",
    "options": [
      {
        "label": "A",
        "text": "Marah itu buruk",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Marah itu buruk sekali",
        "weight": 3
      },
      {
        "label": "C",
        "text": "Marah itu tidak baik",
        "weight": 4
      },
      {
        "label": "D",
        "text": "Marah itu bisa baik bisa buruk",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Marah itu tidak diperlukan",
        "weight": 4
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Kemampuan Mengendalikan Diri pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Kemampuan Mengendalikan Diri",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Kemampuan Mengendalikan Diri pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-kemampuan-me-4-546",
    "number": 546,
    "sectionNumber": 4,
    "subtest": "TKP",
    "topic": "Kemampuan Mengendalikan Diri",
    "section": "BAB 3: TKP - Kendali Diri",
    "question": "Pendapat saya tentang kesabaran,...",
    "options": [
      {
        "label": "A",
        "text": "Sabar itu memang mudah diucapkan namun sulit dilakukan",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Bersabar adalah hal paling sulit dalam hidup saya",
        "weight": 4
      },
      {
        "label": "C",
        "text": "Saya terus berusaha menjadi lebih sabar",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Sabar itu ada batasnya",
        "weight": 4
      },
      {
        "label": "E",
        "text": "Mustahil ada orang yang selalu bisa bersabar terhadap semua kasus kehidupan",
        "weight": 3
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Kemampuan Mengendalikan Diri pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Kemampuan Mengendalikan Diri",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Kemampuan Mengendalikan Diri pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-kemampuan-me-5-547",
    "number": 547,
    "sectionNumber": 5,
    "subtest": "TKP",
    "topic": "Kemampuan Mengendalikan Diri",
    "section": "BAB 3: TKP - Kendali Diri",
    "question": "Menurut rekan-rekan saya, kesabaran saya...",
    "options": [
      {
        "label": "A",
        "text": "Rendah sekali",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Sedang",
        "weight": 2
      },
      {
        "label": "C",
        "text": "Rendah",
        "weight": 3
      },
      {
        "label": "D",
        "text": "Terkadang sabar terkadang tidak",
        "weight": 4
      },
      {
        "label": "E",
        "text": "Cukup tinggi",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Kemampuan Mengendalikan Diri pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Kemampuan Mengendalikan Diri",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Kemampuan Mengendalikan Diri pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-kemampuan-be-1-548",
    "number": 548,
    "sectionNumber": 1,
    "subtest": "TKP",
    "topic": "Kemampuan Bekerja Mandiri dan Tuntas",
    "section": "BAB 3: TKP - Mandiri & Tuntas",
    "question": "Menghadapi masalah yang pelik, saya...",
    "options": [
      {
        "label": "A",
        "text": "Saya merasa pesimis mampu mengatasinya",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Harus ada yang membantu saya menghadapinya",
        "weight": 4
      },
      {
        "label": "C",
        "text": "Saya akan berusaha sekuat mungkin memecahkannya",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Tidak adil bila saya harus menyelesaikannya sendiri",
        "weight": 4
      },
      {
        "label": "E",
        "text": "Saya bertanya-tanya mungkinkah saya mampu mengatasinya",
        "weight": 3
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Kemampuan Bekerja Mandiri dan Tuntas pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Kemampuan Bekerja Mandiri dan Tuntas",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Kemampuan Bekerja Mandiri dan Tuntas pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-kemampuan-be-2-549",
    "number": 549,
    "sectionNumber": 2,
    "subtest": "TKP",
    "topic": "Kemampuan Bekerja Mandiri dan Tuntas",
    "section": "BAB 3: TKP - Mandiri & Tuntas",
    "question": "Saya ditugaskan di front office untuk melayani tamu pimpinan. Pada saat pimpinan saya tidak berada di tempat dan ada tamu pimpinan yang memerlukan keputusan segera, sedangkan atasan tidak dapat dihubungi, maka sikap saya adalah...",
    "options": [
      {
        "label": "A",
        "text": "Mengambil keputusan meskipun tanpa petunjuk atasan selama tidak bertentangan dengan kebijakan umum pimpinan",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Tidak berani mengambil keputusan tanpa petunjuk atasan saya",
        "weight": 4
      },
      {
        "label": "C",
        "text": "Ragu-ragu dalam mengambil keputusan tanpa petunjuk atasan saya",
        "weight": 3
      },
      {
        "label": "D",
        "text": "Menunda-nunda pengambilan keputusan tanpa petunjuk atasan saya",
        "weight": 2
      },
      {
        "label": "E",
        "text": "Mengambil keputusan tanpa petunjuk atasan karena keadaan sangat mendesak",
        "weight": 1
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Kemampuan Bekerja Mandiri dan Tuntas pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Kemampuan Bekerja Mandiri dan Tuntas",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Kemampuan Bekerja Mandiri dan Tuntas pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-kemampuan-be-3-550",
    "number": 550,
    "sectionNumber": 3,
    "subtest": "TKP",
    "topic": "Kemampuan Bekerja Mandiri dan Tuntas",
    "section": "BAB 3: TKP - Mandiri & Tuntas",
    "question": "Dalam melaksanakan suatu tugas yang dipercayakan kepada saya, saya...",
    "options": [
      {
        "label": "A",
        "text": "Menyadari bahwa keputusan pimpinan diperlukan jika keputusan tersebut di luar wewenang saya",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Berani mengambil keputusan karena tugas tersebut telah dipercayakan kepada saya",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Selalu menunggu keputusan pimpinan",
        "weight": 4
      },
      {
        "label": "D",
        "text": "Tidak berani mengambil keputusan sendiri",
        "weight": 3
      },
      {
        "label": "E",
        "text": "Selalu mencari alternatif lain agar tidak mengambil keputusan sendiri",
        "weight": 2
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Kemampuan Bekerja Mandiri dan Tuntas pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Kemampuan Bekerja Mandiri dan Tuntas",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Kemampuan Bekerja Mandiri dan Tuntas pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-kemampuan-be-4-551",
    "number": 551,
    "sectionNumber": 4,
    "subtest": "TKP",
    "topic": "Kemampuan Bekerja Mandiri dan Tuntas",
    "section": "BAB 3: TKP - Mandiri & Tuntas",
    "question": "Jika suatu rencana kerja terlihat rumit, maka...",
    "options": [
      {
        "label": "A",
        "text": "Saya tidak mau repot-repot mencobanya",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Saya khawatir jika mencobanya dan gagal",
        "weight": 4
      },
      {
        "label": "C",
        "text": "Saya berani mencoba setelah mempertimbangkan risikonya",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Saya minta pendapat istri",
        "weight": 4
      },
      {
        "label": "E",
        "text": "Yang penting saya coba dulu",
        "weight": 3
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Kemampuan Bekerja Mandiri dan Tuntas pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Kemampuan Bekerja Mandiri dan Tuntas",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Kemampuan Bekerja Mandiri dan Tuntas pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-kemampuan-be-5-552",
    "number": 552,
    "sectionNumber": 5,
    "subtest": "TKP",
    "topic": "Kemampuan Bekerja Mandiri dan Tuntas",
    "section": "BAB 3: TKP - Mandiri & Tuntas",
    "question": "Setelah mematangkan rencana,...",
    "options": [
      {
        "label": "A",
        "text": "Saya masih khawatir apakah rencana tersebut bisa berhasil",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Berhasil tidaknya tergantung dari pihak lain juga",
        "weight": 4
      },
      {
        "label": "C",
        "text": "Manusia berusaha sebaik-baiknya dan Tuhan yang menentukan",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Bagaimanapun caranya, rencana harus berhasil",
        "weight": 4
      },
      {
        "label": "E",
        "text": "Saya minta pendapat orang lain terlebih dahulu, sebab pendapat banyak orang lebih baik daripada pendapat satu orang",
        "weight": 3
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Kemampuan Bekerja Mandiri dan Tuntas pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Kemampuan Bekerja Mandiri dan Tuntas",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Kemampuan Bekerja Mandiri dan Tuntas pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-kemampuan-be-6-553",
    "number": 553,
    "sectionNumber": 6,
    "subtest": "TKP",
    "topic": "Kemampuan Bekerja Mandiri dan Tuntas",
    "section": "BAB 3: TKP - Mandiri & Tuntas",
    "question": "Sandi adalah seorang karyawan yang rajin. Namun apa yang akan terjadi di masa mendatang, tak ada yang tahu.",
    "options": [
      {
        "label": "A",
        "text": "Sandi tetap saja akan terkena PHK jika ekonomi nasional lesu",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Mustahil karyawan serajin Sandi kena PHK",
        "weight": 4
      },
      {
        "label": "C",
        "text": "Karakter Sandi sebagai karyawan rajin dapat membantu kenaikan kariernya kelak",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Pemecatan banyak karyawan tidaklah terlalu berpengaruh terhadap citra instansi tempatnya bekerja",
        "weight": 4
      },
      {
        "label": "E",
        "text": "Harusnya karyawan rajin tak boleh kena PHK",
        "weight": 3
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Kemampuan Bekerja Mandiri dan Tuntas pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Kemampuan Bekerja Mandiri dan Tuntas",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Kemampuan Bekerja Mandiri dan Tuntas pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-kemampuan-be-7-554",
    "number": 554,
    "sectionNumber": 7,
    "subtest": "TKP",
    "topic": "Kemampuan Bekerja Mandiri dan Tuntas",
    "section": "BAB 3: TKP - Mandiri & Tuntas",
    "question": "Saya telah mempersiapkan diri dengan baik sebelum melakukan presentasi di kantor besok pagi, maka...",
    "options": [
      {
        "label": "A",
        "text": "Saya yakin kalau presentasi saya besok pagi berjalan baik",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Meski begitu saya cemas jikalau ternyata besok presentasi saya kurang lancar",
        "weight": 3
      },
      {
        "label": "C",
        "text": "Tak mungkin presentasi saya tidak lancar",
        "weight": 4
      },
      {
        "label": "D",
        "text": "Saya pasrah bila ada kendala yang membuat presentasi saya nanti menjadi tidak lancar",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Mungkinkah ada orang yang iri terhadap saya, lalu melakukan sabotase peralatan presentasi saya",
        "weight": 4
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Kemampuan Bekerja Mandiri dan Tuntas pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Kemampuan Bekerja Mandiri dan Tuntas",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Kemampuan Bekerja Mandiri dan Tuntas pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-kemampuan-be-8-555",
    "number": 555,
    "sectionNumber": 8,
    "subtest": "TKP",
    "topic": "Kemampuan Bekerja Mandiri dan Tuntas",
    "section": "BAB 3: TKP - Mandiri & Tuntas",
    "question": "Saya memandang masalah sebagai...",
    "options": [
      {
        "label": "A",
        "text": "Suatu tantangan untuk dipecahkan dan diselesaikan",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Suatu hambatan yang menghadang",
        "weight": 4
      },
      {
        "label": "C",
        "text": "Sesuatu yang tidak menyenangkan",
        "weight": 3
      },
      {
        "label": "D",
        "text": "Sesuatu yang menunda kesuksesan",
        "weight": 2
      },
      {
        "label": "E",
        "text": "Sesuatu yang bisa membuat saya marah",
        "weight": 1
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Kemampuan Bekerja Mandiri dan Tuntas pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Kemampuan Bekerja Mandiri dan Tuntas",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Kemampuan Bekerja Mandiri dan Tuntas pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-kemampuan-be-9-556",
    "number": 556,
    "sectionNumber": 9,
    "subtest": "TKP",
    "topic": "Kemampuan Bekerja Mandiri dan Tuntas",
    "section": "BAB 3: TKP - Mandiri & Tuntas",
    "question": "Menurut saya, bekerja adalah...",
    "options": [
      {
        "label": "A",
        "text": "Tugas",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Kewajiban",
        "weight": 3
      },
      {
        "label": "C",
        "text": "Rutinitas",
        "weight": 4
      },
      {
        "label": "D",
        "text": "Ibadah",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Kebutuhan",
        "weight": 4
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Kemampuan Bekerja Mandiri dan Tuntas pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Kemampuan Bekerja Mandiri dan Tuntas",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Kemampuan Bekerja Mandiri dan Tuntas pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-kemampuan-be-10-557",
    "number": 557,
    "sectionNumber": 10,
    "subtest": "TKP",
    "topic": "Kemampuan Bekerja Mandiri dan Tuntas",
    "section": "BAB 3: TKP - Mandiri & Tuntas",
    "question": "Biasanya, setelah menyelesaikan tugas tertentu, saya...",
    "options": [
      {
        "label": "A",
        "text": "Langsung mengerjakan aktivitas lain",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Istirahat sejenak",
        "weight": 2
      },
      {
        "label": "C",
        "text": "Membaca koran",
        "weight": 3
      },
      {
        "label": "D",
        "text": "Membuka internet untuk membuka jejaring sosial",
        "weight": 4
      },
      {
        "label": "E",
        "text": "Meneliti kembali tugas tersebut sebelum melanjutkan tugas lain",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Kemampuan Bekerja Mandiri dan Tuntas pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Kemampuan Bekerja Mandiri dan Tuntas",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Kemampuan Bekerja Mandiri dan Tuntas pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-kemauan-dan--1-558",
    "number": 558,
    "sectionNumber": 1,
    "subtest": "TKP",
    "topic": "Kemauan dan Kemampuan Belajar Berkelanjutan",
    "section": "BAB 3: TKP - Belajar Berkelanjutan",
    "question": "Jika dalam suatu rapat, rekan kantor memiliki pendapat yang berbeda, padahal Andalah yang menjadi pemimpin rapat, maka:",
    "options": [
      {
        "label": "A",
        "text": "Menegaskan bahwa pendapat sayalah yang harus diikuti",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Mengabaikan pendapat rekan tersebut",
        "weight": 4
      },
      {
        "label": "C",
        "text": "Saya pertimbangkan pendapat tersebut",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Menutup rapat dengan segera",
        "weight": 4
      },
      {
        "label": "E",
        "text": "Mengeluarkan rekan tersebut dari forum",
        "weight": 3
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Kemauan dan Kemampuan Belajar Berkelanjutan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Kemauan dan Kemampuan Belajar Berkelanjutan",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Kemauan dan Kemampuan Belajar Berkelanjutan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-kemauan-dan--2-559",
    "number": 559,
    "sectionNumber": 2,
    "subtest": "TKP",
    "topic": "Kemauan dan Kemampuan Belajar Berkelanjutan",
    "section": "BAB 3: TKP - Belajar Berkelanjutan",
    "question": "Ketika hasil pekerjaan saya dikritik secara tajam oleh atasan di depan staf lain, saya...",
    "options": [
      {
        "label": "A",
        "text": "Merasa malu dan sakit hati",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Membalas mengkritik balik atasan",
        "weight": 3
      },
      {
        "label": "C",
        "text": "Diam dan mogok kerja",
        "weight": 4
      },
      {
        "label": "D",
        "text": "Menerima kritikan tersebut sebagai masukan",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Mengundurkan diri",
        "weight": 4
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Kemauan dan Kemampuan Belajar Berkelanjutan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Kemauan dan Kemampuan Belajar Berkelanjutan",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Kemauan dan Kemampuan Belajar Berkelanjutan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-kemauan-dan--3-560",
    "number": 560,
    "sectionNumber": 3,
    "subtest": "TKP",
    "topic": "Kemauan dan Kemampuan Belajar Berkelanjutan",
    "section": "BAB 3: TKP - Belajar Berkelanjutan",
    "question": "Menghargai keberhasilan rekan kerja yang meraih prestasi gemilang dilakukan dengan...",
    "options": [
      {
        "label": "A",
        "text": "Mengucapkan selamat dengan setengah hati",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Membandingkan dengan kekurangan dirinya",
        "weight": 3
      },
      {
        "label": "C",
        "text": "Biasa saja tidak perlu berlebihan",
        "weight": 4
      },
      {
        "label": "D",
        "text": "Memuji secara proporsional",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Mencari sponsor untuk merayakannya",
        "weight": 4
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Kemauan dan Kemampuan Belajar Berkelanjutan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Kemauan dan Kemampuan Belajar Berkelanjutan",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Kemauan dan Kemampuan Belajar Berkelanjutan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-kemauan-dan--4-561",
    "number": 561,
    "sectionNumber": 4,
    "subtest": "TKP",
    "topic": "Kemauan dan Kemampuan Belajar Berkelanjutan",
    "section": "BAB 3: TKP - Belajar Berkelanjutan",
    "question": "Sebagai pegawai baru di lingkungan instansi, langkah awal saya memperkenalkan diri adalah...",
    "options": [
      {
        "label": "A",
        "text": "Saya akan memperkenalkan diri dan teman-teman saya",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Menunggu ditanya oleh pegawai lama",
        "weight": 4
      },
      {
        "label": "C",
        "text": "Membagikan kartu nama secara formal",
        "weight": 3
      },
      {
        "label": "D",
        "text": "Duduk diam di meja kerja",
        "weight": 2
      },
      {
        "label": "E",
        "text": "Hanya berbicara bila diajak",
        "weight": 1
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Kemauan dan Kemampuan Belajar Berkelanjutan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Kemauan dan Kemampuan Belajar Berkelanjutan",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Kemauan dan Kemampuan Belajar Berkelanjutan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-kemauan-dan--5-562",
    "number": 562,
    "sectionNumber": 5,
    "subtest": "TKP",
    "topic": "Kemauan dan Kemampuan Belajar Berkelanjutan",
    "section": "BAB 3: TKP - Belajar Berkelanjutan",
    "question": "Saat rekan kerja sedang menyampaikan argumen yang menurut saya keliru, tindakan saya...",
    "options": [
      {
        "label": "A",
        "text": "Langsung memotong bicaranya",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Membantahnya dengan suara keras",
        "weight": 3
      },
      {
        "label": "C",
        "text": "Menertawakannya di depan umum",
        "weight": 4
      },
      {
        "label": "D",
        "text": "Saya persilakan dulu sampai bicaranya selesai",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Meninggalkan ruangan rapat",
        "weight": 4
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Kemauan dan Kemampuan Belajar Berkelanjutan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Kemauan dan Kemampuan Belajar Berkelanjutan",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Kemauan dan Kemampuan Belajar Berkelanjutan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-kemauan-dan--6-563",
    "number": 563,
    "sectionNumber": 6,
    "subtest": "TKP",
    "topic": "Kemauan dan Kemampuan Belajar Berkelanjutan",
    "section": "BAB 3: TKP - Belajar Berkelanjutan",
    "question": "Jika saya diperintah oleh seorang atasan yang kurang cakap dibandingkan dengan saya, maka...",
    "options": [
      {
        "label": "A",
        "text": "Saya merasa kesal",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Saya tidak bersedia melaksanakan perintahnya",
        "weight": 3
      },
      {
        "label": "C",
        "text": "Saya terkadang marah",
        "weight": 4
      },
      {
        "label": "D",
        "text": "Saya tetap melaksanakan perintahnya selama itu baik",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Saya melaksanakan perintahnya meski dengan setengah hati",
        "weight": 4
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Kemauan dan Kemampuan Belajar Berkelanjutan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Kemauan dan Kemampuan Belajar Berkelanjutan",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Kemauan dan Kemampuan Belajar Berkelanjutan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-kemauan-dan--7-564",
    "number": 564,
    "sectionNumber": 7,
    "subtest": "TKP",
    "topic": "Kemauan dan Kemampuan Belajar Berkelanjutan",
    "section": "BAB 3: TKP - Belajar Berkelanjutan",
    "question": "Saya ditawari oleh pimpinan untuk melanjutkan studi di provinsi lain atas biaya kantor. Saat ini, saya baru saja dikaruniai bayi kembar yang masih membutuhkan perhatian saya. Keputusan saya adalah...",
    "options": [
      {
        "label": "A",
        "text": "Menolak tawaran tersebut",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Menerima tawaran dengan konsekuensi mengikutkan keluarga merupakan tanggung jawab saya",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Menerima tawaran tersebut dengan permohonan agar keluarga dapat ikut saya dengan tambahan biaya hidup",
        "weight": 4
      },
      {
        "label": "D",
        "text": "Menolak tawaran tersebut namun mohon kebijakan pimpinan jika ada kesempatan lagi saya dapat diikutkan",
        "weight": 3
      },
      {
        "label": "E",
        "text": "Menerima tawaran tersebut dan dengan berat hati meninggalkan keluarga",
        "weight": 2
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Kemauan dan Kemampuan Belajar Berkelanjutan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Kemauan dan Kemampuan Belajar Berkelanjutan",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Kemauan dan Kemampuan Belajar Berkelanjutan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-kemauan-dan--8-565",
    "number": 565,
    "sectionNumber": 8,
    "subtest": "TKP",
    "topic": "Kemauan dan Kemampuan Belajar Berkelanjutan",
    "section": "BAB 3: TKP - Belajar Berkelanjutan",
    "question": "Karena ada acara keluarga yang mendadak, rekan kerja saya tidak masuk kerja selama beberapa hari. Padahal saat itu, kami sedang dikejar deadline untuk menyelesaikan suatu pekerjaan. Saya akan...",
    "options": [
      {
        "label": "A",
        "text": "Mengerjakan tugas sendiri, namun teman saya harus melanjutkan tugas tersebut sendirian setelah ia masuk kerja kembali",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Menunggu teman saya kembali bekerja untuk menyelesaikannya bersama-sama",
        "weight": 3
      },
      {
        "label": "C",
        "text": "Membagi pekerjaan menjadi dua bagian dan mengerjakan bagian saya sendiri",
        "weight": 4
      },
      {
        "label": "D",
        "text": "Mengerjakan tugas sendirian sambil menunggu teman saya kembali bekerja",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Mengerjakan tugas dan meminta bagian honor tugas dari teman saya",
        "weight": 4
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Kemauan dan Kemampuan Belajar Berkelanjutan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Kemauan dan Kemampuan Belajar Berkelanjutan",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Kemauan dan Kemampuan Belajar Berkelanjutan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-kemauan-dan--9-566",
    "number": 566,
    "sectionNumber": 9,
    "subtest": "TKP",
    "topic": "Kemauan dan Kemampuan Belajar Berkelanjutan",
    "section": "BAB 3: TKP - Belajar Berkelanjutan",
    "question": "Saya mendapatkan tawaran untuk melanjutkan pendidikan dari kantor. Namun, separuh biaya pendidikan harus ditanggung oleh saya sendiri. Saya akan...",
    "options": [
      {
        "label": "A",
        "text": "Menolak tawaran tersebut",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Memikirkan baik dan buruknya tawaran tersebut",
        "weight": 3
      },
      {
        "label": "C",
        "text": "Menawarkan kesempatan tersebut kepada rekan kerja lainnya",
        "weight": 4
      },
      {
        "label": "D",
        "text": "Menerima tawaran tersebut",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Meminta pertimbangan keluarga",
        "weight": 4
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Kemauan dan Kemampuan Belajar Berkelanjutan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Kemauan dan Kemampuan Belajar Berkelanjutan",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Kemauan dan Kemampuan Belajar Berkelanjutan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-kemauan-dan--10-567",
    "number": 567,
    "sectionNumber": 10,
    "subtest": "TKP",
    "topic": "Kemauan dan Kemampuan Belajar Berkelanjutan",
    "section": "BAB 3: TKP - Belajar Berkelanjutan",
    "question": "Bagi saya, untuk menjadi pegawai negeri sipil yang sukses, saya harus...",
    "options": [
      {
        "label": "A",
        "text": "Mengembangkan hal-hal baru yang belum pernah diciptakan sebelumnya",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Menciptakan hubungan baik dengan setiap orang, rekan kerja dan pimpinan",
        "weight": 2
      },
      {
        "label": "C",
        "text": "Bekerja sesuai dengan ketentuan yang telah ditetapkan oleh pimpinan",
        "weight": 3
      },
      {
        "label": "D",
        "text": "Mengikuti perintah dan arahan pimpinan secara loyal dan penuh kepatuhan",
        "weight": 4
      },
      {
        "label": "E",
        "text": "Melakukan pekerjaan yang terbaik dengan standar kinerja yang tinggi",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Kemauan dan Kemampuan Belajar Berkelanjutan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Kemauan dan Kemampuan Belajar Berkelanjutan",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Kemauan dan Kemampuan Belajar Berkelanjutan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-kemampuan-be-1-568",
    "number": 568,
    "sectionNumber": 1,
    "subtest": "TKP",
    "topic": "Kemampuan Bekerja Sama dalam Kelompok",
    "section": "BAB 3: TKP - Bekerja Sama Tim",
    "question": "Setiap hari kerja saya selalu datang paling pagi dibanding teman-teman lainnya. Yang saya lakukan adalah...",
    "options": [
      {
        "label": "A",
        "text": "Masuk ke ruangan dan memulai pekerjaan yang tertunda kemarin",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Masuk ke ruangan dan mengobrol dengan rekan sejawat",
        "weight": 4
      },
      {
        "label": "C",
        "text": "Masuk ruangan dan membuat rencana kerja",
        "weight": 3
      },
      {
        "label": "D",
        "text": "Santai di luar gedung untuk menikmati udara pagi.",
        "weight": 2
      },
      {
        "label": "E",
        "text": "Masuk ke ruangan dan membaca koran",
        "weight": 1
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Kemampuan Bekerja Sama dalam Kelompok pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Kemampuan Bekerja Sama dalam Kelompok",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Kemampuan Bekerja Sama dalam Kelompok pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-kemampuan-be-2-569",
    "number": 569,
    "sectionNumber": 2,
    "subtest": "TKP",
    "topic": "Kemampuan Bekerja Sama dalam Kelompok",
    "section": "BAB 3: TKP - Bekerja Sama Tim",
    "question": "Ketika melihat rekan tim keteteran menyelesaikan pekerjaannya karena beban tugas melonjak, sikap saya...",
    "options": [
      {
        "label": "A",
        "text": "Di tengah-tengah kesibukan pekerjaan, saya tetap mau membantu teman menyelesaikan pekerjaannya yang tertunda",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Membiarkannya karena bukan tugas saya",
        "weight": 4
      },
      {
        "label": "C",
        "text": "Menyuruhnya melapor ke atasan",
        "weight": 3
      },
      {
        "label": "D",
        "text": "Mengambil alih seluruh tugasnya",
        "weight": 2
      },
      {
        "label": "E",
        "text": "Menertawakan ketidakmampuannya",
        "weight": 1
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Kemampuan Bekerja Sama dalam Kelompok pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Kemampuan Bekerja Sama dalam Kelompok",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Kemampuan Bekerja Sama dalam Kelompok pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-kemampuan-be-3-570",
    "number": 570,
    "sectionNumber": 3,
    "subtest": "TKP",
    "topic": "Kemampuan Bekerja Sama dalam Kelompok",
    "section": "BAB 3: TKP - Bekerja Sama Tim",
    "question": "Dalam menghadapi perbedaan karakter dan pola kerja rekan-rekan satu tim kantor, saya...",
    "options": [
      {
        "label": "A",
        "text": "Menuntut mereka mengikuti gaya kerja saya",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Memilih bekerja sendiri tanpa tim",
        "weight": 3
      },
      {
        "label": "C",
        "text": "Mengeluh pada atasan tentang rekan tim",
        "weight": 4
      },
      {
        "label": "D",
        "text": "Berusaha mengenal dan memahami visi dan misi pimpinan baru.",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Membentuk kubu-kubuan dalam tim",
        "weight": 4
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Kemampuan Bekerja Sama dalam Kelompok pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Kemampuan Bekerja Sama dalam Kelompok",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Kemampuan Bekerja Sama dalam Kelompok pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-kemampuan-be-4-571",
    "number": 571,
    "sectionNumber": 4,
    "subtest": "TKP",
    "topic": "Kemampuan Bekerja Sama dalam Kelompok",
    "section": "BAB 3: TKP - Bekerja Sama Tim",
    "question": "Bagaimana suasana hubungan kerja yang Anda bangun di lingkungan kantor?",
    "options": [
      {
        "label": "A",
        "text": "Selalu berdebat untuk menunjukkan siapa yang benar",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Hubungan kaku dan formal tanpa keakraban",
        "weight": 4
      },
      {
        "label": "C",
        "text": "Benar-benar aman menjadi diri sendiri, dan saya tidak pernah berkonflik dengan anggota kerja yang lain.",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Saling mencurigai satu sama lain",
        "weight": 4
      },
      {
        "label": "E",
        "text": "Acuh tak acuh terhadap urusan teman",
        "weight": 3
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Kemampuan Bekerja Sama dalam Kelompok pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Kemampuan Bekerja Sama dalam Kelompok",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Kemampuan Bekerja Sama dalam Kelompok pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-kemampuan-be-5-572",
    "number": 572,
    "sectionNumber": 5,
    "subtest": "TKP",
    "topic": "Kemampuan Bekerja Sama dalam Kelompok",
    "section": "BAB 3: TKP - Bekerja Sama Tim",
    "question": "Jika ada anggota tim yang sering datang terlambat dan mengganggu jadwal rapat kelompok, tindakan saya...",
    "options": [
      {
        "label": "A",
        "text": "Saya akan menegur mereka dengan baik dan memberi contoh datang tidak terlambat.",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Membiarkannya saja toh bukan urusan saya",
        "weight": 4
      },
      {
        "label": "C",
        "text": "Menghukumnya di depan orang banyak",
        "weight": 3
      },
      {
        "label": "D",
        "text": "Mengusirnya dari tim kerja",
        "weight": 2
      },
      {
        "label": "E",
        "text": "Ikut-ikutan datang terlambat",
        "weight": 1
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Kemampuan Bekerja Sama dalam Kelompok pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Kemampuan Bekerja Sama dalam Kelompok",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Kemampuan Bekerja Sama dalam Kelompok pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-kemampuan-be-6-573",
    "number": 573,
    "sectionNumber": 6,
    "subtest": "TKP",
    "topic": "Kemampuan Bekerja Sama dalam Kelompok",
    "section": "BAB 3: TKP - Bekerja Sama Tim",
    "question": "Menghadapi tugas tim yang mendesak dan belum disentuh oleh koordinator tim, inisiatif saya adalah...",
    "options": [
      {
        "label": "A",
        "text": "Langsung mengerjakan pekerjaan tersebut karena jika terbengkalai terlalu lama akan mengganggu proses kerja",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Menunggu sampai ditegur pimpinan",
        "weight": 4
      },
      {
        "label": "C",
        "text": "Menyalahkan koordinator tim",
        "weight": 3
      },
      {
        "label": "D",
        "text": "Mengabaikan tugas tersebut",
        "weight": 2
      },
      {
        "label": "E",
        "text": "Pulang tepat waktu tanpa memikirkannya",
        "weight": 1
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Kemampuan Bekerja Sama dalam Kelompok pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Kemampuan Bekerja Sama dalam Kelompok",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Kemampuan Bekerja Sama dalam Kelompok pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-kemampuan-be-7-574",
    "number": 574,
    "sectionNumber": 7,
    "subtest": "TKP",
    "topic": "Kemampuan Bekerja Sama dalam Kelompok",
    "section": "BAB 3: TKP - Bekerja Sama Tim",
    "question": "Dari sekian pegawai di kantor, saya merasa beban tugas terberat ada pada saya ditambah lagi dengan adanya deadline. Sikap saya...",
    "options": [
      {
        "label": "A",
        "text": "Mengerjakan semua tugas sambil menggerutu dan marah-marah.",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Mengerjakan semua tugas setengah-setengah saja, yang penting sudah dianggap bertanggung jawab",
        "weight": 2
      },
      {
        "label": "C",
        "text": "Hanya mengerjakan pekerjaan yang saya senangi.",
        "weight": 3
      },
      {
        "label": "D",
        "text": "Mengonsumsi obat suplemen untuk mendongkrak tenaga saya dalam menyelesaikan semua tugas.",
        "weight": 4
      },
      {
        "label": "E",
        "text": "Mengerjakan semua tugas dengan senang hati dan berusaha memenuhi target.",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Kemampuan Bekerja Sama dalam Kelompok pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Kemampuan Bekerja Sama dalam Kelompok",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Kemampuan Bekerja Sama dalam Kelompok pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-kemampuan-be-8-575",
    "number": 575,
    "sectionNumber": 8,
    "subtest": "TKP",
    "topic": "Kemampuan Bekerja Sama dalam Kelompok",
    "section": "BAB 3: TKP - Bekerja Sama Tim",
    "question": "Saya sedang menghadapi ujian akhir, namun saya tidak bisa hadir dalam ujian tersebut karena sakit dan dosen saya tidak menawarkan untuk mengikuti ujian susulan.",
    "options": [
      {
        "label": "A",
        "text": "Cuek saja toh dosennya tidak menawarkan ujian susulan.",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Saya menghadap dosen saya untuk meminta ujian susulan.",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Saya menyadari bahwa jika saya tidak mengikuti ujian mungkin saya tidak akan lulus.",
        "weight": 4
      },
      {
        "label": "D",
        "text": "Seharusnya dosen tahu bahwa saya sedang sakit sehingga tidak dapat mengikuti ujian.",
        "weight": 3
      },
      {
        "label": "E",
        "text": "Saya mungkin akan mengikuti ujian susulan kalau diadakan.",
        "weight": 2
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Kemampuan Bekerja Sama dalam Kelompok pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Kemampuan Bekerja Sama dalam Kelompok",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Kemampuan Bekerja Sama dalam Kelompok pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-kemampuan-be-9-576",
    "number": 576,
    "sectionNumber": 9,
    "subtest": "TKP",
    "topic": "Kemampuan Bekerja Sama dalam Kelompok",
    "section": "BAB 3: TKP - Bekerja Sama Tim",
    "question": "Saya diutus untuk menghadiri seminar menggantikan atasan saya. Pada saat yang bersamaan saya sedang mengerjakan laporan yang tidak terlalu mendesak.",
    "options": [
      {
        "label": "A",
        "text": "Saya akan selesaikan terlebih dahulu laporan tersebut, sebab bisa saja diminta oleh atasan sewaktu-waktu.",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Laporan tersebut akan menjadi merepotkan kalau tertunda.",
        "weight": 4
      },
      {
        "label": "C",
        "text": "Saya akan menghadiri seminar tersebut agar dapat menghindar dari tugas laporan.",
        "weight": 3
      },
      {
        "label": "D",
        "text": "Saya akan menghadiri seminar tersebut karena laporan belum harus segera diserahkan kepada atasan.",
        "weight": 2
      },
      {
        "label": "E",
        "text": "Saya bisa menghadiri seminar dan mengerjakan laporannya nanti saja.",
        "weight": 1
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Kemampuan Bekerja Sama dalam Kelompok pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Kemampuan Bekerja Sama dalam Kelompok",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Kemampuan Bekerja Sama dalam Kelompok pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-kemampuan-be-10-577",
    "number": 577,
    "sectionNumber": 10,
    "subtest": "TKP",
    "topic": "Kemampuan Bekerja Sama dalam Kelompok",
    "section": "BAB 3: TKP - Bekerja Sama Tim",
    "question": "Draft laporan yang saya buat ditolak pimpinan karena dianggap kurang visibel.",
    "options": [
      {
        "label": "A",
        "text": "Segera melakukan perbaikan atas draft laporan dan mengajukannya kembali.",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Menerima penolakan tetapi tidak melakukan tindak lanjut.",
        "weight": 4
      },
      {
        "label": "C",
        "text": "Menyalahkan orang lain karena tidak ikut membantu saya membuat draft tersebut.",
        "weight": 3
      },
      {
        "label": "D",
        "text": "Menerima penolakan dan berusaha memperbaiki",
        "weight": 2
      },
      {
        "label": "E",
        "text": "Berusaha mencari alasan seperti sedikitnya waktu untuk mengerjakannya.",
        "weight": 1
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Kemampuan Bekerja Sama dalam Kelompok pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Kemampuan Bekerja Sama dalam Kelompok",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Kemampuan Bekerja Sama dalam Kelompok pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-menggerakkan-1-578",
    "number": 578,
    "sectionNumber": 1,
    "subtest": "TKP",
    "topic": "Menggerakkan dan Mengoordinir Orang Lain",
    "section": "BAB 3: TKP - Menggerakkan Tim",
    "question": "Saya ditugaskan untuk memimpin tim kerja dengan batas waktu yang sangat ketat. Anggota tim kerja memperlihatkan sikap tidak peduli dengan tugas yang diemban. Sikap saya adalah...",
    "options": [
      {
        "label": "A",
        "text": "Bekerja sendiri yang penting tugas selesai",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Mengancam mengeluarkan anggota yang tidak serius dari tim kerja",
        "weight": 3
      },
      {
        "label": "C",
        "text": "Melaporkan mereka pada pimpinan agar diberi sanksi",
        "weight": 4
      },
      {
        "label": "D",
        "text": "Membagi tugas secara adil dan memotivasi serta menegur anggota untuk menyelesaikannya",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Menasihati mereka agar sadar akan penyelesaian tugas yang diembannya",
        "weight": 4
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Menggerakkan dan Mengoordinir Orang Lain pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Menggerakkan dan Mengoordinir Orang Lain",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Menggerakkan dan Mengoordinir Orang Lain pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-menggerakkan-2-579",
    "number": 579,
    "sectionNumber": 2,
    "subtest": "TKP",
    "topic": "Menggerakkan dan Mengoordinir Orang Lain",
    "section": "BAB 3: TKP - Menggerakkan Tim",
    "question": "Ketika mengoordinir kegiatan penting kantor, banyak pihak luar yang mendesak untuk mengetahui materi lelang rahasia, sikap saya...",
    "options": [
      {
        "label": "A",
        "text": "Membocorkannya kepada rekanan terdekat",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Tetap menjaga kerahasiaan meskipun teman-teman mendesak bertanya",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Menjual informasi tersebut",
        "weight": 4
      },
      {
        "label": "D",
        "text": "Pura-pura lupa materi rahasia tersebut",
        "weight": 3
      },
      {
        "label": "E",
        "text": "Menyerahkan jawaban kepada bawahan",
        "weight": 2
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Menggerakkan dan Mengoordinir Orang Lain pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Menggerakkan dan Mengoordinir Orang Lain",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Menggerakkan dan Mengoordinir Orang Lain pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-menggerakkan-3-580",
    "number": 580,
    "sectionNumber": 3,
    "subtest": "TKP",
    "topic": "Menggerakkan dan Mengoordinir Orang Lain",
    "section": "BAB 3: TKP - Menggerakkan Tim",
    "question": "Dalam menertibkan antrean pelayanan publik yang mulai berdesak-desakan dan ada oknum yang menyerobot, tindakan saya sebagai koordinator...",
    "options": [
      {
        "label": "A",
        "text": "Menghardik oknum tersebut dengan nada keras",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Jika orang tersebut terlihat kasar dan berbadan besar, maka lebih baik diam demi keamanan saya sendiri",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Membiarkan saja agar tidak memicu keributan",
        "weight": 4
      },
      {
        "label": "D",
        "text": "Menutup loket pelayanan secara sepihak",
        "weight": 3
      },
      {
        "label": "E",
        "text": "Memanggil pihak keamanan untuk mengusir seluruh pengunjung",
        "weight": 2
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Menggerakkan dan Mengoordinir Orang Lain pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Menggerakkan dan Mengoordinir Orang Lain",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Menggerakkan dan Mengoordinir Orang Lain pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-menggerakkan-4-581",
    "number": 581,
    "sectionNumber": 4,
    "subtest": "TKP",
    "topic": "Menggerakkan dan Mengoordinir Orang Lain",
    "section": "BAB 3: TKP - Menggerakkan Tim",
    "question": "Seorang rekan kerja meminta izin untuk menggunakan cap stempel dinas kantor bagi urusan ormas pribadinya, sikap saya...",
    "options": [
      {
        "label": "A",
        "text": "Mengizinkannya karena dia sahabat akrab",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Menolak dan menjelaskan alasannya",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Menyerahkan cap stempel tanpa banyak tanya",
        "weight": 4
      },
      {
        "label": "D",
        "text": "Meminta uang sewa cap stempel",
        "weight": 3
      },
      {
        "label": "E",
        "text": "Menghubungi pimpinan sebelum menolak",
        "weight": 2
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Menggerakkan dan Mengoordinir Orang Lain pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Menggerakkan dan Mengoordinir Orang Lain",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Menggerakkan dan Mengoordinir Orang Lain pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-menggerakkan-5-582",
    "number": 582,
    "sectionNumber": 5,
    "subtest": "TKP",
    "topic": "Menggerakkan dan Mengoordinir Orang Lain",
    "section": "BAB 3: TKP - Menggerakkan Tim",
    "question": "Jika ada anak buah yang mengabaikan standar operasional prosedur (SOP) keselamatan kerja, tindakan saya adalah...",
    "options": [
      {
        "label": "A",
        "text": "Membiarkannya sampai terjadi kecelakaan",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Memarahinya di depan umum",
        "weight": 3
      },
      {
        "label": "C",
        "text": "Mengabaikan karena dia sudah dewasa",
        "weight": 4
      },
      {
        "label": "D",
        "text": "Menegurnya, dan kalau dia tidak bersedia memperbaiki maka saya laporkan atasan",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Memecatnya saat itu juga",
        "weight": 4
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Menggerakkan dan Mengoordinir Orang Lain pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Menggerakkan dan Mengoordinir Orang Lain",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Menggerakkan dan Mengoordinir Orang Lain pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-menggerakkan-6-583",
    "number": 583,
    "sectionNumber": 6,
    "subtest": "TKP",
    "topic": "Menggerakkan dan Mengoordinir Orang Lain",
    "section": "BAB 3: TKP - Menggerakkan Tim",
    "question": "Saat mengendarai mobil dinas bersama staf, lampu lalu lintas menyala merah di jalanan sepi malam hari, sikap saya...",
    "options": [
      {
        "label": "A",
        "text": "Saya tetap menunggu lampu menyala hijau",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Saya turut melaju karena jika melaju di lampu merah bersama-sama justru tidak mengapa",
        "weight": 4
      },
      {
        "label": "C",
        "text": "Saya ragu-ragu apa yang harus saya perbuat",
        "weight": 3
      },
      {
        "label": "D",
        "text": "Jika tak ada polisi di sekitar tempat tersebut, saya ikut melaju",
        "weight": 2
      },
      {
        "label": "E",
        "text": "Saya tak ikut melaju karena takut tertangkap polisi",
        "weight": 1
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Menggerakkan dan Mengoordinir Orang Lain pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Menggerakkan dan Mengoordinir Orang Lain",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Menggerakkan dan Mengoordinir Orang Lain pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-menggerakkan-7-584",
    "number": 584,
    "sectionNumber": 7,
    "subtest": "TKP",
    "topic": "Menggerakkan dan Mengoordinir Orang Lain",
    "section": "BAB 3: TKP - Menggerakkan Tim",
    "question": "Karyawan baru itu ternyata kurang bersikap respek dan ramah kepada rekan lainnya.",
    "options": [
      {
        "label": "A",
        "text": "Saya pun tak perlu bersikap ramah kepadanya",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Saya ingatkan dengan baik-baik agar dia bersikap ramah",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Semoga dia menyadari sendiri kekeliruannya",
        "weight": 4
      },
      {
        "label": "D",
        "text": "Saya laporkan kepada atasan mengenai hal ini",
        "weight": 3
      },
      {
        "label": "E",
        "text": "Hal itu menjadi tanggungjawab manajer SDM",
        "weight": 2
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Menggerakkan dan Mengoordinir Orang Lain pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Menggerakkan dan Mengoordinir Orang Lain",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Menggerakkan dan Mengoordinir Orang Lain pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-menggerakkan-8-585",
    "number": 585,
    "sectionNumber": 8,
    "subtest": "TKP",
    "topic": "Menggerakkan dan Mengoordinir Orang Lain",
    "section": "BAB 3: TKP - Menggerakkan Tim",
    "question": "Jika Anda melihat anak atasan Anda melakukan kesalahan, apa yang Anda perbuat?",
    "options": [
      {
        "label": "A",
        "text": "Mendiamkannya, takut atasan tersinggung",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Mengingatkannya, lalu berpesan kepada anak tersebut agar jangan memberitahukan ayahnya bahwa saya yang mengingatkan",
        "weight": 4
      },
      {
        "label": "C",
        "text": "Mengingatkannya",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Meminta rekan lain mengingatkannya",
        "weight": 4
      },
      {
        "label": "E",
        "text": "Melaporkannya kepada atasannya atasan tersebut",
        "weight": 3
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Menggerakkan dan Mengoordinir Orang Lain pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Menggerakkan dan Mengoordinir Orang Lain",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Menggerakkan dan Mengoordinir Orang Lain pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-menggerakkan-9-586",
    "number": 586,
    "sectionNumber": 9,
    "subtest": "TKP",
    "topic": "Menggerakkan dan Mengoordinir Orang Lain",
    "section": "BAB 3: TKP - Menggerakkan Tim",
    "question": "Bilamana atasan meminta Anda menggunakan fasilitas kantor untuk keperluan pribadinya, bukan untuk keperluan kantor, maka sikap Anda adalah...",
    "options": [
      {
        "label": "A",
        "text": "Tidak mau melaksanakan permintaannya",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Melaksanakannya karena dialah yang bertanggungjawab",
        "weight": 4
      },
      {
        "label": "C",
        "text": "Bagaimanapun, dialah atasan saya, maka saya laksanakan",
        "weight": 3
      },
      {
        "label": "D",
        "text": "Meminta atasan untuk menyuruh orang lain saja, bukan saya",
        "weight": 2
      },
      {
        "label": "E",
        "text": "Saya pikir-pikir dulu",
        "weight": 1
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Menggerakkan dan Mengoordinir Orang Lain pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Menggerakkan dan Mengoordinir Orang Lain",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Menggerakkan dan Mengoordinir Orang Lain pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-orientasi-ke-1-587",
    "number": 587,
    "sectionNumber": 1,
    "subtest": "TKP",
    "topic": "Orientasi kepada Orang Lain",
    "section": "BAB 3: TKP - Orientasi Orang Lain",
    "question": "Hari ini ayahnya rekan kerja saya sakit keras dan rekan Anda tidak punya biaya untuk membawanya ke rumah sakit.",
    "options": [
      {
        "label": "A",
        "text": "Saya menasihati agar lain kali mencari fasilitas BPJS",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Saya menganjurkannya untuk mengikuti asuransi kesehatan",
        "weight": 3
      },
      {
        "label": "C",
        "text": "Saya memberikannya bantuan semampu saya",
        "weight": 4
      },
      {
        "label": "D",
        "text": "Saya mengoordinir rekan-rekan lain untuk turut membantu",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Saya melaporkan atasan tentang hal ini",
        "weight": 4
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Orientasi kepada Orang Lain pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Orientasi kepada Orang Lain",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Orientasi kepada Orang Lain pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-orientasi-ke-2-588",
    "number": 588,
    "sectionNumber": 2,
    "subtest": "TKP",
    "topic": "Orientasi kepada Orang Lain",
    "section": "BAB 3: TKP - Orientasi Orang Lain",
    "question": "Ayah sahabat Anda mengalami serangan jantung dan masuk rumah sakit.",
    "options": [
      {
        "label": "A",
        "text": "Saya percaya dokter RS mampu menangani dengan baik",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Saya akan menjenguknya ketika ada waktu yang benar-benar longgar",
        "weight": 4
      },
      {
        "label": "C",
        "text": "Saya akan menjenguknya",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Saya akan menanyakan apakah kondisinya memang parah",
        "weight": 4
      },
      {
        "label": "E",
        "text": "Saya berharap semoga lekas sembuh",
        "weight": 3
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Orientasi kepada Orang Lain pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Orientasi kepada Orang Lain",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Orientasi kepada Orang Lain pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-orientasi-ke-3-589",
    "number": 589,
    "sectionNumber": 3,
    "subtest": "TKP",
    "topic": "Orientasi kepada Orang Lain",
    "section": "BAB 3: TKP - Orientasi Orang Lain",
    "question": "Seorang kawan di kantor sering meminta untuk diajari hal-hal seputar pekerjaan yang belum diketahuinya, maka saya...",
    "options": [
      {
        "label": "A",
        "text": "Mengajarinya cukup sekali saja",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Mengajarinya dan menyarankannya membaca buku yang dapat membantunya",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Mengajari kalau memang saya memiliki waktu yang sangat longgar",
        "weight": 4
      },
      {
        "label": "D",
        "text": "Memintanya agar belajar mandiri",
        "weight": 3
      },
      {
        "label": "E",
        "text": "Memintanya dengan tegas agar belajar sendiri, karena itulah inti tanggung jawab",
        "weight": 2
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Orientasi kepada Orang Lain pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Orientasi kepada Orang Lain",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Orientasi kepada Orang Lain pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-orientasi-ke-4-590",
    "number": 590,
    "sectionNumber": 4,
    "subtest": "TKP",
    "topic": "Orientasi kepada Orang Lain",
    "section": "BAB 3: TKP - Orientasi Orang Lain",
    "question": "Saat duduk di dalam kendaraan umum menuju kantor, sikap saya terhadap penumpang di sebelah saya...",
    "options": [
      {
        "label": "A",
        "text": "Saya selalu mengajak bicara orang yang duduk di samping saya",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Menatap ke luar jendela sepanjang jalan",
        "weight": 4
      },
      {
        "label": "C",
        "text": "Memasang earphone dan tidur",
        "weight": 3
      },
      {
        "label": "D",
        "text": "Menghindari kontak mata sama sekali",
        "weight": 2
      },
      {
        "label": "E",
        "text": "Berpindah tempat duduk",
        "weight": 1
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Orientasi kepada Orang Lain pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Orientasi kepada Orang Lain",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Orientasi kepada Orang Lain pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-orientasi-ke-5-591",
    "number": 591,
    "sectionNumber": 5,
    "subtest": "TKP",
    "topic": "Orientasi kepada Orang Lain",
    "section": "BAB 3: TKP - Orientasi Orang Lain",
    "question": "Dalam pergaulan di lingkungan kerja, pandangan teman-teman terhadap empati saya...",
    "options": [
      {
        "label": "A",
        "text": "Mereka menganggap saya dingin dan kaku",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Orang lain sering curhat kepada saya",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Jarang ada yang mau bercerita pada saya",
        "weight": 4
      },
      {
        "label": "D",
        "text": "Saya tidak suka mendengarkan masalah orang lain",
        "weight": 3
      },
      {
        "label": "E",
        "text": "Saya selalu menolak mendengarkan curhat",
        "weight": 2
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Orientasi kepada Orang Lain pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Orientasi kepada Orang Lain",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Orientasi kepada Orang Lain pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-orientasi-ke-6-592",
    "number": 592,
    "sectionNumber": 6,
    "subtest": "TKP",
    "topic": "Orientasi kepada Orang Lain",
    "section": "BAB 3: TKP - Orientasi Orang Lain",
    "question": "Menghadapi rekan kerja yang memiliki perbedaan pendapat dan pandangan hidup secara prinsip dengan saya,...",
    "options": [
      {
        "label": "A",
        "text": "Memiliki toleransi tinggi",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Mengucilkannya dari pergaulan kantor",
        "weight": 4
      },
      {
        "label": "C",
        "text": "Menghasut rekan lain untuk memusuhinya",
        "weight": 3
      },
      {
        "label": "D",
        "text": "Menganggap dia musuh dalam selimut",
        "weight": 2
      },
      {
        "label": "E",
        "text": "Memaksanya mengikuti pandangan saya",
        "weight": 1
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Orientasi kepada Orang Lain pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Orientasi kepada Orang Lain",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Orientasi kepada Orang Lain pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-orientasi-ke-7-593",
    "number": 593,
    "sectionNumber": 7,
    "subtest": "TKP",
    "topic": "Orientasi kepada Orang Lain",
    "section": "BAB 3: TKP - Orientasi Orang Lain",
    "question": "Atasan memberikan instruksi pekerjaan yang kurang jelas sehingga hasil kerja saya keliru dan harus direvisi. Sikap saya...",
    "options": [
      {
        "label": "A",
        "text": "Menyalahkan atasan karena instruksinya tidak jelas",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Mogok kerja tidak mau merevisi",
        "weight": 2
      },
      {
        "label": "C",
        "text": "Menyerahkan revisi kepada orang lain",
        "weight": 3
      },
      {
        "label": "D",
        "text": "Meminta staf lain mengerjakannya",
        "weight": 4
      },
      {
        "label": "E",
        "text": "Saya bersedia mengulanginya dan juga memintanya untuk lebih berhati-hati dalam memberikan instruksi di kemudian hari",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Orientasi kepada Orang Lain pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Orientasi kepada Orang Lain",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Orientasi kepada Orang Lain pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-orientasi-ke-8-594",
    "number": 594,
    "sectionNumber": 8,
    "subtest": "TKP",
    "topic": "Orientasi kepada Orang Lain",
    "section": "BAB 3: TKP - Orientasi Orang Lain",
    "question": "Melihat ada fasilitas kantor seperti keran air yang rusak dan terus mengucurkan air di toilet kantor, maka...",
    "options": [
      {
        "label": "A",
        "text": "Membiarkannya karena bukan urusan saya",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Menunggu petugas kebersihan melihatnya",
        "weight": 3
      },
      {
        "label": "C",
        "text": "Mematikan listrik kantor",
        "weight": 4
      },
      {
        "label": "D",
        "text": "Saya laporkan ke bagian perlengkapan",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Menyalahkan staf pengguna sebelumnya",
        "weight": 4
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Orientasi kepada Orang Lain pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Orientasi kepada Orang Lain",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Orientasi kepada Orang Lain pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-orientasi-ke-9-595",
    "number": 595,
    "sectionNumber": 9,
    "subtest": "TKP",
    "topic": "Orientasi kepada Orang Lain",
    "section": "BAB 3: TKP - Orientasi Orang Lain",
    "question": "Apa yang Anda lakukan bila terjadi bencana alam di daerah Anda?",
    "options": [
      {
        "label": "A",
        "text": "Saya akan menyumbangkan seluruh gaji saya bulan ini untuk korban bencana alam tersebut",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Saya akan menyumbangkan sebagian gaji saya karena saya pun membutuhkan biaya hidup untuk diri sendiri dan keluarga saya",
        "weight": 4
      },
      {
        "label": "C",
        "text": "Saya mengajak rekan-rekan kerja di kantor, kerabat dan siapa pun untuk menyumbang sesuai dengan kemampuan bagi korban bencana alam",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Saya laporkan kepada atasan di kantor agar menyalurkan sumbangan",
        "weight": 4
      },
      {
        "label": "E",
        "text": "Saya percaya pengelolaan sumbangan bagi korban bencana alam seperti itu akan diatur oleh pemerintah",
        "weight": 3
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Orientasi kepada Orang Lain pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Orientasi kepada Orang Lain",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Orientasi kepada Orang Lain pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-kreativitas--1-596",
    "number": 596,
    "sectionNumber": 1,
    "subtest": "TKP",
    "topic": "Kreativitas dan Inovasi",
    "section": "BAB 3: TKP - Kreativitas & Inovasi",
    "question": "Untuk menumbuhkan semangat kreativitas dan inovasi kerja bagi seluruh staf di unit kerja saya, langkah saya adalah...",
    "options": [
      {
        "label": "A",
        "text": "Memberikan hukuman bagi yang tidak punya ide baru",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Menyerahkan urusan inovasi hanya kepada staf muda",
        "weight": 3
      },
      {
        "label": "C",
        "text": "Membeli konsultan mahal dari luar",
        "weight": 4
      },
      {
        "label": "D",
        "text": "Melakukan apa saja yang dapat dikerjakan untuk membuat pegawai merasa penting dan dilibatkan",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Membatasi ide hanya dari pimpinan",
        "weight": 4
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Kreativitas dan Inovasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Kreativitas dan Inovasi",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Kreativitas dan Inovasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-kreativitas--2-597",
    "number": 597,
    "sectionNumber": 2,
    "subtest": "TKP",
    "topic": "Kreativitas dan Inovasi",
    "section": "BAB 3: TKP - Kreativitas & Inovasi",
    "question": "Ide gagasan perbaikan sistem antrean digital yang saya ajukan ternyata ditolak oleh pimpinan karena keterbatasan anggaran. Sikap saya...",
    "options": [
      {
        "label": "A",
        "text": "Berhenti memikirkan ide-ide inovatif lagi",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Mencoba mencari alternatif usulan lain yang lebih tepat untuk diajukan lagi",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Mengkritik pimpinan tidak visioner",
        "weight": 4
      },
      {
        "label": "D",
        "text": "Menerapkan sistem tersebut diam-diam",
        "weight": 3
      },
      {
        "label": "E",
        "text": "Menjual ide tersebut ke instansi swasta",
        "weight": 2
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Kreativitas dan Inovasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Kreativitas dan Inovasi",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Kreativitas dan Inovasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-kreativitas--3-598",
    "number": 598,
    "sectionNumber": 3,
    "subtest": "TKP",
    "topic": "Kreativitas dan Inovasi",
    "section": "BAB 3: TKP - Kreativitas & Inovasi",
    "question": "Dalam menghadapi situasi darurat di mana sistem operasional pelayanan mati total dan belum ada SOP tertulis penanganannya, saya...",
    "options": [
      {
        "label": "A",
        "text": "Mengambil keputusan, meskipun tanpa petunjuk atasan selama tidak bertentangan dengan kebijaksanaan umum pimpinan",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Menutup pelayanan sampai sistem normal kembali",
        "weight": 4
      },
      {
        "label": "C",
        "text": "Menunggu surat keputusan resmi",
        "weight": 3
      },
      {
        "label": "D",
        "text": "Menyuruh masyarakat pulang ke rumah",
        "weight": 2
      },
      {
        "label": "E",
        "text": "Menghindari komplain warga",
        "weight": 1
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Kreativitas dan Inovasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Kreativitas dan Inovasi",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Kreativitas dan Inovasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-kreativitas--4-599",
    "number": 599,
    "sectionNumber": 4,
    "subtest": "TKP",
    "topic": "Kreativitas dan Inovasi",
    "section": "BAB 3: TKP - Kreativitas & Inovasi",
    "question": "Bagaimana minat Anda dalam mengajukan inovasi program kerja baru di kantor?",
    "options": [
      {
        "label": "A",
        "text": "Berminat mengajukan suatu ide kegiatan yang akan dilaksanakan meskipun nantinya ide tersebut tidak diterima",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Tidak berminat sama sekali untuk mengajukan suatu ide kegiatan",
        "weight": 4
      },
      {
        "label": "C",
        "text": "Akan mengajukan suatu ide kegiatan jika diminta oleh pimpinan",
        "weight": 3
      },
      {
        "label": "D",
        "text": "Mungkin berminat untuk mengajukan suatu ide kegiatan yang akan dilaksanakan, tergantung situasi dan kondisi",
        "weight": 2
      },
      {
        "label": "E",
        "text": "Ragu-ragu untuk mengajukan suatu ide kegiatan karena akan kecewa jika tidak diterima",
        "weight": 1
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Kreativitas dan Inovasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Kreativitas dan Inovasi",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Kreativitas dan Inovasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-kreativitas--5-600",
    "number": 600,
    "sectionNumber": 5,
    "subtest": "TKP",
    "topic": "Kreativitas dan Inovasi",
    "section": "BAB 3: TKP - Kreativitas & Inovasi",
    "question": "Organisasi saya sedang mengalami masalah internal. Sikap saya...",
    "options": [
      {
        "label": "A",
        "text": "Bagaimanapun, publik berhak tahu, oleh karenanya saya beberkan masalah internal tersebut kepada publik",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Saya berusaha memberikan gagasan pemecahan masalah kepada pimpinan, sambil menjaga kerahasiaan masalah internal ini",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Biarlah pimpinan yang mengambil keputusan",
        "weight": 4
      },
      {
        "label": "D",
        "text": "Saya tentu saja berusaha menjaga keamanan posisi saya agar tidak terusik",
        "weight": 3
      },
      {
        "label": "E",
        "text": "Saya berusaha agar diri saya jangan sampai terkena imbasnya",
        "weight": 2
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Kreativitas dan Inovasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Kreativitas dan Inovasi",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Kreativitas dan Inovasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-kreativitas--6-601",
    "number": 601,
    "sectionNumber": 6,
    "subtest": "TKP",
    "topic": "Kreativitas dan Inovasi",
    "section": "BAB 3: TKP - Kreativitas & Inovasi",
    "question": "Ketika sedang melakukan presentasi, kancing baju pak Benny, yang juga merupakan atasan Anda, terlepas satu buah di bagian perut. Hal ini sangat mengganggu jalannya presentasi. Namun tampaknya tidak ada yang berani memberitahu pak Benny. Bagaimana sikap Anda?",
    "options": [
      {
        "label": "A",
        "text": "Lebih baik saya diam karena yang lain juga diam saja",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Saya menuliskan ke secarik kertas mengenai kancing tersebut, lalu saya serahkan kepada pak Benny",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Meskipun itu mengganggu jalannya presentasi namun saya tidak mau ambil risiko dengan memberitahunya",
        "weight": 4
      },
      {
        "label": "D",
        "text": "Saya takut pak Benny tersinggung, jadi tidak ada alasan untuk saya memberitahunya",
        "weight": 3
      },
      {
        "label": "E",
        "text": "Semoga pak Benny sadar dengan sendirinya",
        "weight": 2
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Kreativitas dan Inovasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Kreativitas dan Inovasi",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Kreativitas dan Inovasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-tkp-kreativitas--7-602",
    "number": 602,
    "sectionNumber": 7,
    "subtest": "TKP",
    "topic": "Kreativitas dan Inovasi",
    "section": "BAB 3: TKP - Kreativitas & Inovasi",
    "question": "Seorang kawan memiliki istri yang akan melahirkan, karena tidak memiliki biaya rumah sakit, maka dia meminjam uang dari Anda, padahal uang Anda hanya cukup untuk kebutuhan sehari-hari.",
    "options": [
      {
        "label": "A",
        "text": "Saya meminta maaf dan mengatakan yang sebenarnya bahwa saya tidak punya uang untuk dipinjamkan",
        "weight": 1
      },
      {
        "label": "B",
        "text": "Saya pinjamkan sisa uang saya yang sedikit tersebut",
        "weight": 3
      },
      {
        "label": "C",
        "text": "Saya menolak meminjamkan uang saya, karena itu hanya cukup untuk kebutuhan sehari-hari",
        "weight": 4
      },
      {
        "label": "D",
        "text": "Saya akan memberikan solusi dengan membantunya meminjam uang dari kawan lain",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Saya menyarankan agar dia meminjam dari orang lain",
        "weight": 4
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Kreativitas dan Inovasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "TKP",
    "subkategori": "Kreativitas dan Inovasi",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Kreativitas dan Inovasi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-tena-1-603",
    "number": 603,
    "sectionNumber": 1,
    "subtest": "SKB",
    "topic": "Formasi Tenaga Pendidik Guru",
    "section": "BAB 4: SKB - Tenaga Guru",
    "question": "Guru bersama siswa membuat sebuah denah kelas. Pada gambar posisi meja siswa ke arah samping sebagai garis horisontal (datar) dengan notasi huruf A sampai D atau lazim sebagai sumbu Y. Sedangkan susunan meja siswa ke belakang ditandai dengan angka 1 sampai 5 sebagai garis vertikal atau lazim sebagai sumbu X. Sebagai alat bantu pembelajaran apakah yang paling sesuai dari pembuatan denah kelas tersebut?",
    "options": [
      {
        "label": "A",
        "text": "IPA dan Matematika",
        "weight": 0
      },
      {
        "label": "B",
        "text": "IPS dan Matematika",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Matematika dan Bahasa",
        "weight": 5
      },
      {
        "label": "D",
        "text": "IPA dan IPS",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Formasi Tenaga Pendidik Guru pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Tenaga Pendidik Guru",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Formasi Tenaga Pendidik Guru pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-tena-2-604",
    "number": 604,
    "sectionNumber": 2,
    "subtest": "SKB",
    "topic": "Formasi Tenaga Pendidik Guru",
    "section": "BAB 4: SKB - Tenaga Guru",
    "question": "Sekolah menengah atas berada di suatu wilayah yang berdekatan dengan hutan alam, sebuah sungai serta danau kecil. Keadaan alam ini dapat dimanfaatkan oleh guru sebagai media konkret untuk menanamkan pemahaman mendalam para siswa tentang suatu konsep. Apa konsep yang dimaksud?",
    "options": [
      {
        "label": "A",
        "text": "Hutan homogen",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Penampakan buatan permukaan bumi",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Proses fotosintesis",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Siklus hidrologi",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Formasi Tenaga Pendidik Guru pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Tenaga Pendidik Guru",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Formasi Tenaga Pendidik Guru pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-tena-3-605",
    "number": 605,
    "sectionNumber": 3,
    "subtest": "SKB",
    "topic": "Formasi Tenaga Pendidik Guru",
    "section": "BAB 4: SKB - Tenaga Guru",
    "question": "Apa salah satu usaha seorang guru untuk melaksanakan langkah-langkah perbaikan pembelajaran yang telah dirancang melalui Penelitian Tindakan Kelas (PTK)?",
    "options": [
      {
        "label": "A",
        "text": "Guru meyakini ada masalah dalam pembelajaran selama ini yang memerlukan peningkatan.",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Guru melakukan instropeksi terhadap kelemahan yang ada dari aspek guru.",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Guru merancang upaya latihan mengerjakan soal-soal untuk persiapan Ujian Nasional.",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Guru mengevaluasi kembali rancangan mengatasi kelemahan yang ada.",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Formasi Tenaga Pendidik Guru pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Tenaga Pendidik Guru",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Formasi Tenaga Pendidik Guru pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-tena-4-606",
    "number": 606,
    "sectionNumber": 4,
    "subtest": "SKB",
    "topic": "Formasi Tenaga Pendidik Guru",
    "section": "BAB 4: SKB - Tenaga Guru",
    "question": "Untuk memecahkan masalah kenakalan remaja dan tawuran antarpelajar di sekolah, tindakan guru BK yang paling tepat adalah...",
    "options": [
      {
        "label": "A",
        "text": "Memberikan hukuman fisik di depan upacara",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Mengeluarkan siswa yang terlibat tawuran",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Memanggil orang tua untuk memarahi siswa",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Mendiskusikan bagaimana mengatasi permasalahan sosial di sekitar siswa",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Membiarkan pihak kepolisian yang menangani",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Formasi Tenaga Pendidik Guru pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Tenaga Pendidik Guru",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Formasi Tenaga Pendidik Guru pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-tena-5-607",
    "number": 607,
    "sectionNumber": 5,
    "subtest": "SKB",
    "topic": "Formasi Tenaga Pendidik Guru",
    "section": "BAB 4: SKB - Tenaga Guru",
    "question": "Dalam teori belajar kognitif Piaget, proses pengintegrasian informasi atau pengalaman baru ke dalam struktur kognitif yang telah ada pada diri siswa disebut...",
    "options": [
      {
        "label": "A",
        "text": "Akomodasi",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Ekuilibrasi",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Asimilasi",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Rekonstruksi",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Deferensiasi",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Formasi Tenaga Pendidik Guru pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Tenaga Pendidik Guru",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Formasi Tenaga Pendidik Guru pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-tena-6-608",
    "number": 608,
    "sectionNumber": 6,
    "subtest": "SKB",
    "topic": "Formasi Tenaga Pendidik Guru",
    "section": "BAB 4: SKB - Tenaga Guru",
    "question": "Prinsip dasar pembelajaran konstruktivistik menyatakan bahwa...",
    "options": [
      {
        "label": "A",
        "text": "Pengetahuan ditransfer secara utuh dari memori guru ke siswa",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Siswa pasif menerima stimulus dari buku teks",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Pengetahuan dibangun sedikit demi sedikit, hasilnya diperluas melalui konteks yang terbatas",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Pembelajaran berpusat penuh pada guru tanpa tanya jawab",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Evaluasi hanya menggunakan tes pilihan ganda",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Formasi Tenaga Pendidik Guru pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Tenaga Pendidik Guru",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Formasi Tenaga Pendidik Guru pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-tena-7-609",
    "number": 609,
    "sectionNumber": 7,
    "subtest": "SKB",
    "topic": "Formasi Tenaga Pendidik Guru",
    "section": "BAB 4: SKB - Tenaga Guru",
    "question": "Perhatikan aspek evaluasi pembelajaran: 1. Penilaian kognitif 2. Penilaian afektif 3. Penilaian psikomotorik 4. Portofolio kerja. Penilaian autentik kurikulum mencakup aspek...",
    "options": [
      {
        "label": "A",
        "text": "1 dan 2",
        "weight": 0
      },
      {
        "label": "B",
        "text": "2 dan 3",
        "weight": 0
      },
      {
        "label": "C",
        "text": "1, 2 dan 3",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Pernyataan 3 dan 4",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Semua jawaban benar",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Formasi Tenaga Pendidik Guru pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Tenaga Pendidik Guru",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Formasi Tenaga Pendidik Guru pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-tena-8-610",
    "number": 610,
    "sectionNumber": 8,
    "subtest": "SKB",
    "topic": "Formasi Tenaga Pendidik Guru",
    "section": "BAB 4: SKB - Tenaga Guru",
    "question": "Seorang siswa berbakat menunjukkan penurunan motivasi belajar secara drastis setelah keluarganya mengalami konflik internal. Faktor kepribadian yang terpengaruh adalah...",
    "options": [
      {
        "label": "A",
        "text": "Bakat alami",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Kepribadian dan emosi",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Intelegensi",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Daya ingat",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Fisik",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Formasi Tenaga Pendidik Guru pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Tenaga Pendidik Guru",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Formasi Tenaga Pendidik Guru pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-tena-9-611",
    "number": 611,
    "sectionNumber": 9,
    "subtest": "SKB",
    "topic": "Formasi Tenaga Pendidik Guru",
    "section": "BAB 4: SKB - Tenaga Guru",
    "question": "Pada usia berapakah seorang anak mulai menyadari ada perbedaan sifat, watak, temperamen dan pengalaman antara dirinya dengan orang lain?",
    "options": [
      {
        "label": "A",
        "text": "1 - 2 tahun",
        "weight": 0
      },
      {
        "label": "B",
        "text": "2 - 4 tahun",
        "weight": 5
      },
      {
        "label": "C",
        "text": "5 - 7 tahun",
        "weight": 0
      },
      {
        "label": "D",
        "text": "8 - 12 tahun",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Di atas 12 tahun",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Formasi Tenaga Pendidik Guru pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Tenaga Pendidik Guru",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Formasi Tenaga Pendidik Guru pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-tena-10-612",
    "number": 612,
    "sectionNumber": 10,
    "subtest": "SKB",
    "topic": "Formasi Tenaga Pendidik Guru",
    "section": "BAB 4: SKB - Tenaga Guru",
    "question": "Amatilah pernyataan berikut: 1) Kapasitas belajar (bakat) khusus tak sesuai dalam bidang tertentu. 2) Populasi siswa di dalam kelas terlalu besar. 3) Faktor situasi yang tidak kondusif yang dialami siswa. 4) Kapasitas belajar (tingkat kecerdasan) umum terbatas. Mana pernyataan yang merupakan faktor internal penyebab kesulitan belajar?",
    "options": [
      {
        "label": "A",
        "text": "Pernyataan 1 dan 2",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Pernyataan 1 dan 3",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Pernyataan 2 dan 3",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Pernyataan 3 dan 4",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Pernyataan 1 dan 4",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Formasi Tenaga Pendidik Guru pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Tenaga Pendidik Guru",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Formasi Tenaga Pendidik Guru pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-tena-1-613",
    "number": 613,
    "sectionNumber": 1,
    "subtest": "SKB",
    "topic": "Formasi Tenaga Medis Kesehatan",
    "section": "BAB 4: SKB - Tenaga Medis",
    "question": "Standar kecukupan kebutuhan air bersih per orang untuk daerah perkotaan menurut ketentuan kesehatan lingkungan adalah...",
    "options": [
      {
        "label": "A",
        "text": "30 liter/orang/hari",
        "weight": 0
      },
      {
        "label": "B",
        "text": "40 liter/orang/hari",
        "weight": 0
      },
      {
        "label": "C",
        "text": "50 liter/orang/hari",
        "weight": 0
      },
      {
        "label": "D",
        "text": "60 liter/orang/hari",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Formasi Tenaga Medis Kesehatan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Tenaga Medis Kesehatan",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Formasi Tenaga Medis Kesehatan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-tena-2-614",
    "number": 614,
    "sectionNumber": 2,
    "subtest": "SKB",
    "topic": "Formasi Tenaga Medis Kesehatan",
    "section": "BAB 4: SKB - Tenaga Medis",
    "question": "Gejala klinis khas dari intoksikasi zat arsenik (As) pada tubuh manusia antara lain...",
    "options": [
      {
        "label": "A",
        "text": "Rambut rontok seketika",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Kulit memerah tanpa rasa gatal",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Kehilangan indra pengecap",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Bau keringat seperti aroma bawang putih",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Formasi Tenaga Medis Kesehatan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Tenaga Medis Kesehatan",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Formasi Tenaga Medis Kesehatan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-tena-3-615",
    "number": 615,
    "sectionNumber": 3,
    "subtest": "SKB",
    "topic": "Formasi Tenaga Medis Kesehatan",
    "section": "BAB 4: SKB - Tenaga Medis",
    "question": "Keracunan logam berat yang menyebabkan penyakit Wilson pada organ hati dan otak disebabkan oleh akumulasi unsur...",
    "options": [
      {
        "label": "A",
        "text": "Timbal (Pb)",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Merkuri (Hg)",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Kadmium (Cd)",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Tembaga (Cu) secara kronis",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Formasi Tenaga Medis Kesehatan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Tenaga Medis Kesehatan",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Formasi Tenaga Medis Kesehatan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-tena-4-616",
    "number": 616,
    "sectionNumber": 4,
    "subtest": "SKB",
    "topic": "Formasi Tenaga Medis Kesehatan",
    "section": "BAB 4: SKB - Tenaga Medis",
    "question": "Ilmu yang mempelajari aspek sosial dari perilaku kesehatan masyarakat dan pola penyebaran penyakit dinamakan...",
    "options": [
      {
        "label": "A",
        "text": "Antropologi ragawi",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Demografi medis",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Sosiologi mengenai kesehatan",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Psikologi klinis",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Formasi Tenaga Medis Kesehatan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Tenaga Medis Kesehatan",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Formasi Tenaga Medis Kesehatan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-tena-5-617",
    "number": 617,
    "sectionNumber": 5,
    "subtest": "SKB",
    "topic": "Formasi Tenaga Medis Kesehatan",
    "section": "BAB 4: SKB - Tenaga Medis",
    "question": "Penyakit diabetes, sebagai salah satu penyakit yang ditandai oleh perubahan secara progresif dari jaringan, digolongkan sebagai penyakit...",
    "options": [
      {
        "label": "A",
        "text": "Kronik",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Tropik",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Menular",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Degeneratif",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Formasi Tenaga Medis Kesehatan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Tenaga Medis Kesehatan",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Formasi Tenaga Medis Kesehatan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-tena-6-618",
    "number": 618,
    "sectionNumber": 6,
    "subtest": "SKB",
    "topic": "Formasi Tenaga Medis Kesehatan",
    "section": "BAB 4: SKB - Tenaga Medis",
    "question": "Ciri khas dari praktik medis modern adalah...",
    "options": [
      {
        "label": "A",
        "text": "Penanggulangan penyakit melalui penerapan pengetahuan ilmiah",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Penanggulangan penyakit melalui penerapan pengetahuan non ilmiah",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Pekerjaan praktisi medis modern merupakan pekerjaan sampingan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Peran sebagai praktisi medis modern didapat secara kebetulan/keturunan",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Formasi Tenaga Medis Kesehatan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Tenaga Medis Kesehatan",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Formasi Tenaga Medis Kesehatan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-tena-7-619",
    "number": 619,
    "sectionNumber": 7,
    "subtest": "SKB",
    "topic": "Formasi Tenaga Medis Kesehatan",
    "section": "BAB 4: SKB - Tenaga Medis",
    "question": "Kandungan lemak dalam kolostrum (ASI awal yang keluar pada hari-hari pertama) adalah sekitar...",
    "options": [
      {
        "label": "A",
        "text": "4,78 gram/100ml",
        "weight": 0
      },
      {
        "label": "B",
        "text": "3,80 gram/100ml",
        "weight": 0
      },
      {
        "label": "C",
        "text": "3,60 gram/100ml",
        "weight": 0
      },
      {
        "label": "D",
        "text": "2,90 gram/100ml",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Formasi Tenaga Medis Kesehatan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Tenaga Medis Kesehatan",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Formasi Tenaga Medis Kesehatan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-tena-8-620",
    "number": 620,
    "sectionNumber": 8,
    "subtest": "SKB",
    "topic": "Formasi Tenaga Medis Kesehatan",
    "section": "BAB 4: SKB - Tenaga Medis",
    "question": "Faktor utama dari timbulnya obesitas pada usia produktif adalah...",
    "options": [
      {
        "label": "A",
        "text": "Terganggunya fungsi protein sebagai zat pembangun",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Ikut tertelannya cemaran bersama makanan",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Asupan energi yang tidak sesuai dengan penggunaannya",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Gangguan pada proses pertumbuhan",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Formasi Tenaga Medis Kesehatan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Tenaga Medis Kesehatan",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Formasi Tenaga Medis Kesehatan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-tena-9-621",
    "number": 621,
    "sectionNumber": 9,
    "subtest": "SKB",
    "topic": "Formasi Tenaga Medis Kesehatan",
    "section": "BAB 4: SKB - Tenaga Medis",
    "question": "Pembesaran kelenjar gondok (struma) dapat terjadi karena mekanisme kompensasi saat...",
    "options": [
      {
        "label": "A",
        "text": "Kelenjar thyroid bekerja sangat aktif",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Hormon thyroxin berkurang drastis",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Kelenjar parathyroid membesar",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Kelenjar adrenal mengalami hipertrofi",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Formasi Tenaga Medis Kesehatan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Tenaga Medis Kesehatan",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Formasi Tenaga Medis Kesehatan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-tena-10-622",
    "number": 622,
    "sectionNumber": 10,
    "subtest": "SKB",
    "topic": "Formasi Tenaga Medis Kesehatan",
    "section": "BAB 4: SKB - Tenaga Medis",
    "question": "Kelainan bawaan yang diderita anak sejak lahir yang mengakibatkan kesulitan makan dan muntah berulang disebut kelainan...",
    "options": [
      {
        "label": "A",
        "text": "Neuromotorik",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Congenital",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Psikologik",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Defisiensi nutrien",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Formasi Tenaga Medis Kesehatan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Tenaga Medis Kesehatan",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Formasi Tenaga Medis Kesehatan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-akun-1-623",
    "number": 623,
    "sectionNumber": 1,
    "subtest": "SKB",
    "topic": "Formasi Akuntansi Keuangan",
    "section": "BAB 4: SKB - Akuntansi",
    "question": "Perubahan akuntansi yang membutuhkan penyusunan laporan keuangan performa (pro-forma) adalah...",
    "options": [
      {
        "label": "A",
        "text": "Perubahan data taksiran",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Perubahan akuntansi yang berlaku surut",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Perubahan yang bersifat kumulatif",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Perubahan laporan kesatuan usaha",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Formasi Akuntansi Keuangan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Akuntansi Keuangan",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Formasi Akuntansi Keuangan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-akun-2-624",
    "number": 624,
    "sectionNumber": 2,
    "subtest": "SKB",
    "topic": "Formasi Akuntansi Keuangan",
    "section": "BAB 4: SKB - Akuntansi",
    "question": "Obligasi dapat dibedakan menjadi 2 (dua) jenis berdasarkan bukti kepemilikan obligasi yaitu...",
    "options": [
      {
        "label": "A",
        "text": "Obligasi Berseri (Serial Bonds) dan Obligasi Bersyarat (Term Bonds)",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Obligasi Atas Unjuk (Beared Bonds) dan Obligasi Atas Nama (Registered Bonds)",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Obligasi Terjamin dan Obligasi Tanpa Jaminan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Obligasi Konvertibel dan Obligasi Bagi Hasil",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Formasi Akuntansi Keuangan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Akuntansi Keuangan",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Formasi Akuntansi Keuangan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-akun-3-625",
    "number": 625,
    "sectionNumber": 3,
    "subtest": "SKB",
    "topic": "Formasi Akuntansi Keuangan",
    "section": "BAB 4: SKB - Akuntansi",
    "question": "Biaya politis yang dihadapi oleh perusahaan besar dalam bentuk pajak ekstra atau regulasi ketat dinamakan...",
    "options": [
      {
        "label": "A",
        "text": "Agency Cost",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Political Cost",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Sunk Cost",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Opportunity Cost",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Formasi Akuntansi Keuangan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Akuntansi Keuangan",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Formasi Akuntansi Keuangan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-akun-4-626",
    "number": 626,
    "sectionNumber": 4,
    "subtest": "SKB",
    "topic": "Formasi Akuntansi Keuangan",
    "section": "BAB 4: SKB - Akuntansi",
    "question": "Dalam akuntansi sewa guna usaha (lease), nilai aset sewa modal diukur berdasarkan...",
    "options": [
      {
        "label": "A",
        "text": "Nilai buku aset pemilik",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Nilai nominal angsuran",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Nilai wajar saat pengembalian",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Dinilai pada present value future interest dan arus kas",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Formasi Akuntansi Keuangan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Akuntansi Keuangan",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Formasi Akuntansi Keuangan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-akun-5-627",
    "number": 627,
    "sectionNumber": 5,
    "subtest": "SKB",
    "topic": "Formasi Akuntansi Keuangan",
    "section": "BAB 4: SKB - Akuntansi",
    "question": "Perubahan dari metode depresiasi garis lurus ke saldo menurun ganda merupakan bentuk...",
    "options": [
      {
        "label": "A",
        "text": "Perubahan prinsip akuntansi",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Perubahan estimasi umur aset",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Koreksi kesalahan masa lalu",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Reklasifikasi akun",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Formasi Akuntansi Keuangan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Akuntansi Keuangan",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Formasi Akuntansi Keuangan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-akun-6-628",
    "number": 628,
    "sectionNumber": 6,
    "subtest": "SKB",
    "topic": "Formasi Akuntansi Keuangan",
    "section": "BAB 4: SKB - Akuntansi",
    "question": "Salah satu karakteristik kualitatif dari laporan keuangan menurut kerangka konseptual IFRS/SAK adalah...",
    "options": [
      {
        "label": "A",
        "text": "Rigiditas",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Kompeksitas",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Fleksibilitas",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Parsialitas",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Formasi Akuntansi Keuangan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Akuntansi Keuangan",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Formasi Akuntansi Keuangan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-akun-7-629",
    "number": 629,
    "sectionNumber": 7,
    "subtest": "SKB",
    "topic": "Formasi Akuntansi Keuangan",
    "section": "BAB 4: SKB - Akuntansi",
    "question": "Biaya yang timbul sehubungan dengan pemeliharaan dan pengoperasian aset sewa oleh lessee disebut...",
    "options": [
      {
        "label": "A",
        "text": "Capital lease fee",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Cost executory",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Interest expense",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Salvage fee",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Formasi Akuntansi Keuangan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Akuntansi Keuangan",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Formasi Akuntansi Keuangan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-akun-8-630",
    "number": 630,
    "sectionNumber": 8,
    "subtest": "SKB",
    "topic": "Formasi Akuntansi Keuangan",
    "section": "BAB 4: SKB - Akuntansi",
    "question": "Rumus untuk menghitung besarnya tarif deplesi sumber daya alam adalah...",
    "options": [
      {
        "label": "A",
        "text": "(Harga Perolehan + Taksiran Nilai Residu) X Taksiran Kandungan",
        "weight": 0
      },
      {
        "label": "B",
        "text": "(Harga Perolehan - Taksiran Nilai Residu) X Taksiran Kandungan",
        "weight": 0
      },
      {
        "label": "C",
        "text": "(Harga Perolehan + Taksiran Nilai Residu) Taksiran Kandungan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "(Harga Perolehan - Taksiran Nilai Residu) Taksiran Kandungan",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Formasi Akuntansi Keuangan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Akuntansi Keuangan",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Formasi Akuntansi Keuangan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-akun-9-631",
    "number": 631,
    "sectionNumber": 9,
    "subtest": "SKB",
    "topic": "Formasi Akuntansi Keuangan",
    "section": "BAB 4: SKB - Akuntansi",
    "question": "Surat berharga yang dapat ditukarkan dengan sejumlah saham biasa atas kehendak pemegangnya disebut...",
    "options": [
      {
        "label": "A",
        "text": "Saham Preferen",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Warrant",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Obligasi konvertibel",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Saham Treasury",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Formasi Akuntansi Keuangan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Akuntansi Keuangan",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Formasi Akuntansi Keuangan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-akun-10-632",
    "number": 632,
    "sectionNumber": 10,
    "subtest": "SKB",
    "topic": "Formasi Akuntansi Keuangan",
    "section": "BAB 4: SKB - Akuntansi",
    "question": "Metode penentuan harga pokok produksi yang membebankan seluruh unsur biaya produksi baik tetap maupun variabel dinamakan...",
    "options": [
      {
        "label": "A",
        "text": "Variable Costing",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Full Costing",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Activity Based Costing",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Direct Costing",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Formasi Akuntansi Keuangan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Akuntansi Keuangan",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Formasi Akuntansi Keuangan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-huku-1-633",
    "number": 633,
    "sectionNumber": 1,
    "subtest": "SKB",
    "topic": "Formasi Hukum",
    "section": "BAB 4: SKB - Hukum",
    "question": "Lembaga yang berperan menjaga kehormatan dan keluhuran hakim dan penegak kode etik peradilan adalah...",
    "options": [
      {
        "label": "A",
        "text": "Komisi Yudisial",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Mahkamah Agung",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Mahkamah Konstitusi",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Hakim Agung",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Kejaksaan Agung",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Formasi Hukum pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Hukum",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Formasi Hukum pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-huku-2-634",
    "number": 634,
    "sectionNumber": 2,
    "subtest": "SKB",
    "topic": "Formasi Hukum",
    "section": "BAB 4: SKB - Hukum",
    "question": "Berdasarkan UUD 1945 setelah amandemen lahirlah salah satu lembaga baru di lingkungan peradilan yaitu Mahkamah konstitusi yang berwenang untuk...",
    "options": [
      {
        "label": "A",
        "text": "Membentuk seluruh partai politik",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Menguji undang-undang terhadap UUD",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Mengangkat memberhentikan hakim",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Memutus peradilan tingkat kasasi",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Menguji secara material UUD 1945",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Formasi Hukum pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Hukum",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Formasi Hukum pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-huku-3-635",
    "number": 635,
    "sectionNumber": 3,
    "subtest": "SKB",
    "topic": "Formasi Hukum",
    "section": "BAB 4: SKB - Hukum",
    "question": "Yang bukan termasuk faktor-faktor di luar sistem hukum yang sangat berpengaruh dalam penegakan hukum adalah...",
    "options": [
      {
        "label": "A",
        "text": "Sarana dan prasarana",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Kesadaran hukum masyarakat",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Perkembangan masyarakat",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Politik",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Kebijakan penguasa negara",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Formasi Hukum pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Hukum",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Formasi Hukum pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-huku-4-636",
    "number": 636,
    "sectionNumber": 4,
    "subtest": "SKB",
    "topic": "Formasi Hukum",
    "section": "BAB 4: SKB - Hukum",
    "question": "Upaya yang tegas dan bersifat represif yang dapat dilakukan untuk memberantas korupsi di Indonesia antara lain adalah...",
    "options": [
      {
        "label": "A",
        "text": "Menanamkan kesadaran bahwa korupsi merupakan perbuatan yang tercela",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Mengucilkan para pelaku korupsi",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Mengawasi para penegak hukum",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Menindak sesuai dengan prosedur yang berlaku",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Membentuk lembaga yang dapat mencegah korupsi",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Formasi Hukum pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Hukum",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Formasi Hukum pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-huku-5-637",
    "number": 637,
    "sectionNumber": 5,
    "subtest": "SKB",
    "topic": "Formasi Hukum",
    "section": "BAB 4: SKB - Hukum",
    "question": "Lembaga kekuasaan kehakiman yang berwenang melakukan uji materiil terhadap peraturan perundang-undangan di bawah undang-undang adalah...",
    "options": [
      {
        "label": "A",
        "text": "DPR",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Mahkamah Konstitusi",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Komisi Yudisial",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Mahkamah Agung",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Presiden",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Formasi Hukum pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Hukum",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Formasi Hukum pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-huku-6-638",
    "number": 638,
    "sectionNumber": 6,
    "subtest": "SKB",
    "topic": "Formasi Hukum",
    "section": "BAB 4: SKB - Hukum",
    "question": "Berikut ini bukan merupakan wewenang Mahkamah Konstitusi adalah...",
    "options": [
      {
        "label": "A",
        "text": "Memutuskan perselisihan tentang hasil pemilihan umum",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Menguji UU terhadap UUD",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Memutuskan pembubaran partai politik",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Memutuskan sengketa kewenangan antarlembaga negara",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Mengadili pimpinan lembaga negara dan presiden atau wakil presiden",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Formasi Hukum pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Hukum",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Formasi Hukum pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-huku-7-639",
    "number": 639,
    "sectionNumber": 7,
    "subtest": "SKB",
    "topic": "Formasi Hukum",
    "section": "BAB 4: SKB - Hukum",
    "question": "Berikut ini yang bukan merupakan salah satu contoh cara meningkatkan kesadaran hukum warga negara adalah...",
    "options": [
      {
        "label": "A",
        "text": "Polisi menggunakan jalur busway",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Membayar pajak tepat pada waktunya",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Membuang sampah pada tempatnya",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Menaati rambu-rambu lalu lintas di jalan raya",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Menyeberang jalan pada zebra cross",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Formasi Hukum pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Hukum",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Formasi Hukum pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-huku-8-640",
    "number": 640,
    "sectionNumber": 8,
    "subtest": "SKB",
    "topic": "Formasi Hukum",
    "section": "BAB 4: SKB - Hukum",
    "question": "Santi dan Andre menikah lebih dari 10 tahun, tetapi belum memperoleh keturunan. Mereka kemudian melakukan adopsi. Tindakan mereka termasuk dalam hukum...",
    "options": [
      {
        "label": "A",
        "text": "Perdata",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Pidana",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Dagang",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Intergentil",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Tata negara",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Formasi Hukum pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Hukum",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Formasi Hukum pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-huku-9-641",
    "number": 641,
    "sectionNumber": 9,
    "subtest": "SKB",
    "topic": "Formasi Hukum",
    "section": "BAB 4: SKB - Hukum",
    "question": "Peradilan yang berfungsi untuk melakukan pengawasan terhadap jalannya peradilan di daerah hukumnya dan menjaga agar peradilan diselenggarakan dengan sewajarnya yaitu peradilan...",
    "options": [
      {
        "label": "A",
        "text": "Tata usaha negara",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Negeri",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Agama",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Tinggi",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Militer",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Formasi Hukum pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Hukum",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Formasi Hukum pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-huku-10-642",
    "number": 642,
    "sectionNumber": 10,
    "subtest": "SKB",
    "topic": "Formasi Hukum",
    "section": "BAB 4: SKB - Hukum",
    "question": "Apabila seorang warga negara Indonesia melakukan tindak pidana di luar negeri maka pengadilan Indonesia yang berwenang mengadili ialah...",
    "options": [
      {
        "label": "A",
        "text": "Mahkamah Agung",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Pengadilan negeri yang ditempatkan di kedutaan besar di negara yang bersangkutan",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Pengadilan Negeri Jakarta Pusat",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Pengadilan negeri asal tempat tinggal pelaku tindak pidana",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Pengadilan Tinggi Jakarta Pusat",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Formasi Hukum pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Hukum",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Formasi Hukum pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-mana-1-643",
    "number": 643,
    "sectionNumber": 1,
    "subtest": "SKB",
    "topic": "Formasi Manajemen",
    "section": "BAB 4: SKB - Manajemen",
    "question": "Istilah manajemen berasal dari 'manage' yang berasal dari bahasa... yaitu...",
    "options": [
      {
        "label": "A",
        "text": "Latin, Maneggio",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Italia, Maneggiare",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Inggris, Management",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Sanskerta, Maneggio",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Italia, Maneggio",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Formasi Manajemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Manajemen",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Formasi Manajemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-mana-2-644",
    "number": 644,
    "sectionNumber": 2,
    "subtest": "SKB",
    "topic": "Formasi Manajemen",
    "section": "BAB 4: SKB - Manajemen",
    "question": "Apa yang dimaksud dengan manajemen...",
    "options": [
      {
        "label": "A",
        "text": "Ilmu dan seni tentang penggunaan sumber daya yang terbatas untuk pemenuhan kebutuhan manusia yang tak terbatas",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Ilmu dan seni dalam memimpin orang atau sumber daya manusia",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Ilmu untuk mendapatkan hasil kerja yang maksimal dalam rangka pemenuhan kabutuhan organisasi untuk mencapai tujuan misi dan visi perusahaan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Ilmu dan seni tentang upaya untuk memanfaatkan semua sumber daya yang dimiliki untuk mencapai tujuan secara efektif dan efisien",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Ilmu perencanaan, pengaturan dan pelaksanaan hubungan antarmanusia dengan organisasi",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Formasi Manajemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Manajemen",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Formasi Manajemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-mana-3-645",
    "number": 645,
    "sectionNumber": 3,
    "subtest": "SKB",
    "topic": "Formasi Manajemen",
    "section": "BAB 4: SKB - Manajemen",
    "question": "Ilmu manajemen menurut G.R Terry adalah...",
    "options": [
      {
        "label": "A",
        "text": "Suatu ilmu dan seni merencanakan, mengorganisasi, mengarahkan, mengkoordinasikan serta mengawasi",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Proses Perencanaan (planning), Pengorganisasian (organising), Memimpin (leadership), dan Pengawasan (controlling) usaha dari suatu organisasi",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Menyelenggarakan sesuatu dengan menggerakkan orang-orang, uang, mesin, dan alat-alat sesuai kebutuhan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Pencapaian tujuan yang telah ditetapkan terlebih dahulu dengan menggunakan kegiatan orang lain",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Penyelesaian pekerjaan melalui kegiatan-kegiatan orang lain",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Formasi Manajemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Manajemen",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Formasi Manajemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-mana-4-646",
    "number": 646,
    "sectionNumber": 4,
    "subtest": "SKB",
    "topic": "Formasi Manajemen",
    "section": "BAB 4: SKB - Manajemen",
    "question": "Ilmu manajemen menurut Stoner adalah...",
    "options": [
      {
        "label": "A",
        "text": "Kemampuan dan keterampilan untuk memperoleh suatu hasil dalam rangka mencapai tujuan tertentu melalui orang lain",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Rangkaian aktivitas terencana dari individu dalam sebuah organisasi",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Pengendalian sistem organisasi secara terstruktur dan terpadu",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Tata kelola operasional dan anggaran perusahaan",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Proses Perencanaan (planning), Pengorganisasian (organising), Memimpin (leadership), dan Pengawasan (controlling) usaha dari suatu organisasi dan dari sumber-sumber organisasi lainnya untuk mencapai tujuan tertentu",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Formasi Manajemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Manajemen",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Formasi Manajemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-mana-5-647",
    "number": 647,
    "sectionNumber": 5,
    "subtest": "SKB",
    "topic": "Formasi Manajemen",
    "section": "BAB 4: SKB - Manajemen",
    "question": "Fungsi-fungsi manajemen menurut Henry Fayol terdiri atas...",
    "options": [
      {
        "label": "A",
        "text": "Planning, Organizing, Actuating, Controlling",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Planning, Organizing, Comanding, Coordinating, dan Controlling",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Planning, Staffing, Directing, Controlling",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Forecasting, Planning, Organizing, Controlling",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Organizing, Motivating, Directing, Evaluating",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Formasi Manajemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Manajemen",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Formasi Manajemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-mana-6-648",
    "number": 648,
    "sectionNumber": 6,
    "subtest": "SKB",
    "topic": "Formasi Manajemen",
    "section": "BAB 4: SKB - Manajemen",
    "question": "Tingkat manajemen lini pertama (first-line management) bertanggung jawab atas...",
    "options": [
      {
        "label": "A",
        "text": "Menetapkan kebijakan operasional",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Merumuskan strategi korporat",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Menentukan visi misi jangka panjang",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Menilai kelayakan merger dan akuisisi",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Mengalokasikan dana cadangan",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Formasi Manajemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Manajemen",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Formasi Manajemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-mana-7-649",
    "number": 649,
    "sectionNumber": 7,
    "subtest": "SKB",
    "topic": "Formasi Manajemen",
    "section": "BAB 4: SKB - Manajemen",
    "question": "Pendekatan manajemen yang menekankan perbaikan berkelanjutan (continuous improvement) dan kepuasan pelanggan disebut...",
    "options": [
      {
        "label": "A",
        "text": "Manajemen Ilmiah",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Aliran manajemen mutu",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Teori Birokrasi",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Pendekatan Hubungan Manusiawi",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Teori Kontinjensi",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Formasi Manajemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Manajemen",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Formasi Manajemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-mana-8-650",
    "number": 650,
    "sectionNumber": 8,
    "subtest": "SKB",
    "topic": "Formasi Manajemen",
    "section": "BAB 4: SKB - Manajemen",
    "question": "Robert L. Katz mengemukakan tiga keterampilan dasar manajer, yaitu...",
    "options": [
      {
        "label": "A",
        "text": "Teknis, taktis, dan strategis",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Administratif, finansial, dan sosial",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Operasional, analitis, dan emosional",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Konseptual, kemanusiaan dan teknis",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Perencanaan, organisasi dan evaluasi",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Formasi Manajemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Manajemen",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Formasi Manajemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-mana-9-651",
    "number": 651,
    "sectionNumber": 9,
    "subtest": "SKB",
    "topic": "Formasi Manajemen",
    "section": "BAB 4: SKB - Manajemen",
    "question": "Studi ilmu manajemen sangat dibutuhkan dalam setiap organisasi karena alasan sebagai berikut, kecuali...",
    "options": [
      {
        "label": "A",
        "text": "Mencapai tujuan organisasi",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Menghilangkan potensi konflik dalam organisasi",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Mencapai efisiensi organisasi",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Mencapai efektivitas organisasi",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Memperlancar tugas sehari-hari",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Formasi Manajemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Manajemen",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Formasi Manajemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-mana-10-652",
    "number": 652,
    "sectionNumber": 10,
    "subtest": "SKB",
    "topic": "Formasi Manajemen",
    "section": "BAB 4: SKB - Manajemen",
    "question": "Ibu Yuli memiliki keahlian dalam merencanakan bentuk kemasan tiap produk. Hal ini menyebabkan tampilan produk sangat menarik sehingga meningkatkan omzet penjualan. Ibu Yuli merupakan orang yang tepat melakukan kegiatan manajemen di bidang...",
    "options": [
      {
        "label": "A",
        "text": "Operasional/produksi",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Keuangan",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Personalia",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Pemasaran",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Perkantoran",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Formasi Manajemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Manajemen",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Formasi Manajemen pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-psik-1-653",
    "number": 653,
    "sectionNumber": 1,
    "subtest": "SKB",
    "topic": "Formasi Psikologi",
    "section": "BAB 4: SKB - Psikologi",
    "question": "Tujuan dari dilakukannya metode wawancara dalam psikodiagnostik klinis adalah...",
    "options": [
      {
        "label": "A",
        "text": "Mengevaluasi dan menggambarkan kepribadian klien",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Menguji hipotesa tentang perilaku normal dan adanya disfungsi psikologis",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Mendapatkan pemahaman pola karakteristik klien",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Mengevaluasi kekuatan & kelemahan instrumen asesmen yang sudah ada",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Formasi Psikologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Psikologi",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Formasi Psikologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-psik-2-654",
    "number": 654,
    "sectionNumber": 2,
    "subtest": "SKB",
    "topic": "Formasi Psikologi",
    "section": "BAB 4: SKB - Psikologi",
    "question": "Kritik terhadap pendekatan fenomenologi dalam psikologi kepribadian terdiri atas empat hal, kecuali...",
    "options": [
      {
        "label": "A",
        "text": "Fenomenologi humanistik terlalu peduli dengan harapan sadar segera dan tidak cukup memerhatikan motivasi bawah sadar",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Pendekatan tidak menangani secara memadai perkembangan perilaku manusia",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Konsep fenomenologis yang tidak jelas dan sulit dipahami",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Fenomenologi dianggap sebagai pendekatan yang paling baik dibandingkan yang lainnya",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Formasi Psikologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Psikologi",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Formasi Psikologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-psik-3-655",
    "number": 655,
    "sectionNumber": 3,
    "subtest": "SKB",
    "topic": "Formasi Psikologi",
    "section": "BAB 4: SKB - Psikologi",
    "question": "Tujuan dilakukannya asesmen psikologi dalam konteks seleksi pegawai adalah untuk...",
    "options": [
      {
        "label": "A",
        "text": "Mendapatkan informasi khusus tentang klien yang akan memfasilitasi pengambilan keputusan",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Mendapatkan informasi yang kemudian bisa dilaporkan kepada pihak yang berwajib",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Menerima informasi yang dapat dijadikan bahan penelitian tanpa terapi",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Menggali informasi klien yang kemudian diberikan psikologi secara paksa",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Formasi Psikologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Psikologi",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Formasi Psikologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-psik-4-656",
    "number": 656,
    "sectionNumber": 4,
    "subtest": "SKB",
    "topic": "Formasi Psikologi",
    "section": "BAB 4: SKB - Psikologi",
    "question": "Metode dalam asesmen kepribadian terbagi menjadi empat kategori utama, kecuali...",
    "options": [
      {
        "label": "A",
        "text": "Video dan Audio",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Wawancara",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Tes psikologis tertulis yang terstruktur",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Tes tidak terstruktur/proyektif",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Formasi Psikologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Psikologi",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Formasi Psikologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-psik-5-657",
    "number": 657,
    "sectionNumber": 5,
    "subtest": "SKB",
    "topic": "Formasi Psikologi",
    "section": "BAB 4: SKB - Psikologi",
    "question": "Pendekatan yang berkembang sebagai reaksi terhadap Freud yang dimulai ketika Adler menolak naluri dasar perilaku dan menekankan persepsi masyarakat adalah...",
    "options": [
      {
        "label": "A",
        "text": "Phenomenological approach",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Psychoanalytic approach",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Behavioral approach",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Cognitive approach",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Formasi Psikologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Psikologi",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Formasi Psikologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-psik-6-658",
    "number": 658,
    "sectionNumber": 6,
    "subtest": "SKB",
    "topic": "Formasi Psikologi",
    "section": "BAB 4: SKB - Psikologi",
    "question": "Tokoh pelopor tes kecerdasan dan psikologi modern di Indonesia adalah...",
    "options": [
      {
        "label": "A",
        "text": "Ki Hajar Dewantara",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Yap Kie Hien",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Slamet Iman Santoso",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Sartono Kartodirdjo",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Formasi Psikologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Psikologi",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Formasi Psikologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-psik-7-659",
    "number": 659,
    "sectionNumber": 7,
    "subtest": "SKB",
    "topic": "Formasi Psikologi",
    "section": "BAB 4: SKB - Psikologi",
    "question": "Salah satu prinsip etika dalam pelaksanaan asesmen psikologis menyatakan bahwa...",
    "options": [
      {
        "label": "A",
        "text": "Hasil tes boleh disebarkan secara terbuka",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Klien dipaksa menjawab seluruh pertanyaan pribadi",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Meskipun klien bohong, kebohongan itu menjadi data",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Interpretasi tes bebas dilakukan oleh orang awam",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Formasi Psikologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Psikologi",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Formasi Psikologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-psik-8-660",
    "number": 660,
    "sectionNumber": 8,
    "subtest": "SKB",
    "topic": "Formasi Psikologi",
    "section": "BAB 4: SKB - Psikologi",
    "question": "Teori pengkondisian klasik (classical conditioning) yang terkenal dengan percobaan air liur anjing dikemukakan oleh...",
    "options": [
      {
        "label": "A",
        "text": "Ivan Pavlov",
        "weight": 5
      },
      {
        "label": "B",
        "text": "B.F. Skinner",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Edward Thorndike",
        "weight": 0
      },
      {
        "label": "D",
        "text": "John B. Watson",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Formasi Psikologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Psikologi",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Formasi Psikologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-psik-9-661",
    "number": 661,
    "sectionNumber": 9,
    "subtest": "SKB",
    "topic": "Formasi Psikologi",
    "section": "BAB 4: SKB - Psikologi",
    "question": "Peran psikolog industri dan organisasi (PIO) di instansi pemerintah mencakup...",
    "options": [
      {
        "label": "A",
        "text": "Memberikan vonis pidana gangguan jiwa",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Mengobati penyakit fisik karyawan",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Mengelola keuangan dinas",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Memberikan tes perekrutan karyawan",
        "weight": 5
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Formasi Psikologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Psikologi",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Formasi Psikologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-psik-10-662",
    "number": 662,
    "sectionNumber": 10,
    "subtest": "SKB",
    "topic": "Formasi Psikologi",
    "section": "BAB 4: SKB - Psikologi",
    "question": "Penggunaan tes proyektif seperti Rorschach dan TAT bertujuan utama untuk...",
    "options": [
      {
        "label": "A",
        "text": "Mengevaluasi dan menggambarkan kepribadian klien",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Mengukur kecepatan membaca",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Menghitung skor IQ kuantitatif",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Mengetahui daya tahan fisik",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Formasi Psikologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Psikologi",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Formasi Psikologi pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-admi-1-663",
    "number": 663,
    "sectionNumber": 1,
    "subtest": "SKB",
    "topic": "Formasi Administrasi Perkantoran & Negara",
    "section": "BAB 4: SKB - Administrasi",
    "question": "Berkas file atau arsip yang perlu disimpan karena kegunaannya akan habis setelah selesai dibaca, maka arsip demikian digolongkan:",
    "options": [
      {
        "label": "A",
        "text": "Vital record",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Use full record",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Non essential record",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Non vital record",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Non use full record",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Formasi Administrasi Perkantoran & Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Administrasi Perkantoran & Negara",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Formasi Administrasi Perkantoran & Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-admi-2-664",
    "number": 664,
    "sectionNumber": 2,
    "subtest": "SKB",
    "topic": "Formasi Administrasi Perkantoran & Negara",
    "section": "BAB 4: SKB - Administrasi",
    "question": "Lembaran yang dipergunakan oleh pimpinan untuk menuliskan tentang tindak lanjut dan siapa yang ditunjuk melakukan tindak lanjut atas suatu surat masuk, disebut:",
    "options": [
      {
        "label": "A",
        "text": "Lembar Tunjuk Silang",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Lembar Pengantar",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Lembar Pengiriman",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Lembar Disposisi",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Lembar Follow Up",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Formasi Administrasi Perkantoran & Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Administrasi Perkantoran & Negara",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Formasi Administrasi Perkantoran & Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-admi-3-665",
    "number": 665,
    "sectionNumber": 3,
    "subtest": "SKB",
    "topic": "Formasi Administrasi Perkantoran & Negara",
    "section": "BAB 4: SKB - Administrasi",
    "question": "Persentase penurunan nilai guna arsip dalam kurun waktu tertentu dihitung berdasarkan...",
    "options": [
      {
        "label": "A",
        "text": "Indeks retensi",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Koefisien simpan",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Rasio pemusnahan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Tingkat pemakaian",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Angka penyusutan",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Formasi Administrasi Perkantoran & Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Administrasi Perkantoran & Negara",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Formasi Administrasi Perkantoran & Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-admi-4-666",
    "number": 666,
    "sectionNumber": 4,
    "subtest": "SKB",
    "topic": "Formasi Administrasi Perkantoran & Negara",
    "section": "BAB 4: SKB - Administrasi",
    "question": "Dana kas kecil yang diserahkan kepada staf administrasi untuk membiayai pengeluaran operasional harian disebut...",
    "options": [
      {
        "label": "A",
        "text": "Kas piutang",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Biaya amortisasi",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Anggaran kontinjensi",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Uang muka",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Saldo akhir",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Formasi Administrasi Perkantoran & Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Administrasi Perkantoran & Negara",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Formasi Administrasi Perkantoran & Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-admi-5-667",
    "number": 667,
    "sectionNumber": 5,
    "subtest": "SKB",
    "topic": "Formasi Administrasi Perkantoran & Negara",
    "section": "BAB 4: SKB - Administrasi",
    "question": "Arsip surat perjanjian kontrak kerja dinas memiliki nilai guna...",
    "options": [
      {
        "label": "A",
        "text": "Yuridis",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Fiskal",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Historis",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Edukatif",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Ilmiah",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Formasi Administrasi Perkantoran & Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Administrasi Perkantoran & Negara",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Formasi Administrasi Perkantoran & Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-admi-6-668",
    "number": 668,
    "sectionNumber": 6,
    "subtest": "SKB",
    "topic": "Formasi Administrasi Perkantoran & Negara",
    "section": "BAB 4: SKB - Administrasi",
    "question": "Sistem penyimpanan arsip yang menggabungkan huruf awal nama instansi dan waktu penerimaan dinamakan sistem...",
    "options": [
      {
        "label": "A",
        "text": "Kronologis murni",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Geografis",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Abjad dan tanggal",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Nomor desimal",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Pokok soal",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Formasi Administrasi Perkantoran & Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Administrasi Perkantoran & Negara",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Formasi Administrasi Perkantoran & Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-admi-7-669",
    "number": 669,
    "sectionNumber": 7,
    "subtest": "SKB",
    "topic": "Formasi Administrasi Perkantoran & Negara",
    "section": "BAB 4: SKB - Administrasi",
    "question": "Tujuan utama pengelolaan tata usaha kepegawaian adalah menjamin pegawai...",
    "options": [
      {
        "label": "A",
        "text": "Bebas dari seluruh evaluasi kinerja",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Mendapat jabatan yang dikehendaki",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Bekerja tanpa batasan waktu",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Tidak dapat dipindahkan ke daerah lain",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Memperoleh pensiun dini otomatis",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Formasi Administrasi Perkantoran & Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Administrasi Perkantoran & Negara",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Formasi Administrasi Perkantoran & Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-admi-8-670",
    "number": 670,
    "sectionNumber": 8,
    "subtest": "SKB",
    "topic": "Formasi Administrasi Perkantoran & Negara",
    "section": "BAB 4: SKB - Administrasi",
    "question": "Buku yang dipergunakan untuk menghantarkan surat ke alamat tujuan adalah:",
    "options": [
      {
        "label": "A",
        "text": "Buku ekspedisi",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Buku jurnal",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Buku arsip",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Buku klaper",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Buku verbal",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Formasi Administrasi Perkantoran & Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Administrasi Perkantoran & Negara",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Formasi Administrasi Perkantoran & Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-admi-9-671",
    "number": 671,
    "sectionNumber": 9,
    "subtest": "SKB",
    "topic": "Formasi Administrasi Perkantoran & Negara",
    "section": "BAB 4: SKB - Administrasi",
    "question": "Berikut merupakan kelengkapan atau lampiran surat lamaran pekerjaan, kecuali:",
    "options": [
      {
        "label": "A",
        "text": "Daftar Riwayat Hidup",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Ijazah/STTB",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Pas Foto",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Surat Keterangan Dokter",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Surat izin orangtua",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Formasi Administrasi Perkantoran & Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Administrasi Perkantoran & Negara",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Formasi Administrasi Perkantoran & Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-admi-10-672",
    "number": 672,
    "sectionNumber": 10,
    "subtest": "SKB",
    "topic": "Formasi Administrasi Perkantoran & Negara",
    "section": "BAB 4: SKB - Administrasi",
    "question": "Suatu arsip dapat dimanfaatkan untuk menentukan kebijakan organisasi, maka arsip tersebut berarti mempunyai nilai guna:",
    "options": [
      {
        "label": "A",
        "text": "Sejarah organisasi",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Haluan organisasi",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Informatoris",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Yuridis",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Ilmiah",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Formasi Administrasi Perkantoran & Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Administrasi Perkantoran & Negara",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Formasi Administrasi Perkantoran & Negara pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-ekon-1-673",
    "number": 673,
    "sectionNumber": 1,
    "subtest": "SKB",
    "topic": "Formasi Ekonomi & Pembangunan",
    "section": "BAB 4: SKB - Ekonomi",
    "question": "Dalam pasar modal, terdapat istilah 'bearish', yang berarti...",
    "options": [
      {
        "label": "A",
        "text": "Harga yang diminta untuk membeli suatu efek",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Suatu tindakan untuk menghindari terjadinya kerugian yang lebih besar dengan melakukan penjualan saham pada harga yang lebih rendah dari harga belinya",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Pengurangan pemilikan atas suatu perusahaan sebagai akibat penjualan sebagian saham perusahaan tersebut kepada pihak lain",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Kondisi pasar yang secara umum didominasi oleh para penjual sehingga mengakibatkan harga-harga saham mengalami penurunan",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Ketidakmampuan debitor dalam memenuhi kewajiban yang telah jatuh tempo",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Formasi Ekonomi & Pembangunan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Ekonomi & Pembangunan",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Formasi Ekonomi & Pembangunan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-ekon-2-674",
    "number": 674,
    "sectionNumber": 2,
    "subtest": "SKB",
    "topic": "Formasi Ekonomi & Pembangunan",
    "section": "BAB 4: SKB - Ekonomi",
    "question": "Barang inferior memiliki elastisitas...",
    "options": [
      {
        "label": "A",
        "text": "Permintaan yang negatif terhadap pendapatan",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Permintaan yang positif terhadap pendapatan",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Penawaran yang negatif",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Penawaran yang positif",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Permintaan silang yang positif",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Formasi Ekonomi & Pembangunan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Ekonomi & Pembangunan",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Formasi Ekonomi & Pembangunan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-ekon-3-675",
    "number": 675,
    "sectionNumber": 3,
    "subtest": "SKB",
    "topic": "Formasi Ekonomi & Pembangunan",
    "section": "BAB 4: SKB - Ekonomi",
    "question": "Berikut ini merupakan karakteristik obligasi, kecuali...",
    "options": [
      {
        "label": "A",
        "text": "Memiliki masa jatuh tempo",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Mempunyai nilai pokok utang",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Tidak dapat diperjualbelikan",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Memiliki kupon obligasi",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Memiliki peringkat obligasi",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Formasi Ekonomi & Pembangunan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Ekonomi & Pembangunan",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Formasi Ekonomi & Pembangunan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-ekon-4-676",
    "number": 676,
    "sectionNumber": 4,
    "subtest": "SKB",
    "topic": "Formasi Ekonomi & Pembangunan",
    "section": "BAB 4: SKB - Ekonomi",
    "question": "Hukum kepuasan yang semakin menurun (law of diminishing marginal utility) dikemukakan oleh...",
    "options": [
      {
        "label": "A",
        "text": "David Ricardo",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Adam Smith",
        "weight": 0
      },
      {
        "label": "C",
        "text": "H.H. Gossen",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Alfred Marshall",
        "weight": 0
      },
      {
        "label": "E",
        "text": "John Maynard Keynes",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Formasi Ekonomi & Pembangunan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Ekonomi & Pembangunan",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Formasi Ekonomi & Pembangunan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-ekon-5-677",
    "number": 677,
    "sectionNumber": 5,
    "subtest": "SKB",
    "topic": "Formasi Ekonomi & Pembangunan",
    "section": "BAB 4: SKB - Ekonomi",
    "question": "Pihak yang menjadi motor penggerak permintaan akhir dalam siklus arus melingkar pendapatan adalah...",
    "options": [
      {
        "label": "A",
        "text": "Produsen",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Konsumen",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Pemerintah",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Luar negeri",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Lembaga keuangan",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Formasi Ekonomi & Pembangunan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Ekonomi & Pembangunan",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Formasi Ekonomi & Pembangunan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-ekon-6-678",
    "number": 678,
    "sectionNumber": 6,
    "subtest": "SKB",
    "topic": "Formasi Ekonomi & Pembangunan",
    "section": "BAB 4: SKB - Ekonomi",
    "question": "Perhatikan faktor pertumbuhan ekonomi: 1. Inflasi tinggi 2. Akumulasi modal 3. Pertumbuhan penduduk terampil 4. Kemajuan teknologi. Faktor pendorong pertumbuhan ekonomi ditunjukkan oleh nomor...",
    "options": [
      {
        "label": "A",
        "text": "1 dan 2",
        "weight": 0
      },
      {
        "label": "B",
        "text": "1 dan 3",
        "weight": 0
      },
      {
        "label": "C",
        "text": "1, 2, dan 3",
        "weight": 0
      },
      {
        "label": "D",
        "text": "2, 3, 4",
        "weight": 5
      },
      {
        "label": "E",
        "text": "4 saja",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Formasi Ekonomi & Pembangunan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Ekonomi & Pembangunan",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Formasi Ekonomi & Pembangunan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-ekon-7-679",
    "number": 679,
    "sectionNumber": 7,
    "subtest": "SKB",
    "topic": "Formasi Ekonomi & Pembangunan",
    "section": "BAB 4: SKB - Ekonomi",
    "question": "Tujuan utama kebijakan moneter yang dijalankan oleh Bank Indonesia adalah menjaga...",
    "options": [
      {
        "label": "A",
        "text": "Defisit neraca berjalan",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Tingkat suku bunga tetap nol",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Kestabilan nilai rupiah terhadap barang dan jasa serta terhadap mata uang negara lain",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Jumlah bank swasta bertambah",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Cadangan emas devisa habis",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Formasi Ekonomi & Pembangunan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Ekonomi & Pembangunan",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Formasi Ekonomi & Pembangunan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-ekon-8-680",
    "number": 680,
    "sectionNumber": 8,
    "subtest": "SKB",
    "topic": "Formasi Ekonomi & Pembangunan",
    "section": "BAB 4: SKB - Ekonomi",
    "question": "Bank Indonesia memiliki kewenangan untuk mengatur dan menjaga kelancaran sistem pembayaran dengan beberapa cara, kecuali...",
    "options": [
      {
        "label": "A",
        "text": "Menetapkan penggunaan alat pembayaran",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Mengeluarkan, mengedarkan, menarik dan memusnahkan uang rupiah",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Menetapkan bentuk, keabsahan maupun keamanan penggunaan alat pembayaran dalam berbagai transaksi ekonomi dan keuangan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Mengatur dan menyelenggarakan sistem pembayaran",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Melakukan peraturan di bidang perbankan",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Formasi Ekonomi & Pembangunan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Ekonomi & Pembangunan",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Formasi Ekonomi & Pembangunan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-ekon-9-681",
    "number": 681,
    "sectionNumber": 9,
    "subtest": "SKB",
    "topic": "Formasi Ekonomi & Pembangunan",
    "section": "BAB 4: SKB - Ekonomi",
    "question": "Barang primer, barang sekunder dan barang tersier merupakan pembagian jenis barang berdasarkan...",
    "options": [
      {
        "label": "A",
        "text": "Hubungannya dengan barang lain",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Intensitas",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Fungsi",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Cara memperoleh",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Kegunaan",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Formasi Ekonomi & Pembangunan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Ekonomi & Pembangunan",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Formasi Ekonomi & Pembangunan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-ekon-10-682",
    "number": 682,
    "sectionNumber": 10,
    "subtest": "SKB",
    "topic": "Formasi Ekonomi & Pembangunan",
    "section": "BAB 4: SKB - Ekonomi",
    "question": "Salah satu ciri-ciri sistem ekonomi tradisional adalah...",
    "options": [
      {
        "label": "A",
        "text": "Pengusaha memiliki akses luas terhadap faktor produksi",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Negara ikut campur dalam kegiatan ekonomi",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Harga ditentukan oleh para pengusaha",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Memproduksi sesuai dengan kebutuhan",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Pemerintah menguasai faktor-faktor produksi",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Formasi Ekonomi & Pembangunan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Ekonomi & Pembangunan",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Formasi Ekonomi & Pembangunan pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-sist-1-683",
    "number": 683,
    "sectionNumber": 1,
    "subtest": "SKB",
    "topic": "Formasi Sistem Informasi & Jaringan Komputer",
    "section": "BAB 4: SKB - Komputer & TI",
    "question": "Media fisik penyimpanan naskah kuno sebelum berkembangnya kertas dan disk magnetik adalah...",
    "options": [
      {
        "label": "A",
        "text": "Batu kapur",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Tulang belulang",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Kertas",
        "weight": 5
      },
      {
        "label": "D",
        "text": "Daun lontar",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Logam kuningan",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Formasi Sistem Informasi & Jaringan Komputer pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Sistem Informasi & Jaringan Komputer",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Formasi Sistem Informasi & Jaringan Komputer pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-sist-2-684",
    "number": 684,
    "sectionNumber": 2,
    "subtest": "SKB",
    "topic": "Formasi Sistem Informasi & Jaringan Komputer",
    "section": "BAB 4: SKB - Komputer & TI",
    "question": "Alat komunikasi tradisional masyarakat Nusantara untuk mengumumkan tanda bahaya atau musibah adalah...",
    "options": [
      {
        "label": "A",
        "text": "Terompet kerang",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Beduk masjid",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Asap",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Kentongan",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Gamelan",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Formasi Sistem Informasi & Jaringan Komputer pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Sistem Informasi & Jaringan Komputer",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Formasi Sistem Informasi & Jaringan Komputer pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-sist-3-685",
    "number": 685,
    "sectionNumber": 3,
    "subtest": "SKB",
    "topic": "Formasi Sistem Informasi & Jaringan Komputer",
    "section": "BAB 4: SKB - Komputer & TI",
    "question": "Jaringan komputer global yang menghubungkan miliaran perangkat di seluruh dunia menggunakan protokol TCP/IP dinamakan...",
    "options": [
      {
        "label": "A",
        "text": "Intranet",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Ekstranet",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Internet",
        "weight": 5
      },
      {
        "label": "D",
        "text": "MAN",
        "weight": 0
      },
      {
        "label": "E",
        "text": "PAN",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Kunci Jawaban Resmi: C. Sesuai materi Formasi Sistem Informasi & Jaringan Komputer pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Sistem Informasi & Jaringan Komputer",
    "kunci": "C",
    "pembahasan": "Kunci Jawaban Resmi: C. Sesuai materi Formasi Sistem Informasi & Jaringan Komputer pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-sist-4-686",
    "number": 686,
    "sectionNumber": 4,
    "subtest": "SKB",
    "topic": "Formasi Sistem Informasi & Jaringan Komputer",
    "section": "BAB 4: SKB - Komputer & TI",
    "question": "Alat hitung dan rekam data tradisional suku Inca yang menggunakan untaian tali bersimpul disebut...",
    "options": [
      {
        "label": "A",
        "text": "Abakus",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Kuipu",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Sempoa",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Suanpan",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Napier Bones",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Formasi Sistem Informasi & Jaringan Komputer pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Sistem Informasi & Jaringan Komputer",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Formasi Sistem Informasi & Jaringan Komputer pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-sist-5-687",
    "number": 687,
    "sectionNumber": 5,
    "subtest": "SKB",
    "topic": "Formasi Sistem Informasi & Jaringan Komputer",
    "section": "BAB 4: SKB - Komputer & TI",
    "question": "Berikut adalah media komunikasi modern yang paling populer di seluruh dunia, kecuali:",
    "options": [
      {
        "label": "A",
        "text": "Televisi",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Telepon",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Radio",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Lontar",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Koran",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Formasi Sistem Informasi & Jaringan Komputer pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Sistem Informasi & Jaringan Komputer",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Formasi Sistem Informasi & Jaringan Komputer pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-sist-6-688",
    "number": 688,
    "sectionNumber": 6,
    "subtest": "SKB",
    "topic": "Formasi Sistem Informasi & Jaringan Komputer",
    "section": "BAB 4: SKB - Komputer & TI",
    "question": "Ilmuwan yang menemukan telegraf elektrik dan kode transmisi alfabet adalah:",
    "options": [
      {
        "label": "A",
        "text": "Alexander Graham Bell",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Timothy Berners Lee",
        "weight": 0
      },
      {
        "label": "C",
        "text": "John Napier",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Johan Carolus",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Samuel Finley Breese Morse",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Formasi Sistem Informasi & Jaringan Komputer pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Sistem Informasi & Jaringan Komputer",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Formasi Sistem Informasi & Jaringan Komputer pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-sist-7-689",
    "number": 689,
    "sectionNumber": 7,
    "subtest": "SKB",
    "topic": "Formasi Sistem Informasi & Jaringan Komputer",
    "section": "BAB 4: SKB - Komputer & TI",
    "question": "Berikut ini yang merupakan ciri dari komputer generasi kedua adalah:",
    "options": [
      {
        "label": "A",
        "text": "Penggunaan Large Scale Integration (LSI)",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Penggunaan Very Large Scale Integration (VLSI)",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Penggunaan Integrated Circuit (IC)",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Penggunaan tube vacuum dan silinder magnetik",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Penggunaan transistor",
        "weight": 5
      }
    ],
    "answer": "E",
    "key": "E",
    "explanation": "Kunci Jawaban Resmi: E. Sesuai materi Formasi Sistem Informasi & Jaringan Komputer pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Sistem Informasi & Jaringan Komputer",
    "kunci": "E",
    "pembahasan": "Kunci Jawaban Resmi: E. Sesuai materi Formasi Sistem Informasi & Jaringan Komputer pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-sist-8-690",
    "number": 690,
    "sectionNumber": 8,
    "subtest": "SKB",
    "topic": "Formasi Sistem Informasi & Jaringan Komputer",
    "section": "BAB 4: SKB - Komputer & TI",
    "question": "Berikut ini yang termasuk komputer generasi pertama adalah:",
    "options": [
      {
        "label": "A",
        "text": "UNIVAC II",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Larc",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Apple II",
        "weight": 0
      },
      {
        "label": "D",
        "text": "PDP-11",
        "weight": 0
      },
      {
        "label": "E",
        "text": "UNIVAC 1107",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kunci Jawaban Resmi: A. Sesuai materi Formasi Sistem Informasi & Jaringan Komputer pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Sistem Informasi & Jaringan Komputer",
    "kunci": "A",
    "pembahasan": "Kunci Jawaban Resmi: A. Sesuai materi Formasi Sistem Informasi & Jaringan Komputer pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-sist-9-691",
    "number": 691,
    "sectionNumber": 9,
    "subtest": "SKB",
    "topic": "Formasi Sistem Informasi & Jaringan Komputer",
    "section": "BAB 4: SKB - Komputer & TI",
    "question": "Bahasa pemrograman tingkat tinggi yang mulai digunakan pada komputer generasi kedua adalah:",
    "options": [
      {
        "label": "A",
        "text": "Delphi",
        "weight": 0
      },
      {
        "label": "B",
        "text": "HTML",
        "weight": 0
      },
      {
        "label": "C",
        "text": "C++",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Cobol",
        "weight": 5
      },
      {
        "label": "E",
        "text": "Java",
        "weight": 0
      }
    ],
    "answer": "D",
    "key": "D",
    "explanation": "Kunci Jawaban Resmi: D. Sesuai materi Formasi Sistem Informasi & Jaringan Komputer pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Sistem Informasi & Jaringan Komputer",
    "kunci": "D",
    "pembahasan": "Kunci Jawaban Resmi: D. Sesuai materi Formasi Sistem Informasi & Jaringan Komputer pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  },
  {
    "id": "cpns-bip-skb-formasi-sist-10-692",
    "number": 692,
    "sectionNumber": 10,
    "subtest": "SKB",
    "topic": "Formasi Sistem Informasi & Jaringan Komputer",
    "section": "BAB 4: SKB - Komputer & TI",
    "question": "Istilah yang digunakan untuk komputer saku portabel yang dapat digenggam adalah:",
    "options": [
      {
        "label": "A",
        "text": "Laptop",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Palmtop",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Tablet PC",
        "weight": 0
      },
      {
        "label": "D",
        "text": "PC",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Handphone",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kunci Jawaban Resmi: B. Sesuai materi Formasi Sistem Informasi & Jaringan Komputer pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia).",
    "kategori": "SKB",
    "subkategori": "Formasi Sistem Informasi & Jaringan Komputer",
    "kunci": "B",
    "pembahasan": "Kunci Jawaban Resmi: B. Sesuai materi Formasi Sistem Informasi & Jaringan Komputer pada Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)."
  }
];

/**
 * Deteksi otomatis apakah berkas yang diunggah adalah Buku Panduan CPNS CAT
 */
export function isPanduanCpnsBook(fileName = "", textContent = ""): boolean {
  const lowerName = (fileName || "").toLowerCase();
  const lowerText = (textContent || "").toLowerCase();

  const nameMatch =
    lowerName.includes("cendekiapedia") ||
    lowerName.includes("panduan-lolos") ||
    lowerName.includes("panduan_lolos") ||
    lowerName.includes("panduan lolos") ||
    (lowerName.includes("panduan") && lowerName.includes("cpns")) ||
    (lowerName.includes("buku") && lowerName.includes("cpns")) ||
    lowerName.includes("buku cpns") ||
    (lowerName.includes("modul") && lowerName.includes("cpns")) ||
    (lowerName.includes("sistem") && lowerName.includes("cat")) ||
    (lowerName.includes("bip") && lowerName.includes("cpns"));

  const textMatch =
    lowerText.includes("panduan lolos tes cpns") ||
    lowerText.includes("cendekiapedia") ||
    lowerText.includes("dwi shanty proboningrum") ||
    lowerText.includes("mohammad jauhar") ||
    lowerText.includes("bhuana ilmu populer") ||
    lowerText.includes("sistem cat edisi terupdate");

  return Boolean(nameMatch || textMatch);
}

/**
 * Dapatkan soal yang difilter berdasarkan Subtes / Bab
 */
export function getPanduanCpnsQuestions(filterSubtest?: string): PanduanQuestion[] {
  if (!filterSubtest || filterSubtest === "SEMUA") {
    return PANDUAN_CPNS_QUESTIONS;
  }
  return PANDUAN_CPNS_QUESTIONS.filter((q) => q.subtest === filterSubtest);
}

/**
 * Modul pembelajaran terstruktur untuk mode impor materi
 */
export function getPanduanCpnsMateri() {
  return {
    type: "MATERI",
    title: "Masteri Lengkap Buku Panduan Lolos Tes CPNS Sistem CAT (Edisi BIP Gramedia)",
    subtest: "TWK",
    topic: "Kurikulum Komprehensif SKD & SKB",
    overview:
      "Modul kurikulum komprehensif terstruktur dari Buku Panduan Lolos Tes CPNS Sistem CAT (208 halaman). Mencakup 4 pilar utama: Tes Wawasan Kebangsaan (Pancasila, UUD 1945, Bhinneka Tunggal Ika, Tata Negara, Kebijakan), Tes Intelegensia Umum (Verbal, Numerik, Penalaran Analitis), Tes Karakteristik Pribadi (Integritas, Pelayanan, Inovasi), dan Seleksi Kompetensi Bidang (9 Formasi).",
    sections: [
      {
        heading: "Bab 1: Tes Wawasan Kebangsaan (TWK)",
        content:
          "Fokus pada penguasaan 4 Pilar Kebangsaan: Pancasila sebagai ideologi dan falsafah bangsa, UUD 1945 beserta amandemen I-IV, Bhinneka Tunggal Ika dalam masyarakat multikultural, Sistem Tata Negara & Hubungan Pusat-Daerah, Kebijakan Publik pemerintah, serta Kemampuan Bahasa Indonesia yang baik dan benar (PUEBI)."
      },
      {
        heading: "Bab 2: Tes Intelegensia Umum (TIU)",
        content:
          "Mengasah kemampuan verbal (Sinonim, Antonim, Analogi, Perbendaharaan Kata), kemampuan numerik (Aritmetika berhitung cepat, Deret/Seri angka dan huruf, Logika aljabar, dan Soal Cerita matematika), serta Berpikir Logis & Analitis (Silogisme formal, Urutan analitis, dan Logika penarikan kesimpulan)."
      },
      {
        heading: "Bab 3: Tes Karakteristik Pribadi (TKP)",
        content:
          "Mengukur integritas diri, komitmen pada etika ASN ber-AKHLAK, semangat berprestasi, orientasi pelayanan publik, adaptasi di lingkungan baru, pengendalian emosi dan kesabaran, kerja mandiri tuntas, pembelajaran berkelanjutan, kerja tim lintas divisi, kepemimpinan menggerakkan orang lain, dan kreativitas inovatif."
      },
      {
        heading: "Bab 4: Seleksi Kompetensi Bidang (SKB / TKB)",
        content:
          "Materi seleksi kompetensi bidang untuk 9 formasi fungsional prioritas nasional: Tenaga Pendidik Guru, Tenaga Medis Kesehatan, Akuntansi & Keuangan, Hukum, Manajemen Organisasi, Psikologi, Administrasi Perkantoran & Negara, Ekonomi Pembangunan, serta Sistem Informasi & Jaringan Komputer."
      }
    ],
    tables: [
      {
        title: "Struktur Soal & Bobot Penilaian Buku Panduan CPNS",
        headers: ["Bagian Ujian", "Jumlah Sub-Topik", "Jumlah Soal", "Skema Penilaian"],
        rows: [
          ["Bab 1: TWK", "9 Topik", "345 Soal", "Benar = 5, Salah = 0"],
          ["Bab 2: TIU", "13 Topik", "154 Soal", "Benar = 5, Salah = 0"],
          ["Bab 3: TKP", "11 Topik", "103 Soal", "Gradasi Skor 1 - 5"],
          ["Bab 4: SKB", "9 Formasi", "90 Soal", "Benar = 5, Salah = 0"]
        ]
      }
    ],
    mnemonics: [
      "TWK: Pahami nilai filosofis dan konteks sejarah, bukan sekadar menghafal tanggal.",
      "TIU: Eliminasi opsi jawaban ekstrim terlebih dahulu untuk menghemat waktu.",
      "TKP: Pilihlah opsi yang berorientasi pada integritas tertinggi, pelayanan publik prima, dan solusi nyata tanpa pamrih."
    ],
    quizQuestions: PANDUAN_CPNS_QUESTIONS.slice(0, 10).map((q) => ({
      question: q.question,
      options: q.options.map((o) => `${o.label}. ${o.text}`),
      answer: q.answer,
      explanation: q.explanation
    }))
  };
}
