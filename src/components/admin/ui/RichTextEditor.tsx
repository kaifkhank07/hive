"use client";

import React, { useMemo, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import "react-quill-new/dist/quill.snow.css";
import "./RichTextEditor.css";
import { isQuillEmpty, stripHtml } from "@/lib/html-utils";

export { isQuillEmpty, stripHtml };

export interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  error?: boolean;
  className?: string;
  minHeight?: string;
}

const emptySubscribe = () => () => {};

const ReactQuill = dynamic(() => import("react-quill-new"), {
  ssr: false,
  loading: () => (
    <div
      className="w-full flex flex-col justify-center items-center p-6 text-slate-400 bg-slate-50/40 rounded-xl"
      style={{ minHeight: "200px" }}
    >
      <div className="w-5 h-5 border-2 border-amber-500 border-t-transparent rounded-full animate-spin mb-2" />
      <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
        Loading editor…
      </span>
    </div>
  ),
});

export default function RichTextEditor({
  value,
  onChange,
  placeholder = "Write your content here…",
  disabled = false,
  error = false,
  className = "",
  minHeight = "220px",
}: RichTextEditorProps) {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const modules = useMemo(
    () => ({
      toolbar: [
        [{ header: [1, 2, 3, 4, false] }],
        ["bold", "italic", "underline", "strike"],
        [{ list: "ordered" }, { list: "bullet" }],
        ["blockquote"],
        ["link"],
        ["clean"],
      ],
    }),
    []
  );

  const formats = useMemo(
    () => [
      "header",
      "bold",
      "italic",
      "underline",
      "strike",
      "list",
      "blockquote",
      "link",
    ],
    []
  );

  return (
    <div
      className={`hive-rich-editor rounded-xl border bg-white overflow-hidden transition-all ${
        error ? "border-rose-400" : "border-slate-200 focus-within:border-slate-400"
      } ${className}`}
      style={{ ["--editor-min-height" as string]: minHeight }}
    >
      {mounted ? (
        <ReactQuill
          theme="snow"
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          readOnly={disabled}
          modules={modules}
          formats={formats}
        />
      ) : (
        <div
          className="w-full p-4 text-xs text-slate-400"
          style={{ minHeight }}
        >
          Loading editor…
        </div>
      )}
    </div>
  );
}
