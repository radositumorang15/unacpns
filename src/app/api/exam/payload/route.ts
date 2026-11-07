import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { ExamPayloadQuestion } from "@/types/database";

const MOCK_QUESTIONS: ExamPayloadQuestion[] = [
  {
    id: "q-1",
    number: 1,
    subtest: "TWK",
    topic_name: "Nasionalisme",
    body_md: "Peran penting generasi muda dalam mempertahankan rasa nasionalisme di era globalisasi adalah melalui...",
    options: [
      { id: "o-1-a", label: "A", body_md: "Menolak semua bentuk kebudayaan asing yang masuk ke Indonesia" },
      { id: "o-1-b", label: "B", body_md: "Menyaring budaya asing dengan berpegang teguh pada nilai-nilai Pancasila dan kearifan lokal" },
      { id: "o-1-c", label: "C", body_md: "Mengutamakan produk luar negeri karena kualitasnya lebih terjamin" },
      { id: "o-1-d", label: "D", body_md: "Mengisolasi diri dari perkembangan teknologi digital dunia" },
      { id: "o-1-e", label: "E", body_md: "Mempelajari bahasa asing tanpa melestarikan bahasa daerah" },
    ],
  },
  {
    id: "q-2",
    number: 2,
    subtest: "TWK",
    topic_name: "Pilar Negara",
    body_md: "Berdasarkan UUD NRI Tahun 1945 Pasal 1 ayat (2), kedaulatan berada di tangan rakyat dan dilaksanakan menurut...",
    options: [
      { id: "o-2-a", label: "A", body_md: "Majelis Permusyawaratan Rakyat (MPR)" },
      { id: "o-2-b", label: "B", body_md: "Presiden dan Dewan Perwakilan Rakyat" },
      { id: "o-2-c", label: "C", body_md: "Undang-Undang Dasar" },
      { id: "o-2-d", label: "D", body_md: "Mahkamah Konstitusi" },
      { id: "o-2-e", label: "E", body_md: "Kehendak mayoritas partai politik pemenang pemilu" },
    ],
  },
  {
    id: "q-3",
    number: 3,
    subtest: "TWK",
    topic_name: "Bela Negara",
    body_md: "Salah satu wujud partisipasi warga negara dalam upaya bela negara yang paling mendasar bagi seorang ASN adalah...",
    options: [
      { id: "o-3-a", label: "A", body_md: "Mengikuti wajib militer di perbatasan negara" },
      { id: "o-3-b", label: "B", body_md: "Menjalankan tugas kedinasan secara profesional, jujur, dan berintegritas tinggi" },
      { id: "o-3-c", label: "C", body_md: "Memberikan donasi finansial kepada organisasi militer" },
      { id: "o-3-d", label: "D", body_md: "Mengkritik kebijakan pemerintah di media sosial tanpa verifikasi fakta" },
      { id: "o-3-e", label: "E", body_md: "Membuat kelompok pengamanan swakarsa" },
    ],
  },
  {
    id: "q-4",
    number: 4,
    subtest: "TIU",
    topic_name: "Kemampuan Verbal (Analogi)",
    body_md: "KERTAS : PENA = ... : ...",
    options: [
      { id: "o-4-a", label: "A", body_md: "Dinding : Kuas" },
      { id: "o-4-b", label: "B", body_md: "Kanvas : Cat air" },
      { id: "o-4-c", label: "C", body_md: "Papan tulis : Spidol" },
      { id: "o-4-d", label: "D", body_md: "Buku : Majalah" },
      { id: "o-4-e", label: "E", body_md: "Meja : Kursi" },
    ],
  },
  {
    id: "q-5",
    number: 5,
    subtest: "TIU",
    topic_name: "Kemampuan Numerik (Deret)",
    body_md: "Tentukan kelanjutan dari deret bilangan berikut:\n\n4, 7, 12, 19, 28, ...",
    options: [
      { id: "o-5-a", label: "A", body_md: "37" },
      { id: "o-5-b", label: "B", body_md: "38" },
      { id: "o-5-c", label: "C", body_md: "39" },
      { id: "o-5-d", label: "D", body_md: "40" },
      { id: "o-5-e", label: "E", body_md: "41" },
    ],
  },
  {
    id: "q-6",
    number: 6,
    subtest: "TIU",
    topic_name: "Berhitung & Soal Cerita",
    body_md: "Sebuah mobil melaju dengan kecepatan rata-rata 60 km/jam selama 2 jam 30 menit. Jarak yang ditempuh mobil tersebut adalah...",
    options: [
      { id: "o-6-a", label: "A", body_md: "120 km" },
      { id: "o-6-b", label: "B", body_md: "140 km" },
      { id: "o-6-c", label: "C", body_md: "150 km" },
      { id: "o-6-d", label: "D", body_md: "160 km" },
      { id: "o-6-e", label: "E", body_md: "180 km" },
    ],
  },
  {
    id: "q-7",
    number: 7,
    subtest: "TIU",
    topic_name: "Kemampuan Figural",
    body_md: "Manakah di antara gambar di bawah ini yang melengkapi pola perputaran searah jarum jam sebesar 90° secara konsisten?",
    options: [
      { id: "o-7-a", label: "A", body_md: "Gambar berorientasi ke arah utara dengan titik hitam di sudut kanan atas" },
      { id: "o-7-b", label: "B", body_md: "Gambar berorientasi ke arah timur dengan titik hitam di sudut kanan bawah" },
      { id: "o-7-c", label: "C", body_md: "Gambar berorientasi ke arah selatan dengan titik hitam di sudut kiri bawah" },
      { id: "o-7-d", label: "D", body_md: "Gambar berorientasi ke arah barat dengan titik hitam di sudut kiri atas" },
      { id: "o-7-e", label: "E", body_md: "Gambar kembali ke bentuk awal tanpa rotasi" },
    ],
  },
  {
    id: "q-8",
    number: 8,
    subtest: "TKP",
    topic_name: "Pelayanan Publik",
    body_md: "Anda adalah petugas pelayanan loket perizinan. Seorang warga datang dengan nada marah dan mengeluh bahwa berkasnya belum selesai padahal sudah melewati estimasi waktu. Tindakan Anda adalah...",
    options: [
      { id: "o-8-a", label: "A", body_md: "Mendengarkan keluhan dengan tenang, meminta maaf atas keterlambatan, segera memeriksa status berkas di sistem, dan memberikan kepastian penyelesaian yang jelas" },
      { id: "o-8-b", label: "B", body_md: "Meminta warga tersebut tenang dan menyuruhnya menunggu sampai petugas penanggung jawab berkas datang" },
      { id: "o-8-c", label: "C", body_md: "Menjelaskan bahwa keterlambatan bukan kesalahan Anda melainkan kendala sistem kantor" },
      { id: "o-8-d", label: "D", body_md: "Memanggil pihak keamanan untuk menertibkan warga tersebut agar tidak mengganggu antrean lain" },
      { id: "o-8-e", label: "E", body_md: "Membiarkan warga tersebut melampiaskan kemarahannya terlebih dahulu tanpa memberikan jawaban konkret" },
    ],
  },
  {
    id: "q-9",
    number: 9,
    subtest: "TKP",
    topic_name: "Profesionalisme",
    body_md: "Menjelang jam pulang kerja, atasan Anda memberikan tugas penting dan mendesak yang harus diserahkan kepada pimpinan besok pagi pukul 08.00. Anda telah memiliki janji makan malam keluarga. Sikap Anda...",
    options: [
      { id: "o-9-a", label: "A", body_md: "Menyelesaikan tugas kantor terlebih dahulu hingga tuntas lembur, sambil memberi kabar dan pengertian secara baik-baik kepada keluarga" },
      { id: "o-9-b", label: "B", body_md: "Membawa pulang tugas tersebut dan mengerjakannya larut malam setelah acara keluarga selesai" },
      { id: "o-9-c", label: "C", body_md: "Menolak secara halus penugasan karena jam kerja formal kantor telah berakhir" },
      { id: "o-9-d", label: "D", body_md: "Meminta rekan kerja lain yang masih di kantor untuk menggantikan tugas tersebut" },
      { id: "o-9-e", label: "E", body_md: "Menerima tugas namun mengerjakannya secara terburu-buru besok pagi sebelum pukul 08.00" },
    ],
  },
  {
    id: "q-10",
    number: 10,
    subtest: "TKP",
    topic_name: "Jejaring Kerja & TIK",
    body_md: "Instansi Anda mulai mengimplementasikan aplikasi manajemen arsip digital baru. Beberapa rekan senior merasa kesulitan dan enggan beralih dari pencatatan manual. Sikap Anda...",
    options: [
      { id: "o-10-a", label: "A", body_md: "Membantu membimbing dan mendampingi rekan kerja senior secara sabar serta menunjukkan kemudahan menggunakan aplikasi baru" },
      { id: "o-10-b", label: "B", body_md: "Fokus mengerjakan tugas sendiri dengan aplikasi baru agar kinerja pribadi tetap optimal" },
      { id: "o-10-c", label: "C", body_md: "Menyarankan atasan untuk membiarkan rekan senior tetap memakai metode manual saja" },
      { id: "o-10-d", label: "D", body_md: "Mengeluhkan lambatnya adaptasi rekan kerja kepada pimpinan unit kerja" },
      { id: "o-10-e", label: "E", body_md: "Mengerjakan seluruh pekerjaan rekan senior tersebut agar target unit tercapai" },
    ],
  },
];

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const sessionId = searchParams.get("sessionId");

  if (!sessionId) {
    return NextResponse.json({ error: "Session ID required" }, { status: 400 });
  }

  // Jika demo session, return mock data
  if (sessionId.startsWith("demo-session-")) {
    return NextResponse.json({
      session_id: sessionId,
      formation: "UMUM",
      expires_at: new Date(Date.now() + 100 * 60 * 1000).toISOString(),
      server_now: new Date().toISOString(),
      status: "ONGOING",
      questions: MOCK_QUESTIONS,
    });
  }

  try {
    const supabase = await createClient();
    const { data, error } = await supabase.rpc("get_exam_payload", {
      p_session_id: sessionId,
    });

    if (error || !data || !data.questions || data.questions.length === 0) {
      // Fallback ke mock questions jika data belum di-seed
      return NextResponse.json({
        session_id: sessionId,
        formation: "UMUM",
        expires_at: new Date(Date.now() + 100 * 60 * 1000).toISOString(),
        server_now: new Date().toISOString(),
        status: "ONGOING",
        questions: MOCK_QUESTIONS,
      });
    }

    return NextResponse.json(data);
  } catch {
    return NextResponse.json({
      session_id: sessionId,
      formation: "UMUM",
      expires_at: new Date(Date.now() + 100 * 60 * 1000).toISOString(),
      server_now: new Date().toISOString(),
      status: "ONGOING",
      questions: MOCK_QUESTIONS,
    });
  }
}

