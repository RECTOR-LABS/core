import { createCms } from "v0-cms";
import type { z } from "zod";
import config from "../../v0-cms.config";
import type { Work } from "@/lib/content/works";

const cms = createCms({ config });

export type PortfolioCopy = z.infer<typeof config.collections.portfolio.schema>;
export type CaseSummary = z.infer<typeof config.collections.flagships.schema>;
type SummaryEntry = { slug: string; data: CaseSummary };
export type Flagship = { work: Work; summary: CaseSummary };

// Keep the site renderable if the editable portfolio entry is deleted.
const portfolioDefaults: PortfolioCopy = {
  title: "Main portfolio",
  offer: "I help small teams turn complex ideas into working web products.",
  description: "I work with founders and product teams to take a defined idea or prototype to a first release. I build across the stack, with Web3 experience when the project calls for it.",
  processTitle: "How we work together",
  scopeTitle: "Agree on the first release",
  scopeDescription: "We decide who it’s for, what they need to do, and what can wait. You’ll know what we’re building before I start.",
  buildTitle: "Build and review the core workflow",
  buildDescription: "I build the most important workflow end to end. You try it early, and we use your feedback to fix what isn’t working.",
  shipTitle: "Ship and hand off",
  shipDescription: "I help ship the agreed release and hand over the code, setup notes, and known trade-offs so your team can take it from there.",
  contactTitle: "Tell me about your project",
  contactDescription: "Send me a short email about what you’re building, what’s blocked, and when you’re aiming to release. A link to a brief or prototype is helpful if you have one.",
  contactEmail: "rheza10@gmail.com",
  workTitle: "Work",
  workIntro: "Start with two projects that show how I turn complex requirements into something people can try. Explore the full archive below.",
};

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
  const main = await cms.getEntry("portfolio", "main");
  if (main) return main.data;

  // v0-cms lists slugs in lexical order, independent of editable titles.
  for (const slug of await cms.getEntrySlugs("portfolio")) {
    const entry = await cms.getEntry("portfolio", slug);
    if (entry) return entry.data;
  }
  return portfolioDefaults;
}
