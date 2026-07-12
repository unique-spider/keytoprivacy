"use client";

import { useRef, useState } from "react";
import { Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CopyFeedUrl({
  url,
  copyLabel,
  copiedLabel,
}: {
  url: string;
  copyLabel: string;
  copiedLabel: string;
}) {
  const [copied, setCopied] = useState(false);
  const codeRef = useRef<HTMLElement>(null);

  async function copy() {
    // navigator.clipboard only exists in a secure context (HTTPS, or
    // localhost) — undefined otherwise, which would throw on .writeText.
    // Falls back to selecting the text so the user can copy it themselves.
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      return;
    }
    const range = document.createRange();
    if (codeRef.current) {
      range.selectNodeContents(codeRef.current);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
    }
  }

  return (
    <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center">
      <code
        ref={codeRef}
        className="flex-1 truncate rounded-lg border border-border bg-secondary/30 px-3 py-2 text-sm text-foreground/90"
      >
        {url}
      </code>
      <Button variant="outline" onClick={copy} className="shrink-0">
        {copied ? <Check className="mr-1.5 size-4 text-success" /> : <Copy className="mr-1.5 size-4" />}
        {copied ? copiedLabel : copyLabel}
      </Button>
    </div>
  );
}
