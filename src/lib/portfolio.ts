import { createCms } from "v0-cms";
import type { z } from "zod";
import config from "../../v0-cms.config";
import type { Work } from "@/lib/content/works";

const cms = createCms({ config });

export type PortfolioCopy = z.infer<typeof config.collections.portfolio.schema>;
export type CaseSummary = z.infer<typeof config.collections.flagships.schema>;
type SummaryEntry = { slug: string; data: CaseSummary };
export type Flagship = { work: Work; summary: CaseSummary };

export function joinFlagships(works: Work[], entries: SummaryEntry[]): Flagship[] {
  const workBySlug = new Map(works.filter((work) => work.status !== "Draft").map((work) => [work.slug, work]));
  return entries.flatMap(({ slug, data }) => {
    const work = workBySlug.get(slug);
    return work && data.status === "published" ? [{ work, summary: data }] : [];
  }).sort((a, b) => a.summary.order - b.summary.order || a.work.slug.localeCompare(b.work.slug));
}

export async function getFlagships(works: Work[]) {
  return joinFlagships(works, await cms.getEntries("flagships"));
}

export async function getCaseSummary(work: Work) {
  const entry = await cms.getEntry("flagships", work.slug);
  return entry ? joinFlagships([work], [entry])[0]?.summary : undefined;
}

export async function getPortfolioCopy(): Promise<PortfolioCopy> {
  const entry = await cms.getEntry("portfolio", "main");
  if (!entry) throw new Error("The portfolio needs .v0-cms/portfolio/main.md.");
  return entry.data;
}
