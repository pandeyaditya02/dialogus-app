// app/videos/VideosGrid.tsx
"use client";

import { useState, useEffect } from "react";
import VideoCard from "./VideoCard";
import VideoSkeleton from "./VideoSkeleton";
import PaginationControls from "./PaginationControls";

interface Video {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  publishedAt: string;
}

interface VideosGridProps {
  videos: Video[];
  currentPage: number;
  nextPageToken: string | null;
  prevPageToken: string | null;
  totalPages: number;
  isLoading?: boolean;
}

export default function VideosGrid({
  videos,
  currentPage,
  nextPageToken,
  prevPageToken,
  totalPages,
  isLoading = false,
}: VideosGridProps) {
  const [playing, setPlaying] = useState<string | null>(null);

  // Close video player on outside click or Escape key
  useEffect(() => {
    if (!playing) return;

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest(".video-card-item")) {
        setPlaying(null);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setPlaying(null);
      }
    };

    document.addEventListener("click", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("click", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [playing]);

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
        {[...Array(6)].map((_, i) => (
          <VideoSkeleton key={`skeleton-${i}`} />
        ))}
      </div>
    );
  }

  if (videos.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-zinc-600 text-lg">No videos found.</p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
        {videos.map((video, index) => (
          <VideoCard
            key={video.id}
            video={video}
            priority={index < 2}
            isPlaying={playing === video.id}
            onPlay={() => setPlaying(playing === video.id ? null : video.id)}
          />
        ))}
      </div>

      <PaginationControls
        currentPage={currentPage}
        nextPageToken={nextPageToken}
        prevPageToken={prevPageToken}
        totalPages={totalPages}
      />
    </>
  );
}
