"use client";

import Image from "next/image";
import Link from "next/link";
import { FileText, Eye, Lock } from "lucide-react";
import { SubtestType } from "@/types/database";

interface SubjectCardProps {
  id: string;
  subtest: SubtestType | "VIP";
  title: string;
  description: string;
  questionCount?: number;
  viewsCount?: string;
  isLocked?: boolean;
  href?: string;
  actionText?: string;
}

export function SubjectCard({
  subtest,
  title,
  description,
  questionCount = 30,
  viewsCount = "7,2 rb",
  isLocked = false,
  href = "/materi",
  actionText,
}: SubjectCardProps) {
  // Setup colors and 3D icons based on subtest
  const config = {
    TWK: {
      bg: "bg-twk",
      border: "border-[#C8E6C9]",
      text: "text-[#1B5E20]",
      icon: "/assets/3d/icon-3d-twk.webp",
      alt: "TWK Icon",
      defaultBtn: "Mulai latihan",
    },
    TIU: {
      bg: "bg-tiu",
      border: "border-[#BBDEFB]",
      text: "text-[#0D47A1]",
      icon: "/assets/3d/icon-3d-tiu.webp",
      alt: "TIU Icon",
      defaultBtn: "Mulai latihan",
    },
    TKP: {
      bg: "bg-tkp",
      border: "border-[#E1BEE7]",
      text: "text-[#4A148C]",
      icon: "/assets/3d/icon-3d-tkp.webp",
      alt: "TKP Icon",
      defaultBtn: "Mulai latihan",
    },
    VIP: {
      bg: "bg-tryout",
      border: "border-[#FFECB3]",
      text: "text-[#8A4B00]",
      icon: "/assets/3d/icon-3d-tryout-vip.webp",
      alt: "VIP Icon",
      defaultBtn: "Coba gratis",
    },
  }[subtest] || {
    bg: "bg-twk",
    border: "border-[#C8E6C9]",
    text: "text-[#1B5E20]",
    icon: "/assets/3d/icon-3d-twk.webp",
    alt: "Icon",
    defaultBtn: "Mulai",
  };

  const buttonLabel = actionText || config.defaultBtn;

  return (
    <div
      className={`relative rounded-card p-5 card-texture border ${config.bg} ${config.border} shadow-soft transition-all duration-200 hover:-translate-y-1 hover:shadow-md flex flex-col justify-between`}
    >
      <div>
        {/* Top Header: Title & 3D Icon */}
        <div className="flex items-start justify-between gap-3 mb-2">
          <div>
            <span
              className={`inline-block px-2.5 py-0.5 mb-1.5 rounded-full bg-white/70 backdrop-blur-sm text-[11px] font-bold tracking-wider uppercase ${config.text}`}
            >
              {subtest}
            </span>
            <h4 className="font-bold text-base sm:text-lg text-ink leading-tight">
              {title}
            </h4>
          </div>

          <div className="relative w-14 h-14 shrink-0 -mt-1 drop-shadow-[0_8px_12px_rgba(0,0,0,0.08)]">
            <Image
              src={config.icon}
              alt={config.alt}
              fill
              className="object-contain"
            />
          </div>
        </div>

        <p className="text-xs sm:text-sm text-ink/75 line-clamp-2 mb-4 leading-relaxed">
          {description}
        </p>
      </div>

      {/* Footer Info & Button */}
      <div className="flex items-center justify-between pt-3 border-t border-black/5 mt-auto">
        <div className="flex items-center gap-3 text-xs text-ink/65 font-medium">
          <span className="flex items-center gap-1">
            <FileText className="w-3.5 h-3.5" />
            {questionCount} soal
          </span>
          <span className="flex items-center gap-1">
            <Eye className="w-3.5 h-3.5" />
            {viewsCount}
          </span>
        </div>

        {isLocked ? (
          <span className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-zinc-900 text-white font-semibold text-xs shadow-sm">
            <Lock className="w-3 h-3" /> Pro
          </span>
        ) : (
          <Link
            href={href}
            className="px-3.5 py-1.5 rounded-full bg-surface text-ink font-semibold text-xs shadow-soft hover:bg-una-orange hover:text-white transition-all"
          >
            {buttonLabel}
          </Link>
        )}
      </div>
    </div>
  );
}

