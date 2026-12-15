import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import type { PortfolioCopy } from "@/lib/portfolio";

export function PortfolioHero({ copy, hasSelectedWork }: { copy: PortfolioCopy; hasSelectedWork: boolean }) {
  return (
    <>
      <header className="portfolio-nav">
        <Link href="/" aria-label="RECTORSPACE home">RECTORSPACE<span aria-hidden="true">.</span></Link>
        <nav aria-label="Main navigation">
          <Link href="/work">Work</Link>
          <Link href="/journal">Journal</Link>
        </nav>
      </header>
      <section id="main-content" tabIndex={-1} className="portfolio-hero" aria-labelledby="portfolio-offer">
        <div className="portfolio-identity">
          <Image src="/images/rector_profile_image.png" alt="" width={60} height={60} className="portfolio-avatar" />
          <div>
            <p>Assalamu&apos;alaikum! I&apos;m Rector.</p>
            <p className="portfolio-kicker">Building for Eternity</p>
          </div>
        </div>
        <h1 id="portfolio-offer">{copy.offer}</h1>
        <p className="portfolio-lede">{copy.description}</p>
        <div className="portfolio-actions">
          <a href="#contact" className="portfolio-button">Tell me about your project <ArrowUpRight size={18} aria-hidden="true" /></a>
          <Link href={hasSelectedWork ? "#selected-work" : "/work"} className="portfolio-button portfolio-button-secondary">View selected work <ArrowDown size={18} aria-hidden="true" /></Link>
        </div>
      </section>
    </>
  );
}

export function PortfolioProcess({ copy }: { copy: PortfolioCopy }) {
  const steps = [
    [copy.scopeTitle, copy.scopeDescription],
    [copy.buildTitle, copy.buildDescription],
    [copy.shipTitle, copy.shipDescription],
  ];

  return (
    <section className="portfolio-section" aria-labelledby="process-title">
      <div className="portfolio-section-heading"><h2 id="process-title">{copy.processTitle}</h2></div>
      <ol className="portfolio-steps">
        {steps.map(([title, description], index) => (
          <li key={index}>
            <span className="portfolio-step" aria-hidden="true">0{index + 1}</span>
            <h3>{title}</h3>
            <p>{description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function PortfolioInquiry({ copy }: { copy: PortfolioCopy }) {
  return (
    <section id="contact" tabIndex={-1} className="portfolio-inquiry" aria-labelledby="contact-title">
      <p className="portfolio-kicker">Project inquiries</p>
      <h2 id="contact-title">{copy.contactTitle}</h2>
      <p>{copy.contactDescription}</p>
      <a className="portfolio-email" href={`mailto:${copy.contactEmail}?subject=${encodeURIComponent("Project inquiry")}`}>
        {copy.contactEmail} <ArrowUpRight size={20} aria-hidden="true" />
      </a>
    </section>
  );
}
