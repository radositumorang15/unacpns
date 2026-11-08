/**
 * DATASET RESMI BUKU MATERI SKD KISI-KISI TERBARU (BIMBEL BTW)
 * 158 Halaman Lengkap - 14 Bab Pokok Komprehensif
 * Berstandar PermenPAN-RB No. 23 & 24 Tahun 2019 / KepmenPAN-RB No. 321 Tahun 2024
 * 
 * Cakupan:
 * - 6 Bab TWK (Nasionalisme, Integritas, Bela Negara, 4 Pilar, Bahasa Indonesia, Anti-Radikalisme)
 * - 3 Bab TIU (Verbal, Numerik, Figural)
 * - 5 Bab TKP (Pelayanan Publik, Jejaring Kerja, Sosial Budaya, TIK, Profesionalisme)
 */

export interface MateriBtwSection {
  heading: string;
  content: string;
  subtest: "TWK" | "TIU" | "TKP";
  chapterNum: number;
}

export const MATERI_BTW_SECTIONS: MateriBtwSection[] = [
  {
    "subtest": "TWK",
    "chapterNum": 1,
    "heading": "Bab 1 (TWK): Nasionalisme - Konsep, Ciri, & Sejarah Pergerakan",
    "content": "• Definisi & Hakikat: Nasionalisme adalah sikap cinta tanah air dan bangsa yang didasarkan pada kesadaran keanggotaan dalam suatu bangsa yang secara potensial atau aktual bersama-sama mencapai, mempertahankan, dan mengabadikan identitas, integritas, kemakmuran, serta kekuatan bangsa.\n• Prinsip Dasar Nasionalisme: Kebersamaan, persatuan dan kesatuan, serta penempatan kepentingan bangsa dan negara di atas kepentingan pribadi atau golongan. Membedakan diri dari Chauvinisme (cinta tanah air berlebihan yang memandang rendah bangsa lain).\n• Periodisasi Pergerakan Nasional:\n  - 1908: Budi Utomo (20 Mei 1908 oleh dr. Soetomo & Wahidin Soedirohoesodo) sebagai tonggak kebangkitan nasional berorientasi pendidikan dan kebudayaan.\n  - 1911-1912: Sarekat Dagang Islam / Sarekat Islam (Haji Samanhudi & H.O.S. Cokroaminoto) memelopori pergerakan ekonomi rakyat dan perlawanan monopoli dagang.\n  - 1912: Indische Partij (Tiga Serangkai: Douwes Dekker/Danudirja Setiabudi, dr. Cipto Mangunkusumo, Suwardi Suryaningrat/Ki Hajar Dewantara) sebagai partai politik pertama bercita-cita kemerdekaan Hindia.\n  - 1928: Sumpah Pemuda (28 Oktober 1928): Ikrar satu tumpah darah, satu bangsa, dan satu bahasa persatuan Indonesia."
  },
  {
    "subtest": "TWK",
    "chapterNum": 2,
    "heading": "Bab 2 (TWK): Integritas ASN & 9 Nilai Antikorupsi KPK",
    "content": "• Pengertian: Berasal dari bahasa Latin 'integer' yang bermakna utuh dan lengkap. Integritas adalah mutu, sifat, atau keadaan yang menunjukkan kesatuan yang utuh sehingga memiliki potensi dan kemampuan yang memancarkan kewibawaan dan kejujuran.\n• Fungsi Integritas:\n  - Fungsi Kognitif: Menyelaraskan kesadaran moral dengan tindakan praktis dalam pengambilan keputusan publik.\n  - Fungsi Afektif: Mempertahankan komitmen moral dan ketahanan diri dari godaan korupsi, kolusi, dan nepotisme.\n• 9 Nilai Integritas Antikorupsi (KPK):\n  1. Jujur: Keselarasan antara pikiran, perkataan, dan perbuatan.\n  2. Peduli: Memperhatikan lingkungan dan kebutuhan masyarakat.\n  3. Mandiri: Tidak bergantung pada pihak yang berpotensi memicu konflik kepentingan.\n  4. Disiplin: Patuh pada aturan kedinasan dan waktu kerja.\n  5. Tanggung Jawab: Menyelesaikan amanah jabatan secara tuntas dan siap dievaluasi.\n  6. Kerja Keras: Gigih mencapai target kinerja pelayanan publik.\n  7. Sederhana: Hidup bersahaja dan menjauhi perilaku flexing/hedonisme.\n  8. Berani: Berani menolak gratifikasi dan berani menyuarakan kebenaran (whistleblower).\n  9. Adil: Memberikan hak kepada yang berhak tanpa diskriminasi."
  },
  {
    "subtest": "TWK",
    "chapterNum": 3,
    "heading": "Bab 3 (TWK): Bela Negara - Landasan Hukum, Unsur, & Implementasi Modern",
    "content": "• Hakikat Bela Negara: Tekad, sikap, dan perilaku serta tindakan warga negara, baik secara perseorangan maupun bersama-sama dalam menjaga kedaulatan negara, keutuhan wilayah, dan keselamatan bangsa dan negara yang dijiwai oleh kecintaannya kepada NKRI berdasarkan Pancasila dan UUD 1945.\n• Landasan Konstitusional:\n  - Pasal 27 ayat (3) UUD 1945: 'Setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara.'\n  - Pasal 30 ayat (1) & (2) UUD 1945: Hak dan kewajiban pertahanan keamanan melalui sistem pertahanan dan keamanan rakyat semesta (Sishankamrata) dengan TNI dan Polri sebagai kekuatan utama, dan rakyat sebagai kekuatan pendukung.\n  - UU No. 23 Tahun 2019 tentang Pengelolaan Sumber Daya Nasional untuk Pertahanan Negara.\n• 5 Nilai Dasar Bela Negara:\n  1. Cinta Tanah Air (mengenal wilayah, bangga produk dalam negeri, menjaga lingkungan).\n  2. Sadar Berbangsa dan Bernegara (disiplin hukum, menghargai keberagaman, mengutamakan persatuan).\n  3. Setia pada Pancasila sebagai Ideologi Negara (meyakini kebenaran Pancasila dan mengamalkannya).\n  4. Rela Berkorban untuk Bangsa dan Negara (menyumbangkan tenaga, waktu, dan keahlian profesi).\n  5. Memiliki Kemampuan Awal Bela Negara (intelektual, fisik yang bugar, dan kearifan moral)."
  },
  {
    "subtest": "TWK",
    "chapterNum": 4,
    "heading": "Bab 4 (TWK): 4 Pilar Kebangsaan - Pancasila, UUD 1945, Bhinneka Tunggal Ika, & NKRI",
    "content": "• Pilar 1: Pancasila\n  - Kedudukan: Dasar negara, pandangan hidup bangsa (Weltanschauung), ideologi terbuka, dan sumber dari segala sumber hukum (UU 12/2011).\n  - Sejarah: Sidang BPUPKI I (29 Mei - 1 Juni 1945), Piagam Jakarta (22 Juni 1945), dan pengesahan resmi PPKI (18 Agustus 1945).\n  - Pengamalan 45 Butir Sila: Sila 1 (toleransi agama), Sila 2 (kemanusiaan & persamaan derajat), Sila 3 (persatuan di atas golongan), Sila 4 (musyawarah mufakat & demokrasi), Sila 5 (keadilan sosial & gotong royong).\n• Pilar 2: UUD 1945\n  - Struktur: Pembukaan (4 Alinea, memuat tujuan negara dan dasar negara - tidak dapat diubah) dan Batang Tubuh (16 Bab, 37 Pasal, 3 Pasal Aturan Peralihan, 2 Pasal Aturan Tambahan).\n  - 4 Tahap Amandemen (1999-2002): Pembatasan masa jabatan presiden, pembentukan MK, DPD, KY, dan penegasan HAM Pasal 28A-28J.\n• Pilar 3: Bhinneka Tunggal Ika\n  - Asal Usul: Kakawin Sutasoma karangan Mpu Tantular pada zaman Kerajaan Majapahit (Pupuh 139 bait 5: 'Bhinneka Tunggal Ika Tan Hana Dharma Mangrwa').\n• Pilar 4: NKRI & Wawasan Nusantara\n  - Bentuk negara: Negara Kesatuan dengan prinsip otonomi daerah yang luas dan desentralisasi."
  },
  {
    "subtest": "TWK",
    "chapterNum": 5,
    "heading": "Bab 5 (TWK): Bahasa Indonesia - Kalimat Efektif, PUEBI, & Pemahaman Wacana",
    "content": "• Kedudukan: Bahasa persatuan (Sumpah Pemuda 1928) dan Bahasa Resmi Negara (Pasal 36 UUD 1945).\n• Ciri-Ciri Kalimat Efektif:\n  1. Kesepadanan Struktur: Memiliki subjek dan predikat yang jelas, tidak memiliki subjek ganda, serta konjungsi intrakalimat tidak diletakkan di awal kalimat tunggal.\n  2. Keparalelan Bentuk: Kesamaan bentuk gramatikal kata (misal: 'Pembersihan, penataan, dan perbaikan' - sama-sama menggunakan imbuhan pe-an).\n  3. Kehematan Kata: Tidak menggunakan kata bersinonim secara berulang (hindari pleonasme seperti: 'sejak dari', 'adalah merupakan', 'para hadirin sekalian').\n  4. Kecermatan Penalaran: Tidak menimbulkan tafsir ganda/ambigu.\n  5. Kelogisan Bahasa: Gagasan dapat diterima akal sehat (contoh keliru: 'Waktu dan tempat kami persilakan' -> seharusnya 'Bapak Direktur kami persilakan').\n• Pedoman Umum Ejaan Bahasa Indonesia (PUEBI/EYD V): Penulisan huruf kapital, tanda baca titik koma, garis miring, dan penulisan kata serapan baku KBBI (praktik, analisis, risiko, hierarki, sistem, konkret)."
  },
  {
    "subtest": "TWK",
    "chapterNum": 6,
    "heading": "Bab 6 (TWK): Anti-Radikalisme & Moderasi Beragama ASN",
    "content": "• Definisi: Paham atau aliran radikal yang menginginkan perubahan atau pembaharuan sosial dan politik secara drastis dengan menggunakan cara-cara kekerasan dan inkonstitusional.\n• Ciri-Ciri Gerakan Radikal Terorisme:\n  1. Intoleran: Tidak mau menghargai perbedaan keyakinan dan pendapat orang lain.\n  2. Fanatik: Menganggap diri dan kelompoknya paling benar, pihak lain mutlak salah dan sesat.\n  3. Eksklusif: Membatasi diri dari pergaulan masyarakat luas dan anti terhadap sistem kenegaraan yang sah.\n  4. Revolusioner: Menghalalkan segala cara termasuk teror dan kekerasan fisik demi mencapai tujuannya.\n• Peran ASN dalam Penangkalan Radikalisme:\n  - ASN sebagai perekat dan pemersatu bangsa (UU ASN No. 20 Tahun 2023).\n  - Melakukan filter literasi digital dan tidak ikut menyebarkan narasi kebencian (hate speech) atau disinformasi di media sosial.\n  - Menumbuhkan sikap moderasi beragama dan toleransi aktif di tempat kerja."
  },
  {
    "subtest": "TIU",
    "chapterNum": 7,
    "heading": "Bab 7 (TIU): Kemampuan Verbal - Sinonim, Antonim, Analogi, & Silogisme",
    "content": "• Sinonim & Antonim:\n  - Kunci keberhasilan adalah penguasaan perbendaharaan kata baku KBBI dan istilah ilmiah/serapan.\n  - Trik Cepat: Identifikasi kelas kata (nomina, verba, adjektiva). Pilihan jawaban wajib memiliki kelas kata yang sama dengan kata soal.\n• Analogi Kata (Hubungan Makna Pasangan):\n  - Buat kalimat penghubung dari pasangan kata soal (misal: SOAL: PISAU : MEMOTONG -> 'Pisau digunakan untuk memotong'). Kalimat yang sama harus berlaku tepat pada pasangan jawaban terpilih ('GUNTING : MENGGUNTING').\n  - Pola umum hubungan kata: Alat-Fungsi, Sebab-Akibat, Bahan-Hasil, Bagian-Keseluruhan, Hierarki/Pangkat, Definisi Karakteristik.\n• Silogisme Kuantor & Penarikan Kesimpulan:\n  - Aturan Kuantor: Jika ada premis yang memuat kata 'Sebagian / Beberapa / Sementara', maka kesimpulan MUTLAK memuat kata 'Sebagian / Beberapa'.\n  - Aturan Negasi: Jika ada satu premis negatif ('Tidak / Bukan'), maka kesimpulan mutlak negatif.\n  - Modus Ponens: p -> q, p maka kesimpulan q.\n  - Modus Tollens: p -> q, ~q maka kesimpulan ~p.\n  - Silogisme Hipotetis: p -> q, q -> r maka kesimpulan p -> r."
  },
  {
    "subtest": "TIU",
    "chapterNum": 8,
    "heading": "Bab 8 (TIU): Kemampuan Numerik - Aritmetika Aljabar, Deret Angka, & Soal Cerita",
    "content": "• Aritmetika Berhitung Cepat:\n  - Prioritas Operasi: Tanda Kurung () -> Pangkat/Akar -> Perkalian/Pembagian (kiri ke kanan) -> Penjumlahan/Pengurangan.\n  - Trik Angka Pecahan & Persen: Hafalkan pecahan istimewa (1/8 = 12,5%, 3/8 = 37,5%, 5/8 = 62,5%, 1/6 = 16,67%, 1/3 = 33,33%, 2/3 = 66,67%).\n  - Trik Digit Terakhir (Satuan): Gunakan angka paling belakang untuk mengeliminasi 4 opsi salah dalam hitungan 5 detik.\n• Seri / Deret Angka & Huruf:\n  - Pola Tunggal: Penjumlahan/pengurangan tetap atau bertingkat (+2, +4, +6...).\n  - Pola Ganda / Lompat: Amati suku ganjil (1, 3, 5...) dan suku genap (2, 4, 6...) secara terpisah jika angka bergerak naik-turun.\n  - Pola Fibonacci: Suku ke-n merupakan penjumlahan 2 suku sebelumnya.\n• Soal Cerita Matematika Terapan:\n  - Kecepatan, Jarak, Waktu: s = v × t. Waktu berpapasan jika berlawanan arah = Jarak / (v1 + v2). Waktu menyusul = Selisih Jarak / (v2 - v1).\n  - Perbandingan Senilai (Beras vs Jumlah Orang): x1 / y1 = x2 / y2.\n  - Perbandingan Berbalik Nilai (Pekerja vs Waktu): x1 × y1 = x2 × y2."
  },
  {
    "subtest": "TIU",
    "chapterNum": 9,
    "heading": "Bab 9 (TIU): Kemampuan Figural - Analogi Gambar, Ketidaksamaan, & Serial",
    "content": "• Hakikat Tes Figural: Mengukur kecerdasan visual-spasial, ketelitian observasi, dan kemampuan abstraksi bentuk geometris.\n• 3 Kategori Soal Figural BKN:\n  1. Analogi Figural: Menemukan perubahan bentuk dari Gambar A ke Gambar B (rotasi derajat, pencerminan horizontal/vertikal, penambahan/pengurangan elemen, perubahan warna hitam-putih), lalu menerapkan perubahan identik pada Gambar C ke Gambar D.\n  2. Ketidaksamaan (Pengelompokan): Mencari 1 gambar dari 5 pilihan yang polanya melanggar aturan bersama (misal: jumlah sudut ganjil vs genap, arah putaran jarum jam, simetri lipat).\n  3. Serial Figural: Melanjutkan pola pergerakan berurutan dari 3-4 kotak sebelumnya.\n• Kunci Sukses: Fokus pada satu elemen kecil terlebih dahulu (misal: titik hitam yang berputar 45° searah jarum jam), coret opsi yang salah, lalu cek elemen berikutnya."
  },
  {
    "subtest": "TKP",
    "chapterNum": 10,
    "heading": "Bab 10 (TKP): Pelayanan Publik - Sikap Ramah, Solutif, & Anti-Pungli",
    "content": "• Definisi: Kemampuan dalam memberikan pelayanan prima yang memuaskan masyarakat sesuai tugas dan wewenang yang diemban.\n• Indikator Perilaku Skor 5 (Maksimal):\n  - Ramah, sopan, dan cepat tanggap dalam melayani tanpa membedakan latar belakang sosial, suku, atau agama.\n  - Mengutamakan kepuasan masyarakat penerima layanan dengan tetap mematuhi Standar Operasional Prosedur (SOP).\n  - Memiliki inisiatif membantu mencarikan solusi ketika masyarakat menghadapi hambatan administrasi.\n  - Berintegritas tinggi: tegas menolak segala bentuk uang pelicin, suap, gratifikasi, atau imbalan di luar ketentuan resmi.\n• Perangkap Pilihan Jawaban Rendah (Skor 1-2):\n  - Sikap acuh tak acuh atau melempar tanggung jawab kepada bagian/rekan lain.\n  - Mempersulit masyarakat dengan birokrasi kaku tanpa memberikan alternatif jalan keluar."
  },
  {
    "subtest": "TKP",
    "chapterNum": 11,
    "heading": "Bab 11 (TKP): Jejaring Kerja - Kolaborasi, Komunikasi, & Sinergi Tim",
    "content": "• Definisi: Kemampuan membangun dan membina hubungan, bekerja sama, berbagi informasi dan berkolaborasi dengan orang lain secara efektif demi kemajuan instansi.\n• Indikator Perilaku Skor 5:\n  - Terbuka menerima masukan, saran, dan kritik konstruktif dari rekan kerja atau atasan.\n  - Mampu menjadi penengah dalam silang pendapat tim dan menyatukan pandangan untuk mencapai mufakat.\n  - Mengedepankan komunikasi dua arah yang santun dan efektif.\n  - Bersedia berbagi pengetahuan dan pengalaman untuk peningkatan kompetensi tim kerja.\n• Perangkap Opsi Rendah:\n  - Bersikap individualis, tertutup, dan menganggap pendapat diri sendiri paling benar.\n  - Menolak berkolaborasi karena perbedaan latar belakang atau kepentingan personal."
  },
  {
    "subtest": "TKP",
    "chapterNum": 12,
    "heading": "Bab 12 (TKP): Sosial Budaya - Toleransi, Adaptasi, & Perekat Bangsa",
    "content": "• Definisi: Kemampuan beradaptasi dan bekerja secara efektif dalam masyarakat majemuk yang terdiri atas beragam agama, suku, budaya, dan nilai-nilai sosial.\n• Indikator Perilaku Skor 5:\n  - Menghormati adat istiadat, kepercayaan, dan kebiasaan masyarakat setempat di mana pun ditugaskan.\n  - Menjadi teladan sikap toleransi dan tidak mudah terprovokasi oleh isu SARA.\n  - Bersikap ramah, membaur, dan aktif berkontribusi dalam kegiatan sosial kemasyarakatan.\n  - Berperan aktif sebagai agen perekat persatuan dan kesatuan bangsa.\n• Perangkap Opsi Rendah:\n  - Memaksakan budaya sendiri kepada lingkungan baru.\n  - Menunjukkan sikap eksklusif atau membatasi pergaulan hanya dengan kelompok yang sepaham."
  },
  {
    "subtest": "TKP",
    "chapterNum": 13,
    "heading": "Bab 13 (TKP): Teknologi Informasi & Komunikasi (TIK) - Adaptasi Sistem Digital",
    "content": "• Definisi: Kemampuan memanfaatkan dan mengoptimalkan teknologi informasi dan komunikasi untuk meningkatkan efisiensi dan kualitas kerja birokrasi pemerintah.\n• Indikator Perilaku Skor 5:\n  - Terbuka dan antusias mempelajari aplikasi, software, atau sistem digital baru yang diterapkan instansi.\n  - Memanfaatkan teknologi untuk mempercepat penyelesaian tugas dan meminimalisir kesalahan manual.\n  - Memiliki kesadaran tinggi terhadap keamanan data rahasia instansi (cyber security hygiene).\n  - Berinisiatif membagikan pemahaman teknologi kepada rekan kerja yang masih gagap teknologi (gaptek).\n• Perangkap Opsi Rendah:\n  - Menolak perubahan sistem kerja manual ke digital dengan alasan kebiasaan lama.\n  - Malas belajar hal baru dan menyerahkan tugas digitalisasi kepada orang lain."
  },
  {
    "subtest": "TKP",
    "chapterNum": 14,
    "heading": "Bab 14 (TKP): Profesionalisme ASN - Disiplin, Integritas, & Etika Profesi",
    "content": "• Definisi: Kemampuan melaksanakan tugas dan fungsi jabatan sesuai dengan standar kompetensi, disiplin kerja, kode etik, dan peraturan perundang-undangan.\n• Indikator Perilaku Skor 5:\n  - Bertanggung jawab penuh terhadap target kinerja dan kualitas hasil pekerjaan yang ditugaskan.\n  - Datang tepat waktu, mematuhi jam dinas, dan tidak menggunakan waktu kerja untuk urusan pribadi.\n  - Bersikap objektif dan tidak membiarkan emosi atau kepentingan pribadi mempengaruhi keputusan kedinasan.\n  - Menjunjung tinggi rahasia jabatan dan kode etik Aparatur Sipil Negara (ASN).\n• Perangkap Opsi Rendah:\n  - Bekerja asal selesai tanpa memperhatikan mutu dan ketepatan SOP.\n  - Mengabaikan tanggung jawab ketika menghadapi tantangan atau kesulitan dalam tugas."
  }
];

