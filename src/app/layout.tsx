import type { Metadata, Viewport } from "next";
import { Hedvig_Letters_Serif, Instrument_Sans } from "next/font/google";

import { configuredSiteUrl, siteUrl } from "@/lib/site-url";

import "./globals.css";

const display = Hedvig_Letters_Serif({
  variable: "--font-hedvig",
  subsets: ["latin"],
  weight: "400",
});

const body = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
});

const title = "Landscaping Milton Keynes | AJH Landscapes Ltd, Bletchley";
const description =
  "Landscapers in Milton Keynes for patios, garden makeovers, fencing, decking and artificial grass. Rated 4.9/5 on Google. Request a free quote.";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: title, template: "%s | AJH Landscapes Ltd" },
  description,
  applicationName: "AJH Landscapes Ltd",
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: "AJH Landscapes Ltd",
    title,
    description,
    ...(configuredSiteUrl && { url: "/" }),
  },
  twitter: { card: "summary_large_image", title, description },
  // Until a live domain is configured this is a preview, so keep it out of search.
  ...(configuredSiteUrl
    ? { alternates: { canonical: "/" } }
    : { robots: { index: false, follow: false } }),
};

export const viewport: Viewport = {
  themeColor: "#16291f",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-GB"
      data-scroll-behavior="smooth"
      className={`${display.variable} ${body.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
