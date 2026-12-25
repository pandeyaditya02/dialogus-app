"use client";

import { useState } from "react";
import { Play, Youtube } from "lucide-react";

interface HeroContentProps {
  videoData: {
    id: string;
    title: string;
    description: string;
  };
}

const truncateTitle = (title: string, wordLimit: number = 15) => {
  if (!title) return "";

  const cleanTitle = title
    .replace(/\n/g, " ")
    .replace(/\s{2,}/g, " ")
    .trim();

  const words = cleanTitle.split(" ");
  if (words.length <= wordLimit) {
    return cleanTitle;
  }

  return words.slice(0, wordLimit).join(" ") + "...";
};

const cleanDescription = (desc: string) => {
  if (!desc) return "";

  return desc
    .replace(/https?:\/\/[^\s]+/g, "")
    .replace(/\|/g, "")
    .replace(/\n/g, " ")
    .replace(/\s{2,}/g, " ")
    .trim();
};

const HeroContent = ({ videoData }: HeroContentProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const wordLimit = 40;

  const cleanedDesc = cleanDescription(videoData.description || "");
  const words = cleanedDesc.split(" ").filter(Boolean);
  const needsTruncation = words.length > wordLimit;

  const displayText = isExpanded
    ? cleanedDesc
    : needsTruncation
      ? words.slice(0, wordLimit).join(" ")
      : cleanedDesc;

  return (
    <div className="relative z-20 container mx-auto px-4 sm:px-6 w-full text-center md:text-left">
      <div
        className={`w-full ${
          isExpanded ? "md:w-full" : "md:w-4/5 lg:w-3/4 xl:w-2/3"
        } py-14 sm:py-16 md:py-20 transition-all duration-300 ease-in-out`}
      >
        <span className="inline-block px-3 py-1 mb-4 rounded-full bg-fuchsia-600/90 text-white text-xs font-semibold uppercase tracking-wider">
          Latest Episode
        </span>

        {/* Title */}
        <h1 className="hero-title text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-4 leading-tight max-w-4xl break-words">
          {videoData.title ? truncateTitle(videoData.title) : "Latest Video"}
        </h1>

        {/* Description */}
        <div
          className={`mb-8 ${
            isExpanded ? "max-w-3xl" : "max-w-2xl"
          } mx-auto md:mx-0 transition-all duration-300 ease-in-out`}
        >
          <p className="text-zinc-200 text-sm sm:text-base md:text-lg leading-relaxed">
            {displayText}
            {!isExpanded && needsTruncation && "..."}
          </p>
          {needsTruncation && (
            <button
              type="button"
              onClick={() => setIsExpanded((prev) => !prev)}
              aria-expanded={isExpanded}
              className="mt-2 inline-flex items-center text-fuchsia-300 hover:text-fuchsia-200 font-semibold text-sm sm:text-base transition-colors duration-200 underline underline-offset-4 cursor-pointer"
            >
              {isExpanded ? "Show less" : "Read more"}
            </button>
          )}
        </div>

        {/* CTAs: single primary action + subordinate secondary action */}
        <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-3 sm:gap-4">
          <a
            href={`https://www.youtube.com/watch?v=${videoData.id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="primary-cta w-full sm:w-auto inline-flex items-center justify-center gap-2 font-semibold py-3 px-6 rounded-full cursor-pointer"
          >
            <Play size={18} fill="currentColor" aria-hidden="true" />
            <span>Watch Now</span>
          </a>
          <a
            href="https://www.youtube.com/@Dialogusdigital"
            target="_blank"
            rel="noopener noreferrer"
            className="subscribe-cta w-full sm:w-auto inline-flex items-center justify-center gap-2 font-semibold py-3 px-6 rounded-full cursor-pointer"
          >
            <Youtube size={18} aria-hidden="true" />
            <span>Subscribe to Dialogus</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default HeroContent;
