import { loadPosts } from "@/lib/content/posts";
import { loadWorks } from "@/lib/content/works";
import { renderContentCard } from "@/lib/og/render";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return [
    ...loadWorks().published.map(({ slug }) => ({ section: "work", slug })),
    ...loadPosts().published.map(({ slug }) => ({ section: "journal", slug })),
  ];
}

export async function GET(_request: Request, { params }: { params: Promise<{ section: string; slug: string }> }) {
  const { section, slug } = await params;
  if (section !== "work" && section !== "journal") return new Response(null, { status: 404 });

  const entries = section === "work" ? loadWorks().published : loadPosts().published;
  const entry = entries.find((item) => item.slug === slug);
  return entry ? renderContentCard(entry.title, section) : new Response(null, { status: 404 });
}
