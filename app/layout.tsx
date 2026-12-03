import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Source_Sans_3 } from "next/font/google";
import { content } from "@/brochures/atpl/content";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display" });
const body = Source_Sans_3({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.airtrendz.co.in"),
  title: content.metadata.title,
  description: content.metadata.description,
  icons: {
    icon: content.images.logo,
    shortcut: content.images.logo,
    apple: content.images.logo,
  },
  openGraph: {
    title: content.metadata.title,
    description: content.metadata.description,
    type: "website",
    siteName: content.company,
    images: [{ url: content.images.hero, alt: content.metadata.imageAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title: content.metadata.title,
    description: content.metadata.description,
    images: [content.images.hero],
  },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <head>
        <link rel="preload" as="image" href={content.images.hero} fetchPriority="high" />
      </head>
      <body>{children}</body>
    </html>
  );
}
