import { CurriculumSubtopic } from "@/types/curriculum";

/**
 * Pengayaan Lengkap Kurikulum SKD CPNS 2026 (KepmenPAN-RB 674/2026 & FR 2024–2026):
 * - Prioritas 1: Penalaran Induktif (M06-6A), Penalaran Matriks 3×3 (M14-14B), Empat Konsensus (M04-4A)
 * - Prioritas 2: BPUPKI & PPKI (M01-1A), Organisasi Pergerakan Modern (M01-1B), Pasal UUD & MPR/MA/MK (M04-4H),
 *   Bela Negara Nir-Militer (M03-3B), Kata Bercetak Miring EYD V (M05-5B), Analisis Tabel (M11-11D),
 *   Jaring-Jaring Kubus (M15-15B), dan skenario TKP tambahan (M17-17B, M18-18B, M19-19B, M21-21B).
 * - Plus 6 sub-bab FR 2026 inti (UU ASN 20/2023, Penalaran Paragraf, Silogisme 3 Premis, Peluang, Layanan Inklusif, Netralitas & UU PDP).
 */
export const FR_2026_SUBTOPICS: Record<string, CurriculumSubtopic[]> = {
  M01: [
    {
      sub_id: "M01-1A",
      module_id: "M01",
      title: "Sidang BPUPKI & PPKI: Rumusan Dasar Negara & Piagam Jakarta",
      badge: "pola_terbaru",
      validated_on: "2026-12",
      summary:
        "BPUPKI (Dokuritsu Junbi Cosakai) diketuai dr. Radjiman Wedyodiningrat menggelar 2 sidang resmi: Sidang I (29 Mei–1 Juni 1945) merumuskan dasar negara (Moh. Yamin, Soepomo, Ir. Soekarno) dan Sidang II (10–17 Juli 1945) merancang UUD. Panitia Sembilan menghasilkan Piagam Jakarta (22 Juni 1945), lalu PPKI mengesahkan UUD 1945 & Pancasila pada 18 Agustus 1945.",
      key_points: [
        "Sidang BPUPKI I: Moh. Yamin (29 Mei), Prof. Soepomo (31 Mei — teori negara integralistik), Ir. Soekarno (1 Juni — istilah Pancasila & Trisila/Ekasila).",
        "Panitia Sembilan merumuskan Piagam Jakarta (22 Juni 1945); sila pertama mengalami perubahan demi persatuan Indonesia Timur menjadi 'Ketuhanan Yang Maha Esa' pada 18 Agustus 1945.",
        "Sidang PPKI I (18 Agustus 1945): (1) Mengesahkan UUD 1945, (2) Memilih Soekarno–Hatta sebagai Presiden & Wapres, (3) Membentuk Komite Nasional (KNIP).",
      ],
      mnemonic: "YA-SO-SO (Yamin 29 Mei, Soepomo 31 Mei, Soekarno 1 Juni) · PPKI-18: UUD-Presiden-KNIP",
      trap: "Terkecoh menukar gagasan 'Negara Integralistik' (Soepomo) dengan gagasan 'Peri Kebangsaan' (Moh. Yamin), atau salah tanggal pengesahan UUD (18 Agustus, bukan 17 Agustus).",
      quick_tip: "Jika soal menyebut 'negara menyatu dengan seluruh rakyat / paham integralistik', jawabannya pasti Prof. Dr. Soepomo (31 Mei 1945).",
      pancing_question: {
        stem: "Tokoh yang menyampaikan gagasan paham negara integralistik pada Sidang BPUPKI pertama tanggal 31 Mei 1945 adalah...",
        options: [
          { key: "A", text: "Mr. Mohammad Yamin" },
          { key: "B", text: "Prof. Dr. Soepomo" },
          { key: "C", text: "Ir. Soekarno" },
          { key: "D", text: "Drs. Mohammad Hatta" },
          { key: "E", text: "Mr. A.A. Maramis" },
        ],
        answer: "B",
        teaser_explanation:
          "Prof. Dr. Soepomo pada 31 Mei 1945 mengajukan konsep negara integralistik (persatuan, kekeluargaan, keseimbangan lahir-batin, musyawarah, keadilan rakyat).",
      },
      quiz_questions: [
        {
          id: "q-m01-1a-1",
          difficulty: "sedang",
          stem: "Perubahan tujuh kata pada sila pertama Piagam Jakarta menjadi 'Ketuhanan Yang Maha Esa' pada 18 Agustus 1945 mencerminkan nilai...",
          options: [
            { key: "A", text: "Dominasi mayoritas atas minoritas" },
            { key: "B", text: "Semangat persatuan, toleransi, dan mengutamakan keutuhan NKRI di atas kepentingan golongan" },
            { key: "C", text: "Penolakan terhadap nilai-nilai religius" },
            { key: "D", text: "Tekanan pemerintah militer Jepang" },
            { key: "E", text: "Kompromi politik sementara tanpa dasar hukum" },
          ],
          answer: "B",
          explanation:
            "Para pendiri bangsa rela berkorban demi menjaga integrasi wilayah Indonesia bagian timur agar NKRI tetap utuh bersatu.",
          shortcut: "Perubahan Piagam Jakarta -> Persatuan & mengutamakan kepentingan bangsa.",
        },
      ],
    },
    {
      sub_id: "M01-1B",
      module_id: "M01",
      title: "Organisasi Pergerakan Nasional & Penerapan Nilainya Sekarang",
      badge: "pola_terbaru",
      validated_on: "2026-12",
      summary:
        "Soal FR TWK modern mengaitkan nilai perjuangan Budi Utomo (1908), Sarekat Islam (1911), Indische Partij (1912), Perhimpunan Indonesia, dan Sumpah Pemuda (1928) dengan sikap ASN masa kini: inklusif, non-primordial, kolaboratif, dan berorientasi kemajuan bangsa.",
      key_points: [
        "Budi Utomo (20 Mei 1908 — dr. Sutomo): pelopor organisasi modern berbasis pendidikan & kebangkitan nasional.",
        "Indische Partij (1912 — Tiga Serangkai: Douwes Dekker, Cipto Mangunkusumo, Ki Hajar Dewantara): partai politik pertama yang tegas menuntut kemerdekaan & inklusif lintas etnis.",
        "Sumpah Pemuda (28 Oktober 1928): meleburkan sifat kedaerahan (Jong Java, Jong Sumatranen Bond, dll.) menjadi satu identitas bangsa Indonesia.",
      ],
      mnemonic: "BU-SI-IP-SP (1908 Budi Utomo, 1911 Sarekat Islam, 1912 Indische Partij, 1928 Sumpah Pemuda)",
      trap: "Hanya menghafal tahun tanpa memahami nilai implementasinya pada kasus modern (mis. menolak nepotisme berbasis daerah = nilai Sumpah Pemuda & Indische Partij).",
      quick_tip: "Jika soal studi kasus menyebut 'meleburkan sekat daerah/suku dalam tim kerja', kaitkan dengan semangat Sumpah Pemuda 1928 & Indische Partij.",
      pancing_question: {
        stem: "Penerapan nilai perjuangan Indische Partij (Tiga Serangkai) dalam birokrasi ASN modern paling tepat dicerminkan oleh sikap...",
        options: [
          { key: "A", text: "Mengutamakan pegawai dari daerah asal yang sama dalam promosi jabatan" },
          { key: "B", text: "Membangun pelayanan dan kolaborasi kerja yang inklusif tanpa membedakan suku, agama, atau latar belakang" },
          { key: "C", text: "Menolak seluruh kerja sama dengan lembaga internasional" },
          { key: "D", text: "Memprioritaskan senioritas di atas kompetensi kerja" },
          { key: "E", text: "Memisahkan ruang kerja berdasarkan latar belakang budaya" },
        ],
        answer: "B",
        teaser_explanation:
          "Indische Partij mempelopori nasionalisme inklusif lintas etnis ('Indie untuk semua yang mencintai tanah air'), relevan dengan prinsip merit & anti-diskriminasi ASN.",
      },
      quiz_questions: [
        {
          id: "q-m01-1b-1",
          difficulty: "sedang",
          stem: "Makna strategis Hari Kebangkitan Nasional (20 Mei 1908 — Budi Utomo) bagi perubahan strategi perjuangan bangsa Indonesia adalah...",
          options: [
            { key: "A", text: "Dimulainya perlawanan bersenjata di seluruh daerah secara terpisah" },
            { key: "B", text: "Peralihan dari perjuangan fisik kedaerahan menuju perjuangan terorganisasi modern melalui pendidikan" },
            { key: "C", text: "Berakhirnya sistem tanam paksa di Jawa" },
            { key: "D", text: "Pembentukan tentara nasional pertama" },
            { key: "E", text: "Pengesahan bahasa Indonesia sebagai bahasa negara" },
          ],
          answer: "B",
          explanation:
            "Budi Utomo menandai lahirnya kesadaran berorganisasi modern dan mencerdaskan bangsa sebagai jalan menuju kemerdekaan.",
          shortcut: "1908 = Organisasi modern + Pendidikan.",
        },
      ],
    },
  ],
  M02: [
    {
      sub_id: "M02-2B",
      module_id: "M02",
      title: "UU ASN No. 20 Tahun 2023 & Transformasi Manajemen ASN",
      badge: "pola_terbaru",
      validated_on: "2026-12",
      summary:
        "UU No. 20 Tahun 2023 menggantikan UU No. 5 Tahun 2014 tentang ASN. Fokus utamanya adalah 7 agenda transformasi ASN: digitalisasi manajemen ASN, kesetaraan hak PNS & PPPK, mobilitas talenta nasional, penataan non-ASN, serta penguatan Core Values BerAKHLAK dan sistem merit.",
      key_points: [
        "Pegawai ASN terdiri atas PNS dan PPPK dengan hak kesejahteraan (jaminan pensiun & hari tua) yang disetarakan.",
        "Instansi dilarang mengangkat pegawai non-ASN baru untuk mengisi jabatan ASN.",
        "Mobilitas talenta nasional memungkinkan ASN berprestasi berpindah lintas instansi/wilayah berbasis sistem merit.",
      ],
      mnemonic: "DI-SE-MO-NO-BE (Digitalisasi, Setara PNS-PPPK, Mobilitas talenta, Non-ASN ditata, BerAKHLAK)",
      trap: "Peserta sering terkecoh menyebut UU ASN terbaru masih UU No. 5 Tahun 2014.",
      quick_tip: "Jika soal menyinggung 'kesetaraan penghargaan & jaminan hari tua PNS-PPPK' atau 'mobilitas talenta nasional', langsung rujuk UU No. 20 Tahun 2023.",
      pancing_question: {
        stem: "Salah satu pembaruan fundamental dalam UU No. 20 Tahun 2023 tentang ASN dibandingkan UU No. 5 Tahun 2014 adalah...",
        options: [
          { key: "A", text: "Menghapus status PPPK di seluruh instansi pemerintah" },
          { key: "B", text: "Menyetarakan komponen penghargaan dan jaminan pensiun/hari tua bagi PNS dan PPPK" },
          { key: "C", text: "Memperbolehkan ASN menjadi pengurus aktif partai politik di daerah" },
          { key: "D", text: "Menghapus kewajiban uji kompetensi dalam sistem merit" },
          { key: "E", text: "Membatasi mutasi ASN hanya di dalam satu kabupaten" },
        ],
        answer: "B",
        teaser_explanation:
          "UU No. 20 Tahun 2023 mengakui kesetaraan hak penghargaan dan jaminan sosial bagi PNS maupun PPPK.",
      },
      quiz_questions: [
        {
          id: "q-m02-2b-1",
          difficulty: "sedang",
          stem: "Berdasarkan UU No. 20 Tahun 2023 tentang ASN, salah satu pilar utama manajemen ASN modern untuk menjawab kesenjangan SDM antarwilayah adalah...",
          options: [
            { key: "A", text: "Rekrutmen tertutup khusus putra daerah" },
            { key: "B", text: "Mobilitas talenta nasional lintas instansi pusat dan daerah" },
            { key: "C", text: "Pengangkatan tenaga non-ASN secara permanen tanpa seleksi" },
            { key: "D", text: "Penghapusan penilaian kinerja tahunan" },
            { key: "E", text: "Sentralisasi penuh tanpa peran Pejabat Pembina Kepegawaian" },
          ],
          answer: "B",
          explanation:
            "Mobilitas talenta nasional memungkinkan ASN berprestasi berpindah lintas instansi/wilayah (termasuk 3T) secara adil berbasis sistem merit.",
          shortcut: "Kata kunci 'kesenjangan SDM antarwilayah' -> Mobilitas Talenta Nasional.",
        },
      ],
    },
  ],
  M03: [
    {
      sub_id: "M03-3B",
      module_id: "M03",
      title: "Bela Negara di Era Digital: Ancaman Nir-Militer, Siber & Hibrida",
      badge: "pola_terbaru",
      validated_on: "2026-12",
      summary:
        "Bela negara modern tidak lagi terbatas pada angkat senjata (ancaman militer), melainkan menghadapi ancaman nir-militer dan hibrida: serangan siber terhadap data publik, perang informasi/hoaks pemecah belah bangsa, narkoba, dan krisis lingkungan/pangan.",
      key_points: [
        "Ancaman militer: agresi, pelanggaran wilayah, spionase militer (komponen utama: TNI).",
        "Ancaman nir-militer: ideologi (radikalisme), ekonomi (monopoli/penyelundupan), sosial budaya (hoaks SARA), teknologi (serangan siber/kebocoran data).",
        "Wujud bela negara ASN: menjaga kerahasiaan data negara, verifikasi informasi (saring sebelum sharing), disiplin kerja, dan mencintai produk dalam negeri (TKDN).",
      ],
      mnemonic: "NI-SI-HO-PRO (Nir-militer: Siber aman, Hoaks ditangkal, Produk dalam negeri dibela)",
      trap: "Mengira bela negara hanya tugas TNI/Polri atau wajib militer; padahal pengabdian profesi ASN dan literasi siber adalah bagian sah bela negara (UU No. 23/2019 PSDN).",
      quick_tip: "Jika soal menyajikan kasus ASN menangkal hoaks/serangan ransomware atau memakai produk UMKM lokal, itu masuk Bela Negara Non-Militer.",
      pancing_question: {
        stem: "Contoh implementasi bela negara menghadapi ancaman nir-militer di bidang teknologi informasi oleh seorang ASN adalah...",
        options: [
          { key: "A", text: "Mengikuti latihan menembak setiap akhir pekan" },
          { key: "B", text: "Menerapkan autentikasi ganda, menolak tautan phishing, dan memverifikasi berita sebelum menyebarkannya" },
          { key: "C", text: "Menutup semua layanan publik digital agar tidak diretas" },
          { key: "D", text: "Menyerahkan keamanan siber sepenuhnya kepada vendor luar negeri" },
          { key: "E", text: "Menggunakan kata sandi yang sama di semua akun instansi agar mudah diingat" },
        ],
        answer: "B",
        teaser_explanation:
          "Menjaga keamanan siber dan melawan disinformasi adalah wujud konkret bela negara terhadap ancaman nir-militer sesuai UU No. 23 Tahun 2019.",
      },
      quiz_questions: [
        {
          id: "q-m03-3b-1",
          difficulty: "sedang",
          stem: "Sesuai UU No. 23 Tahun 2019 tentang Pengelolaan Sumber Daya Nasional (PSDN), pengabdian sesuai profesi oleh tenaga medis, guru, dan analis data ASN termasuk bentuk...",
          options: [
            { key: "A", text: "Komponen Utama Pertahanan" },
            { key: "B", text: "Upaya Bela Negara non-militer sesuai profesi" },
            { key: "C", text: "Wajib militer darurat" },
            { key: "D", text: "Tugas khusus kementerian pertahanan saja" },
            { key: "E", text: "Kegiatan sukarela di luar sistem pertahanan negara" },
          ],
          answer: "B",
          explanation:
            "Pasal 9 UU 23/2019 menegaskan bela negara diselenggarakan melalui pendidikan kewarganegaraan, pelatihan dasar kemiliteran, pengabdian TNI, dan pengabdian sesuai profesi.",
          shortcut: "ASN bekerja profesional sesuai keahlian = Bela Negara Pengabdian Profesi.",
        },
      ],
    },
  ],
  M04: [
    {
      sub_id: "M04-4A",
      module_id: "M04",
      title: "Empat Konsensus: Sila 1, 3, 4 Pancasila, Bhinneka Tunggal Ika & NKRI",
      badge: "pola_terbaru",
      validated_on: "2026-12",
      summary:
        "Empat Konsensus Kebangsaan (istilah resmi kisi-kisi KepmenPAN-RB 674/2026) meliputi Pancasila, UUD NRI 1945, NKRI, dan Bhinneka Tunggal Ika. Pahami perbedaan tajam pengamalan Sila 1, 3, dan 4 serta prinsip negara kesatuan yang desentralistik.",
      key_points: [
        "Sila ke-1 (Ketuhanan): kebebasan beribadah, moderasi beragama, tidak memaksakan keyakinan kepada orang lain.",
        "Sila ke-3 (Persatuan): rela berkorban untuk bangsa, cinta produk lokal, menolak separatisme/primordialisme, bangga berbahasa Indonesia.",
        "Sila ke-4 (Kerakyatan): musyawarah mufakat, menghargai pendapat berbeda, tidak memaksakan kehendak dalam rapat, menerima hasil keputusan bersama dengan lapang dada.",
        "Bhinneka Tunggal Ika (Kitab Sutasoma — Mpu Tantular): persatuan dalam keberagaman (bukan penyeragaman). NKRI (Pasal 1 ayat 1 & Pasal 37 ayat 5 UUD 1945): bentuk negara kesatuan tidak dapat diubah.",
      ],
      mnemonic: "1-Ibadah, 2-Martabat, 3-Persatuan/Rela Berkorban, 4-Musyawarah, 5-Adil/Hak Publik",
      trap: "Terkecoh antara Sila ke-1 (toleransi antarumat beragama) dengan Sila ke-3 (persatuan lintas suku/daerah), atau mengira Bhinneka Tunggal Ika berarti menyeragamkan budaya.",
      quick_tip: "Ada kata 'rapat/voting/menerima keputusan bersama' -> Sila 4. Ada kata 'ibadah/agama' -> Sila 1. Ada kata 'cinta tanah air/produk lokal/utuh NKRI' -> Sila 3.",
      pancing_question: {
        stem: "Dalam rapat perencanaan anggaran, usulan Anda kalah suara dari usulan tim lain yang lebih efisien. Anda tetap melaksanakan keputusan rapat dengan penuh tanggung jawab. Sikap tersebut paling tepat mencerminkan pengamalan...",
        options: [
          { key: "A", text: "Sila ke-1 Pancasila" },
          { key: "B", text: "Sila ke-2 Pancasila" },
          { key: "C", text: "Sila ke-3 Pancasila" },
          { key: "D", text: "Sila ke-4 Pancasila" },
          { key: "E", text: "Sila ke-5 Pancasila" },
        ],
        answer: "D",
        teaser_explanation:
          "Menghormati hasil musyawarah dan melaksanakannya dengan iktikad baik serta tanggung jawab adalah inti Sila ke-4 Pancasila.",
      },
      quiz_questions: [
        {
          id: "q-m04-4a-1",
          difficulty: "sedang",
          stem: "Pasal 37 ayat (5) UUD NRI 1945 menegaskan ketentuan khusus mengenai Empat Konsensus Kebangsaan, yaitu...",
          options: [
            { key: "A", text: "Bentuk Negara Kesatuan Republik Indonesia dapat diubah melalui referendum" },
            { key: "B", text: "Khusus mengenai bentuk Negara Kesatuan Republik Indonesia tidak dapat dilakukan perubahan" },
            { key: "C", text: "Amandemen UUD cukup disetujui oleh Presiden dan DPR" },
            { key: "D", text: "Sistem pemerintahan presidensial boleh diganti menjadi parlementer" },
            { key: "E", text: "Otonomi daerah bersifat absolut tanpa pengawasan pemerintah pusat" },
          ],
          answer: "B",
          explanation:
            "Pasal 37 ayat (5) UUD NRI 1945 menyatakan secara tegas bahwa bentuk NKRI bersifat final dan tidak dapat dilakukan perubahan.",
          shortcut: "Pasal 37(5) = Bentuk NKRI final (tidak dapat diubah).",
        },
      ],
    },
    {
      sub_id: "M04-4H",
      module_id: "M04",
      title: "Pasal UUD 1945 & Wewenang Lembaga Negara (MPR, MA, MK)",
      badge: "pola_terbaru",
      validated_on: "2026-12",
      summary:
        "FR TWK sering menguji batas kewenangan konstitusional antar-lembaga tinggi negara hasil amandemen UUD 1945, terutama pembeda kewenangan MPR (Pasal 3), Mahkamah Agung (Pasal 24A), dan Mahkamah Konstitusi (Pasal 24C).",
      key_points: [
        "MPR (Pasal 3): mengubah & menetapkan UUD, melantik Presiden/Wapres, dan hanya dapat memberhentikan Presiden/Wapres dalam masa jabatannya menurut UUD.",
        "Mahkamah Agung / MA (Pasal 24A): mengadili pada tingkat kasasi dan menguji peraturan perundang-undangan DI BAWAH undang-undang (PP, Perpres, Perda) terhadap undang-undang.",
        "Mahkamah Konstitusi / MK (Pasal 24C): (1) Menguji UU terhadap UUD (judicial review), (2) Memutus sengketa kewenangan lembaga negara, (3) Memutus pembubaran partai politik, (4) Memutus perselisihan hasil pemilu, (5) Memberi putusan atas pendapat DPR mengenai dugaan pelanggaran Presiden (impeachment).",
      ],
      mnemonic: "MA = Bawah UU (PP/Perda vs UU) · MK = UU vs UUD + Sengketa Pemilu + Bubar Parpol",
      trap: "Terkecoh memilih MK untuk menguji Peraturan Daerah (Perda) atau Peraturan Pemerintah (PP) — padahal pengujian aturan di bawah UU adalah wewenang MA!",
      quick_tip: "Ingat hierarki: 'UU vs UUD -> MK', 'Di bawah UU (PP/Perpres/Perda) vs UU -> MA'.",
      pancing_question: {
        stem: "Jika sekelompok warga menilai sebuah Peraturan Daerah (Perda) bertentangan dengan Undang-Undang di atasnya, lembaga yang berwenang melakukan uji materiil adalah...",
        options: [
          { key: "A", text: "Mahkamah Konstitusi (MK)" },
          { key: "B", text: "Mahkamah Agung (MA)" },
          { key: "C", text: "Majelis Permusyawaratan Rakyat (MPR)" },
          { key: "D", text: "Komisi Yudisial (KY)" },
          { key: "E", text: "Dewan Perwakilan Daerah (DPD)" },
        ],
        answer: "B",
        teaser_explanation:
          "Pasal 24A ayat (1) UUD 1945: MA berwenang menguji peraturan perundang-undangan di bawah undang-undang (termasuk Perda) terhadap undang-undang.",
      },
      quiz_questions: [
        {
          id: "q-m04-4h-1",
          difficulty: "hots",
          stem: "Manakah yang BUKAN merupakan kewenangan Mahkamah Konstitusi berdasarkan Pasal 24C UUD NRI 1945?",
          options: [
            { key: "A", text: "Menguji undang-undang terhadap Undang-Undang Dasar" },
            { key: "B", text: "Memutus perselisihan tentang hasil pemilihan umum" },
            { key: "C", text: "Memutus pembubaran partai politik" },
            { key: "D", text: "Mengadili perkara pidana pada tingkat kasasi" },
            { key: "E", text: "Memutus sengketa kewenangan lembaga negara yang kewenangannya diberikan oleh UUD" },
          ],
          answer: "D",
          explanation:
            "Mengadili pada tingkat kasasi adalah kewenangan Mahkamah Agung (Pasal 24A), bukan Mahkamah Konstitusi.",
          shortcut: "Kasasi = selalu MA.",
        },
      ],
    },
  ],
  M05: [
    {
      sub_id: "M05-2A",
      module_id: "M05",
      title: "Kalimat Inti, Ide Pokok & Penalaran Paragraf FR Terbaru",
      badge: "pola_terbaru",
      validated_on: "2026-12",
      summary:
        "Soal TWK Bahasa Indonesia terbaru menyajikan paragraf panjang 4–6 kalimat lalu meminta peserta menentukan kalimat inti (S-P-O), ide pokok paragraf, atau simpulan paling logis tanpa menambah asumsi baru.",
      key_points: [
        "Kalimat inti hanya memuat Subjek inti + Predikat inti (+ Objek inti bila transitif); buang anak kalimat 'yang/ketika/meskipun' dan keterangan tempat/waktu.",
        "Ide pokok bersifat umum dan memayungi seluruh kalimat penjelas.",
      ],
      mnemonic: "BUANG-ANAK (Buang klausa 'yang/ketika/karena/di' -> sisakan S-P inti)",
      trap: "Memilih kalimat terpanjang sebagai kalimat inti.",
      quick_tip: "Coret semua frasa setelah kata 'yang' dan preposisi ('di', 'pada', 'dalam', 'untuk') untuk melihat Subjek dan Predikat aslinya.",
      pancing_question: {
        stem: "Kalimat inti dari 'Pemerintah daerah yang berada di wilayah pesisir timur Indonesia sedang mempercepat pembangunan infrastruktur pelabuhan logistik untuk menekan disparitas harga pangan' adalah...",
        options: [
          { key: "A", text: "Wilayah pesisir timur mempercepat infrastruktur" },
          { key: "B", text: "Pemerintah daerah mempercepat pembangunan infrastruktur" },
          { key: "C", text: "Pembangunan pelabuhan menekan harga pangan" },
          { key: "D", text: "Disparitas harga pangan terjadi di pesisir timur" },
          { key: "E", text: "Infrastruktur pelabuhan logistik dibangun pemerintah" },
        ],
        answer: "B",
        teaser_explanation:
          "Subjek inti: 'Pemerintah daerah', Predikat inti: 'mempercepat', Objek inti: 'pembangunan infrastruktur'.",
      },
      quiz_questions: [
        {
          id: "q-m05-2a-1",
          difficulty: "hots",
          stem: "Ciri utama opsi jawaban 'Ide Pokok Paragraf' yang tepat pada soal penalaran bacaan TWK adalah...",
          options: [
            { key: "A", text: "Memuat data angka rinci dari kalimat penjelas kedua" },
            { key: "B", text: "Berupa pernyataan umum yang memayungi seluruh kalimat penjelas dalam paragraf" },
            { key: "C", text: "Menggunakan kata sifat emosional dan opini pribadi penulis" },
            { key: "D", text: "Selalu berada tepat di tengah paragraf" },
            { key: "E", text: "Berbentuk kalimat tanya retoris" },
          ],
          answer: "B",
          explanation:
            "Ide pokok adalah gagasan utama yang bersifat umum dan dijelaskan oleh seluruh kalimat pendukung di dalam paragraf.",
          shortcut: "Ide Pokok = Payung Umum seluruh paragraf.",
        },
      ],
    },
    {
      sub_id: "M05-5B",
      module_id: "M05",
      title: "Kaidah Penulisan Huruf Miring (Italic) & Huruf Kapital EYD V",
      badge: "pola_terbaru",
      validated_on: "2026-12",
      summary:
        "Salah satu soal FR Bahasa Indonesia yang sering muncul adalah penggunaan huruf miring (italic) sesuai EYD V: (1) judul buku, film, album, nama surat kabar/majalah yang dikutip dalam tulisan, (2) menegaskan/mengkhususkan huruf, bagian kata, atau kelompok kata, (3) kata/ungkapan bahasa daerah atau bahasa asing yang belum diserap ke KBBI.",
      key_points: [
        "Huruf miring DIPAKAI untuk: judul buku (*Laskar Pelangi*), nama media (*Kompas*), bahasa asing/daerah (*e-government*, *peusijuek*), dan penegasan huruf (*Huruf terakhir kata abad adalah d*).",
        "Huruf miring TIDAK DIPAKAI untuk: nama diri/lembaga/organisasi dalam bahasa asing (World Health Organization, United Nations, Google — ditulis tegak!) dan judul artikel/bab (pakai tanda petik ganda).",
      ],
      mnemonic: "BU-TE-AS (Buku/Media, Tegaskan kata, Asing/Daerah) — Nama Lembaga Asing TETAP TEGAK!",
      trap: "Memiringkan nama lembaga asing seperti *World Bank* atau *UNESCO* (padahal menurut EYD V, nama diri/lembaga asing ditulis tegak!).",
      quick_tip: "Cek apakah kata asing itu nama organisasi/instansi? Jika ya -> TEGAK. Jika istilah umum asing/judul buku -> MIRING.",
      pancing_question: {
        stem: "Penulisan huruf miring yang PALING TEPAT sesuai kaidah EYD V adalah...",
        options: [
          { key: "A", text: "Berita itu dimuat di surat kabar *Kompas* edisi pagi." },
          { key: "B", text: "Ia bekerja di lembaga *World Health Organization* sejak 2022." },
          { key: "C", text: "Artikel berjudul *Strategi CAT CPNS* dimuat di jurnal pendidikan." },
          { key: "D", text: "Peserta harus membawa *kartu ujian* saat tes berlangsung." },
          { key: "E", text: "Kantor kami berada di jalan *Sudirman*." },
        ],
        answer: "A",
        teaser_explanation:
          "Nama surat kabar/majalah (*Kompas*) ditulis miring. Nama lembaga asing (World Health Organization) ditulis tegak, dan judul artikel ditulis dengan tanda petik ganda.",
      },
      quiz_questions: [
        {
          id: "q-m05-5b-1",
          difficulty: "sedang",
          stem: "Manakah kalimat yang penulisan huruf miringnya SALAH menurut EYD V?",
          options: [
            { key: "A", text: "Istilah *merit system* menjadi dasar manajemen ASN." },
            { key: "B", text: "Saya sudah membaca buku *Negarakertagama*." },
            { key: "C", text: "Upacara adat *ngaben* berasal dari Bali." },
            { key: "D", text: "Indonesia menjadi anggota *United Nations*." },
            { key: "E", text: "Dia tidak *diantar*, tetapi *mengantar*." },
          ],
          answer: "D",
          explanation:
            "Nama diri atau lembaga internasional (United Nations) tidak ditulis miring menurut kaidah EYD V.",
          shortcut: "Nama lembaga/organisasi asing = tidak dimiringkan.",
        },
      ],
    },
  ],
  M06: [
    {
      sub_id: "M06-6A",
      module_id: "M06",
      title: "Penalaran Induktif: Generalisasi, Pola Fakta & Sebab-Akibat (Baru 2026)",
      badge: "pola_terbaru",
      validated_on: "2026-12",
      summary:
        "Sesuai kisi-kisi terbaru CPNS 2026 (KepmenPAN-RB 674/2026), **Penalaran Induktif** menggantikan Analogi Verbal pada TIU Verbal. Peserta diberi beberapa fakta/data khusus lalu diminta menarik simpulan umum (generalisasi), hubungan sebab-akibat, atau pernyataan yang paling memperkuat/memperlemah argumen.",
      key_points: [
        "Generalisasi Induktif: menarik kesimpulan umum dari beberapa contoh khusus — hindari kata absolut ('pasti', 'semua selalu') jika data hanya mencakup sebagian kasus; pilih kata probabilistik ('cenderung', 'sebagian besar', 'berpotensi').",
        "Kausalitas (Sebab-Akibat): bedakan korelasi (terjadi bersamaan) dengan sebab-akibat langsung.",
        "Memperkuat vs Memperlemah Argumen: cari fakta tambahan yang mendukung premis penghubung (memperkuat) atau memunculkan faktor alternatif/pengecualian (memperlemah).",
      ],
      mnemonic: "FAK-UM-NO-EKSTREM (Fakta khusus -> Simpulan umum hati-hati, hindari kata ekstrem 'pasti/selalu')",
      trap: "Memilih simpulan yang melampaui data (overgeneralization), misalnya dari 3 kota disimpulkan 'SELURUH kota di Indonesia pasti mengalami hal sama'.",
      quick_tip: "Eliminasi opsi yang mengandung kata ekstrem ('selalu', 'tidak mungkin', 'semua pasti') jika premis hanya berupa beberapa data sampel!",
      pancing_question: {
        stem: "Dalam 3 tahun terakhir, Instansi A, B, dan C yang menerapkan layanan perizinan digital mengalami penurunan keluhan warga rata-rata 45% dan peningkatan kecepatan proses 2 kali lipat. Simpulan induktif yang paling tepat adalah...",
        options: [
          { key: "A", text: "Semua instansi pemerintah pasti bebas dari keluhan warga setelah memakai aplikasi" },
          { key: "B", text: "Digitalisasi layanan perizinan cenderung meningkatkan kecepatan proses dan menekan keluhan warga" },
          { key: "C", text: "Instansi yang belum digital pasti memiliki kinerja buruk" },
          { key: "D", text: "Keluhan warga hanya disebabkan oleh proses perizinan manual" },
          { key: "E", text: "Pegawai di Instansi A, B, dan C tidak lagi diperlukan" },
        ],
        answer: "B",
        teaser_explanation:
          "Simpulan induktif yang sah bersifat proporsional terhadap data ('cenderung meningkatkan...'), tidak melompat ke klaim absolut 'pasti/semua/hanya'.",
      },
      quiz_questions: [
        {
          id: "q-m06-6a-1",
          difficulty: "hots",
          stem: "Sebuah studi menemukan bahwa pegawai yang mengikuti pelatihan manajemen waktu menyelesaikan 30% lebih banyak laporan tepat waktu. Pernyataan manakah yang PALING MEMPERLEMAH kesimpulan bahwa pelatihan tersebut adalah penyebab utamanya?",
          options: [
            { key: "A", text: "Pelatihan dilaksanakan selama dua hari di hari kerja" },
            { key: "B", text: "Peserta pelatihan dipilih khusus dari pegawai yang sebelumnya memang sudah berkinerja tertinggi" },
            { key: "C", text: "Biaya pelatihan ditanggung sepenuhnya oleh anggaran instansi" },
            { key: "D", text: "Sebagian besar peserta menyukai modul pelatihan tersebut" },
            { key: "E", text: "Instruktur pelatihan berasal dari lembaga pemerintah" },
          ],
          answer: "B",
          explanation:
            "Opsi B menunjukkan bias seleksi (selection bias): kinerja tinggi bukan karena pelatihan, melainkan karena pesertanya sejak awal sudah berkinerja tertinggi.",
          shortcut: "Memperlemah argumen = temukan faktor penyebab lain / bias seleksi.",
        },
      ],
    },
  ],
  M07: [
    {
      sub_id: "M07-2A",
      module_id: "M07",
      title: "Silogisme 3 Premis & Ekuivalensi Logika (p → q ≡ ~q → ~p)",
      badge: "pola_terbaru",
      validated_on: "2026-12",
      summary:
        "Pada FR TIU terbaru, soal silogisme sering menggabungkan 3 premis berantai (p → q, q → r, ~r) dan menanyakan bentuk ekuivalennya menggunakan kontraposisi (~q → ~p) atau disjungsi (~p ∨ q).",
      key_points: [
        "Kontraposisi: $p \\rightarrow q \\equiv \\neg q \\rightarrow \\neg p$ (dibalik dan dinegasikan keduanya).",
        "Disjungsi ekuivalen: $p \\rightarrow q \\equiv \\neg p \\lor q$.",
        "Rantai 3 premis: jika $p \\rightarrow q$ dan $q \\rightarrow r$, maka $p \\rightarrow r$ (serta $\\neg r \\rightarrow \\neg p$).",
      ],
      mnemonic: "KON-BA-NE (Kontraposisi: Balik lalu Negasikan keduanya)",
      trap: "Mengira $p \\rightarrow q$ setara dengan $\\neg p \\rightarrow \\neg q$ (invers). Itu SALAH!",
      quick_tip: "Tulis simbol huruf $p, q, r$, coret variabel tengah yang sama, lalu cek kontraposisi $\\neg r \\rightarrow \\neg p$.",
      pancing_question: {
        stem: "Jika hari hujan maka jalanan licin. Jika jalanan licin maka pengendara melambat. Hari ini pengendara tidak melambat. Simpulan yang sah adalah...",
        options: [
          { key: "A", text: "Hari ini hujan tetapi jalanan kering" },
          { key: "B", text: "Jalanan licin tetapi hari tidak hujan" },
          { key: "C", text: "Hari ini tidak hujan" },
          { key: "D", text: "Jika hari tidak hujan maka pengendara cepat" },
          { key: "E", text: "Tidak dapat disimpulkan" },
        ],
        answer: "C",
        teaser_explanation:
          "$p \\rightarrow q$, $q \\rightarrow r \\Rightarrow p \\rightarrow r$. Karena $\\neg r$, dengan Modus Tollens diperoleh $\\neg p$ (hari ini tidak hujan).",
      },
      quiz_questions: [
        {
          id: "q-m07-2a-1",
          difficulty: "hots",
          stem: "Pernyataan yang ekuivalen secara logika dengan 'Jika peserta lulus passing grade, maka ia berhak mengikuti SKB' adalah...",
          options: [
            { key: "A", text: "Jika peserta tidak lulus passing grade, maka ia tidak berhak mengikuti SKB" },
            { key: "B", text: "Jika peserta tidak berhak mengikuti SKB, maka ia tidak lulus passing grade" },
            { key: "C", text: "Peserta lulus passing grade dan tidak mengikuti SKB" },
            { key: "D", text: "Jika peserta mengikuti SKB, maka ia pasti lulus passing grade" },
            { key: "E", text: "Peserta tidak lulus passing grade dan tidak mengikuti SKB" },
          ],
          answer: "B",
          explanation:
            "Kontraposisi dari $p \\rightarrow q$ adalah $\\neg q \\rightarrow \\neg p$.",
          shortcut: "Balik urutan kalimat + tambahkan kata 'tidak' di kedua ruas.",
        },
      ],
    },
  ],
  M11: [
    {
      sub_id: "M11-11D",
      module_id: "M11",
      title: "Analisis Tabel & Grafik Data Kuantitatif (FR Terbaru)",
      badge: "pola_terbaru",
      validated_on: "2026-12",
      summary:
        "Peserta CPNS melaporkan soal TIU Numerik semakin sering menyajikan tabel 3–5 kolom (produksi, penjualan, pelamar, anggaran) lalu meminta menghitung persentase kenaikan terbesar, rata-rata, atau rasio antar-baris secara cepat.",
      key_points: [
        "Persentase kenaikan: $\\frac{\\text{Nilai Baru} - \\text{Nilai Lama}}{\\text{Nilai Lama}} \\times 100\\%$.",
        "Jangan hitung semua baris secara presisi jika hanya mencari 'terbesar/terkecil' — gunakan pembulatan estimasi (mis. 42/210 ≈ 20% vs 55/200 = 27,5%).",
        "Perhatikan satuan di judul tabel (dalam ribuan, jutaan, atau persen) agar tidak salah nol.",
      ],
      mnemonic: "LIHAT-JUDUL -> BULATKAN -> BANDINGKAN (Hindari hitung koma panjang!)",
      trap: "Menghitung selisih nominal terbesar padahal soal menanyakan PERSENTASE kenaikan terbesar (basis penyebut lebih kecil bisa menghasilkan persen lebih besar!).",
      quick_tip: "Bandingkan pecahan $\\frac{\\Delta}{\\text{Awal}}$ dengan perkalian silang cepat, tidak perlu membagi sampai desimal.",
      pancing_question: {
        stem: "Tabel jumlah pelamar: Unit A naik dari 200 ke 250; Unit B naik dari 500 ke 600; Unit C naik dari 100 ke 130. Unit manakah yang mengalami PERSENTASE kenaikan terbesar?",
        options: [
          { key: "A", text: "Unit A (25%)" },
          { key: "B", text: "Unit B (20%)" },
          { key: "C", text: "Unit C (30%)" },
          { key: "D", text: "Unit A dan B sama besar" },
          { key: "E", text: "Semua sama besar" },
        ],
        answer: "C",
        teaser_explanation:
          "Unit A: $50/200 = 25\\%$. Unit B: $100/500 = 20\\%$. Unit C: $30/100 = 30\\%$ (terbesar meski selisih nominalnya hanya 30!).",
      },
      quiz_questions: [
        {
          id: "q-m11-11d-1",
          difficulty: "sedang",
          stem: "Jika anggaran dinas tahun 2025 sebesar Rp400 juta dan tahun 2026 menjadi Rp460 juta, berapa persen kenaikan anggarannya?",
          options: [
            { key: "A", text: "12%" },
            { key: "B", text: "15%" },
            { key: "C", text: "16%" },
            { key: "D", text: "18%" },
            { key: "E", text: "20%" },
          ],
          answer: "B",
          explanation:
            "Kenaikan $= \\frac{460 - 400}{400} \\times 100\\% = \\frac{60}{400} \\times 100\\% = 15\\%$.",
          shortcut: "60 dibagi 4 = 15%.",
        },
      ],
    },
  ],
  M12: [
    {
      sub_id: "M12-2A",
      module_id: "M12",
      title: "Peluang, Kombinasi & Statistika Dasar (Mean, Median, Modus)",
      badge: "pola_terbaru",
      validated_on: "2026-12",
      summary:
        "Soal cerita TIU sering memunculkan rata-rata gabungan (mean), perubahan rata-rata ketika 1 orang keluar/masuk, serta peluang & kombinasi pemilihan panitia/tim kerja.",
      key_points: [
        "Rata-rata gabungan: $\\bar{x}_{\\text{gab}} = \\frac{n_1\\bar{x}_1 + n_2\\bar{x}_2}{n_1 + n_2}$.",
        "Kombinasi (urutan tidak penting): $C(n,r) = \\frac{n!}{r!(n-r)!}$. Permutasi (urutan penting): $P(n,r) = \\frac{n!}{(n-r)!}$.",
      ],
      mnemonic: "KO-TIM vs PER-JAB (Kombinasi untuk Tim/acak, Permutasi untuk Jabatan/urutan)",
      trap: "Tertukar memakai Permutasi saat memilih 3 perwakilan acak.",
      quick_tip: "Trik rata-rata baru 5 detik: nilai orang baru $= \\bar{x}_{\\text{baru}} + (n_{\\text{lama}} \\times \\Delta\\bar{x})$.",
      pancing_question: {
        stem: "Dari 6 calon pegawai akan dipilih 2 orang untuk menjadi perwakilan tim survei lapangan. Banyaknya cara pemilihan yang mungkin adalah...",
        options: [
          { key: "A", text: "12 cara" },
          { key: "B", text: "15 cara" },
          { key: "C", text: "20 cara" },
          { key: "D", text: "30 cara" },
          { key: "E", text: "36 cara" },
        ],
        answer: "B",
        teaser_explanation:
          "Kombinasi $C(6,2) = \\frac{6 \\times 5}{2 \\times 1} = 15$ cara.",
      },
      quiz_questions: [
        {
          id: "q-m12-2a-1",
          difficulty: "sedang",
          stem: "Rata-rata nilai 4 peserta tryout adalah 400. Jika 1 peserta baru bergabung sehingga rata-rata menjadi 410, maka nilai peserta baru tersebut adalah...",
          options: [
            { key: "A", text: "420" },
            { key: "B", text: "430" },
            { key: "C", text: "440" },
            { key: "D", text: "450" },
            { key: "E", text: "460" },
          ],
          answer: "D",
          explanation:
            "Total baru $= 5 \\times 410 = 2050$. Total lama $= 4 \\times 400 = 1600$. Nilai peserta baru $= 450$.",
          shortcut: "$410 + (4 \\times 10) = 450$.",
        },
      ],
    },
  ],
  M14: [
    {
      sub_id: "M14-14B",
      module_id: "M14",
      title: "Penalaran Matriks 3×3: Operasi Baris, Kolom & XOR Elemen (Baru 2026)",
      badge: "pola_terbaru",
      validated_on: "2026-12",
      summary:
        "Di kisi-kisi CPNS 2026 (KepmenPAN-RB 674/2026), **Penalaran Matriks** menjadi komponen resmi tersendiri pada TIU Figural (menggeser Ketidaksamaan). Peserta menganalisis 8 kotak pada matriks 3×3 untuk menemukan kotak ke-9 (`?`).",
      key_points: [
        "Pola 1 — Distribusi Lengkap: setiap baris & kolom wajib memuat tepat 1 segitiga, 1 lingkaran, 1 persegi (dan 3 variasi warna/arsir).",
        "Pola 2 — Superposisi / Penjumlahan & XOR: Kotak 1 + Kotak 2 = Kotak 3 (elemen yang sama saling meniadakan/XOR atau bergabung).",
        "Pola 3 — Rotasi & Penambahan Progresif: dari kiri ke kanan diputar +45° atau +90°, atau jumlah titik bertambah +1 setiap kolom.",
      ],
      mnemonic: "DIS-XOR-ROT (Cek Distribusi bentuk -> Cek Gabung/XOR -> Cek Rotasi/Hitung titik)",
      trap: "Langsung menebak bentuk keseluruhan tanpa memecah tiap atribut (bentuk luar, isi dalam, warna, rotasi) satu per satu.",
      quick_tip: "Kunci 1 atribut termudah dulu (misal warna hitam/putih atau jumlah titik) untuk langsung mengeliminasi 3 dari 5 opsi dalam 8 detik!",
      pancing_question: {
        stem: "Pada matriks 3×3, Baris 1 berisi (1 lingkaran, 2 lingkaran, 3 lingkaran), Baris 2 berisi (2 segitiga, 3 segitiga, 4 segitiga), dan Baris 3 berisi (3 persegi, 4 persegi, ?). Isi kotak '?' yang tepat adalah...",
        options: [
          { key: "A", text: "5 lingkaran" },
          { key: "B", text: "4 persegi" },
          { key: "C", text: "5 persegi" },
          { key: "D", text: "6 persegi" },
          { key: "E", text: "5 segitiga" },
        ],
        answer: "C",
        teaser_explanation:
          "Setiap baris mempertahankan 1 jenis bentuk yang sama dan menambah jumlah elemen +1 dari kiri ke kanan -> Baris 3 kolom 3 = 5 persegi.",
      },
      quiz_questions: [
        {
          id: "q-m14-14b-1",
          difficulty: "hots",
          stem: "Pada matriks 3×3 aturan XOR (elemen yang muncul di kotak 1 DAN kotak 2 akan hilang di kotak 3): jika kotak 1 memiliki garis vertikal + horizontal, dan kotak 2 memiliki garis horizontal + diagonal, maka kotak 3 memiliki...",
          options: [
            { key: "A", text: "Garis horizontal saja" },
            { key: "B", text: "Garis vertikal + diagonal" },
            { key: "C", text: "Ketiga garis sekaligus" },
            { key: "D", text: "Kotak kosong tanpa garis" },
            { key: "E", text: "Garis vertikal + horizontal" },
          ],
          answer: "B",
          explanation:
            "Garis horizontal muncul di kedua kotak sehingga saling meniadakan (XOR), menyisakan garis vertikal + diagonal.",
          shortcut: "XOR = Yang sama HILANG, yang beda TAMPIL.",
        },
      ],
    },
  ],
  M15: [
    {
      sub_id: "M15-15B",
      module_id: "M15",
      title: "Jaring-Jaring Kubus & Penalaran Spasial 3D (FR Sering Keluar)",
      badge: "pola_terbaru",
      validated_on: "2026-12",
      summary:
        "Soal jaring-jaring kubus meminta peserta melipat pola 2D (6 persegi) menjadi kubus 3D atau sebaliknya. Kunci utamanya bukan membayangkan semua 6 sisi sekaligus, melainkan mengeliminasi pasangan sisi berhadapan.",
      key_points: [
        "Aturan Selang 1 Kotak: dua sisi yang terpisah tepat 1 kotak dalam garis lurus (horizontal/vertikal) PASTI saling berhadapan — artinya TIDAK PERNAH bisa terlihat bersamaan pada sudut pandang 3 sisi kubus!",
        "Aturan Huruf Z: ujung-ujung pola huruf Z pada jaring-jaring juga saling berhadapan.",
        "Uji orientasi simbol (panah/segitiga) dengan memutar sisi tetangga 90° saat dilipat.",
      ],
      mnemonic: "SELANG-SATU-TAK-KETEMU (Dua sisi berhadapan mustahil muncul bareng di 1 gambar kubus!)",
      trap: "Mencoba memutar seluruh kubus di kepala sehingga memakan > 2 menit; padahal 3–4 opsi langsung gugur hanya lewat aturan selang 1 kotak.",
      quick_tip: "Pasangkan 3 pasang sisi berhadapan (A↔C, B↔D, E↔F) terlebih dahulu. Jika ada opsi kubus menampilkan A dan C bersamaan -> langsung CORET!",
      pancing_question: {
        stem: "Pada jaring-jaring kubus berbentuk baris lurus 4 kotak (A-B-C-D) dengan E di atas B dan F di bawah B, pasangan sisi yang PASTI saling berhadapan dan tidak mungkin tampak bersamaan adalah...",
        options: [
          { key: "A", text: "A dan B" },
          { key: "B", text: "B dan E" },
          { key: "C", text: "A dan C, B dan D, serta E dan F" },
          { key: "D", text: "C dan D" },
          { key: "E", text: "A dan E" },
        ],
        answer: "C",
        teaser_explanation:
          "Dengan aturan selang 1 kotak: A↔C, B↔D, dan E↔F saling berhadapan.",
      },
      quiz_questions: [
        {
          id: "q-m15-15b-1",
          difficulty: "sedang",
          stem: "Jika pada jaring-jaring kubus sisi Bintang berhadapan dengan sisi Lingkaran, maka gambar kubus 3D yang menampilkan sisi Bintang dan Lingkaran secara bersamaan adalah...",
          options: [
            { key: "A", text: "Pasti benar jika diputar 90°" },
            { key: "B", text: "Mustahil terjadi (pasti opsi salah)" },
            { key: "C", text: "Mungkin terjadi jika dilihat dari atas" },
            { key: "D", text: "Benar bila sisi ketiga adalah Segitiga" },
            { key: "E", text: "Tergantung warna kubus" },
          ],
          answer: "B",
          explanation:
            "Pada proyeksi kubus 3 sisi yang saling bertemu di satu titik sudut, dua sisi berhadapan tidak akan pernah tampak bersamaan.",
          shortcut: "Pasangan berhadapan tampil bareng = langsung eliminasi!",
        },
      ],
    },
  ],
  M16: [
    {
      sub_id: "M16-2A",
      module_id: "M16",
      title: "Layanan Publik Inklusif untuk Kelompok Rentan & Disabilitas",
      badge: "pola_terbaru",
      validated_on: "2026-12",
      summary:
        "Pelayanan publik modern sesuai UU No. 25 Tahun 2009 menuntut ASN memberikan perlakuan prioritas yang bermartabat kepada kelompok rentan: penyandang disabilitas, lansia, ibu hamil, dan masyarakat 3T.",
      key_points: [
        "Prioritaskan kelompok rentan melalui jalur prioritas secara transparan kepada antrean umum.",
        "Berikan pendampingan aktif saat kelompok rentan kesulitan mengakses layanan digital.",
      ],
      mnemonic: "PRO-PEN-KO (Prioritas rentan, Pendampingan aktif, Komunikasi transparan)",
      trap: "Menyuruh lansia/disabilitas pulang dulu untuk meminta bantuan keluarganya.",
      quick_tip: "Opsi skor 5 selalu menggabungkan empati + bantuan proaktif sesuai SOP + transparansi antrean.",
      pancing_question: {
        stem: "Saat antrean loket padat, seorang penyandang disabilitas tunanetra datang mengurus dokumen tanpa pendamping. Tindakan bernilai 5 adalah...",
        options: [
          { key: "A", text: "Memintanya datang kembali bersama anggota keluarga", score: 1 },
          { key: "B", text: "Memintanya tetap antre di barisan reguler", score: 2 },
          { key: "C", text: "Menginformasikan antrean prioritas kepada warga lain lalu mendampinginya langsung hingga dokumen selesai sesuai SOP", score: 5 },
          { key: "D", text: "Menyuruh petugas keamanan membantunya di luar loket", score: 3 },
          { key: "E", text: "Melayaninya diam-diam lewat pintu belakang", score: 4 },
        ],
        answer: "C",
        teaser_explanation:
          "Opsi C mendapat skor 5 karena menerapkan jalur prioritas inklusif, transparan, dan tuntas sesuai SOP.",
      },
      quiz_questions: [
        {
          id: "q-m16-2a-1",
          difficulty: "sedang",
          stem: "Kantor Anda baru beralih ke pendaftaran online penuh, namun banyak warga lansia kebingungan memakai ponsel pintar. Solusi terbaik bernilai 5 adalah...",
          options: [
            { key: "A", text: "Menolak warga yang belum mendaftar online", score: 1 },
            { key: "B", text: "Menyediakan meja bantuan/pendampingan digital khusus lansia di lobi sambil tetap mengedukasi secara ramah", score: 5 },
            { key: "C", text: "Menghapus sistem online seluruhnya", score: 2 },
            { key: "D", text: "Memasang poster panduan kecil saja", score: 3 },
            { key: "E", text: "Meminta warga mencari jasa calo", score: 1 },
          ],
          answer: "B",
          explanation:
            "Transisi digital tidak boleh menyingkirkan kelompok rentan; meja pendampingan menjaga inovasi tetap berjalan sekaligus inklusif.",
          shortcut: "Digital tetap jalan + pendampingan ramah = Skor 5.",
        },
      ],
    },
  ],
  M17: [
    {
      sub_id: "M17-17B",
      module_id: "M17",
      title: "Skenario Jejaring Kerja: Ego Sektoral & Koordinasi Lintas Instansi",
      badge: "pola_terbaru",
      validated_on: "2026-12",
      summary:
        "Soal TKP Jejaring Kerja sering menguji kemampuan ASN meruntuhkan ego sektoral antar-bidang/instansi ketika data atau jadwal saling bergantung.",
      key_points: [
        "Skor 5: inisiatif membangun komunikasi terbuka, menyepakati tujuan bersama, dan berbagi data sesuai prosedur.",
        "Hindari opsi saling menyalahkan unit lain atau menunggu perintah atasan saja saat tenggat sudah dekat.",
      ],
      mnemonic: "KO-TU-BA (Komunikasi proaktif, Tujuan bersama, Bagi peran adil)",
      trap: "Memilih opsi melapor langsung ke pimpinan untuk menyalahkan bidang lain sebelum mencoba berkoordinasi baik-baik.",
      quick_tip: "Cari kata kunci: 'menginisiasi forum koordinasi', 'mendengarkan kendala unit lain', dan 'menyepakati jadwal bersama'.",
      pancing_question: {
        stem: "Laporan gabungan lintas bidang terhambat karena bidang lain merasa data mereka bukan prioritas minggu ini. Sikap bernilai 5 adalah...",
        options: [
          { key: "A", text: "Mengirim laporan seadanya tanpa data mereka dengan catatan mereka tidak kooperatif", score: 1 },
          { key: "B", text: "Menghubungi koordinator bidang tersebut untuk berdiskusi hangat, menjelaskan urgensi target bersama, dan menawarkan bantuan teknis penyusunan data", score: 5 },
          { key: "C", text: "Menunggu hingga mereka mengirim data sendiri", score: 2 },
          { key: "D", text: "Meminta atasan memberi teguran tertulis langsung", score: 3 },
          { key: "E", text: "Mengerjakan perkiraan data mereka secara sepihak", score: 2 },
        ],
        answer: "B",
        teaser_explanation:
          "Komunikasi persuasif, fokus pada target bersama, dan kolaborasi bantuan teknis mencerminkan jejaring kerja skor 5.",
      },
      quiz_questions: [
        {
          id: "q-m17-17b-1",
          difficulty: "sedang",
          stem: "Rekan baru dari unit lain ditempatkan di tim Anda dan terlihat canggung saat rapat koordinasi. Tindakan terbaik bernilai 5 adalah...",
          options: [
            { key: "A", text: "Membiarkannya beradaptasi sendiri", score: 2 },
            { key: "B", text: "Menyapanya hangat, memperkenalkan alur kerja tim, dan mengajaknya menyampaikan ide di rapat", score: 5 },
            { key: "C", text: "Memberinya tugas paling berat agar cepat belajar", score: 1 },
            { key: "D", text: "Hanya berbicara dengannya jika ia bertanya lebih dulu", score: 3 },
            { key: "E", text: "Memintanya mencatat notulensi saja selama sebulan", score: 2 },
          ],
          answer: "B",
          explanation:
            "Membangun jejaring kerja dimulai dari inklusivitas dan membuka ruang kolaborasi bagi anggota baru.",
          shortcut: "Proaktif menyambut + libatkan kontribusi = Skor 5.",
        },
      ],
    },
  ],
  M18: [
    {
      sub_id: "M18-18B",
      module_id: "M18",
      title: "Skenario Sosial Budaya: Penempatan Daerah 3T & Moderasi Multikultural",
      badge: "pola_terbaru",
      validated_on: "2026-12",
      summary:
        "ASN siap ditempatkan di seluruh wilayah NKRI. TKP Sosial Budaya menilai kemampuan menghormati adat lokal tanpa melanggar integritas/SOP serta menjadi perekat masyarakat majemuk.",
      key_points: [
        "Skor 5: mempelajari bahasa/adat setempat dengan hormat, menyapa tokoh masyarakat, dan beradaptasi tanpa mengorbankan netralitas/SOP.",
      ],
      mnemonic: "HOR-AD-NET (Hormati adat lokal, Adaptasi aktif, Netral & tetap patuh SOP)",
      trap: "Memilih opsi menolak adat setempat secara kaku atau sebaliknya melanggar aturan kantor demi ikut kebiasaan tidak resmi.",
      quick_tip: "Opsi terbaik selalu menghormati kearifan lokal SEKALIGUS menjaga profesionalisme ASN.",
      pancing_question: {
        stem: "Anda ditempatkan di daerah baru dengan bahasa dan kebiasaan rapat yang berbeda dari daerah asal Anda. Sikap bernilai 5 adalah...",
        options: [
          { key: "A", text: "Meminta mutasi kembali ke daerah asal secepatnya", score: 1 },
          { key: "B", text: "Berusaha mempelajari kebiasaan dan kosakata dasar setempat, menghormati tradisi warga, serta membangun komunikasi inklusif", score: 5 },
          { key: "C", text: "Hanya bergaul dengan rekan perantau dari daerah yang sama", score: 2 },
          { key: "D", text: "Meminta warga selalu mengikuti cara komunikasi daerah asal Anda", score: 1 },
          { key: "E", text: "Bekerja secukupnya tanpa berinteraksi dengan masyarakat sekitar", score: 3 },
        ],
        answer: "B",
        teaser_explanation:
          "Adaptasi aktif dan penghormatan terhadap kearifan lokal adalah wujud ASN sebagai perekat bangsa (skor 5).",
      },
      quiz_questions: [],
    },
  ],
  M19: [
    {
      sub_id: "M19-19B",
      module_id: "M19",
      title: "Adaptasi Perkembangan TIK: Pemanfaatan AI & Keamanan Informasi Kerja",
      badge: "pola_terbaru",
      validated_on: "2026-12",
      summary:
        "Kisi-kisi 2026 menekankan 'Adaptasi Perkembangan TIK': ASN diharapkan terbuka memanfaatkan otomatisasi/AI untuk efisiensi kerja, sekaligus kritis memverifikasi output dan tidak mengunggah data rahasia negara ke platform publik.",
      key_points: [
        "Skor 5: mau belajar teknologi baru, membantu rekan senior beradaptasi tanpa menggurui, dan mematuhi prinsip keamanan informasi.",
      ],
      mnemonic: "BEL-BAN-AMAN (Belajar cepat, Bantu rekan, Amankan data instansi)",
      trap: "Mengunggah dokumen rahasia/NIK warga langsung ke chatbot AI publik demi cepat selesai (skor rendah karena bocor data!).",
      quick_tip: "Inovasi digital + verifikasi akurasi + keamanan data = Skor 5.",
      pancing_question: {
        stem: "Instansi meluncurkan aplikasi persuratan elektronik baru, tetapi beberapa pegawai senior kesulitan menggunakannya. Sikap bernilai 5 adalah...",
        options: [
          { key: "A", text: "Menyuruh mereka belajar sendiri dari buku panduan", score: 2 },
          { key: "B", text: "Mempelajari aplikasi dengan cepat lalu menawarkan pendampingan singkat dan panduan ringkas kepada rekan senior secara sopan", score: 5 },
          { key: "C", text: "Mengerjakan semua tugas mereka agar cepat selesai", score: 3 },
          { key: "D", text: "Ikut menolak aplikasi baru karena menyulitkan senior", score: 1 },
          { key: "E", text: "Melaporkan pegawai senior yang lambat kepada atasan", score: 1 },
        ],
        answer: "B",
        teaser_explanation:
          "Adaptif terhadap TIK dan memberdayakan rekan kerja secara santun mendapat skor 5.",
      },
      quiz_questions: [],
    },
  ],
  M20: [
    {
      sub_id: "M20-2A",
      module_id: "M20",
      title: "Netralitas ASN di Media Sosial & Perlindungan Data Pribadi (UU PDP)",
      badge: "pola_terbaru",
      validated_on: "2026-12",
      summary:
        "Menjaga netralitas ASN di ruang digital (tidak like/share/komentar dukungan politik) serta melindungi data pribadi masyarakat sesuai UU No. 27 Tahun 2022 (UU PDP).",
      key_points: [
        "ASN dilarang memberi like, komentar dukungan, repost, atau berfoto dengan atribut pasangan calon politik di media sosial.",
        "Data KTP/NIK pemohon dilarang difoto untuk konsumsi pribadi atau dibagikan ke grup tidak resmi.",
      ],
      mnemonic: "NO-LIKE-NO-LEAK (Jangan like/share kampanye, jangan bocorkan data warga)",
      trap: "Menganggap memberi 'like' di luar jam kerja itu boleh.",
      quick_tip: "Pilih opsi tegas menjaga netralitas & kerahasiaan data, sekaligus mengedukasi rekan secara profesional.",
      pancing_question: {
        stem: "Rekan satu ruangan Anda memfoto berkas KTP pemohon layanan untuk dibagikan ke grup chat santai karena nama pemohon dianggap unik. Sikap Anda bernilai 5 adalah...",
        options: [
          { key: "A", text: "Ikut tertawa agar suasana kerja tetap akrab", score: 1 },
          { key: "B", text: "Diam saja karena itu urusan pribadi rekan kerja", score: 2 },
          { key: "C", text: "Menegurnya secara baik-baik agar segera menghapus foto tersebut karena melanggar kerahasiaan data pribadi (UU PDP) dan kode etik ASN", score: 5 },
          { key: "D", text: "Langsung memviralkan tindakannya di media sosial", score: 1 },
          { key: "E", text: "Memintanya memburamkan sebagian nomor NIK saja", score: 3 },
        ],
        answer: "C",
        teaser_explanation:
          "Menegur secara santun agar foto segera dihapus menunjukkan integritas dan kepatuhan UU PDP.",
      },
      quiz_questions: [
        {
          id: "q-m20-2a-1",
          difficulty: "sedang",
          stem: "Kerabat dekat Anda mencalonkan diri pada pemilu dan meminta Anda membagikan poster kampanyenya di status WhatsApp pribadi Anda. Sikap ASN profesional bernilai 5 adalah...",
          options: [
            { key: "A", text: "Membagikannya di luar jam kerja khusus untuk keluarga", score: 2 },
            { key: "B", text: "Menolak secara halus dengan menjelaskan kewajiban netralitas ASN yang melarang segala bentuk dukungan kampanye di media sosial", score: 5 },
            { key: "C", text: "Membagikannya lewat akun anonim", score: 1 },
            { key: "D", text: "Memblokir nomor kerabat tanpa penjelasan", score: 3 },
            { key: "E", text: "Hanya memberi tanda suka (like)", score: 2 },
          ],
          answer: "B",
          explanation:
            "ASN wajib menjaga netralitas penuh baik di dalam maupun di luar jam kerja.",
          shortcut: "Tolak halus + jelaskan aturan netralitas ASN = Skor 5.",
        },
      ],
    },
  ],
  M21: [
    {
      sub_id: "M21-21B",
      module_id: "M21",
      title: "Skenario Anti-Radikalisme: Konten Ekstremisme di Grup Kerja & Lingkungan",
      badge: "pola_terbaru",
      validated_on: "2026-12",
      summary:
        "TKP Anti-Radikalisme menguji ketegasan ASN menolak narasi kebencian, intoleransi, dan paham anti-Pancasila tanpa menggunakan cara kekerasan, melainkan dialog persuasif, literasi, dan pelaporan berjenjang bila membahayakan.",
      key_points: [
        "Skor 5: menolak tegas paham ekstremis/intoleran, meluruskan dengan narasi moderat berbasis fakta & Pancasila, dan melapor ke atasan/pihak berwenang bila ada indikasi gerakan terorganisasi.",
      ],
      mnemonic: "TO-LU-LA (Tolak tegas, Luruskan secara damai/moderat, Lapor bila membahayakan)",
      trap: "Bersikap apatis ('keluar grup diam-diam tanpa meluruskan') atau sebaliknya membalas dengan makian kasar.",
      quick_tip: "Tegas menolak + edukasi damai berbasis persatuan NKRI = Skor 5.",
      pancing_question: {
        stem: "Di grup chat lingkungan perumahan, seseorang rutin menyebarkan artikel provokatif yang menolak ideologi Pancasila dan memusuhi kelompok berbeda agama. Sikap bernilai 5 adalah...",
        options: [
          { key: "A", text: "Diam saja dan langsung keluar dari grup", score: 2 },
          { key: "B", text: "Membalas dengan kata-kata kasar agar ia jera", score: 1 },
          { key: "C", text: "Menyampaikan klarifikasi secara santun berbasis nilai persatuan & Pancasila, mengajak warga menjaga kerukunan, serta berkoordinasi dengan pengurus RT/pihak terkait bila terus berlanjut", score: 5 },
          { key: "D", text: "Ikut meneruskan pesan tersebut ke grup lain untuk menanyakan kebenarannya", score: 1 },
          { key: "E", text: "Menghapus chat di ponsel sendiri tanpa mengingatkan siapa pun", score: 3 },
        ],
        answer: "C",
        teaser_explanation:
          "Klarifikasi santun berbasis Pancasila + menjaga kerukunan + koordinasi berjenjang adalah respons anti-radikalisme bernilai 5.",
      },
      quiz_questions: [],
    },
  ],
};
