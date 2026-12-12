import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import HomePage from "./page";
import WorkIndexPage from "./work/page";
import WorkStory, { generateMetadata, generateStaticParams } from "./work/[slug]/page";
import { loadWorks } from "@/lib/content/works";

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

  it("lists all published work once, with archive controls", async () => {
    const { container } = render(await WorkIndexPage());
    const expected = loadWorks().published.map((work) => `/work/${work.slug}`).sort();
    const rendered = [...container.querySelectorAll('a[href^="/work/"]')].map((link) => link.getAttribute("href")).sort();
    expect(rendered).toEqual(expected);
    expect(container.querySelector(".work-section")).toBeInTheDocument();
  });

  it("keeps canonical and OG metadata, static params, and the original article", async () => {
    const params = Promise.resolve({ slug: "sip-protocol" });
    const metadata = await generateMetadata({ params });
    expect(metadata.alternates?.canonical).toBe("/work/sip-protocol");
    expect(JSON.stringify(metadata.openGraph?.images)).toContain("/og-image.png");
    expect(generateStaticParams()).toEqual(loadWorks().published.map(({ slug }) => ({ slug })));
    render(await WorkStory({ params }));
    expect(screen.getByText("The outcome")).toBeInTheDocument();
    expect(screen.getByRole("region", { name: "Original project story" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Tell me about your project" })).toHaveAttribute("href", "/#contact");
  });
});
