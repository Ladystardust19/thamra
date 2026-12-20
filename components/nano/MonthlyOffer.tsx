"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { X } from "lucide-react";
import { VisitorChat } from "./ProductChat";
import { NANO_OFFER_PRICE, NANO_WAIT_MS } from "@/lib/products";

const title = "გაიაქტიურე 25% ფასდაკლება";

export default function MonthlyOffer({ onUnlock }: { onUnlock: (active: boolean) => void }) {
  const offer = useRef<HTMLDialogElement>(null);
  const chat = useRef<HTMLDialogElement>(null);
  const start = useRef("");
  const [eligible, setEligible] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [expiresAt, setExpiresAt] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const clock = Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    let timeout: number;
    let remaining = NANO_WAIT_MS;
    let since: number | undefined;
    function show() {
      if (document.hidden) return;
      if (document.querySelector('dialog[open], [role="dialog"], textarea:focus, input:not([type="radio"]):focus, #product-chat button[aria-expanded="true"]')) {
        timeout = window.setTimeout(show, 500);
        return;
      }
      setEligible(true);
      offer.current?.showModal();
      document.removeEventListener("visibilitychange", tick);
    }
    function tick() {
      clearTimeout(timeout);
      if (since !== undefined) remaining -= performance.now() - since;
      since = undefined;
      if (document.hidden) return;
      if (remaining <= 0) return show();
      since = performance.now();
      timeout = window.setTimeout(tick, Math.ceil(remaining));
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
          document.addEventListener("visibilitychange", tick, { signal });
          tick();
        }
      } catch {
        if (!signal.aborted) timeout = window.setTimeout(init, 5000);
      }
    }
    const checkScroll = () => setScrolled(window.scrollY > 80);
    checkScroll();
    window.addEventListener("scroll", checkScroll, { passive: true, signal });
    window.addEventListener("pageshow", e => { if (e.persisted) window.location.reload(); }, { signal });
    void init();
    return () => { controller.abort(); clearTimeout(timeout); };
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
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/nano-offer?claim", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ start: start.current, name: form.get("name"), phone: form.get("phone") }),
      });
      if (!res.ok) {
        setError(res.status === 400 ? "გადაამოწმე სახელი და ტელეფონის ნომერი." : res.status === 403 ? "განაახლე გვერდი შეთავაზების მისაღებად." : "გთხოვ, ხელახლა სცადე.");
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
  const field = "mt-1 w-full rounded-xl border border-hairline bg-paper px-3 py-2.5 text-base";
  return <>
    <div className="pointer-events-none fixed inset-x-3 bottom-[calc(12px+env(safe-area-inset-bottom))] z-40 flex flex-wrap items-end justify-between gap-2">
      <div className="pointer-events-auto">
        {expiresAt > 0 ? <a href="/checkout?plan=nano-collagen&offer=1" className="block rounded-2xl bg-oxblood px-3 py-2 text-sm text-cream shadow">
          <strong>შეუკვეთე {NANO_OFFER_PRICE} ₾-ად</strong><small className="block tabular-nums">ფასდაკლების დასრულებამდე {clock}</small>
        </a> : eligible && <button onClick={() => offer.current?.showModal()} className="rounded-full bg-oxblood px-3 py-2 text-sm text-cream">{title}</button>}
      </div>
      {scrolled && <button className="pointer-events-auto ml-auto rounded-full border border-hairline bg-paper px-3 py-2 text-sm text-oxblood shadow" aria-haspopup="dialog"
        onClick={() => { setChatOpen(true); chat.current?.showModal(); }}><span aria-hidden="true">👋 </span>კითხვები გაქვს, მოგვწერე</button>}
    </div>
    <dialog ref={offer} className={panel} aria-labelledby="nano-activate-title">
      <button aria-label="დახურვა" className={close} onClick={() => offer.current?.close()}><X size={20} /></button>
      <h2 id="nano-activate-title" className="mt-6 font-display text-3xl">{title}</h2>
      <p className="mt-2 text-sm">ერთი თვე · 97 ₾ · აქტივაციიდან 30 წუთი</p>
      <form onSubmit={activate} className="mt-5 space-y-3">
        <label className="block text-sm">სახელი<input name="name" autoComplete="given-name" required maxLength={100} className={field} /></label>
        <label className="block text-sm">ტელეფონის ნომერი<input type="tel" name="phone" autoComplete="tel" required maxLength={25} className={field} /></label>
        {error && <p role="alert">{error}</p>}
        <button disabled={busy} className="w-full rounded-full bg-oxblood p-3 text-cream">{busy ? "მიმდინარეობს აქტივაცია…" : title}</button>
      </form>
    </dialog>
    <dialog ref={chat} className={panel} aria-label="თამრას ჩატი" onClose={() => setChatOpen(false)}>
      <button aria-label="ჩატის დახურვა" className={close} onClick={() => chat.current?.close()}><X size={20} /></button>
      {chatOpen && <div className="mt-8"><VisitorChat /></div>}
    </dialog>
  </>;
}
