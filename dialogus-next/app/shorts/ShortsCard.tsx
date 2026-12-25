// app/shorts/ShortsCard.tsx
import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";
import { Video } from "@/lib/youtubeService";

interface ShortsCardProps {
  short: Video;
  isPlaying: boolean;
  onPlay: () => void;
  priority?: boolean;
}

export default function ShortsCard({
  short,
  isPlaying,
  onPlay,
  priority = false,
}: ShortsCardProps) {
  return (
    <article className="shorts-card-container card-base group relative rounded-2xl overflow-hidden flex flex-col">
      {/* Vertical aspect ratio for shorts - 9:16 */}
      <div className="relative w-full aspect-[9/16] overflow-hidden bg-zinc-100">
        <button
          type="button"
          onClick={onPlay}
          aria-label={`Play short: ${short.title}`}
          className="relative w-full h-full flex items-center justify-center bg-zinc-100 cursor-pointer text-left"
        >
          <Image
            src={short.thumbnail}
            alt={short.title}
            width={360}
            height={640}
            priority={priority}
            loading={priority ? undefined : "lazy"}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            unoptimized
          />
          <div className="absolute inset-0 bg-black/15 group-hover:bg-black/30 flex items-center justify-center transition-colors">
            <div className="w-12 h-12 rounded-full bg-red-600 text-white flex items-center justify-center transform group-hover:scale-110 transition-transform shadow-lg">
              <Play size={20} fill="currentColor" className="ml-0.5" aria-hidden="true" />
            </div>
          </div>

          {/* Shorts indicator badge */}
          <span className="absolute top-2.5 left-2.5 bg-white/95 px-2.5 py-1 rounded-md backdrop-blur-sm shadow-sm text-zinc-900 text-[11px] font-bold tracking-wider">
            SHORTS
          </span>
        </button>

        {/* Only load the iframe when user clicks the play button */}
        {isPlaying && (
          <iframe
            src={`https://www.youtube.com/embed/${short.id}?rel=0&modestbranding=1&autoplay=1`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full absolute top-0 left-0 z-10"
            title={short.title}
          />
        )}
      </div>

      <div className="p-4 flex flex-col flex-grow">
        <h2 className="text-zinc-900 font-semibold text-sm sm:text-base mb-1.5 line-clamp-2 group-hover:text-fuchsia-700 transition-colors">
          <Link
            href={`https://www.youtube.com/watch?v=${short.id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="block hover:underline underline-offset-4"
          >
            {short.title}
          </Link>
        </h2>
        <p className="text-zinc-600 text-xs sm:text-sm line-clamp-2 leading-relaxed">
          {short.description.substring(0, 80)}
          {short.description.length > 80 ? "..." : ""}
        </p>
      </div>
    </article>
  );
}
