import { create } from "zustand";
import { createClient } from "@/lib/supabase/client";
import { Profile, FormationType } from "@/types/database";
import type { User } from "@supabase/supabase-js";

export interface UserStats {
  completedTryouts: number;
  passedTryouts: number;
  highestScore: number;
}

interface UserStore {
  user: User | null;
  profile: Profile | null;
  stats: UserStats;
  loading: boolean;
  initialized: boolean;

  fetchUser: () => Promise<void>;
  updateProfile: (data: Partial<Omit<Profile, "id" | "created_at">>) => Promise<{ error?: string }>;
  signOut: () => Promise<void>;
}

export const useUserStore = create<UserStore>((set, get) => ({
  user: null,
  profile: null,
  stats: {
    completedTryouts: 0,
    passedTryouts: 0,
    highestScore: 0,
  },
  loading: false,
  initialized: false,

  fetchUser: async () => {
    set({ loading: true });
    const supabase = createClient();

    try {
      // 1. Get authenticated user
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError || !user) {
        // Fallback to guest / local storage if available
        let guestProfile: Profile | null = null;
        if (typeof window !== "undefined") {
          const raw = localStorage.getItem("unacpns_profile");
          if (raw) {
            try {
              const parsed = JSON.parse(raw);
              guestProfile = {
                id: "guest",
                full_name: parsed.fullName || "Pejuang NIP",
                role: "user",
                target_formation: (parsed.formation as FormationType) || "UMUM",
                target_instansi: parsed.instansi || "Kementerian Hukum dan HAM",
                target_score: parsed.targetScore || 450,
                plan: "free",
                created_at: new Date().toISOString(),
              };
            } catch {
              // ignore json parse error
            }
          }
        }

        set({
          user: null,
          profile: guestProfile,
          loading: false,
          initialized: true,
        });
        return;
      }

      set({ user });

      // 2. Fetch profile from Supabase database
      const { data: dbProfile, error: profileError } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .maybeSingle();

      if (dbProfile) {
        set({ profile: dbProfile as Profile });
      } else {
        // If profile row doesn't exist yet, insert it or fallback to metadata
        const metadata = user.user_metadata || {};
        const fallbackProfile: Profile = {
          id: user.id,
          full_name: metadata.full_name || metadata.name || user.email?.split("@")[0] || "Pejuang NIP",
          role: "user",
          target_formation: (metadata.target_formation as FormationType) || "UMUM",
          target_instansi: metadata.target_instansi || "Kementerian Keuangan (Kemenkeu)",
          target_score: metadata.target_score || 450,
          plan: "free",
          created_at: new Date().toISOString(),
        };

        // Try to insert fallback profile into database
        await supabase.from("profiles").upsert(fallbackProfile);
        set({ profile: fallbackProfile });
      }

      // 3. Fetch user tryout statistics from tryout_sessions
      const { data: sessions } = await supabase
        .from("tryout_sessions")
        .select("total_score, is_passed, status")
        .eq("user_id", user.id)
        .eq("status", "COMPLETED");

      if (sessions && sessions.length > 0) {
        const completed = sessions.length;
        const passed = sessions.filter((s) => s.is_passed).length;
        const highest = Math.max(...sessions.map((s) => s.total_score || 0));
        set({
          stats: {
            completedTryouts: completed,
            passedTryouts: passed,
            highestScore: highest,
          },
        });
      }
    } catch (err) {
      console.error("Error fetching user profile:", err);
    } finally {
      set({ loading: false, initialized: true });
    }
  },

  updateProfile: async (updates) => {
    const supabase = createClient();
    const currentProfile = get().profile;
    const currentUser = get().user;

    if (!currentUser && !currentProfile) {
      return { error: "Belum masuk ke akun." };
    }

    try {
      if (currentUser) {
        const { error } = await supabase
          .from("profiles")
          .update(updates)
          .eq("id", currentUser.id);

        if (error) {
          return { error: error.message };
        }
      }

      // Update local store
      if (currentProfile) {
        const updated = { ...currentProfile, ...updates };
        set({ profile: updated });

        if (typeof window !== "undefined") {
          localStorage.setItem(
            "unacpns_profile",
            JSON.stringify({
              fullName: updated.full_name,
              formation: updated.target_formation,
              instansi: updated.target_instansi,
              targetScore: updated.target_score,
            })
          );
        }
      }

      return {};
    } catch (err: any) {
      return { error: err.message || "Gagal memperbarui profil." };
    }
  },

  signOut: async () => {
    const supabase = createClient();
    try {
      await supabase.auth.signOut();
    } catch {
      // ignore
    }
    if (typeof window !== "undefined") {
      document.cookie = "unacpns_guest=; path=/; max-age=0";
      localStorage.removeItem("unacpns_profile");
    }
    set({
      user: null,
      profile: null,
      stats: { completedTryouts: 0, passedTryouts: 0, highestScore: 0 },
      initialized: true,
    });
  },
}));

