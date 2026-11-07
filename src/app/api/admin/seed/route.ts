import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST() {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized: Silakan login sebagai admin." }, { status: 401 });
    }

    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single();

    if (profile?.role !== "admin" && profile?.role !== "editor") {
      return NextResponse.json({ error: "Forbidden: Hanya role admin yang dapat melakukan seeding." }, { status: 403 });
    }

    // Ambil topik dari database
    const { data: topics } = await supabase.from("topics").select("id, slug");
    const topicMap: Record<string, number> = {};
    topics?.forEach((t) => {
      topicMap[t.slug] = t.id;
    });

    const pkgId = "11111111-1111-1111-1111-111111111111";

    // 10 Sample Questions Definition
    const sampleQuestions = [
      {
        subtest: "TWK",
        topicId: topicMap["nasionalisme"] || 1,
        bodyMd: "Peran penting generasi muda dalam mempertahankan rasa nasionalisme di era globalisasi adalah melalui...",
        options: [
          { label: "A", body_md: "Menolak semua bentuk kebudayaan asing yang masuk ke Indonesia", weight: 0 },
          { label: "B", body_md: "Menyaring budaya asing dengan berpegang teguh pada nilai-nilai Pancasila dan kearifan lokal", weight: 5 },
          { label: "C", body_md: "Mengutamakan produk luar negeri karena kualitasnya lebih terjamin", weight: 0 },
          { label: "D", body_md: "Mengisolasi diri dari perkembangan teknologi digital dunia", weight: 0 },
          { label: "E", body_md: "Mempelajari bahasa asing tanpa melestarikan bahasa daerah", weight: 0 },
        ],
        explanationMd: "Sikap nasionalisme di era keterbukaan informasi menuntut sikap selektif dan terbuka dengan menjadikan Pancasila sebagai filter utama.",
        shortcutMd: "Konsep: Filterisasi Budaya Pancasila.",
        number: 1,
      },
      {
        subtest: "TWK",
        topicId: topicMap["pilar-negara"] || 2,
        bodyMd: "Berdasarkan UUD NRI Tahun 1945 Pasal 1 ayat (2), kedaulatan berada di tangan rakyat dan dilaksanakan menurut...",
        options: [
          { label: "A", body_md: "Majelis Permusyawaratan Rakyat (MPR)", weight: 0 },
          { label: "B", body_md: "Presiden dan Dewan Perwakilan Rakyat", weight: 0 },
          { label: "C", body_md: "Undang-Undang Dasar", weight: 5 },
          { label: "D", body_md: "Mahkamah Konstitusi", weight: 0 },
          { label: "E", body_md: "Kehendak mayoritas partai politik pemenang pemilu", weight: 0 },
        ],
        explanationMd: "Setelah amandemen UUD 1945, bunyi Pasal 1 ayat (2) adalah: 'Kedaulatan berada di tangan rakyat dan dilaksanakan menurut Undang-Undang Dasar.'",
        shortcutMd: "Hafalan UUD: Pasal 1 ayat 2 = menurut UUD.",
        number: 2,
      },
      {
        subtest: "TWK",
        topicId: topicMap["bela-negara"] || 3,
        bodyMd: "Salah satu wujud partisipasi warga negara dalam upaya bela negara yang paling mendasar bagi seorang ASN adalah...",
        options: [
          { label: "A", body_md: "Mengikuti wajib militer di perbatasan negara", weight: 0 },
          { label: "B", body_md: "Menjalankan tugas kedinasan secara profesional, jujur, dan berintegritas tinggi", weight: 5 },
          { label: "C", body_md: "Memberikan donasi finansial kepada organisasi militer", weight: 0 },
          { label: "D", body_md: "Mengkritik kebijakan pemerintah di media sosial tanpa verifikasi fakta", weight: 0 },
          { label: "E", body_md: "Membuat kelompok pengamanan swakarsa", weight: 0 },
        ],
        explanationMd: "Bagi ASN, pengabdian sesuai dengan profesi dan integritas pelayanan publik adalah bentuk nyata pelaksanaan nilai bela negara.",
        shortcutMd: "Bela Negara ASN = Integritas & Pelayanan Profesional.",
        number: 3,
      },
      {
        subtest: "TIU",
        topicId: topicMap["kemampuan-verbal"] || 4,
        bodyMd: "KERTAS : PENA = ... : ...",
        options: [
          { label: "A", body_md: "Dinding : Kuas", weight: 0 },
          { label: "B", body_md: "Kanvas : Cat air", weight: 0 },
          { label: "C", body_md: "Papan tulis : Spidol", weight: 5 },
          { label: "D", body_md: "Buku : Majalah", weight: 0 },
          { label: "E", body_md: "Meja : Kursi", weight: 0 },
        ],
        explanationMd: "Kertas adalah media untuk menulis menggunakan pena; Papan tulis adalah media untuk menulis menggunakan spidol.",
        shortcutMd: "Hubungan Analogi: Media : Alat tulis utama.",
        number: 4,
      },
      {
        subtest: "TIU",
        topicId: topicMap["kemampuan-numerik"] || 5,
        bodyMd: "Jika 3x + 5 = 20, berapakah nilai dari 6x - 2?",
        options: [
          { label: "A", body_md: "26", weight: 0 },
          { label: "B", body_md: "28", weight: 5 },
          { label: "C", body_md: "30", weight: 0 },
          { label: "D", body_md: "32", weight: 0 },
          { label: "E", body_md: "34", weight: 0 },
        ],
        explanationMd: "3x = 15 -> x = 5. Maka 6x - 2 = 6(5) - 2 = 30 - 2 = 28.",
        shortcutMd: "Trik Cepat: 6x adalah 2 kali lipat dari 3x. 3x = 15, maka 6x = 30. Langsung 30 - 2 = 28.",
        number: 5,
      },
      {
        subtest: "TIU",
        topicId: topicMap["kemampuan-numerik"] || 5,
        bodyMd: "Deret angka: 2, 5, 10, 17, 26, ... Suku berikutnya adalah?",
        options: [
          { label: "A", body_md: "35", weight: 0 },
          { label: "B", body_md: "37", weight: 5 },
          { label: "C", body_md: "38", weight: 0 },
          { label: "D", body_md: "39", weight: 0 },
          { label: "E", body_md: "41", weight: 0 },
        ],
        explanationMd: "Pola selisih: +3, +5, +7, +9, +11. Suku berikutnya adalah 26 + 11 = 37. Atau rumus n^2 + 1: 1+1=2, 4+1=5, 9+1=10, 16+1=17, 25+1=26, 36+1=37.",
        shortcutMd: "Trik Cepat: Pola kuadrat + 1 (6^2 + 1 = 37).",
        number: 6,
      },
      {
        subtest: "TKP",
        topicId: topicMap["pelayanan-publik"] || 7,
        bodyMd: "Anda adalah petugas loket pelayanan publik. Menjelang jam istirahat siang, seorang warga lanjut usia datang dengan tergesa-gesa meminta bantuan pencetakan dokumen penting yang dibutuhkan untuk berobat. Sikap Anda adalah...",
        options: [
          { label: "A", body_md: "Meminta warga tersebut menunggu hingga jam istirahat selesai karena aturan jam kerja harus dipatuhi secara kaku", weight: 1 },
          { label: "B", body_md: "Menolak melayani dan menyuruh satpam untuk menutup pintu loket", weight: 2 },
          { label: "C", body_md: "Melayani warga tersebut dengan ramah dan menyelesaikan pencetakan dokumennya sebelum Anda beristirahat", weight: 5 },
          { label: "D", body_md: "Meminta rekan lain yang belum siap istirahat untuk melayaninya", weight: 4 },
          { label: "E", body_md: "Menerima berkasnya dan berjanji akan menyelesaikannya nanti setelah jam istirahat siang", weight: 3 },
        ],
        explanationMd: "Pelayanan Publik prima mengedepankan empati, fleksibilitas berorientasi pada kebutuhan mendesak masyarakat (terutama lansia dan kesehatan), tanpa menunda hak publik.",
        shortcutMd: "TKP Pelayanan: Nilai 5 adalah tindakan langsung, ramah, dan solutif di tempat.",
        number: 7,
      },
      {
        subtest: "TKP",
        topicId: topicMap["profesionalisme"] || 8,
        bodyMd: "Instansi tempat Anda bekerja menerapkan sistem aplikasi digital baru untuk pelaporan kinerja harian. Rekan kerja senior di ruangan Anda kesulitan menggunakan aplikasi tersebut dan mengeluh setiap hari. Sikap Anda adalah...",
        options: [
          { label: "A", body_md: "Meluangkan waktu di sela jam kerja untuk mendampingi dan mengajari rekan senior tersebut langkah demi langkah hingga mahir", weight: 5 },
          { label: "B", body_md: "Fokus mengerjakan tugas sendiri dengan aplikasi baru agar kinerja pribadi tetap optimal", weight: 3 },
          { label: "C", body_md: "Menyarankan atasan untuk membiarkan rekan senior tetap memakai metode manual saja", weight: 1 },
          { label: "D", body_md: "Mengeluhkan lambatnya adaptasi rekan kerja kepada pimpinan unit kerja", weight: 2 },
          { label: "E", body_md: "Mengerjakan seluruh pekerjaan rekan senior tersebut agar target unit tercapai", weight: 4 },
        ],
        explanationMd: "Profesionalisme ASN mencakup kemauan berbagi pengetahuan (*knowledge sharing*) dan membantu rekan kerja beradaptasi dengan transformasi digital organisasi.",
        shortcutMd: "TKP Profesionalisme: Edukasi dan bimbingan (mengajari hingga mandiri) berbobot 5.",
        number: 8,
      },
    ];

    let insertedCount = 0;

    for (const q of sampleQuestions) {
      const { data: qId, error: rpcError } = await supabase.rpc("admin_create_question", {
        p_subtest: q.subtest,
        p_topic_id: q.topicId,
        p_body_md: q.bodyMd,
        p_options: q.options,
        p_explanation_md: q.explanationMd,
        p_shortcut_md: q.shortcutMd,
        p_package_id: pkgId,
        p_question_number: q.number,
      });

      if (!rpcError && qId) {
        insertedCount++;
      }
    }

    return NextResponse.json({
      success: true,
      message: `Berhasil menambahkan ${insertedCount} soal resmi ke dalam paket ujian.`,
      insertedCount,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Gagal melakukan seeding soal." }, { status: 500 });
  }
}

