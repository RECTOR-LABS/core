import path from "node:path";
import { describe, expect, it } from "vitest";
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

  it("loads the editable inquiry address", async () => {
    expect((await getPortfolioCopy()).contactEmail).toBe("rheza10@gmail.com");
  });
});
