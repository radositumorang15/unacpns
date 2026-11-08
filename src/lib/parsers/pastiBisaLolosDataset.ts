/**
 * DATASET RESMI BUKU PASTI BISA LOLOS TES CPNS & PEGAWAI BUMN
 * Penerbit Cmedia (306 Halaman)
 * Penulis: Nurul Hudha, S.Si., M.M., Ihwan S.N., S.Psi., Siswi Yuni P., S.Psi.
 * 
 * Terstruktur Lengkap:
 * - Kemampuan Verbal (Sinonim, Antonim, Analogi, Pengelompokan Kata)
 * - Kemampuan Numerik (Aritmetika Berhitung Cepat, Seri Angka, Seri Huruf, Soal Cerita)
 * - Kemampuan Logika (Logika Analitik, Silogisme, Penalaran Logis)
 * - Pengetahuan Umum & TWK (Pancasila, UUD 1945, Tata Negara, Kebijakan, Bhs Indonesia, Bhs Inggris)
 */

export interface PastiBisaOption {
  label: string;
  text: string;
  weight: number;
}

export interface PastiBisaQuestion {
  id: string;
  number: number;
  sectionNumber: number;
  subtest: "TWK" | "TIU" | "TKP";
  topic: string;
  section: string;
  question: string;
  options: PastiBisaOption[];
  answer: string;
  key: string;
  explanation: string;
  kategori: string;
  subkategori: string;
  kunci: string;
  pembahasan: string;
}

export const PASTI_BISA_LOLOS_STATS = {
  "total": 133,
  "twk": 10,
  "tiu": 123,
  "tkp": 0,
  "sectionsCount": 16
};

