import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export type StaffRole = "admin" | "editor" | "reviewer";
export const ALL_STAFF_ROLES: StaffRole[] = ["admin", "editor", "reviewer"];

export async function withTimeout<T>(
  promise: Promise<T>,
  ms: number,
  fallback: T
): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      promise,
      new Promise<T>((resolve) => {
        timer = setTimeout(() => resolve(fallback), ms);
      }),
    ]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

export interface StaffAuthResult {
  authorized: true;
  userId: string;
  email: string | undefined;
  role: StaffRole;
  supabase: Awaited<ReturnType<typeof createClient>>;
}

export interface StaffAuthError {
  authorized: false;
  response: NextResponse;
}

export async function requireStaff(
  allowedRoles: StaffRole[] = ALL_STAFF_ROLES
): Promise<StaffAuthResult | StaffAuthError> {
  try {
    const supabase = await createClient();
    const authRes = await withTimeout(
      supabase.auth.getUser(),
      4000,
      { data: { user: null }, error: new Error("Auth timeout") } as any
    );

    const user = authRes?.data?.user;
    if (!user) {
      return {
        authorized: false,
        response: NextResponse.json(
          { error: "Autentikasi diperlukan. Silakan login terlebih dahulu." },
          { status: 401 }
        ),
      };
    }

    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .maybeSingle();

    if (profileError) {
      return {
        authorized: false,
        response: NextResponse.json(
          { error: "Gagal memverifikasi peran pengguna." },
          { status: 500 }
        ),
      };
    }

    const role = (profile?.role || "user") as string;
    if (!allowedRoles.includes(role as StaffRole)) {
      return {
        authorized: false,
        response: NextResponse.json(
          {
            error: `Akses ditolak. Peran '${role}' tidak memiliki izin untuk aksi ini.`,
          },
          { status: 403 }
        ),
      };
    }

    return {
      authorized: true,
      userId: user.id,
      email: user.email,
      role: role as StaffRole,
      supabase,
    };
  } catch (err: any) {
    return {
      authorized: false,
      response: NextResponse.json(
        { error: err?.message || "Gagal memeriksa otorisasi." },
        { status: 500 }
      ),
    };
  }
}
