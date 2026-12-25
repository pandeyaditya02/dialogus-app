import type { Metadata } from "next";
import ShortsListing, { shortsMetadata } from "./ShortsListing";

export const metadata: Metadata = shortsMetadata;

// Static page, regenerated at most once an hour (YouTube data is cached 12h).
export const revalidate = 3600;

export default function ShortsPage() {
  return <ShortsListing currentPage={1} />;
}
