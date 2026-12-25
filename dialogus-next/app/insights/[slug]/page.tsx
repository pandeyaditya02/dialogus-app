// file: dialogus-next/app/insights/[slug]/page.tsx

import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { groq } from "next-sanity";
import { client, urlFor } from "@/lib/sanity.client";
import { calculateReadTime } from "@/lib/read-time";
import { PortableText, type PortableTextReactComponents } from "@portabletext/react";
import { type PortableTextBlock } from "sanity";
import ShareButton from "@/app/components/ShareButton";

interface SanityImageValue {
  asset?: {
    _ref?: string;
    metadata?: {
      dimensions?: {
        width?: number;
        height?: number;
      };
    };
  };
  alt?: string;
}

interface InsightPostDetail {
  _id: string;
  title: string;
  description: string;
  date: string;
  body: PortableTextBlock[];
  authorName: string;
  authorImage?: SanityImageValue;
  categoryTitle: string;
  categoryId: string;
  readTime: string;
  coverImage: SanityImageValue;
}

interface RelatedPostItem {
  title: string;
  description: string;
  slug: string;
  body?: PortableTextBlock[];
  authorName: string;
  categoryTitle: string;
  readTime: string;
}

type Props = {
  params: Promise<{ slug: string }>;
};

export const revalidate = 3600;

