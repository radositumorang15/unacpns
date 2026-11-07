import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(req: Request) {
  try {
    const { userId } = await req.json();

    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user || user.id !== userId) {
      return NextResponse.json(
        { error: "Tidak memiliki otorisasi untuk mengubah hak akses akun ini." },
        { status: 401 }
      );
    }

    // Update role di tabel profiles menjadi admin
    const { error } = await supabase
      .from("profiles")
      .update({ role: "admin" })
      .eq("id", user.id);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, role: "admin" });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Gagal memperbarui peran admin." },
      { status: 500 }
    );
  }
}

