import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { requireStaff } from "@/lib/auth/adminGuard";

const DATA_FILE = path.join(process.cwd(), "src", "data", "custom_questions.json");

let memoryQuestions: any[] | null = null;

function readStoredQuestions(): any[] {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const content = fs.readFileSync(DATA_FILE, "utf-8");
      const disk = JSON.parse(content || "[]");
      if (memoryQuestions && memoryQuestions.length > disk.length) {
        return memoryQuestions;
      }
      return disk;
    }
  } catch (err) {
    console.warn("Gagal membaca custom_questions.json:", err);
  }
  return memoryQuestions || [];
}

function writeStoredQuestions(questions: any[]) {
  memoryQuestions = questions;
  try {
    const dir = path.dirname(DATA_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(questions, null, 2), "utf-8");
  } catch (err) {
    console.warn("Gagal menulis custom_questions.json:", err);
  }
}

export async function GET() {
  const questions = readStoredQuestions();
  return NextResponse.json({ questions });
}

export async function POST(req: Request) {
  try {
    const auth = await requireStaff(["admin", "editor", "reviewer"]);
    if (!auth.authorized) return auth.response;

    const body = await req.json();
    const newQuestions = Array.isArray(body) ? body : body.questions ? body.questions : [body];

    if (!Array.isArray(newQuestions) || newQuestions.length === 0) {
      return NextResponse.json(
        { error: "Data butir soal tidak valid." },
        { status: 400 }
      );
    }

    const currentQuestions = readStoredQuestions();
    
    // Normalisasi soal baru
    const normalizedNew = newQuestions.map((q: any, idx: number) => {
      const number = q.number || currentQuestions.length + idx + 1;
      const kategori = (q.kategori || q.subtest || "TIU").toUpperCase();
      const subkategori = q.subkategori || q.topic || "Latihan AI";
      const pertanyaan = q.pertanyaan || q.question || "";
      const kunci = q.kunci || q.key || "A";
      const pembahasan = q.pembahasan || q.explanation || "";

      let opsi_a = q.opsi_a;
      let opsi_b = q.opsi_b;
      let opsi_c = q.opsi_c;
      let opsi_d = q.opsi_d;
      let opsi_e = q.opsi_e;
      let skor_a = q.skor_a ?? (kunci === "A" ? 5 : 0);
      let skor_b = q.skor_b ?? (kunci === "B" ? 5 : 0);
      let skor_c = q.skor_c ?? (kunci === "C" ? 5 : 0);
      let skor_d = q.skor_d ?? (kunci === "D" ? 5 : 0);
      let skor_e = q.skor_e ?? (kunci === "E" ? 5 : 0);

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

      return {
        id: q.id || `custom-q-${Date.now()}-${idx}`,
        number,
        kategori,
        subkategori,
        pertanyaan,
        opsi_a: opsi_a || "Opsi A",
        opsi_b: opsi_b || "Opsi B",
        opsi_c: opsi_c || "Opsi C",
        opsi_d: opsi_d || "Opsi D",
        opsi_e: opsi_e || "Opsi E",
        skor_a,
        skor_b,
        skor_c,
        skor_d,
        skor_e,
        kunci,
        pembahasan,
        isCustom: true,
        created_at: new Date().toISOString(),
      };
    });

    // Hindari duplikasi soal dengan pertanyaan yang persis sama
    const existingTexts = new Set(currentQuestions.map((q) => (q.pertanyaan || "").trim().toLowerCase()));
    const filteredNew = normalizedNew.filter((q) => !existingTexts.has((q.pertanyaan || "").trim().toLowerCase()));

    const updated = [...filteredNew, ...currentQuestions];
    writeStoredQuestions(updated);

    return NextResponse.json({
      success: true,
      message: `${filteredNew.length} butir soal berhasil disimpan ke Bank Soal.`,
      count: updated.length,
      questions: updated,
    });
  } catch (err: any) {
    console.error("API Custom Questions Error:", err);
    return NextResponse.json(
      { error: err.message || "Gagal menyimpan soal kustom." },
      { status: 500 }
    );
  }
}

export async function DELETE(req: Request) {
  try {
    const auth = await requireStaff(["admin", "editor", "reviewer"]);
    if (!auth.authorized) return auth.response;

    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (id === "all") {
      writeStoredQuestions([]);
      return NextResponse.json({ success: true, message: "Semua soal kustom dihapus." });
    }

    if (id) {
      const current = readStoredQuestions();
      const updated = current.filter((q) => String(q.id) !== id && String(q.number) !== id);
      writeStoredQuestions(updated);
      return NextResponse.json({ success: true, message: `Soal ${id} dihapus.`, count: updated.length });
    }

    return NextResponse.json({ error: "Parameter id diperlukan." }, { status: 400 });
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Gagal menghapus soal." }, { status: 500 });
  }
}

