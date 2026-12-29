"use client";

import { useEffect, useRef, useState } from "react";

/** Preserve the original framing and only load/play the clip in view. */
export default function OrderProductVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [source, setSource] = useState<string>();
  const [playing, setPlaying] = useState(false);
  const manualPause = useRef(false);
  const inView = useRef(false);

  const chooseSource = () =>
    window.matchMedia("(max-width: 767px)").matches
      ? "/nano-collagen/thamra-360-mobile.mp4"
      : "/nano-collagen/thamra-360.mp4";

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const saveData = Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);
    const observer = new IntersectionObserver(([entry]) => {
      inView.current = entry.isIntersecting && entry.intersectionRatio >= 0.35;
      if (!inView.current) video.pause();
      else if (!manualPause.current && !reduced.matches && !saveData && !document.hidden) {
        setSource(chooseSource());
        if (video.getAttribute("src")) void video.play().catch(() => {});
      }
    }, { threshold: [0, 0.35] });
    observer.observe(video);
    const onVisibility = () => {
      if (document.hidden) video.pause();
      else if (inView.current && !manualPause.current && !reduced.matches && !saveData && video.getAttribute("src")) {
        void video.play().catch(() => {});
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      video.pause();
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (source && video && inView.current && !document.hidden && !manualPause.current) {
      void video.play().catch(() => {});
    }
  }, [source]);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (!video.paused) {
      manualPause.current = true;
      video.pause();
    } else {
      manualPause.current = false;
      if (!source) setSource(chooseSource());
      else void video.play().catch(() => {});
    }
  };

  return (
    <div className="relative isolate w-full overflow-hidden rounded-2xl bg-[#e9dfd3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-oxblood lg:rounded-[1.5rem]"
      role="button" tabIndex={0} onClick={toggle}
      onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); toggle(); } }}
      aria-label={playing ? "THAMRA-ის ვიდეოს შეჩერება" : "THAMRA-ის ვიდეოს გაშვება"}>
      <video
        ref={videoRef}
        src={source}
        poster="/nano-collagen/thamra-360-poster.webp"
        width={1080}
        height={1350}
        className="block aspect-[4/5] w-full object-contain"
        preload={source ? "auto" : "none"}
        muted
        loop
        playsInline
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        aria-label="THAMRA Nano-Collagen-ის შეფუთვის 360° ვიდეო"
      />
    </div>
  );
}
