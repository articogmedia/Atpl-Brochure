import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Source_Sans_3 } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display" });
const body = Source_Sans_3({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "Air Trendz Private Limited | AC & HVAC Solutions, Hyderabad",
  description: "Installation, maintenance and repair of air conditioning and HVAC systems in Hyderabad. View our online brochure.",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0c1b36" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
