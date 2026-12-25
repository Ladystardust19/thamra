"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { X } from "lucide-react";
import MessengerLink from "./MessengerLink";
import { NANO_OFFER_PRICE } from "@/lib/products";

const title = "გაიაქტიურე 25% ფასდაკლება";

export default function MonthlyOffer({ onUnlock }: { onUnlock: (active: boolean) => void }) {
  const offer = useRef<HTMLDialogElement>(null);
  const start = useRef("");
  const [eligible, setEligible] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [expiresAt, setExpiresAt] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const clock = Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    let timeout: number;
    let observer: IntersectionObserver | undefined;
    let shown = false;
    function show() {
      if (signal.aborted || shown || document.hidden || !start.current) return;
      const section = document.querySelector("#nano-bundles fieldset");
      const rect = section?.getBoundingClientRect();
      if (!rect || rect.top >= window.innerHeight - 24 || rect.bottom <= 0) return;
      if (document.querySelector('dialog[open], [role="dialog"], textarea:focus, input:not([type="radio"]):focus')) {
        clearTimeout(timeout);
        timeout = window.setTimeout(show, 500);
        return;
      }
      const dialog = offer.current;
      if (!dialog || !dialog.isConnected) { timeout = window.setTimeout(show, 250); return; }
      try {
        if (!dialog.open) dialog.showModal();
      } catch { timeout = window.setTimeout(show, 250); return; }
      shown = true;
      observer?.disconnect();
      setEligible(true);
    }
    function watchPrices() {
      const section = document.querySelector("#nano-bundles fieldset");
      if (section && window.IntersectionObserver) {
        observer = new IntersectionObserver(() => show(), { threshold: 0 });
        observer.observe(section);
      }
      window.addEventListener("scroll", show, { passive: true, signal });
      document.addEventListener("visibilitychange", show, { signal });
      show();
      window.requestAnimationFrame(show);
    }
    async function init() {
      try {
        const res = await fetch("/api/nano-offer", { method: "POST", signal });
        if (!res.ok) throw new Error();
        const data = await res.json();
        if (signal.aborted) return;
        if (data.active) {
          setExpiresAt(data.expiresAt);
          onUnlock(true);
        } else {
          start.current = data.start;
          watchPrices();
        }
      } catch {
        if (!signal.aborted) timeout = window.setTimeout(init, 5000);
      }
    }
    let opening = false;
    async function reopen() {
      if (opening || offer.current?.open || signal.aborted) return;
      opening = true;
      try {
        const res = await fetch("/api/nano-offer", { method: "POST", signal });
        if (!res.ok) throw new Error();
        const data = await res.json();
        if (signal.aborted) return;
        if (data.active) {
          setExpiresAt(data.expiresAt);
          onUnlock(true);
          return;
        }
        start.current = data.start;
        setError("");
        const dialog = offer.current;
        if (dialog && !dialog.open) dialog.showModal();
        shown = true;
        observer?.disconnect();
        setEligible(true);
      } catch {
        if (!signal.aborted) {
          setError("გთხოვ, ხელახლა სცადე.");
          if (offer.current && !offer.current.open) offer.current.showModal();
        }
      } finally { opening = false; }
    }
    window.addEventListener("thamra-monthly-offer", reopen, { signal });
    const checkScroll = () => setScrolled(window.scrollY > 80);
    checkScroll();
    window.addEventListener("scroll", checkScroll, { passive: true, signal });
    window.addEventListener("pageshow", e => { if (e.persisted) window.location.reload(); }, { signal });
    void init();
    return () => { controller.abort(); observer?.disconnect(); clearTimeout(timeout); };
  }, [onUnlock]);

  useEffect(() => {
    if (!expiresAt) return;
    function tick() {
      const left = Math.max(0, Math.ceil((expiresAt - Date.now()) / 1000));
      setSeconds(left);
      if (!left) { setExpiresAt(0); setEligible(false); onUnlock(false); }
    }
    tick();
    const interval = window.setInterval(tick, 1000);
    document.addEventListener("visibilitychange", tick);
    return () => { clearInterval(interval); document.removeEventListener("visibilitychange", tick); };
  }, [expiresAt, onUnlock]);

  async function activate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/nano-offer?claim", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ start: start.current }),
      });
      if (!res.ok) {
        setError(res.status === 403 ? "განაახლე გვერდი შეთავაზების მისაღებად." : "გთხოვ, ხელახლა სცადე.");
        return;
      }
      const data = await res.json();
      setExpiresAt(data.expiresAt);
      onUnlock(true);
      offer.current?.close();
    } catch { setError("შეამოწმე ინტერნეტკავშირი და ხელახლა სცადე."); }
    finally { setBusy(false); }
  }

  const panel = "m-auto w-[calc(100%-2rem)] max-h-[90dvh] max-w-sm overflow-y-auto rounded-3xl bg-cream p-6 text-oxblood shadow-xl backdrop:bg-black/45";
  const close = "absolute right-2 top-2 grid size-11 place-items-center rounded-full";
  return <>
    <div className="pointer-events-none fixed inset-x-3 bottom-[calc(12px+env(safe-area-inset-bottom))] z-40 flex flex-wrap items-end justify-between gap-2">
      <div className="pointer-events-auto">
        {expiresAt > 0 ? <a href="/checkout?plan=nano-collagen" className="block rounded-2xl bg-oxblood px-3 py-2 text-sm text-cream shadow">
          <strong>შეუკვეთე {NANO_OFFER_PRICE} ₾-ად</strong><small className="block tabular-nums">ფასდაკლების დასრულებამდე {clock}</small>
        </a> : eligible && <button onClick={() => window.dispatchEvent(new Event("thamra-monthly-offer"))} className="rounded-full bg-oxblood px-3 py-2 text-sm text-cream">{title}</button>}
      </div>
      {scrolled && <MessengerLink floating />}
    </div>
    <dialog ref={offer} className={panel} aria-labelledby="nano-activate-title">
      <button aria-label="დახურვა" className={close} onClick={() => offer.current?.close()}><X size={20} /></button>
      <h2 id="nano-activate-title" className="mt-6 font-display text-3xl">{title}</h2>
      <p className="mt-2 text-sm">ერთი თვე · 97 ₾ · აქტივაციიდან 30 წუთი</p>
      <form onSubmit={activate} className="mt-5 space-y-3">
        {error && <p role="alert">{error}</p>}
        <button disabled={busy} className="w-full rounded-full bg-oxblood p-3 text-cream">{busy ? "მიმდინარეობს აქტივაცია…" : title}</button>
      </form>
    </dialog>

  </>;
}