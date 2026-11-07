"use client";

import React from "react";
import { VisualSpec, VisualPanel, VisualElement } from "@/types/curriculum";

interface VisualRendererProps {
  spec: VisualSpec;
  selectedOption?: string | null;
  onSelectOption?: (key: string) => void;
  showLabels?: boolean;
  className?: string;
  size?: number;
}

// Menghitung koordinat sudut segi-n beraturan
function polyPoints(
  n: number,
  r: number,
  cx: number,
  cy: number,
  rotDeg: number,
  flipH = false,
  flipV = false
): [number, number][] {
  const pts: [number, number][] = [];
  for (let k = 0; k < n; k++) {
    const a = ((rotDeg - 90 + (360 / n) * k) * Math.PI) / 180;
    let x = r * Math.cos(a);
    let y = r * Math.sin(a);
    if (flipH) x = -x;
    if (flipV) y = -y;
    pts.push([cx + x, cy + y]);
  }
  return pts;
}

// Render satu elemen grafis geometris
function renderElement(el: VisualElement, key: string | number) {
  const cx = el.cx ?? 60;
  const cy = el.cy ?? 60;
  const rot = el.rot ?? 0;

  if (el.type === "poly" && el.n) {
    const pts = polyPoints(el.n, el.r ?? 38, cx, cy, rot, el.flipH, el.flipV);
    const pointsStr = pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");

    const fillColor =
      el.fill === "ink"
        ? "currentColor"
        : el.fill === "paper"
        ? "var(--surface, #FFFFFF)"
        : el.fill || "none";

    return (
      <g key={key}>
        <polygon
          points={pointsStr}
          fill={fillColor}
          stroke={el.stroke || "currentColor"}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Render single marker or array of markers */}
        {el.marker && pts[el.marker.vertex] && (
          <circle
            cx={pts[el.marker.vertex][0]}
            cy={pts[el.marker.vertex][1]}
            r={el.marker.r ?? 5}
            fill={el.marker.fill || "currentColor"}
          />
        )}
        {el.markers &&
          el.markers.map((m, mIdx) => {
            const pt = pts[m.vertex];
            if (!pt) return null;
            return (
              <circle
                key={`m-${mIdx}`}
                cx={pt[0]}
                cy={pt[1]}
                r={m.r ?? 5}
                fill={m.fill || "currentColor"}
              />
            );
          })}
      </g>
    );
  }

  if (el.type === "circle") {
    const fillColor =
      el.fill === "ink"
        ? "currentColor"
        : el.fill === "paper"
        ? "var(--surface, #FFFFFF)"
        : el.fill || "none";

    return (
      <circle
        key={key}
        cx={cx}
        cy={cy}
        r={el.r ?? 38}
        fill={fillColor}
        stroke={el.stroke || "currentColor"}
        strokeWidth="2.5"
      />
    );
  }

  if (el.type === "dot") {
    const POS: Record<string, [number, number]> = {
      TL: [30, 30],
      TR: [90, 30],
      BR: [90, 90],
      BL: [30, 90],
      C: [60, 60],
    };
    const [x, y] = el.pos && POS[el.pos] ? POS[el.pos] : [el.cx ?? 60, el.cy ?? 60];
    const fillColor =
      el.fill === "paper" ? "var(--surface, #FFFFFF)" : el.fill || "currentColor";

    return (
      <circle
        key={key}
        cx={x}
        cy={y}
        r={el.r ?? 6}
        fill={fillColor}
        stroke={el.fill === "paper" ? "currentColor" : "none"}
        strokeWidth="1.5"
      />
    );
  }

  if (el.type === "line") {
    return (
      <line
        key={key}
        x1={el.x1 ?? 0}
        y1={el.y1 ?? 0}
        x2={el.x2 ?? 120}
        y2={el.y2 ?? 120}
        stroke={el.stroke || "currentColor"}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    );
  }

  return null;
}

// Komponen Panel Tunggal (SVG Viewbox 120x120)
export function PanelSVG({
  panel,
  size = 110,
  label,
  isSelected = false,
  onClick,
}: {
  panel: VisualPanel;
  size?: number;
  label?: string;
  isSelected?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={!onClick}
      className={`relative flex flex-col items-center justify-center p-2 rounded-xl transition-all duration-200 ${
        onClick ? "cursor-pointer hover:border-una-orange hover:shadow-md" : "cursor-default"
      } ${
        isSelected
          ? "border-2 border-una-orange bg-una-orange/10 shadow-glow"
          : "border border-subtle bg-surface"
      }`}
      style={{ width: size + 20, height: size + (label ? 40 : 20) }}
      aria-label={label ? `Pilihan ${label}` : "Panel Soal Figural"}
    >
      <svg
        viewBox="0 0 120 120"
        width={size}
        height={size}
        className="text-ink drop-shadow-sm select-none"
      >
        {panel.elements.map((el, i) => renderElement(el, i))}
      </svg>
      {label && (
        <span
          className={`mt-1 font-mono font-extrabold text-xs px-2 py-0.5 rounded-full ${
            isSelected
              ? "bg-una-orange text-white"
              : "bg-subtle text-muted group-hover:text-ink"
          }`}
        >
          {label}
        </span>
      )}
    </button>
  );
}

