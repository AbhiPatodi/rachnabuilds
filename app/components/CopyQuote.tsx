"use client";

import { useRef, useState, type ReactNode } from "react";

/** A quote block from page text, shown as a box with a Copy button.
 *  Line breaks inside the quote are kept (CSS white-space: pre-line on its paragraphs). */
export default function CopyQuote({ children }: { children: ReactNode }) {
  const body = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);

  async function copy() {
    const text = body.current?.innerText.trim() ?? "";
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard refused: select the text so the visitor can copy it by hand.
      const sel = window.getSelection();
      if (sel && body.current) {
        const range = document.createRange();
        range.selectNodeContents(body.current);
        sel.removeAllRanges();
        sel.addRange(range);
      }
    }
  }

  return (
    <blockquote className="md-quote">
      <div className="md-quote-body" ref={body}>
        {children}
      </div>
      <button type="button" className="md-quote-copy" onClick={copy}>
        {copied ? "Copied ✓" : "Copy text"}
      </button>
    </blockquote>
  );
}
