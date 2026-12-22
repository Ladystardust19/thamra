"use client";

import { MessengerLogo } from "@phosphor-icons/react";

const messengerHref = "https://m.me/1259721773884377";
const label = "კითხვები გაქვს? მოგვწერე ჩატში";

export default function MessengerLink({floating = false}: {floating?: boolean}) {
  const className = floating
    ? "pointer-events-auto ml-auto flex min-h-11 max-w-full items-center gap-2 rounded-full border border-hairline bg-paper px-3 py-2 text-left text-sm text-oxblood shadow focus-visible:outline-2 focus-visible:outline-oxblood"
    : "mt-8 flex min-h-14 w-full items-center gap-3 rounded-[1.5rem] border border-oxblood/15 bg-cream p-4 text-left text-oxblood focus-visible:outline-2 focus-visible:outline-oxblood sm:gap-5 sm:p-6";
  return (
    <a id={floating ? undefined : "product-chat"} href={messengerHref} target="_blank" rel="noopener noreferrer" className={className}>
      <MessengerLogo aria-hidden weight="fill" size={floating ? 25 : 36} className="shrink-0 text-[#0866FF]" />
      <span className={floating ? "font-medium" : "font-display text-xl sm:text-2xl"}>{label}</span>
    </a>
  );
}
