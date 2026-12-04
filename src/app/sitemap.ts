import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { sortedPosts } from "@/lib/posts";
import { PAGE_UPDATED } from "@/lib/meta";

type Freq = NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;

const PAGES: { path: string; changeFrequency: Freq; priority: number }[] = [
  { path: "/", changeFrequency: "monthly", priority: 1 },
  { path: "/about", changeFrequency: "monthly", priority: 0.8 },
  { path: "/ventures", changeFrequency: "monthly", priority: 0.8 },
  { path: "/faq", changeFrequency: "monthly", priority: 0.7 },
  { path: "/media", changeFrequency: "weekly", priority: 0.7 },
  { path: "/publications", changeFrequency: "monthly", priority: 0.7 },
  { path: "/blog", changeFrequency: "weekly", priority: 0.7 },
  { path: "/contact", changeFrequency: "yearly", priority: 0.5 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.2 },
  { path: "/terms", changeFrequency: "yearly", priority: 0.2 },
];

// lastModified is each page's real last-change date (lib/meta.ts), not the
// time the sitemap was generated, so search engines can trust it.
export default function sitemap(): MetadataRoute.Sitemap {
  const posts = sortedPosts();
  const pages = PAGES.map((p) => {
    // The blog index changes whenever a post is published.
    const newest = posts[0]?.date;
    const date = p.path === "/blog" && newest && newest > PAGE_UPDATED[p.path] ? newest : PAGE_UPDATED[p.path];
    return {
      url: p.path === "/" ? SITE_URL : `${SITE_URL}${p.path}`,
      lastModified: new Date(date),
      changeFrequency: p.changeFrequency,
      priority: p.priority,
    };
  });
  return [
    ...pages,
    ...posts.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: new Date(post.date),
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
