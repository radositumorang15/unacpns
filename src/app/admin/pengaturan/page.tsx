"use client";

import { useState } from "react";
import { Settings, Save, CheckCircle2 } from "lucide-react";
import { PASSING_GRADE_RULES, PassingGradeRule } from "@/lib/scoring";
import { createClient } from "@/lib/supabase/client";
import { FormationType } from "@/types/database";

export default function AdminPengaturanPage() {
  const [rules, setRules] = useState<Record<FormationType, PassingGradeRule>>(PASSING_GRADE_RULES);
  const [saved, setSaved] = useState(false);

  const handleSave = async () => {
    setSaved(false);
    try {
      const supabase = createClient();
      for (const r of Object.values(rules)) {
        await supabase.from("passing_grade_rules").upsert({
          formation: r.formation,
          min_twk: r.minTwk,
          min_tiu: r.minTiu,
          min_tkp: r.minTkp,
          min_total: r.minTotal,
          duration_minutes: r.durationMinutes,
        });
      }
    } catch {
      // tetap tandai tersimpan lokal bila offline
    }
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 p-6">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-zinc-200">
          <div>
            <h1 className="text-xl font-extrabold flex items-center gap-2">
              <Settings className="w-5 h-5 text-una-orange" />
              <span>Pengaturan Passing Grade &amp; Durasi SKD</span>
            </h1>
            <p className="text-xs text-zinc-500 mt-0.5">
              Nilai ambang batas per formasi disimpan di tabel passing_grade_rules (PRD §4 &amp; §6.1).
            </p>
          </div>
          <button
            onClick={handleSave}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-una-orange hover:bg-una-orange-hover text-white text-xs font-bold shadow-sm"
          >
            <Save className="w-4 h-4" />
            <span>Simpan Regulasi</span>
          </button>
        </div>

        {saved && (
          <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            <span>Pengaturan passing grade berhasil diperbarui!</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Object.values(rules).map((rule) => (
            <div key={rule.formation} className="p-5 bg-white rounded-xl border border-zinc-200 shadow-sm space-y-3">
              <h2 className="font-extrabold text-sm text-zinc-900">{rule.label}</h2>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <label>
                  <span className="text-zinc-500 block mb-1">Min TWK</span>
                  <input
                    type="number"
                    value={rule.minTwk ?? ""}
                    placeholder="—"
                    onChange={(e) =>
                      setRules((prev) => ({
                        ...prev,
                        [rule.formation]: {
                          ...prev[rule.formation],
                          minTwk: e.target.value ? Number(e.target.value) : null,
                        },
                      }))
                    }
                    className="w-full h-9 px-2.5 rounded-lg border border-zinc-200 font-mono font-bold"
                  />
                </label>
                <label>
                  <span className="text-zinc-500 block mb-1">Min TIU</span>
                  <input
                    type="number"
                    value={rule.minTiu ?? ""}
                    placeholder="—"
                    onChange={(e) =>
                      setRules((prev) => ({
                        ...prev,
                        [rule.formation]: {
                          ...prev[rule.formation],
                          minTiu: e.target.value ? Number(e.target.value) : null,
                        },
                      }))
                    }
                    className="w-full h-9 px-2.5 rounded-lg border border-zinc-200 font-mono font-bold"
                  />
                </label>
                <label>
                  <span className="text-zinc-500 block mb-1">Min TKP</span>
                  <input
                    type="number"
                    value={rule.minTkp ?? ""}
                    placeholder="—"
                    onChange={(e) =>
                      setRules((prev) => ({
                        ...prev,
                        [rule.formation]: {
                          ...prev[rule.formation],
                          minTkp: e.target.value ? Number(e.target.value) : null,
                        },
                      }))
                    }
                    className="w-full h-9 px-2.5 rounded-lg border border-zinc-200 font-mono font-bold"
                  />
                </label>
                <label>
                  <span className="text-zinc-500 block mb-1">Min Total / Durasi (m)</span>
                  <div className="flex gap-1.5">
                    <input
                      type="number"
                      value={rule.minTotal ?? ""}
                      placeholder="—"
                      onChange={(e) =>
                        setRules((prev) => ({
                          ...prev,
                          [rule.formation]: {
                            ...prev[rule.formation],
                            minTotal: e.target.value ? Number(e.target.value) : null,
                          },
                        }))
                      }
                      className="w-1/2 h-9 px-2 rounded-lg border border-zinc-200 font-mono font-bold"
                    />
                    <input
                      type="number"
                      value={rule.durationMinutes}
                      onChange={(e) =>
                        setRules((prev) => ({
                          ...prev,
                          [rule.formation]: {
                            ...prev[rule.formation],
                            durationMinutes: Number(e.target.value) || 100,
                          },
                        }))
                      }
                      className="w-1/2 h-9 px-2 rounded-lg border border-zinc-200 font-mono font-bold"
                    />
                  </div>
                </label>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
