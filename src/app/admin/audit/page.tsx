"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { ClipboardList, Loader2 } from "lucide-react";

interface AuditRow {
  id: number;
  actor_id: string | null;
  action: string;
  entity: string;
  entity_id: string | null;
  diff: any;
  created_at: string;
}

export default function AdminAuditPage() {
  const [logs, setLogs] = useState<AuditRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadLogs() {
      setLoading(true);
      try {
        const supabase = createClient();
        const { data } = await supabase
          .from("audit_logs")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(50);
        if (data) setLogs(data as AuditRow[]);
      } catch {
        setLogs([]);
      } finally {
        setLoading(false);
      }
    }
    loadLogs();
  }, []);

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="pb-4 border-b border-zinc-200">
          <h1 className="text-xl font-extrabold flex items-center gap-2">
            <ClipboardList className="w-5 h-5 text-una-orange" />
            <span>Audit Log Aktivitas Admin</span>
          </h1>
          <p className="text-xs text-zinc-500 mt-0.5">
            Catatan siapa mengubah apa dan kapan pada bank soal, peran pengguna, dan pengaturan (PRD §6).
          </p>
        </div>

        <div className="bg-white rounded-xl border border-zinc-200 shadow-sm overflow-x-auto">
          {loading ? (
            <div className="p-10 flex items-center justify-center gap-2 text-xs text-zinc-500">
              <Loader2 className="w-4 h-4 animate-spin text-una-orange" /> Memuat audit log...
            </div>
          ) : logs.length === 0 ? (
            <div className="p-10 text-center text-xs text-zinc-500">
              Belum ada catatan audit log (akan terisi otomatis setelah migrasi 20261224 dijalankan dan aksi admin dilakukan).
            </div>
          ) : (
            <table className="w-full text-left text-xs">
              <thead className="bg-zinc-100/80 text-zinc-600 uppercase text-[11px] font-bold">
                <tr>
                  <th className="px-4 py-3">Waktu</th>
                  <th className="px-4 py-3">Aksi</th>
                  <th className="px-4 py-3">Entitas</th>
                  <th className="px-4 py-3">Detail Perubahan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                {logs.map((log) => (
                  <tr key={log.id} className="hover:bg-zinc-50">
                    <td className="px-4 py-3 font-mono text-[11px] text-zinc-500">
                      {new Date(log.created_at).toLocaleString("id-ID")}
                    </td>
                    <td className="px-4 py-3 font-bold text-una-orange">{log.action}</td>
                    <td className="px-4 py-3 font-mono">
                      {log.entity} {log.entity_id ? `(${log.entity_id.slice(0, 8)})` : ""}
                    </td>
                    <td className="px-4 py-3 font-mono text-[11px] text-zinc-600">
                      {JSON.stringify(log.diff || {})}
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
