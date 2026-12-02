import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Source_Sans_3 } from "next/font/google";
import { content as c } from "@/lib/content";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display" });
const body = Source_Sans_3({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.airtrendz.co.in"),
  title: c.metadata.title,
  description: c.metadata.description,
  icons: { icon: c.images.logo, shortcut: c.images.logo, apple: c.images.logo },
  openGraph: {
    title: c.metadata.title,
    description: c.metadata.description,
    type: "website",
    siteName: c.company,
    images: [{ url: c.images.hero, alt: c.metadata.imageAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title: c.metadata.title,
    description: c.metadata.description,
    images: [c.images.hero],
  },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0c1b36" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
