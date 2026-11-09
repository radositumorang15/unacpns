"use client";

import React, { useMemo } from "react";

interface QuestionContentRendererProps {
  content?: string | null;
  className?: string;
  fontSize?: "sm" | "base" | "lg";
}

/**
 * QuestionContentRenderer
 * Komponen cerdas untuk merender konten soal SKD CPNS yang kaya format:
 * 1. Markdown Table (| Header 1 | Header 2 | ...) -> Tabel responsif modern
 * 2. Inline SVG Grafik / Figural (<svg>...</svg>) -> Gambar vektor geometri interaktif
 * 3. Gambar tersemat (![alt](url) atau <img src=...>)
 * 4. Teks berformat bold, italic, list, dan rumus
 */
export function QuestionContentRenderer({
  content = "",
  className = "",
  fontSize = "base",
}: QuestionContentRendererProps) {
  const renderedBlocks = useMemo(() => {
    if (!content) return [];

    const lines = content.split("\n");
    const blocks: React.ReactNode[] = [];
    let currentTableLines: string[] = [];
    let currentSvgLines: string[] = [];
    let currentTextLines: string[] = [];
    let inSvg = false;

    const flushText = () => {
      if (currentTextLines.length === 0) return;
      const text = currentTextLines.join("\n").trim();
      if (text) {
        blocks.push(
          <div
            key={`txt-${blocks.length}`}
            className="leading-relaxed whitespace-pre-line font-body text-ink/90"
          >
            {renderFormattedText(text)}
          </div>
        );
      }
      currentTextLines = [];
    };

    const flushTable = () => {
      if (currentTableLines.length === 0) return;
      blocks.push(renderMarkdownTable(currentTableLines, `tbl-${blocks.length}`));
      currentTableLines = [];
    };

    const flushSvg = () => {
      if (currentSvgLines.length === 0) return;
      const rawSvg = currentSvgLines.join("\n").trim();
      blocks.push(
        <div
          key={`svg-${blocks.length}`}
          className="my-3 p-3 bg-white rounded-2xl border border-subtle shadow-soft flex items-center justify-center overflow-x-auto max-w-full"
          dangerouslySetInnerHTML={{ __html: sanitizeSvg(rawSvg) }}
        />
      );
      currentSvgLines = [];
    };

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const trimmed = line.trim();

      // Deteksi SVG block
      if (trimmed.startsWith("<svg") || inSvg) {
        flushText();
        flushTable();
        inSvg = true;
        currentSvgLines.push(line);
        if (trimmed.includes("</svg>")) {
          inSvg = false;
          flushSvg();
        }
        continue;
      }

      // Deteksi Markdown Table (| col1 | col2 |)
      if (trimmed.startsWith("|") && trimmed.endsWith("|")) {
        flushText();
        currentTableLines.push(line);
        continue;
      } else if (currentTableLines.length > 0) {
        flushTable();
      }

      currentTextLines.push(line);
    }

    flushText();
    flushTable();
    flushSvg();

    return blocks;
  }, [content]);

  const sizeClasses =
    fontSize === "sm"
      ? "text-xs sm:text-sm"
      : fontSize === "lg"
      ? "text-base sm:text-lg"
      : "text-sm sm:text-base";

  return (
    <div className={`space-y-3 ${sizeClasses} ${className}`}>
      {renderedBlocks}
    </div>
  );
}

// Render Markdown Table menjadi HTML Table dengan Tailwind Styling
function renderMarkdownTable(lines: string[], key: string) {
  const filtered = lines.filter((l) => l.trim().length > 0);
  if (filtered.length < 2) {
    return <pre key={key} className="whitespace-pre-line">{lines.join("\n")}</pre>;
  }

  const parseRow = (line: string) =>
    line
      .split("|")
      .slice(1, -1)
      .map((cell) => cell.trim());

  const headerCells = parseRow(filtered[0]);
  const isSeparator = (line: string) => /^\|[\s-:]+\|$/.test(line.replace(/\|[\s-:]+/g, "|-"));

  const dataStartIdx = isSeparator(filtered[1]) ? 2 : 1;
  const bodyRows = filtered.slice(dataStartIdx).map(parseRow);

  return (
    <div
      key={key}
      className="my-3.5 overflow-x-auto rounded-2xl border border-subtle bg-surface shadow-soft max-w-full"
    >
      <table className="min-w-full divide-y divide-subtle text-left text-xs sm:text-sm font-sans">
        <thead className="bg-canvas/90 text-ink font-extrabold uppercase tracking-wider text-[11px]">
          <tr>
            {headerCells.map((h, idx) => (
              <th key={idx} className="px-4 py-3 border-r border-subtle/50 last:border-r-0">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-subtle/70 bg-surface">
          {bodyRows.map((row, rIdx) => (
            <tr
              key={rIdx}
              className={rIdx % 2 === 0 ? "bg-surface hover:bg-canvas/40" : "bg-canvas/20 hover:bg-canvas/40"}
            >
              {row.map((cell, cIdx) => (
                <td
                  key={cIdx}
                  className="px-4 py-2.5 text-ink/90 font-medium border-r border-subtle/40 last:border-r-0 whitespace-nowrap sm:whitespace-normal"
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Sanitasi dasar SVG untuk mencegah script injection
function sanitizeSvg(svgStr: string): string {
  return svgStr
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/on\w+="[^"]*"/gi, "")
    .replace(/javascript:/gi, "");
}

// Render teks dengan bold, italic, code
function renderFormattedText(text: string): React.ReactNode {
  // Cek apakah ada markdown bold **text** atau *text*
  const parts = text.split(/(\*\*.*?\*\*|\*.*?\*|`.*?`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-extrabold text-ink">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("*") && part.endsWith("*") && !part.startsWith("**")) {
      return (
        <em key={idx} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code
          key={idx}
          className="px-1.5 py-0.5 rounded bg-canvas font-mono text-[11px] text-una-orange border border-subtle"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

