import React from "react";
import { groq } from "next-sanity";
import { client } from "@/lib/sanity.client";
import { calculateReadTime } from "@/lib/read-time";
import {
  FeaturedInsightCard,
  GridInsightCard,
  type InsightCardPost,
} from "../components/InsightCards";
import InsightsPaginationControls from "./InsightsPaginationControls";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

export const insightsMetadata: Metadata = {
  title: "Insights - Current Affairs Analysis & Opinion",
  description:
    "Read data-driven insights and analysis on politics, business, law, and culture. Stay informed with Dialogus editorial coverage of current affairs.",
  alternates: {
    canonical: "/insights",
  },
  openGraph: {
    title: "Insights - Current Affairs Analysis & Opinion",
    description:
      "Read data-driven insights and analysis on politics, business, law, and culture.",
    type: "website",
  },
};

const POSTS_PER_PAGE = 12;

const query = groq`*[_type == "insightPost"] | order(date desc) {
  _id,
  title,
  "slug": slug.current,
  description,
  date,
  body,
  "authorName": author->name,
  "categoryTitle": category->title,
  coverImage
}`;

export interface InsightPost extends InsightCardPost {
  body: unknown[];
  readTime: string;
}

export default async function InsightsListing({ page }: { page: number }) {
  const rawPosts: Array<Omit<InsightPost, "readTime">> =
    await client.fetch(query);

  const posts: InsightPost[] = (rawPosts || []).map((post) => ({
    ...post,
    readTime: calculateReadTime(post.body),
  }));

  const totalPosts = posts.length;
  const totalPages =
    totalPosts > 1 ? Math.ceil((totalPosts - 1) / POSTS_PER_PAGE) : 1;

  if (page > totalPages && totalPosts > 0) {
    notFound();
  }

  if (!posts || posts.length === 0) {
    return (
      <main className="pt-24 min-h-screen">
        <div className="text-center py-20 px-6">
          <h1 className="text-3xl font-bold text-zinc-900">No posts found.</h1>
          <p className="text-zinc-600 mt-4">
            Check back later for new insights!
          </p>
        </div>
      </main>
    );
  }

  const isPage1 = page === 1;
  const featured = isPage1 ? posts[0] : null;

  let rest: InsightPost[];
  if (isPage1) {
    rest = posts.slice(1, 1 + POSTS_PER_PAGE);
  } else {
    const startIndex = 1 + (page - 1) * POSTS_PER_PAGE;
    const endIndex = startIndex + POSTS_PER_PAGE;
    rest = posts.slice(startIndex, endIndex);
  }

  return (
    <main className="pt-24 min-h-screen">
      <section id="blog" className="py-16 md:py-24">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-fuchsia-700 mb-2">
              Editorial
            </span>
            <h1 className="section-title text-3xl sm:text-4xl md:text-5xl mb-4 font-bold">
              News &amp; Voices
            </h1>
            <p className="text-zinc-600 text-base sm:text-lg leading-relaxed">
              See the evolving global geopolitical landscape through our lens
              and uncover the forces transforming the world around us.
            </p>
          </div>

          {isPage1 && featured && (
            <div className="mb-14">
              <FeaturedInsightCard post={featured} />
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {rest.map((post) => (
              <GridInsightCard key={post._id} post={post} />
            ))}
          </div>

          <div className="flex justify-center mt-14">
            {totalPages > 1 && (
              <InsightsPaginationControls
                currentPage={page}
                totalPages={totalPages}
              />
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