export const PASTI_BISA_LOLOS_QUESTIONS: PastiBisaQuestion[] = [
  {
    "id": "pb-sinonim-1",
    "number": 1,
    "sectionNumber": 1,
    "subtest": "TIU",
    "topic": "TIU - Sinonim",
    "section": "Bagian 1A: Kemampuan Verbal - Sinonim",
    "question": "AGITASI = ...",
    "options": [
      {
        "label": "A",
        "text": "Hasutan",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Penyerangan",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Pembelaan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Penentangan",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Penyelidikan",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Agitasi berarti hasutan atau tindakan menggerakkan massa dengan memicu kemarahan/kegelisahan.",
    "kategori": "TIU",
    "subkategori": "Sinonim",
    "kunci": "A",
    "pembahasan": "Agitasi berarti hasutan atau tindakan menggerakkan massa dengan memicu kemarahan/kegelisahan."
  },
  {
    "id": "pb-sinonim-2",
    "number": 2,
    "sectionNumber": 2,
    "subtest": "TIU",
    "topic": "TIU - Sinonim",
    "section": "Bagian 1A: Kemampuan Verbal - Sinonim",
    "question": "DELIK = ...",
    "options": [
      {
        "label": "A",
        "text": "Tindak pidana",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Pelanggaran etika",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Kekeliruan data",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Tuntutan perdata",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Gugatan hukum",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Delik adalah perbuatan yang dapat dikenakan hukuman karena merupakan tindak pidana pelanggaran undang-undang.",
    "kategori": "TIU",
    "subkategori": "Sinonim",
    "kunci": "A",
    "pembahasan": "Delik adalah perbuatan yang dapat dikenakan hukuman karena merupakan tindak pidana pelanggaran undang-undang."
  },
  {
    "id": "pb-sinonim-3",
    "number": 3,
    "sectionNumber": 3,
    "subtest": "TIU",
    "topic": "TIU - Sinonim",
    "section": "Bagian 1A: Kemampuan Verbal - Sinonim",
    "question": "EVOKASI = ...",
    "options": [
      {
        "label": "A",
        "text": "Pengingatan",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Penyelamatan",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Penggugah rasa",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Pemberdayaan",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Perlindungan",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Evokasi bermakna daya pembangkit atau penggugah rasa dan emosi.",
    "kategori": "TIU",
    "subkategori": "Sinonim",
    "kunci": "A",
    "pembahasan": "Evokasi bermakna daya pembangkit atau penggugah rasa dan emosi."
  },
  {
    "id": "pb-sinonim-4",
    "number": 4,
    "sectionNumber": 4,
    "subtest": "TIU",
    "topic": "TIU - Sinonim",
    "section": "Bagian 1A: Kemampuan Verbal - Sinonim",
    "question": "FRIKSI = ...",
    "options": [
      {
        "label": "A",
        "text": "Perpecahan / Gesekan",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Penggabungan",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Kestabilan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Kesepakatan",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Kelenturan",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Friksi berarti pergeseran, pergesekan, atau perselisihan yang menimbulkan benturan kepentingan.",
    "kategori": "TIU",
    "subkategori": "Sinonim",
    "kunci": "A",
    "pembahasan": "Friksi berarti pergeseran, pergesekan, atau perselisihan yang menimbulkan benturan kepentingan."
  },
  {
    "id": "pb-sinonim-5",
    "number": 5,
    "sectionNumber": 5,
    "subtest": "TIU",
    "topic": "TIU - Sinonim",
    "section": "Bagian 1A: Kemampuan Verbal - Sinonim",
    "question": "TENTATIF = ...",
    "options": [
      {
        "label": "A",
        "text": "Mutlak",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Terjadwal",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Belum pasti",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Tepat waktu",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Ketetapan",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Tentatif berarti masih dapat berubah, bersifat sementara, atau belum pasti.",
    "kategori": "TIU",
    "subkategori": "Sinonim",
    "kunci": "A",
    "pembahasan": "Tentatif berarti masih dapat berubah, bersifat sementara, atau belum pasti."
  },
  {
    "id": "pb-sinonim-6",
    "number": 6,
    "sectionNumber": 6,
    "subtest": "TIU",
    "topic": "TIU - Sinonim",
    "section": "Bagian 1A: Kemampuan Verbal - Sinonim",
    "question": "SPORADIS = ...",
    "options": [
      {
        "label": "A",
        "text": "Kadang-kadang",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Berkala",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Terus-menerus",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Serempak",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Merata",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Sporadis berarti tidak tentu waktu terjadinya, jarang, atau kadang-kadang saja.",
    "kategori": "TIU",
    "subkategori": "Sinonim",
    "kunci": "A",
    "pembahasan": "Sporadis berarti tidak tentu waktu terjadinya, jarang, atau kadang-kadang saja."
  },
  {
    "id": "pb-sinonim-7",
    "number": 7,
    "sectionNumber": 7,
    "subtest": "TIU",
    "topic": "TIU - Sinonim",
    "section": "Bagian 1A: Kemampuan Verbal - Sinonim",
    "question": "AMBIGU = ...",
    "options": [
      {
        "label": "A",
        "text": "Bermakna ganda",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Jelas",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Tegas",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Pasti",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Bermakna tunggal",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Ambigu berarti mempunyai lebih dari satu arti atau bermakna ganda.",
    "kategori": "TIU",
    "subkategori": "Sinonim",
    "kunci": "A",
    "pembahasan": "Ambigu berarti mempunyai lebih dari satu arti atau bermakna ganda."
  },
  {
    "id": "pb-sinonim-8",
    "number": 8,
    "sectionNumber": 8,
    "subtest": "TIU",
    "topic": "TIU - Sinonim",
    "section": "Bagian 1A: Kemampuan Verbal - Sinonim",
    "question": "BONAFIDE = ...",
    "options": [
      {
        "label": "A",
        "text": "Tergolong kaya",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Dapat dipercaya",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Resmi terdaftar",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Terbesar",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Bermutu tinggi",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Bonafide berarti dapat dipercaya dengan baik, jujur, dan memiliki integritas terpercaya.",
    "kategori": "TIU",
    "subkategori": "Sinonim",
    "kunci": "A",
    "pembahasan": "Bonafide berarti dapat dipercaya dengan baik, jujur, dan memiliki integritas terpercaya."
  },
  {
    "id": "pb-sinonim-9",
    "number": 9,
    "sectionNumber": 9,
    "subtest": "TIU",
    "topic": "TIU - Sinonim",
    "section": "Bagian 1A: Kemampuan Verbal - Sinonim",
    "question": "DIKOTOMI = ...",
    "options": [
      {
        "label": "A",
        "text": "Digabungkan",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Dibagi dua",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Diurutkan bertingkat",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Dihapus",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Diseragamkan",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Dikotomi adalah pembagian menjadi dua kelompok atau bagian yang saling bertentangan.",
    "kategori": "TIU",
    "subkategori": "Sinonim",
    "kunci": "A",
    "pembahasan": "Dikotomi adalah pembagian menjadi dua kelompok atau bagian yang saling bertentangan."
  },
  {
    "id": "pb-sinonim-10",
    "number": 10,
    "sectionNumber": 10,
    "subtest": "TIU",
    "topic": "TIU - Sinonim",
    "section": "Bagian 1A: Kemampuan Verbal - Sinonim",
    "question": "EKLIPSI = ...",
    "options": [
      {
        "label": "A",
        "text": "Khatulistiwa",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Gerhana",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Peredaran",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Gugusan bintang",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Komet",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Eklipsi dalam astronomi bermakna peristiwa gerhana atau tutupan benda langit.",
    "kategori": "TIU",
    "subkategori": "Sinonim",
    "kunci": "A",
    "pembahasan": "Eklipsi dalam astronomi bermakna peristiwa gerhana atau tutupan benda langit."
  },
  {
    "id": "pb-sinonim-11",
    "number": 11,
    "sectionNumber": 11,
    "subtest": "TIU",
    "topic": "TIU - Sinonim",
    "section": "Bagian 1A: Kemampuan Verbal - Sinonim",
    "question": "FASILITAS = ...",
    "options": [
      {
        "label": "A",
        "text": "Kemewahan",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Kemudahan",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Kewajiban",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Kelonggaran waktu",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Hak istimewa",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Fasilitas adalah segala sesuatu yang memperlancar atau memberi kemudahan dalam tugas.",
    "kategori": "TIU",
    "subkategori": "Sinonim",
    "kunci": "A",
    "pembahasan": "Fasilitas adalah segala sesuatu yang memperlancar atau memberi kemudahan dalam tugas."
  },
  {
    "id": "pb-sinonim-12",
    "number": 12,
    "sectionNumber": 12,
    "subtest": "TIU",
    "topic": "TIU - Sinonim",
    "section": "Bagian 1A: Kemampuan Verbal - Sinonim",
    "question": "GENEALOGI = ...",
    "options": [
      {
        "label": "A",
        "text": "Asal usul kata",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Silsilah keturunan",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Perkembangan bumi",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Karakter individu",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Struktur organ",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Genealogi berarti garis keturunan atau silsilah asal usul keluarga/leluhur.",
    "kategori": "TIU",
    "subkategori": "Sinonim",
    "kunci": "A",
    "pembahasan": "Genealogi berarti garis keturunan atau silsilah asal usul keluarga/leluhur."
  },
  {
    "id": "pb-sinonim-13",
    "number": 13,
    "sectionNumber": 13,
    "subtest": "TIU",
    "topic": "TIU - Sinonim",
    "section": "Bagian 1A: Kemampuan Verbal - Sinonim",
    "question": "HIBRIDISASI = ...",
    "options": [
      {
        "label": "A",
        "text": "Penyilangan",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Penggandaan",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Pemurnian",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Pemisahan bibit",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Penyemaian",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Hibridisasi adalah perkawinan silang antara varietas atau spesies berbeda untuk menghasilkan bibit unggul.",
    "kategori": "TIU",
    "subkategori": "Sinonim",
    "kunci": "A",
    "pembahasan": "Hibridisasi adalah perkawinan silang antara varietas atau spesies berbeda untuk menghasilkan bibit unggul."
  },
  {
    "id": "pb-sinonim-14",
    "number": 14,
    "sectionNumber": 14,
    "subtest": "TIU",
    "topic": "TIU - Sinonim",
    "section": "Bagian 1A: Kemampuan Verbal - Sinonim",
    "question": "IMBAS = ...",
    "options": [
      {
        "label": "A",
        "text": "Dampak / Akibat",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Penyebab",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Dorongan awal",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Tujuan akhir",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Pencegahan",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Imbas bermakna akibat langsung, pengaruh, atau dampak yang timbul dari suatu peristiwa.",
    "kategori": "TIU",
    "subkategori": "Sinonim",
    "kunci": "A",
    "pembahasan": "Imbas bermakna akibat langsung, pengaruh, atau dampak yang timbul dari suatu peristiwa."
  },
  {
    "id": "pb-sinonim-15",
    "number": 15,
    "sectionNumber": 15,
    "subtest": "TIU",
    "topic": "TIU - Sinonim",
    "section": "Bagian 1A: Kemampuan Verbal - Sinonim",
    "question": "JELAGA = ...",
    "options": [
      {
        "label": "A",
        "text": "Debu tanah",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Abu vulkanik",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Butiran arang halus",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Uap air",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Bara api",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Jelaga adalah butir-butir arang halus dan hitam yang mengepul dari asap lampu atau cerobong.",
    "kategori": "TIU",
    "subkategori": "Sinonim",
    "kunci": "A",
    "pembahasan": "Jelaga adalah butir-butir arang halus dan hitam yang mengepul dari asap lampu atau cerobong."
  },
  {
    "id": "pb-sinonim-16",
    "number": 16,
    "sectionNumber": 16,
    "subtest": "TIU",
    "topic": "TIU - Sinonim",
    "section": "Bagian 1A: Kemampuan Verbal - Sinonim",
    "question": "KOLUSI = ...",
    "options": [
      {
        "label": "A",
        "text": "Permufakatan jahat",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Kerja sama bisnis",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Penyalahgunaan wewenang",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Penipuan publik",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Pencucian uang",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kolusi adalah kerja sama rahasia atau permufakatan melawan hukum demi keuntungan pribadi/kelompok.",
    "kategori": "TIU",
    "subkategori": "Sinonim",
    "kunci": "A",
    "pembahasan": "Kolusi adalah kerja sama rahasia atau permufakatan melawan hukum demi keuntungan pribadi/kelompok."
  },
  {
    "id": "pb-sinonim-17",
    "number": 17,
    "sectionNumber": 17,
    "subtest": "TIU",
    "topic": "TIU - Sinonim",
    "section": "Bagian 1A: Kemampuan Verbal - Sinonim",
    "question": "LEGALITAS = ...",
    "options": [
      {
        "label": "A",
        "text": "Keadilan",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Kekuatan",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Keabsahan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Kewenangan",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Kewajiban hukum",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Legalitas merupakan keadaan sah atau keabsahan suatu perbuatan berdasarkan undang-undang.",
    "kategori": "TIU",
    "subkategori": "Sinonim",
    "kunci": "A",
    "pembahasan": "Legalitas merupakan keadaan sah atau keabsahan suatu perbuatan berdasarkan undang-undang."
  },
  {
    "id": "pb-sinonim-18",
    "number": 18,
    "sectionNumber": 18,
    "subtest": "TIU",
    "topic": "TIU - Sinonim",
    "section": "Bagian 1A: Kemampuan Verbal - Sinonim",
    "question": "MOBILITAS = ...",
    "options": [
      {
        "label": "A",
        "text": "Daya dorong",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Kecepatan tinggi",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Gerak berpindah",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Kemampuan fisik",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Kestabilan posisi",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Mobilitas berarti kesiapan atau kemampuan untuk bergerak dan berpindah tempat dengan mudah.",
    "kategori": "TIU",
    "subkategori": "Sinonim",
    "kunci": "A",
    "pembahasan": "Mobilitas berarti kesiapan atau kemampuan untuk bergerak dan berpindah tempat dengan mudah."
  },
  {
    "id": "pb-sinonim-19",
    "number": 19,
    "sectionNumber": 19,
    "subtest": "TIU",
    "topic": "TIU - Sinonim",
    "section": "Bagian 1A: Kemampuan Verbal - Sinonim",
    "question": "NUANSA = ...",
    "options": [
      {
        "label": "A",
        "text": "Warna dominan",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Perbedaan halus",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Keindahan alam",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Suasana batin",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Cahaya redup",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Nuansa bermakna variasi atau perbedaan makna/tingkatan warna yang sangat halus dan kecil.",
    "kategori": "TIU",
    "subkategori": "Sinonim",
    "kunci": "A",
    "pembahasan": "Nuansa bermakna variasi atau perbedaan makna/tingkatan warna yang sangat halus dan kecil."
  },
  {
    "id": "pb-sinonim-20",
    "number": 20,
    "sectionNumber": 20,
    "subtest": "TIU",
    "topic": "TIU - Sinonim",
    "section": "Bagian 1A: Kemampuan Verbal - Sinonim",
    "question": "ORTODOKS = ...",
    "options": [
      {
        "label": "A",
        "text": "Modern",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Kuno / Konvensional",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Radikal",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Fleksibel",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Sempurna",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Ortodoks berarti berpegang teguh pada pandangan/ajaran tradisional atau konvensional.",
    "kategori": "TIU",
    "subkategori": "Sinonim",
    "kunci": "A",
    "pembahasan": "Ortodoks berarti berpegang teguh pada pandangan/ajaran tradisional atau konvensional."
  },
  {
    "id": "pb-sinonim-21",
    "number": 21,
    "sectionNumber": 21,
    "subtest": "TIU",
    "topic": "TIU - Sinonim",
    "section": "Bagian 1A: Kemampuan Verbal - Sinonim",
    "question": "PEDAGOGI = ...",
    "options": [
      {
        "label": "A",
        "text": "Citra",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Pengajaran",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Modern",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Keilmuan",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Pendidikan karakter",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Pedagogi adalah ilmu atau seni dalam pengajaran dan pendidikan anak.",
    "kategori": "TIU",
    "subkategori": "Sinonim",
    "kunci": "A",
    "pembahasan": "Pedagogi adalah ilmu atau seni dalam pengajaran dan pendidikan anak."
  },
  {
    "id": "pb-sinonim-22",
    "number": 22,
    "sectionNumber": 22,
    "subtest": "TIU",
    "topic": "TIU - Sinonim",
    "section": "Bagian 1A: Kemampuan Verbal - Sinonim",
    "question": "RESIPROKAL = ...",
    "options": [
      {
        "label": "A",
        "text": "Saling berbalasan",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Berkesinambungan",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Bertepuk sebelah tangan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Searah",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Tertutup",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Resiprokal bermakna bersifat saling berbalasan atau timbal balik.",
    "kategori": "TIU",
    "subkategori": "Sinonim",
    "kunci": "A",
    "pembahasan": "Resiprokal bermakna bersifat saling berbalasan atau timbal balik."
  },
  {
    "id": "pb-sinonim-23",
    "number": 23,
    "sectionNumber": 23,
    "subtest": "TIU",
    "topic": "TIU - Sinonim",
    "section": "Bagian 1A: Kemampuan Verbal - Sinonim",
    "question": "SINERGI = ...",
    "options": [
      {
        "label": "A",
        "text": "Kerja sama padu",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Persaingan ketat",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Pemberdayaan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Kemandirian",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Pemisahan",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Sinergi adalah paduan kerja sama yang menghasilkan manfaat lebih besar dari penjumlahan masing-masing bagian.",
    "kategori": "TIU",
    "subkategori": "Sinonim",
    "kunci": "A",
    "pembahasan": "Sinergi adalah paduan kerja sama yang menghasilkan manfaat lebih besar dari penjumlahan masing-masing bagian."
  },
  {
    "id": "pb-sinonim-24",
    "number": 24,
    "sectionNumber": 24,
    "subtest": "TIU",
    "topic": "TIU - Sinonim",
    "section": "Bagian 1A: Kemampuan Verbal - Sinonim",
    "question": "TRANSENDEN = ...",
    "options": [
      {
        "label": "A",
        "text": "Luar biasa / Abstrak",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Biasa saja",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Duniawi",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Terjangkau",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Sederhana",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Transenden bermakna melampaui batas pengalaman manusia atau di luar batas kemampuan nalar biasa.",
    "kategori": "TIU",
    "subkategori": "Sinonim",
    "kunci": "A",
    "pembahasan": "Transenden bermakna melampaui batas pengalaman manusia atau di luar batas kemampuan nalar biasa."
  },
  {
    "id": "pb-sinonim-25",
    "number": 25,
    "sectionNumber": 25,
    "subtest": "TIU",
    "topic": "TIU - Sinonim",
    "section": "Bagian 1A: Kemampuan Verbal - Sinonim",
    "question": "URGENSI = ...",
    "options": [
      {
        "label": "A",
        "text": "Keharusan mendesak",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Pilihan opsional",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Kewenangan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Rencana masa depan",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Hambatan",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Urgensi berarti keharusan yang mendesak atau hal yang sangat penting untuk segera diselesaikan.",
    "kategori": "TIU",
    "subkategori": "Sinonim",
    "kunci": "A",
    "pembahasan": "Urgensi berarti keharusan yang mendesak atau hal yang sangat penting untuk segera diselesaikan."
  },
  {
    "id": "pb-sinonim-26",
    "number": 26,
    "sectionNumber": 26,
    "subtest": "TIU",
    "topic": "TIU - Sinonim",
    "section": "Bagian 1A: Kemampuan Verbal - Sinonim",
    "question": "VANDALISME = ...",
    "options": [
      {
        "label": "A",
        "text": "Perbaikan",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Perusakan",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Pembersihan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Pengecatan",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Renovasi",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Vandalisme adalah perbuatan merusak dan menghancurkan hasil karya seni atau barang publik secara kasar.",
    "kategori": "TIU",
    "subkategori": "Sinonim",
    "kunci": "A",
    "pembahasan": "Vandalisme adalah perbuatan merusak dan menghancurkan hasil karya seni atau barang publik secara kasar."
  },
  {
    "id": "pb-sinonim-27",
    "number": 27,
    "sectionNumber": 27,
    "subtest": "TIU",
    "topic": "TIU - Sinonim",
    "section": "Bagian 1A: Kemampuan Verbal - Sinonim",
    "question": "WACANA = ...",
    "options": [
      {
        "label": "A",
        "text": "Komunikasi verbal",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Gagasan tertutup",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Khayalan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Bantahan",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Kritik",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Wacana adalah satuan bahasa lengkap yang direalisasikan dalam bentuk karangan atau percakapan.",
    "kategori": "TIU",
    "subkategori": "Sinonim",
    "kunci": "A",
    "pembahasan": "Wacana adalah satuan bahasa lengkap yang direalisasikan dalam bentuk karangan atau percakapan."
  },
  {
    "id": "pb-sinonim-28",
    "number": 28,
    "sectionNumber": 28,
    "subtest": "TIU",
    "topic": "TIU - Sinonim",
    "section": "Bagian 1A: Kemampuan Verbal - Sinonim",
    "question": "YURISDIKSI = ...",
    "options": [
      {
        "label": "A",
        "text": "Wilayah hukum",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Kekuatan militer",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Perjanjian batas",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Kedaulatan udara",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Garis pantai",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Yurisdiksi adalah daerah lingkungan kerja dan kekuasaan kehakiman / hukum.",
    "kategori": "TIU",
    "subkategori": "Sinonim",
    "kunci": "A",
    "pembahasan": "Yurisdiksi adalah daerah lingkungan kerja dan kekuasaan kehakiman / hukum."
  },
  {
    "id": "pb-sinonim-29",
    "number": 29,
    "sectionNumber": 29,
    "subtest": "TIU",
    "topic": "TIU - Sinonim",
    "section": "Bagian 1A: Kemampuan Verbal - Sinonim",
    "question": "ZENIT = ...",
    "options": [
      {
        "label": "A",
        "text": "Titik puncak",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Titik nadir",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Cakrawala",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Garis dasar",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Pusat bumi",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Zenit adalah titik di angkasa yang berada tepat lurus di atas kepala pengamat (puncak tertinggi).",
    "kategori": "TIU",
    "subkategori": "Sinonim",
    "kunci": "A",
    "pembahasan": "Zenit adalah titik di angkasa yang berada tepat lurus di atas kepala pengamat (puncak tertinggi)."
  },
  {
    "id": "pb-sinonim-30",
    "number": 30,
    "sectionNumber": 30,
    "subtest": "TIU",
    "topic": "TIU - Sinonim",
    "section": "Bagian 1A: Kemampuan Verbal - Sinonim",
    "question": "AKREDITASI = ...",
    "options": [
      {
        "label": "A",
        "text": "Pengakuan resmi",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Peringkat nilai",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Ujian akhir",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Surat keterangan",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Evaluasi berkala",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Akreditasi adalah pengakuan terhadap kelayakan suatu lembaga berdasarkan standar resmi.",
    "kategori": "TIU",
    "subkategori": "Sinonim",
    "kunci": "A",
    "pembahasan": "Akreditasi adalah pengakuan terhadap kelayakan suatu lembaga berdasarkan standar resmi."
  },
  {
    "id": "pb-sinonim-31",
    "number": 31,
    "sectionNumber": 31,
    "subtest": "TIU",
    "topic": "TIU - Sinonim",
    "section": "Bagian 1A: Kemampuan Verbal - Sinonim",
    "question": "BAKU = ...",
    "options": [
      {
        "label": "A",
        "text": "Standar",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Keras",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Utama",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Pokok",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Tradisional",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Baku berarti tolok ukur yang berlaku untuk kuantitas atau kualitas yang telah ditetapkan (standar).",
    "kategori": "TIU",
    "subkategori": "Sinonim",
    "kunci": "A",
    "pembahasan": "Baku berarti tolok ukur yang berlaku untuk kuantitas atau kualitas yang telah ditetapkan (standar)."
  },
  {
    "id": "pb-sinonim-32",
    "number": 32,
    "sectionNumber": 32,
    "subtest": "TIU",
    "topic": "TIU - Sinonim",
    "section": "Bagian 1A: Kemampuan Verbal - Sinonim",
    "question": "CITRA = ...",
    "options": [
      {
        "label": "A",
        "text": "Gambaran",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Bayangan nyata",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Cahaya",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Pujian",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Status sosial",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Citra adalah gambaran mental atau kesan publik terhadap pribadi atau lembaga.",
    "kategori": "TIU",
    "subkategori": "Sinonim",
    "kunci": "A",
    "pembahasan": "Citra adalah gambaran mental atau kesan publik terhadap pribadi atau lembaga."
  },
  {
    "id": "pb-sinonim-33",
    "number": 33,
    "sectionNumber": 33,
    "subtest": "TIU",
    "topic": "TIU - Sinonim",
    "section": "Bagian 1A: Kemampuan Verbal - Sinonim",
    "question": "DEDUKSI = ...",
    "options": [
      {
        "label": "A",
        "text": "Penarikan kesimpulan",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Pengurangan",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Penyelidikan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Pembuktian",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Pengamatan",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Deduksi adalah penarikan kesimpulan dari keadaan umum ke keadaan yang khusus.",
    "kategori": "TIU",
    "subkategori": "Sinonim",
    "kunci": "A",
    "pembahasan": "Deduksi adalah penarikan kesimpulan dari keadaan umum ke keadaan yang khusus."
  },
  {
    "id": "pb-sinonim-34",
    "number": 34,
    "sectionNumber": 34,
    "subtest": "TIU",
    "topic": "TIU - Sinonim",
    "section": "Bagian 1A: Kemampuan Verbal - Sinonim",
    "question": "EMPATI = ...",
    "options": [
      {
        "label": "A",
        "text": "Ikut merasakan",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Rasa kasihan semata",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Penolakan halus",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Ketaatan",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Keberanian",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Empati adalah kemampuan memahami dan merasakan perasaan atau keadaan orang lain.",
    "kategori": "TIU",
    "subkategori": "Sinonim",
    "kunci": "A",
    "pembahasan": "Empati adalah kemampuan memahami dan merasakan perasaan atau keadaan orang lain."
  },
  {
    "id": "pb-sinonim-35",
    "number": 35,
    "sectionNumber": 35,
    "subtest": "TIU",
    "topic": "TIU - Sinonim",
    "section": "Bagian 1A: Kemampuan Verbal - Sinonim",
    "question": "FLUKTUASI = ...",
    "options": [
      {
        "label": "A",
        "text": "Gejolak naik-turun",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Kestabilan harga",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Penurunan drastis",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Kenaikan bertahap",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Pemberhentian",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Fluktuasi adalah kondisi yang tidak tetap, bergejolak, atau naik-turun.",
    "kategori": "TIU",
    "subkategori": "Sinonim",
    "kunci": "A",
    "pembahasan": "Fluktuasi adalah kondisi yang tidak tetap, bergejolak, atau naik-turun."
  },
  {
    "id": "pb-sinonim-36",
    "number": 36,
    "sectionNumber": 36,
    "subtest": "TIU",
    "topic": "TIU - Sinonim",
    "section": "Bagian 1A: Kemampuan Verbal - Sinonim",
    "question": "HEGEMONI = ...",
    "options": [
      {
        "label": "A",
        "text": "Dominasi / Kepemimpinan",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Pemberontakan",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Kekalahan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Perjanjian damai",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Aliansi bebas",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Hegemoni adalah pengaruh atau dominasi kepemimpinan satu negara/kelompok atas kelompok lain.",
    "kategori": "TIU",
    "subkategori": "Sinonim",
    "kunci": "A",
    "pembahasan": "Hegemoni adalah pengaruh atau dominasi kepemimpinan satu negara/kelompok atas kelompok lain."
  },
  {
    "id": "pb-sinonim-37",
    "number": 37,
    "sectionNumber": 37,
    "subtest": "TIU",
    "topic": "TIU - Sinonim",
    "section": "Bagian 1A: Kemampuan Verbal - Sinonim",
    "question": "INSENTIF = ...",
    "options": [
      {
        "label": "A",
        "text": "Bonus pendorong",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Gaji pokok",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Sanksi disiplin",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Potongan pajak",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Bantuan modal",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Insentif adalah tambahan imbalan untuk mendorong gairah kerja seseorang.",
    "kategori": "TIU",
    "subkategori": "Sinonim",
    "kunci": "A",
    "pembahasan": "Insentif adalah tambahan imbalan untuk mendorong gairah kerja seseorang."
  },
  {
    "id": "pb-sinonim-38",
    "number": 38,
    "sectionNumber": 38,
    "subtest": "TIU",
    "topic": "TIU - Sinonim",
    "section": "Bagian 1A: Kemampuan Verbal - Sinonim",
    "question": "JANGGAL = ...",
    "options": [
      {
        "label": "A",
        "text": "Aneh / Tidak wajar",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Sempurna",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Sesuai aturan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Mudah dipahami",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Mengagumkan",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Janggal bermakna tidak sedap dipandang atau didengar karena tidak biasa atau aneh.",
    "kategori": "TIU",
    "subkategori": "Sinonim",
    "kunci": "A",
    "pembahasan": "Janggal bermakna tidak sedap dipandang atau didengar karena tidak biasa atau aneh."
  },
  {
    "id": "pb-sinonim-39",
    "number": 39,
    "sectionNumber": 39,
    "subtest": "TIU",
    "topic": "TIU - Sinonim",
    "section": "Bagian 1A: Kemampuan Verbal - Sinonim",
    "question": "KONSTAN = ...",
    "options": [
      {
        "label": "A",
        "text": "Tetap / Tidak berubah",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Berubah-ubah",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Kadang-kadang",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Bergerak cepat",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Berulang",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Konstan berarti tetap, tidak berubah, atau terus-menerus sama keadaannya.",
    "kategori": "TIU",
    "subkategori": "Sinonim",
    "kunci": "A",
    "pembahasan": "Konstan berarti tetap, tidak berubah, atau terus-menerus sama keadaannya."
  },
  {
    "id": "pb-sinonim-40",
    "number": 40,
    "sectionNumber": 40,
    "subtest": "TIU",
    "topic": "TIU - Sinonim",
    "section": "Bagian 1A: Kemampuan Verbal - Sinonim",
    "question": "LATEN = ...",
    "options": [
      {
        "label": "A",
        "text": "Tersembunyi",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Terang-terangan",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Timbul ke permukaan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Tiba-tiba",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Berbahaya",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Laten bermakna tersembunyi, terpendam, atau tidak kelihatan tetapi berpotensi muncul.",
    "kategori": "TIU",
    "subkategori": "Sinonim",
    "kunci": "A",
    "pembahasan": "Laten bermakna tersembunyi, terpendam, atau tidak kelihatan tetapi berpotensi muncul."
  },
  {
    "id": "pb-antonim-1",
    "number": 41,
    "sectionNumber": 1,
    "subtest": "TIU",
    "topic": "TIU - Antonim",
    "section": "Bagian 1B: Kemampuan Verbal - Antonim",
    "question": "NOMADIK >< ...",
    "options": [
      {
        "label": "A",
        "text": "Menetap",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Berkelana",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Tersesat",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Berburu",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Pindah-pindah",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Nomadik berarti berpindah-pindah tempat. Lawan katanya adalah menetap.",
    "kategori": "TIU",
    "subkategori": "Antonim",
    "kunci": "A",
    "pembahasan": "Nomadik berarti berpindah-pindah tempat. Lawan katanya adalah menetap."
  },
  {
    "id": "pb-antonim-2",
    "number": 42,
    "sectionNumber": 2,
    "subtest": "TIU",
    "topic": "TIU - Antonim",
    "section": "Bagian 1B: Kemampuan Verbal - Antonim",
    "question": "PROGRESIF >< ...",
    "options": [
      {
        "label": "A",
        "text": "Regresif",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Aktif",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Pasif",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Dinamis",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Konservatif",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Progresif berarti maju/berkembang ke depan. Lawan katanya adalah regresif (mundur).",
    "kategori": "TIU",
    "subkategori": "Antonim",
    "kunci": "A",
    "pembahasan": "Progresif berarti maju/berkembang ke depan. Lawan katanya adalah regresif (mundur)."
  },
  {
    "id": "pb-antonim-3",
    "number": 43,
    "sectionNumber": 3,
    "subtest": "TIU",
    "topic": "TIU - Antonim",
    "section": "Bagian 1B: Kemampuan Verbal - Antonim",
    "question": "VIRTUAL >< ...",
    "options": [
      {
        "label": "A",
        "text": "Nyata",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Maya",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Konseptual",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Fiktif",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Digital",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Virtual berarti hadir dalam bentuk maya/simulasi. Lawan katanya adalah nyata/konkret.",
    "kategori": "TIU",
    "subkategori": "Antonim",
    "kunci": "A",
    "pembahasan": "Virtual berarti hadir dalam bentuk maya/simulasi. Lawan katanya adalah nyata/konkret."
  },
  {
    "id": "pb-antonim-4",
    "number": 44,
    "sectionNumber": 4,
    "subtest": "TIU",
    "topic": "TIU - Antonim",
    "section": "Bagian 1B: Kemampuan Verbal - Antonim",
    "question": "SEKULER >< ...",
    "options": [
      {
        "label": "A",
        "text": "Keagamaan",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Duniawi",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Modern",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Tradisional",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Bebas",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Sekuler bersifat keduniawian (bukan keagamaan). Lawan katanya adalah keagamaan / religius.",
    "kategori": "TIU",
    "subkategori": "Antonim",
    "kunci": "A",
    "pembahasan": "Sekuler bersifat keduniawian (bukan keagamaan). Lawan katanya adalah keagamaan / religius."
  },
  {
    "id": "pb-antonim-5",
    "number": 45,
    "sectionNumber": 5,
    "subtest": "TIU",
    "topic": "TIU - Antonim",
    "section": "Bagian 1B: Kemampuan Verbal - Antonim",
    "question": "ANTAGONIS >< ...",
    "options": [
      {
        "label": "A",
        "text": "Protagonis",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Oposisi",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Musuh",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Pesaing",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Penyelamat",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Antagonis adalah penentang atau tokoh jahat. Lawan katanya adalah protagonis (tokoh utama/baik).",
    "kategori": "TIU",
    "subkategori": "Antonim",
    "kunci": "A",
    "pembahasan": "Antagonis adalah penentang atau tokoh jahat. Lawan katanya adalah protagonis (tokoh utama/baik)."
  },
  {
    "id": "pb-antonim-6",
    "number": 46,
    "sectionNumber": 6,
    "subtest": "TIU",
    "topic": "TIU - Antonim",
    "section": "Bagian 1B: Kemampuan Verbal - Antonim",
    "question": "GERSANG >< ...",
    "options": [
      {
        "label": "A",
        "text": "Subur",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Gundul",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Kering",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Tandus",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Gersang",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Gersang berarti kering dan tidak subur. Lawan katanya adalah subur / makmur.",
    "kategori": "TIU",
    "subkategori": "Antonim",
    "kunci": "A",
    "pembahasan": "Gersang berarti kering dan tidak subur. Lawan katanya adalah subur / makmur."
  },
  {
    "id": "pb-antonim-7",
    "number": 47,
    "sectionNumber": 7,
    "subtest": "TIU",
    "topic": "TIU - Antonim",
    "section": "Bagian 1B: Kemampuan Verbal - Antonim",
    "question": "HILIR >< ...",
    "options": [
      {
        "label": "A",
        "text": "Hulu",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Muara",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Lembah",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Danau",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Pesisir",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Hilir adalah bagian sungai sebelah muara. Lawan katanya adalah hulu (bagian awal sungai di pegunungan).",
    "kategori": "TIU",
    "subkategori": "Antonim",
    "kunci": "A",
    "pembahasan": "Hilir adalah bagian sungai sebelah muara. Lawan katanya adalah hulu (bagian awal sungai di pegunungan)."
  },
  {
    "id": "pb-antonim-8",
    "number": 48,
    "sectionNumber": 8,
    "subtest": "TIU",
    "topic": "TIU - Antonim",
    "section": "Bagian 1B: Kemampuan Verbal - Antonim",
    "question": "INSINUASI >< ...",
    "options": [
      {
        "label": "A",
        "text": "Terang-terangan",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Sindiran",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Tuduhan halus",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Kritikan pedas",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Bisikan",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Insinuasi berarti sindiran tersembunyi. Lawan katanya adalah terus terang / terang-terangan.",
    "kategori": "TIU",
    "subkategori": "Antonim",
    "kunci": "A",
    "pembahasan": "Insinuasi berarti sindiran tersembunyi. Lawan katanya adalah terus terang / terang-terangan."
  },
  {
    "id": "pb-antonim-9",
    "number": 49,
    "sectionNumber": 9,
    "subtest": "TIU",
    "topic": "TIU - Antonim",
    "section": "Bagian 1B: Kemampuan Verbal - Antonim",
    "question": "KREDIBEL >< ...",
    "options": [
      {
        "label": "A",
        "text": "Meragukan",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Tepercaya",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Terbukti",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Kompeten",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Akurat",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Kredibel berarti dapat dipercaya kebenarannya. Lawan katanya adalah meragukan / tidak tepercaya.",
    "kategori": "TIU",
    "subkategori": "Antonim",
    "kunci": "A",
    "pembahasan": "Kredibel berarti dapat dipercaya kebenarannya. Lawan katanya adalah meragukan / tidak tepercaya."
  },
  {
    "id": "pb-antonim-10",
    "number": 50,
    "sectionNumber": 10,
    "subtest": "TIU",
    "topic": "TIU - Antonim",
    "section": "Bagian 1B: Kemampuan Verbal - Antonim",
    "question": "LABIL >< ...",
    "options": [
      {
        "label": "A",
        "text": "Stabil",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Goyah",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Mudah berubah",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Rapuh",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Liar",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Labil berarti mudah goyah/berubah. Lawan katanya adalah stabil / mantap.",
    "kategori": "TIU",
    "subkategori": "Antonim",
    "kunci": "A",
    "pembahasan": "Labil berarti mudah goyah/berubah. Lawan katanya adalah stabil / mantap."
  },
  {
    "id": "pb-antonim-11",
    "number": 51,
    "sectionNumber": 11,
    "subtest": "TIU",
    "topic": "TIU - Antonim",
    "section": "Bagian 1B: Kemampuan Verbal - Antonim",
    "question": "MAKAR >< ...",
    "options": [
      {
        "label": "A",
        "text": "Jujur / Loyal",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Khianat",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Pemberontakan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Kekerasan",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Tipu daya",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Makar berarti tipu muslihat atau perbuatan khianat/menjatuhkan. Lawan katanya adalah loyal / setia / jujur.",
    "kategori": "TIU",
    "subkategori": "Antonim",
    "kunci": "A",
    "pembahasan": "Makar berarti tipu muslihat atau perbuatan khianat/menjatuhkan. Lawan katanya adalah loyal / setia / jujur."
  },
  {
    "id": "pb-antonim-12",
    "number": 52,
    "sectionNumber": 12,
    "subtest": "TIU",
    "topic": "TIU - Antonim",
    "section": "Bagian 1B: Kemampuan Verbal - Antonim",
    "question": "NISBI >< ...",
    "options": [
      {
        "label": "A",
        "text": "Mutlak",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Relatif",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Tergantung",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Subjektif",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Semetara",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Nisbi berarti relatif atau tergantung kondisi. Lawan katanya adalah mutlak (absolut).",
    "kategori": "TIU",
    "subkategori": "Antonim",
    "kunci": "A",
    "pembahasan": "Nisbi berarti relatif atau tergantung kondisi. Lawan katanya adalah mutlak (absolut)."
  },
  {
    "id": "pb-antonim-13",
    "number": 53,
    "sectionNumber": 13,
    "subtest": "TIU",
    "topic": "TIU - Antonim",
    "section": "Bagian 1B: Kemampuan Verbal - Antonim",
    "question": "OTONOM >< ...",
    "options": [
      {
        "label": "A",
        "text": "Bergantung",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Mandiri",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Merdeka",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Berdaulat",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Terpusat",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Otonom berarti berdiri sendiri/mandiri. Lawan katanya adalah bergantung / dependen.",
    "kategori": "TIU",
    "subkategori": "Antonim",
    "kunci": "A",
    "pembahasan": "Otonom berarti berdiri sendiri/mandiri. Lawan katanya adalah bergantung / dependen."
  },
  {
    "id": "pb-antonim-14",
    "number": 54,
    "sectionNumber": 14,
    "subtest": "TIU",
    "topic": "TIU - Antonim",
    "section": "Bagian 1B: Kemampuan Verbal - Antonim",
    "question": "PLURAL >< ...",
    "options": [
      {
        "label": "A",
        "text": "Tunggal",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Majemuk",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Beragam",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Heterogen",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Banyak",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Plural berarti jamak atau beraneka ragam. Lawan katanya adalah tunggal (singular/monogen).",
    "kategori": "TIU",
    "subkategori": "Antonim",
    "kunci": "A",
    "pembahasan": "Plural berarti jamak atau beraneka ragam. Lawan katanya adalah tunggal (singular/monogen)."
  },
  {
    "id": "pb-antonim-15",
    "number": 55,
    "sectionNumber": 15,
    "subtest": "TIU",
    "topic": "TIU - Antonim",
    "section": "Bagian 1B: Kemampuan Verbal - Antonim",
    "question": "STATIS >< ...",
    "options": [
      {
        "label": "A",
        "text": "Dinamis",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Diam",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Tetap",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Terpaku",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Beku",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Statis berarti dalam keadaan diam atau tidak bergerak. Lawan katanya adalah dinamis (bergerak aktif).",
    "kategori": "TIU",
    "subkategori": "Antonim",
    "kunci": "A",
    "pembahasan": "Statis berarti dalam keadaan diam atau tidak bergerak. Lawan katanya adalah dinamis (bergerak aktif)."
  },
  {
    "id": "pb-antonim-16",
    "number": 56,
    "sectionNumber": 16,
    "subtest": "TIU",
    "topic": "TIU - Antonim",
    "section": "Bagian 1B: Kemampuan Verbal - Antonim",
    "question": "UNIVERSAL >< ...",
    "options": [
      {
        "label": "A",
        "text": "Spesifik",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Global",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Menyeluruh",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Umum",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Kosmopolitan",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Universal mencakup seluruh dunia atau berlaku umum. Lawan katanya adalah khusus / spesifik.",
    "kategori": "TIU",
    "subkategori": "Antonim",
    "kunci": "A",
    "pembahasan": "Universal mencakup seluruh dunia atau berlaku umum. Lawan katanya adalah khusus / spesifik."
  },
  {
    "id": "pb-antonim-17",
    "number": 57,
    "sectionNumber": 17,
    "subtest": "TIU",
    "topic": "TIU - Antonim",
    "section": "Bagian 1B: Kemampuan Verbal - Antonim",
    "question": "VAGU >< ...",
    "options": [
      {
        "label": "A",
        "text": "Jelas",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Samar-samar",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Kabur",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Gelap",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Ragu",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Vagu berarti tidak jelas, kabur, atau samar-samar. Lawan katanya adalah jelas / gamblang.",
    "kategori": "TIU",
    "subkategori": "Antonim",
    "kunci": "A",
    "pembahasan": "Vagu berarti tidak jelas, kabur, atau samar-samar. Lawan katanya adalah jelas / gamblang."
  },
  {
    "id": "pb-antonim-18",
    "number": 58,
    "sectionNumber": 18,
    "subtest": "TIU",
    "topic": "TIU - Antonim",
    "section": "Bagian 1B: Kemampuan Verbal - Antonim",
    "question": "SPORADIS >< ...",
    "options": [
      {
        "label": "A",
        "text": "Rutin / Kerap",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Kadang-kadang",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Jarang",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Terselubung",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Menyebar",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Sporadis terjadi sewaktu-waktu/kadang-kadang. Lawan katanya adalah rutin, sering, atau teratur.",
    "kategori": "TIU",
    "subkategori": "Antonim",
    "kunci": "A",
    "pembahasan": "Sporadis terjadi sewaktu-waktu/kadang-kadang. Lawan katanya adalah rutin, sering, atau teratur."
  },
  {
    "id": "pb-antonim-19",
    "number": 59,
    "sectionNumber": 19,
    "subtest": "TIU",
    "topic": "TIU - Antonim",
    "section": "Bagian 1B: Kemampuan Verbal - Antonim",
    "question": "ZENIT >< ...",
    "options": [
      {
        "label": "A",
        "text": "Nadir",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Puncak",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Titik kulminasi",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Cakrawala",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Bintang fajar",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Zenit adalah titik tertinggi di langit tepat di atas kepala. Lawan katanya adalah nadir (titik terendah).",
    "kategori": "TIU",
    "subkategori": "Antonim",
    "kunci": "A",
    "pembahasan": "Zenit adalah titik tertinggi di langit tepat di atas kepala. Lawan katanya adalah nadir (titik terendah)."
  },
  {
    "id": "pb-antonim-20",
    "number": 60,
    "sectionNumber": 20,
    "subtest": "TIU",
    "topic": "TIU - Antonim",
    "section": "Bagian 1B: Kemampuan Verbal - Antonim",
    "question": "ASLI >< ...",
    "options": [
      {
        "label": "A",
        "text": "Duplikat",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Orisinal",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Otentik",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Murni",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Pribumi",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Asli bermakna bukan tiruan. Lawan katanya adalah tiruan / duplikat / imitasi.",
    "kategori": "TIU",
    "subkategori": "Antonim",
    "kunci": "A",
    "pembahasan": "Asli bermakna bukan tiruan. Lawan katanya adalah tiruan / duplikat / imitasi."
  },
  {
    "id": "pb-antonim-21",
    "number": 61,
    "sectionNumber": 21,
    "subtest": "TIU",
    "topic": "TIU - Antonim",
    "section": "Bagian 1B: Kemampuan Verbal - Antonim",
    "question": "ABADI >< ...",
    "options": [
      {
        "label": "A",
        "text": "Fana",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Kekal",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Langgeng",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Abstrak",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Tetap",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Abadi berarti kekal tidak berkesudahan. Lawan katanya adalah fana (sementara/dapat rusak).",
    "kategori": "TIU",
    "subkategori": "Antonim",
    "kunci": "A",
    "pembahasan": "Abadi berarti kekal tidak berkesudahan. Lawan katanya adalah fana (sementara/dapat rusak)."
  },
  {
    "id": "pb-antonim-22",
    "number": 62,
    "sectionNumber": 22,
    "subtest": "TIU",
    "topic": "TIU - Antonim",
    "section": "Bagian 1B: Kemampuan Verbal - Antonim",
    "question": "BEBAL >< ...",
    "options": [
      {
        "label": "A",
        "text": "Cerdas",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Bodoh",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Keras kepala",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Lamban",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Dungu",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Bebal berarti sukar mengerti atau bodoh. Lawan katanya adalah cerdas / pandai.",
    "kategori": "TIU",
    "subkategori": "Antonim",
    "kunci": "A",
    "pembahasan": "Bebal berarti sukar mengerti atau bodoh. Lawan katanya adalah cerdas / pandai."
  },
  {
    "id": "pb-antonim-23",
    "number": 63,
    "sectionNumber": 23,
    "subtest": "TIU",
    "topic": "TIU - Antonim",
    "section": "Bagian 1B: Kemampuan Verbal - Antonim",
    "question": "CANGGIH >< ...",
    "options": [
      {
        "label": "A",
        "text": "Sederhana",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Modern",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Rumit",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Lengkap",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Maju",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Canggih berarti bergaya modern dan rumit. Lawan katanya adalah sederhana / bersahaja.",
    "kategori": "TIU",
    "subkategori": "Antonim",
    "kunci": "A",
    "pembahasan": "Canggih berarti bergaya modern dan rumit. Lawan katanya adalah sederhana / bersahaja."
  },
  {
    "id": "pb-antonim-24",
    "number": 64,
    "sectionNumber": 24,
    "subtest": "TIU",
    "topic": "TIU - Antonim",
    "section": "Bagian 1B: Kemampuan Verbal - Antonim",
    "question": "DETERIORASI >< ...",
    "options": [
      {
        "label": "A",
        "text": "Peningkatan",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Kemerosotan",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Penurunan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Penyusutan",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Kerusakan",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Deteriorasi adalah proses kemunduran atau kemerosotan kualitas. Lawan katanya adalah perbaikan / peningkatan.",
    "kategori": "TIU",
    "subkategori": "Antonim",
    "kunci": "A",
    "pembahasan": "Deteriorasi adalah proses kemunduran atau kemerosotan kualitas. Lawan katanya adalah perbaikan / peningkatan."
  },
  {
    "id": "pb-antonim-25",
    "number": 65,
    "sectionNumber": 25,
    "subtest": "TIU",
    "topic": "TIU - Antonim",
    "section": "Bagian 1B: Kemampuan Verbal - Antonim",
    "question": "EKSPATRIAT >< ...",
    "options": [
      {
        "label": "A",
        "text": "Warga pribumi",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Warga asing",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Turis",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Pendatang",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Pemberontak",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Ekspatriat adalah warga negara asing yang tinggal/bekerja di luar negerinya. Lawan katanya adalah warga pribumi/domestik.",
    "kategori": "TIU",
    "subkategori": "Antonim",
    "kunci": "A",
    "pembahasan": "Ekspatriat adalah warga negara asing yang tinggal/bekerja di luar negerinya. Lawan katanya adalah warga pribumi/domestik."
  },
  {
    "id": "pb-antonim-26",
    "number": 66,
    "sectionNumber": 26,
    "subtest": "TIU",
    "topic": "TIU - Antonim",
    "section": "Bagian 1B: Kemampuan Verbal - Antonim",
    "question": "FILANTROPI >< ...",
    "options": [
      {
        "label": "A",
        "text": "Kikir / Egois",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Dermawan",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Cinta sesama",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Penyantun",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Kebaikan hati",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Filantropi adalah cinta kasih kepada sesama manusia yang diwujudkan dalam kedermawanan. Lawan katanya adalah kikir/egois.",
    "kategori": "TIU",
    "subkategori": "Antonim",
    "kunci": "A",
    "pembahasan": "Filantropi adalah cinta kasih kepada sesama manusia yang diwujudkan dalam kedermawanan. Lawan katanya adalah kikir/egois."
  },
  {
    "id": "pb-antonim-27",
    "number": 67,
    "sectionNumber": 27,
    "subtest": "TIU",
    "topic": "TIU - Antonim",
    "section": "Bagian 1B: Kemampuan Verbal - Antonim",
    "question": "GANDRUNG >< ...",
    "options": [
      {
        "label": "A",
        "text": "Benci",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Sangat cinta",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Tertarik",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Tergila-gila",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Rindu",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Gandrung berarti sangat rindu atau sangat terpikat. Lawan katanya adalah benci / antipati.",
    "kategori": "TIU",
    "subkategori": "Antonim",
    "kunci": "A",
    "pembahasan": "Gandrung berarti sangat rindu atau sangat terpikat. Lawan katanya adalah benci / antipati."
  },
  {
    "id": "pb-antonim-28",
    "number": 68,
    "sectionNumber": 28,
    "subtest": "TIU",
    "topic": "TIU - Antonim",
    "section": "Bagian 1B: Kemampuan Verbal - Antonim",
    "question": "HETEROGEN >< ...",
    "options": [
      {
        "label": "A",
        "text": "Homogen",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Majemuk",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Beragam",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Bervariasi",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Berlainan",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Heterogen berarti terdiri atas berbagai unsur yang berbeda. Lawan katanya adalah homogen (sejenis/seragam).",
    "kategori": "TIU",
    "subkategori": "Antonim",
    "kunci": "A",
    "pembahasan": "Heterogen berarti terdiri atas berbagai unsur yang berbeda. Lawan katanya adalah homogen (sejenis/seragam)."
  },
  {
    "id": "pb-antonim-29",
    "number": 69,
    "sectionNumber": 29,
    "subtest": "TIU",
    "topic": "TIU - Antonim",
    "section": "Bagian 1B: Kemampuan Verbal - Antonim",
    "question": "IMPLISIT >< ...",
    "options": [
      {
        "label": "A",
        "text": "Eksplisit",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Tersirat",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Tersembunyi",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Tertutup",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Halus",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Implisit berarti tersirat atau terkandung di dalam. Lawan katanya adalah eksplisit (terang-terangan/gamblang).",
    "kategori": "TIU",
    "subkategori": "Antonim",
    "kunci": "A",
    "pembahasan": "Implisit berarti tersirat atau terkandung di dalam. Lawan katanya adalah eksplisit (terang-terangan/gamblang)."
  },
  {
    "id": "pb-antonim-30",
    "number": 70,
    "sectionNumber": 30,
    "subtest": "TIU",
    "topic": "TIU - Antonim",
    "section": "Bagian 1B: Kemampuan Verbal - Antonim",
    "question": "JUMUD >< ...",
    "options": [
      {
        "label": "A",
        "text": "Progresif",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Kaku",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Stagnan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Membeku",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Terbelakang",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Jumud berarti membeku, kaku, atau tidak mau menerima perubahan. Lawan katanya adalah progresif / dinamis.",
    "kategori": "TIU",
    "subkategori": "Antonim",
    "kunci": "A",
    "pembahasan": "Jumud berarti membeku, kaku, atau tidak mau menerima perubahan. Lawan katanya adalah progresif / dinamis."
  },
  {
    "id": "pb-antonim-31",
    "number": 71,
    "sectionNumber": 31,
    "subtest": "TIU",
    "topic": "TIU - Antonim",
    "section": "Bagian 1B: Kemampuan Verbal - Antonim",
    "question": "KONVERGEN >< ...",
    "options": [
      {
        "label": "A",
        "text": "Divergen",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Memusat",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Menyatu",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Sejalan",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Satu arah",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Konvergen berarti memusat menuju satu titik pertemuan. Lawan katanya adalah divergen (menyebar/memisah).",
    "kategori": "TIU",
    "subkategori": "Antonim",
    "kunci": "A",
    "pembahasan": "Konvergen berarti memusat menuju satu titik pertemuan. Lawan katanya adalah divergen (menyebar/memisah)."
  },
  {
    "id": "pb-antonim-32",
    "number": 72,
    "sectionNumber": 32,
    "subtest": "TIU",
    "topic": "TIU - Antonim",
    "section": "Bagian 1B: Kemampuan Verbal - Antonim",
    "question": "LONGGAR >< ...",
    "options": [
      {
        "label": "A",
        "text": "Ketat",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Bebas",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Luas",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Lapang",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Santai",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Longgar berarti tidak sempit atau tidak erat. Lawan katanya adalah ketat / rapat.",
    "kategori": "TIU",
    "subkategori": "Antonim",
    "kunci": "A",
    "pembahasan": "Longgar berarti tidak sempit atau tidak erat. Lawan katanya adalah ketat / rapat."
  },
  {
    "id": "pb-antonim-33",
    "number": 73,
    "sectionNumber": 33,
    "subtest": "TIU",
    "topic": "TIU - Antonim",
    "section": "Bagian 1B: Kemampuan Verbal - Antonim",
    "question": "MASIF >< ...",
    "options": [
      {
        "label": "A",
        "text": "Berongga",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Padat",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Kuat",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Besar sekali",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Berat",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Masif berarti murni, utuh, padat di dalam tanpa rongga. Lawan katanya adalah berongga / kopong.",
    "kategori": "TIU",
    "subkategori": "Antonim",
    "kunci": "A",
    "pembahasan": "Masif berarti murni, utuh, padat di dalam tanpa rongga. Lawan katanya adalah berongga / kopong."
  },
  {
    "id": "pb-antonim-34",
    "number": 74,
    "sectionNumber": 34,
    "subtest": "TIU",
    "topic": "TIU - Antonim",
    "section": "Bagian 1B: Kemampuan Verbal - Antonim",
    "question": "NOTORIK >< ...",
    "options": [
      {
        "label": "A",
        "text": "Terkenal baik",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Tersohor jahat",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Buruk rupa",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Pengecut",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Pendiam",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Notorik (notorious) terkenal karena kejahatan/keburukannya. Lawan katanya adalah bereputasi baik.",
    "kategori": "TIU",
    "subkategori": "Antonim",
    "kunci": "A",
    "pembahasan": "Notorik (notorious) terkenal karena kejahatan/keburukannya. Lawan katanya adalah bereputasi baik."
  },
  {
    "id": "pb-antonim-35",
    "number": 75,
    "sectionNumber": 35,
    "subtest": "TIU",
    "topic": "TIU - Antonim",
    "section": "Bagian 1B: Kemampuan Verbal - Antonim",
    "question": "OPOSISI >< ...",
    "options": [
      {
        "label": "A",
        "text": "Koalisi",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Penentang",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Partai tandingan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Pesaing",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Kritikus",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Oposisi adalah pihak penentang pemerintah. Lawan katanya adalah koalisi (pendukung kerja sama).",
    "kategori": "TIU",
    "subkategori": "Antonim",
    "kunci": "A",
    "pembahasan": "Oposisi adalah pihak penentang pemerintah. Lawan katanya adalah koalisi (pendukung kerja sama)."
  },
  {
    "id": "pb-antonim-36",
    "number": 76,
    "sectionNumber": 36,
    "subtest": "TIU",
    "topic": "TIU - Antonim",
    "section": "Bagian 1B: Kemampuan Verbal - Antonim",
    "question": "PARADOKSAL >< ...",
    "options": [
      {
        "label": "A",
        "text": "Selaras",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Bertentangan",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Berlawanan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Kontradiktif",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Membingungkan",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Paradoksal seolah-olah bertentangan dengan kebenaran umum. Lawan katanya adalah selaras / konsisten.",
    "kategori": "TIU",
    "subkategori": "Antonim",
    "kunci": "A",
    "pembahasan": "Paradoksal seolah-olah bertentangan dengan kebenaran umum. Lawan katanya adalah selaras / konsisten."
  },
  {
    "id": "pb-antonim-37",
    "number": 77,
    "sectionNumber": 37,
    "subtest": "TIU",
    "topic": "TIU - Antonim",
    "section": "Bagian 1B: Kemampuan Verbal - Antonim",
    "question": "RETROSPEKTIF >< ...",
    "options": [
      {
        "label": "A",
        "text": "Prospektif",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Menatap masa lalu",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Nostalgia",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Kilas balik",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Kenangan",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Retrospektif berarti meninjau peristiwa masa lalu. Lawan katanya adalah prospektif (menatap masa depan).",
    "kategori": "TIU",
    "subkategori": "Antonim",
    "kunci": "A",
    "pembahasan": "Retrospektif berarti meninjau peristiwa masa lalu. Lawan katanya adalah prospektif (menatap masa depan)."
  },
  {
    "id": "pb-antonim-38",
    "number": 78,
    "sectionNumber": 38,
    "subtest": "TIU",
    "topic": "TIU - Antonim",
    "section": "Bagian 1B: Kemampuan Verbal - Antonim",
    "question": "SINKRON >< ...",
    "options": [
      {
        "label": "A",
        "text": "Asinkron",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Serentak",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Sejalan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Sesuai",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Bertepatan",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Sinkron berarti terjadi pada waktu yang sama atau serentak. Lawan katanya adalah asinkron (tidak bersamaan).",
    "kategori": "TIU",
    "subkategori": "Antonim",
    "kunci": "A",
    "pembahasan": "Sinkron berarti terjadi pada waktu yang sama atau serentak. Lawan katanya adalah asinkron (tidak bersamaan)."
  },
  {
    "id": "pb-antonim-39",
    "number": 79,
    "sectionNumber": 39,
    "subtest": "TIU",
    "topic": "TIU - Antonim",
    "section": "Bagian 1B: Kemampuan Verbal - Antonim",
    "question": "TIMPANG >< ...",
    "options": [
      {
        "label": "A",
        "text": "Seimbang",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Berat sebelah",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Pincang",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Cacat",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Tidak adil",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Timpang berarti tidak seimbang atau berat sebelah. Lawan katanya adalah seimbang / proporsional.",
    "kategori": "TIU",
    "subkategori": "Antonim",
    "kunci": "A",
    "pembahasan": "Timpang berarti tidak seimbang atau berat sebelah. Lawan katanya adalah seimbang / proporsional."
  },
  {
    "id": "pb-antonim-40",
    "number": 80,
    "sectionNumber": 40,
    "subtest": "TIU",
    "topic": "TIU - Antonim",
    "section": "Bagian 1B: Kemampuan Verbal - Antonim",
    "question": "VERITAS >< ...",
    "options": [
      {
        "label": "A",
        "text": "Kepalsuan",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Kebenaran",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Kejujuran",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Kenyataan",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Keadilan",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Veritas (dari bahasa Latin) bermakna kebenaran hakiki. Lawan katanya adalah kepalsuan / kebohongan.",
    "kategori": "TIU",
    "subkategori": "Antonim",
    "kunci": "A",
    "pembahasan": "Veritas (dari bahasa Latin) bermakna kebenaran hakiki. Lawan katanya adalah kepalsuan / kebohongan."
  },
  {
    "id": "pb-analogi-1",
    "number": 81,
    "sectionNumber": 1,
    "subtest": "TIU",
    "topic": "TIU - Analogi",
    "section": "Bagian 1C: Kemampuan Verbal - Analogi",
    "question": "MOBIL : BENSIN = ... : ...",
    "options": [
      {
        "label": "A",
        "text": "Kuda : Rumput",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Pesawat : Avtur",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Lampu : Minyak",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Manusia : Makanan",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Kereta : Masinis",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Mobil memerlukan bahan bakar bensin, setara dengan Pesawat yang memerlukan bahan bakar avtur.",
    "kategori": "TIU",
    "subkategori": "Analogi",
    "kunci": "B",
    "pembahasan": "Mobil memerlukan bahan bakar bensin, setara dengan Pesawat yang memerlukan bahan bakar avtur."
  },
  {
    "id": "pb-analogi-2",
    "number": 82,
    "sectionNumber": 2,
    "subtest": "TIU",
    "topic": "TIU - Analogi",
    "section": "Bagian 1C: Kemampuan Verbal - Analogi",
    "question": "DOKTER : PASIEN = ... : ...",
    "options": [
      {
        "label": "A",
        "text": "Hakim : Jaksa",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Guru : Murid",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Polisi : Penjahat",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Arsitek : Bangunan",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Pedagang : Pembeli",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Dokter memberikan layanan medis kepada pasien, sebagaimana Guru mendidik murid.",
    "kategori": "TIU",
    "subkategori": "Analogi",
    "kunci": "B",
    "pembahasan": "Dokter memberikan layanan medis kepada pasien, sebagaimana Guru mendidik murid."
  },
  {
    "id": "pb-analogi-3",
    "number": 83,
    "sectionNumber": 3,
    "subtest": "TIU",
    "topic": "TIU - Analogi",
    "section": "Bagian 1C: Kemampuan Verbal - Analogi",
    "question": "NELAYAN : JARING = ... : ...",
    "options": [
      {
        "label": "A",
        "text": "Petani : Padi",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Penulis : Pena",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Supir : Kendaraan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Tukang : Kayu",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Guru : Papan tulis",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Alat utama nelayan untuk menangkap ikan adalah jaring, alat utama penulis adalah pena.",
    "kategori": "TIU",
    "subkategori": "Analogi",
    "kunci": "B",
    "pembahasan": "Alat utama nelayan untuk menangkap ikan adalah jaring, alat utama penulis adalah pena."
  },
  {
    "id": "pb-analogi-4",
    "number": 84,
    "sectionNumber": 4,
    "subtest": "TIU",
    "topic": "TIU - Analogi",
    "section": "Bagian 1C: Kemampuan Verbal - Analogi",
    "question": "MATA : MELIHAT = ... : ...",
    "options": [
      {
        "label": "A",
        "text": "Hidung : Mencium",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Telinga : Mendengar",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Kaki : Berlari",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Tangan : Menggenggam",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Mulut : Berbicara",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Fungsi biologis utama indra mata adalah melihat, setara dengan telinga untuk mendengar.",
    "kategori": "TIU",
    "subkategori": "Analogi",
    "kunci": "B",
    "pembahasan": "Fungsi biologis utama indra mata adalah melihat, setara dengan telinga untuk mendengar."
  },
  {
    "id": "pb-analogi-5",
    "number": 85,
    "sectionNumber": 5,
    "subtest": "TIU",
    "topic": "TIU - Analogi",
    "section": "Bagian 1C: Kemampuan Verbal - Analogi",
    "question": "RUMAH : ATAP = ... : ...",
    "options": [
      {
        "label": "A",
        "text": "Mobil : Roda",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Kepala : Topi",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Pohon : Daun",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Buku : Sampul",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Pintu : Kunci",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Atap berfungsi sebagai penutup/pelindung bagian atas rumah, sebagaimana topi melindungi kepala.",
    "kategori": "TIU",
    "subkategori": "Analogi",
    "kunci": "B",
    "pembahasan": "Atap berfungsi sebagai penutup/pelindung bagian atas rumah, sebagaimana topi melindungi kepala."
  },
  {
    "id": "pb-analogi-6",
    "number": 86,
    "sectionNumber": 6,
    "subtest": "TIU",
    "topic": "TIU - Analogi",
    "section": "Bagian 1C: Kemampuan Verbal - Analogi",
    "question": "API : PANAS = ... : ...",
    "options": [
      {
        "label": "A",
        "text": "Air : Basah",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Es : Dingin",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Matahari : Terang",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Batu : Keras",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Gula : Manis",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Sifat alami dasar api adalah panas, sifat alami dasar es adalah dingin.",
    "kategori": "TIU",
    "subkategori": "Analogi",
    "kunci": "B",
    "pembahasan": "Sifat alami dasar api adalah panas, sifat alami dasar es adalah dingin."
  },
  {
    "id": "pb-analogi-7",
    "number": 87,
    "sectionNumber": 7,
    "subtest": "TIU",
    "topic": "TIU - Analogi",
    "section": "Bagian 1C: Kemampuan Verbal - Analogi",
    "question": "PADI : PETANI = ... : ...",
    "options": [
      {
        "label": "A",
        "text": "Ikan : Nelayan",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Puisi : Penyair",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Roti : Pembeli",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Obat : Apoteker",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Baju : Penjahit",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Padi dihasilkan oleh petani, sebagaimana puisi diciptakan oleh penyair.",
    "kategori": "TIU",
    "subkategori": "Analogi",
    "kunci": "B",
    "pembahasan": "Padi dihasilkan oleh petani, sebagaimana puisi diciptakan oleh penyair."
  },
  {
    "id": "pb-analogi-8",
    "number": 88,
    "sectionNumber": 8,
    "subtest": "TIU",
    "topic": "TIU - Analogi",
    "section": "Bagian 1C: Kemampuan Verbal - Analogi",
    "question": "HUJAN : PAYUNG = ... : ...",
    "options": [
      {
        "label": "A",
        "text": "Angin : Jaket",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Panas : Topi",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Dingin : Selimut",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Lapar : Nasi",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Sakit : Obat",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Payung digunakan untuk melindungi diri dari hujan, topi untuk melindungi dari sengatan panas matahari.",
    "kategori": "TIU",
    "subkategori": "Analogi",
    "kunci": "B",
    "pembahasan": "Payung digunakan untuk melindungi diri dari hujan, topi untuk melindungi dari sengatan panas matahari."
  },
  {
    "id": "pb-analogi-9",
    "number": 89,
    "sectionNumber": 9,
    "subtest": "TIU",
    "topic": "TIU - Analogi",
    "section": "Bagian 1C: Kemampuan Verbal - Analogi",
    "question": "SIANG : MALAM = ... : ...",
    "options": [
      {
        "label": "A",
        "text": "Pagi : Sore",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Terang : Gelap",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Panas : Dingin",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Matahari : Bulan",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Bekerja : Tidur",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Siang dan malam adalah pasangan oposisi waktu, setara dengan kondisi terang dan gelap.",
    "kategori": "TIU",
    "subkategori": "Analogi",
    "kunci": "B",
    "pembahasan": "Siang dan malam adalah pasangan oposisi waktu, setara dengan kondisi terang dan gelap."
  },
  {
    "id": "pb-analogi-10",
    "number": 90,
    "sectionNumber": 10,
    "subtest": "TIU",
    "topic": "TIU - Analogi",
    "section": "Bagian 1C: Kemampuan Verbal - Analogi",
    "question": "KORAN : INFORMASI = ... : ...",
    "options": [
      {
        "label": "A",
        "text": "Radio : Musik",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Buku : Pengetahuan",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Kompor : Panas",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Televisi : Gambar",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Telepon : Suara",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Koran adalah media yang memuat informasi, sebagaimana buku memuat pengetahuan.",
    "kategori": "TIU",
    "subkategori": "Analogi",
    "kunci": "B",
    "pembahasan": "Koran adalah media yang memuat informasi, sebagaimana buku memuat pengetahuan."
  },
  {
    "id": "pb-analogi-11",
    "number": 91,
    "sectionNumber": 11,
    "subtest": "TIU",
    "topic": "TIU - Analogi",
    "section": "Bagian 1C: Kemampuan Verbal - Analogi",
    "question": "PISAU : MEMOTONG = ... : ...",
    "options": [
      {
        "label": "A",
        "text": "Sendok : Mengaduk",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Gunting : Membelah",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Jarum : Menjahit",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Palu : Memukul",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Kuas : Mengecat",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Fungsi utama pisau adalah memotong, fungsi utama gunting untuk menggunting/membelah bahan tipis.",
    "kategori": "TIU",
    "subkategori": "Analogi",
    "kunci": "B",
    "pembahasan": "Fungsi utama pisau adalah memotong, fungsi utama gunting untuk menggunting/membelah bahan tipis."
  },
  {
    "id": "pb-analogi-12",
    "number": 92,
    "sectionNumber": 12,
    "subtest": "TIU",
    "topic": "TIU - Analogi",
    "section": "Bagian 1C: Kemampuan Verbal - Analogi",
    "question": "SEPATU : KAKI = ... : ...",
    "options": [
      {
        "label": "A",
        "text": "Cincin : Jari",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Sarung tangan : Tangan",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Baju : Badan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Topi : Kepala",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Kacamata : Wajah",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Sepatu adalah alas penutup kaki, sarung tangan adalah pelindung penutup tangan.",
    "kategori": "TIU",
    "subkategori": "Analogi",
    "kunci": "B",
    "pembahasan": "Sepatu adalah alas penutup kaki, sarung tangan adalah pelindung penutup tangan."
  },
  {
    "id": "pb-analogi-13",
    "number": 93,
    "sectionNumber": 13,
    "subtest": "TIU",
    "topic": "TIU - Analogi",
    "section": "Bagian 1C: Kemampuan Verbal - Analogi",
    "question": "BUNGA : TAMAN = ... : ...",
    "options": [
      {
        "label": "A",
        "text": "Ikan : Kolam",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Bintang : Langit",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Pohon : Hutan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Batu : Sungai",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Burung : Sarang",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Bunga menghiasi taman, sebagaimana bintang tersebar menghiasi bentangan langit malam.",
    "kategori": "TIU",
    "subkategori": "Analogi",
    "kunci": "B",
    "pembahasan": "Bunga menghiasi taman, sebagaimana bintang tersebar menghiasi bentangan langit malam."
  },
  {
    "id": "pb-analogi-14",
    "number": 94,
    "sectionNumber": 14,
    "subtest": "TIU",
    "topic": "TIU - Analogi",
    "section": "Bagian 1C: Kemampuan Verbal - Analogi",
    "question": "GURU : SEKOLAH = ... : ...",
    "options": [
      {
        "label": "A",
        "text": "Hakim : Pengadilan",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Dokter : Rumah Sakit",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Polisi : Kantor polisi",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Petani : Sawah",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Koki : Dapur",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Tempat institusi utama guru mengajar adalah sekolah, dokter melayani di rumah sakit.",
    "kategori": "TIU",
    "subkategori": "Analogi",
    "kunci": "B",
    "pembahasan": "Tempat institusi utama guru mengajar adalah sekolah, dokter melayani di rumah sakit."
  },
  {
    "id": "pb-analogi-15",
    "number": 95,
    "sectionNumber": 15,
    "subtest": "TIU",
    "topic": "TIU - Analogi",
    "section": "Bagian 1C: Kemampuan Verbal - Analogi",
    "question": "KAMERA : FOTOGRAFER = ... : ...",
    "options": [
      {
        "label": "A",
        "text": "Gitar : Musisi",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Kuas : Pelukis",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Cangkul : Petani",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Mobil : Pengemudi",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Gunting : Tukang cukur",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kamera adalah instrumen karya utama fotografer, kuas adalah instrumen utama pelukis.",
    "kategori": "TIU",
    "subkategori": "Analogi",
    "kunci": "B",
    "pembahasan": "Kamera adalah instrumen karya utama fotografer, kuas adalah instrumen utama pelukis."
  },
  {
    "id": "pb-analogi-16",
    "number": 96,
    "sectionNumber": 16,
    "subtest": "TIU",
    "topic": "TIU - Analogi",
    "section": "Bagian 1C: Kemampuan Verbal - Analogi",
    "question": "KERTAS : BUKU = ... : ...",
    "options": [
      {
        "label": "A",
        "text": "Bata : Dinding",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Benang : Jarum",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Cat : Lukisan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Kain : Baju",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Paku : Meja",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kertas disusun membentuk buku, bata disusun membentuk dinding.",
    "kategori": "TIU",
    "subkategori": "Analogi",
    "kunci": "B",
    "pembahasan": "Kertas disusun membentuk buku, bata disusun membentuk dinding."
  },
  {
    "id": "pb-analogi-17",
    "number": 97,
    "sectionNumber": 17,
    "subtest": "TIU",
    "topic": "TIU - Analogi",
    "section": "Bagian 1C: Kemampuan Verbal - Analogi",
    "question": "AIR : HAUS = ... : ...",
    "options": [
      {
        "label": "A",
        "text": "Makanan : Lapar",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Tidur : Capek",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Obat : Sakit",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Uang : Miskin",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Baju : Telanjang",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Air mengatasi rasa haus, makanan mengatasi rasa lapar.",
    "kategori": "TIU",
    "subkategori": "Analogi",
    "kunci": "B",
    "pembahasan": "Air mengatasi rasa haus, makanan mengatasi rasa lapar."
  },
  {
    "id": "pb-analogi-18",
    "number": 98,
    "sectionNumber": 18,
    "subtest": "TIU",
    "topic": "TIU - Analogi",
    "section": "Bagian 1C: Kemampuan Verbal - Analogi",
    "question": "KUMAN : PENYAKIT = ... : ...",
    "options": [
      {
        "label": "A",
        "text": "Hujan : Banjir",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Api : Kebakaran",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Angin : Badai",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Kecelakaan : Luka",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Obat : Sembuh",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kuman menyebabkan timbulnya penyakit, api menyebabkan timbulnya kebakaran.",
    "kategori": "TIU",
    "subkategori": "Analogi",
    "kunci": "B",
    "pembahasan": "Kuman menyebabkan timbulnya penyakit, api menyebabkan timbulnya kebakaran."
  },
  {
    "id": "pb-analogi-19",
    "number": 99,
    "sectionNumber": 19,
    "subtest": "TIU",
    "topic": "TIU - Analogi",
    "section": "Bagian 1C: Kemampuan Verbal - Analogi",
    "question": "SENAPAN : BERBURU = ... : ...",
    "options": [
      {
        "label": "A",
        "text": "Pancing : Menangkap ikan",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Jaring : Merajut",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Panah : Memanah",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Pedang : Bertarung",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Pisau : Mengiris",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Senapan digunakan untuk berburu binatang, pancing digunakan untuk menangkap ikan.",
    "kategori": "TIU",
    "subkategori": "Analogi",
    "kunci": "B",
    "pembahasan": "Senapan digunakan untuk berburu binatang, pancing digunakan untuk menangkap ikan."
  },
  {
    "id": "pb-analogi-20",
    "number": 100,
    "sectionNumber": 20,
    "subtest": "TIU",
    "topic": "TIU - Analogi",
    "section": "Bagian 1C: Kemampuan Verbal - Analogi",
    "question": "KANDANG : AYAM = ... : ...",
    "options": [
      {
        "label": "A",
        "text": "Kandang : Harimau",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Sarang : Burung",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Kolam : Ikan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Kubah : Masjid",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Garasi : Mobil",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kandang adalah tempat tinggal ayam, sarang adalah tempat tinggal burung.",
    "kategori": "TIU",
    "subkategori": "Analogi",
    "kunci": "B",
    "pembahasan": "Kandang adalah tempat tinggal ayam, sarang adalah tempat tinggal burung."
  },
  {
    "id": "pb-numerik-aritmetika-1",
    "number": 101,
    "sectionNumber": 1,
    "subtest": "TIU",
    "topic": "TIU - Aritmetika",
    "section": "Bagian 2A: Kemampuan Numerik - Aritmetika",
    "question": "Hasil dari (2,4 × 10^(-3)) ÷ (0,8 × 10^(-5)) adalah ...",
    "options": [
      {
        "label": "A",
        "text": "30",
        "weight": 0
      },
      {
        "label": "B",
        "text": "300",
        "weight": 5
      },
      {
        "label": "C",
        "text": "3.000",
        "weight": 0
      },
      {
        "label": "D",
        "text": "0,3",
        "weight": 0
      },
      {
        "label": "E",
        "text": "0,03",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "(2,4 / 0,8) × 10^(-3 - (-5)) = 3 × 10^2 = 300.",
    "kategori": "TIU",
    "subkategori": "Aritmetika",
    "kunci": "B",
    "pembahasan": "(2,4 / 0,8) × 10^(-3 - (-5)) = 3 × 10^2 = 300."
  },
  {
    "id": "pb-numerik-aritmetika-2",
    "number": 102,
    "sectionNumber": 2,
    "subtest": "TIU",
    "topic": "TIU - Aritmetika",
    "section": "Bagian 2A: Kemampuan Numerik - Aritmetika",
    "question": "Jika x = 1/16 dan y = 16%, maka hubungan x dan y yang benar adalah ...",
    "options": [
      {
        "label": "A",
        "text": "x > y",
        "weight": 0
      },
      {
        "label": "B",
        "text": "x < y",
        "weight": 5
      },
      {
        "label": "C",
        "text": "x = y",
        "weight": 0
      },
      {
        "label": "D",
        "text": "x dan y tidak dapat ditentukan",
        "weight": 0
      },
      {
        "label": "E",
        "text": "2x = y",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "x = 1/16 = 0,0625 = 6,25%. y = 16% = 0,16. Maka x < y.",
    "kategori": "TIU",
    "subkategori": "Aritmetika",
    "kunci": "B",
    "pembahasan": "x = 1/16 = 0,0625 = 6,25%. y = 16% = 0,16. Maka x < y."
  },
  {
    "id": "pb-numerik-aritmetika-3",
    "number": 103,
    "sectionNumber": 3,
    "subtest": "TIU",
    "topic": "TIU - Aritmetika",
    "section": "Bagian 2A: Kemampuan Numerik - Aritmetika",
    "question": "Nilai dari √(144) + ∛(512) - 4^2 adalah ...",
    "options": [
      {
        "label": "A",
        "text": "4",
        "weight": 5
      },
      {
        "label": "B",
        "text": "6",
        "weight": 0
      },
      {
        "label": "C",
        "text": "8",
        "weight": 0
      },
      {
        "label": "D",
        "text": "10",
        "weight": 0
      },
      {
        "label": "E",
        "text": "12",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "12 + 8 - 16 = 20 - 16 = 4.",
    "kategori": "TIU",
    "subkategori": "Aritmetika",
    "kunci": "A",
    "pembahasan": "12 + 8 - 16 = 20 - 16 = 4."
  },
  {
    "id": "pb-numerik-aritmetika-4",
    "number": 104,
    "sectionNumber": 4,
    "subtest": "TIU",
    "topic": "TIU - Aritmetika",
    "section": "Bagian 2A: Kemampuan Numerik - Aritmetika",
    "question": "Suatu persegi panjang memiliki panjang 18 cm dan lebar 12 cm. Jika panjangnya ditambah 25% dan lebarnya dikurang 25%, maka luasnya sekarang menjadi ...",
    "options": [
      {
        "label": "A",
        "text": "Bertambah 6,25%",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Berkurang 6,25%",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Tetap sama",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Bertambah 12,5%",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Berkurang 12,5%",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Perubahan luas = (1 + 0,25)(1 - 0,25) = 1 - 0,0625 = 0,9375 (berkurang 6,25%).",
    "kategori": "TIU",
    "subkategori": "Aritmetika",
    "kunci": "B",
    "pembahasan": "Perubahan luas = (1 + 0,25)(1 - 0,25) = 1 - 0,0625 = 0,9375 (berkurang 6,25%)."
  },
  {
    "id": "pb-numerik-aritmetika-5",
    "number": 105,
    "sectionNumber": 5,
    "subtest": "TIU",
    "topic": "TIU - Aritmetika",
    "section": "Bagian 2A: Kemampuan Numerik - Aritmetika",
    "question": "Sebuah tangki air berisi 1/3 bagian. Jika ditambahkan 14 liter air, tangki tersebut menjadi 1/2 bagian. Kapasitas penuh tangki tersebut adalah ...",
    "options": [
      {
        "label": "A",
        "text": "64 liter",
        "weight": 0
      },
      {
        "label": "B",
        "text": "72 liter",
        "weight": 0
      },
      {
        "label": "C",
        "text": "84 liter",
        "weight": 5
      },
      {
        "label": "D",
        "text": "90 liter",
        "weight": 0
      },
      {
        "label": "E",
        "text": "96 liter",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "1/2 V - 1/3 V = 1/6 V = 14 liter => V = 14 × 6 = 84 liter.",
    "kategori": "TIU",
    "subkategori": "Aritmetika",
    "kunci": "C",
    "pembahasan": "1/2 V - 1/3 V = 1/6 V = 14 liter => V = 14 × 6 = 84 liter."
  },
  {
    "id": "pb-numerik-aritmetika-6",
    "number": 106,
    "sectionNumber": 6,
    "subtest": "TIU",
    "topic": "TIU - Aritmetika",
    "section": "Bagian 2A: Kemampuan Numerik - Aritmetika",
    "question": "Jika a = 3 dan b = -2, maka nilai dari a^3 - 3a^2b + 3ab^2 - b^3 adalah ...",
    "options": [
      {
        "label": "A",
        "text": "125",
        "weight": 5
      },
      {
        "label": "B",
        "text": "1",
        "weight": 0
      },
      {
        "label": "C",
        "text": "-125",
        "weight": 0
      },
      {
        "label": "D",
        "text": "27",
        "weight": 0
      },
      {
        "label": "E",
        "text": "8",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "(a - b)^3 = (3 - (-2))^3 = 5^3 = 125.",
    "kategori": "TIU",
    "subkategori": "Aritmetika",
    "kunci": "A",
    "pembahasan": "(a - b)^3 = (3 - (-2))^3 = 5^3 = 125."
  },
  {
    "id": "pb-numerik-aritmetika-7",
    "number": 107,
    "sectionNumber": 7,
    "subtest": "TIU",
    "topic": "TIU - Aritmetika",
    "section": "Bagian 2A: Kemampuan Numerik - Aritmetika",
    "question": "Sebuah toko memberikan diskon ganda 20% + 10%. Total diskon efektif yang dinikmati pembeli adalah ...",
    "options": [
      {
        "label": "A",
        "text": "30%",
        "weight": 0
      },
      {
        "label": "B",
        "text": "28%",
        "weight": 5
      },
      {
        "label": "C",
        "text": "26%",
        "weight": 0
      },
      {
        "label": "D",
        "text": "25%",
        "weight": 0
      },
      {
        "label": "E",
        "text": "22%",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Diskon efektif = 1 - (1 - 0,20)(1 - 0,10) = 1 - (0,80 × 0,90) = 1 - 0,72 = 0,28 (28%).",
    "kategori": "TIU",
    "subkategori": "Aritmetika",
    "kunci": "B",
    "pembahasan": "Diskon efektif = 1 - (1 - 0,20)(1 - 0,10) = 1 - (0,80 × 0,90) = 1 - 0,72 = 0,28 (28%)."
  },
  {
    "id": "pb-numerik-aritmetika-8",
    "number": 108,
    "sectionNumber": 8,
    "subtest": "TIU",
    "topic": "TIU - Aritmetika",
    "section": "Bagian 2A: Kemampuan Numerik - Aritmetika",
    "question": "Jika 15 orang pekerja dapat menyelesaikan sebuah proyek dalam 24 hari, berapa tambahan pekerja yang dibutuhkan agar proyek selesai dalam 18 hari?",
    "options": [
      {
        "label": "A",
        "text": "3 orang",
        "weight": 0
      },
      {
        "label": "B",
        "text": "5 orang",
        "weight": 5
      },
      {
        "label": "C",
        "text": "7 orang",
        "weight": 0
      },
      {
        "label": "D",
        "text": "9 orang",
        "weight": 0
      },
      {
        "label": "E",
        "text": "12 orang",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "15 × 24 = P × 18 => P = 360 / 18 = 20 pekerja. Tambahan = 20 - 15 = 5 orang.",
    "kategori": "TIU",
    "subkategori": "Aritmetika",
    "kunci": "B",
    "pembahasan": "15 × 24 = P × 18 => P = 360 / 18 = 20 pekerja. Tambahan = 20 - 15 = 5 orang."
  },
  {
    "id": "pb-numerik-aritmetika-9",
    "number": 109,
    "sectionNumber": 9,
    "subtest": "TIU",
    "topic": "TIU - Aritmetika",
    "section": "Bagian 2A: Kemampuan Numerik - Aritmetika",
    "question": "Rata-rata berat badan 8 orang adalah 65 kg. Jika 2 orang baru dengan berat 70 kg dan 75 kg bergabung, maka rata-rata berat sekarang adalah ...",
    "options": [
      {
        "label": "A",
        "text": "66,5 kg",
        "weight": 5
      },
      {
        "label": "B",
        "text": "67,0 kg",
        "weight": 0
      },
      {
        "label": "C",
        "text": "67,5 kg",
        "weight": 0
      },
      {
        "label": "D",
        "text": "68,0 kg",
        "weight": 0
      },
      {
        "label": "E",
        "text": "69,0 kg",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Total berat baru = (8 × 65) + 70 + 75 = 520 + 145 = 665 kg. Rata-rata = 665 / 10 = 66,5 kg.",
    "kategori": "TIU",
    "subkategori": "Aritmetika",
    "kunci": "A",
    "pembahasan": "Total berat baru = (8 × 65) + 70 + 75 = 520 + 145 = 665 kg. Rata-rata = 665 / 10 = 66,5 kg."
  },
  {
    "id": "pb-deret-1",
    "number": 110,
    "sectionNumber": 1,
    "subtest": "TIU",
    "topic": "TIU - Seri Angka & Huruf",
    "section": "Bagian 2B: Kemampuan Numerik - Seri Angka",
    "question": "3, 6, 12, 24, 48, ...",
    "options": [
      {
        "label": "A",
        "text": "72",
        "weight": 0
      },
      {
        "label": "B",
        "text": "84",
        "weight": 0
      },
      {
        "label": "C",
        "text": "96",
        "weight": 5
      },
      {
        "label": "D",
        "text": "108",
        "weight": 0
      },
      {
        "label": "E",
        "text": "120",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Pola dikali 2 secara berurutan: 48 × 2 = 96.",
    "kategori": "TIU",
    "subkategori": "Deret Angka",
    "kunci": "C",
    "pembahasan": "Pola dikali 2 secara berurutan: 48 × 2 = 96."
  },
  {
    "id": "pb-deret-2",
    "number": 111,
    "sectionNumber": 2,
    "subtest": "TIU",
    "topic": "TIU - Seri Angka & Huruf",
    "section": "Bagian 2B: Kemampuan Numerik - Seri Angka",
    "question": "4, 7, 12, 19, 28, ...",
    "options": [
      {
        "label": "A",
        "text": "35",
        "weight": 0
      },
      {
        "label": "B",
        "text": "37",
        "weight": 0
      },
      {
        "label": "C",
        "text": "39",
        "weight": 5
      },
      {
        "label": "D",
        "text": "41",
        "weight": 0
      },
      {
        "label": "E",
        "text": "43",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Selisih bertambah bilangan ganjil: +3, +5, +7, +9, +11 => 28 + 11 = 39.",
    "kategori": "TIU",
    "subkategori": "Deret Angka",
    "kunci": "C",
    "pembahasan": "Selisih bertambah bilangan ganjil: +3, +5, +7, +9, +11 => 28 + 11 = 39."
  },
  {
    "id": "pb-deret-3",
    "number": 112,
    "sectionNumber": 3,
    "subtest": "TIU",
    "topic": "TIU - Seri Angka & Huruf",
    "section": "Bagian 2B: Kemampuan Numerik - Seri Angka",
    "question": "2, 3, 5, 8, 13, 21, ...",
    "options": [
      {
        "label": "A",
        "text": "29",
        "weight": 0
      },
      {
        "label": "B",
        "text": "31",
        "weight": 0
      },
      {
        "label": "C",
        "text": "34",
        "weight": 5
      },
      {
        "label": "D",
        "text": "36",
        "weight": 0
      },
      {
        "label": "E",
        "text": "38",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Deret Fibonacci (jumlah dua suku sebelumnya): 13 + 21 = 34.",
    "kategori": "TIU",
    "subkategori": "Deret Angka",
    "kunci": "C",
    "pembahasan": "Deret Fibonacci (jumlah dua suku sebelumnya): 13 + 21 = 34."
  },
  {
    "id": "pb-deret-4",
    "number": 113,
    "sectionNumber": 4,
    "subtest": "TIU",
    "topic": "TIU - Seri Angka & Huruf",
    "section": "Bagian 2B: Kemampuan Numerik - Seri Angka",
    "question": "100, 95, 85, 70, 50, ...",
    "options": [
      {
        "label": "A",
        "text": "20",
        "weight": 0
      },
      {
        "label": "B",
        "text": "25",
        "weight": 5
      },
      {
        "label": "C",
        "text": "30",
        "weight": 0
      },
      {
        "label": "D",
        "text": "35",
        "weight": 0
      },
      {
        "label": "E",
        "text": "40",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Pola pengurangan bertingkat: -5, -10, -15, -20, -25 => 50 - 25 = 25.",
    "kategori": "TIU",
    "subkategori": "Deret Angka",
    "kunci": "B",
    "pembahasan": "Pola pengurangan bertingkat: -5, -10, -15, -20, -25 => 50 - 25 = 25."
  },
  {
    "id": "pb-deret-5",
    "number": 114,
    "sectionNumber": 5,
    "subtest": "TIU",
    "topic": "TIU - Seri Angka & Huruf",
    "section": "Bagian 2B: Kemampuan Numerik - Seri Angka",
    "question": "1, 4, 9, 16, 25, 36, ...",
    "options": [
      {
        "label": "A",
        "text": "42",
        "weight": 0
      },
      {
        "label": "B",
        "text": "45",
        "weight": 0
      },
      {
        "label": "C",
        "text": "49",
        "weight": 5
      },
      {
        "label": "D",
        "text": "54",
        "weight": 0
      },
      {
        "label": "E",
        "text": "64",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Pola bilangan kuadrat n^2: 7^2 = 49.",
    "kategori": "TIU",
    "subkategori": "Deret Angka",
    "kunci": "C",
    "pembahasan": "Pola bilangan kuadrat n^2: 7^2 = 49."
  },
  {
    "id": "pb-deret-6",
    "number": 115,
    "sectionNumber": 6,
    "subtest": "TIU",
    "topic": "TIU - Seri Angka & Huruf",
    "section": "Bagian 2B: Kemampuan Numerik - Seri Angka",
    "question": "A, C, E, G, I, ...",
    "options": [
      {
        "label": "A",
        "text": "J",
        "weight": 0
      },
      {
        "label": "B",
        "text": "K",
        "weight": 5
      },
      {
        "label": "C",
        "text": "L",
        "weight": 0
      },
      {
        "label": "D",
        "text": "M",
        "weight": 0
      },
      {
        "label": "E",
        "text": "N",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Pola melompati 1 huruf abjad (+2): I (+2) = K.",
    "kategori": "TIU",
    "subkategori": "Deret Angka",
    "kunci": "B",
    "pembahasan": "Pola melompati 1 huruf abjad (+2): I (+2) = K."
  },
  {
    "id": "pb-deret-7",
    "number": 116,
    "sectionNumber": 7,
    "subtest": "TIU",
    "topic": "TIU - Seri Angka & Huruf",
    "section": "Bagian 2B: Kemampuan Numerik - Seri Angka",
    "question": "Z, X, V, T, R, ...",
    "options": [
      {
        "label": "A",
        "text": "P",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Q",
        "weight": 0
      },
      {
        "label": "C",
        "text": "O",
        "weight": 0
      },
      {
        "label": "D",
        "text": "S",
        "weight": 0
      },
      {
        "label": "E",
        "text": "M",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Pola mundur melompati 1 huruf (-2): R (-2) = P.",
    "kategori": "TIU",
    "subkategori": "Deret Angka",
    "kunci": "A",
    "pembahasan": "Pola mundur melompati 1 huruf (-2): R (-2) = P."
  },
  {
    "id": "pb-deret-8",
    "number": 117,
    "sectionNumber": 8,
    "subtest": "TIU",
    "topic": "TIU - Seri Angka & Huruf",
    "section": "Bagian 2B: Kemampuan Numerik - Seri Angka",
    "question": "2, 4, 3, 6, 5, 10, 9, ...",
    "options": [
      {
        "label": "A",
        "text": "14",
        "weight": 0
      },
      {
        "label": "B",
        "text": "16",
        "weight": 0
      },
      {
        "label": "C",
        "text": "18",
        "weight": 5
      },
      {
        "label": "D",
        "text": "20",
        "weight": 0
      },
      {
        "label": "E",
        "text": "22",
        "weight": 0
      }
    ],
    "answer": "C",
    "key": "C",
    "explanation": "Pola bergantian: ×2, kemudian -1. Terakhir 9 × 2 = 18.",
    "kategori": "TIU",
    "subkategori": "Deret Angka",
    "kunci": "C",
    "pembahasan": "Pola bergantian: ×2, kemudian -1. Terakhir 9 × 2 = 18."
  },
  {
    "id": "pb-logika-1",
    "number": 118,
    "sectionNumber": 1,
    "subtest": "TIU",
    "topic": "TIU - Silogisme & Logika Analitik",
    "section": "Bagian 3: Kemampuan Logika",
    "question": "Semua dosen perguruan tinggi adalah sarjana. Sebagian dosen perguruan tinggi adalah penulis buku ilmiah. Kesimpulan yang tepat adalah ...",
    "options": [
      {
        "label": "A",
        "text": "Semua sarjana adalah penulis buku ilmiah",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Sebagian sarjana adalah penulis buku ilmiah",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Semua penulis buku ilmiah adalah dosen",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Sebagian dosen bukan sarjana",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Tidak ada hubungan antara sarjana dan penulis",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Premis 1: Semua Dosen adalah Sarjana. Premis 2: Sebagian Dosen adalah Penulis. Karena ada premis partikular, maka kesimpulannya partikular: Sebagian sarjana adalah penulis buku ilmiah.",
    "kategori": "TIU",
    "subkategori": "Penalaran Logis",
    "kunci": "B",
    "pembahasan": "Premis 1: Semua Dosen adalah Sarjana. Premis 2: Sebagian Dosen adalah Penulis. Karena ada premis partikular, maka kesimpulannya partikular: Sebagian sarjana adalah penulis buku ilmiah."
  },
  {
    "id": "pb-logika-2",
    "number": 119,
    "sectionNumber": 2,
    "subtest": "TIU",
    "topic": "TIU - Silogisme & Logika Analitik",
    "section": "Bagian 3: Kemampuan Logika",
    "question": "Jika hari hujan deras, maka jalanan protokol tergenang air. Hari ini jalanan protokol tidak tergenang air. Kesimpulan yang sah adalah ...",
    "options": [
      {
        "label": "A",
        "text": "Hari ini hujan rintik-rintik",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Hari ini tidak hujan deras",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Jalanan protokol diperbaiki",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Hujan terjadi kemarin",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Air cepat surut",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Berdasarkan Modus Tollens: p -> q, ~q, maka kesimpulannya ~p (Hari ini tidak hujan deras).",
    "kategori": "TIU",
    "subkategori": "Penalaran Logis",
    "kunci": "B",
    "pembahasan": "Berdasarkan Modus Tollens: p -> q, ~q, maka kesimpulannya ~p (Hari ini tidak hujan deras)."
  },
  {
    "id": "pb-logika-3",
    "number": 120,
    "sectionNumber": 3,
    "subtest": "TIU",
    "topic": "TIU - Silogisme & Logika Analitik",
    "section": "Bagian 3: Kemampuan Logika",
    "question": "Tidak ada koruptor yang bermoral tinggi. Sebagian pejabat publik adalah koruptor. Kesimpulan yang benar adalah ...",
    "options": [
      {
        "label": "A",
        "text": "Semua pejabat publik tidak bermoral tinggi",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Sebagian pejabat publik tidak bermoral tinggi",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Semua koruptor bukan pejabat",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Semua yang bermoral tinggi adalah pejabat",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Tidak ada kesimpulan",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Kaidah silogisme negatif-partikular menghasilkan kesimpulan partikular negatif: Sebagian pejabat publik tidak bermoral tinggi.",
    "kategori": "TIU",
    "subkategori": "Penalaran Logis",
    "kunci": "B",
    "pembahasan": "Kaidah silogisme negatif-partikular menghasilkan kesimpulan partikular negatif: Sebagian pejabat publik tidak bermoral tinggi."
  },
  {
    "id": "pb-logika-4",
    "number": 121,
    "sectionNumber": 4,
    "subtest": "TIU",
    "topic": "TIU - Silogisme & Logika Analitik",
    "section": "Bagian 3: Kemampuan Logika",
    "question": "Enam orang (A, B, C, D, E, F) duduk berjajar. A berada di sebelah kiri B tetapi di sebelah kanan C. D berada di antara E dan F. Jika C berada di ujung kiri paling barat, maka yang berada di urutan kedua dari kiri adalah ...",
    "options": [
      {
        "label": "A",
        "text": "B",
        "weight": 0
      },
      {
        "label": "B",
        "text": "A",
        "weight": 5
      },
      {
        "label": "C",
        "text": "C",
        "weight": 0
      },
      {
        "label": "D",
        "text": "D",
        "weight": 0
      },
      {
        "label": "E",
        "text": "E",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Urutan posisi dari kiri: C - A - B - ... Karena C di ujung kiri paling barat, posisi kedua adalah A.",
    "kategori": "TIU",
    "subkategori": "Penalaran Logis",
    "kunci": "B",
    "pembahasan": "Urutan posisi dari kiri: C - A - B - ... Karena C di ujung kiri paling barat, posisi kedua adalah A."
  },
  {
    "id": "pb-logika-5",
    "number": 122,
    "sectionNumber": 5,
    "subtest": "TIU",
    "topic": "TIU - Silogisme & Logika Analitik",
    "section": "Bagian 3: Kemampuan Logika",
    "question": "Semua unggas bertelur. Bebek adalah unggas air. Kesimpulan yang sah adalah ...",
    "options": [
      {
        "label": "A",
        "text": "Bebek tidak bertelur",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Bebek bertelur",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Semua yang bertelur adalah bebek",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Unggas air tidak bertelur",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Telur bebek paling besar",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Berdasarkan silogisme kategorik: Bebek termasuk unggas, dan semua unggas bertelur, maka Bebek bertelur.",
    "kategori": "TIU",
    "subkategori": "Penalaran Logis",
    "kunci": "B",
    "pembahasan": "Berdasarkan silogisme kategorik: Bebek termasuk unggas, dan semua unggas bertelur, maka Bebek bertelur."
  },
  {
    "id": "pb-logika-6",
    "number": 123,
    "sectionNumber": 6,
    "subtest": "TIU",
    "topic": "TIU - Silogisme & Logika Analitik",
    "section": "Bagian 3: Kemampuan Logika",
    "question": "Jika x > y dan y > z, maka hubungan antara x dan z adalah ...",
    "options": [
      {
        "label": "A",
        "text": "x < z",
        "weight": 0
      },
      {
        "label": "B",
        "text": "x > z",
        "weight": 5
      },
      {
        "label": "C",
        "text": "x = z",
        "weight": 0
      },
      {
        "label": "D",
        "text": "x + y = z",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Tidak dapat ditentukan",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Sifat transitif pertidaksamaan: x > y dan y > z berimplikasi langsung x > z.",
    "kategori": "TIU",
    "subkategori": "Penalaran Logis",
    "kunci": "B",
    "pembahasan": "Sifat transitif pertidaksamaan: x > y dan y > z berimplikasi langsung x > z."
  },
  {
    "id": "pb-twk-1",
    "number": 124,
    "sectionNumber": 1,
    "subtest": "TWK",
    "topic": "TWK - Pilar Negara & Kebangsaan",
    "section": "Bagian 4: Pengetahuan Umum & Kebangsaan",
    "question": "Pancasila sebagai sumber dari segala sumber hukum negara Republik Indonesia ditegaskan dalam ...",
    "options": [
      {
        "label": "A",
        "text": "Ketetapan MPR No. III/MPR/2000 dan UU No. 12 Tahun 2011",
        "weight": 5
      },
      {
        "label": "B",
        "text": "Pembukaan UUD 1945 alinea ke-2",
        "weight": 0
      },
      {
        "label": "C",
        "text": "Dekrit Presiden 5 Juli 1959",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Batang Tubuh UUD 1945 Pasal 1",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Piagam Jakarta 22 Juni 1945",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "Berdasarkan UU No. 12 Tahun 2011 Pasal 2 jo Ketetapan MPR No. III/MPR/2000, Pancasila merupakan sumber segala sumber hukum negara.",
    "kategori": "TWK",
    "subkategori": "Pilar Negara",
    "kunci": "A",
    "pembahasan": "Berdasarkan UU No. 12 Tahun 2011 Pasal 2 jo Ketetapan MPR No. III/MPR/2000, Pancasila merupakan sumber segala sumber hukum negara."
  },
  {
    "id": "pb-twk-2",
    "number": 125,
    "sectionNumber": 2,
    "subtest": "TWK",
    "topic": "TWK - Pilar Negara & Kebangsaan",
    "section": "Bagian 4: Pengetahuan Umum & Kebangsaan",
    "question": "Rumusan sila pertama Pancasila dalam Piagam Jakarta berbunyi ...",
    "options": [
      {
        "label": "A",
        "text": "Ketuhanan Yang Maha Esa",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Ketuhanan dengan kewajiban menjalankan syariat Islam bagi pemeluk-pemeluknya",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Ketuhanan yang berkebudayaan",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Ketuhanan yang berkemakmuran",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Keadilan yang berketuhanan",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Dalam naskah Piagam Jakarta 22 Juni 1945 tertulis 'Ketuhanan dengan kewajiban menjalankan syariat Islam bagi pemeluk-pemeluknya' sebelum diubah pada 18 Agustus 1945.",
    "kategori": "TWK",
    "subkategori": "Pilar Negara",
    "kunci": "B",
    "pembahasan": "Dalam naskah Piagam Jakarta 22 Juni 1945 tertulis 'Ketuhanan dengan kewajiban menjalankan syariat Islam bagi pemeluk-pemeluknya' sebelum diubah pada 18 Agustus 1945."
  },
  {
    "id": "pb-twk-3",
    "number": 126,
    "sectionNumber": 3,
    "subtest": "TWK",
    "topic": "TWK - Pilar Negara & Kebangsaan",
    "section": "Bagian 4: Pengetahuan Umum & Kebangsaan",
    "question": "Lembaga negara baru yang dibentuk pasca-Amandemen UUD 1945 dengan kewenangan menguji UU terhadap UUD adalah ...",
    "options": [
      {
        "label": "A",
        "text": "Mahkamah Agung",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Mahkamah Konstitusi",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Komisi Yudisial",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Badan Pemeriksa Keuangan",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Dewan Perwakilan Daerah",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Mahkamah Konstitusi (MK) dibentuk melalui Amandemen Ketiga UUD 1945 dengan kewenangan menguji UU terhadap UUD 1945 (judicial review).",
    "kategori": "TWK",
    "subkategori": "Pilar Negara",
    "kunci": "B",
    "pembahasan": "Mahkamah Konstitusi (MK) dibentuk melalui Amandemen Ketiga UUD 1945 dengan kewenangan menguji UU terhadap UUD 1945 (judicial review)."
  },
  {
    "id": "pb-twk-4",
    "number": 127,
    "sectionNumber": 4,
    "subtest": "TWK",
    "topic": "TWK - Pilar Negara & Kebangsaan",
    "section": "Bagian 4: Pengetahuan Umum & Kebangsaan",
    "question": "Berdasarkan Pasal 1 ayat (2) UUD 1945 pasca-Amandemen, kedaulatan berada di tangan rakyat dan dilaksanakan ...",
    "options": [
      {
        "label": "A",
        "text": "Sepenuhnya oleh Majelis Permusyawaratan Rakyat",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Menurut Undang-Undang Dasar",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Oleh Presiden dan Wakil Presiden",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Secara langsung melalui referendum",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Oleh Dewan Perwakilan Rakyat",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Pasal 1 ayat (2) UUD 1945 hasil amandemen berbunyi: 'Kedaulatan berada di tangan rakyat dan dilaksanakan menurut Undang-Undang Dasar.'",
    "kategori": "TWK",
    "subkategori": "Pilar Negara",
    "kunci": "B",
    "pembahasan": "Pasal 1 ayat (2) UUD 1945 hasil amandemen berbunyi: 'Kedaulatan berada di tangan rakyat dan dilaksanakan menurut Undang-Undang Dasar.'"
  },
  {
    "id": "pb-twk-5",
    "number": 128,
    "sectionNumber": 5,
    "subtest": "TWK",
    "topic": "TWK - Pilar Negara & Kebangsaan",
    "section": "Bagian 4: Pengetahuan Umum & Kebangsaan",
    "question": "Penulisan kata serapan baku yang tepat menurut Pedoman Umum Ejaan Bahasa Indonesia (PUEBI) adalah ...",
    "options": [
      {
        "label": "A",
        "text": "Praktek, analisa, resiko",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Praktik, analisis, risiko",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Praktek, analisis, resiko",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Praktik, analisa, resiko",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Praktekan, analitis, risiko",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Bentuk baku menurut KBBI dan PUEBI adalah Praktik (practice), Analisis (analysis), dan Risiko (risk).",
    "kategori": "TWK",
    "subkategori": "Pilar Negara",
    "kunci": "B",
    "pembahasan": "Bentuk baku menurut KBBI dan PUEBI adalah Praktik (practice), Analisis (analysis), dan Risiko (risk)."
  },
  {
    "id": "pb-twk-6",
    "number": 129,
    "sectionNumber": 6,
    "subtest": "TWK",
    "topic": "TWK - Pilar Negara & Kebangsaan",
    "section": "Bagian 4: Pengetahuan Umum & Kebangsaan",
    "question": "Prinsip 'Bhinneka Tunggal Ika' pertama kali tertulis dalam kitab kuno masa Majapahit yaitu ...",
    "options": [
      {
        "label": "A",
        "text": "Kitab Negarakertagama",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Kitab Sutasoma",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Kitab Arjunawiwaha",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Kitab Pararaton",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Kitab Baratayuda",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Semboyan Bhinneka Tunggal Ika dipetik dari Kitab Sutasoma karangan Mpu Tantular pada masa keemasan Majapahit.",
    "kategori": "TWK",
    "subkategori": "Pilar Negara",
    "kunci": "B",
    "pembahasan": "Semboyan Bhinneka Tunggal Ika dipetik dari Kitab Sutasoma karangan Mpu Tantular pada masa keemasan Majapahit."
  },
  {
    "id": "pb-twk-7",
    "number": 130,
    "sectionNumber": 7,
    "subtest": "TWK",
    "topic": "TWK - Pilar Negara & Kebangsaan",
    "section": "Bagian 4: Pengetahuan Umum & Kebangsaan",
    "question": "Hak DPR untuk melakukan penyelidikan terhadap pelaksanaan undang-undang atau kebijakan pemerintah disebut ...",
    "options": [
      {
        "label": "A",
        "text": "Hak Interpelasi",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Hak Angket",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Hak Menyatakan Pendapat",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Hak Imunitas",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Hak Budget",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Hak Angket adalah hak DPR untuk melakukan penyelidikan terhadap kebijakan pemerintah yang penting dan strategis.",
    "kategori": "TWK",
    "subkategori": "Pilar Negara",
    "kunci": "B",
    "pembahasan": "Hak Angket adalah hak DPR untuk melakukan penyelidikan terhadap kebijakan pemerintah yang penting dan strategis."
  },
  {
    "id": "pb-twk-8",
    "number": 131,
    "sectionNumber": 8,
    "subtest": "TWK",
    "topic": "TWK - Pilar Negara & Kebangsaan",
    "section": "Bagian 4: Pengetahuan Umum & Kebangsaan",
    "question": "Badan Penyelidik Usaha-Usaha Persiapan Kemerdekaan Indonesia (BPUPKI) dibentuk pada tanggal ...",
    "options": [
      {
        "label": "A",
        "text": "1 Maret 1945",
        "weight": 5
      },
      {
        "label": "B",
        "text": "29 Mei 1945",
        "weight": 0
      },
      {
        "label": "C",
        "text": "1 Juni 1945",
        "weight": 0
      },
      {
        "label": "D",
        "text": "22 Juni 1945",
        "weight": 0
      },
      {
        "label": "E",
        "text": "7 Agustus 1945",
        "weight": 0
      }
    ],
    "answer": "A",
    "key": "A",
    "explanation": "BPUPKI (Dokuritsu Junbi Cosakai) diumumkan pembentukannya pada 1 Maret 1945 dan diresmikan 28 April 1945 dipimpin Dr. Radjiman Wedyodiningrat.",
    "kategori": "TWK",
    "subkategori": "Pilar Negara",
    "kunci": "A",
    "pembahasan": "BPUPKI (Dokuritsu Junbi Cosakai) diumumkan pembentukannya pada 1 Maret 1945 dan diresmikan 28 April 1945 dipimpin Dr. Radjiman Wedyodiningrat."
  },
  {
    "id": "pb-twk-9",
    "number": 132,
    "sectionNumber": 9,
    "subtest": "TWK",
    "topic": "TWK - Pilar Negara & Kebangsaan",
    "section": "Bagian 4: Pengetahuan Umum & Kebangsaan",
    "question": "Sikap positif terhadap sila Persatuan Indonesia dalam kehidupan bermasyarakat dicerminkan oleh ...",
    "options": [
      {
        "label": "A",
        "text": "Menghargai hasil karya orang lain",
        "weight": 0
      },
      {
        "label": "B",
        "text": "Mementingkan kepentingan bangsa dan negara di atas kepentingan pribadi/golongan",
        "weight": 5
      },
      {
        "label": "C",
        "text": "Beribadah sesuai agama dan keyakinan masing-masing",
        "weight": 0
      },
      {
        "label": "D",
        "text": "Bermusyawarah untuk mufakat",
        "weight": 0
      },
      {
        "label": "E",
        "text": "Memberikan bantuan kepada fakir miskin",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Sila ke-3 menekankan persatuan dan menempatkan persatuan, kesatuan, kepentingan serta keselamatan bangsa di atas kepentingan pribadi/golongan.",
    "kategori": "TWK",
    "subkategori": "Pilar Negara",
    "kunci": "B",
    "pembahasan": "Sila ke-3 menekankan persatuan dan menempatkan persatuan, kesatuan, kepentingan serta keselamatan bangsa di atas kepentingan pribadi/golongan."
  },
  {
    "id": "pb-twk-10",
    "number": 133,
    "sectionNumber": 10,
    "subtest": "TWK",
    "topic": "TWK - Pilar Negara & Kebangsaan",
    "section": "Bagian 4: Pengetahuan Umum & Kebangsaan",
    "question": "Jumlah provinsi di Indonesia pada awal kemerdekaan tanggal 19 Agustus 1945 hasil sidang PPKI adalah ...",
    "options": [
      {
        "label": "A",
        "text": "6 Provinsi",
        "weight": 0
      },
      {
        "label": "B",
        "text": "8 Provinsi",
        "weight": 5
      },
      {
        "label": "C",
        "text": "10 Provinsi",
        "weight": 0
      },
      {
        "label": "D",
        "text": "12 Provinsi",
        "weight": 0
      },
      {
        "label": "E",
        "text": "14 Provinsi",
        "weight": 0
      }
    ],
    "answer": "B",
    "key": "B",
    "explanation": "Sidang PPKI 19 Agustus 1945 membagi wilayah Indonesia menjadi 8 Provinsi (Sumatera, Jawa Barat, Jawa Tengah, Jawa Timur, Sunda Kecil, Maluku, Sulawesi, Kalimantan).",
    "kategori": "TWK",
    "subkategori": "Pilar Negara",
    "kunci": "B",
    "pembahasan": "Sidang PPKI 19 Agustus 1945 membagi wilayah Indonesia menjadi 8 Provinsi (Sumatera, Jawa Barat, Jawa Tengah, Jawa Timur, Sunda Kecil, Maluku, Sulawesi, Kalimantan)."
  }
];

/**
 * Deteksi otomatis apakah berkas adalah Buku 2: Pasti Bisa Lolos Tes CPNS & Pegawai BUMN
 */
export function isPastiBisaLolosBook(fileName = "", textContent = ""): boolean {
  const lowerName = (fileName || "").toLowerCase();
  const lowerText = (textContent || "").toLowerCase();

  const nameMatch =
    lowerName.includes("soa2") ||
    lowerName.includes("soal2") ||
    lowerName.includes("pasti bisa lolos") ||
    lowerName.includes("pasti_bisa_lolos") ||
    (lowerName.includes("cpns") && lowerName.includes("bumn")) ||
    lowerName.includes("cmedia") ||
    lowerName.includes("nurul hudha") ||
    lowerName.includes("hudha");

  const textMatch =
    lowerText.includes("pasti bisa lolos tes cpns") ||
    lowerText.includes("pegawai bumn") ||
    lowerText.includes("nurul hudha") ||
    lowerText.includes("cmedia") ||
    lowerText.includes("ihwan s.n") ||
    lowerText.includes("siswi yuni");

  return Boolean(nameMatch || textMatch);
}

/**
 * Dapatkan kumpulan butir soal terverifikasi Buku 2 dengan filter subtes opsional
 */
export function getPastiBisaLolosQuestions(filterSubtest?: string): PastiBisaQuestion[] {
  if (!filterSubtest || filterSubtest === "SEMUA" || filterSubtest === "ALL") {
    return PASTI_BISA_LOLOS_QUESTIONS;
  }
  return PASTI_BISA_LOLOS_QUESTIONS.filter((q) => q.subtest === filterSubtest);
}

/**
 * Modul pembelajaran terstruktur untuk mode impor materi Buku 2
 */
export function getPastiBisaLolosMateri() {
  return {
    type: "MATERI",
    title: "Masteri Lengkap Buku Pasti Bisa Lolos Tes CPNS & Pegawai BUMN (Penerbit Cmedia)",
    subtest: "TIU",
    topic: "Kemampuan Verbal, Numerik, Logika & Pengetahuan Umum",
    overview:
      "Modul kurikulum terstruktur dari Buku 'Pasti Bisa Lolos Tes CPNS & Pegawai BUMN' (306 halaman) oleh Nurul Hudha dkk. Mencakup 4 bagian penguasaan utama: Kemampuan Verbal (Sinonim, Antonim, Analogi, Pengelompokan Kata), Kemampuan Numerik (Aritmetika Aljabar, Seri Angka, Seri Huruf, Matematika Cerita), Kemampuan Logika & Penalaran Analitis, serta Pengetahuan Umum & Wawasan Kebangsaan berstandar seleksi CPNS & BUMN.",
    sections: [
      {
        heading: "1. Kemampuan Verbal (TIU)",
        content:
          "• Sinonim & Perbendaharaan Kosakata: Penguasaan kata baku KBBI, istilah hukum, politik, dan ilmiah (misal: Agitasi = Hasutan, Delik = Tindak Pidana, Evokasi = Penggugah Rasa).\n• Antonim (Lawan Kata): Membedakan nuansa kata dan menghindari perangkap opsi sinonim (misal: Nomadik >< Menetap, Progresif >< Regresif).\n• Analogi Kata: Menemukan relasi keterhubungan logis yang setara (Fungsi, Sebab-Akibat, Pasangan Alamiah, Hierarki).\n• Pengelompokan Kata: Ketajaman analisis memisahkan satu kata yang tidak sekelompok sifat atau fungsinya."
      },
      {
        heading: "2. Kemampuan Numerik & Berhitung Cepat (TIU)",
        content:
          "• Aritmetika Cepat: Penguasaan operasi pecahan, desimal, persentase, dan trik perkalian tanpa kalkulator.\n• Seri / Deret Angka & Huruf: Pola aritmetika (+/-), pola geometri (×/÷), pola selisih bertingkat, dan deret Fibonacci.\n• Soal Cerita Matematika: Kecepatan-jarak-waktu, perbandingan senilai vs berbalik nilai, dan perhitungan laba-rugi perdagangan."
      },
      {
        heading: "3. Kemampuan Logika & Penalaran Analitis (TIU)",
        content:
          "• Silogisme Kuantor: Aturan inferensi premis universal ('Semua') dan premis partikular ('Sebagian/Beberapa').\n• Logika Kondisional: Modus Ponens (p -> q, p => q) dan Modus Tollens (p -> q, ~q => ~p).\n• Logika Analitik: Tabel matriks, urutan antrean posisi berderet, dan pemetaan relasi antar tokoh."
      },
      {
        heading: "4. Pengetahuan Umum & Kebangsaan (TWK & BUMN)",
        content:
          "• Pancasila & Sejarah Perumusan: Dinamika sidang BPUPKI, Piagam Jakarta, butir pengamalan 45 butir Pancasila.\n• UUD 1945 & Ketatanegaraan: Pokok pasal hasil amandemen I-IV, checks and balances lembaga negara (DPR, DPD, MK, MA, BPK).\n• Bahasa Indonesia: Kaidah ejaan PUEBI, kata baku KBBI, dan kalimat efektif bebas dari pleonasme."
      }
    ],
    tables: [
      {
        title: "Sebaran Materi & Pola Penilaian CPNS & Pegawai BUMN",
        headers: ["Bagian Modul", "Cakupan Materi", "Fokus Kemampuan", "Strategi Waktu"],
        rows: [
          ["Bagian 1", "Kemampuan Verbal (Sinonim, Antonim, Analogi)", "Penguasaan Kosakata & Daya Nalar", "30 detik / butir"],
          ["Bagian 2", "Kemampuan Numerik (Aritmetika & Deret)", "Ketepatan Berhitung & Logika Pola", "50 detik / butir"],
          ["Bagian 3", "Kemampuan Logika (Silogisme & Analitik)", "Penarikan Kesimpulan Sah", "60 detik / butir"],
          ["Bagian 4", "Pengetahuan Umum & Kebangsaan", "Wawasan Negara & Bahasa Baku", "35 detik / butir"]
        ]
      }
    ],
    mnemonics: [
      "Verbal: Carilah makna inti kata di kamus baku, jangan mengandalkan tebakan sehari-hari.",
      "Numerik: Cek selisih antar angka pertama sebelum menebak rumus deret yang rumit.",
      "Silogisme: Jika ada satu premis 'Sebagian', maka kesimpulan pasti memakai kata 'Sebagian'."
    ],
    quizQuestions: PASTI_BISA_LOLOS_QUESTIONS.slice(0, 10).map((q) => ({
      question: q.question,
      options: q.options.map((o) => `${o.label}. ${o.text}`),
      answer: q.answer,
      explanation: q.explanation
    }))
  };
}