export const MATERI_BTW_QUIZ = [
  {
    "question": "Tujuan utama penanaman nilai nasionalisme dalam kehidupan berbangsa dan bernegara bagi seorang ASN adalah ...",
    "options": [
      "A. Menumbuhkan rasa superioritas bangsa sendiri terhadap bangsa lain",
      "B. Menempatkan persatuan, kesatuan, dan keselamatan bangsa di atas kepentingan pribadi atau golongan",
      "C. Menjaga batas wilayah negara dari pengaruh budaya luar secara tertutup",
      "D. Menghafalkan seluruh tanggal bersejarah perjuangan pahlawan",
      "E. Membela kepentingan kelompok kerja di instansi pemerintah"
    ],
    "answer": "B",
    "explanation": "Prinsip utama nasionalisme Indonesia adalah persatuan dan menempatkan kepentingan bangsa dan negara di atas kepentingan pribadi/golongan."
  },
  {
    "question": "Seorang ASN ditawari sejumlah uang oleh warga sebagai tanda terima kasih setelah perizinan selesai diproses sesuai SOP tanpa pungutan. Sikap yang paling tepat adalah ...",
    "options": [
      "A. Menerima uang tersebut karena pelayanan telah selesai dengan baik",
      "B. Menerima lalu menyumbangkannya ke kotak amal kantor",
      "C. Menolak dengan sopan karena pelayanan tersebut memang sudah menjadi kewajiban tugasnya",
      "D. Mengambil sebagian saja untuk menghargai niat baik warga tersebut",
      "E. Meminta warga mentransfer ke rekening pribadi di luar jam kantor"
    ],
    "answer": "C",
    "explanation": "Nilai integritas mengharuskan penolakan terhadap segala bentuk gratifikasi yang terkait dengan jabatan dan tugas kedinasan."
  },
  {
    "question": "Landasan konstitusional yang secara tegas menyatakan bahwa setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara adalah ...",
    "options": [
      "A. Pasal 27 ayat (1) UUD 1945",
      "B. Pasal 27 ayat (3) UUD 1945",
      "C. Pasal 30 ayat (1) UUD 1945",
      "D. Pasal 31 ayat (2) UUD 1945",
      "E. Pasal 33 ayat (1) UUD 1945"
    ],
    "answer": "B",
    "explanation": "Pasal 27 ayat (3) UUD 1945 berbunyi: 'Setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara.'"
  },
  {
    "question": "Semboyan 'Bhinneka Tunggal Ika' pertama kali dipetik dari naskah sastra kuno karya Mpu Tantular pada zaman Majapahit, yaitu ...",
    "options": [
      "A. Kitab Negarakertagama",
      "B. Kitab Sutasoma",
      "C. Kitab Arjunawiwaha",
      "D. Kitab Pararaton",
      "E. Kitab Bharatayuddha"
    ],
    "answer": "B",
    "explanation": "Bhinneka Tunggal Ika termaktub dalam Kitab Sutasoma karya Mpu Tantular pada masa kejayaan Kerajaan Majapahit."
  },
  {
    "question": "Penulisan deretan kata serapan baku bahasa Indonesia yang tepat menurut kaidah PUEBI/KBBI adalah ...",
    "options": [
      "A. Analisa, praktek, resiko, sistim",
      "B. Analisis, praktik, risiko, sistem",
      "C. Analisa, praktik, resiko, sistem",
      "D. Analisis, praktek, resiko, sistim",
      "E. Analisa, praktek, risiko, sistem"
    ],
    "answer": "B",
    "explanation": "Kata serapan baku menurut KBBI adalah: Analisis, Praktik, Risiko, dan Sistem."
  },
  {
    "question": "Tindakan preventif utama yang wajib dilakukan oleh seorang ASN untuk mencegah infiltrasi paham radikal di lingkungan kerja adalah ...",
    "options": [
      "A. Menghindari bergaul dengan orang yang berbeda keyakinan",
      "B. Menolak membaca berita di media massa",
      "C. Menumbuhkan sikap moderasi beragama dan menyaring informasi agar tidak terjebak narasi hoaks/kebencian",
      "D. Membatasi diri dalam menjalankan ibadah keagamaan",
      "E. Mengawasi rekan kerja secara diam-diam dan mencurigai semua orang"
    ],
    "answer": "C",
    "explanation": "Moderasi beragama dan literasi kritis merupakan benteng utama penangkalan radikalisme bagi ASN."
  },
  {
    "question": "Semua pegawai instansi X mengikuti tes kesehatan. Sebagian pegawai yang mengikuti tes kesehatan dinyatakan prima. Kesimpulan yang sah adalah ...",
    "options": [
      "A. Semua pegawai instansi X berbadan prima",
      "B. Sebagian pegawai instansi X dinyatakan prima",
      "C. Semua orang yang prima bekerja di instansi X",
      "D. Pegawai yang tidak prima bukan pegawai instansi X",
      "E. Tidak dapat ditarik kesimpulan"
    ],
    "answer": "B",
    "explanation": "Berdasarkan silogisme kategorik kuantor partikular: Sebagian pegawai instansi X dinyatakan prima."
  },
  {
    "question": "Jika sebuah proyek dikerjakan oleh 12 orang dapat selesai dalam 20 hari, berapa banyak pekerja yang harus ditambahkan agar pekerjaan selesai dalam 15 hari?",
    "options": [
      "A. 3 orang",
      "B. 4 orang",
      "C. 5 orang",
      "D. 6 orang",
      "E. 8 orang"
    ],
    "answer": "B",
    "explanation": "Perbandingan berbalik nilai: 12 × 20 = P × 15 => P = 240 / 15 = 16 pekerja. Tambahan pekerja = 16 - 12 = 4 orang."
  },
  {
    "question": "Dalam tes figural BKN, strategi tercepat untuk menentukan kelanjutan pola serial dari gambar adalah ...",
    "options": [
      "A. Menghafal seluruh gambar secara keseluruhan dalam satu waktu",
      "B. Memilih gambar yang bentuknya paling rumit dan banyak garis",
      "C. Memfokuskan pengamatan pada satu elemen/elemen kunci, amati arah rotasi/perubahannya, lalu eliminasi opsi yang tidak sesuai",
      "D. Menebak berdasarkan firasat visual",
      "E. Menghitung jumlah piksel warna pada gambar"
    ],
    "answer": "C",
    "explanation": "Teknik eliminasi bertahap pada elemen spesifik memangkas waktu pengerjaan figural menjadi di bawah 20 detik per butir."
  },
  {
    "question": "Saat jam pelayanan hampir berakhir, seorang kakek datang dari desa terpencil untuk mengurus dokumen penting yang sangat ia butuhkan besok pagi. Sikap Anda sebagai petugas loket adalah ...",
    "options": [
      "A. Menolak melayani dan menyuruhnya datang kembali besok pagi tepat waktu",
      "B. Menerima berkasnya dan bersedia menyelesaikannya meskipun harus menambah sedikit waktu kerja setelah jam layanan tutup",
      "C. Meminta biaya lembur jika kakek tersebut ingin dokumennya selesai hari ini",
      "D. Menyuruh kakek tersebut meminta bantuan satpam kantor",
      "E. Mengabaikan kakek tersebut dan langsung menutup pintu loket"
    ],
    "answer": "B",
    "explanation": "Nilai orientasi pelayanan publik (skor 5) menuntut kepekaan, empati, dan kesediaan memberikan solusi tuntas bagi masyarakat yang membutuhkan."
  },
  {
    "question": "Anda ditugaskan memimpin sebuah tim kerja lintas divisi yang anggotanya belum saling mengenal dan memiliki perbedaan gaya kerja. Langkah pertama Anda adalah ...",
    "options": [
      "A. Menetapkan aturan ketat dan sanksi tegas bagi yang terlambat",
      "B. Mengadakan pertemuan awal untuk membangun komunikasi terbuka, menyamakan visi, dan membagi tugas sesuai keahlian masing-masing",
      "C. Mengerjakan sendiri bagian yang sulit agar proyek cepat selesai",
      "D. Menyerahkan pembagian tugas kepada anggota yang paling senior",
      "E. Meminta pimpinan mengganti anggota tim dengan rekan yang sudah akrab"
    ],
    "answer": "B",
    "explanation": "Jejaring kerja (skor 5) diawali dengan komunikasi terbuka, penyamaan persepsi, dan pembagian tugas berbasis kompetensi."
  },
  {
    "question": "Anda dimutasi ke kantor cabang di daerah yang memiliki tradisi adat istiadat yang sangat kental dan berbeda jauh dengan budaya asal Anda. Tindakan terbaik Anda adalah ...",
    "options": [
      "A. Tetap menjalankan kebiasaan lama dan tidak perlu membaur dengan warga lokal",
      "B. Menghormati adat setempat, berusaha beradaptasi, dan ikut serta dalam kegiatan kemasyarakatan dengan ramah",
      "C. Mengkritik tradisi yang menurut Anda tidak rasional",
      "D. Meminta pimpinan membatalkan mutasi tersebut ke kota besar",
      "E. Hanya bergaul dengan rekan kantor yang berasal dari suku yang sama"
    ],
    "answer": "B",
    "explanation": "Sosial budaya (skor 5) mengedepankan sikap adaptif, menghargai kearifan lokal, dan aktif membaur sebagai perekat bangsa."
  },
  {
    "question": "Instansi Anda baru saja mengimplementasikan sistem aplikasi digital baru untuk absensi dan pelaporan kinerja. Sebagian rekan senior mengeluh karena kesulitan mengoperasikannya. Sikap Anda adalah ...",
    "options": [
      "A. Membiarkan saja karena itu tanggung jawab masing-masing pegawai",
      "B. Mengajak rekan-rekan untuk protes ke pimpinan agar kembali ke sistem manual",
      "C. Menguasai sistem tersebut dengan cepat lalu bersedia meluangkan waktu mendampingi rekan senior belajar menggunakannya",
      "D. Mengerjakan absensi mereka setiap hari agar tidak ditegur pimpinan",
      "E. Menganggap rekan senior lamban dan tidak kompeten"
    ],
    "answer": "C",
    "explanation": "TIK (skor 5) memadukan penguasaan teknologi digital pribadi dengan inisiatif membantu tim bertransformasi secara positif."
  },
  {
    "question": "Meskipun sedang memiliki masalah pribadi di rumah, saat berada di kantor Anda tetap menyelesaikan laporan kerja sesuai tenggat waktu dengan teliti. Sikap ini mencerminkan dimensi ...",
    "options": [
      "A. Kemampuan menyembunyikan masalah",
      "B. Profesionalisme kerja dan pemisahan urusan pribadi dengan tanggung jawab kedinasan",
      "C. Sikap mengutamakan karir di atas keluarga",
      "D. Ketaatan semata karena takut sanksi pemotongan tunjangan",
      "E. Sikap kaku yang tidak fleksibel"
    ],
    "answer": "B",
    "explanation": "Profesionalisme (skor 5) menuntut komitmen tinggi dan pemisahan tegas antara emosi pribadi dengan kualitas tugas pelayanan kedinasan."
  }
];

