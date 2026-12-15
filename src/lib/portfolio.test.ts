import { mkdirSync, mkdtempSync, renameSync, rmSync, unlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import matter from "gray-matter";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { loadWorks } from "@/lib/content/works";
import { getCaseSummary, getFlagships, getPortfolioCopy, joinFlagships } from "@/lib/portfolio";

const realWorks = loadWorks();

describe("portfolio content", () => {
  it("joins only published summaries to published works, in CMS order", async () => {
    const [sip, budget] = await getFlagships(realWorks.all);
    const { all } = loadWorks(path.join(process.cwd(), "src/lib/content/__fixtures__/work"));
    const entries = [
      { slug: "beta-project", data: { ...sip.summary, status: "draft" as const } },
      { slug: "delta-no-dates", data: budget.summary },
      { slug: "gamma-draft", data: sip.summary },
      { slug: "not-a-work", data: sip.summary },
      { slug: "alpha-project", data: sip.summary },
    ];
    expect(joinFlagships(all, entries).map(({ work }) => work.slug)).toEqual(["alpha-project", "delta-no-dates"]);
    expect([sip.work.slug, budget.work.slug]).toEqual(["sip-protocol", "openbudget-id"]);
  });

  it("keeps article-only works on the original layout", async () => {
    const core = realWorks.find("core");
    expect(core).toBeDefined();
    expect(await getCaseSummary(core!)).toBeUndefined();
  });
});

describe("editable portfolio copy", () => {
  let cmsDir: string;

  function entryPath(slug: string) {
    return path.join(cmsDir, "portfolio", `${slug}.md`);
  }

  function writeEntry(slug: string, title: string, contactEmail: string) {
    writeFileSync(entryPath(slug), matter.stringify("", {
      title,
      offer: "Build a first release",
      description: "Bring a prototype to production.",
      processTitle: "Process",
      scopeTitle: "Plan",
      scopeDescription: "Agree on a scope.",
      buildTitle: "Build",
      buildDescription: "Build the main workflow.",
      shipTitle: "Ship",
      shipDescription: "Hand over the code.",
      contactTitle: "Contact",
      contactDescription: "Email us.",
      contactEmail,
      workTitle: "Work",
      workIntro: "See recent work.",
    }));
  }

  beforeEach(() => {
    cmsDir = mkdtempSync(path.join(tmpdir(), "portfolio-cms-"));
    mkdirSync(path.join(cmsDir, "portfolio"));
    vi.stubEnv("V0_CMS_DIR", cmsDir);
    writeEntry("main", "Editable portfolio", "editor@example.com");
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    rmSync(cmsDir, { recursive: true, force: true });
  });

  it("keeps edited contact details when the CMS entry is renamed", async () => {
    renameSync(entryPath("main"), entryPath("updated-portfolio"));

    expect((await getPortfolioCopy()).contactEmail).toBe("editor@example.com");
  });

  it("uses the checked-in portfolio copy if the only editable entry is deleted", async () => {
    unlinkSync(entryPath("main"));

    expect(await getPortfolioCopy()).toMatchObject({
      offer: "I help small teams turn complex ideas into working web products.",
      contactEmail: "rheza10@gmail.com",
    });
  });

  it("prefers the main entry over another editable entry", async () => {
    writeEntry("alternate", "Alternate portfolio", "alternate@example.com");

    expect((await getPortfolioCopy()).contactEmail).toBe("editor@example.com");
  });

  it("chooses the first slug, not the first title, when main is absent", async () => {
    renameSync(entryPath("main"), entryPath("first"));
    writeEntry("second", "Another portfolio", "alternate@example.com");

    expect((await getPortfolioCopy()).contactEmail).toBe("editor@example.com");
  });
});
