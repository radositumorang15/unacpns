import { CurriculumSubtopic } from "@/types/curriculum";

/**
 * 8 Sub-bab Pelengkap Cakupan Umum SKD (TWK, TIU, TKP Variasi Kasus):
 * - TWK: Sumpah Pemuda/Proklamasi/Perlawanan Daerah (M01-1C), Pembukaan UUD 1945 & Amandemen + HAM & Otonomi Daerah (M04-4I), Ejaan/Tanda Baca/Imbuhan/Kalimat Padu (M05-5C)
 * - TIU: Persentase/Untung-Rugi/Bunga & Perbandingan Senilai/Berbalik Nilai (M09-9B), Grafik/Diagram & Geometri Dasar (M11-11E)
 * - TKP: Warga Marah Sistem Mati (M16-16B), Konflik Atasan & Gratifikasi Terselubung (M20-20B), Rekan Menyebar Hoaks (M21-21C)
 */
export const FR_2026_EXTRA_SUBTOPICS: Record<string, CurriculumSubtopic[]> = {
  M01: [
    {
      sub_id: "M01-1C",
      module_id: "M01",
      title: "Sumpah Pemuda, Proklamasi 1945 & Perlawanan Daerah",
      badge: "fondasi",
      validated_on: "2026-12",
      summary:
        "Memahami benang merah perjuangan dari perlawanan kedaerahan (Diponegoro, Imam Bonjol, Pattimura, Cut Nyak Dien) menuju kesatuan nasional di Sumpah Pemuda (28 Okt 1928) hingga puncak kemerdekaan melalui peristiwa Rengasdengklok dan Proklamasi 17 Agustus 1945.",
      key_points: [
        "Kelemahan perlawanan sebelum 1908: masih bersifat kedaerahan, bergantung pada 1 pemimpin kharismatik, dan mudah diadu domba (devide et impera).",
        "Sumpah Pemuda 28 Oktober 1928 (Kongres Pemuda II, diketuai Sugondo Djojopuspito): satu tanah air, satu bangsa, satu bahasa persatuan Indonesia.",
        "Peristiwa Rengasdengklok (16 Ags 1945): golongan muda mendesak Soekarno–Hatta memproklamasikan kemerdekaan tanpa campur tangan Jepang; naskah dirumuskan di rumah Laksamana Maeda dan diketik Sayuti Melik.",
      ],
      mnemonic: "DAERAH (<1908) -> ORGANISASI (1908) -> SUMPAH (1928) -> PROKLAMASI (1945)",
      trap: "Terkecoh mengira Sayuti Melik adalah perumus naskah Proklamasi (padahal perumus: Soekarno, Hatta, Ahmad Soebardjo; pengetik: Sayuti Melik).",
      quick_tip: "Kaitkan pelajaran sejarah dengan sikap ASN modern: persatuan di atas ego kedaerahan dan kemandirian bangsa.",
      pancing_question: {
        stem: "Pelajaran strategis utama dari kegagalan perlawanan daerah sebelum tahun 1908 (seperti Perang Diponegoro dan Perang Padri) yang melatarbelakangi lahirnya Sumpah Pemuda 1928 adalah...",
        options: [
          { key: "A", text: "Perjuangan harus mengandalkan bantuan senjata negara asing" },
          { key: "B", text: "Perjuangan yang bersifat kedaerahan mudah dipecah belah sehingga mutlak membutuhkan persatuan nasional lintas suku" },
          { key: "C", text: "Pemimpin daerah tidak memiliki keberanian melawan penjajah" },
          { key: "D", text: "Bahasa daerah harus dihapuskan sepenuhnya dari kehidupan masyarakat" },
          { key: "E", text: "Diplomasi tidak diperlukan dalam perjuangan kemerdekaan" },
        ],
        answer: "B",
        teaser_explanation:
          "Perlawanan sebelum 1908 bersifat sporadis dan kedaerahan sehingga mudah ditaklukkan politik adu domba; Sumpah Pemuda 1928 menyatukan identitas nasional.",
      },
      quiz_questions: [],
    },
  ],
  M04: [
    {
      sub_id: "M04-4I",
      module_id: "M04",
      title: "Pembukaan UUD 1945 (Alinea 1–4), Amandemen I–IV, HAM & Otonomi Daerah",
      badge: "fondasi",
      validated_on: "2026-12",
      summary:
        "Pembukaan UUD 1945 mengandung 4 pokok pikiran yang tidak dapat diubah. UUD 1945 mengalami 4 kali amandemen (1999–2002) yang mempertegas jaminan HAM (Pasal 28A–28J, UU 39/1999) serta otonomi daerah seluas-luasnya dalam bingkai NKRI (Pasal 18, UU 23/2014).",
      key_points: [
        "Alinea 1: kemerdekaan ialah hak segala bangsa (anti-penjajahan). Alinea 2: cita-cita negara merdeka, bersatu, berdaulat, adil, makmur. Alinea 3: motivasi spiritual atas berkat rahmat Allah. Alinea 4: tujuan negara, bentuk republik, dan dasar negara Pancasila.",
        "Amandemen UUD 1945: I (1999 — batasi masa jabatan Presiden), II (2000 — HAM Pasal 28A-J & Otonomi Daerah), III (2001 — DPD, MK, KY, pemilu langsung), IV (2002 — pendidikan min. 20% APBN/APBD, perekonomian).",
        "Otonomi Daerah (UU 23/2014): 6 urusan absolut pemerintah pusat (POL-HAN-KAM-YUS-MON-AG: Politik luar negeri, Pertahanan, Keamanan, Yustisi, Moneter/fiskal nasional, Agama).",
      ],
      mnemonic: "6 Urusan Pusat Absolut: POL-HAN-KAM-YUS-MON-AG · Amandemen II (2000) = HAM & Otonomi",
      trap: "Mengira pendidikan atau kesehatan adalah urusan absolut pusat (padahal keduanya urusan konkuren wajib pelayanan dasar yang dibagi bersama daerah!).",
      quick_tip: "Hafal 6 urusan absolut pusat (POL-HAN-KAM-YUS-MON-AG); selain 6 itu, daerah ikut berwenang mengelola.",
      pancing_question: {
        stem: "Berdasarkan UU No. 23 Tahun 2014 tentang Pemerintahan Daerah, manakah yang termasuk urusan pemerintahan ABSOLUT yang sepenuhnya menjadi kewenangan pemerintah pusat?",
        options: [
          { key: "A", text: "Pendidikan dasar dan menengah" },
          { key: "B", text: "Pelayanan kesehatan puskesmas" },
          { key: "C", text: "Moneter dan fiskal nasional, pertahanan, serta politik luar negeri" },
          { key: "D", text: "Pengelolaan pasar tradisional dan pariwisata daerah" },
          { key: "E", text: "Pekerjaan umum dan penataan ruang kabupaten" },
        ],
        answer: "C",
        teaser_explanation:
          "6 urusan absolut pusat: politik luar negeri, pertahanan, keamanan, yustisi, moneter & fiskal nasional, dan agama.",
      },
      quiz_questions: [],
    },
  ],
  M05: [
    {
      sub_id: "M05-5C",
      module_id: "M05",
      title: "Ejaan, Tanda Baca, Imbuhan (meN-/di-) & Kalimat Padu (EYD V)",
      badge: "fondasi",
      validated_on: "2026-12",
      summary:
        "Kuasai 4 jebakan paling sering di TWK Bahasa Indonesia: peluluhan huruf K-T-S-P pada awalan meN-, bedanya awalan 'di-' (disambung) vs kata depan 'di' (dipisah), tanda koma sebelum konjungsi intrakalimat, dan kepaduan antar-kalimat (kohesi & koherensi).",
      key_points: [
        "Hukum K-T-S-P: meN- + kata dasar diawali k/t/s/p diikuti vokal -> LULUH (memengaruhi, menerjemahkan, menyukseskan, memopulerkan). Jika klaster konsonan (tr/pr/kr/st) -> TIDAK luluh (mentraktir, memproses, mengkritik).",
        "Penulisan 'di': diikuti kata kerja pasif -> DISAMBUNG (ditulis, diperiksa); diikuti tempat/waktu -> DIPISAH (di kantor, di atas).",
        "Tanda koma WAJIB sebelum: 'tetapi', 'melainkan', 'sedangkan', dan setelah konjungsi antarkalimat ('Oleh karena itu,', 'Namun,', 'Akan tetapi,').",
      ],
      mnemonic: "KTSP+Vokal = LULUH (memengaruhi, menyukseskan) · Koma wajib sebelum Te-Me-Se (tetapi, melainkan, sedangkan)",
      trap: "Menulis 'mempengaruhi' atau 'mensukseskan' (tidak baku!) dan menulis 'diatas' disambung padahal menunjukkan tempat.",
      quick_tip: "Cek kata kerja berawalan 'memp-' / 'mens-' — jika huruf ketiganya vokal (p+e, s+u), hampir pasti salah karena seharusnya luluh!",
      pancing_question: {
        stem: "Penggunaan imbuhan dan tanda baca yang PALING BAKU sesuai EYD V terdapat pada kalimat...",
        options: [
          { key: "A", text: "Kebijakan baru itu mempengaruhi kinerja pegawai dilapangan." },
          { key: "B", text: "Seluruh pegawai siap mensukseskan program digitalisasi, namun anggarannya terbatas." },
          { key: "C", text: "Seluruh pegawai siap menyukseskan program digitalisasi; oleh karena itu, pelatihan digelar di kantor." },
          { key: "D", text: "Dia tidak hanya memproses berkas, tetapi juga mengkaji ulang data diatas meja." },
          { key: "E", text: "Namun demikian kami tetap mengkritisi rencana tersebut." },
        ],
        answer: "C",
        teaser_explanation:
          "'menyukseskan' luluh benar (s+u), 'oleh karena itu,' memakai koma, dan 'di kantor' dipisah karena tempat.",
      },
      quiz_questions: [],
    },
  ],
  M09: [
    {
      sub_id: "M09-9B",
      module_id: "M09",
      title: "Persentase, Untung-Rugi, Bunga & Perbandingan Senilai/Berbalik Nilai",
      badge: "fondasi",
      validated_on: "2026-12",
      summary:
        "Empat pilar hitung soal cerita TIU Numerik yang selalu hadir di setiap paket SKD: diskon bertingkat, untung-rugi dari harga beli, bunga tunggal per bulan, serta pembeda perbandingan senilai vs berbalik nilai (proyek pekerja & persediaan makanan).",
      key_points: [
        "Diskon bertingkat $d_1\\%$ lalu $d_2\\%$: diskon efektif $= d_1 + d_2 - \\frac{d_1 \\cdot d_2}{100}\\%$.",
        "Bunga tunggal $n$ bulan: $B = \\frac{n}{12} \\times \\%bunga \\times M$.",
        "Perbandingan Senilai (jarak-bensin, harga-barang): $\\frac{a_1}{b_1} = \\frac{a_2}{b_2}$. Berbalik Nilai (pekerja-waktu, kecepatan-waktu): $a_1 \\cdot b_1 = a_2 \\cdot b_2$.",
      ],
      mnemonic: "PROYEK BERHENTI: Pekerja tambahan = (Pekerja awal × Hari libur) / Sisa hari",
      trap: "Menjumlahkan diskon 50% + 20% menjadi 70% (salah! Seharusnya $50 + 20 - 10 = 60\\%$).",
      quick_tip: "Jika 1 besaran naik lalu besaran lain TURUN (lebih banyak pekerja -> waktu makin singkat), langsung pakai KALI LURUS ($a_1 b_1 = a_2 b_2$).",
      pancing_question: {
        stem: "Sebuah proyek direncanakan selesai dalam 20 hari oleh 12 pekerja. Setelah berjalan 5 hari, proyek terhenti selama 3 hari. Agar selesai tepat waktu, tambahan pekerja yang dibutuhkan adalah...",
        options: [
          { key: "A", text: "2 orang" },
          { key: "B", text: "3 orang" },
          { key: "C", text: "4 orang" },
          { key: "D", text: "5 orang" },
          { key: "E", text: "6 orang" },
        ],
        answer: "B",
        teaser_explanation:
          "Sisa hari kerja $= 20 - 5 - 3 = 12$ hari. Tambahan pekerja $= \\frac{12 \\times 3}{12} = 3$ orang.",
      },
      quiz_questions: [],
    },
  ],
  M11: [
    {
      sub_id: "M11-11E",
      module_id: "M11",
      title: "Membaca Grafik/Diagram & Geometri Dasar (Naik dari Pengayaan)",
      badge: "fondasi",
      validated_on: "2026-12",
      summary:
        "Menggabungkan keterampilan membaca diagram lingkaran (derajat/persen) & diagram batang dengan rumus geometri dasar (keliling, luas, volume balok/tabung, dan Triple Pythagoras) yang kerap muncul di soal cerita TIU.",
      key_points: [
        "Diagram Lingkaran: $100\\% = 360^\\circ$, sehingga $1\\% = 3,6^\\circ$ dan $90^\\circ = 25\\%$.",
        "Triple Pythagoras wajib hafal: $(3,4,5)$, $(5,12,13)$, $(7,24,25)$, $(8,15,17)$ beserta kelipatannya.",
        "Perubahan luas: jika panjang & lebar diperbesar $k$ kali, luas menjadi $k^2$ kali lipat.",
      ],
      mnemonic: "360° = 100% (90° = 25%) · Pythagoras Kilat: 3-4-5, 5-12-13, 8-15-17",
      trap: "Lupa mengonversi sudut derajat ke persen pada diagram lingkaran, atau mengira keliling & luas naik dengan faktor yang sama.",
      quick_tip: "Jika sudut diagram lingkaran $72^\\circ$, langsung bagi $360^\\circ \\rightarrow \\frac{1}{5} = 20\\%$.",
      pancing_question: {
        stem: "Pada diagram lingkaran 400 pelamar, sektor Formasi Analis memiliki sudut pusat 72°. Jumlah pelamar Formasi Analis adalah...",
        options: [
          { key: "A", text: "60 orang" },
          { key: "B", text: "72 orang" },
          { key: "C", text: "80 orang" },
          { key: "D", text: "90 orang" },
          { key: "E", text: "100 orang" },
        ],
        answer: "C",
        teaser_explanation:
          "$\\frac{72^\\circ}{360^\\circ} \\times 400 = \\frac{1}{5} \\times 400 = 80$ orang.",
      },
      quiz_questions: [],
    },
  ],
  M16: [
    {
      sub_id: "M16-16B",
      module_id: "M16",
      title: "Skenario TKP: Warga Marah Saat Sistem Pelayanan Mati (Down)",
      badge: "pola_terbaru",
      validated_on: "2026-12",
      summary:
        "Salah satu variasi kasus paling sering muncul pada TKP Pelayanan Publik: server/aplikasi loket tiba-tiba error di jam sibuk dan warga mulai emosi. ASN diuji kontrol emosi, empati, transparansi, dan solusi darurat sesuai SOP.",
      key_points: [
        "Skor 5: tetap tenang & ramah, minta maaf tulus, sampaikan estimasi perbaikan secara transparan, koordinasi ke tim TI, dan siapkan pencatatan antrean/layanan darurat sesuai SOP.",
      ],
      mnemonic: "TE-MA-KO-SO (Tenang, Maaf tulus, Koordinasi TI, Solusi antrean sesuai SOP)",
      trap: "Menyalahkan tim TI di depan warga ('Bukan salah saya, server pusat yang lemot') atau langsung menutup loket tanpa penjelasan.",
      quick_tip: "Jangan pernah menyalahkan sistem/rekan di depan warga; ambil tanggung jawab sebagai wajah instansi.",
      pancing_question: {
        stem: "Saat antrean penuh, server aplikasi pelayanan tiba-tiba mati sehingga seorang warga marah besar di depan loket Anda. Sikap bernilai 5 adalah...",
        options: [
          { key: "A", text: "Menjelaskan dengan nada tinggi bahwa itu kesalahan server pusat, bukan kesalahan Anda", score: 1 },
          { key: "B", text: "Menutup loket sementara dan menyuruh semua warga pulang dulu", score: 2 },
          { key: "C", text: "Tetap tenang, meminta maaf dengan empati, melaporkan segera ke tim TI, lalu mencatat berkas warga secara manual sementara sesuai prosedur darurat", score: 5 },
          { key: "D", text: "Diam saja menunggu warga selesai marah sendiri", score: 2 },
          { key: "E", text: "Meminta satpam mengeluarkan warga tersebut dari ruang tunggu", score: 1 },
        ],
        answer: "C",
        teaser_explanation:
          "Kontrol emosi + empati + koordinasi TI + layanan darurat sesuai SOP adalah pola skor 5 Pelayanan Publik.",
      },
      quiz_questions: [],
    },
  ],
  M20: [
    {
      sub_id: "M20-20B",
      module_id: "M20",
      title: "Skenario TKP: Konflik dengan Atasan & Gratifikasi Terselubung",
      badge: "pola_terbaru",
      validated_on: "2026-12",
      summary:
        "Dilema klasik Profesionalisme & Integritas ASN: (1) atasan meminta mempercepat/meloloskan berkas kerabat yang belum lengkap, atau (2) rekanan memberikan 'bingkisan hari raya / amplop terima kasih' secara halus.",
      key_points: [
        "Konflik Atasan: tolak secara santun berbasis fakta & regulasi (jangan membentak, jangan pula menuruti pelanggaran SOP), tawarkan alternatif legal (mis. bantu cek syarat yang kurang agar bisa segera dilengkapi).",
        "Gratifikasi Terselubung: tolak tegas secara sopan; bila barang sudah telanjur ditinggalkan di meja/rumah, wajib lapor ke UPG/KPK maksimal 30 hari kerja.",
      ],
      mnemonic: "SAN-TEG-SOL (Santun menolak, Tegas pada aturan, Solusi legal)",
      trap: "Memilih 'menuruti atasan kali ini saja demi menjaga keharmonisan' (skor sangat rendah!) atau 'menolak sambil memarahi atasan di depan rekan lain'.",
      quick_tip: "Kunci skor 5: Jaga integritas 100% + komunikasi empat mata yang sopan + beri opsi sesuai aturan.",
      pancing_question: {
        stem: "Atasan langsung Anda meminta secara lisan agar berkas izin milik kerabatnya diloloskan hari ini meskipun satu dokumen syarat wajib belum lengkap. Sikap bernilai 5 adalah...",
        options: [
          { key: "A", text: "Meloloskannya demi menghormati perintah atasan langsung", score: 1 },
          { key: "B", text: "Menolak dengan keras di depan seluruh rekan kerja agar semua tahu Anda berintegritas", score: 2 },
          { key: "C", text: "Menyampaikan secara sopan empat mata bahwa sesuai SOP berkas belum bisa disetujui, lalu membantu menginformasikan syarat kurang agar kerabat beliau dapat segera melengkapinya", score: 5 },
          { key: "D", text: "Menunda tanpa memberi tahu atasan sampai beliau lupa", score: 2 },
          { key: "E", text: "Melimpahkan berkas tersebut ke rekan kerja lain agar Anda aman", score: 1 },
        ],
        answer: "C",
        teaser_explanation:
          "Komunikasi santun empat mata + tegas patuh SOP + menawarkan solusi legal adalah standar skor 5.",
      },
      quiz_questions: [],
    },
  ],
  M21: [
    {
      sub_id: "M21-21C",
      module_id: "M21",
      title: "Skenario TKP: Rekan Kerja Menyebar Hoaks di Grup Kantor",
      badge: "pola_terbaru",
      validated_on: "2026-12",
      summary:
        "ASN wajib menjadi teladan literasi digital. Saat rekan kerja meneruskan berita bohong/provokatif (hoaks kebijakan pemerintah atau isu SARA) di grup kantor, ASN harus meluruskan dengan sumber resmi secara santun.",
      key_points: [
        "Skor 5: verifikasi ke sumber resmi pemerintah/fakta, kirimkan klarifikasi sopan disertai tautan resmi di grup agar tidak ada rekan lain yang tertipu, tanpa mempermalukan pengirim.",
      ],
      mnemonic: "CEK-KLAR-SAN (Cek fakta resmi, Klarifikasi berdasar bukti, Santun tanpa mempermalukan)",
      trap: "Diam saja karena merasa bukan urusannya, atau membalas dengan sindiran pedas yang memicu pertengkaran di grup.",
      quick_tip: "Klarifikasi sopan + sertakan sumber resmi = Skor 5.",
      pancing_question: {
        stem: "Seorang rekan meneruskan pesan berantai hoaks tentang kebijakan instansi yang memicu kepanikan di grup WhatsApp resmi kantor. Tindakan bernilai 5 adalah...",
        options: [
          { key: "A", text: "Membiarkannya karena nanti juga ketahuan sendiri", score: 2 },
          { key: "B", text: "Memverifikasi ke saluran resmi instansi lalu membagikan klarifikasi yang santun beserta tautan pengumuman resmi agar suasana tenang", score: 5 },
          { key: "C", text: "Menyindir rekan tersebut di grup agar tidak sembarangan mengirim berita", score: 2 },
          { key: "D", text: "Keluar dari grup WhatsApp kantor", score: 1 },
          { key: "E", text: "Meneruskan pesan tersebut ke grup keluarga untuk menanyakan kebenarannya", score: 1 },
        ],
        answer: "B",
        teaser_explanation:
          "Verifikasi fakta + klarifikasi santun dengan sumber resmi menghentikan penyebaran hoaks secara profesional.",
      },
      quiz_questions: [],
    },
  ],
};
