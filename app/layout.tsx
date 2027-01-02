import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Mono, Newsreader } from "next/font/google";
import ChatWidget from "@/components/ChatWidget";
import CookieBanner from "@/components/CookieBanner";
import KoiPond from "@/components/KoiPond";
import LiquidGlass from "@/components/LiquidGlass";
import Motion from "@/components/Motion";
import Quality from "@/components/Quality";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import VisitCount from "@/components/VisitCount";
import { COMPANY, SEO } from "@/lib/site";
import "lenis/dist/lenis.css";
import "./globals.css";

/* Type does the work images used to: an editorial serif for display,
   Archivo for reading and labels, and a mono for times and prices. */
const serif = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Archivo({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  /* Defaults only. Each page sets its own canonical address and share tags
     through pageMeta, so the 404 page and any new page never point at the
     home page. Pages are indexable by default; the 404 page says noindex. */
  metadataBase: new URL(SEO.url),
  title: SEO.title,
  description: SEO.description,
  openGraph: { type: "website", siteName: COMPANY.name, title: SEO.title, description: SEO.description },
  twitter: { card: "summary_large_image", title: SEO.title, description: SEO.description },
  verification: { google: "fT7xkNo06DIGLrbfTFPccaKMOD_8etZS5FZSFI72aaM" },
};

export const viewport: Viewport = {
  themeColor: "#e8f1f8",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${serif.variable} ${sans.variable} ${mono.variable}`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "var d=document.documentElement;if(!matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('motion');" +
              /* Only Chromium bends the backdrop through an SVG filter; other browsers keep frosted glass. */
              "if(navigator.userAgentData&&navigator.userAgentData.brands.some(function(b){return /Chromium/.test(b.brand)}))d.classList.add('refract');" +
              /* A visit that already dropped to lite quality starts there. */
              /* ?quality=full or ?quality=lite pins it, for comparing on one machine. */
              "var q=new URLSearchParams(location.search).get('quality');if(q==='full'||q==='lite')d.dataset.pin=q;" +
              "try{if(q==='lite'||(q!=='full'&&sessionStorage.getItem('arcaven:quality')==='lite'))d.dataset.quality='lite'}catch(e){}",
          }}
        />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <svg className="sr-only" aria-hidden="true" focusable="false">
          {/* The glass panels' refraction: slow, wide noise nudges the backdrop
              sideways, so the koi bend behind the glass the way water and thick
              glass bend light. */}
          <filter id="refract" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.0045 0.007" numOctaves={2} seed={7} result="noise" />
            <feGaussianBlur in="noise" stdDeviation={3} result="waves" />
            <feDisplacementMap in="SourceGraphic" in2="waves" scale={34} xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </svg>
        <KoiPond />
        <Motion />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <CookieBanner />
        <ChatWidget />
        <Quality />
        <LiquidGlass />
        <VisitCount />
      </body>
    </html>
  );
}
