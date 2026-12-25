// app/components/Hero.tsx
import { fetchLatestVideo } from "@/lib/youtubeService";
import HeroContent from "./HeroContent";
import HeroMedia from "./HeroMedia";

// Configure the 40-second loop
const LOOP_START = 0;
const LOOP_DURATION = 40;
const LOOP_END = LOOP_START + LOOP_DURATION;

const Hero = async () => {
  const latestVideoResult = await fetchLatestVideo();

  const fallbackVideo = {
    id: "j7F5KNw5F20",
    title: "Casteism in the Cockpit: Indigo's Dark Side Under the Radar",
    description:
      "Dalit Pilot vs IndiGo Airlines: Explosive casteism allegations revealed in this eye-opening episode. We dive deep into systemic discrimination in India's aviation sector and question the silence of those who claim to speak for Dalit rights.",
  };

  const videoData = latestVideoResult.error ? fallbackVideo : latestVideoResult;

  if (!videoData.id) {
    return (
      <section
        id="home"
        className="relative min-h-[70dvh] w-full flex items-center justify-center overflow-hidden bg-zinc-950"
      >
        <div className="text-white px-6 text-center">
          Failed to load latest video. Please try again later.
        </div>
      </section>
    );
  }

  return (
    <section
      id="home"
      aria-label="Featured video"
      className="relative min-h-[85dvh] md:min-h-[90dvh] w-full flex items-end md:items-center overflow-hidden bg-zinc-950"
    >
      {/* 1. Video Background with reduced-motion & offscreen handling */}
      <HeroMedia
        videoId={videoData.id}
        title={videoData.title || "Latest Video"}
        loopStart={LOOP_START}
        loopEnd={LOOP_END}
      />

      {/* 2. Gradient Scrim for reliable text contrast */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/75 to-black/30 md:bg-gradient-to-r md:from-black/90 md:via-black/70 md:to-black/25 z-10" />

      {/* 3. Content */}
      <HeroContent
        videoData={{
          id: videoData.id,
          title: videoData.title || "",
          description: videoData.description || "",
        }}
      />
    </section>
  );
};

export default Hero;
