import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  });

  try {
    const pathname = request.nextUrl.pathname;
    const isLogoutParam = request.nextUrl.searchParams.get("logout") === "true";

    // Jika ada parameter ?logout=true pada /login, bersihkan cookie dan jangan redirect ke /dashboard
    if (pathname === "/login" && isLogoutParam) {
      response.cookies.set("unacpns_guest", "", { path: "/", maxAge: 0 });
      return response;
    }

    const supabaseUrl =
      process.env.NEXT_PUBLIC_SUPABASE_URL ||
      "https://vphjjtnngnafggcclnng.supabase.co";
    const supabaseAnonKey =
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
      "sb_publishable_OUJjp4txZ9fLwBvVLwunSA_D57ImsqB";

    const supabase = createServerClient(
      supabaseUrl,
      supabaseAnonKey,
      {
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
      }
    );

    let user = null;
    try {
      const { data } = await supabase.auth.getUser();
      user = data?.user || null;
    } catch (e) {
      // Supabase auth check failed (network/edge timeout), fallback to guest/unauthenticated
      user = null;
    }

    // Rute publik yang bebas diakses tanpa login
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

    // 1. Perlindungan Panel Admin
    if (pathname.startsWith("/admin") && !pathname.startsWith("/admin/login")) {
      if (!user) {
        const url = request.nextUrl.clone();
        url.pathname = "/admin/login";
        return NextResponse.redirect(url);
      }
    }

    // 2. Jika belum login dan mengakses halaman yang dilindungi, arahkan ke /login
    if (!user && !isPublicRoute) {
      const isGuest = request.cookies.get("unacpns_guest")?.value === "true";
      if (!isGuest) {
        const url = request.nextUrl.clone();
        url.pathname = "/login";
        return NextResponse.redirect(url);
      }
    }

    // 3. Jika sudah login dan membuka /login atau /register biasa, arahkan ke /dashboard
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
