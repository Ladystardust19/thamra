"use client";

import { ArrowUp, Check, ChevronDown, Clock3, Droplet, Factory, FlaskConical, Leaf, Maximize2, Minimize2, Network, Scale, Sparkle, X } from "lucide-react";
import NanoVisitTracker from "./NanoVisitTracker";
import OrderProductVideo from "./OrderProductVideo";
import { getProduct } from "@/lib/products";
import { useEffect, useId, useRef, useState } from "react";
import morningHero from "@/public/nano-collagen/hero-morning-da1.webp";
import ProductGallery from "@/components/ProductGallery";
import MessengerLink from "./MessengerLink";
import FormulaStory from "./FormulaStory";
import TimelineHair from "./TimelineHair";
import Testimonials from "./Testimonials";
import Image from "next/image";
import Link from "next/link";
import { MENOPAUSE_HAIR_ARTICLE } from "@/lib/seo";
import {
  HERO,
  BUNDLES,
  COMPARE,
  INGREDIENTS,
  TIMELINE,
  RITUAL,
  EXPERTS,
  FAQ,
  FINAL_CTA,

} from "@/lib/nanoCollagen";

/*
 * THAMRA — NANO COLLAGEN HAIR ACTIVE DA-1 landing page (8 sections).
 * Luxury wellness aesthetic (Ritual / AG1): warm cream canvas, oxblood (berry)
 * accents, gold hairlines. The hero bundle selector and the mobile sticky bar
 * share one piece of state so the chosen plan + price stay in sync everywhere.
 *
 * `prices` maps each bundle's catalog id → its price (or null if not in the
 * catalog yet); it is resolved server-side so the shown and charged amount match.
 */

type Prices = Record<string, number | null>;

export default function NanoLanding({ prices }: { prices: Prices }) {
  // Default to the "most popular" 3-month bundle — standard high-intent default.
  const [selected, setSelected] = useState(BUNDLES[1].id);

  const checkoutHref = `/checkout?plan=${selected}`;

  return (
    <>
      <NanoVisitTracker />
      <main data-nano-landing className="bg-cream">
        <Hero monthlyPrice={prices[BUNDLES[0].id] ?? null} />
        <CourseSelector prices={prices} selected={selected} onSelect={setSelected} checkoutHref={checkoutHref} />
        <NutritionBenefits />
        <Timeline />
        <Experts />
        <Testimonials />
        <FormulaStory />
        <Ingredients />
        <IngredientOrigins />
        <Compare />
        <Ritual />
        <Faq />
        <div data-nano-section="article" className="border-y border-gold/20 bg-cream px-5 py-7 text-center">
          <Link href={MENOPAUSE_HAIR_ARTICLE} className="text-oxblood underline decoration-gold underline-offset-4">
            რატომ კარგავს თმა მოცულობას მენოპაუზის დროს?
          </Link>
        </div>
        <FinalCta href="#nano-bundles" />
      </main>
    </>
  );
}

/* Responsive version of the approved benefits banner. The mobile copy is
 * real text rather than a scaled-down desktop image. */
const NUTRITION_BENEFITS = [
  {
    icon: Network,
    title: "ამზადებს თმას ზრდისთვის",
    text: "იაპონური ნანო-კოლაგენის პეპტიდი ააქტიურებს ახალი თმის ზრდას.",
  },
  {
    icon: Sparkle,
    title: "მატებს სისქეს და სისავსეს",
    text: "შეიცავს აქტიურ კერატინს და ბიოტინს, რომლებიც თმის სტრუქტურას შიგნიდან ამაგრებს და ქმნის მოცულობას.",
  },
  {
    icon: Droplet,
    title: "ანიჭებს ბზინვარებას და სირბილეს",
    text: "ჰიალურონის მჟავა და ვიტამინი B5 ხდის თმას უფრო რბილს, ელასტიურს და ცოცხალს.",
  },
  {
    icon: Scale,
    title: "თმას იცავს სტრესისგან და აძლიერებს კოლაგენის შედეგს",
    text: "L-თიანინი ამცირებს თმის სტრესულ ცვენას. თუთია, C და D3 ვიტამინები აძლიერებენ კოლაგენის ეფექტს ახალი თმის ზრდისთვის",
  },
];

