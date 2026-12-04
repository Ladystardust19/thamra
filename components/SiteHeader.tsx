"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";

type NavLink = {
  label: string;
  href?: string;
  children?: { label: string; href: string }[];
};

const NAV_LINKS: NavLink[] = [
  { label: "ჩვენ შესახებ", href: "/about" },
  {
    label: "პროდუქტები",
    children: [
      { label: "VENICE HAIR ELIXIR", href: "/product" },
      { label: "THAMRA NANO COLLAGEN HAIR ACTIVE DA-1", href: "/product/nano-collagen" },
      { label: "THAMRA HAIR CELL NAD+", href: "/product/hair-cell-nad" },
    ],
  },
  { label: "პროგრამები",   href: "/programs" },
  { label: "კონსულტაცია",  href: "/consultation" },
  { label: "მეცნიერება",   href: "/#science" },
  { label: "ბლოგი", href: "/blog" },
  { label: "ჩემი ოთახი",    href: "/cabinet" },
];


export default function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [pathname]);

  if (pathname === "/quiz") return null;

  // Pages with a light background at the very top (no dark hero) need the solid
  // header from the start, otherwise the light nav text is invisible.
  const solidHeader =
    pathname?.startsWith("/cabinet") ||
    pathname?.startsWith("/product") ||
    pathname === "/blog" ||
    pathname?.startsWith("/blog/");
  const dark = scrolled || menuOpen || solidHeader;
  const links = NAV_LINKS;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav
        className={`transition-all duration-500 ${
          dark
            ? "bg-cream/95 shadow-[0_4px_24px_-12px_rgba(61,51,53,0.25)] backdrop-blur-sm"
            : "bg-transparent"
        }`}
      >
        <div className="relative mx-auto flex w-full max-w-[1400px] items-center px-6 py-4 sm:px-12">

          {/* Desktop nav links */}
          <div className="hidden items-center gap-8 lg:flex">
            {links.map((l) =>
              l.children ? (
                <div key={l.label} className="group relative">
                  <button
                    type="button"
                    className={`flex items-center gap-1.5 font-body text-[17px] font-normal uppercase tracking-[0.1em] transition-colors duration-500 ${
                      dark ? "text-ink hover:text-oxblood" : "text-cream-soft/90 hover:text-white"
                    }`}
                  >
                    {l.label}
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="transition-transform duration-300 group-hover:rotate-180"
                      aria-hidden
                    >
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </button>
                  <div className="invisible absolute left-0 top-full pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                    <div className="w-[380px] max-w-[calc(100vw-40px)] overflow-hidden rounded-2xl border border-gold/40 bg-cream/90 p-2 shadow-[0_18px_50px_-15px_rgba(61,51,53,0.28),inset_0_1px_0_rgba(255,255,255,0.6)] backdrop-blur-2xl backdrop-saturate-150">
                      {l.children.map((c) => (
                        <a
                          key={c.href}
                          href={c.href}
                          className="flex min-h-[76px] items-center justify-between gap-5 rounded-xl border-b border-gold/15 px-5 py-4 font-body text-[17px] font-medium normal-case leading-[1.5] tracking-normal text-ink transition-colors last:border-b-0 hover:bg-gold/15 hover:text-oxblood focus-visible:bg-gold/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-oxblood"
                        >
                          <span className="min-w-0 break-words">{c.label}</span>
                          <ArrowUpRight aria-hidden="true" strokeWidth={1.4} className="h-5 w-5 shrink-0 text-oxblood" />                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <a
                  key={l.href}
                  href={l.href}
                  className={`font-body text-[17px] font-normal uppercase tracking-[0.1em] transition-colors duration-500 ${
                    dark ? "text-ink hover:text-oxblood" : "text-cream-soft/90 hover:text-white"
                  }`}
                >
                  {l.label}
                </a>
              )
            )}
          </div>

          {/* Right actions */}
          <div className="ml-auto flex items-center gap-4">
            {/* Hamburger — mobile only */}
            <button
              className="flex lg:hidden flex-col justify-center items-center w-9 h-9 gap-[5px] shrink-0"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? "მენიუს დახურვა" : "მენიუს გახსნა"}
              aria-expanded={menuOpen}
              aria-controls="mobile-site-nav"
            >
              <span className={`block w-6 h-[1.5px] transition-all duration-300 origin-center ${dark ? "bg-ink" : "bg-cream-soft"} ${menuOpen ? "translate-y-[6.5px] rotate-45" : ""}`} />
              <span className={`block w-6 h-[1.5px] transition-all duration-300 ${dark ? "bg-ink" : "bg-cream-soft"} ${menuOpen ? "opacity-0 scale-x-0" : ""}`} />
              <span className={`block w-6 h-[1.5px] transition-all duration-300 origin-center ${dark ? "bg-ink" : "bg-cream-soft"} ${menuOpen ? "-translate-y-[6.5px] -rotate-45" : ""}`} />
            </button>
          </div>
        </div>

        {/* Mobile dropdown menu */}
        <div
          id="mobile-site-nav"
          className={`lg:hidden transition-all duration-300 ${
            menuOpen
              ? "visible max-h-[calc(100dvh-4.25rem)] overflow-y-auto overscroll-contain opacity-100"
              : "invisible max-h-0 overflow-hidden opacity-0"
          } bg-cream/90 backdrop-blur-2xl backdrop-saturate-150 border-t border-gold/30`}
        >
          <div className="px-6 pb-6 pt-3 flex flex-col gap-1">
            {links.map((l) =>
              l.children ? (
                <div
                  key={l.label}
                  className="space-y-2 border-b border-gold/20 py-3 last:border-0"
                >
                  <span className="block font-body text-[13px] font-normal uppercase tracking-[0.2em] text-read py-2">
                    {l.label}
                  </span>
                  {l.children.map((c) => (
                    <a
                      key={c.href}
                      href={c.href}
                      onClick={() => setMenuOpen(false)}
                      className="flex min-h-[68px] items-center justify-between gap-4 rounded-xl border border-gold/25 bg-cream/50 px-4 py-4 font-body text-[17px] font-medium normal-case leading-[1.5] tracking-normal text-ink transition-colors hover:bg-cream hover:text-oxblood focus-visible:outline focus-visible:outline-2 focus-visible:outline-oxblood"
                    >
                      <span className="min-w-0 break-words">{c.label}</span>
                          <ArrowUpRight aria-hidden="true" strokeWidth={1.4} className="h-5 w-5 shrink-0 text-oxblood" />                    </a>
                  ))}
                </div>
              ) : (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-body text-[18px] font-normal uppercase tracking-[0.1em] text-ink py-3.5 border-b border-gold/10 last:border-0 hover:text-oxblood transition-colors"
                >
                  {l.label}
                </a>
              )
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}
