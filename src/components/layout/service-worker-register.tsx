"use client";

import { useEffect } from "react";

/** Registers the offline service worker once the page has settled — kept
 * out of the critical render path since it's a progressive enhancement,
 * not something any page depends on to function. */
export function ServiceWorkerRegister() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    const register = () => {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // Offline support is a bonus, not a requirement — fail silently
        // rather than surface a console error a visitor can't act on.
      });
    };
    if (document.readyState === "complete") {
      register();
    } else {
      window.addEventListener("load", register);
      return () => window.removeEventListener("load", register);
    }
  }, []);

  return null;
}
