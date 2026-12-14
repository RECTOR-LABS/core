import Link from "next/link";
import { ActivityBar } from "@/components/home/ActivityBar";
import { AchievementCard } from "@/components/home/AchievementCard";
import { ProjectCard } from "@/components/home/ProjectCard";
import { TechStackBar } from "@/components/home/TechStackBar";
import { ContributionGraph } from "@/components/islands/ContributionGraph";
import { loadAchievements } from "@/lib/content/achievements";
import { loadPosts } from "@/lib/content/posts";
import { fetchAvailableYears, fetchContributionGraph, CONTRIBUTION_YEAR_LIMIT } from "@/lib/github/contributions";
import { aggregateStats, currentlyBuilding, fetchRepos, latest } from "@/lib/github/repos";
import { currentStack } from "@/lib/github/tech-stack";

export function PortfolioWritingAndAwards({ achievements }: { achievements: ReturnType<typeof loadAchievements> }) {
  const latestPost = loadPosts().recent(1)[0];
  return (
    <section className="portfolio-section portfolio-notes" aria-label="Writing and awards">
      <div>
        <h2>Journal</h2>
        <p>Notes on code, faith, and building for eternity.</p>
        {latestPost && <Link href={`/journal/${latestPost.slug}`}>{latestPost.title}</Link>}
        <Link href="/journal">Read the Journal →</Link>
      </div>
      <div>
        <h2>Achievements</h2>
        <p>{achievements.winCount} wins across grants, bounties and hackathons in {achievements.yearRange}.</p>
        <div className="flex flex-col gap-3">
          {achievements.all.map((achievement) => <AchievementCard key={achievement.slug} achievement={achievement} />)}
        </div>
      </div>
    </section>
  );
}

export async function PortfolioGitHub({ winnerProjects }: { winnerProjects: ReturnType<typeof loadAchievements>["winnerProjects"] }) {
  const [repos, availableYears] = await Promise.all([fetchRepos(), fetchAvailableYears()]);
  const available = availableYears.slice(0, CONTRIBUTION_YEAR_LIMIT);
  let initial: { year: number; data: NonNullable<Awaited<ReturnType<typeof fetchContributionGraph>>> } | undefined;
  for (const { year } of available) {
    const data = await fetchContributionGraph(year);
    if (data) {
      initial = { year, data };
      break;
    }
  }
  if (!repos.length && !initial) return null;

  const now = new Date();
  const building = currentlyBuilding(repos);
  const techStack = currentStack(repos);

  return (
    <section className="portfolio-section" aria-labelledby="activity-title">
      <div className="portfolio-section-heading"><h2 id="activity-title">Building in public</h2></div>
      {initial && <ContributionGraph
        years={available.map(({ year }) => year === initial.year ? initial : { year })}
        defaultYear={initial.year}
      />}
      {building && <ActivityBar repo={building} stats={aggregateStats(repos)} now={now} />}
      {repos.length > 0 && (
        <div className="mt-6 flex flex-col gap-3">
          {latest(repos, 6).map((repo) => <ProjectCard key={repo.fullName} repo={repo} winnerBadge={winnerProjects[repo.name]} now={now} />)}
        </div>
      )}
      {techStack.primary.length > 0 && <TechStackBar techStack={techStack} />}
    </section>
  );
}
