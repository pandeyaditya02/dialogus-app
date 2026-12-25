import ShortsListing from "../../ShortsListing";
import { parsePageParam } from "@/lib/pagination";

export const revalidate = 3600;

// No pages are prebuilt; each one is rendered on first visit, then cached.
export function generateStaticParams() {
  return [];
}

export default async function ShortsPagedPage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  return <ShortsListing currentPage={parsePageParam(page)} />;
}
