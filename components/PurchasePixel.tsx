"use client";

import { useEffect } from "react";

const sent = new Set<string>();

export default function PurchasePixel({ quiz = false }: { quiz?: boolean }) {
  useEffect(() => {

    const controller = new AbortController();
    const { signal } = controller;
    let timer: number;
    async function check(attempt: number) {
      const pixel = (window as Window & { fbq?: (...args: unknown[]) => void }).fbq;
      if (!pixel) {
        if (!signal.aborted && attempt < 30) timer = window.setTimeout(() => check(attempt + 1), 3000);
        return;
      }
      try {
        const response = await fetch("/api/purchase-event" + (quiz ? "?quiz=1" : ""), {
          cache: "no-store", signal,
        });
        if (response.status === 204) return;
        if (response.status === 200) {
          const { eventID, storageKey, value, currency } = await response.json();
          if (!eventID || currency !== "GEL" || !Number.isFinite(value) || value <= 0) return;
          const key = "purchase:" + (storageKey ?? eventID);
          const send = () => {
            if (signal.aborted || sent.has(key)) return;
            try { if (localStorage.getItem(key)) return; } catch {}
            pixel?.("track", "Purchase", { value, currency }, { eventID });
            sent.add(key);
            try { localStorage.setItem(key, "1"); } catch {}
          };
          if (navigator.locks) await navigator.locks.request(key, send);
          else send();
          return;
        }
      } catch { /* Bank callback or network may be delayed. */ }
      if (!signal.aborted && attempt < 30)
        timer = window.setTimeout(() => check(attempt + 1), 3000);
    }
    void check(0);
    return () => { controller.abort(); clearTimeout(timer); };
  }, [quiz]);
  return null;
}