// Renderer Utama Soal Bergambar (Figural Analogi, Ketidaksamaan, Serial, Matrix 3x3)
export function VisualRenderer({
  spec,
  selectedOption,
  onSelectOption,
  showLabels = true,
  className = "",
  size = 100,
}: VisualRendererProps) {
  if (!spec) return null;

  // 1. Kasus Jaring-jaring Kubus (Net Cube 3D Renderer)
  if (spec.engine === "net_cube" && spec.net) {
    return (
      <div className={`flex flex-col items-center gap-4 ${className}`}>
        <div className="grid grid-cols-4 gap-1 p-3 bg-surface rounded-2xl border border-subtle shadow-soft">
          {spec.net.layout.map((row, rIdx) =>
            row.map((cell, cIdx) => (
              <div
                key={`${rIdx}-${cIdx}`}
                className={`w-12 h-12 flex items-center justify-center font-bold text-lg rounded-lg border ${
                  cell
                    ? "bg-peach border-una-orange/40 text-una-orange shadow-sm font-mono"
                    : "border-transparent bg-transparent"
                }`}
              >
                {cell ? spec.net?.faces[cell] || cell : ""}
              </div>
            ))
          )}
        </div>
        <p className="text-[11px] text-muted text-center max-w-xs">
          💡 Dua sisi yang terpisah tepat 1 kotak pada jaring-jaring akan saling berhadapan saat dilipat.
        </p>
      </div>
    );
  }

  // 2. Kasus Matrix 3x3 (Pola Figural 9 Kotak - Field Report Terkini)
  if (spec.engine === "matrix_3x3" && spec.prompt_panels) {
    return (
      <div className={`space-y-4 ${className}`}>
        <div className="p-3 bg-surface rounded-2xl border border-subtle shadow-soft inline-block">
          <div className="grid grid-cols-3 gap-2">
            {spec.prompt_panels.map((p, idx) => (
              <div key={idx} className="relative">
                <PanelSVG panel={p} size={size * 0.85} label={p.id} />
              </div>
            ))}
            {/* Kotak ke-9 bertanda tanya */}
            <div
              className="flex items-center justify-center border-2 border-dashed border-una-orange rounded-xl bg-peach/40 font-mono font-extrabold text-2xl text-una-orange"
              style={{ width: size * 0.85 + 20, height: size * 0.85 + 20 }}
            >
              ?
            </div>
          </div>
        </div>

        {/* Pilihan Jawaban Matrix */}
        {spec.option_panels && (
          <div>
            <span className="text-xs font-bold text-muted block mb-2">
              Pilih gambar untuk melengkapi tanda tanya (?):
            </span>
            <div className="flex flex-wrap items-center gap-3">
              {spec.option_panels.map((opt) => (
                <PanelSVG
                  key={opt.key}
                  panel={opt}
                  size={size * 0.8}
                  label={opt.key}
                  isSelected={selectedOption === opt.key}
                  onClick={() => onSelectOption && opt.key && onSelectOption(opt.key)}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  // 3. Standar: Analogi Gambar, Serial, dan Ketidaksamaan
  return (
    <div className={`space-y-4 ${className}`}>
      {/* Panel Soal / Urutan / Pertanyaan */}
      {spec.prompt_panels && spec.prompt_panels.length > 0 && (
        <div className="flex flex-wrap items-center gap-3 p-3 bg-subtle/40 rounded-2xl border border-subtle">
          {spec.prompt_panels.map((panel, idx) => (
            <React.Fragment key={idx}>
              <PanelSVG
                panel={panel}
                size={size}
                label={showLabels ? panel.id : undefined}
              />
              {idx < (spec.prompt_panels?.length || 0) - 1 && (
                <span className="text-muted font-bold text-base">➔</span>
              )}
            </React.Fragment>
          ))}
          <span className="text-muted font-bold text-base">➔</span>
          <div
            className="flex items-center justify-center border-2 border-dashed border-una-orange rounded-xl bg-peach/50 font-mono font-extrabold text-xl text-una-orange"
            style={{ width: size + 20, height: size + 20 }}
          >
            ?
          </div>
        </div>
      )}

      {/* Pilihan Jawaban A, B, C, D, E */}
      {spec.option_panels && spec.option_panels.length > 0 && (
        <div className="space-y-1.5">
          <span className="text-xs font-bold text-muted block">Pilihan Jawaban:</span>
          <div className="flex flex-wrap items-center gap-3">
            {spec.option_panels.map((opt) => (
              <PanelSVG
                key={opt.key}
                panel={opt}
                size={size}
                label={opt.key}
                isSelected={selectedOption === opt.key}
                onClick={() => onSelectOption && opt.key && onSelectOption(opt.key)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

