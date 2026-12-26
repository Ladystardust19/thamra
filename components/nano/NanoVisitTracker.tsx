"use client";

import { useEffect } from "react";
import { trackNanoSale } from "@/lib/salesTracking";
import { nanoSections, type NanoSection, type NanoBenefitsTracking } from "@/lib/nanoVisits";
import { readRecommendationReferral, recommendationStorageKey } from "@/lib/quizRecommendation";

export default function NanoVisitTracker() {
  useEffect(() => {
    const main = document.querySelector("main[data-nano-landing]");
    if (!main || !window.crypto?.randomUUID) return;
    trackNanoSale("nano_view", undefined, "nano-collagen");
    const referral = readRecommendationReferral();
    const tags = new URLSearchParams(location.search);
    if (referral && !referral.landed && tags.get("utm_source") === "quiz" && tags.get("utm_content") === "result_recommendation") {
      // Record an actual arrival, not just the click on the quiz.
      void fetch("/api/quiz-report/progress", {
        method: "POST", keepalive: true, credentials: "omit",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({run:referral.run, stage:"product_landing", seq:referral.seq+1,
          recommendation:{id:referral.id, profile:referral.profile}}),
      }).then(res => {
        if (res.ok && readRecommendationReferral()?.id === referral.id) {
          try { sessionStorage.setItem(recommendationStorageKey, JSON.stringify({...referral, landed:true})); } catch {}
        }
      }).catch(() => {});
    }
    const run = crypto.randomUUID();
    const startedAt = Date.now();
    let visibleSince = document.hidden ? null : performance.now();
    let elapsed = 0;
    let seq = 0;
    let section: NanoSection = "hero";
    const reached = new Set<NanoSection>();
    let lastSent = "";
    // Separate the section entrance from an actual visible price amount.
    let priceSeen = false;
    const details = main.querySelector<HTMLDetailsElement>("details[data-nano-benefits]");
    const summary = details?.querySelector("summary");
    const benefits: NanoBenefitsTracking | undefined = details ? {headingSeen:false,contentSeen:false,clicked:false,opened:false} : undefined;
    const benefitItems = details ? Array.from(details.querySelectorAll("li")) : [];
    const visible = (element?: Element | null) => {
      if (!element) return false;
      const rect=element.getBoundingClientRect();
      const height=Math.max(0,Math.min(rect.bottom,window.innerHeight)-Math.max(rect.top,0));
      return rect.height>0 && rect.width>0 && height>=Math.min(rect.height*0.5,32)
        && rect.left<window.innerWidth && rect.right>0;
    };
    const sampleBenefits = () => {
      if (!benefits || document.hidden || document.querySelector("dialog[open]")) return false;
      const previous = benefits.headingSeen + ":" + benefits.contentSeen;
      if (visible(summary)) benefits.headingSeen=true;
      if (details?.open && benefitItems.some(visible)) benefits.contentSeen=true;
      return previous !== benefits.headingSeen + ":" + benefits.contentSeen;
    };
    const sample = () => {
      if (document.hidden) return;
      const y = Math.min(window.innerHeight * 0.5, window.innerHeight - 1);
      const children = Array.from(main.children);
      for (const child of children) {
        const rect = child.getBoundingClientRect();
        const key = child.getAttribute("data-nano-section") || child.id;
        if (!Object.hasOwn(nanoSections, key)) continue;
        if (rect.bottom > 0 && rect.top < window.innerHeight) reached.add(key as NanoSection);
        if (rect.top <= y && rect.bottom > y) section = key as NanoSection;
      }
      if (main.getBoundingClientRect().bottom < y) section = "footer";
      reached.add(section);
      const beforePrice = priceSeen;
      if (!priceSeen && !document.querySelector("dialog[open]")) {
        priceSeen = Array.from(main.querySelectorAll("[data-nano-price]")).some(visible);
      }
      const benefitsChanged = sampleBenefits();
      return benefitsChanged || beforePrice !== priceSeen;
    };
    const send = (ended = false) => {
      sample();
      const ms = Math.round(elapsed + (visibleSince === null ? 0 : performance.now() - visibleSince));
      const payload = {run, startedAt, seq: ++seq, ms, section, reached: Array.from(reached), ended, benefits, priceSeen};
      const signature = JSON.stringify([ms, section, payload.reached, ended, benefits, priceSeen]);
      if (signature === lastSent) return;
      lastSent = signature;
      void fetch("/api/nano-visit", {
        method: "POST", headers: {"Content-Type": "application/json"},
        body: JSON.stringify(payload), keepalive: true,
      }).catch(() => {});
    };
    const pause = () => {
      if (visibleSince !== null) elapsed += performance.now() - visibleSince;
      visibleSince = null;
      send(true);
    };
    const visibility = () => {
      if (document.hidden) pause();
      else { if (visibleSince === null) visibleSince = performance.now(); send(); }
    };
    // Capture sections during fast scrolling without reading layout on every scroll event.
    let frame = 0;
    const scroll = () => {
      if (!frame) frame = requestAnimationFrame(() => { frame = 0; if (sample()) send(); });
    };
    const onBenefitClick = () => {
      if (!benefits || !details) return;
      benefits.clicked=true;
      if (!details.open) benefits.opened=true;
      send();
    };
    const onBenefitToggle = () => { if (sampleBenefits()) send(); };
    summary?.addEventListener("click",onBenefitClick);
    details?.addEventListener("toggle",onBenefitToggle);
    const onDialogClose = () => { if (sample()) send(); };
    document.addEventListener("close", onDialogClose, true);
    const observer = new IntersectionObserver(() => { if (sample()) send(); }, {threshold:[0,0.5]});
    if (summary) observer.observe(summary);
    for (const bullet of benefitItems) observer.observe(bullet);
    for (const price of Array.from(main.querySelectorAll("[data-nano-price]"))) observer.observe(price);
    const start = setTimeout(() => send(), 0);
    const timer = setInterval(() => { if (!document.hidden) send(); }, 10000);
    window.addEventListener("scroll", scroll, {passive: true});
    window.addEventListener("pagehide", pause);
    window.addEventListener("pageshow", visibility);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      clearTimeout(start);
      clearInterval(timer);
      cancelAnimationFrame(frame);
      observer.disconnect();
      document.removeEventListener("close", onDialogClose, true);
      summary?.removeEventListener("click",onBenefitClick);
      details?.removeEventListener("toggle",onBenefitToggle);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("pagehide", pause);
      window.removeEventListener("pageshow", visibility);
      document.removeEventListener("visibilitychange", visibility);
      if (seq) pause();
    };
  }, []);
  return null;
}
