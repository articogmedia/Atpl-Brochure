import Link from "next/link";
import { brochures, catalogCopy } from "@/brochures/registry";

export default function Home() {
  return (
    <main className="catalog-screen" data-brochure="catalog" aria-label={catalogCopy.title}>
      <div className="catalog-content">
        <header className="catalog-header">
          <h1>{catalogCopy.title}</h1>
          <p>{catalogCopy.subtitle}</p>
        </header>
        <div className="brochure-grid">
          {brochures.map((brochure) => {
            const card = (
              <>
                <span className="brochure-number">{String(brochure.number).padStart(2, "0")}</span>
                <span className="brochure-cover">
                  <img src={brochure.coverImage} alt={brochure.coverAlt} />
                </span>
                <span className="brochure-info">
                  <span className="brochure-name">{brochure.name}</span>
                  <span className="brochure-description">{brochure.description}</span>
                  {!brochure.ready && <span className="brochure-status">{catalogCopy.comingSoon}</span>}
                </span>
              </>
            );

            return brochure.ready ? (
              <Link
                key={brochure.slug}
                className="brochure-card brochure-card-link"
                href={`/${brochure.slug}`}
                aria-label={`${brochure.name}: ${brochure.description}`}
              >
                {card}
              </Link>
            ) : (
              <article key={brochure.slug} className="brochure-card brochure-card-disabled" aria-disabled="true">
                {card}
              </article>
            );
          })}
        </div>
      </div>
    </main>
  );
}
