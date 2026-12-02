import type { Metadata } from "next";
import Brochure from "@/components/Brochure";
import { content } from "@/brochures/atpl/content";
import { pages, sections } from "@/brochures/atpl/Pages";

export const metadata: Metadata = {
  title: content.metadata.title,
  description: content.metadata.description,
  openGraph: {
    title: content.metadata.title,
    description: content.metadata.description,
    siteName: content.company,
    type: "website",
    images: [{ url: content.images.hero, alt: content.metadata.imageAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title: content.metadata.title,
    description: content.metadata.description,
    images: [content.images.hero],
  },
};

export default function AtplBrochure() {
  return (
    <Brochure
      slug="atpl"
      pages={pages}
      sections={sections}
      contact={content.contact}
      content={content}
      backgroundImage={content.images.hero}
      watermarkImage={content.images.logo}
      logoImage={content.images.logo}
      logoAlt={content.imageAlt.coverLogo}
    />
  );
}
