import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

const STAFF_ROLES = new Set(["admin", "editor", "reviewer"]);

async function withTimeout<T>(promise: Promise<T>, ms: number, fallback: T): Promise<T> {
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

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  try {
    const pathname = request.nextUrl.pathname;
    const isLogoutParam = request.nextUrl.searchParams.get("logout") === "true";

    if (pathname === "/login" && isLogoutParam) {
      response.cookies.set("unacpns_guest", "", { path: "/", maxAge: 0 });
      return response;
    }

    const isPublicRoute =
      pathname === "/" ||
      pathname.startsWith("/login") ||
      pathname.startsWith("/register") ||
      pathname.startsWith("/welcome") ||
      pathname.startsWith("/admin/login") ||
      pathname.startsWith("/auth/callback") ||
      pathname.startsWith("/api") ||
      pathname.startsWith("/assets") ||
      pathname.includes(".");

    const isAdminRoute =
      pathname.startsWith("/admin") && !pathname.startsWith("/admin/login");
    const isGuest = request.cookies.get("unacpns_guest")?.value === "true";
    const hasAuthCookie = request.cookies
      .getAll()
      .some((c) => c.name.includes("auth-token") && Boolean(c.value));

    // FAST PATH: perpindahan antar halaman peserta/publik tidak perlu roundtrip jaringan
    // ke Supabase setiap kali klik menu, sehingga transisi route terasa instan!
    if (!isAdminRoute) {
      if (isPublicRoute && !hasAuthCookie) {
        return response;
      }
      if (!isPublicRoute && (hasAuthCookie || isGuest)) {
        return response;
      }
      if (!isPublicRoute && !hasAuthCookie && !isGuest) {
        const url = request.nextUrl.clone();
        url.pathname = "/login";
        return NextResponse.redirect(url);
      }
    }

    // STRICT PATH: hanya untuk /admin/* atau halaman auth ketika cookie token ada
    const supabaseUrl =
      process.env.NEXT_PUBLIC_SUPABASE_URL ||
      "https://vphjjtnngnafggcclnng.supabase.co";
    const supabaseAnonKey =
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
      "sb_publishable_OUJjp4txZ9fLwBvVLwunSA_D57ImsqB";

    const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet: { name: string; value: string; options: CookieOptions }[]) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          response = NextResponse.next({
            request,
          });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          );
        },
      },
    });

    let user: any = null;
    try {
      const authRes = await withTimeout(
        supabase.auth.getUser(),
        3500,
        { data: { user: null }, error: new Error("Edge auth timeout") } as any
      );
      user = authRes?.data?.user || null;
    } catch {
      user = null;
    }

    if (isAdminRoute) {
      if (!user) {
        const url = request.nextUrl.clone();
        url.pathname = "/admin/login";
        return NextResponse.redirect(url);
      }

      const jwtRole = user?.app_metadata?.role || user?.user_metadata?.role;
      let isStaff = typeof jwtRole === "string" && STAFF_ROLES.has(jwtRole);

      if (!isStaff) {
        try {
          const profileRes = await withTimeout(
            supabase
              .from("profiles")
              .select("role")
              .eq("id", user.id)
              .maybeSingle() as unknown as Promise<{ data: { role?: string } | null }>,
            3000,
            { data: null }
          );
          const dbRole = profileRes?.data?.role;
          isStaff = typeof dbRole === "string" && STAFF_ROLES.has(dbRole);
        } catch {
          isStaff = false;
        }
      }

      if (!isStaff) {
        const url = request.nextUrl.clone();
        url.pathname = "/admin/login";
        url.searchParams.set("error", "forbidden");
        return NextResponse.redirect(url);
      }
    }

    if (user && (pathname === "/login" || pathname === "/register" || pathname === "/welcome")) {
      const url = request.nextUrl.clone();
      url.pathname = "/dashboard";
      return NextResponse.redirect(url);
    }

    return response;
  } catch (error) {
    console.error("Middleware unhandled exception:", error);
    return response;
  }
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