function NutritionBenefits() {
  return (
    <section aria-label="Nano-Collagen Hair Active Da-1-ის უპირატესობები" data-nano-section="nutrition-benefits" className="bg-cream lg:px-8 lg:py-10">
      <div className="bg-gradient-to-br from-burgundy via-[#4c2b29] to-[#30221b] px-5 py-7 text-cream-soft sm:px-8 sm:py-10 lg:mx-auto lg:max-w-[1180px] lg:rounded-[28px] lg:p-9 xl:p-11">
        <div className="mx-auto max-w-4xl lg:grid lg:max-w-none lg:grid-cols-[minmax(0,1fr)_minmax(0,32%)] lg:items-center lg:gap-x-8 xl:gap-x-10">
          <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,34%)] items-center gap-4 sm:gap-8 lg:contents">
            <div className="min-w-0 lg:col-start-1 lg:row-start-1">
              <p className="font-body text-[14px] leading-snug sm:text-lg">Nano-Collagen Hair Active Da-1</p>
              <h2 className="mt-3 text-balance font-display text-[clamp(1.4rem,5.8vw,2.5rem)] font-semibold leading-[1.25] lg:max-w-[580px] lg:text-[clamp(2rem,3vw,2.65rem)]">შენს თმას შიგნიდან კვებავს</h2>
            </div>
            <div className="relative aspect-[405/506] w-full max-w-[220px] justify-self-end overflow-hidden rounded-xl lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-w-none lg:rounded-[20px]">
              <Image
                src="/nano-collagen/da1-benefits.webp"
                alt="ქალი THAMRA-ს კენკრის სასმელს სვამს"
                width={1646}
                height={506}
                unoptimized
                loading="lazy"
                className="absolute right-0 top-0 h-full w-auto max-w-none"
              />
            </div>
          </div>
          <ul className="mt-6 grid gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-4 lg:col-start-1 lg:row-start-2 lg:mt-7 lg:gap-3">
            {NUTRITION_BENEFITS.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex items-start gap-3 rounded-2xl border border-cream-soft/20 bg-cream-soft/[0.06] p-4 sm:gap-4 sm:p-5 lg:gap-3 lg:p-4">
                <Icon aria-hidden className="mt-0.5 shrink-0 text-cream-soft" size={25} strokeWidth={1.5} />
                <div className="min-w-0">
                  <h3 className="font-body text-[17px] font-semibold leading-[1.45] sm:text-lg lg:text-[17px]">{title}</h3>
                  <p className="mt-2 font-body text-[16px] leading-[1.65] text-cream-soft/95 lg:text-[15px] lg:leading-[1.6]">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ============================ 1. HERO ============================ */
function Hero({ monthlyPrice }: { monthlyPrice: number | null }) {
  return (
    <section data-nano-section="hero" className="px-5 pb-12 pt-20 md:px-8 lg:pb-16 lg:pt-32">
      <div className="mx-auto grid max-w-6xl items-center gap-4 lg:grid-cols-2 lg:items-start lg:gap-16">
        <div className="mx-auto w-full max-w-md lg:hidden">
          <h1 className="whitespace-pre-line [font-family:var(--font-cormorant),Georgia,serif] text-[clamp(1.65rem,7vw,2.2rem)] font-bold leading-[1.06] tracking-[0.025em] text-oxblood">
            {HERO.title}
          </h1>
          <HeroTagline />
        </div>

        {/* Packaging */}
        <div className="mx-auto w-full min-w-0 max-w-[320px] lg:max-w-md">
          <ProductGallery
            square
            sizes="(max-width: 359px) calc(100vw - 40px), (max-width: 1023px) 320px, 448px"
            photos={[
              {
                src: "/nano-collagen/hero-da1-drink-powder.webp",
                zoomSize: { width: 1254, height: 1254 },
                alt: "THAMRA Nano Collagen Hair Active Da-1-ის შეფუთვა, კენკრის სასმელი და საზომი კოვზი",
                unoptimized: true,
              },
              {
                src: morningHero.src,
                zoomSize: { width: morningHero.width, height: morningHero.height },
                blurDataURL: morningHero.blurDataURL,
                unoptimized: true,
                afterHero: true,
                alt: "ქალი კენკრის სასმელს სვამს, წინ კი THAMRA Nano Collagen-ის შეფუთვა დევს",
              },
              {
                src: "/nano-collagen/da1-supplement-facts.webp",
                afterHero: true,
                unoptimized: true,
                contain: true,
                backgroundColor: "#681a22",
                zoomSize: { width: 1238, height: 2000 },
                alt: "THAMRA Nano Collagen Hair Active DA-1-ის სრული შემადგენლობა და ნუტრიენტების დოზები",
              },
            ]}
          />
        </div>

        {/* Mobile purchase shortcut */}
        <div className="mx-auto w-full max-w-md lg:hidden">
          <HeroPurchaseShortcut monthlyPrice={monthlyPrice} />
        </div>

        {/* Copy + purchase */}
        <div className="min-w-0">
          <h1 className="mt-3 hidden whitespace-pre-line lg:block [font-family:var(--font-cormorant),Georgia,serif] text-[clamp(1.75rem,7.8vw,2.75rem)] font-bold leading-[1.04] tracking-[0.025em] text-oxblood md:text-[clamp(2.2rem,3.6vw,3.5rem)]">
            {HERO.title}
          </h1>
          <div className="hidden lg:block">
            <HeroTagline />
            <div className="mt-5 max-w-lg">
              <HeroPurchaseShortcut monthlyPrice={monthlyPrice} />
            </div>
          </div>

          <p className="mt-5 max-w-lg font-body text-[15px] leading-[1.8] text-read">
            Nano-Collagen Hair Active Da-1 შექმნილია ქალის თმის შინაგანი კვების შესავსებად. ესენციური ნუტრიენტებით ანიჭებს თმას სისქეს, მოცულობას და ცოცხალ ბზინვარებას.
          </p>

          {/* 3 key benefits */}
          <div className="mt-7 max-w-lg border-t border-oxblood/20">
            {[
              {
                title: "უპირატესობები",
                items: HERO.benefits,
              },
              {
                title: "აქტიური ინგრედიენტები",
                items: [
                  "ნანო-კოლაგენის პეპტიდები და ჰიდროლიზებული კერატინი HNS",
                  "დაპატენტებული ბიოტინი Lustriva®, ჰიალურონის მჟავა და ვიტამინი B5",
                  "ლიპოსომური ვიტამინი C, ლიპოსომური ვიტამინი D3 და სუფთა თუთია",
                  "L-თიანინი",
                ],
              },
            ].map(({ title, items }, index) => (
              <details key={title} open={index === 0} data-nano-benefits={index === 0 ? "true" : undefined} className="group border-b border-oxblood/20">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-body text-[16px] font-medium text-oxblood outline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-oxblood [&::-webkit-details-marker]:hidden">
                  {title}
                  <ChevronDown aria-hidden size={18} strokeWidth={1.5} className="shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none" />
                </summary>
                <div className="pb-6 font-body text-[15px] leading-[1.8] text-read">
                  <ul className="list-disc space-y-2.5 pl-5 marker:text-oxblood/60">
                    {items.map((item) => <li key={item} className="pl-1">{item}</li>)}
                  </ul>
                </div>
              </details>
            ))}
          </div>


        </div>
      </div>
    </section>
  );
}

function HeroTagline() {
  return (
    <p className="mt-3 text-oxblood">
      <span className="block font-display text-[1.3rem] font-medium leading-[1.35] lg:text-[1.55rem]">თმის კვება შიგნიდან,</span>
      <span className="mt-1 block font-body text-[14px] font-normal leading-[1.55] text-oxblood/85 lg:text-[16px]">სისქის, მოცულობის და გაახალგაზრდავებისთვის</span>
    </p>
  );
}

function HeroPurchaseShortcut({ monthlyPrice }: { monthlyPrice: number | null }) {
  return (
    <>
      {monthlyPrice !== null && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-oxblood/15 pt-3">
          <span className="font-body text-[14px] text-read">1 შეფუთვა · {BUNDLES[0].servings}</span>
          <span data-nano-price className="font-display text-[2rem] leading-none text-oxblood tabular-nums">{monthlyPrice.toLocaleString("ka-GE")} ₾</span>
        </div>
      )}
      <a href="#nano-bundles" className="mt-3 flex min-h-[48px] w-full items-center justify-center rounded-full bg-oxblood px-4 py-3 text-center font-body text-[15px] font-semibold text-cream-soft transition-colors hover:bg-oxblood-dark">
        იხილე შეძენის ვარიანტები
      </a>
      <p className="mt-3 text-center font-body text-[12px] leading-relaxed text-read">უფასო მიტანა · კურიერთან გადახდის შესაძლებლობა</p>
    </>
  );
}

