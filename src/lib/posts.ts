// Blog posts. Each post is published only after Sean approves its final text.
//
// To publish the first post: add it below, then add the post page at
// src/app/blog/[slug]/page.tsx (with generateStaticParams over POSTS and
// `export const dynamicParams = false`). That page is not in the codebase yet
// because, with Cache Components on, a dynamic route whose
// generateStaticParams returns no params fails the build.

export type Post = {
  slug: string;
  title: string;
  /** ISO date, e.g. "2026-12-01". */
  date: string;
  /** One or two sentences shown on the blog index and in search results. */
  summary: string;
  /** Optional series name, e.g. "The Neuroeconomy". */
  series?: string;
};

export const POSTS: Post[] = [];

export function sortedPosts(): Post[] {
  return [...POSTS].sort((a, b) => b.date.localeCompare(a.date));
}
