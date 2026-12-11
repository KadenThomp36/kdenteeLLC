import type { Metadata, Viewport } from "next";
import { Onest } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { site, socialImage } from "@/lib/site";
import { META_OFF, META_ON, themeColors, themeInitScript } from "@/lib/theme";

const onest = Onest({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-onest",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    template: `%s | ${site.name}`,
    default: site.defaultTitle,
  },
  description: site.description,
  openGraph: {
    title: site.defaultTitle,
    description: site.description,
    url: "/",
    siteName: site.name,
    locale: "en_US",
    type: "website",
    images: [socialImage],
  },
  twitter: { card: "summary_large_image", images: [socialImage] },
};

// Browser UI colour follows the page's paper: light by default, whatever the system says. A dark
// or auto choice from the footer toggle retargets their media (lib/theme.ts).
export const viewport: Viewport = {
  themeColor: [
    { media: META_ON, color: themeColors.light },
    { media: META_OFF, color: themeColors.dark },
  ],
};


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: themeInitScript sets data-theme on <html> before React hydrates.
    <html lang="en" className={onest.variable} suppressHydrationWarning>
      <head>
        {/* Before first paint: apply a stored theme choice so it never flashes the wrong one. */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        {/* Without JavaScript the site is light and the toggle could do nothing. */}
        <noscript>
          <style>{".theme-toggle{display:none}"}</style>
        </noscript>
      </head>
      <body className="flex min-h-dvh flex-col">
        <a href="#content" className="skip-link">
          Skip to content
        </a>
        <GoogleAnalytics />
        <Header />
        <main id="content" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
