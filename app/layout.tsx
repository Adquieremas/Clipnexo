import "./globals.css";
import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { metadataBase } from "@/lib/seo";
import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase,
  title: {
    default: "Clipnexo",
    template: "%s | Clipnexo",
  },
  description: "Clipnexo ofrece herramientas gratuitas para creadores de contenido: hashtags, captions, guiones y títulos para TikTok, YouTube, Instagram y Facebook.",
  applicationName: "Clipnexo",
  manifest: "/manifest.webmanifest",
  other: {
    "google-adsense-account": "ca-pub-8294103154537594",
  },
};

export const viewport: Viewport = {
  themeColor: "#0f0f12",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={inter.variable} suppressHydrationWarning>
      <body>
        {children}
        <Script id="consent-default" strategy="beforeInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){window.dataLayer.push(arguments);}
gtag('consent', 'default', {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'denied',
  wait_for_update: 500
});`}
        </Script>
        <Script
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8294103154537594"
          crossOrigin="anonymous"
          strategy="beforeInteractive"
        />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-JQRSPZY9RT"
          strategy="lazyOnload"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){window.dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-JQRSPZY9RT');`}
        </Script>
      </body>
    </html>
  );
}
