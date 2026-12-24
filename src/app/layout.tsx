import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata } from "next";
import Banner from "@/components/Banner";
import Footer from "@/components/Footer";
import GalleryMenu from "@/components/GalleryMenu";
import Navbar from "@/components/Navbar";
import SeoMarkup, { seoMetadata } from "@/components/SeoMarkup";
import { fullTitle } from "@/lib/title";
import "@/styles/application.scss";

export const metadata: Metadata = {
  ...seoMetadata,
  title: fullTitle(),
  icons: {
    icon: { url: "/favicon.ico", type: "image/x-icon" },
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="light">
      <head>
        {/* eslint-disable-next-line @next/next/no-page-custom-font -- the root layout covers every page */}
        <link href="https://fonts.googleapis.com/css?family=Lora&display=swap" rel="stylesheet" />
        <SeoMarkup />
      </head>
      <body className="has-navbar-fixed-top">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Navbar />
        <Banner />
        <section className="section">
          <div className="columns">
            <div className="column is-2">
              <GalleryMenu />
            </div>
            <main id="main-content" className="column is-10" tabIndex={-1}>
              <div className="container">{children}</div>
            </main>
          </div>
        </section>
        <Footer />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
