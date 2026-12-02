import Link from "next/link";
import { content } from "@/brochures/atpl/content";

export default function NotFound() {
  return (
    <main className="not-found-screen" data-brochure="atpl">
      <h1>{content.notFound.title}</h1>
      <p>{content.notFound.message}</p>
      <Link href="/">{content.notFound.backToHome}</Link>
    </main>
  );
}
