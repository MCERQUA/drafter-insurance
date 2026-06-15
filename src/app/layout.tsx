import type { Metadata } from "next";
import { headingFont, bodyFont } from "@/lib/fonts";
import { SmoothScroll } from "@/components/animations/SmoothScroll";
import { JsonLd } from "@/components/JsonLd";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://drafterinsurance.com"),
  title: {
    default: "Drafter Insurance | Professional Liability & Coverage for Drafting Professionals",
    template: "%s | DrafterInsurance.com",
  },
  description:
    "Get comprehensive drafter insurance covering professional liability, E&O, general liability and more. Licensed all 50 states. 15-minute quotes. 2-hour claims response. Call 844-967-5247.",
  keywords: [
    "drafter insurance",
    "CAD drafter insurance",
    "architectural drafter insurance",
    "drafting professional liability insurance",
    "drafter E&O insurance",
    "professional liability insurance for drafters",
    "drafting business insurance",
    "freelance drafter insurance",
  ],
  authors: [{ name: "Contractor's Choice Agency" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://drafterinsurance.com",
    siteName: "DrafterInsurance.com",
    title: "Drafter Insurance | Professional Liability & Coverage for Drafting Professionals",
    description:
      "Specialized insurance for drafting professionals. Professional liability, E&O, general liability and more. Licensed all 50 states. 15-minute quotes.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Drafter Insurance | Professional Liability & Coverage for Drafting Professionals",
    description:
      "Specialized insurance for drafting professionals. Professional liability, E&O, general liability and more. Licensed all 50 states. 15-minute quotes.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${headingFont.variable} ${bodyFont.variable}`}>
      <body className="antialiased">
        <JsonLd />
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
