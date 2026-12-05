import Link from "next/link";
import { PageHeader } from "@/components/editorial";
import { NewsletterSignup } from "@/components/newsletter-signup";
import { sortedPosts } from "@/lib/posts";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Blog",
  description:
    "Essays by Sean C. Orr, M.D. on brain health, The Neuroeconomy, and physician-led medicine.",
  path: "/blog",
});

const dateFormat = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});

export default function BlogPage() {
  const posts = sortedPosts();
  return (
    <div>
      <PageHeader eyebrow="Writing" title="Blog">
        <p>Essays on brain health, The Neuroeconomy, and physician-led medicine.</p>
      </PageHeader>
      <div className="px-6 py-16 md:py-24">
        <div className="mx-auto max-w-3xl">
          {posts.length === 0 ? (
            <div className="band-paper rounded-xl border border-navy/10 p-8 text-center md:p-12">
              <span className="rule-gold mx-auto" aria-hidden="true" />
              <p className="mt-5 font-serif text-2xl text-navy">The first essays are coming soon.</p>
              <p className="mt-3 text-sm leading-relaxed text-navy/70">
                The first series, on The Neuroeconomy, is in the works.
              </p>
              <div className="mt-8 flex justify-center text-left">
                <NewsletterSignup />
              </div>
            </div>
          ) : (
            <ul className="divide-y divide-navy/10 border-y border-navy/10">
              {posts.map((post) => (
                <li key={post.slug} className="py-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep">
                    <time dateTime={post.date}>{dateFormat.format(new Date(post.date))}</time>
                    {post.series ? <> &middot; {post.series}</> : null}
                  </p>
                  <h2 className="mt-3 font-serif text-3xl leading-snug text-navy">
                    <Link href={`/blog/${post.slug}`} className="transition-colors hover:text-gold-deep">
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-navy/70">{post.summary}</p>
                </li>
              ))}
            </ul>
          )}
          {posts.length > 0 && (
            <div className="mt-12 flex justify-center">
              <NewsletterSignup />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
