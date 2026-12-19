"use client";

import { useEffect, useRef, useState } from "react";
import { VisitorChat } from "./ProductChat";
import { MessagesSquare, X } from "lucide-react";
import { NANO_OFFER_PRICE, NANO_REGULAR_PRICE, NANO_WAIT_MS } from "@/lib/products";

export default function MonthlyOffer({ onUnlock }: { onUnlock: (active: boolean) => void }) {
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(false);
  const [discount, setDiscount] = useState(false);
  const [expiresAt, setExpiresAt] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const clock = Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");

  useEffect(() => {
    if (!expiresAt) return;
    function tick() {
      const left = Math.max(0, Math.ceil((expiresAt - Date.now()) / 1000));
      setSeconds(left);
      if (!left) {
        setDiscount(false);
        setExpiresAt(0);
        onUnlock(false);
      }
    }
    tick();
    const interval = window.setInterval(tick, 1000);
    document.addEventListener("visibilitychange", tick);
    return () => {
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", tick);
    };
  }, [expiresAt, onUnlock]);

  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    let timer: number;
    let remaining = NANO_WAIT_MS;
    let started: number | undefined;
    let claiming = false;
    let ready = false;
    let start = "";
    // Browser Back can restore the entire unlocked page without remounting React.
    window.addEventListener("pageshow", event => {
      if (event.persisted) window.location.reload();
    }, { signal });

    function show() {
      if (signal.aborted || document.hidden) return;
      if (document.querySelector('dialog[open], [role="dialog"], textarea:focus, input:not([type="radio"]):focus')) {
        timer = window.setTimeout(show, 500);
        return;
      }
      if (!document.querySelector('#product-chat button[aria-expanded="true"]')) {
        setShown(true);
        setOpen(true);
        dialog.current?.showModal();
      }
      document.removeEventListener("visibilitychange", update);
    }

    async function request(claim: boolean) {
      try {
        const res = await fetch("/api/nano-offer" + (claim ? "?claim" : ""), { method: "POST", signal, body: claim ? start : undefined });
        if (!res.ok) throw new Error();
        const data = await res.json();
        if (signal.aborted) return;
        if (!claim && data.start) start = data.start;
        if (data.active && data.expiresAt > Date.now()) {
          setSeconds(Math.ceil((data.expiresAt - Date.now()) / 1000));
          setExpiresAt(data.expiresAt);
          if (!claim) {
            ready = true;
            setShown(true);
          }
          setDiscount(true);
          onUnlock(true);
        }
      } catch {
        // Chat works independently of pricing.
      } finally {
        if (!signal.aborted) {
          if (claim) {
            ready = true;
            show();
          } else if (!ready) {
            document.addEventListener("visibilitychange", update, { signal });
            update();
          }
        }
      }
    }

    function update() {
      window.clearTimeout(timer);
      if (ready) return show();
      if (claiming) return;
      const now = performance.now();
      if (started !== undefined) remaining -= now - started;
      started = undefined;
      if (document.hidden) return;
      if (remaining <= 0) {
        claiming = true;
        void request(true);
      } else {
        started = now;
        timer = window.setTimeout(update, Math.ceil(remaining));
      }
    }
    void request(false);
    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [onUnlock]);

  return (
    <>
    {discount && !open && (
      <a href="/checkout?plan=nano-collagen&offer=1"
        className="fixed bottom-[calc(88px+env(safe-area-inset-bottom))] left-3 z-40 rounded-2xl bg-oxblood px-4 py-2 text-cream shadow-lg lg:bottom-6">
        <span className="block text-sm font-semibold">ერთი თვე · შეუკვეთე {NANO_OFFER_PRICE} ₾-ად</span>
        <span className="text-xs tabular-nums">ფასდაკლების დასრულებამდე {clock}</span>
      </a>
    )}
    {shown && !open && (
      <button type="button" aria-label="ჩატის გახსნა" aria-haspopup="dialog"
        onClick={() => { setOpen(true); dialog.current?.showModal(); }}
        className="fixed bottom-[calc(88px+env(safe-area-inset-bottom))] right-4 z-40 grid size-12 place-items-center rounded-full bg-oxblood text-paper shadow-lg lg:bottom-6 lg:right-6">
        <MessagesSquare size={22} />
      </button>
    )}
    <dialog ref={dialog} onClose={() => setOpen(false)} aria-label="თამრას ჩატი"
      className="m-auto w-[calc(100%-2rem)] max-h-[90dvh] max-w-sm overflow-y-auto rounded-3xl bg-cream p-0 text-center text-oxblood shadow-xl backdrop:bg-black/45">
      <button type="button" aria-label="დახურვა" onClick={() => dialog.current?.close()}
        className="absolute right-2 top-2 grid size-11 place-items-center rounded-full hover:bg-oxblood/10">
        <X size={20} />
      </button>
      <div className="px-4 pb-4 pt-9">
        <p className="font-display text-lg tracking-[0.22em] text-gold-ink">THAMRA</p>
        {discount && <>
        <h2 id="monthly-title" className="mt-2 font-display text-3xl">დაზოგე {NANO_REGULAR_PRICE - NANO_OFFER_PRICE} ₾</h2>
        <p className="mt-3 text-sm">Nano Collagen Hair Active DA-1<br />ერთი თვე · 30 პორცია</p>
        <p className="my-3 flex items-center justify-center gap-3">
          <del className="text-muted">{NANO_REGULAR_PRICE} ₾</del>
          <strong className="font-display text-4xl">{NANO_OFFER_PRICE} ₾</strong>
        </p>
        <p className="mb-2 text-sm tabular-nums">ფასდაკლების დასრულებამდე {clock}</p>
        <a href="/checkout?plan=nano-collagen&offer=1" className="block rounded-full bg-oxblood px-4 py-4 text-cream">
          შეუკვეთე {NANO_OFFER_PRICE} ₾-ად
        </a>
        </>}
        <section className="mt-4 text-left">
          {open && <VisitorChat />}
        </section>
      </div>
    </dialog>
    </>
  );
}
