import type { Metadata } from "next";
import { business } from "@/data/business";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(business.siteUrl),
  manifest: "/site.webmanifest",
  title: "Raj Vision | Fibre Internet & Cable TV in Vellamadai, Coimbatore",
  description:
    "Compare Readylink fibre internet plans and enquire about cable TV in Vellamadai, Coimbatore. Contact Raj Vision about a connection.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Raj Vision | Vellamadai, Coimbatore",
    description:
      "Fibre internet plan comparisons and local cable TV enquiries in Vellamadai, Coimbatore.",
    locale: "en_IN",
    type: "website",
    url: "/",
    siteName: business.displayName,
    images: [
      {
        url: "/images/raj-vision-social.png",
        width: 1200,
        height: 630,
        alt: "Raj Vision Cable TV",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Raj Vision | Vellamadai, Coimbatore",
    description:
      "Fibre internet plan comparisons and local cable TV enquiries in Vellamadai, Coimbatore.",
    images: ["/images/raj-vision-social.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN">
      <body>{children}</body>
    </html>
  );
}