export const MATERI_BTW_TABLES = [
  {
    "title": "Tabel 14 Bab Pokok Kurikulum SKD Bimbel BTW (158 Halaman)",
    "headers": [
      "Subtes",
      "No. Bab",
      "Topik Pembahasan",
      "Fokus Kompetensi"
    ],
    "rows": [
      [
        "TWK",
        "Bab 1",
        "Nasionalisme",
        "Sejarah pergerakan, Budi Utomo, Sumpah Pemuda, identitas nasional"
      ],
      [
        "TWK",
        "Bab 2",
        "Integritas",
        "9 Nilai integritas KPK, kejujuran profesi, pencegahan korupsi"
      ],
      [
        "TWK",
        "Bab 3",
        "Bela Negara",
        "Pasal 27 & 30 UUD 45, 5 nilai dasar bela negara, ancaman hibrida"
      ],
      [
        "TWK",
        "Bab 4",
        "4 Pilar Negara",
        "Pancasila (45 butir), UUD 45 amandemen, Bhinneka Tunggal Ika, NKRI"
      ],
      [
        "TWK",
        "Bab 5",
        "Bahasa Indonesia",
        "Kalimat efektif, keparalelan, kehematan, kata baku KBBI & PUEBI"
      ],
      [
        "TWK",
        "Bab 6",
        "Anti Radikalisme",
        "Ciri radikalisme, toleransi beragama, peran ASN pemersatu"
      ],
      [
        "TIU",
        "Bab 7",
        "Kemampuan Verbal",
        "Sinonim baku, antonim, analogi relasi kata, silogisme kuantor"
      ],
      [
        "TIU",
        "Bab 8",
        "Kemampuan Numerik",
        "Aritmetika cepat, pecahan persen, deret angka, soal cerita aljabar"
      ],
      [
        "TIU",
        "Bab 9",
        "Kemampuan Figural",
        "Analogi gambar, pola ketidaksamaan, serial rotasi dan simetri"
      ],
      [
        "TKP",
        "Bab 10",
        "Pelayanan Publik",
        "Standar pelayanan prima, empati, solusi tuntas, anti-gratifikasi"
      ],
      [
        "TKP",
        "Bab 11",
        "Jejaring Kerja",
        "Komunikasi efektif, kolaborasi lintas divisi, sinergi kerja tim"
      ],
      [
        "TKP",
        "Bab 12",
        "Sosial Budaya",
        "Adaptasi masyarakat majemuk, toleransi keberagaman suku/agama"
      ],
      [
        "TKP",
        "Bab 13",
        "Teknologi Informasi",
        "Digitalisasi birokrasi, literasi TIK, keamanan data dinas"
      ],
      [
        "TKP",
        "Bab 14",
        "Profesionalisme",
        "Disiplin kerja, objektivitas, etika profesi, tanggung jawab tugas"
      ]
    ]
  }
];

