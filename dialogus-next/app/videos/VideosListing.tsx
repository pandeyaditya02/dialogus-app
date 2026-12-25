// app/videos/page.tsx
import { Suspense } from "react";
import { notFound } from "next/navigation";
import VideosGrid from "./VideosGrid";
import VideoSkeleton from "./VideoSkeleton";
import { fetchYouTubeVideos } from '@/lib/youtubeService';
import type { Metadata } from "next";

export const videosMetadata: Metadata = {
  title: "Videos - Watch Dialogus Shows",
  description:
    "Watch the complete collection of Dialogus shows covering politics, business, law, and culture with data-driven analysis.",
  alternates: {
    canonical: "/videos",
  },
  openGraph: {
    title: "Videos - Watch Dialogus Shows",
    description:
      "Watch the complete collection of Dialogus shows covering politics, business, law, and culture.",
    type: "website",
  },
};

// Rendered by /videos (page 1) and /videos/page/[page]. Takes the page number
// as a prop instead of reading searchParams, so both routes can be statically
// cached (ISR) instead of rendered on every request.
export default async function VideosListing({ currentPage }: { currentPage: number }) {
  // Note: the playlist ID always comes from env/defaults, never from the URL.
  const { videos, nextPageToken, prevPageToken, totalPages, error } =
    await fetchYouTubeVideos(currentPage);

  if (error === "Page not found") {
    notFound();
  }

  if (error) {
    return (
      <main className="pt-24">
        <section className="py-20 md:py-28">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-4xl text-gray-900 mb-4">
                Error Loading Videos
              </h2>
              <p className="text-gray-600">{error}</p>
            </div>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="pt-24">
      <section id="videos" className="py-20 md:py-28">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="section-title text-3xl md:text-5xl mb-4 font-bold">
              Watch It All
            </h2>
            <p className="text-gray-600 text-lg md:text-xl">
              Binge the complete collection of Dialogus shows here
            </p>
          </div>

          <Suspense
            key={currentPage}
            fallback={
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-12">
                {[...Array(9)].map((_, i) => <VideoSkeleton key={i} />)}
              </div>
            }
          >
            <VideosGrid
              videos={videos}
              currentPage={currentPage}
              nextPageToken={nextPageToken}
              prevPageToken={prevPageToken}
              totalPages={totalPages} // Pass totalPages down
            />
          </Suspense>
        </div>
      </section>
    </main>
  );
}