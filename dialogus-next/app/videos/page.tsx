import VideosListing, { videosMetadata } from "./VideosListing";

// Static page, regenerated at most once an hour (YouTube data is cached 12h).
export const revalidate = 3600;

export const metadata = videosMetadata;

export default function VideosPage() {
  return <VideosListing currentPage={1} />;
}
