import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { groq } from "next-sanity";
import { client } from "@/lib/sanity.client";
import { calculateReadTime } from "@/lib/read-time";
import {
  FeaturedInsightCard,
  GridInsightCard,
  type InsightCardPost,
} from "./InsightCards";

interface RawInsightPost extends Omit<InsightCardPost, "readTime"> {
  body?: unknown[];
}

const query = groq`*[_type == "insightPost"] | order(date desc) [0...13] {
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

export default async function InsightsSection() {
  const rawPosts: RawInsightPost[] = await client.fetch(query);
  const posts: InsightCardPost[] = (rawPosts || []).map((post) => ({
    ...post,
    readTime: post.body ? calculateReadTime(post.body) : undefined,
  }));

  const featured = posts[0];
  const rest = posts.slice(1);

  return (
    <section aria-labelledby="home-insights-heading" className="pt-28 md:pt-32 pb-16 md:pb-24">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-14 pb-6 border-b border-zinc-200">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-fuchsia-700 mb-2">
              Insights &amp; Analysis
            </span>
            <h2
              id="home-insights-heading"
              className="section-title text-3xl sm:text-4xl md:text-5xl font-bold leading-tight text-zinc-900"
            >
              Dialogus Insights
            </h2>
            <p className="text-base sm:text-lg text-zinc-600 leading-relaxed mt-3">
              Sharp, data-backed analysis on{" "}
              <span className="font-semibold text-zinc-900">politics</span>,{" "}
              <span className="font-semibold text-zinc-900">business</span>,{" "}
              <span className="font-semibold text-zinc-900">law</span>, and{" "}
              <span className="font-semibold text-zinc-900">culture</span>.
            </p>
          </div>
          <Link
            href="/insights"
            className="inline-flex items-center gap-2 text-sm font-semibold text-fuchsia-700 hover:text-fuchsia-800 transition-colors self-start md:self-auto shrink-0"
          >
            <span>View all insights</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        {featured && (
          <div className="mb-12">
            <FeaturedInsightCard post={featured} />
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {rest.map((post) => (
            <GridInsightCard key={post._id} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
