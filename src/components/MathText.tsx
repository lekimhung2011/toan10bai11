import React from "react";
import katex from "katex";

interface MathTextProps {
  text: string;
  className?: string;
}

/**
 * Ensures any accidental \vec{...} or \vec x is normalized to \overrightarrow{...}
 * so vector arrows render consistently with Vietnamese Grade 10 KNTT notation.
 */
export function normalizeVectorSyntax(input: string): string {
  return input
    .replace(/\\vec\{([^}]+)\}/g, "\\overrightarrow{$1}")
    .replace(/\\vec\s+([A-Za-z0-9]+)/g, "\\overrightarrow{$1}");
}

function renderLatex(latex: string, displayMode: boolean): string {
  const cleaned = normalizeVectorSyntax(latex.trim());
  try {
    return katex.renderToString(cleaned, {
      displayMode,
      throwOnError: false,
      strict: false,
    });
  } catch {
    return cleaned;
  }
}

function renderInlineFormattedText(segment: string, keyPrefix: string): React.ReactNode[] {
  // Support **bold** and `code` inside non-math text segments
  const parts = segment.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={`${keyPrefix}-b-${idx}`} className="font-semibold text-slate-900">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return (
        <code
          key={`${keyPrefix}-c-${idx}`}
          className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[0.9em] text-slate-800"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={`${keyPrefix}-t-${idx}`}>{part}</React.Fragment>;
  });
}

function renderLineWithMath(line: string, lineIndex: number): React.ReactNode {
  // Match $$...$$, \[...\], $...$, or \(...\)
  const tokenRegex = /(\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\$[^$\n]+?\$|\\\([\s\S]+?\\\))/g;
  const parts = line.split(tokenRegex);

  return parts.map((part, idx) => {
    if (!part) return null;

    if (part.startsWith("$$") && part.endsWith("$$")) {
      const html = renderLatex(part.slice(2, -2), true);
      return (
        <span
          key={`l${lineIndex}-d${idx}`}
          className="block my-2 overflow-x-auto"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    }

    if (part.startsWith("\\[") && part.endsWith("\\]")) {
      const html = renderLatex(part.slice(2, -2), true);
      return (
        <span
          key={`l${lineIndex}-b${idx}`}
          className="block my-2 overflow-x-auto"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    }

    if (part.startsWith("$") && part.endsWith("$")) {
      const html = renderLatex(part.slice(1, -1), false);
      return (
        <span
          key={`l${lineIndex}-i${idx}`}
          className="inline-block align-baseline"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    }

    if (part.startsWith("\\(") && part.endsWith("\\)")) {
      const html = renderLatex(part.slice(2, -2), false);
      return (
        <span
          key={`l${lineIndex}-p${idx}`}
          className="inline-block align-baseline"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    }

    return <React.Fragment key={`l${lineIndex}-r${idx}`}>{renderInlineFormattedText(part, `l${lineIndex}-${idx}`)}</React.Fragment>;
  });
}

export const MathText: React.FC<MathTextProps> = ({ text, className = "" }) => {
  if (!text) return null;

  // Split blocks by double newline or single newline while preserving block display formulas
  const lines = text.split("\n");

  return (
    <div className={`space-y-1.5 leading-relaxed ${className}`}>
      {lines.map((line, idx) => {
        const trimmed = line.trim();
        if (!trimmed) {
          return <div key={`sp-${idx}`} className="h-1" />;
        }
        return (
          <div key={`ln-${idx}`} className="break-words">
            {renderLineWithMath(line, idx)}
          </div>
        );
      })}
    </div>
  );
};

interface InlineFormulaProps {
  latex: string;
  displayMode?: boolean;
  className?: string;
}

export const Formula: React.FC<InlineFormulaProps> = ({
  latex,
  displayMode = false,
  className = "",
}) => {
  const html = renderLatex(latex, displayMode);
  return (
    <span
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};
