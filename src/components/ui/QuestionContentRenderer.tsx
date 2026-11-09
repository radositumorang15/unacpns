"use client";

import React, { useMemo } from "react";
import katex from "katex";

interface QuestionContentRendererProps {
  content?: string | null;
  className?: string;
  fontSize?: "sm" | "base" | "lg";
}

/**
 * QuestionContentRenderer
 * Komponen cerdas untuk merender konten soal SKD CPNS yang kaya format:
 * 1. KaTeX Rumus Matematika Komprehensif ($...$, $$...$$, \(...\), \[...\], dan raw LaTeX)
 * 2. Markdown Table (| Header 1 | Header 2 | ...) -> Tabel responsif modern dengan dukungan formula
 * 3. Inline SVG Grafik / Figural (<svg>...</svg>) -> Gambar vektor geometri interaktif
 * 4. Teks berformat bold, italic, code, list, dan pembahasan berstruktur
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

// Sanitasi dan normalkan ekspresi matematika sebelum dioper ke KaTeX
function cleanLatexExpression(math: string): string {
  let cleaned = math.trim();
  // Normalkan persen (%) biasa atau \% menjadi \% agar KaTeX tidak menganggapnya komentar baris LaTeX
  cleaned = cleaned.replace(/(\\)?%/g, () => "\\%");
  return cleaned;
}

// Render KaTeX HTML secara aman tanpa throw exception
function renderKatexHtml(math: string, displayMode: boolean): string {
  try {
    return katex.renderToString(cleanLatexExpression(math), {
      displayMode,
      throwOnError: false,
      strict: false,
    });
  } catch {
    return `<span class="katex-fallback">${escapeHtml(math)}</span>`;
  }
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// Deteksi apakah string mengandung perintah LaTeX tanpa tanda pembatas $
function isRawLatex(str: string): boolean {
  const trimmed = str.trim();
  if (
    trimmed.startsWith("$") ||
    trimmed.startsWith("\\(") ||
    trimmed.startsWith("\\[") ||
    trimmed.startsWith("$$")
  ) {
    return false;
  }
  return /\\(frac|sqrt|times|cdot|div|pm|mp|le|ge|ne|approx|sim|infty|sum|prod|int|alpha|beta|gamma|theta|pi|partial|iff|implies|to|left|right|text|vec|overline|underline|mathbf|mathrm|quad)\b/.test(
    trimmed
  );
}

const MATH_AND_MARKDOWN_REGEX =
  /(\$\$[\s\S]*?\$\$|\\\[[\s\S]*?\\\]|\$(?:\\\$|[^\$\n])+?\$|\\\([\s\S]*?\\\)|\*\*.*?\*\*|\*.*?\*|`.*?`)/g;

// Render teks dengan formula matematika KaTeX (display & inline), bold, italic, code
export function renderFormattedText(text: string): React.ReactNode {
  if (!text) return null;

  // Cek apakah seluruh teks adalah raw LaTeX tanpa delimiter (misal di tabel: \frac{2009}{...})
  if (isRawLatex(text)) {
    return (
      <span
        className="inline-block align-middle px-0.5"
        dangerouslySetInnerHTML={{ __html: renderKatexHtml(text, false) }}
      />
    );
  }

  const parts = text.split(MATH_AND_MARKDOWN_REGEX);

  return parts.map((part, idx) => {
    if (!part) return null;

    // 1. Display Math: $$ ... $$ atau \[ ... \]
    if (
      (part.startsWith("$$") && part.endsWith("$$") && part.length >= 4) ||
      (part.startsWith("\\[") && part.endsWith("\\]") && part.length >= 4)
    ) {
      const raw = part.startsWith("$$") ? part.slice(2, -2) : part.slice(2, -2);
      return (
        <span
          key={`dm-${idx}`}
          className="block my-2 py-1 px-3 overflow-x-auto text-center rounded-xl bg-canvas/40"
          dangerouslySetInnerHTML={{ __html: renderKatexHtml(raw, true) }}
        />
      );
    }

    // 2. Inline Math: $ ... $ atau \( ... \)
    if (
      (part.startsWith("$") && part.endsWith("$") && part.length >= 2) ||
      (part.startsWith("\\(") && part.endsWith("\\)") && part.length >= 4)
    ) {
      const raw = part.startsWith("$") ? part.slice(1, -1) : part.slice(2, -2);
      return (
        <span
          key={`im-${idx}`}
          className="inline-block align-middle px-0.5 font-normal"
          dangerouslySetInnerHTML={{ __html: renderKatexHtml(raw, false) }}
        />
      );
    }

    // 3. Bold: **text**
    if (part.startsWith("**") && part.endsWith("**") && part.length >= 4) {
      return (
        <strong key={`b-${idx}`} className="font-extrabold text-ink">
          {renderFormattedText(part.slice(2, -2))}
        </strong>
      );
    }

    // 4. Italic: *text*
    if (
      part.startsWith("*") &&
      part.endsWith("*") &&
      !part.startsWith("**") &&
      part.length >= 2
    ) {
      return (
        <em key={`i-${idx}`} className="italic">
          {renderFormattedText(part.slice(1, -1))}
        </em>
      );
    }

    // 5. Inline Code: `code`
    if (part.startsWith("`") && part.endsWith("`") && part.length >= 2) {
      return (
        <code
          key={`c-${idx}`}
          className="px-1.5 py-0.5 rounded bg-canvas font-mono text-[11px] text-una-orange border border-subtle"
        >
          {part.slice(1, -1)}
        </code>
      );
    }

    // 6. Cek jika part mengandung raw LaTeX
    if (isRawLatex(part)) {
      return (
        <span
          key={`rl-${idx}`}
          className="inline-block align-middle px-0.5"
          dangerouslySetInnerHTML={{ __html: renderKatexHtml(part, false) }}
        />
      );
    }

    return part;
  });
}

// Render Markdown Table menjadi HTML Table dengan Tailwind Styling dan KaTeX Math support
function renderMarkdownTable(lines: string[], key: string) {
  const filtered = lines.filter((l) => l.trim().length > 0);
  if (filtered.length < 2) {
    return (
      <pre key={key} className="whitespace-pre-line">
        {lines.join("\n")}
      </pre>
    );
  }

  const parseRow = (line: string) =>
    line
      .split("|")
      .slice(1, -1)
      .map((cell) => cell.trim());

  const headerCells = parseRow(filtered[0]);
  const isSeparator = (line: string) =>
    /^\|[\s-:]+\|$/.test(line.replace(/\|[\s-:]+/g, "|-"));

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
              <th
                key={idx}
                className="px-4 py-3 border-r border-subtle/50 last:border-r-0 text-center"
              >
                {renderFormattedText(h)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-subtle/70 bg-surface">
          {bodyRows.map((row, rIdx) => (
            <tr
              key={rIdx}
              className={
                rIdx % 2 === 0
                  ? "bg-surface hover:bg-canvas/40"
                  : "bg-canvas/20 hover:bg-canvas/40"
              }
            >
              {row.map((cell, cIdx) => (
                <td
                  key={cIdx}
                  className="px-4 py-3 text-ink/90 font-medium border-r border-subtle/40 last:border-r-0 text-center whitespace-normal"
                >
                  {renderFormattedText(cell)}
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
