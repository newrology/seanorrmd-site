import type { Metadata } from "next";
import type { ComponentType } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader, Prose } from "@/components/editorial";
import { ShareArticle } from "@/components/share-article";
import { getPost, POSTS } from "@/lib/posts";
import { SITE_URL } from "@/lib/site";
import LivingThroughTheNeuroeconomy from "@/content/blog/living-through-the-neuroeconomy";
import WhatIsOptimalHealth from "@/content/blog/what-is-optimal-health";
import NeuroDesign from "@/content/blog/neurodesign";
import ProcrusteanMedicine from "@/content/blog/procrustean-medicine";
import ShortSellingMedicine from "@/content/blog/short-selling-medicine";

const BODIES: Record<string, ComponentType> = {
  "living-through-the-neuroeconomy": LivingThroughTheNeuroeconomy,
  "what-is-optimal-health": WhatIsOptimalHealth,
  neurodesign: NeuroDesign,
  "procrustean-medicine": ProcrusteanMedicine,
  "short-selling-medicine": ShortSellingMedicine,
};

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

  const postUrl = `${SITE_URL}/blog/${post.slug}`;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.summary,
    datePublished: post.date,
    url: postUrl,
    mainEntityOfPage: postUrl,
    ...(post.mediumUrl ? { sameAs: post.mediumUrl } : {}),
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
        <div className="mt-6">
          <ShareArticle url={postUrl} title={post.title} summary={post.summary} tone="dark" />
        </div>
      </PageHeader>
      <div className="px-6 py-14 md:py-20">
        <Prose>
          <Body />
        </Prose>
        <aside
          aria-labelledby="join-conversation"
          className="band-paper mx-auto mt-14 max-w-3xl rounded-xl border border-navy/10 p-8 md:p-10"
        >
          <span className="rule-gold" aria-hidden="true" />
          <h2 id="join-conversation" className="mt-4 font-serif text-2xl font-medium text-navy">
            Join the conversation
          </h2>
          {post.mediumUrl ? (
            <p className="mt-3 text-base leading-relaxed text-navy/75">
              Comments on this essay live on Medium, where the same piece is published. Read it there to leave a
              response, highlight a passage, or share it with your followers.
            </p>
          ) : (
            <p className="mt-3 text-base leading-relaxed text-navy/75">
              If this essay was worth your time, pass it along to someone who would enjoy it.
            </p>
          )}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {post.mediumUrl ? (
              <a
                href={post.mediumUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-cream transition-colors hover:bg-navy-light"
              >
                Comment on Medium <span aria-hidden="true">&#8599;</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : null}
            <ShareArticle url={postUrl} title={post.title} summary={post.summary} />
          </div>
        </aside>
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
