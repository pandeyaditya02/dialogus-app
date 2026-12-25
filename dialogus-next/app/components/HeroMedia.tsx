"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";

interface HeroMediaProps {
  videoId: string;
  title: string;
  loopStart: number;
  loopEnd: number;
}

/**
 * Renders the hero background media with reduced-motion fallback,
 * offscreen pause (unmounting iframe when scrolled out of view),
 * and an accessible Play/Pause control.
 */
export default function HeroMedia({
  videoId,
  title,
  loopStart,
  loopEnd,
}: HeroMediaProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [userPaused, setUserPaused] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setIsInView(entries[0]?.isIntersecting ?? false);
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const shouldPlayVideo = !prefersReducedMotion && !userPaused && isInView;
  const posterUrl = `https://i3.ytimg.com/vi/${videoId}/hqdefault.jpg`;

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden bg-zinc-950">
      {/* Static poster fallback (always ready for reduced motion or paused state) */}
      <Image
        src={posterUrl}
        alt=""
        fill
        unoptimized
        className="object-cover scale-105 opacity-75"
      />

      {shouldPlayVideo && (
        <iframe
          className="hero-video-bg"
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&start=${loopStart}&end=${loopEnd}&playlist=${videoId}&controls=0&showinfo=0&autohide=1&modestbranding=1`}
          allow="autoplay; encrypted-media"
          allowFullScreen
          title={`Background video preview: ${title}`}
          tabIndex={-1}
        />
      )}

      {/* Accessible Play/Pause control for background motion */}
      {!prefersReducedMotion && (
        <button
          type="button"
          onClick={() => setUserPaused((p) => !p)}
          aria-label={userPaused ? "Play background video" : "Pause background video"}
          aria-pressed={userPaused}
          className="absolute bottom-5 right-5 z-30 inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-black/65 hover:bg-black/85 text-white text-xs font-medium border border-white/25 backdrop-blur-sm transition-colors cursor-pointer"
        >
          {userPaused ? (
            <>
              <Play size={14} aria-hidden="true" />
              <span>Play Preview</span>
            </>
          ) : (
            <>
              <Pause size={14} aria-hidden="true" />
              <span>Pause Preview</span>
            </>
          )}
        </button>
      )}
    </div>
  );
}
