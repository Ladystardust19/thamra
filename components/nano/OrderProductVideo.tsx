"use client";

import { useEffect, useRef, useState } from "react";

/** Load only once the showcase is visible, then loop while in view. */
export default function OrderProductVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [source, setSource] = useState<string>();
  const [playing, setPlaying] = useState(false);
  const [shouldPlay, setShouldPlay] = useState(false);
  const inView = useRef(false);
  const hasScrolled = useRef(false);
  const manuallyPaused = useRef(false);
  const manuallyStarted = useRef(false);

  const chooseSource = () => {
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    const lighter = window.matchMedia("(max-width: 767px)").matches || connection?.saveData || /(^|-)2g$|^3g$/.test(connection?.effectiveType || "");
    return lighter ? "/nano-collagen/thamra-360-mobile.mp4" : "/nano-collagen/thamra-360.mp4";
  };

  const mayPlay = () => inView.current && (hasScrolled.current || manuallyStarted.current) && !document.hidden && !manuallyPaused.current &&
    (manuallyStarted.current || !window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  const tryPlay = () => {
    const video = videoRef.current;
    if (!video || !video.getAttribute("src") || !mayPlay()) return;
    // Explicit properties are important for muted inline autoplay in WebKit.
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.loop = true;
    void video.play().catch(() => {});
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const syncPlayback = () => {
      const allowed = mayPlay();
      setShouldPlay(allowed);
      if (allowed) {
        // No MP4 URL is attached until the video actually enters the viewport.
        setSource(current => current || chooseSource());
        tryPlay();
      } else video.pause();
    };
    const playbackObserver = new IntersectionObserver(([entry]) => {
      inView.current = entry.isIntersecting && entry.intersectionRatio >= 0.35;
      syncPlayback();
    }, { threshold: [0, 0.35] });
    const onScroll = () => {
      if (window.scrollY <= 0) return;
      hasScrolled.current = true;
      window.removeEventListener("scroll", onScroll);
      syncPlayback();
    };
    // A tall viewport can reveal the poster before any scroll. Never load the
    // video in that case. Deep links and restored positions also work.
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    playbackObserver.observe(video);
    document.addEventListener("visibilitychange", syncPlayback);
    return () => {
      playbackObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", syncPlayback);
      video.pause();
    };
  }, []);

  useEffect(() => {
    if (source && shouldPlay) tryPlay();
  }, [source, shouldPlay]);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (!video.paused) {
      manuallyPaused.current = true;
      setShouldPlay(false);
      video.pause();
    } else {
      manuallyPaused.current = false;
      manuallyStarted.current = true;
      setShouldPlay(true);
      setSource(current => current || chooseSource());
      tryPlay();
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
        autoPlay={shouldPlay}
        muted
        loop
        playsInline
        onLoadedMetadata={tryPlay}
        onCanPlay={tryPlay}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => {
          setPlaying(false);
          const video = videoRef.current;
          if (video && mayPlay()) { video.currentTime = 0; tryPlay(); }
        }}
        aria-label="THAMRA Nano-Collagen-ის შეფუთვის 360° ვიდეო"
      />
    </div>
  );
}
