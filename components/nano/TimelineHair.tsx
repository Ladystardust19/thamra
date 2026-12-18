"use client";

import { useEffect, useId, useRef } from "react";

// The strand follows the month markers. Its edges spread apart in the last third.
const horizontal = {
  box: "0 0 1000 300",
  shaft: "M0 216 C54 222 100 195 160 191 C285 183 363 170 500 136 C604 110 657 127 735 103 S876 65 954 63 Q994 62 1000 69 Q982 69 954 73 C874 78 824 93 735 110 S605 115 500 140 C363 174 285 185 160 193 C100 196 54 223 0 216Z",
  shine: "M160 192 C285 184 363 171 500 137 C604 111 657 129 735 105 S876 68 954 66 L988 67 C884 69 824 87 735 107 S604 112 500 138 C363 172 285 184 160 192Z",
  fine: "M404 162 C587 101 638 145 746 106 S914 62 987 68 M614 123 C754 128 863 54 963 71",
};
const vertical = {
  box: "0 0 40 600",
  shaft: "M13 0 C3 70 23 134 14 211 S8 319 14 380 S2 490 10 565 Q12 590 17 600 Q16 582 18 564 C12 483 25 441 18 380 S8 295 16 211 S4 70 13 0Z",
  shine: "M15 211 C8 299 10 319 15 380 S5 488 12 565 L15 589 C10 491 24 440 16 380 S8 320 15 211Z",
  fine: "M11 250 C1 326 31 411 12 484 S17 565 16 592 M16 391 Q29 452 14 572",
};

export default function TimelineHair({ mobile = false }: { mobile?: boolean }) {
  const ref = useRef<SVGSVGElement>(null);
  const id = useId();
  const shape = mobile ? vertical : horizontal;

  useEffect(() => {
    const svg = ref.current;
    if (!svg || !window.IntersectionObserver || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // On desktop the fine tip sits 72% down the chart.
    const threshold = mobile ? 0.25 : 0.75;
    svg.style.visibility = "hidden";
    let growth: Animation | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < threshold) return;
      observer.disconnect();
      svg.style.visibility = "";
      growth = svg.animate(
        [{ clipPath: mobile ? "inset(0 0 100% 0)" : "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }],
        { duration: 5600, easing: "cubic-bezier(.28,.15,.62,.94)" },
      );
    }, { threshold });
    observer.observe(svg);
    return () => {
      observer.disconnect();
      svg.style.visibility = "";
      growth?.cancel();
    };
  }, [mobile]);

  return (
    <svg ref={ref} aria-hidden="true" viewBox={shape.box} preserveAspectRatio="none"
      className={mobile ? "pointer-events-none absolute inset-y-0 left-0 h-full w-10" : "absolute inset-0 h-full w-full"}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2={mobile ? 0 : 1} y2={mobile ? 1 : 0}>
          <stop stopColor="#BA895C" />
          <stop offset=".32" stopColor="#75412C" />
          <stop offset=".64" stopColor="#42201C" />
          <stop offset=".82" stopColor="#713D2B" />
          <stop offset="1" stopColor="#32171A" />
        </linearGradient>
      </defs>
      <path d={shape.fine} fill="none" stroke="#78422D" strokeWidth=".65" opacity=".65" vectorEffect="non-scaling-stroke" />
      <path d={shape.shaft} fill={`url(#${id})`} />
      <path d={shape.shine} fill="#F1BC7E" opacity=".65" />
    </svg>
  );
}
