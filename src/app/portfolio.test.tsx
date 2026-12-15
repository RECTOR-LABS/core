import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import HomePage, { generateMetadata as generateHomeMetadata } from "./page";
import WorkIndexPage, { generateMetadata as generateWorkMetadata } from "./work/page";
import WorkStory, { generateMetadata, generateStaticParams } from "./work/[slug]/page";
import { loadWorks } from "@/lib/content/works";
import { getPortfolioCopy } from "@/lib/portfolio";

vi.mock("@/components/home/PortfolioExtras", async (importOriginal) => ({
  ...await importOriginal<typeof import("@/components/home/PortfolioExtras")>(),
  PortfolioGitHub: () => null,
}));
vi.mock("@/lib/github/repos", async (importOriginal) => ({
  ...await importOriginal<typeof import("@/lib/github/repos")>(),
  fetchRepos: vi.fn().mockResolvedValue([]),
}));
vi.mock("@/lib/github/contributions", () => ({
  fetchAvailableYears: vi.fn().mockResolvedValue([]),
  fetchContributions: vi.fn(),
  CONTRIBUTION_YEAR_LIMIT: 5,
  fetchContributionGraph: vi.fn().mockResolvedValue(null),
}));

describe("client portfolio routes", () => {
  it("offers work and email when GitHub activity is unavailable", async () => {
    const { PortfolioGitHub } = await vi.importActual<typeof import("@/components/home/PortfolioExtras")>("@/components/home/PortfolioExtras");
    expect(await PortfolioGitHub({ winnerProjects: {} })).toBeNull();
    render(await HomePage());
    const selected = within(screen.getByRole("region", { name: "Selected work" }));
    expect(selected.getByRole("link", { name: "SIP Protocol" })).toHaveAttribute("href", "/work/sip-protocol");
    expect(selected.getByRole("link", { name: "OpenBudget.ID" })).toHaveAttribute("href", "/work/openbudget-id");
    expect(screen.getByRole("link", { name: "Tell me about your project" })).toHaveAttribute("href", "#contact");
    expect(screen.getByRole("link", { name: "rheza10@gmail.com" })).toHaveAttribute("href", "mailto:rheza10@gmail.com?subject=Project%20inquiry");
  });

  it("keeps every published winner in the archive, including selected winners", async () => {
    render(await WorkIndexPage());
    const { published } = loadWorks();
    const winnerArchive = within(screen.getByRole("heading", { name: /Hackathon & Bounty Wins/ }).closest("section")!);
    const selected = within(screen.getByRole("region", { name: "Selected work" }));
    const winnerLinks = winnerArchive.getAllByRole("link").map((link) => link.getAttribute("href"));
    expect(winnerLinks).toEqual(published.filter(({ status }) => status === "Winner").map(({ slug }) => `/work/${slug}`));
    expect(selected.getByRole("link", { name: "SIP Protocol" })).toHaveAttribute("href", "/work/sip-protocol");
    expect(winnerArchive.getByRole("link", { name: /SIP Protocol/ })).toHaveAttribute("href", "/work/sip-protocol");
  });

  it("keeps non-featured active work in the filterable archive", async () => {
    render(await WorkIndexPage());
    const activeArchive = within(screen.getByRole("heading", { name: /Active Projects/ }).closest("section")!);
    const selected = within(screen.getByRole("region", { name: "Selected work" }));
    const selectedLinks = new Set(selected.getAllByRole("link").map((link) => link.getAttribute("href")));
    const expected = loadWorks().published
      .filter(({ status, slug }) => status !== "Winner" && !selectedLinks.has(`/work/${slug}`))
      .map(({ slug }) => `/work/${slug}`)
      .sort();
    expect(activeArchive.getAllByRole("link").map((link) => link.getAttribute("href")).sort()).toEqual(expected);
    expect(activeArchive.getByRole("button", { name: "All" })).toBeInTheDocument();
  });

  it.each([
    ["/", "description", generateHomeMetadata],
    ["/work", "workIntro", generateWorkMetadata],
  ] as const)("uses portfolio copy for %s search and share descriptions", async (path, field, generateRouteMetadata) => {
    const [copy, metadata] = await Promise.all([getPortfolioCopy(), generateRouteMetadata()]);
    expect(metadata.description).toBe(copy[field]);
    expect(metadata.alternates?.canonical).toBe(path);
    expect(metadata.openGraph).toMatchObject({
      type: "website",
      url: path,
      description: copy[field],
      images: [{ url: "/og-image.png" }],
    });
    expect(metadata.twitter?.description).toBe(copy[field]);
  });

  it("keeps canonical and OG metadata, static params, and the original article", async () => {
    const params = Promise.resolve({ slug: "sip-protocol" });
    const metadata = await generateMetadata({ params });
    expect(metadata.alternates?.canonical).toBe("/work/sip-protocol");
    expect(JSON.stringify(metadata.openGraph?.images)).toContain("/social/work/sip-protocol");
    expect(generateStaticParams()).toEqual(loadWorks().published.map(({ slug }) => ({ slug })));
    render(await WorkStory({ params }));
    expect(screen.getByText("The outcome")).toBeInTheDocument();
    expect(screen.getByRole("region", { name: "Original project story" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Tell me about your project" })).toHaveAttribute("href", "/#contact");
  });
});
