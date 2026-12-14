import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main-content" tabIndex={-1} className="portfolio portfolio-shell font-mono">
      <section className="portfolio-hero" aria-labelledby="not-found-title">
        <p className="portfolio-kicker">RectorSpace / 404</p>
        <h1 id="not-found-title">Page not found</h1>
        <p className="portfolio-lede">That address may have moved. Find your way back from one of these pages.</p>
        <nav className="portfolio-actions" aria-label="Find your way back">
          <Link href="/" className="portfolio-button">Home</Link>
          <Link href="/work" className="portfolio-button portfolio-button-secondary">Work</Link>
          <Link href="/journal" className="portfolio-button portfolio-button-secondary">Journal</Link>
        </nav>
      </section>
    </main>
  );
}
