import { cache, Suspense } from "react";
import type { Metadata } from "next";
import { FlagshipProjects } from "@/components/home/FlagshipProjects";
import { PortfolioGitHub, PortfolioWritingAndAwards } from "@/components/home/PortfolioExtras";
import { PortfolioHero, PortfolioInquiry, PortfolioProcess } from "@/components/home/PortfolioHome";
import { loadAchievements } from "@/lib/content/achievements";
import { loadWorks } from "@/lib/content/works";
import { numberWithDelimiter } from "@/lib/format";
import { getFlagships, getPortfolioCopy } from "@/lib/portfolio";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 3600;
const getAchievements = cache(() => loadAchievements());

export async function generateMetadata(): Promise<Metadata> {
  const { winCount, totalEarnings } = getAchievements();
  const summary = `${winCount} wins, ~$${numberWithDelimiter(totalEarnings)} earned`;
  const description = `Full-stack builder. Hackathon hunter. ${summary}. Building for eternity.`;
  return pageMetadata({ description, path: "/", ogType: "website" });
}

export default async function HomePage() {
  const [copy, projects] = await Promise.all([getPortfolioCopy(), getFlagships(loadWorks().published)]);
  const achievements = getAchievements();

  return (
    <main className="portfolio portfolio-shell font-mono">
      <PortfolioHero copy={copy} hasSelectedWork={projects.length > 0} />
      <FlagshipProjects projects={projects} showArchiveLink />
      <PortfolioProcess copy={copy} />
      <PortfolioInquiry copy={copy} />
      <PortfolioWritingAndAwards achievements={achievements} />
      <Suspense fallback={null}><PortfolioGitHub winnerProjects={achievements.winnerProjects} /></Suspense>
      <footer className="portfolio-footer">
        <span>RECTORSPACE · Building for Eternity</span>
        <nav aria-label="Social links">
          <a href="https://github.com/rz1989s" target="_blank" rel="noopener">GitHub</a>
          <a href="https://x.com/RZ1989sol" target="_blank" rel="noopener">X</a>
        </nav>
      </footer>
    </main>
  );
}
