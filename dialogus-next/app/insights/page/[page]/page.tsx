import type { Metadata } from "next";
import InsightsListing, { insightsMetadata } from "../../InsightsListing";
import { parsePageParam } from "@/lib/pagination";

export const revalidate = 3600;

// No pages are prebuilt; each one is rendered on first visit, then cached.
export function generateStaticParams() {
  return [];
}

type Props = { params: Promise<{ page: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { page } = await params;
  return {
    ...insightsMetadata,
    title: `Insights - Page ${page} - Current Affairs Analysis & Opinion`,
    alternates: { canonical: `/insights/page/${page}` },
  };
}

export default async function InsightsPagedPage({ params }: Props) {
  const { page } = await params;
  return <InsightsListing page={parsePageParam(page)} />;
}
