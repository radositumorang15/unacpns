import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { withTimeout } from "@/lib/auth/adminGuard";

export default async function RootPage() {
  let user = null;
  try {
    const supabase = await createClient();
    const res = await withTimeout(
      supabase.auth.getUser(),
      3500,
      { data: { user: null }, error: null } as any
    );
    user = res?.data?.user || null;
  } catch {
    user = null;
  }

  if (user) {
    redirect("/dashboard");
  } else {
    redirect("/login");
  }
}
