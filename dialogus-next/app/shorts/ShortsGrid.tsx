// app/shorts/ShortsGrid.tsx
"use client";

import { useState, useEffect } from "react";
import ShortsCard from "./ShortsCard";
import ShortsSkeleton from "./ShortsSkeleton";
import ShortsPaginationControls from "./ShortsPaginationControls";
import { Video } from "@/lib/youtubeService";

interface ShortsGridProps {
  shorts: Video[];
  currentPage: number;
  totalPages: number;
  isLoading?: boolean;
}

export default function ShortsGrid({
  shorts,
  currentPage,
  totalPages,
  isLoading = false,
}: ShortsGridProps) {
  const [playing, setPlaying] = useState<string | null>(null);

  // Close video player on outside click or Escape key
  useEffect(() => {
    if (!playing) return;

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest(".shorts-card-container")) {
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
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 md:gap-8">
        {[...Array(12)].map((_, i) => (
          <ShortsSkeleton key={`skeleton-${i}`} />
        ))}
      </div>
    );
  }

  if (shorts.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-zinc-600 text-lg">No shorts found.</p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
        {shorts.map((short, index) => (
          <ShortsCard
            key={short.id}
            short={short}
            priority={index < 4}
            isPlaying={playing === short.id}
            onPlay={() => setPlaying(playing === short.id ? null : short.id)}
          />
        ))}
      </div>

      <ShortsPaginationControls
        currentPage={currentPage}
        totalPages={totalPages}
      />
    </>
  );
}
