"use client";

import { useEffect } from "react";
import { SITE_BASE } from "@/lib/constants";

export default function ServiceWorkerRegister() {
  useEffect(() => {
    // A temporary preview must never install a worker or claim production scope.
    if (process.env.NEXT_PUBLIC_PREVIEW_MODE === "1") return;
    if (!("serviceWorker" in navigator)) return;
    // One worker at the site root serves all three language editions.
    navigator.serviceWorker.register(`${SITE_BASE}/sw.js`, { scope: `${SITE_BASE}/` }).catch(() => {});
  }, []);

  return null;
}
