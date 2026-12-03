import { forwardRef, type ReactNode } from "react";
import { content as c } from "./content";
import Icon from "@/components/Icon";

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
    <i /> {c.short}
  </span>
);

const Photo = ({
  src,
  alt,
  width,
  height,
  loading = "lazy",
  pos = "50% 50%",
  className = "",
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  loading?: "eager" | "lazy";
  pos?: string;
  className?: string;
}) => (
  <img
    src={src}
    alt={alt}
    width={width}
    height={height}
    loading={loading}
    decoding="async"
    className={`bleed ${className}`}
    style={{ objectPosition: pos }}
    draggable={false}
  />
);

export const pages: ReactNode[] = [
  /* 1 · Cover */
  <Page key="cover" hard className="cover">
    <Photo src={c.images.hero} alt={c.imageAlt.cover} width={1321} height={844} loading="eager" pos="62% 50%" />
    <div className="veil-cover" />
    <div className="pad cover-in">
      <img src={c.images.logo} alt={c.imageAlt.coverLogo} width={900} height={376} loading="eager" decoding="async" className="chip-logo" draggable={false} />
      <div>
        <p className="eyebrow light">{c.pageCopy.cover.eyebrow}</p>
        <h1>
          {c.coverHeadline.map((t) => (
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
    <Photo src={c.images.about} alt={c.imageAlt.work} width={1261} height={829} loading="eager" pos="55% 50%" />
    <div className="veil-bottom" />
    <div className="caption">
      <p className="eyebrow light">{c.pageCopy.work.eyebrow}</p>
      <p className="caption-text">{c.pageCopy.work.caption}</p>
    </div>
    <Folio n={2} light />
  </Page>,

  /* 3 · About */
  <Page key="about" className="paper about-page">
    <div className="pad col">
      {c.pageCopy.about.eyebrow && <p className="eyebrow">{c.pageCopy.about.eyebrow}</p>}
      <h2>{c.pageCopy.about.title}</h2>
      <p className="lead">{c.about}</p>
      <p className="body about-experience">{c.aboutExperience}</p>
      <ul className="facts">
        {c.facts.map((f) => (
          <li key={f.k}>
            <b>{f.k}</b>
            <span>{f.v}</span>
          </li>
        ))}
      </ul>
      <div className="strip">
        <Photo src={c.images.hero} alt={c.imageAlt.about} width={1321} height={844} loading="eager" pos="30% 62%" />
      </div>
    </div>
    <Folio n={3} />
  </Page>,

  /* 4 · Services */
  <Page key="services" className="sand service-page">
    <div className="pad col">
      {c.pageCopy.services.eyebrow && <p className="eyebrow">{c.pageCopy.services.eyebrow}</p>}
      <h2>{c.pageCopy.services.title}</h2>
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
      <a className="booking-cta" href={`https://wa.me/${c.contact.bookWhatsapp}`} target="_blank" rel="noreferrer">
        {c.backCoverActions.bookAppointment}
      </a>
    </div>
    <Folio n={4} />
  </Page>,

  /* 5 · Photo */
  <Page key="tech" className="dark">
    <Photo src={c.images.services} alt={c.imageAlt.expertSupport} width={1219} height={829} pos="58% 40%" />
    <div className="veil-bottom" />
    <div className="caption">
      <p className="eyebrow light">{c.pageCopy.expertSupport.eyebrow}</p>
      <p className="caption-text">{c.pageCopy.expertSupport.caption}</p>
    </div>
    <Folio n={5} light />
  </Page>,

  /* 6 · Products */
  <Page key="products" className="navy products-page">
    <div className="top-photo">
      <Photo src={c.images.hero} alt={c.imageAlt.products} width={1321} height={844} pos="50% 38%" />
      <div className="veil-top-photo" />
    </div>
    <div className="pad col tight">
      <p className="eyebrow light">{c.pageCopy.products.eyebrow}</p>
      <h2>{c.pageCopy.products.title}</h2>
      <ol className="plist">
        {c.products.map((p, i) => (
          <li key={p.name}>
            <em>{String(i + 1).padStart(2, "0")}</em>
            <b>{p.name}</b>
          </li>
        ))}
      </ol>
      <p className="also">{c.pageCopy.products.footer}</p>
    </div>
    <Folio n={6} light />
  </Page>,

  /* 7 · Why us */
  <Page key="why" className="paper why-page">
    <div className="pad col">
      {c.pageCopy.why.eyebrow && <p className="eyebrow">{c.pageCopy.why.eyebrow}</p>}
      <h2>{c.pageCopy.why.title}</h2>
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
        <Photo src={c.images.about} alt={c.imageAlt.why} width={1261} height={829} pos="50% 60%" />
      </div>
    </div>
    <Folio n={7} />
  </Page>,

  /* 8 · Back cover */
  <Page key="contact" hard className="back">
    <Photo src={c.images.hero} alt={c.imageAlt.contactBackground} width={1321} height={844} pos="50% 70%" className="faint" />
    <div className="veil-back" />
    <div className="pad col back-in">
      <img src={c.images.logo} alt={c.imageAlt.backLogo} width={900} height={376} loading="lazy" decoding="async" className="chip-logo" draggable={false} />
      <div className="grow">
        {c.pageCopy.contact.eyebrow && <p className="eyebrow light">{c.pageCopy.contact.eyebrow}</p>}
        <h2>{c.pageCopy.contact.title}</h2>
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
          <a href={`tel:${c.contact.phone.replace(/\s/g, "")}`}>{c.backCoverActions.callNow}</a>
          <a href={`https://wa.me/${c.contact.chatWhatsapp}`} target="_blank" rel="noreferrer">
            {c.backCoverActions.chatWithUs}
          </a>
          <a href={`https://wa.me/${c.contact.bookWhatsapp}`} target="_blank" rel="noreferrer">
            {c.backCoverActions.bookAppointment}
          </a>
          <a href={`mailto:${c.contact.email}`}>{c.backCoverActions.emailUs}</a>
        </div>
      </div>
      <div className="back-footer">
        <p className="disclaimer">{c.contact.disclaimer}</p>
      </div>
    </div>
  </Page>,
];

export const sections = c.sections;
