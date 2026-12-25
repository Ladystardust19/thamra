import type { Metadata } from "next";
import { SITE_URL } from "@/lib/seo";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

/*
 * Mixed-script type system. Latin glyphs render in Cormorant/Jost; Georgian
 * glyphs (which those faces lack) fall through to the matching Noto Georgian
 * face. Stacks are wired in tailwind.config.ts:
 *   display (headings) → Cormorant Garamond → Noto Serif Georgian
 *   body / labels      → Jost              → Noto Sans Georgian
 */
// Keep the same typefaces but load their CSS in the browser rather than
// depending on Google's CSS response during the Next.js build.
const fontVars = {
  "--font-cormorant": "'Cormorant Garamond'",
  "--font-jost": "'Jost'",
  "--font-ge-serif": "'Noto Serif Georgian'",
  "--font-ge-sans": "'Noto Sans Georgian'",
} as React.CSSProperties;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png", sizes: "96x96" },
      { url: "/favicon.webp", type: "image/webp", sizes: "192x192" },
    ],
  },
  title: "თამრა (THAMRA) — ქალის თმის უჯრედული აღდგენა",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Only load the Meta Pixel on the real production site. Preview deploys and
  // local dev must NOT fire events — otherwise our own clicks pollute the data
  // and Meta flags the (health-related) preview domains.
  const isProd = process.env.VERCEL_ENV === "production";
  return (
    <html lang="ka" style={fontVars}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&amp;family=Jost:wght@300;400&amp;family=Noto+Sans+Georgian:wght@100..900&amp;family=Noto+Serif+Georgian:wght@100..900&amp;display=swap" />
        {isProd && (
          <>
            {/* eslint-disable-next-line @next/next/no-script-component-in-head */}
            <script
              dangerouslySetInnerHTML={{
                __html: `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','1993962957923733');fbq('track','PageView');`,
              }}
            />
            <noscript>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img height="1" width="1" style={{ display: "none" }} alt=""
                src="https://www.facebook.com/tr?id=1993962957923733&ev=PageView&noscript=1" />
            </noscript>
          </>
        )}
      </head>
      <body className="bg-cream font-body text-ink antialiased">
        {/* Mark JS as available before paint so scroll-reveal can hide
            elements; without JS, content stays fully visible. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js');",
          }}
        />

        <script dangerouslySetInnerHTML={{__html: "(function(){try{var p=new URLSearchParams(location.search),t={};['utm_source','utm_medium','utm_campaign','utm_content','utm_term','ad_id','adset_id','campaign_id','fbclid'].forEach(function(k){var v=p.get(k);if(v)t[k]=v.slice(0,256)});if(Object.keys(t).length&&t.utm_source!=='quiz'){var old=JSON.parse(sessionStorage.getItem('thamra_campaign_v1')||'null');if(t.fbclid&&old&&old.fbclid===t.fbclid)t=Object.assign({},old,t);sessionStorage.setItem('thamra_campaign_v1',JSON.stringify(t))}}catch(e){}})();"}} />
        <SiteHeader />
        {children}
        <SiteFooter />
        <SpeedInsights />
      </body>
    </html>
  );
}