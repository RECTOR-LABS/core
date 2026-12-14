import { CONTRIBUTION_YEAR_LIMIT, fetchAvailableYears, fetchContributionGraph } from "@/lib/github/contributions";

export async function GET(_request: Request, { params }: { params: Promise<{ year: string }> }) {
  const { year: rawYear } = await params;
  if (!/^\d{4}$/.test(rawYear)) return new Response(null, { status: 404 });

  const year = Number(rawYear);
  const available = await fetchAvailableYears();
  if (!available.length) return new Response(null, { status: 503 });
  if (!available.slice(0, CONTRIBUTION_YEAR_LIMIT).some((entry) => entry.year === year)) {
    return new Response(null, { status: 404 });
  }

  const data = await fetchContributionGraph(year);
  if (!data) return new Response(null, { status: 503 });

  return Response.json(data, {
    headers: { "Cache-Control": "public, max-age=300, s-maxage=3600, stale-while-revalidate=600" },
  });
}
