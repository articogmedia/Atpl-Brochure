import Link from "next/link";
import { catalogCopy } from "@/brochures/registry";

export default function NotFound() {
  return (
    <main className="not-found-screen" data-brochure="catalog">
      <h1>{catalogCopy.notFoundTitle}</h1>
      <p>{catalogCopy.notFoundMessage}</p>
      <Link href="/">{catalogCopy.backToHome}</Link>
    </main>
  );
}
