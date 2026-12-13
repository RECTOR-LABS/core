import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CaseSummary, Flagship } from "@/lib/portfolio";

function CaseImage({ summary, detail = false }: { summary: CaseSummary; detail?: boolean }) {
  const { image, imageAlt, imageWidth, imageHeight, imageCaption } = summary;
  if (!image || !imageAlt || !imageWidth || !imageHeight) return null;

  return (
    <figure className={detail ? "portfolio-case-figure" : "portfolio-card-figure"}>
      <Image
        src={image}
        alt={imageAlt}
        width={imageWidth}
        height={imageHeight}
        sizes={detail ? "(min-width: 1024px) 920px, 92vw" : "(min-width: 1200px) 530px, (min-width: 720px) 46vw, 92vw"}
      />
      {detail && imageCaption && <figcaption>{imageCaption}</figcaption>}
    </figure>
  );
}

export function FlagshipProjects({ projects, showArchiveLink = false }: { projects: Flagship[]; showArchiveLink?: boolean }) {
  if (!projects.length) return null;

  return (
    <section id="selected-work" tabIndex={-1} className="portfolio-section" aria-labelledby="selected-work-title">
      <div className="portfolio-section-heading">
        <h2 id="selected-work-title">Selected work</h2>
        {showArchiveLink && <Link className="portfolio-text-link" href="/work">All projects <ArrowUpRight size={16} aria-hidden="true" /></Link>}
      </div>
      <ul className="portfolio-case-grid">
        {projects.map(({ work, summary }) => (
          <li key={work.slug}>
            <Link href={`/work/${work.slug}`} className="portfolio-project" aria-labelledby={`case-title-${work.slug}`}>
              <CaseImage summary={summary} />
              <div className="portfolio-project-body">
                <p className="portfolio-kicker">{work.category} / Prototype</p>
                <h3 id={`case-title-${work.slug}`}>{work.title}</h3>
                <p>{summary.headline}</p>
                <div className="portfolio-project-footer">
                  <span>{summary.award}</span>
                  <ArrowUpRight size={22} aria-hidden="true" />
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function CaseOverview({ summary }: { summary: CaseSummary }) {
  return (
    <section className="portfolio-case-overview" aria-label="Case study summary">
      <dl className="portfolio-facts">
        <div><dt>The problem</dt><dd>{summary.problem}</dd></div>
        <div><dt>My role</dt><dd>{summary.role}</dd></div>
        <div><dt>What I built</dt><dd>{summary.deliverable}</dd></div>
        <div><dt>The outcome</dt><dd>{summary.outcome}</dd></div>
      </dl>
      <CaseImage summary={summary} detail />
    </section>
  );
}

export function ProjectInquiryLink() {
  return <Link href="/#contact" className="portfolio-button">Tell me about your project <ArrowUpRight size={18} aria-hidden="true" /></Link>;
}
