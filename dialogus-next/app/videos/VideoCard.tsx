import Link from "next/link";
import Image from "next/image";
import { Play } from "lucide-react";

interface Video {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  publishedAt: string;
}

interface VideoCardProps {
  video: Video;
  isPlaying: boolean;
  onPlay: () => void;
  priority?: boolean;
}

export default function VideoCard({
  video,
  isPlaying,
  onPlay,
  priority = false,
}: VideoCardProps) {
  return (
    <article className="video-card-item card-base group relative rounded-2xl overflow-hidden flex flex-col">
      <div className="relative w-full aspect-video overflow-hidden bg-zinc-100">
        <button
          type="button"
          onClick={onPlay}
          aria-label={`Play video: ${video.title}`}
          className="relative w-full h-full flex items-center justify-center bg-zinc-100 cursor-pointer text-left"
        >
          <Image
            src={video.thumbnail}
            alt={video.title}
            width={640}
            height={360}
            priority={priority}
            loading={priority ? undefined : "lazy"}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            unoptimized
          />
          <div className="absolute inset-0 bg-black/15 group-hover:bg-black/30 flex items-center justify-center transition-colors">
            <div className="w-14 h-14 rounded-full bg-red-600 text-white flex items-center justify-center transform group-hover:scale-110 transition-transform shadow-lg">
              <Play size={22} fill="currentColor" className="ml-0.5" aria-hidden="true" />
            </div>
          </div>
        </button>

        {/* Only load the iframe when user clicks the play button */}
        {isPlaying && (
          <iframe
            src={`https://www.youtube.com/embed/${video.id}?rel=0&modestbranding=1&autoplay=1`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full absolute top-0 left-0 z-10"
            title={video.title}
          />
        )}
      </div>

      <div className="p-5 sm:p-6 flex flex-col flex-grow">
        <h2 className="text-zinc-900 font-bold text-lg sm:text-xl mb-2.5 line-clamp-2 group-hover:text-fuchsia-700 transition-colors">
          <Link
            href={`https://www.youtube.com/watch?v=${video.id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="block hover:underline underline-offset-4"
          >
            {video.title}
          </Link>
        </h2>
        <p className="text-zinc-600 text-sm sm:text-base line-clamp-3 leading-relaxed">
          {video.description.substring(0, 150)}
          {video.description.length > 150 ? "..." : ""}
        </p>
      </div>
    </article>
  );
}
