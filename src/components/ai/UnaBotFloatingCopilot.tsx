"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Sparkles,
  X,
  Send,
  Loader2,
  Database,
  CheckCircle2,
  Bot,
  Zap,
  ArrowRight,
  ChevronDown,
} from "lucide-react";
import { useUserStore } from "@/store/useUserStore";
import { createClient } from "@/lib/supabase/client";

interface ChatMessage {
  id: string;
  role: "user" | "bot";
  text: string;
  suggestedAction?: {
    type: string;
    label: string;
    payload: any;
  } | null;
}

export function UnaBotFloatingCopilot() {
  const pathname = usePathname();
  const { profile, user, fetchUser } = useUserStore();
  const supabase = createClient();

  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState("");
  const [loading, setLoading] = useState(false);
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Rekomendasi prompt pintar sesuai rute halaman saat ini
  const getContextualPills = () => {
    if (pathname.startsWith("/rencana-belajar")) {
      return [
        "Atur jadwal belajar 30 hari fokus TIU & TWK",
        "Ubah target skor saya jadi 470 di database",
        "Bagaimana membagi waktu bagi pekerja sibuk?",
      ];
    }
    if (pathname.startsWith("/materi")) {
      return [
        "Beri jembatan keledai untuk materi ini",
        "Buatkan 1 soal HOTS serupa dengan pembahasannya",
        "Jelaskan cara eliminasi pilihan dalam 10 detik",
      ];
    }
    if (pathname.startsWith("/tryout")) {
      return [
        "Tips tembus passing grade TKP 166",
        "Strategi urutan pengerjaan CAT terbaik",
        "Berapa skor aman agar lolos 3x formasi?",
      ];
    }
    if (pathname.startsWith("/library")) {
      return [
        "Jelaskan cara kerja pengulangan berkala (SRS)",
        "Bagaimana cara efektif mengingat soal yang salah?",
      ];
    }
    return [
      "Bagaimana strategi belajar efektif CPNS?",
      "Ubah target skor saya jadi 460",
      "Apa saja materi yang paling sering keluar?",
    ];
  };

  const getPageTitle = () => {
    if (pathname.startsWith("/rencana-belajar")) return "Rencana Belajar";
    if (pathname.startsWith("/materi")) return "Bank Materi & Kurikulum";
    if (pathname.startsWith("/tryout")) return "Pusat Tryout CAT";
    if (pathname.startsWith("/library")) return "Koleksi & Bookmark";
    if (pathname.startsWith("/dashboard")) return "Dashboard Belajar";
    return "UnaCPNS";
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      if (messages.length === 0) {
        setMessages([
          {
            id: "init-1",
            role: "bot",
            text: `Halo ${profile?.full_name || "Pejuang NIP"}! 👋 Saya UnaBot Copilot. Kamu sedang berada di halaman **${getPageTitle()}**.\n\nAda yang bisa saya bantu jelaskan atau kamu ingin saya mengatur jadwal & target belajarmu langsung ke database?`,
          },
        ]);
      }
    }
  }, [isOpen, pathname]);

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  // Jangan tampilkan di ruang ujian CAT, welcome, atau admin (WAJIB setelah semua hooks!)
  if (pathname.startsWith("/ujian") || pathname === "/welcome" || pathname.startsWith("/admin")) {
    return null;
  }

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputText).trim();
    if (!text || loading) return;

    const userMsgId = "user-" + Date.now();
    const newMessages: ChatMessage[] = [
      ...messages,
      { id: userMsgId, role: "user", text },
    ];
    setMessages(newMessages);
    setInputText("");
    setLoading(true);

    try {
      const res = await fetch("/api/ai/copilot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          currentRoute: pathname,
          pageContext: {
            profile,
            target_score: profile?.target_score || 450,
            formation: profile?.target_formation || "UMUM",
          },
          chatHistory: newMessages.slice(-6).map((m) => ({
            role: m.role,
            text: m.text,
          })),
        }),
      });

      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          id: "bot-" + Date.now(),
          role: "bot",
          text: data.reply || "Saya sudah menganalisis permintaanmu.",
          suggestedAction: data.suggestedAction || null,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: "bot-" + Date.now(),
          role: "bot",
          text: "Maaf, koneksi AI sedang sibuk. Silakan coba tanyakan kembali!",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // Eksekusi mutasi langsung ke database Supabase
  const handleExecuteAction = async (action: any) => {
    if (!action || !action.payload) return;

    try {
      setActionSuccess("Menyimpan ke database Supabase...");

      if (action.type === "UPDATE_PROFILE_AND_PLAN") {
        const { target_score, target_formation, target_instansi } = action.payload;

        const updateData: any = {};
        if (target_score) updateData.target_score = Number(target_score);
        if (target_formation) updateData.target_formation = target_formation;
        if (target_instansi) updateData.target_instansi = target_instansi;

        // 1. Update ke Supabase database jika user login
        if (user?.id) {
          const { error } = await supabase
            .from("profiles")
            .update(updateData)
            .eq("id", user.id);

          if (error) {
            console.error("Gagal update profile:", error);
          }
        }

        // 2. Refresh local state
        await fetchUser();

        // 3. Simpan jadwal kustom ke localStorage
        if (action.payload) {
          localStorage.setItem("unacpns_custom_plan", JSON.stringify(action.payload));
        }

        import("canvas-confetti")
          .then((m) =>
            m.default({
              particleCount: 80,
              spread: 60,
              origin: { y: 0.6 },
            })
          )
          .catch(() => {});

        setActionSuccess("Berhasil disimpan ke database Supabase! Target diperbarui.");

        setMessages((prev) => [
          ...prev,
          {
            id: "bot-done-" + Date.now(),
            role: "bot",
            text: `✅ **Berhasil Dieksekusi ke Database!**\nTarget skormu sekarang adalah **${action.payload.target_score || target_score}**, formasi **${action.payload.target_formation || target_formation}**, dan jadwal belajarmu telah disesuaikan!`,
          },
        ]);
      }
    } catch (err: any) {
      console.error("Gagal eksekusi:", err);
      setActionSuccess("Gagal menyimpan ke database.");
    } finally {
      setTimeout(() => setActionSuccess(null), 4000);
    }
  };

  return (
    <>
      {/* 1. FLOATING LAUNCHER BUTTON */}
      {!isOpen && (
        <div className="fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-50 flex items-center gap-2">
          <button
            onClick={() => setIsOpen(true)}
            className="group flex items-center gap-2 px-4 py-2.5 rounded-full bg-surface border-2 border-una-orange text-ink shadow-2xl hover:shadow-glow hover:scale-105 active:scale-95 transition-all duration-200"
            aria-label="Buka UnaBot AI Copilot"
          >
            <div className="relative w-7 h-7 shrink-0 animate-3d-float">
              <Image
                src="/assets/3d/unabot-mascot.webp"
                alt="UnaBot AI"
                fill
                className="object-contain"
              />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-[10px] uppercase font-mono font-bold text-una-orange leading-none">
                AI Copilot
              </span>
              <span className="text-xs font-extrabold text-ink leading-tight">
                Tanya UnaBot
              </span>
            </div>
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse ml-0.5" />
          </button>
        </div>
      )}

      {/* 2. COPILOT CHAT DRAWER / WINDOW */}
      {isOpen && (
        <div className="fixed bottom-4 md:bottom-6 right-3 sm:right-6 z-50 w-[94vw] sm:w-[420px] max-h-[85vh] h-[580px] bg-surface rounded-hero shadow-2xl border border-subtle flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 duration-200">
          {/* Header */}
          <div className="p-3.5 sm:p-4 bg-peach/70 border-b border-subtle flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="relative w-8 h-8 shrink-0">
                <Image
                  src="/assets/3d/unabot-mascot.webp"
                  alt="UnaBot AI"
                  fill
                  className="object-contain"
                />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <h3 className="font-extrabold text-xs sm:text-sm text-ink truncate">
                    UnaBot AI Copilot
                  </h3>
                  <span className="px-1.5 py-0.5 rounded-full bg-una-orange text-white text-[9px] font-mono font-bold">
                    PRO
                  </span>
                </div>
                <p className="text-[10px] text-muted truncate">
                  Konteks: <span className="font-semibold text-ink">{getPageTitle()}</span>
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-xl text-muted hover:text-ink hover:bg-subtle transition-colors"
              aria-label="Tutup Copilot"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Prompt Pills Sesuai Halaman */}
          <div className="p-2.5 bg-canvas/80 border-b border-subtle flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0">
            {getContextualPills().map((pill, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(pill)}
                className="px-2.5 py-1 rounded-full bg-surface border border-subtle text-[11px] font-medium text-ink hover:border-una-orange/50 hover:bg-peach/30 whitespace-nowrap transition-all shrink-0"
              >
                {pill}
              </button>
            ))}
          </div>

          {/* Messages Scroll Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[88%] p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed shadow-sm ${
                    msg.role === "user"
                      ? "bg-una-orange text-white rounded-2xl rounded-br-none"
                      : "bg-canvas border border-subtle text-ink rounded-2xl rounded-bl-none font-body"
                  }`}
                >
                  <p className="whitespace-pre-wrap">{msg.text}</p>
                </div>

                {/* Suggested Database Action Card */}
                {msg.suggestedAction && (
                  <div className="w-[88%] mt-2 p-3.5 rounded-card bg-una-orange-soft/90 border border-una-orange/30 text-xs space-y-2 shadow-soft animate-in fade-in">
                    <div className="flex items-center gap-1.5 font-bold text-una-orange">
                      <Database className="w-4 h-4 text-una-orange shrink-0" />
                      <span>Rekomendasi Tindakan Database:</span>
                    </div>
                    <p className="text-ink/90 leading-relaxed text-[11px] font-body">
                      {msg.suggestedAction.label}
                    </p>

                    <button
                      onClick={() => handleExecuteAction(msg.suggestedAction)}
                      className="w-full py-2.5 px-4 rounded-full bg-una-orange hover:bg-una-orange-hover text-white text-xs font-extrabold flex items-center justify-center gap-1.5 shadow-glow transition-all active:scale-95"
                    >
                      <Zap className="w-3.5 h-3.5 fill-current" />
                      <span>Eksekusi ke Database Supabase</span>
                    </button>
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-2 p-3 rounded-2xl bg-canvas border border-subtle text-xs text-muted max-w-[70%]">
                <Loader2 className="w-4 h-4 animate-spin text-una-orange" />
                <span>UnaBot sedang berpikir...</span>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Toast Notifikasi Sukses */}
          {actionSuccess && (
            <div className="p-2 bg-emerald-500 text-white text-xs font-bold text-center flex items-center justify-center gap-1.5 shrink-0 animate-in slide-in-from-top-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>{actionSuccess}</span>
            </div>
          )}

          {/* Input Box */}
          <div className="p-3 bg-surface border-t border-subtle shrink-0">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={`Tanyakan pada UnaBot seputar ${getPageTitle()}...`}
                className="flex-1 h-10 px-3.5 bg-canvas rounded-xl border border-subtle text-xs text-ink placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-una-orange/30"
              />
              <button
                type="submit"
                disabled={loading || !inputText.trim()}
                className="w-10 h-10 rounded-xl bg-una-orange hover:bg-una-orange-hover disabled:opacity-40 text-white flex items-center justify-center shadow-glow transition-all shrink-0"
                aria-label="Kirim Pesan"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