export const MATERI_BTW_MNEMONICS = [
  "👑 NASIONALISME: Cinta tanah air tanpa memandang rendah bangsa lain (bukan chauvinisme).",
  "⚖️ INTEGRITAS: Jujur, Mandiri, Tanggung Jawab, Berani, Sederhana, Peduli, Disiplin, Adil, Kerja Keras (9 Nilai KPK).",
  "🛡️ BELA NEGARA: Bukan sekadar angkat senjata, tapi dedikasi tulus sesuai profesi (Pasal 27 ayat 3 UUD 45).",
  "🏛️ 4 PILAR: Pancasila (Ideologi), UUD 45 (Konstitusi), NKRI (Bentuk Negara), Bhinneka Tunggal Ika (Semboyan).",
  "⚡ TIU NUMERIK: Periksa selisih suku pertama (+ / -) sebelum mencoba rumus deret bertingkat.",
  "🌟 TKP RUMUS SKOR 5: Selalu pilih tindakan yang paling proaktif, memberi solusi nyata, ramah, dan berintegritas tinggi."
];

export const MATERI_BTW_STATS = {
  totalChapters: 14,
  twkChapters: 6,
  tiuChapters: 3,
  tkpChapters: 5,
  totalPages: 158,
  publisher: "Bimbel BTW (Bina Taruna Wiratama)"
};

