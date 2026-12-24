import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { requireStaff } from "@/lib/auth/adminGuard";

const DATA_FILE = path.join(process.cwd(), "src", "data", "custom_modules.json");

let memoryModules: any[] | null = null;

function readStoredModules(): any[] {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const content = fs.readFileSync(DATA_FILE, "utf-8");
      const disk = JSON.parse(content || "[]");
      if (memoryModules && memoryModules.length > disk.length) {
        return memoryModules;
      }
      return disk;
    }
  } catch (err) {
    console.warn("Gagal membaca custom_modules.json:", err);
  }
  return memoryModules || [];
}

function writeStoredModules(modules: any[]) {
  memoryModules = modules;
  try {
    const dir = path.dirname(DATA_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(modules, null, 2), "utf-8");
  } catch (err) {
    console.warn("Gagal menulis custom_modules.json (serverless mode):", err);
  }
}

export async function GET() {
  const modules = readStoredModules();
  return NextResponse.json({ modules });
}

export async function POST(req: Request) {
  try {
    const auth = await requireStaff(["admin", "editor", "reviewer"]);
    if (!auth.authorized) return auth.response;

    const newModule = await req.json();

    if (!newModule || !newModule.title) {
      return NextResponse.json(
        { error: "Data modul materi tidak valid." },
        { status: 400 }
      );
    }

    const currentModules = readStoredModules();
    // Hindari duplikasi modul dengan judul yang sama
    const filtered = currentModules.filter((m: any) => m.title !== newModule.title && m.id !== newModule.id);
    const updated = [newModule, ...filtered];

    writeStoredModules(updated);

    return NextResponse.json({
      success: true,
      message: "Modul berhasil diterbitkan ke kurikulum materi pejuang.",
      module: newModule,
    });
  } catch (err: any) {
    console.error("API Publish Materi Error:", err);
    return NextResponse.json(
      { error: err.message || "Gagal menerbitkan modul." },
      { status: 500 }
    );
  }
}

