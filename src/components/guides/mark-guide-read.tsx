"use client";

import { useEffect } from "react";
import { markGuideRead } from "@/lib/storage";

/** Renders nothing — just records that this guide was opened, once, on
 * mount. Passive by design: "you got here" not "you finished it." */
export function MarkGuideRead({ slug }: { slug: string }) {
  useEffect(() => {
    markGuideRead(slug);
  }, [slug]);

  return null;
}