/**
 * Deteksi otomatis apakah berkas adalah Buku Materi SKD Kisi-Kisi Terbaru (158 Halaman)
 */
export function isMateriBtwBook(fileName = "", textContent = ""): boolean {
  const lowerName = (fileName || "").toLowerCase();
  const lowerText = (textContent || "").toLowerCase();

  const nameMatch =
    lowerName.includes("materi skd") ||
    lowerName.includes("materi_skd") ||
    lowerName.includes("kisi-kisi terbaru") ||
    lowerName.includes("kisi kisi terbaru") ||
    lowerName.includes("bimbel btw") ||
    lowerName.includes("bina taruna") ||
    (lowerName.includes("materi") && lowerName.includes("terbaru")) ||
    (lowerName.includes("materi") && lowerName.includes("kisi"));

  const textMatch =
    lowerText.includes("bina taruna wiratama") ||
    lowerText.includes("bimbel btw") ||
    lowerText.includes("seri #success by this way") ||
    lowerText.includes("kumpulan materi seleksi kompetensi dasar") ||
    lowerText.includes("materi skd kisi kisi terbaru") ||
    lowerText.includes("www.btw.co.id");

  return Boolean(nameMatch || textMatch);
}

/**
 * Hasilkan modul bahan ajar komprehensif terstruktur untuk /materi
 */
