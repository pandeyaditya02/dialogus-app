import type { Metadata } from "next";
import ShortsListing, { shortsMetadata } from "../../ShortsListing";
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
    ...shortsMetadata,
    title: `Shorts - Page ${page} - Quick Insights & Highlights`,
    alternates: { canonical: `/shorts/page/${page}` },
  };
}

export default async function ShortsPagedPage({ params }: Props) {
  const { page } = await params;
  return <ShortsListing currentPage={parsePageParam(page)} />;
}
