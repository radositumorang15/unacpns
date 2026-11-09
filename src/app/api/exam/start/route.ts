import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(req: Request) {
  try {
    const { packageId = "11111111-1111-1111-1111-111111111111", formation = "UMUM" } = await req.json();

    // Cek apakah packageId adalah UUID valid v4 (36 karakter hex)
    const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(packageId);

    // Untuk paket kustom lokal/PDF (misal: custom-package-pdf), langsung buat sesi terisolasi tanpa memanggil RPC DB
    if (!isUuid || packageId.startsWith("custom-")) {
      const mockSessionId = `demo-session-${packageId}-${Date.now()}`;
      const expiresAt = new Date(Date.now() + 100 * 60 * 1000).toISOString();
      return NextResponse.json({
        session_id: mockSessionId,
        package_id: packageId,
        expires_at: expiresAt,
        status: "ONGOING",
        is_demo: false,
      });
    }

    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      // Jika belum login, kita kembalikan demo session ID berpaket agar user bisa mencoba simulasi
      const mockSessionId = `demo-session-${packageId}-${Date.now()}`;
      const expiresAt = new Date(Date.now() + 100 * 60 * 1000).toISOString();
      return NextResponse.json({
        session_id: mockSessionId,
        package_id: packageId,
        expires_at: expiresAt,
        status: "ONGOING",
        is_demo: true,
      });
    }

    // Panggil RPC start_session
    const { data, error } = await supabase.rpc("start_session", {
      p_package_id: packageId,
      p_formation: formation,
    });

    if (error) {
      // Fallback sesi lokal dengan ID paket terpilih jika RPC tidak menemukan paket di DB
      const mockSessionId = `demo-session-${packageId}-${Date.now()}`;
      const expiresAt = new Date(Date.now() + 100 * 60 * 1000).toISOString();
      return NextResponse.json({
        session_id: mockSessionId,
        package_id: packageId,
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

