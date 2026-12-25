// app/videos/VideosListing.tsx
import { Suspense } from "react";
import { notFound } from "next/navigation";
import VideosGrid from "./VideosGrid";
import VideoSkeleton from "./VideoSkeleton";
import { fetchYouTubeVideos } from "@/lib/youtubeService";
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

export default async function VideosListing({
  currentPage,
}: {
  currentPage: number;
}) {
  const { videos, nextPageToken, prevPageToken, totalPages, error } =
    await fetchYouTubeVideos(currentPage);

  if (error === "Page not found") {
    notFound();
  }

  if (error) {
    return (
      <main className="pt-24">
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="text-center max-w-2xl mx-auto">
              <h1 className="text-3xl md:text-4xl font-bold text-zinc-900 mb-4">
                Error Loading Videos
              </h1>
              <p className="text-zinc-600">{error}</p>
            </div>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="pt-24">
      <section id="videos" className="py-16 md:py-24">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-fuchsia-700 mb-2">
              Video Archive
            </span>
            <h1 className="section-title text-3xl sm:text-4xl md:text-5xl mb-4 font-bold">
              Watch It All
            </h1>
            <p className="text-zinc-600 text-base sm:text-lg md:text-xl leading-relaxed">
              Binge the complete collection of Dialogus shows and discussions.
            </p>
          </div>

          <Suspense
            key={currentPage}
            fallback={
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
                {[...Array(9)].map((_, i) => (
                  <VideoSkeleton key={i} />
                ))}
              </div>
            }
          >
            <VideosGrid
              videos={videos}
              currentPage={currentPage}
              nextPageToken={nextPageToken}
              prevPageToken={prevPageToken}
              totalPages={totalPages}
            />
          </Suspense>
        </div>
      </section>
    </main>
  );
}
