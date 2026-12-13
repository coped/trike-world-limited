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
    icon: {
      url: "https://trikeworldlimited.s3-us-west-1.amazonaws.com/misc/favicon.ico",
      type: "image/x-icon",
    },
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
        <Navbar />
        <Banner />
        <section className="section">
          <div className="columns">
            <div className="column is-2">
              <GalleryMenu />
            </div>
            <div className="column is-10">
              <div className="container">{children}</div>
            </div>
          </div>
        </section>
        <Footer />
      </body>
    </html>
  );
}
