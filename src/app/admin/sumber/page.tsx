"use client";

import { useState } from "react";
import { Database, Upload, CheckCircle2, ShieldCheck } from "lucide-react";

interface SourceDoc {
  id: string;
  title: string;
  kind: string;
  license: string;
  chunks: number;
  status: string;
}

export default function AdminSumberPage() {
  const [sources, setSources] = useState<SourceDoc[]>([
    {
      id: "src-1",
      title: "UUD Negara Republik Indonesia Tahun 1945 (Amandemen I–IV)",
      kind: "Regulasi",
      license: "Domain Publik",
      chunks: 142,
      status: "Terindeks",
    },
    {
      id: "src-2",
      title: "KepmenPAN-RB No. 321 Tahun 2024 tentang Nilai Ambang Batas SKD",
      kind: "Regulasi",
      license: "Domain Publik",
      chunks: 38,
      status: "Terindeks",
    },
    {
      id: "src-3",
      title: "UU No. 20 Tahun 2023 tentang Aparatur Sipil Negara (ASN)",
      kind: "Undang-Undang",
      license: "Domain Publik",
      chunks: 96,
      status: "Terindeks",
    },
  ]);

  const [title, setTitle] = useState("");
  const [kind, setKind] = useState("Regulasi");
  const [license, setLicense] = useState("Domain Publik");
  const [confirmed, setConfirmed] = useState(false);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !confirmed) return;
    setSources((prev) => [
      {
        id: `src-${Date.now()}`,
        title: title.trim(),
        kind,
        license,
        chunks: 24,
        status: "Siap Embedding",
      },
      ...prev,
    ]);
    setTitle("");
    setConfirmed(false);
  };

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="pb-4 border-b border-zinc-200">
          <h1 className="text-xl font-extrabold flex items-center gap-2">
            <Database className="w-5 h-5 text-una-orange" />
            <span>Basis Pengetahuan &amp; Sumber Referensi (RAG)</span>
          </h1>
          <p className="text-xs text-zinc-500 mt-0.5">
            Dokumen resmi yang menjadi rujukan generator materi dan UnaBot AI (PRD §17.6 &amp; §17.9).
          </p>
        </div>

        <form onSubmit={handleAdd} className="bg-white rounded-xl border border-zinc-200 p-5 shadow-sm space-y-4">
          <h2 className="text-xs font-extrabold uppercase text-zinc-500">Tambah Dokumen Sumber</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Judul dokumen (misal: SE MenPAN-RB Terbaru)"
              className="h-10 px-3 rounded-lg border border-zinc-200 text-xs"
            />
            <select
              value={kind}
              onChange={(e) => setKind(e.target.value)}
              className="h-10 px-3 rounded-lg border border-zinc-200 text-xs font-semibold"
            >
              <option>Regulasi</option>
              <option>Undang-Undang</option>
              <option>Kisi-kisi Resmi BKN</option>
              <option>Buku Berlisensi</option>
            </select>
            <input
              type="text"
              value={license}
              onChange={(e) => setLicense(e.target.value)}
              placeholder="Lisensi / Hak Cipta"
              className="h-10 px-3 rounded-lg border border-zinc-200 text-xs"
            />
          </div>

          <label className="flex items-center gap-2 text-xs text-zinc-700 cursor-pointer">
            <input
              type="checkbox"
              checked={confirmed}
              onChange={(e) => setConfirmed(e.target.checked)}
              className="accent-una-orange"
            />
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Saya berhak menggunakan dokumen ini dan tidak melanggar hak cipta.</span>
          </label>

          <button
            type="submit"
            disabled={!confirmed || !title.trim()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-una-orange hover:bg-una-orange-hover text-white text-xs font-bold disabled:opacity-40"
          >
            <Upload className="w-4 h-4" />
            <span>Simpan &amp; Indeks Dokumen</span>
          </button>
        </form>

        <div className="bg-white rounded-xl border border-zinc-200 shadow-sm overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-zinc-100/80 text-zinc-600 uppercase text-[11px] font-bold">
              <tr>
                <th className="px-4 py-3">Judul Dokumen</th>
                <th className="px-4 py-3">Jenis</th>
                <th className="px-4 py-3">Lisensi</th>
                <th className="px-4 py-3">Potongan</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200">
              {sources.map((s) => (
                <tr key={s.id} className="hover:bg-zinc-50">
                  <td className="px-4 py-3 font-bold text-zinc-900">{s.title}</td>
                  <td className="px-4 py-3">{s.kind}</td>
                  <td className="px-4 py-3 text-zinc-600">{s.license}</td>
                  <td className="px-4 py-3 font-mono">{s.chunks} chunks</td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                      <CheckCircle2 className="w-3 h-3" /> {s.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
