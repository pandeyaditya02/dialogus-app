import InsightsListing, { insightsMetadata } from "./InsightsListing";

// Static page, regenerated at most once an hour. Publishing a post from the
// admin panel also refreshes it immediately (see app/api/publish-blog).
export const revalidate = 3600;

export const metadata = insightsMetadata;

export default function InsightsPage() {
  return <InsightsListing page={1} />;
}
