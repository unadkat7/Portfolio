import type { Metadata, Viewport } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Reveal } from "@/components/reveal";
import { Intro } from "@/components/intro";
import "./globals.css";
const geist = localFont({
  src: "../../public/fonts/geist.woff2",
  variable: "--font-sans",
  display: "swap",
});
const pixel = localFont({
  src: "../../public/fonts/pixelify.woff2",
  variable: "--font-pixel",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL || "http://localhost:3000"),
  title: {
    default: "Jay Unadkat — AI Engineer and Software Developer",
    template: "%s | Jay Unadkat",
  },
  description:
    "Jay Unadkat is an AI engineer and software developer building agent workflows, retrieval systems, and backend software. Explore selected projects and engineering case studies.",
  authors: [{ name: "Jay Unadkat" }],
  openGraph: {
    title: "Jay Unadkat — AI Engineer and Software Developer",
    description:
      "AI engineering projects, backend systems, and the decisions behind them.",
    type: "website",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafaf8" },
    { media: "(prefers-color-scheme: dark)", color: "#050505" },
  ],
};

const themeScript = `(function(){try{var t=localStorage.getItem('jay-theme');document.documentElement.dataset.theme=t==='dark'||t==='light'?t:'dark'}catch(e){document.documentElement.dataset.theme='dark'}})()`;
const introScript = `(function(){if(location.pathname==='/'&&!location.hash&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.dataset.intro='pending';setTimeout(function(){document.documentElement.dataset.intro='done';var c=document.getElementById('portfolio-content');if(c)c.inert=false},6500)}})()`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${pixel.variable}`}
      suppressHydrationWarning
    >
      <head>
        <Script id="theme-init" strategy="beforeInteractive">
          {themeScript}
        </Script>
        <script
          id="intro-init"
          dangerouslySetInnerHTML={{ __html: introScript }}
        />
      </head>
      <body>
        <Intro />
        <div id="portfolio-content">
          <a className="skip-link" href="#main">
            Skip to content
          </a>
          <Header />
          {children}
          <Footer />
          <Reveal />
        </div>
      </body>
    </html>
  );
}
