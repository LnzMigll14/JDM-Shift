import { GlossaryPreview } from "@/components/glossary/GlossaryPreview";
import { Hero } from "@/components/home/Hero";
import { ImportSteps } from "@/components/home/ImportSteps";
import { JustListed } from "@/components/home/JustListed";
import { SellerCta } from "@/components/home/SellerCta";

/**
 * Home page ("/"). The (public) folder is a route group: it organises files without adding to the URL.
 *
 * Pages own the single <main> landmark; each section below is its own component in src/components/home.
 */
export default function HomePage() {
  return (
    <main>
      <Hero />
      <ImportSteps />
      <JustListed />
      <GlossaryPreview />
      <SellerCta />
    </main>
  );
}
