import Brochure from "@/components/Brochure";
import { content } from "@/brochures/atpl/content";
import { pages, sections } from "@/brochures/atpl/Pages";

export default function Home() {
  return (
    <>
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
      <section className="sr-only">
        <p>{content.metadata.title}</p>
        <p>{content.metadata.description}</p>
        <h1>{content.tagline.join(" ")}</h1>
        <p>{content.pageCopy.cover.eyebrow}</p>
        <p>{content.heroLine}</p>
        <p>{content.company}</p>
        <p>{content.city}</p>
        <p>{content.pageCopy.work.eyebrow}</p>
        <p>{content.pageCopy.work.caption}</p>
        <h2>{content.pageCopy.about.title}</h2>
        <p>{content.about}</p>
        <p>{content.aboutExperience}</p>
        <ul>
          {content.facts.map((fact) => (
            <li key={fact.k}>{fact.k}: {fact.v}</li>
          ))}
        </ul>
        <h2>{content.pageCopy.services.title}</h2>
        <ul>
          {content.services.map((service) => (
            <li key={service.name}>{service.name}: {service.text}</li>
          ))}
        </ul>
        <p>{content.backCoverActions.bookAppointment}</p>
        <p>{content.pageCopy.expertSupport.eyebrow}</p>
        <p>{content.pageCopy.expertSupport.caption}</p>
        <h2>{content.pageCopy.products.title}</h2>
        <p>{content.pageCopy.products.eyebrow}</p>
        <ol>
          {content.products.map((product) => <li key={product.name}>{product.name}</li>)}
        </ol>
        <p>{content.pageCopy.products.footer}</p>
        <h2>{content.pageCopy.why.title}</h2>
        <ul>
          {content.why.map((item) => (
            <li key={item.title}>{item.title}: {item.text}</li>
          ))}
        </ul>
        <h2>{content.pageCopy.contact.title}</h2>
        <p>{content.contact.phone}</p>
        <p>{content.contact.email}</p>
        <p>{content.contact.website}</p>
        <p>{content.contact.address}</p>
        <p>{content.backCoverActions.callNow}: {content.contact.phone}</p>
        <p>{content.backCoverActions.chatWithUs}</p>
        <p>{content.backCoverActions.bookAppointment}</p>
        <p>{content.backCoverActions.emailUs}</p>
        <p>{content.contact.disclaimer}</p>
      </section>
    </>
  );
}
