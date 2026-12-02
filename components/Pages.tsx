import { forwardRef, type ReactNode } from "react";
import { content as c } from "@/lib/content";
import Icon from "./Icon";

type PageProps = { children: ReactNode; hard?: boolean; className?: string };

// Every page of the flipbook must be a forwardRef element so react-pageflip can control it.
export const Page = forwardRef<HTMLDivElement, PageProps>(function Page({ children, hard, className = "" }, ref) {
  return (
    <div ref={ref} className={`pg ${className}`} data-density={hard ? "hard" : "soft"}>
      {children}
    </div>
  );
});

const Folio = ({ n, light }: { n: number; light?: boolean }) => (
  <span className={`folio${light ? " folio-light" : ""}`} aria-hidden="true">
    {String(n).padStart(2, "0")}
    <i /> ATPL
  </span>
);

const Photo = ({ src, alt, pos = "50% 50%", className = "" }: { src: string; alt: string; pos?: string; className?: string }) => (
  <img src={src} alt={alt} className={`bleed ${className}`} style={{ objectPosition: pos }} draggable={false} />
);

export const pages: ReactNode[] = [
  /* 1 · Cover */
  <Page key="cover" hard className="cover">
    <Photo src={c.images.hero} alt="Outdoor AC units installed on a glass building" pos="62% 50%" />
    <div className="veil-cover" />
    <div className="pad cover-in">
      <img src={c.images.logo} alt="Air Trendz ATPL logo" className="chip-logo" draggable={false} />
      <div>
        <p className="eyebrow light">Company brochure</p>
        <h1>
          {c.tagline.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </h1>
        <p className="cover-lead">{c.heroLine}</p>
      </div>
      <p className="cover-foot">
        <b>{c.company}</b>
        <span>{c.city}</span>
      </p>
    </div>
  </Page>,

  /* 2 · Photo */
  <Page key="work" className="dark">
    <Photo src={c.images.about} alt="Technicians lifting a rooftop AC unit into place" pos="55% 50%" />
    <div className="veil-bottom" />
    <div className="caption">
      <p className="eyebrow light">Our work</p>
      <p className="caption-text">Residential and commercial installations across Hyderabad.</p>
    </div>
    <Folio n={2} light />
  </Page>,

  /* 3 · About */
  <Page key="about" className="paper">
    <div className="pad col">
      <p className="eyebrow">About us</p>
      <h2>About Air Trendz</h2>
      <p className="lead">{c.about}</p>
      <ul className="facts">
        {c.facts.map((f) => (
          <li key={f.k}>
            <b>{f.k}</b>
            <span>{f.v}</span>
          </li>
        ))}
      </ul>
      <div className="strip">
        <Photo src={c.images.hero} alt="Rows of outdoor AC units on a steel frame" pos="30% 62%" />
      </div>
    </div>
    <Folio n={3} />
  </Page>,

  /* 4 · Services */
  <Page key="services" className="sand">
    <div className="pad col">
      <p className="eyebrow">What we do</p>
      <h2>Our services</h2>
      <div className="svc">
        {c.services.map((s, i) => (
          <article key={s.name}>
            <span className="svc-ico">
              <Icon name={s.icon} size={22} />
            </span>
            <div>
              <h3>
                <em>0{i + 1}</em> {s.name}
              </h3>
              <p>{s.text}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
    <Folio n={4} />
  </Page>,

  /* 5 · Photo */
  <Page key="tech" className="dark">
    <Photo src={c.images.services} alt="Technician fitting ductwork on a ceiling" pos="58% 40%" />
    <div className="veil-bottom" />
    <div className="caption">
      <p className="eyebrow light">Expert technical support</p>
      <p className="caption-text">Trained technicians who treat every site like their own.</p>
    </div>
    <Folio n={5} light />
  </Page>,

  /* 6 · Products */
  <Page key="products" className="navy">
    <div className="top-photo">
      <Photo src={c.images.hero} alt="Outdoor AC units on a glass facade" pos="50% 38%" />
      <div className="veil-top-photo" />
    </div>
    <div className="pad col tight">
      <p className="eyebrow light">Systems we supply</p>
      <h2>Products &amp; services</h2>
      <ol className="plist">
        {c.products.map((p, i) => (
          <li key={p.name}>
            <em>{String(i + 1).padStart(2, "0")}</em>
            <div>
              <b>{p.name}</b>
              <span>{p.text}</span>
            </div>
          </li>
        ))}
      </ol>
      <p className="also">Also available: {c.alsoSupplied.join(" · ")}</p>
    </div>
    <Folio n={6} light />
  </Page>,

  /* 7 · Why us */
  <Page key="why" className="paper">
    <div className="pad col">
      <p className="eyebrow">Why Air Trendz</p>
      <h2>Why choose us</h2>
      <ul className="why">
        {c.why.map((w) => (
          <li key={w.title}>
            <span className="tick">
              <Icon name="check" size={16} />
            </span>
            <div>
              <b>{w.title}</b>
              <span>{w.text}</span>
            </div>
          </li>
        ))}
      </ul>
      <div className="strip">
        <Photo src={c.images.about} alt="Rooftop AC installation in progress" pos="50% 60%" />
      </div>
    </div>
    <Folio n={7} />
  </Page>,

  /* 8 · Back cover */
  <Page key="contact" hard className="back">
    <Photo src={c.images.hero} alt="" pos="50% 70%" className="faint" />
    <div className="veil-back" />
    <div className="pad col back-in">
      <img src={c.images.logo} alt="Air Trendz ATPL logo" className="chip-logo" draggable={false} />
      <div className="grow">
        <p className="eyebrow light">Contact</p>
        <h2>Get in touch</h2>
        <address>
          <a href={`tel:${c.contact.phone.replace(/\s/g, "")}`}>
            <Icon name="phone" size={20} />
            {c.contact.phone}
          </a>
          <a href={`mailto:${c.contact.email}`}>
            <Icon name="mail" size={20} />
            {c.contact.email}
          </a>
          <a href={`https://${c.contact.website}`} target="_blank" rel="noreferrer">
            <Icon name="globe" size={20} />
            {c.contact.website}
          </a>
          <span>
            <Icon name="pin" size={20} />
            {c.contact.address}
          </span>
        </address>
        <div className="contact-actions">
          <a href={`tel:${c.contact.phone.replace(/\s/g, "")}`}>{c.contactActions.call}</a>
          <a href={`https://wa.me/919580738738?text=${encodeURIComponent(c.contactActions.whatsappMessage)}`} target="_blank" rel="noreferrer">
            {c.contactActions.whatsapp}
          </a>
          <a href={`mailto:${c.contact.email}`}>{c.contactActions.email}</a>
        </div>
      </div>
      <p className="copy">© {new Date().getFullYear()} {c.company}</p>
    </div>
  </Page>,
];

export const sections = c.sections;
const previewImages = [c.images.hero, c.images.about, c.images.hero, c.images.hero, c.images.services, c.images.hero, c.images.about, c.images.hero];
export const pagePreviews = c.pageNames.map((name, index) => ({ name, index, image: previewImages[index] }));
