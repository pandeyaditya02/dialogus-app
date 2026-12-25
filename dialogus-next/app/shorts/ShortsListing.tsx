// app/shorts/ShortsListing.tsx
import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import ShortsGrid from "./ShortsGrid";
import ShortsSkeleton from "./ShortsSkeleton";
import { fetchYouTubeShorts } from "@/lib/youtubeService";

export const shortsMetadata: Metadata = {
  title: "Shorts - Quick Insights & Highlights",
  description:
    "Watch quick insights and highlights from Dialogus shows on politics, business, law, and culture.",
  alternates: {
    canonical: "/shorts",
  },
  openGraph: {
    title: "Shorts - Quick Insights & Highlights",
    description:
      "Watch quick insights and highlights from Dialogus shows.",
    type: "website",
  },
};

export default async function ShortsListing({
  currentPage,
}: {
  currentPage: number;
}) {
  const { videos, totalPages, error } = await fetchYouTubeShorts(currentPage);

  if (error === "Page not found") {
    notFound();
  }

  if (error) {
    return (
      <main className="pt-24">
        <section className="py-16 md:py-24 bg-zinc-950">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="text-center max-w-2xl mx-auto">
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Error Loading Shorts
              </h1>
              <p className="text-zinc-300">{error}</p>
            </div>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="pt-24">
      <section id="shorts" className="py-16 md:py-24">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-fuchsia-700 mb-2">
              Quick Takes
            </span>
            <h1 className="section-title text-3xl sm:text-4xl md:text-5xl mb-4 font-bold">
              Watch Our Shorts
            </h1>
            <p className="text-zinc-600 text-base sm:text-lg md:text-xl leading-relaxed">
              Quick insights and highlights from our shows.
            </p>
          </div>

          <Suspense
            key={currentPage}
            fallback={
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6 md:gap-8">
                {[...Array(12)].map((_, i) => (
                  <ShortsSkeleton key={i} />
                ))}
              </div>
            }
          >
            <ShortsGrid
              shorts={videos}
              currentPage={currentPage}
              totalPages={totalPages}
            />
          </Suspense>
        </div>
      </section>
    </main>
  );
}
