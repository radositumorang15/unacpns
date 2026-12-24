import { NextResponse } from "next/server";
import { requireStaff } from "@/lib/auth/adminGuard";

const VALID_ROLES = new Set(["user", "editor", "reviewer", "admin"]);

export async function POST(req: Request) {
  try {
    // Hanya admin yang sudah terverifikasi yang boleh mengubah role pengguna lain
    const auth = await requireStaff(["admin"]);
    if (!auth.authorized) return auth.response;

    const { userId, role } = await req.json();
    const targetRole = String(role || "").toLowerCase();

    if (!userId || !VALID_ROLES.has(targetRole)) {
      return NextResponse.json(
        { error: "Parameter userId dan role (user/editor/reviewer/admin) wajib valid." },
        { status: 400 }
      );
    }

    const { error } = await auth.supabase
      .from("profiles")
      .update({ role: targetRole })
      .eq("id", userId);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    // Catat ke audit_logs jika tabel tersedia
    try {
      await auth.supabase.from("audit_logs").insert({
        actor_id: auth.userId,
        action: "update_role",
        entity: "profiles",
        entity_id: String(userId),
        diff: { new_role: targetRole },
      });
    } catch {
      // Abaikan jika audit_logs belum dimigrasi
    }

    return NextResponse.json({ success: true, userId, role: targetRole });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Gagal memperbarui peran pengguna." },
      { status: 500 }
    );
  }
}
