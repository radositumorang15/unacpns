"use client";

interface StatBoxProps {
  value: string | number;
  label: string;
  bgColor?: string;
  textColor?: string;
}

export function StatBox({
  value,
  label,
  bgColor = "bg-surface",
  textColor = "text-ink",
}: StatBoxProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center p-3.5 sm:p-4 rounded-card ${bgColor} border border-black/5 shadow-soft text-center`}
    >
      <span className={`text-2xl sm:text-3xl font-extrabold font-mono tabular-nums ${textColor}`}>
        {value}
      </span>
      <span className="text-xs text-muted font-medium mt-1 leading-tight line-clamp-1">
        {label}
      </span>
    </div>
  );
}

