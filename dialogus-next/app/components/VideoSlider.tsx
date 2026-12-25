"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight, Play } from "lucide-react";

interface Video {
  id: string;
  title: string;
  thumbnail: string;
  description: string;
  publishedAt: string;
}

interface VideoSliderProps {
  title: string;
  videos: Video[];
  error: string | null;
}

const VideoCard = ({ video }: { video: Video }) => (
  <a
    href={`https://www.youtube.com/watch?v=${video.id}`}
    target="_blank"
    rel="noopener noreferrer"
    className="video-card snap-start group relative flex-shrink-0 w-72 md:w-80 lg:w-96 aspect-video rounded-xl overflow-hidden cursor-pointer border border-zinc-200 shadow-sm hover:shadow-lg transition-shadow"
  >
    <Image
      src={video.thumbnail}
      alt={video.title}
      width={1280}
      height={720}
      className="video-card-thumbnail w-full h-full object-cover"
      unoptimized
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
    <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/65 text-white flex items-center justify-center backdrop-blur-sm group-hover:bg-fuchsia-600 transition-colors">
      <Play size={16} fill="currentColor" aria-hidden="true" />
    </div>
    <div className="absolute bottom-0 left-0 p-4 w-full">
      <h4 className="text-white font-bold text-base md:text-lg video-title-truncate leading-snug">
        {video.title}
      </h4>
    </div>
  </a>
);

export default function VideoSlider({ title, videos, error }: VideoSliderProps) {
  const sliderRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (sliderRef.current) {
      const scrollAmount = sliderRef.current.clientWidth * 0.8;
      sliderRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="py-12 md:py-16 bg-zinc-50 border-t border-zinc-200">
      <div className="container mx-auto px-6">
        <div className="slider-wrapper relative">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-fuchsia-700 mb-1">
                Featured Playlist
              </span>
              <h2 className="section-title text-2xl md:text-4xl font-bold text-zinc-900">
                {title}
              </h2>
            </div>
            <Link
              href="/videos"
              className="inline-flex items-center gap-2 text-sm font-semibold text-fuchsia-700 hover:text-fuchsia-800 transition-colors"
            >
              <span>Browse all videos</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          {error ? (
            <div className="text-red-800 p-4 bg-red-50 border border-red-200 rounded-xl text-sm">
              <p>Error loading videos: {error}</p>
            </div>
          ) : (
            <div className="relative">
              <div
                ref={sliderRef}
                className="slider-container snap-x snap-mandatory flex overflow-x-auto space-x-4 md:space-x-6 pb-4 scroll-smooth"
              >
                {videos.length > 0 ? (
                  videos.map((video, index) => (
                    <VideoCard key={`${video.id}-${index}`} video={video} />
                  ))
                ) : (
                  <div className="text-zinc-600 p-4 text-sm">
                    No videos found in this playlist.
                  </div>
                )}
              </div>

              {videos.length > 0 && (
                <>
                  <button
                    type="button"
                    onClick={() => scroll("left")}
                    className="slider-arrow prev-btn absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 rounded-full w-11 h-11 z-10 hidden md:inline-flex items-center justify-center border border-zinc-200 cursor-pointer"
                    aria-label="Previous videos"
                  >
                    <ChevronLeft size={24} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => scroll("right")}
                    className="slider-arrow next-btn absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 rounded-full w-11 h-11 z-10 hidden md:inline-flex items-center justify-center border border-zinc-200 cursor-pointer"
                    aria-label="Next videos"
                  >
                    <ChevronRight size={24} aria-hidden="true" />
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
