import type { Metadata } from "next";
import { FACEBOOK_URL, SITE_URL } from "@/lib/site";

const S3 = "https://trikeworldlimited.s3-us-west-1.amazonaws.com";

/** The business, described for search engines. Keep it in step with the visible pages. */
const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#business`,
  name: "Trike World Ltd.",
  url: SITE_URL,
  logo: `${S3}/misc/trikeworldltd-logo.png`,
  image: [
    `${S3}/home_images/IMG_0101-1200x900-comp.jpg`,
    `${S3}/home_images/20180712_111632-1200x675-comp.jpg`,
    `${S3}/galleries/red_trike/IMG_20190414_145549454-1000x750.jpg`,
  ],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bisbee",
    addressRegion: "AZ",
    postalCode: "85603",
    addressCountry: "US",
  },
  sameAs: [FACEBOOK_URL],
};

/** The site address and default description, merged into the root layout's metadata. */
export const seoMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  description:
    "Trike World Limited is helping people build the V8-powered trike chopper motorcycles they've always dreamed of. Contact Dennis Cope for information today.",
};

/** The JSON-LD structured data. */
export default function SeoMarkup() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c") }}
    />
  );
}