export async function generateStaticParams() {
  const query = groq`*[_type == "insightPost"]{"slug": slug.current}`;
  const slugs: { slug: string }[] = await client.fetch(query);
  return (slugs || []).map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;

  const query = groq`*[_type == "insightPost" && slug.current == $slug][0]{
    title,
    description,
    date,
    coverImage,
    "authorName": author->name
  }`;
  const post = await client.fetch(query, { slug });

  if (!post) {
    return { title: "Post Not Found" };
  }

  const ogImage = post.coverImage
    ? urlFor(post.coverImage).width(1200).height(630).url()
    : undefined;

  return {
    title: post.title,
    description: post.description,
    alternates: {
      canonical: `/insights/${slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
      authors: [post.authorName],
      images: ogImage
        ? [{ url: ogImage, width: 1200, height: 630, alt: post.title }]
        : [],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: ogImage ? [ogImage] : [],
    },
  };
}

const ptComponents: Partial<PortableTextReactComponents> = {
  types: {
    image: ({ value }: { value: SanityImageValue }) => {
      if (!value?.asset?._ref) return null;
      return (
        <figure className="relative w-full my-10 mx-auto rounded-xl overflow-hidden bg-zinc-100">
          <Image
            className="object-contain w-full rounded-xl"
            src={urlFor(value).url()}
            alt={value.alt || "Article illustration"}
            width={value.asset?.metadata?.dimensions?.width || 1200}
            height={value.asset?.metadata?.dimensions?.height || 630}
          />
          {value.alt && (
            <figcaption className="text-xs text-zinc-600 px-3 py-2 text-center bg-zinc-50 border-t border-zinc-100">
              {value.alt}
            </figcaption>
          )}
        </figure>
      );
    },
  },
  block: {
    h2: ({ children }) => (
      <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 mt-10 mb-4 first:mt-0 leading-snug">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="text-xl sm:text-2xl font-bold text-zinc-900 mt-8 mb-3 leading-snug">
        {children}
      </h3>
    ),
    h4: ({ children }) => (
      <h4 className="text-lg font-semibold text-zinc-900 mt-6 mb-2">
        {children}
      </h4>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-fuchsia-600 pl-5 py-1 my-7 text-zinc-700 italic text-lg bg-fuchsia-50/40 rounded-r-lg">
        {children}
      </blockquote>
    ),
    normal: ({ children }) => (
      <p className="text-zinc-700 leading-relaxed mb-5 text-base sm:text-lg">
        {children}
      </p>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="list-disc pl-6 mb-6 space-y-2 text-zinc-700 text-base sm:text-lg">
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="list-decimal pl-6 mb-6 space-y-2 text-zinc-700 text-base sm:text-lg">
        {children}
      </ol>
    ),
  },
  marks: {
    link: ({ value, children }) => {
      const href = (value as { href?: string } | undefined)?.href || "#";
      const isExternal = href.startsWith("http");
      return (
        <a
          href={href}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          className="text-fuchsia-700 hover:text-fuchsia-800 underline underline-offset-3 font-medium"
        >
          {children}
        </a>
      );
    },
  },
};

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;

  const postQuery = groq`*[_type == "insightPost" && slug.current == $slug][0]{
    _id,
    title,
    description,
    date,
    body,
    coverImage,
    "authorName": author->name,
    "authorImage": author->authorImage,
    "categoryTitle": category->title,
    "categoryId": category->_id
  }`;

  const rawPost: Omit<InsightPostDetail, "readTime"> = await client.fetch(
    postQuery,
    { slug }
  );

  if (!rawPost) {
    return notFound();
  }

  const post: InsightPostDetail = {
    ...rawPost,
    readTime: calculateReadTime(rawPost.body),
  };

  const relatedPostsQuery = groq`*[_type == "insightPost" && category._ref == $categoryId && _id != $currentId][0...3]{
    title,
    description,
    "slug": slug.current,
    body,
    "authorName": author->name,
    "categoryTitle": category->title
  }`;

  const rawRelatedPosts: Array<Omit<RelatedPostItem, "readTime">> = await client.fetch(relatedPostsQuery, {
    categoryId: post.categoryId,
    currentId: post._id,
  });

  const relatedPosts: RelatedPostItem[] = (rawRelatedPosts || []).map((p) => ({
    ...p,
    readTime: calculateReadTime(p.body),
  }));

  const ogImage = post.coverImage
    ? urlFor(post.coverImage).width(1200).height(630).url()
    : undefined;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    image: ogImage,
    datePublished: post.date,
    author: {
      "@type": "Person",
      name: post.authorName,
    },
    publisher: {
      "@type": "Organization",
      name: "Dialogus",
      logo: {
        "@type": "ImageObject",
        url: "https://www.dialogus.co.in/logo3.jpg",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://www.dialogus.co.in/insights/${slug}`,
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.dialogus.co.in",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Insights",
        item: "https://www.dialogus.co.in/insights",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: `https://www.dialogus.co.in/insights/${slug}`,
      },
    ],
  };

  return (
    <main className="pt-20 bg-white text-zinc-900 min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Hero Section with Cover Image and High-Contrast Scrim */}
      <section className="relative w-full min-h-[65vh] md:min-h-[75vh] flex items-end bg-zinc-100">
        {post.coverImage && (
          <Image
            src={urlFor(post.coverImage).url()}
            alt={post.title}
            fill
            className="object-cover"
            priority
          />
        )}

        {/* Strong scrim for guaranteed AA/AAA dark text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/92 to-white/25" />

        <div className="relative z-10 w-full px-4 sm:px-6 md:px-10 pb-10 sm:pb-14 pt-16">
          <div className="max-w-4xl mx-auto text-center md:text-left">
            <Link
              href="/insights"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-zinc-700 hover:text-fuchsia-700 mb-5 transition-colors"
            >
              <ArrowLeft size={14} aria-hidden="true" />
              <span>All Insights</span>
            </Link>

            {/* Category & Read Time */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mb-4">
              {post.categoryTitle && (
                <span className="inline-block px-3.5 py-1 bg-fuchsia-100 text-fuchsia-800 rounded-full text-xs sm:text-sm font-semibold border border-fuchsia-300">
                  {post.categoryTitle}
                </span>
              )}
              <span className="text-xs sm:text-sm font-medium text-zinc-700">
                {post.readTime}
              </span>
            </div>

            {/* Title */}
            <h1 className="hero-title text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-5 leading-tight text-zinc-900">
              {post.title}
            </h1>

            {/* Author + Meta Info */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-center md:justify-start gap-4 text-zinc-700 mb-5 items-center">
              <div className="flex items-center gap-3">
                {post.authorImage ? (
                  <Image
                    src={urlFor(post.authorImage).url()}
                    alt={post.authorName}
                    width={56}
                    height={56}
                    className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl border-2 border-fuchsia-400 shadow-sm object-cover"
                  />
                ) : (
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl border-2 border-fuchsia-300 bg-fuchsia-100 flex items-center justify-center">
                    <span className="text-fuchsia-800 font-semibold text-lg">
                      {post.authorName?.charAt(0) || "D"}
                    </span>
                  </div>
                )}
                <div className="text-left">
                  <p className="font-semibold text-zinc-900 text-sm sm:text-base">
                    {post.authorName}
                  </p>
                  <p className="text-xs text-zinc-600">Author</p>
                </div>
              </div>

              <div className="hidden sm:block h-8 w-px bg-zinc-300" />

              <div className="text-xs sm:text-sm text-center sm:text-left">
                <time
                  dateTime={post.date}
                  className="text-zinc-900 font-medium block"
                >
                  {new Date(post.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </time>
                <p className="text-zinc-600">Published</p>
              </div>

              <div className="hidden sm:block h-8 w-px bg-zinc-300" />

              <div className="flex items-center">
                <ShareButton title={post.title} text={post.description} />
              </div>
            </div>

            {/* Standfirst / Short Description */}
            <p className="text-base sm:text-lg md:text-xl text-zinc-700 leading-relaxed max-w-3xl mx-auto md:mx-0">
              {post.description}
            </p>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <article className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <div className="prose prose-lg max-w-none">
              <PortableText value={post.body} components={ptComponents} />
            </div>
          </div>
        </div>
      </article>

      {/* More on DIALOGUS */}
      {relatedPosts.length > 0 && (
        <section className="py-16 bg-zinc-50 border-t border-zinc-200">
          <div className="container mx-auto px-6">
            <div className="max-w-6xl mx-auto">
              <h2 className="section-title text-2xl sm:text-3xl font-bold text-zinc-900 mb-10 text-center">
                More on DIALOGUS
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {relatedPosts.map((relatedPost) => (
                  <Link
                    key={relatedPost.slug}
                    href={`/insights/${relatedPost.slug}`}
                    className="group block h-full"
                  >
                    <article className="card-base h-full p-6 flex flex-col justify-between">
                      <div>
                        <span className="inline-block px-3 py-1 bg-fuchsia-50 text-fuchsia-700 border border-fuchsia-200 rounded-full text-xs font-semibold mb-3">
                          {relatedPost.categoryTitle}
                        </span>
                        <h3 className="text-xl font-bold text-zinc-900 mb-3 group-hover:text-fuchsia-700 transition-colors line-clamp-2">
                          {relatedPost.title}
                        </h3>
                        <p className="text-zinc-600 text-sm mb-4 line-clamp-3 leading-relaxed">
                          {relatedPost.description}
                        </p>
                      </div>
                      <div className="flex items-center gap-2.5 text-xs text-zinc-600 pt-3 border-t border-zinc-100">
                        <div className="w-6 h-6 rounded-full bg-fuchsia-100 flex items-center justify-center shrink-0">
                          <span className="text-fuchsia-800 font-semibold text-xs">
                            {relatedPost.authorName?.charAt(0) || "D"}
                          </span>
                        </div>
                        <span className="font-medium text-zinc-900">
                          {relatedPost.authorName}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{relatedPost.readTime}</span>
                      </div>
                    </article>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
