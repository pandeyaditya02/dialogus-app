import React from "react";
import Image from "next/image";
import { ExternalLink, Play } from "lucide-react";

const showsData = [
  {
    title: "WORLD VIEW",
    thumbnail: "/shows thumbnail/WORLD VIEW.png",
    playlistUrl:
      "https://www.youtube.com/playlist?list=PLiWELLjBSGHI3c517bIrA7kVx0leH6v-y",
  },
  {
    title: "TALK IT OUT",
    thumbnail: "/shows thumbnail/TALK IT OUT.png",
    playlistUrl:
      "https://www.youtube.com/playlist?list=PLiWELLjBSGHKxeFFSKSKQBhunIhR_aIMS",
  },
  {
    title: "SAMAJIK VIMARSH",
    thumbnail: "/shows thumbnail/SAMAJIK VIMARSH.png",
    playlistUrl:
      "https://www.youtube.com/playlist?list=PLiWELLjBSGHIBgML8hbZlpzMfbN4awCBt",
  },
  {
    title: "RELIGION & SPIRITUALITY",
    thumbnail: "/shows thumbnail/PRAWAH.png",
    playlistUrl:
      "https://www.youtube.com/playlist?list=PLiWELLjBSGHI32tt2UdDEBsJ-6r_ccmMD",
  },
  {
    title: "GEARHEAD",
    thumbnail: "/shows thumbnail/GEARHEAD.png",
    playlistUrl:
      "https://www.youtube.com/playlist?list=PLiWELLjBSGHI43SXuLkOzNNA01Hh5RhiB",
  },
  {
    title: "CLEAR CUT",
    thumbnail: "/shows thumbnail/CLEAR CUT.png",
    playlistUrl:
      "https://www.youtube.com/playlist?list=PLiWELLjBSGHKVHzN80d4HjHYSz-mjpOhx",
  },
  {
    title: "BITS & PIECES",
    thumbnail: "/shows thumbnail/BITS & PIECES.png",
    playlistUrl:
      "https://www.youtube.com/playlist?list=PLiWELLjBSGHIJh5QCyMBS4YLNCVxC1Wxc",
  },
  {
    title: "BAAT TAKE KI",
    thumbnail: "/shows thumbnail/BAAT TAKE KI.png",
    playlistUrl:
      "https://www.youtube.com/playlist?list=PLiWELLjBSGHKXxhdLYg3uB-bl_T6U7jz1",
  },
];

const ShowCard = ({
  title,
  thumbnail,
  playlistUrl,
}: {
  title: string;
  thumbnail: string;
  playlistUrl: string;
}) => (
  <a
    href={playlistUrl}
    target="_blank"
    rel="noopener noreferrer"
    className="card-base group block rounded-2xl overflow-hidden cursor-pointer"
  >
    {/* Thumbnail Image */}
    <div className="relative aspect-video overflow-hidden bg-zinc-100">
      <Image
        src={thumbnail}
        alt={`${title} show thumbnail`}
        width={800}
        height={450}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        priority={title === "WORLD VIEW" || title === "TALK IT OUT"}
      />

      <div className="absolute inset-0 bg-black/10 group-hover:bg-black/25 transition-colors duration-300 flex items-center justify-center">
        <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-fuchsia-600/95 text-white flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110">
          <Play size={24} fill="currentColor" className="ml-0.5" aria-hidden="true" />
        </div>
      </div>
    </div>

    {/* Title Section */}
    <div className="p-6 sm:p-7 flex items-center justify-between gap-4">
      <div>
        <h2 className="font-bold text-xl md:text-2xl text-zinc-900 group-hover:text-fuchsia-700 transition-colors">
          {title}
        </h2>
        <p className="text-zinc-600 text-sm mt-1">Watch playlist on YouTube</p>
      </div>
      <ExternalLink
        size={18}
        className="text-zinc-400 group-hover:text-fuchsia-700 shrink-0 transition-colors"
        aria-hidden="true"
      />
    </div>
  </a>
);

export default function ShowsPage() {
  return (
    <main className="pt-24">
      <section id="shows" className="py-16 md:py-24">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-fuchsia-700 mb-2">
              Series &amp; Playlists
            </span>
            <h1 className="section-title text-3xl sm:text-4xl md:text-5xl mb-4 font-bold">
              Our Shows
            </h1>
            <p className="text-zinc-600 text-base sm:text-lg md:text-xl leading-relaxed">
              Explore our diverse collection of shows. Select any show to watch
              the complete playlist on YouTube.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8 md:gap-10">
            {showsData.map((show) => (
              <ShowCard key={show.title} {...show} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
