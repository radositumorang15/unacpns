import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { getFormationDurationMinutes, normalizeFormation } from "@/lib/scoring";
import { withTimeout } from "@/lib/auth/adminGuard";

export async function POST(req: Request) {
  try {
    const {
      packageId = "11111111-1111-1111-1111-111111111111",
      formation: rawFormation = "UMUM",
    } = await req.json();

    const formation = normalizeFormation(rawFormation);
    const durationMs = getFormationDurationMinutes(formation) * 60 * 1000;

    // Cek apakah packageId adalah UUID valid v4 (36 karakter hex)
    const isUuid =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
        packageId
      );

    // Untuk paket kustom lokal/PDF, langsung buat sesi terisolasi
    if (!isUuid || packageId.startsWith("custom-")) {
      const mockSessionId = `demo-session-${packageId}-${formation}-${Date.now()}`;
      const expiresAt = new Date(Date.now() + durationMs).toISOString();
      return NextResponse.json({
        session_id: mockSessionId,
        package_id: packageId,
        formation,
        expires_at: expiresAt,
        status: "ONGOING",
        is_demo: false,
      });
    }

    const supabase = await createClient();
    const authRes = await withTimeout(
      supabase.auth.getUser(),
      3500,
      { data: { user: null }, error: null } as any
    );
    const user = authRes?.data?.user;

    if (!user) {
      const mockSessionId = `demo-session-${packageId}-${formation}-${Date.now()}`;
      const expiresAt = new Date(Date.now() + durationMs).toISOString();
      return NextResponse.json({
        session_id: mockSessionId,
        package_id: packageId,
        formation,
        expires_at: expiresAt,
        status: "ONGOING",
        is_demo: true,
      });
    }

    const { data, error } = await supabase.rpc("start_session", {
      p_package_id: packageId,
      p_formation: formation,
    });

    if (error) {
      const mockSessionId = `demo-session-${packageId}-${formation}-${Date.now()}`;
      const expiresAt = new Date(Date.now() + durationMs).toISOString();
      return NextResponse.json({
        session_id: mockSessionId,
        package_id: packageId,
        formation,
        expires_at: expiresAt,
        status: "ONGOING",
        is_demo: false,
      });
    }

    return NextResponse.json(data);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
