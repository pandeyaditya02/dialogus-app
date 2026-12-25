import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { urlFor } from "@/lib/sanity.client";

export interface InsightCardPost {
  _id: string;
  title: string;
  slug: string;
  description: string;
  date: string;
  authorName: string;
  categoryTitle: string;
  coverImage: unknown;
  readTime?: string;
}

export function FeaturedInsightCard({ post }: { post: InsightCardPost }) {
  return (
    <Link
      href={`/insights/${post.slug}`}
      className="card-base block rounded-2xl overflow-hidden group"
    >
      <div className="grid md:grid-cols-2 gap-0">
        <div className="relative h-64 md:h-full min-h-[280px] md:min-h-[340px] bg-zinc-100 overflow-hidden">
          {post.coverImage ? (
            <Image
              src={urlFor(post.coverImage).url()}
              alt={post.title}
              fill
              priority
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <span className="text-zinc-500 text-sm font-medium">No Image</span>
            </div>
          )}
        </div>
        <div className="p-6 sm:p-8 lg:p-10 flex flex-col justify-center space-y-4">
          <div className="flex items-center gap-2.5">
            {post.categoryTitle && (
              <span className="inline-block px-3 py-1 rounded-full bg-fuchsia-50 border border-fuchsia-200 text-xs text-fuchsia-700 font-semibold uppercase tracking-wider">
                {post.categoryTitle}
              </span>
            )}
            {post.readTime && (
              <span className="text-xs text-zinc-600 font-medium">
                {post.readTime}
              </span>
            )}
          </div>
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-zinc-900 leading-tight group-hover:text-fuchsia-700 transition-colors">
            {post.title}
          </h3>
          <p className="text-zinc-600 text-base sm:text-lg line-clamp-3 leading-relaxed">
            {post.description}
          </p>
          <div className="flex flex-wrap items-center gap-2 text-sm text-zinc-600 pt-1">
            <span className="text-zinc-900 font-semibold">{post.authorName}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={post.date}>
              {new Date(post.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
          </div>
          <span className="inline-flex items-center gap-1.5 pt-2 font-semibold text-fuchsia-700 text-sm group-hover:translate-x-1 transition-transform">
            <span>Read Article</span>
            <ArrowRight size={16} aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}

export function GridInsightCard({ post }: { post: InsightCardPost }) {
  return (
    <Link
      href={`/insights/${post.slug}`}
      className="card-base rounded-2xl overflow-hidden flex flex-col group h-full"
    >
      <div className="relative h-48 w-full overflow-hidden bg-zinc-100">
        {post.coverImage ? (
          <Image
            src={urlFor(post.coverImage).url()}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-zinc-500 text-sm font-medium">No Image</span>
          </div>
        )}
      </div>
      <div className="p-5 sm:p-6 flex flex-col flex-grow space-y-3">
        <div className="flex items-center justify-between gap-2">
          {post.categoryTitle && (
            <span className="text-xs text-fuchsia-700 font-semibold uppercase tracking-wider">
              {post.categoryTitle}
            </span>
          )}
          {post.readTime && (
            <span className="text-xs text-zinc-500 font-medium">
              {post.readTime}
            </span>
          )}
        </div>
        <h3 className="font-bold text-xl text-zinc-900 leading-snug group-hover:text-fuchsia-700 transition-colors line-clamp-2">
          {post.title}
        </h3>
        <p className="text-zinc-600 text-sm flex-grow line-clamp-3 leading-relaxed">
          {post.description}
        </p>
        <div className="flex items-center gap-2 text-xs text-zinc-600 pt-2 mt-auto border-t border-zinc-100">
          <span className="text-zinc-900 font-medium">{post.authorName}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={post.date}>
            {new Date(post.date).toLocaleDateString("en-US", {
              year: "numeric",
              month: "short",
              day: "numeric",
            })}
          </time>
        </div>
      </div>
    </Link>
  );
}
