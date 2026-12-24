import { CurriculumSubtopic } from "@/types/curriculum";

/**
 * 6 Sub-bab Pengayaan FR SKD CPNS 2024–2026 (KepmenPAN-RB 321/2024)
 * Menutup celah topik paling sering keluar: UU ASN 20/2023, Penalaran Paragraf,
 * Silogisme 3 Premis & Ekuivalensi, Peluang & Statistika, Layanan Inklusif, Netralitas ASN & UU PDP.
 */
export const FR_2026_SUBTOPICS: Record<string, CurriculumSubtopic[]> = {
  M02: [
    {
      sub_id: "M02-2B",
      module_id: "M02",
      title: "UU ASN No. 20 Tahun 2023 & Transformasi Manajemen ASN",
      badge: "pola_terbaru",
      validated_on: "2026-12",
      summary:
        "UU No. 20 Tahun 2023 menggantikan UU No. 5 Tahun 2014 tentang ASN. Fokus utamanya adalah 7 agenda transformasi ASN: digitalisasi manajemen ASN, kesetaraan hak PNS & PPPK, mobilitas talenta nasional, penghapusan istilah tenaga honorer (non-ASN), serta penguatan Core Values BerAKHLAK dan sistem merit.",
      key_points: [
        "Pegawai ASN terdiri atas PNS dan PPPK dengan hak kesejahteraan (jaminan pensiun & hari tua) yang disetarakan secara bertahap.",
        "Penataan pegawai non-ASN diselesaikan secara terukur; instansi dilarang mengangkat pegawai non-ASN baru untuk mengisi jabatan ASN.",
        "Digitalisasi manajemen ASN terintegrasi dalam platform digital nasional untuk transparansi kinerja & mobilitas talenta lintas instansi.",
        "ASN wajib memegang teguh nilai dasar BerAKHLAK dan netral dari pengaruh partai politik.",
      ],
      mnemonic: "DI-SE-MO-NO-BE (Digitalisasi, Setara PNS-PPPK, Mobilitas talenta, Non-ASN ditata, BerAKHLAK)",
      trap: "Peserta sering terkecoh menyebut UU ASN terbaru masih UU No. 5 Tahun 2014 atau menganggap PPPK tidak memiliki hak jaminan pensiun dalam UU 20/2023.",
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
          "UU No. 20 Tahun 2023 mengakui kesetaraan hak penghargaan dan jaminan sosial (termasuk pensiun/hari tua) bagi PNS maupun PPPK.",
      },
      quiz_questions: [
        {
          id: "q-m02-2a-1",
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
  M05: [
    {
      sub_id: "M05-2A",
      module_id: "M05",
      title: "Kalimat Inti, Ide Pokok & Penalaran Paragraf FR Terbaru",
      badge: "pola_terbaru",
      validated_on: "2026-12",
      summary:
        "Soal TWK Bahasa Indonesia terbaru jarang menanyakan definisi teori; lebih banyak menyajikan paragraf panjang 4–6 kalimat lalu meminta peserta menentukan kalimat inti (S-P-O), ide pokok paragraf, atau simpulan yang paling logis tanpa menambah asumsi baru.",
      key_points: [
        "Kalimat inti hanya memuat Subjek inti + Predikat inti (+ Objek inti bila transitif), buang keterangan tempat/waktu/anak kalimat yang diawali 'yang', 'ketika', 'meskipun'.",
        "Ide pokok selalu bersifat umum dan merangkum seluruh kalimat penjelas (deduktif di awal, induktif di akhir, atau campuran).",
        "Hindari opsi simpulan yang terlalu sempit (hanya mengutip 1 contoh) atau terlalu luas (mengandung kata ekstrem 'selalu', 'semua', 'pasti').",
      ],
      mnemonic: "BUANG-ANAK (Buang klausa 'yang/ketika/karena/di' -> sisakan Subjek + Predikat inti)",
      trap: "Memilih kalimat terpanjang sebagai kalimat inti, padahal kalimat inti justru paling ringkas tanpa perluasan keterangan.",
      quick_tip: "Coret semua frasa setelah kata 'yang' dan preposisi ('di', 'pada', 'dalam', 'untuk') untuk melihat Subjek dan Predikat aslinya dalam 5 detik.",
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
          "Subjek inti: 'Pemerintah daerah', Predikat inti: 'mempercepat', Objek inti: 'pembangunan infrastruktur'. Klausa 'yang berada...' dan 'untuk menekan...' adalah perluasan/keterangan.",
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
            "Ide pokok adalah gagasan utama yang bersifat umum dan dijelaskan oleh seluruh kalimat pendukung di dalam paragraf tersebut.",
          shortcut: "Ide Pokok = Payung Umum seluruh paragraf, bukan detail/contoh.",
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
        "Disjungsi ekuivalen: $p \\rightarrow q \\equiv \\neg p \\lor q$ ('Jika p maka q' setara dengan 'Tidak p atau q').",
        "Negasi implikasi: $\\neg(p \\rightarrow q) \\equiv p \\land \\neg q$ ('p terjadi DAN q tidak terjadi').",
        "Rantai 3 premis: jika $p \\rightarrow q$ dan $q \\rightarrow r$, maka $p \\rightarrow r$ (serta $\\neg r \\rightarrow \\neg p$).",
      ],
      mnemonic: "KON-BA-NE (Kontraposisi: Balik lalu Negasikan keduanya)",
      trap: "Mengira $p \\rightarrow q$ setara dengan $\\neg p \\rightarrow \\neg q$ (invers). Itu SALAH secara logika matematika!",
      quick_tip: "Tulis simbol huruf $p, q, r$ di kertas buram, coret variabel tengah yang sama, lalu cek apakah opsi memakai kontraposisi $\\neg r \\rightarrow \\neg p$.",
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
          "$p \\rightarrow q$, $q \\rightarrow r \\Rightarrow p \\rightarrow r$. Karena $\\neg r$ (tidak melambat), dengan Modus Tollens diperoleh $\\neg p$ (hari ini tidak hujan).",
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
            "Kontraposisi dari $p \\rightarrow q$ adalah $\\neg q \\rightarrow \\neg p$: 'Jika tidak berhak mengikuti SKB, maka tidak lulus passing grade'.",
          shortcut: "Balik urutan kalimat + tambahkan kata 'tidak' di kedua ruas.",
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
        "Kombinasi (urutan tidak penting, mis. memilih tim): $C(n,r) = \\frac{n!}{r!(n-r)!}$.",
        "Permutasi (urutan penting, mis. ketua-sekretaris-bendahara): $P(n,r) = \\frac{n!}{(n-r)!}$.",
        "Peluang kejadian: $P(A) = \\frac{n(A)}{n(S)}$ dengan $0 \\le P(A) \\le 1$.",
      ],
      mnemonic: "KO-TIM vs PER-JAB (Kombinasi untuk Tim/acak, Permutasi untuk Jabatan/urutan)",
      trap: "Tertukar memakai Permutasi saat memilih 3 perwakilan acak (seharusnya Kombinasi).",
      quick_tip: "Untuk perbandingan jumlah dua kelompok pada rata-rata gabungan, gunakan trik selisih silang: $n_1 : n_2 = |\\bar{x}_2 - \\bar{x}_{\\text{gab}}| : |\\bar{x}_{\\text{gab}} - \\bar{x}_1|$.",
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
          "Urutan tidak diperhatikan -> Kombinasi $C(6,2) = \\frac{6 \\times 5}{2 \\times 1} = 15$ cara.",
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
            "Total baru $= 5 \\times 410 = 2050$. Total lama $= 4 \\times 400 = 1600$. Nilai peserta baru $= 2050 - 1600 = 450$.",
          shortcut: "Trik 5 detik: $410 + (4 \\times 10) = 450$.",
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
        "Pelayanan publik modern sesuai UU No. 25 Tahun 2009 dan prinsip inklusivitas menuntut ASN memberikan perlakuan khusus yang bermartabat (tanpa diskriminasi) kepada kelompok rentan: penyandang disabilitas, lansia, ibu hamil, dan masyarakat 3T.",
      key_points: [
        "Prioritaskan kelompok rentan melalui jalur/loket prioritas tanpa mengabaikan ketertiban antrean umum (komunikasikan secara transparan kepada pengantre lain).",
        "Berikan pendampingan aktif saat kelompok rentan kesulitan mengakses layanan digital/formulir daring.",
        "Jaga etika komunikasi: empati, jelas, tidak merendahkan, dan solusi tuntas di tempat.",
      ],
      mnemonic: "PRO-PEN-KO (Prioritas rentan, Pendampingan aktif, Komunikasi transparan ke antrean)",
      trap: "Memilih opsi yang menyuruh lansia/disabilitas pulang dulu untuk meminta bantuan keluarganya mengisi aplikasi online (skor rendah).",
      quick_tip: "Pada soal TKP layanan kelompok rentan, opsi bernilai 5 selalu menggabungkan: empati + bantuan proaktif sesuai SOP + transparansi antrean.",
      pancing_question: {
        stem: "Saat antrean loket padat, seorang penyandang disabilitas tunanetra datang mengurus dokumen tanpa pendamping. Tindakan bernilai 5 adalah...",
        options: [
          { key: "A", text: "Memintanya datang kembali bersama anggota keluarga agar lebih aman", score: 1 },
          { key: "B", text: "Memintanya tetap antre di barisan reguler demi keadilan semua warga", score: 2 },
          { key: "C", text: "Menginformasikan antrean prioritas kepada warga lain lalu mendampinginya langsung hingga dokumen selesai sesuai SOP", score: 5 },
          { key: "D", text: "Menyuruh petugas keamanan membantunya mengisi formulir di luar loket", score: 3 },
          { key: "E", text: "Melayaninya diam-diam lewat pintu belakang agar warga lain tidak protes", score: 4 },
        ],
        answer: "C",
        teaser_explanation:
          "Opsi C mendapat skor 5 karena menerapkan jalur prioritas inklusif, transparan kepada antrean umum, dan menyelesaikan layanan secara tuntas sesuai SOP.",
      },
      quiz_questions: [
        {
          id: "q-m16-2a-1",
          difficulty: "sedang",
          stem: "Kantor Anda baru beralih ke pendaftaran online penuh, namun banyak warga lansia kebingungan memakai ponsel pintar. Solusi terbaik bernilai 5 adalah...",
          options: [
            { key: "A", text: "Menolak warga yang belum mendaftar online agar disiplin digital", score: 1 },
            { key: "B", text: "Menyediakan meja bantuan/pendampingan digital khusus lansia di lobi sambil tetap mengedukasi secara ramah", score: 5 },
            { key: "C", text: "Menghapus sistem online dan kembali ke cara manual seluruhnya", score: 2 },
            { key: "D", text: "Memasang poster panduan kecil di dinding dan membiarkan warga membaca sendiri", score: 3 },
            { key: "E", text: "Meminta warga mencari jasa calo di luar kantor", score: 1 },
          ],
          answer: "B",
          explanation:
            "Transisi digital tidak boleh menyingkirkan kelompok rentan; meja pendampingan menjaga inovasi tetap berjalan sekaligus inklusif.",
          shortcut: "Digital tetap jalan + pendampingan ramah bagi lansia = Skor 5.",
        },
      ],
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
        "Dua isu FR TKP Profesionalisme & TIK paling menonjol adalah menjaga netralitas ASN di ruang digital (tidak like/share/komentar dukungan politik praktis) serta melindungi kerahasiaan data pribadi masyarakat sesuai UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP).",
      key_points: [
        "Netralitas digital: ASN dilarang memberi like, komentar dukungan, repost, atau berfoto dengan simbol/atribut pasangan calon politik di media sosial.",
        "UU PDP: Data KTP, NIK, rekam medis, dan berkas pemohon layanan dilarang difoto untuk konsumsi pribadi, dibagikan ke grup WhatsApp tidak resmi, atau diunggah ke layanan AI publik tanpa anonimisasi.",
        "Jika rekan kerja melanggar, tegur secara santun dan ingatkan aturan disiplin ASN serta keamanan informasi.",
      ],
      mnemonic: "NO-LIKE-NO-LEAK (Jangan like/share kampanye, jangan bocorkan data warga ke kanal publik)",
      trap: "Menganggap memberi 'like' di media sosial pribadi di luar jam kerja itu boleh — padahal tetap melanggar kode etik netralitas ASN.",
      quick_tip: "Pilih opsi yang tegas menjaga netralitas & kerahasiaan data, sekaligus mengedukasi rekan kerja secara profesional tanpa menimbulkan konflik.",
      pancing_question: {
        stem: "Rekan satu ruangan Anda memfoto berkas KTP pemohon layanan untuk dibagikan ke grup chat santai karena nama pemohon dianggap unik. Sikap Anda bernilai 5 adalah...",
        options: [
          { key: "A", text: "Ikut tertawa agar suasana kerja tetap akrab", score: 1 },
          { key: "B", text: "Diam saja karena itu urusan pribadi rekan kerja", score: 2 },
          { key: "C", text: "Menegurnya secara baik-baik agar segera menghapus foto tersebut karena melanggar kerahasiaan data pribadi (UU PDP) dan kode etik ASN", score: 5 },
          { key: "D", text: "Langsung memviralkan tindakannya di media sosial", score: 1 },
          { key: "E", text: "Memintanya memburamkan sebagian nomor NIK saja sebelum dikirim", score: 3 },
        ],
        answer: "C",
        teaser_explanation:
          "Menegur secara santun agar foto segera dihapus menunjukkan integritas, kepatuhan pada UU PDP, dan profesionalisme kerja tim.",
      },
      quiz_questions: [
        {
          id: "q-m20-2a-1",
          difficulty: "sedang",
          stem: "Kerabat dekat Anda mencalonkan diri pada pemilu dan meminta Anda membagikan poster kampanyenya di status WhatsApp pribadi Anda. Sikap ASN profesional bernilai 5 adalah...",
          options: [
            { key: "A", text: "Membagikannya di luar jam kerja dengan pengaturan privasi hanya untuk keluarga", score: 2 },
            { key: "B", text: "Menolak secara halus dengan menjelaskan kewajiban netralitas ASN yang melarang segala bentuk dukungan kampanye di media sosial", score: 5 },
            { key: "C", text: "Membagikannya lewat akun anonim tanpa nama asli", score: 1 },
            { key: "D", text: "Memblokir nomor kerabat tersebut tanpa penjelasan", score: 3 },
            { key: "E", text: "Hanya memberi tanda suka (like) pada unggahannya", score: 2 },
          ],
          answer: "B",
          explanation:
            "ASN wajib menjaga netralitas penuh baik di dalam maupun di luar jam kerja; penolakan sopan disertai edukasi aturan mendapat skor tertinggi (5).",
          shortcut: "Tolak halus + jelaskan aturan netralitas ASN = Skor 5.",
        },
      ],
    },
  ],
};
