import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST() {
  try {
    const supabase = await createClient();
    await supabase.auth.signOut();
  } catch {
    // ignore
  }

  const response = NextResponse.json({ success: true });

  // Explicitly clear all auth-related cookies
  const cookiesToClear = [
    "unacpns_guest",
    "sb-access-token",
    "sb-refresh-token",
  ];

  cookiesToClear.forEach((name) => {
    response.cookies.set(name, "", {
      path: "/",
      maxAge: 0,
      expires: new Date(0),
    });
  });

  return response;
}

