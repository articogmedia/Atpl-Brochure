import Brochure from "@/components/Brochure";
import { content } from "@/brochures/atpl/content";
import { pages, sections } from "@/brochures/atpl/Pages";

export default function Home() {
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
