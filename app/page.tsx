import Brochure from "@/components/Brochure";
import { content as c } from "@/lib/content";

export default function Home() {
  return (
    <>
      <Brochure />
      {/* Plain-text copy for search engines and screen readers */}
      <div className="sr-only">
        <h1>{c.company} — AC & HVAC solutions in Hyderabad</h1>
        <p>{c.about}</p>
        <h2>Services</h2>
        <ul>{c.services.map((s) => <li key={s.name}>{s.name}: {s.text}</li>)}</ul>
        <h2>Products</h2>
        <ul>{c.products.map((p) => <li key={p.name}>{p.name}</li>)}</ul>
        <h2>Contact</h2>
        <p>{c.contact.phone} · {c.contact.email} · {c.contact.address}</p>
      </div>
    </>
  );
}
