import { Hero } from "@/components/home/Hero";

/**
 * Home page ("/"). The (public) folder is a route group: it organises files without adding to the URL.
 *
 * Pages own the single <main> landmark; each section below is its own component in src/components/home.
 * Still to build from the design canvas: ImportSteps, JustListed, Glossary preview, SellerBand.
 */
export default function HomePage() {
  return (
    <main>
      <Hero />
    </main>
  );
}
