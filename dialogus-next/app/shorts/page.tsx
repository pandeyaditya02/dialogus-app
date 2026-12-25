import ShortsListing from "./ShortsListing";

// Static page, regenerated at most once an hour (YouTube data is cached 12h).
export const revalidate = 3600;

export default function ShortsPage() {
  return <ShortsListing currentPage={1} />;
}
