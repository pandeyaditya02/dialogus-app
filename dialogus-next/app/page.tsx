import React from "react";
import Hero from "./components/Hero";
import VideosWrapper from "./components/VideosWrapper";
import InsightsSection from "./components/InsightsSection";

// Regenerate at most once an hour. Publishing a post from the admin panel
// refreshes this page immediately (see app/api/publish-blog).
export const revalidate = 3600;

export default function Home() {
  return (
    <main>
      <InsightsSection />
      <Hero />
      <VideosWrapper />
    </main>
  );
}