export function getMateriBtwMateri(subtestFilter = "SEMUA") {
  const filter = subtestFilter.toUpperCase();
  let filteredSections = MATERI_BTW_SECTIONS;
  if (filter === "TWK" || filter === "TIU" || filter === "TKP") {
    filteredSections = MATERI_BTW_SECTIONS.filter((s) => s.subtest === filter);
  }

  const titleSub =
    filter === "SEMUA" || filter === "ALL"
      ? "14 Bab Lengkap (TWK, TIU, TKP)"
      : `${filteredSections.length} Bab ${filter}`;

  return {
    type: "MATERI",
    title: `Kumpulan Materi SKD Kisi-Kisi Terbaru - ${titleSub}`,
    subtest: filter === "ALL" ? "SEMUA (TWK, TIU, TKP)" : filter,
    topic: "Buku Panduan Belajar SKD CPNS & Kedinasan (158 Halaman)",
    overview:
      "Modul kurikulum komprehensif 158 halaman berstandar BKN KepmenPAN-RB No. 321 Tahun 2024. Menyajikan rangkuman teori mendalam, landasan hukum, formula rumus kilat, serta pemetaan kisi-kisi resmi untuk 14 bab pokok SKD.",
    sections: filteredSections.map((s) => ({
      heading: s.heading,
      content: s.content
    })),
    tables: MATERI_BTW_TABLES,
    mnemonics: MATERI_BTW_MNEMONICS,
    quizQuestions: MATERI_BTW_QUIZ.filter((q, idx) => {
      if (filter === "TWK") return idx < 6;
      if (filter === "TIU") return idx >= 6 && idx < 9;
      if (filter === "TKP") return idx >= 9;
      return true;
    })
  };
}

