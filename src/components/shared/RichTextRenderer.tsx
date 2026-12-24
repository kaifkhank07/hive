"use client";

import React from "react";
import { isHtmlContent } from "@/lib/html-utils";

export interface RichTextRendererProps {
  content?: string | null;
  className?: string;
  fallback?: string;
}

function sanitizeRichHtml(html: string): string {
  if (!html) return "";

  let clean = html
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "")
    .replace(/\son\w+="[^"]*"/gi, "")
    .replace(/\son\w+='[^']*'/gi, "")
    .replace(/javascript:[^"']*/gi, "#");

  clean = clean.replace(/<a\s+([^>]*?)>/gi, (_match, attrs: string) => {
    let newAttrs = attrs;
    if (!/target=/i.test(newAttrs)) {
      newAttrs += ' target="_blank"';
    }
    if (!/rel=/i.test(newAttrs)) {
      newAttrs += ' rel="noopener noreferrer"';
    } else {
      newAttrs = newAttrs.replace(/rel="([^"]*)"/i, 'rel="noopener noreferrer $1"');
    }
    return `<a ${newAttrs.trim()}>`;
  });

  return clean;
}

export default function RichTextRenderer({
  content,
  className = "",
  fallback = "",
}: RichTextRendererProps) {
  const raw = (content ?? "")
    .replace(/\u00a0/g, " ")
    .replace(/&nbsp;/gi, " ")
    .trim() || fallback;
  if (!raw) return null;

  if (isHtmlContent(raw)) {
    const cleanHtml = sanitizeRichHtml(raw);
    return (
      <div
        className={`prose prose-sm max-w-full min-w-0 break-words [overflow-wrap:anywhere] text-slate-700 [&_*]:max-w-full [&_*]:break-words [&_*]:[overflow-wrap:anywhere] ${className}`}
        dangerouslySetInnerHTML={{ __html: cleanHtml }}
      />
    );
  }

  return (
    <div
      className={`space-y-3 max-w-full min-w-0 break-words [overflow-wrap:anywhere] text-slate-700 ${className}`}
    >
      {raw
        .split(/\n{2,}/)
        .map((p) => p.trim())
        .filter(Boolean)
        .map((p, idx) => (
          <p key={idx} className="whitespace-pre-line leading-relaxed">
            {p}
          </p>
        ))}
    </div>
  );
}