function CourseSelector({ prices, selected, onSelect, checkoutHref }: { prices: Prices; selected: string; onSelect: (id: string) => void; checkoutHref: string }) {
  const selectedPrice = prices[selected] ?? null;
  const checkoutClass = "mt-4 flex w-full items-center justify-center rounded-full bg-oxblood px-6 py-4 font-body text-[16px] tracking-wide text-cream-soft transition-colors hover:bg-oxblood-dark font-semibold";
  return (
    <section id="nano-bundles" data-nano-section="bundles" aria-labelledby="nano-order-title" className="scroll-mt-20 border-y border-oxblood/15 bg-cream px-3 py-10 sm:px-6 sm:py-16 lg:py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center justify-items-center gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:gap-x-14 lg:gap-y-5">
        <h2 id="nano-order-title" className="order-1 w-full lg:order-none max-w-xl text-center font-display leading-tight text-oxblood lg:col-start-1 lg:row-start-1 lg:self-end">
          <span className="block text-balance text-[clamp(1.65rem,6.2vw,2.65rem)]">Nano-Collagen Hair Active Da-1</span>
          <span className="mt-3 flex items-center justify-center gap-3 text-[1.8rem] font-bold before:h-px before:w-8 before:bg-oxblood/25 after:h-px after:w-8 after:bg-oxblood/25 lg:mt-5 lg:gap-4 lg:text-[2.25rem] lg:before:w-10 lg:after:w-10">შეკვეთა</span>
        </h2>
        <div className="order-2 w-full min-w-0 max-w-xl rounded-[1.75rem] border border-oxblood/10 bg-paper p-3 lg:order-none shadow-[0_12px_40px_rgba(83,46,42,.06)] sm:p-8 lg:col-start-1 lg:row-start-2 lg:self-start">
          {/* Bundle selector */}
          <fieldset className="min-w-0 w-full">
            <legend className="sr-only">შეძენის ვარიანტი</legend>
            <div className="flex flex-col gap-3">
              {BUNDLES.map((b) => {
                const checked = selected === b.id;
                const price = prices[b.id] ?? null;
                const referencePrice = getProduct(b.id)?.regularPrice ?? null;
                const savings = price !== null && referencePrice !== null ? referencePrice - price : 0;
                return (
                  <label
                    key={b.id}
                    className={`relative flex cursor-pointer items-center gap-2 rounded-2xl border p-3 transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-offset-4 sm:gap-4 sm:p-4 ${
                      checked
                        ? "border-oxblood bg-paper ring-1 ring-oxblood"
                        : "border-oxblood/25 bg-cream hover:border-oxblood/40"
                    }`}
                  >
                    <input
                      type="radio"
                      name="nano-bundle"
                      value={b.id}
                      checked={checked}
                      onChange={() => onSelect(b.id)}
                      className="peer sr-only"
                    />
                    <span
                      aria-hidden
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                        checked ? "border-oxblood" : "border-muted/50"
                      }`}
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-full bg-oxblood transition-transform"
                        style={{ transform: checked ? "scale(1)" : "scale(0)" }}
                      />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-center gap-2">
                        <span className="font-body text-[15px] font-normal text-ink">
                          {b.id === BUNDLES[1].id ? "3 შეფუთვა" : "1 შეფუთვა"} · {b.servings}
                        </span>
                        {b.badge && (
                          <span className="rounded-full bg-oxblood px-2.5 py-0.5 font-body text-[11px] max-sm:tracking-normal uppercase tracking-[0.08em] text-cream-soft">
                            {b.badge}
                          </span>
                        )}
                      </span>
                      {b.note && (
                        <span className="mt-1 block font-body text-[13px] font-light text-muted">
                          {b.note}
                        </span>
                      )}
                    </span>
                    {price !== null && (
                      <span className="flex shrink-0 flex-col items-end gap-1.5 whitespace-nowrap text-right text-oxblood">
                        {savings > 0 && (
                          <del className="font-body text-[12px] leading-none text-muted">{referencePrice?.toLocaleString("ka-GE")} ₾</del>
                        )}
                        <span data-nano-price className="font-display text-[1.4rem] leading-none tabular-nums">{price.toLocaleString("ka-GE")} ₾</span>
                      </span>
                    )}
                  </label>
                );
              })}
            </div>
          </fieldset>

          {/* Price + CTA */}
          <div className="mt-5 flex items-center justify-center border-t border-oxblood/20 pt-5">
            {selectedPrice !== null && (
              <span data-nano-price className="font-display text-[2.2rem] font-normal leading-none text-oxblood">
                {selectedPrice} ₾
              </span>
            )}
          </div>

          <Link href={checkoutHref} prefetch={true} className={checkoutClass}>
            შეკვეთა
          </Link>
          <p className="mx-auto my-4 flex max-w-md sm:mb-0 items-start gap-2.5 font-body text-[13px] leading-relaxed text-read">
            <Clock3 aria-hidden size={15} strokeWidth={1.4} className="mt-0.5 shrink-0 text-gold-ink" />
            <span>
              უფასო მიტანა მთელ საქართველოში · კურიერთან გადახდის შესაძლებლობა
            </span>
          </p>

        </div>
        <div className="order-3 w-full max-w-[440px] px-1 lg:order-none lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:max-w-[490px] lg:px-0">
          <OrderProductVideo />
        </div>
      </div>
    </section>
  );
}

/* ==================== 4. PRODUCT COMPARISON ==================== */
function Compare() {
  return (
    <section id="nano-comparison" aria-labelledby="nano-comparison-title" className="px-4 py-20 sm:px-5 md:px-8 md:py-28">
      <div className="mx-auto max-w-5xl">
        <h2 id="nano-comparison-title" className="text-balance text-center font-display text-[2rem] leading-tight text-oxblood md:text-[2.75rem]">
          {COMPARE.title}
        </h2>

        <div className="mt-9 hidden overflow-hidden rounded-[1.75rem] border border-hairline bg-paper sm:block">
          <table aria-labelledby="nano-comparison-title" className="w-full table-fixed border-separate border-spacing-0">
            <colgroup>
              <col className="w-[43%]" />
              <col span={COMPARE.columns.length} className="w-[28.5%]" />
            </colgroup>
            <thead>
              <tr>
                <th scope="col" className="bg-surface/65 px-5 py-5 text-left font-display text-[1.3rem] font-normal leading-snug text-oxblood md:px-8 md:text-[1.5rem]">
                  {COMPARE.featureHeading}
                </th>
                {COMPARE.columns.map(({ id, label, featured }) => (
                  <th
                    key={id}
                    scope="col"
                    className={`break-words px-2 py-5 text-center font-body text-[13px] font-semibold leading-snug md:px-4 md:text-[15px] ${featured ? "bg-oxblood-dark text-cream-soft" : "bg-surface/65 text-ink"}`}
                  >
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COMPARE.rows.map(({ feature, includes }) => (
                <tr key={feature}>
                  <th scope="row" className="border-t border-hairline px-5 py-3.5 text-left font-body text-[15px] font-medium leading-snug text-ink md:px-8 md:py-4 md:text-[16px]">
                    {feature}
                  </th>
                  {COMPARE.columns.map(({ id, featured }) => (
                    <td key={id} className={`border-t border-hairline px-2 py-3.5 text-center md:py-4 ${featured ? "bg-oxblood/[0.06]" : ""}`}>
                      <ComparisonMark included={includes[id]} featured={featured} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 sm:hidden">
          <p className="mb-4 text-center font-body text-[14px] text-read">{COMPARE.featureHeading}</p>
          <ul className="space-y-3">
            {COMPARE.rows.map(({ feature, includes }) => (
              <li key={feature} className="rounded-[1.25rem] border border-hairline bg-paper p-3">
                <h3 className="px-1 font-body text-[15px] font-medium leading-snug text-ink">
                  {feature}
                </h3>
                <dl className="mt-3 grid grid-cols-2 gap-1">
                  {COMPARE.columns.map(({ id, label, featured }) => (
                    <div key={id} className={`grid min-w-0 grid-rows-[1fr_auto] justify-items-center gap-1 rounded-xl px-0.5 py-2 text-center ${featured ? "bg-oxblood/[0.08]" : "bg-cream/60"}`}>
                      <dt className={`self-center break-words font-body text-[11px] font-medium leading-tight min-[375px]:text-[12px] ${featured ? "text-oxblood-dark" : "text-read"}`}>
                        {label}
                      </dt>
                      <dd>
                        <ComparisonMark included={includes[id]} featured={featured} />
                      </dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function ComparisonMark({ included, featured }: { included: boolean | "ზოგჯერ"; featured: boolean }) {
  if (included === "ზოგჯერ") return <span className="inline-flex h-7 items-center font-body text-sm text-read">{included}</span>;
  const Icon = included ? Check : X;
  const markStyle = included
    ? featured ? "bg-oxblood text-cream-soft" : "bg-surface text-oxblood-dark"
    : "text-muted";

  return (
    <span className={`inline-grid h-7 w-7 place-items-center rounded-full align-middle ${markStyle}`}>
      <Icon aria-hidden size={16} strokeWidth={included ? 2 : 1.4} />
      <span className="sr-only">{included ? "კი" : "არა"}</span>
    </span>
  );
}

/* ==================== 2. ACTIVE INGREDIENTS ==================== */
function IngredientOrbit() {
  const orbit = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = orbit.current;
    if (!el || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver(([entry]) => {
      el.style.animationPlayState = entry.isIntersecting ? "running" : "paused";
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <span ref={orbit} className="absolute inset-0 rounded-full border border-gold/40 motion-safe:animate-spin"
      style={{ animationDuration: "24s", animationPlayState: "paused" }}>
      <span className="absolute inset-[8%] rounded-full border border-dashed border-gold/50" />
      {Array.from({ length: 9 }, (_, i) => (
        <span key={i} className="absolute inset-0" style={{ transform: `rotate(${i * 40}deg)` }}>
          <span className={`absolute left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold ${i % 3 === 1 ? "top-[8%] size-1.5" : "top-0 size-2"}`} />
        </span>
      ))}
    </span>
  );
}

function Ingredients() {
  const [titleStart, titleFocus, titleEnd] = INGREDIENTS.title;

  return (
    <section data-nano-section="ingredients" aria-labelledby="active-ingredients-heading" className="relative border-t border-gold/60 bg-cream px-5 py-14 md:px-8 md:py-20">
      <div aria-hidden="true" className="absolute left-1/2 top-0 grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-gold/60 bg-paper text-oxblood">
        <Sparkle size={18} strokeWidth={1.4} />
      </div>
      <div id="active-ingredients" className="mx-auto max-w-6xl scroll-mt-24">
        <div className="grid items-center gap-5 overflow-hidden rounded-[2rem] border border-gold/20 bg-gradient-to-br from-burgundy-soft to-burgundy px-5 py-7 text-center sm:gap-8 sm:px-10 sm:py-9 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12 lg:px-16 lg:py-11 lg:text-left">
          <div className="min-w-0 [container-type:inline-size]">
            <h2 id="active-ingredients-heading" className="font-display font-normal leading-[1.32] text-cream-soft">
              <span className="mb-2 block font-body text-[clamp(1rem,3.8cqw,1.375rem)] leading-relaxed text-[#efd4a1]">
                {titleStart}
              </span>{" "}
              <span className="block text-balance text-[clamp(1.25rem,7.25cqw,2.875rem)]">
                {titleFocus} {titleEnd}
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-[34rem] text-pretty font-body text-[15px] leading-[1.8] text-cream-soft/90 sm:text-base lg:mx-0 lg:mt-5">
              {INGREDIENTS.subhead}
            </p>
          </div>

          <div aria-hidden className="relative isolate mx-auto grid aspect-square w-full max-w-[10rem] place-items-center sm:max-w-[16rem] lg:max-w-[17rem]">
            <span className="absolute inset-0 -z-10 rounded-full bg-gold/15 blur-3xl" />
            <IngredientOrbit />
            <Image
              src={INGREDIENTS.overview}
              alt=""
              width={640}
              height={640}
              sizes="(min-width: 1024px) 196px, (min-width: 640px) 184px, 115px"
              className="h-auto w-[72%] drop-shadow-xl"
            />
          </div>
        </div>

        <ul className="mt-5 grid gap-3 sm:gap-4 md:grid-cols-2 lg:grid-cols-3">
          {INGREDIENTS.items.map((ingredient) => (
            <li
              key={ingredient.name}
              className="grid grid-cols-[4.75rem_minmax(0,1fr)] items-center gap-3 rounded-[1.45rem] border border-hairline bg-gradient-to-br from-paper to-cream/80 p-3.5 sm:gap-4 sm:p-4 xl:grid-cols-[5.5rem_minmax(0,1fr)]"
            >
              <a
                href={ingredient.image}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`გახსენი ფოტო სრული ზომით — ${ingredient.name}`}
                className="block overflow-hidden rounded-2xl border border-gold/25 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-oxblood"
              >
                <Image
                  src={ingredient.image.replace("-clean.webp", "-card.webp")}
                  alt=""
                  width={320}
                  height={400}
                  unoptimized
                  className="h-auto w-full"
                />
              </a>
              <div>
                <h3 className="font-body text-[15px] font-medium leading-snug text-ink">
                  {ingredient.name}
                </h3>
                <p className="mt-1.5 font-body text-[14px] leading-relaxed text-read">
                  {ingredient.text}
                </p>
              </div>
            </li>
          ))}
        </ul>


      </div>
    </section>
  );
}

function IngredientOrigins() {
  const photos = [
    { src: "farm-greenhouses", height: 798, alt: "მიაკოს ორგანული ფერმის სათბურები" },
    { src: "farm-fields", height: 798, alt: "ნათესების რიგები მიაკოს ფერმაში" },
    { src: "miyako-coast", height: 800, alt: "მიაკოს კუნძულის სანაპირო" },
  ];

  return (
    <section id="nano-origin" aria-labelledby="nano-origin-title" className="scroll-mt-16 bg-surface px-5 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-7 lg:grid-cols-[5fr_6fr] lg:gap-12">
          <div>
            <h2 id="nano-origin-title" className="text-balance font-display text-[1.9rem] font-normal leading-tight text-oxblood md:text-[2.4rem]">
              სად მზადდება Nano-Collagen Hair Active Da-1?
            </h2>
            <div className="mt-5 space-y-4 font-body text-[16px] leading-relaxed text-read">
              <p>ნანო-კოლაგენ ჰეარ აქტივ Da-1-ის რამდენიმე ნუტრიენტი მოპოვებულია ამერიკის შეერთებული შტატებიდან, ახალი ზელანდიიდან და საფრანგეთიდან.</p>
              <p>უმეტესობა აქტიური ინგრედიენტი კი ჩვენი პარტნიორი იაპონური საწარმოს ორგანული ფერმიდან, მიაკოს კუნძულზე, ოკინავას პრეფექტურაში.</p>
            </div>
          </div>
          <Image
            src="/nano-collagen/facility.webp"
            alt="თამრას პარტნიორი იაპონური საწარმო"
            width={1478}
            height={672}
            unoptimized
            className="h-auto w-full rounded-[1.25rem]"
          />
        </div>
        <div className="mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain md:mt-8 md:grid md:grid-cols-3">
          {photos.map(photo => (
            <Image
              key={photo.src}
              src={"/nano-collagen/" + photo.src + ".webp"}
              alt={photo.alt}
              width={1200}
              height={photo.height}
              unoptimized
              className="h-auto w-[85%] shrink-0 snap-start self-start rounded-[1.25rem] md:w-full"
            />
          ))}
        </div>
        <ul aria-label="წარმოების სტანდარტები და ხარისხის კონტროლი" className="mt-7 grid gap-4 border-t border-gold/35 pt-6 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-gold/35 md:mt-9 md:pt-8">
          {[
            { icon: Leaf, label: "ORGANIC JAS" },
            { icon: Factory, label: "GMP Certified" },
            { icon: FlaskConical, label: "Tested for heavy metals and purity" },
          ].map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-4 sm:flex-col sm:gap-3 sm:px-3 sm:text-center">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-gold/50 bg-paper text-oxblood sm:h-14 sm:w-14">
                <Icon aria-hidden size={25} strokeWidth={1.5} />
              </span>
              <span lang="en" className="text-balance font-body text-[15px] font-medium leading-snug text-oxblood-dark sm:text-base">
                {label}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ==================== 3. 90-DAY TIMELINE ==================== */
// The cards grow with their copy. Each card ends above the highest part of
// the curve in its column, using the same vertical scale as the chart.
const CURVE_NODES = [
  { x: 16, y: 64, cardY: 49, alignment: "text-left" },
  { x: 50, y: 46, cardY: 31, alignment: "text-center" },
  { x: 84, y: 28, cardY: 17, alignment: "text-right" },
];
const CURVE_BASELINE = 80; // y% where connectors end / month labels sit

function Timeline() {
  return (
    <section id="nano-timeline" aria-labelledby="nano-timeline-title" className="bg-cream px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-5xl">
        <h2 id="nano-timeline-title" className="inline-block max-w-2xl rounded-[1.5rem] bg-surface/70 px-6 py-4 font-display text-[1.95rem] font-normal leading-[1.15] text-oxblood sm:text-[2.2rem] md:text-[2.75rem]">
          {TIMELINE.title}
        </h2>

        <div className="relative mt-6 hidden [--timeline-chart-height:18rem] sm:block">
          <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[var(--timeline-chart-height)]">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full">
              {CURVE_NODES.map(({ x, y }) => (
                <line
                  key={x}
                  x1={x}
                  y1={y}
                  x2={x}
                  y2={CURVE_BASELINE}
                  stroke="#8B2F3A"
                  strokeOpacity="0.35"
                  strokeWidth="1"
                  vectorEffect="non-scaling-stroke"
                />
              ))}
            </svg>
            <TimelineHair />
            {CURVE_NODES.map(({ x }) => (
              <span
                key={x}
                className="absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-oxblood-dark"
                style={{ left: x + "%", top: CURVE_BASELINE + "%" }}
              />
            ))}
            {CURVE_NODES.map(({ x }, i) => (
              <span
                key={x}
                className="absolute -translate-x-1/2 font-display text-[1.9rem] leading-none text-oxblood md:text-[2.3rem]"
                style={{ left: `${x}%`, top: `${CURVE_BASELINE + 4}%` }}
              >
                {i + 1} თვე
              </span>
            ))}
          </div>

          <ol className="relative grid grid-cols-3 items-end gap-3 md:gap-5">
            {TIMELINE.descriptions.map((description, index) => {
              const { cardY, alignment } = CURVE_NODES[index];
              return (
                <li
                  key={description}
                  className={`min-w-0 break-words rounded-[1.25rem] bg-surface/65 p-3 md:p-4 lg:px-5 ${alignment}`}
                  style={{ marginBottom: `calc(var(--timeline-chart-height) * ${(100 - cardY) / 100})` }}
                >
                  <h3 className="sr-only">{index + 1} თვე</h3>
                  <p className="font-body text-[16px] leading-relaxed text-read lg:text-[18px]">
                    {description}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>

        {/* ---- Vertical version (mobile) ---- */}
        <div className="relative mt-10 sm:hidden">
          <TimelineHair mobile />
          <ol className="flex flex-col gap-9 pl-10">
            {TIMELINE.descriptions.map((description, index) => (
              <li key={description}>
                <h3 className="font-display text-[1.65rem] leading-none text-oxblood">
                  {index + 1} თვე
                </h3>
                <p className="mt-2 font-body text-[17px] leading-relaxed text-read">
                  {description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ==================== 5. HOW TO USE (RITUAL) ==================== */
function Ritual() {
  return (
    <section
      id="morning-ritual"
      aria-labelledby="morning-ritual-title"
      className="scroll-mt-12 bg-surface px-5 py-20 md:px-8 md:py-28"
    >
      <div className="mx-auto max-w-5xl">
        <h2
          id="morning-ritual-title"
          className="text-center font-display text-[1.8rem] font-normal leading-tight text-oxblood md:text-[2.4rem]"
        >
          {RITUAL.title}
        </h2>

        <div className="mt-10 grid gap-4 md:grid-cols-2 md:gap-6">
          {RITUAL.images.map((image) => (
            <Image
              key={image.src}
              src={image.src}
              alt={image.alt}
              width={1440}
              height={600}
              sizes="(min-width: 1088px) 500px, (min-width: 768px) calc(50vw - 44px), calc(100vw - 40px)"
              className="h-auto w-full rounded-3xl"
            />
          ))}
        </div>

        <ol className="mt-8 grid gap-6 md:grid-cols-3 md:gap-8">
          {RITUAL.steps.map((step) => (
            <li
              key={step.n}
              className="rounded-3xl border border-hairline bg-paper p-7 text-center md:p-8"
            >
              <span aria-hidden className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-cream font-display text-[1.9rem] text-oxblood">
                {step.n}
              </span>
              <h3 className="mt-5 font-display text-[1.25rem] leading-tight text-oxblood">
                {step.title}
              </h3>
              <p className="mt-2 font-body text-[15px] font-light leading-relaxed text-read">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ==================== 6. EXPERT PERSPECTIVES ==================== */
function Experts() {
  const [hoveredExpert, setHoveredExpert] = useState<string | null>(null);
  const [selectedExpert, setSelectedExpert] = useState<string | null>(null);
  const enlargedExpert = hoveredExpert ?? selectedExpert;

  return (
    <section id="nano-experts" aria-labelledby="nano-experts-title" className="px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl">
        <h2 id="nano-experts-title" className="text-center font-display text-[2rem] leading-tight text-oxblood md:text-[2.65rem]">
          {EXPERTS.title}
        </h2>

        <ul className="mt-8 grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {EXPERTS.items.map((expert) => {
            const isEnlarged = enlargedExpert === expert.name;
            const isSelected = selectedExpert === expert.name;
            const ToggleIcon = isSelected ? Minimize2 : Maximize2;

            return (
              <li
                key={expert.name}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") setHoveredExpert(expert.name);
                }}
                onPointerLeave={(event) => {
                  if (event.pointerType === "mouse") setHoveredExpert(null);
                }}
                className={`relative min-w-0 rounded-[1.5rem] border bg-paper p-3.5 motion-safe:transition-[transform,border-color,box-shadow] motion-safe:duration-200 ${
                  isEnlarged
                    ? "z-10 scale-[1.035] border-oxblood/35 shadow-[0_16px_38px_rgba(55,18,26,0.16)] lg:scale-[1.08]"
                    : "border-hairline"
                }`}
              >
                <div className="relative aspect-[5/3] overflow-hidden rounded-2xl bg-surface lg:aspect-[5/4]">
                  <Image
                    src={expert.image}
                    unoptimized={expert.lossless}
                    alt=""
                    fill
                    sizes="(min-width: 1216px) 243px, (min-width: 1024px) calc(25vw - 61px), (min-width: 768px) calc(50vw - 72px), (min-width: 640px) calc(50vw - 60px), calc(100vw - 70px)"
                    className="object-cover"
                    style={{
                      objectPosition: expert.imagePosition,
                      transform: expert.imageScale ? "scale(" + expert.imageScale + ")" : undefined,
                      transformOrigin: "50% 35%",
                    }}
                  />
                </div>
                <button
                  type="button"
                  aria-label={`${expert.name} — ბარათის გადიდება`}
                  aria-pressed={isSelected}
                  onClick={() => setSelectedExpert((current) => current === expert.name ? null : expert.name)}
                  className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full border border-gold/30 bg-paper/95 text-oxblood shadow-sm transition-colors hover:bg-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-oxblood"
                >
                  <ToggleIcon aria-hidden size={17} strokeWidth={1.5} />
                </button>
                <div className="mt-4 px-1 lg:min-h-[6rem]">
                  <h3 className="font-display text-[1.45rem] leading-tight text-oxblood">{expert.name}</h3>
                  <p className="mt-1.5 whitespace-pre-line font-body text-[13px] italic leading-snug text-muted">{expert.role}</p>
                </div>
                <ExpertQuote expert={expert} />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function ExpertQuote({ expert }: { expert: (typeof EXPERTS.items)[number] }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const { beforeProduct, afterProduct } = expert.quote;
  const product = <strong className="font-semibold text-oxblood-dark">{expert.quote.productName ?? EXPERTS.productName}</strong>;

  return (
    <div className="mx-1 mt-3 border-t border-hairline pt-4 font-body">
      <blockquote className="text-[15px] leading-relaxed text-read">
        „{beforeProduct}
        <span id={id} aria-hidden={!open}
          className={`grid motion-safe:transition-[grid-template-rows,opacity] motion-safe:duration-300 ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
          <span className="min-h-0 overflow-hidden">
            <span className="block whitespace-pre-line pt-2">
              {product}{afterProduct.split("**").map((part, index) =>
                index % 2 ? <strong key={index} className="font-semibold text-oxblood-dark">{part}</strong> : part
              )}“
            </span>
          </span>
        </span>
      </blockquote>
      <button type="button" aria-expanded={open} aria-controls={id}
        onClick={() => setOpen(value => !value)}
        className="mt-2 inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-medium text-oxblood hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-oxblood">
        {open ? "დაკეცვა" : "სრულად წაკითხვა"}
        <span className="sr-only"> {expert.name}</span>
        <ChevronDown aria-hidden size={16} className={`motion-safe:transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
    </div>
  );
}

/* ==================== 7. FAQ ==================== */
function Faq() {
  return (
    <section id="nano-faq" aria-labelledby="nano-faq-title" className="bg-paper px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-3xl">
        <h2 id="nano-faq-title" className="text-center font-display text-[1.8rem] font-normal leading-tight text-oxblood md:text-[2.4rem]">
          {FAQ.title}
        </h2>
        <div className="mt-9 space-y-3">
          {FAQ.items.map(({ question, paragraphs }, index) => (
            <details
              key={question}
              open={index === 0}
              className="group rounded-[1.25rem] border border-hairline bg-paper open:border-oxblood/25 open:bg-cream/60"
            >
              <summary className="grid min-h-16 cursor-pointer list-none grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-[1.25rem] px-4 py-4 text-left focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-oxblood sm:gap-4 sm:px-5 [&::-webkit-details-marker]:hidden">
                <span aria-hidden className="grid h-8 w-8 place-items-center rounded-full border border-gold/45 bg-paper font-display text-[1.15rem] text-gold-ink">
                  {index + 1}
                </span>
                <span className="font-body text-[15px] font-medium leading-relaxed text-ink group-open:text-oxblood-dark sm:text-[16px]">
                  {question}
                </span>
                <ChevronDown aria-hidden size={18} strokeWidth={1.55} className="text-gold-ink group-open:rotate-180" />
              </summary>
              <div className="mx-4 space-y-3 border-t border-hairline py-5 font-body text-[15px] leading-relaxed text-read sm:ml-[4.25rem] sm:mr-6 sm:text-[16px] [&_em]:text-muted [&_strong]:font-semibold [&_strong]:text-ink">
                {paragraphs.map((paragraph, paragraphIndex) => (
                  <p key={paragraphIndex}>
                    {paragraph.map((part, partIndex) => {
                      if (typeof part === "string") return part;
                      const { emphasis: Emphasis, text } = part;
                      return <Emphasis key={partIndex}>{text}</Emphasis>;
                    })}
                  </p>
                ))}
              </div>
            </details>
          ))}
        </div>
        <MessengerLink />
      </div>
    </section>
  );
}

/* ==================== 8. FINAL CTA BANNER ==================== */
function FinalCta({ href }: { href: string }) {
  return (
    <section id="nano-final-cta" aria-labelledby="nano-final-cta-title" className="px-5 pb-24 pt-4 md:px-8 md:pb-28">
      <div className="relative isolate mx-auto grid max-w-xl pb-5 lg:max-w-6xl lg:grid-cols-12 lg:items-center lg:pb-8">
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 top-[35%] -z-10 rounded-[2rem] border border-gold/20 bg-gradient-to-br from-surface to-paper/60 lg:left-12" />

        <div className="relative mx-3 aspect-[1.04] overflow-hidden rounded-[3.25rem_1.25rem_3.25rem_1.25rem] bg-surface shadow-[0_14px_36px_rgba(55,18,26,0.1)] sm:mx-6 lg:col-span-7 lg:col-start-1 lg:row-start-1 lg:mx-0 lg:aspect-[1.14] lg:rounded-[5.5rem_1.75rem_5.5rem_1.75rem]">
          <Image
            src="/nano-collagen/closing-ritual-portrait.webp"
            alt="ქალი გრძელი, ტალღოვანი თმით დილის შუქში"
            fill
            sizes="(min-width: 1216px) 672px, (min-width: 1024px) calc(58.33vw - 37px), (min-width: 640px) 528px, (min-width: 616px) 552px, calc(100vw - 64px)"
            className="object-cover object-[50%_32%] lg:object-[50%_37%]"
          />
        </div>

        <div className="relative z-10 mx-5 -mt-10 rounded-[1.75rem] border border-gold/25 bg-paper px-5 py-8 text-center shadow-[0_18px_60px_rgba(55,18,26,0.09)] sm:mx-10 sm:px-10 sm:py-10 lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:ml-0 lg:mr-8 lg:mt-20 lg:px-10 lg:py-12 lg:text-left xl:px-12">
          <span
            aria-hidden
            className="relative mx-auto mb-5 grid h-11 w-11 place-items-center rounded-full border border-gold/40 bg-cream text-gold-ink lg:mx-0"
          >
            <span className="absolute inset-[7px] rotate-45 rounded-[5px] border border-gold/60" />
            <Sparkle size={19} strokeWidth={1.4} />
          </span>
          <h2
            id="nano-final-cta-title"
            className="text-balance font-display text-[1.7rem] font-normal leading-tight text-oxblood sm:text-[2.4rem] xl:text-[2.65rem]"
          >
            {FINAL_CTA.title}
          </h2>
          <p className="mx-auto mt-4 max-w-md font-body text-[15px] leading-relaxed text-read md:text-[16px] lg:mx-0">
            {FINAL_CTA.subhead}
          </p>
          <a
            href={href}
            className="mt-7 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-oxblood px-4 py-3.5 font-body text-[15px] text-cream-soft transition-colors hover:bg-oxblood-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-oxblood sm:w-auto sm:px-9"
          >
            {FINAL_CTA.cta}
          </a>
        </div>
      </div>
    </section>
  );
}