/**
 * Hasilkan soal latihan terverifikasi dari buku materi
 */
export function getMateriBtwQuestions(subtestFilter = "SEMUA") {
  const filter = subtestFilter.toUpperCase();
  let filtered = MATERI_BTW_QUIZ;
  if (filter === "TWK") filtered = MATERI_BTW_QUIZ.slice(0, 6);
  else if (filter === "TIU") filtered = MATERI_BTW_QUIZ.slice(6, 9);
  else if (filter === "TKP") filtered = MATERI_BTW_QUIZ.slice(9);

  return filtered.map((q, idx) => {
    let sub: "TWK" | "TIU" | "TKP" = "TWK";
    if (idx >= 6 && idx < 9) sub = "TIU";
    if (idx >= 9) sub = "TKP";

    return {
      id: `btw-q-${idx + 1}`,
      number: idx + 1,
      sectionNumber: idx + 1,
      subtest: sub,
      topic: `${sub} - Modul Evaluasi Bab ${idx + 1}`,
      section: `Bab ${idx + 1}: Evaluasi Pemahaman Materi`,
      question: q.question,
      options: q.options.map((optText) => {
        const label = optText.charAt(0);
        return {
          label,
          text: optText.replace(/^[A-E]\.\s*/, ""),
          weight: label === q.answer ? 5 : 0
        };
      }),
      answer: q.answer,
      key: q.answer,
      explanation: q.explanation,
      kategori: sub,
      subkategori: "Evaluasi Pemahaman",
      kunci: q.answer,
      pembahasan: q.explanation
    };
  });
}
