import type { Metadata } from "next";
import type { ComponentType } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader, Prose } from "@/components/editorial";
import { getPost, POSTS } from "@/lib/posts";
import { SITE_URL } from "@/lib/site";
import LivingThroughTheNeuroeconomy from "@/content/blog/living-through-the-neuroeconomy";

const BODIES: Record<string, ComponentType> = {
  "living-through-the-neuroeconomy": LivingThroughTheNeuroeconomy,
};

export const dynamicParams = false;

export function generateStaticParams() {
  return POSTS.map((post) => ({ slug: post.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.summary,
    alternates: { canonical: `/blog/${post.slug}` },
    authors: [{ name: "Sean C. Orr, M.D.", url: SITE_URL }],
    openGraph: {
      type: "article",
      title: post.title,
      description: post.summary,
      url: `/blog/${post.slug}`,
      publishedTime: post.date,
      authors: ["Sean C. Orr, M.D."],
    },
  };
}

const dateFormat = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  const Body = BODIES[slug];
  if (!post || !Body) notFound();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.summary,
    datePublished: post.date,
    url: `${SITE_URL}/blog/${post.slug}`,
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
    author: { "@id": `${SITE_URL}/#person` },
    publisher: { "@id": `${SITE_URL}/#person` },
    ...(post.series ? { isPartOf: { "@type": "CreativeWorkSeries", name: post.series } } : {}),
  };

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c") }}
      />
      <PageHeader eyebrow={post.series ?? "Blog"} title={post.title}>
        <p>
          Sean C. Orr, M.D. &middot; <time dateTime={post.date}>{dateFormat.format(new Date(post.date))}</time>
        </p>
      </PageHeader>
      <div className="px-6 py-14 md:py-20">
        <Prose>
          <Body />
        </Prose>
        <div className="mx-auto mt-14 max-w-3xl">
          <Link
            href="/blog"
            className="text-xs font-semibold uppercase tracking-[0.15em] text-gold-deep transition-colors hover:text-navy"
          >
            <span aria-hidden="true">&larr;</span> All posts
          </Link>
        </div>
      </div>
    </article>
  );
}
