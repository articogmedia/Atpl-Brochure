import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Source_Sans_3 } from "next/font/google";
import { brochures, catalogCopy } from "@/brochures/registry";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display" });
const body = Source_Sans_3({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.airtrendz.co.in"),
  title: catalogCopy.title,
  description: catalogCopy.metadataDescription,
  icons: {
    icon: brochures[0].iconImage,
    shortcut: brochures[0].iconImage,
    apple: brochures[0].iconImage,
  },
  openGraph: {
    title: catalogCopy.title,
    description: catalogCopy.metadataDescription,
    type: "website",
    siteName: catalogCopy.title,
    images: [{ url: brochures[0].coverImage, alt: brochures[0].coverAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title: catalogCopy.title,
    description: catalogCopy.metadataDescription,
    images: [brochures[0].coverImage],
  },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
