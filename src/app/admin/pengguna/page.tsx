"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Users, Search, Loader2, CheckCircle2, AlertCircle } from "lucide-react";

interface UserRow {
  id: string;
  full_name: string;
  role: string;
  target_formation: string;
  target_score: number;
  created_at: string;
}

export default function AdminPenggunaPage() {
  const [users, setUsers] = useState<UserRow[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<{ type: "ok" | "err"; msg: string } | null>(null);

  useEffect(() => {
    async function loadUsers() {
      setLoading(true);
      try {
        const supabase = createClient();
        const { data } = await supabase
          .from("profiles")
          .select("id, full_name, role, target_formation, target_score, created_at")
          .order("created_at", { ascending: false })
          .limit(100);
        if (data) setUsers(data as UserRow[]);
      } catch {
        setUsers([]);
      } finally {
        setLoading(false);
      }
    }
    loadUsers();
  }, []);

  const handleRoleChange = async (userId: string, newRole: string) => {
    setToast(null);
    try {
      const res = await fetch("/api/admin/promote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, role: newRole }),
      });
      const json = await res.json();
      if (!res.ok) {
        setToast({ type: "err", msg: json.error || "Gagal mengubah peran." });
      } else {
        setUsers((prev) =>
          prev.map((u) => (u.id === userId ? { ...u, role: newRole } : u))
        );
        setToast({ type: "ok", msg: `Peran berhasil diperbarui menjadi '${newRole}'.` });
      }
    } catch (err: any) {
      setToast({ type: "err", msg: err.message || "Gagal menghubungi server." });
    }
  };

  const filtered = users.filter((u) =>
    `${u.full_name} ${u.role} ${u.target_formation}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-zinc-200">
          <div>
            <h1 className="text-xl font-extrabold flex items-center gap-2">
              <Users className="w-5 h-5 text-una-orange" />
              <span>Manajemen Pengguna &amp; Peran</span>
            </h1>
            <p className="text-xs text-zinc-500 mt-0.5">
              Kelola peran user, editor, reviewer, dan admin (tercatat di audit_logs).
            </p>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nama atau peran..."
              className="w-full h-9 pl-9 pr-3 rounded-lg bg-white border border-zinc-200 text-xs"
            />
          </div>
        </div>

        {toast && (
          <div
            className={`p-3 rounded-xl text-xs font-bold flex items-center gap-2 border ${
              toast.type === "ok"
                ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                : "bg-rose-50 border-rose-200 text-rose-800"
            }`}
          >
            {toast.type === "ok" ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
            <span>{toast.msg}</span>
          </div>
        )}

        <div className="bg-white rounded-xl border border-zinc-200 shadow-sm overflow-x-auto">
          {loading ? (
            <div className="p-10 flex items-center justify-center gap-2 text-xs text-zinc-500">
              <Loader2 className="w-4 h-4 animate-spin text-una-orange" /> Memuat daftar pengguna...
            </div>
          ) : filtered.length === 0 ? (
            <div className="p-10 text-center text-xs text-zinc-500">
              Belum ada data pengguna ditemukan di database.
            </div>
          ) : (
            <table className="w-full text-left text-xs">
              <thead className="bg-zinc-100/80 text-zinc-600 uppercase text-[11px] font-bold">
                <tr>
                  <th className="px-4 py-3">Nama</th>
                  <th className="px-4 py-3">Formasi</th>
                  <th className="px-4 py-3">Target Skor</th>
                  <th className="px-4 py-3">Peran</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                {filtered.map((u) => (
                  <tr key={u.id} className="hover:bg-zinc-50">
                    <td className="px-4 py-3 font-bold text-zinc-900">{u.full_name}</td>
                    <td className="px-4 py-3">{u.target_formation || "UMUM"}</td>
                    <td className="px-4 py-3 font-mono">{u.target_score || 450}</td>
                    <td className="px-4 py-3">
                      <select
                        value={u.role}
                        onChange={(e) => handleRoleChange(u.id, e.target.value)}
                        className="h-8 px-2.5 rounded-lg border border-zinc-200 bg-white text-xs font-bold"
                      >
                        <option value="user">user</option>
                        <option value="editor">editor</option>
                        <option value="reviewer">reviewer</option>
                        <option value="admin">admin</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
