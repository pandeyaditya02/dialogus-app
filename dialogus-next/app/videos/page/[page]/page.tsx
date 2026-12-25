import type { Metadata } from "next";
import VideosListing, { videosMetadata } from "../../VideosListing";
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
    ...videosMetadata,
    title: `Videos - Page ${page} - Watch Dialogus Shows`,
    alternates: { canonical: `/videos/page/${page}` },
  };
}

export default async function VideosPagedPage({ params }: Props) {
  const { page } = await params;
  return <VideosListing currentPage={parsePageParam(page)} />;
}
