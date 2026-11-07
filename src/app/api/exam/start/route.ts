import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(req: Request) {
  try {
    const { packageId = "11111111-1111-1111-1111-111111111111", formation = "UMUM" } = await req.json();

    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      // Jika belum login, kita kembalikan demo session ID agar user bisa mencoba simulasi
      const mockSessionId = "demo-session-" + Date.now();
      const expiresAt = new Date(Date.now() + 100 * 60 * 1000).toISOString();
      return NextResponse.json({
        session_id: mockSessionId,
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
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json(data);
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

