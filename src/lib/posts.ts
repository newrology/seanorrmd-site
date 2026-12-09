// Blog posts. Each post is published only after Sean approves its final text.
//
// To add a post: put its body in src/content/blog/<slug>.tsx, add an entry
// below, and map the slug to its body in src/app/blog/[slug]/page.tsx.
// (Cache Components is on, so generateStaticParams must return at least one
// post and the dynamicParams segment option is not allowed.)

export type Post = {
  slug: string;
  title: string;
  /** ISO date, e.g. "2026-12-01". */
  date: string;
  /** One or two sentences shown on the blog index and in search results. */
  summary: string;
  /** Optional series name, e.g. "The Neuroeconomy". */
  series?: string;
  /**
   * The post's copy on Medium, where readers can comment. Leave out until the
   * Medium copy is live; the "Join the conversation" block only shows when set.
   */
  mediumUrl?: string;
};

export const POSTS: Post[] = [
  {
    slug: "living-through-the-neuroeconomy",
    title: "Living Through the Neuroeconomy",
    date: "2026-12-08",
    summary:
      "Why I left conventional healthcare, how the economy moved from muscle to mind, and what COVID and AI mean for the intelligence we live on. The first essay in a series.",
    series: "The Neuroeconomy",
    mediumUrl: "https://drseanorr.medium.com/living-through-the-neuroeconomy-119e51568899",
  },
  {
    slug: "what-is-optimal-health",
    title: "Answering the Question: What Is Optimal Health?",
    date: "2017-04-10",
    summary:
      "My 2017 attempt to define Optimal Health, why our standard of living rests on our standard of cognition, and the technologies that could make it reachable for everyone.",
    mediumUrl: "https://drseanorr.medium.com/answering-the-question-what-is-optimal-health-9cd40eeeff64",
  },
  {
    slug: "neurodesign",
    title: "NeuroDesign",
    date: "2017-04-15",
    summary:
      "My 2017 map of the ideas I keep returning to: the neurosciences, the Neuroeconomy, Optimal Health, neuroenhancement, neurotheology and the antifragile physician.",
    mediumUrl: "https://medium.com/series/neurodesign-9201b73f4aeb",
  },
  {
    slug: "procrustean-medicine",
    title: "Procrustean Medicine",
    date: "2018-06-15",
    summary:
      "Why one-size-fits-all care fails patients, how sham peer review silences physicians, and what transparency, praxis and power would restore. Written in 2018.",
    mediumUrl: "https://drseanorr.medium.com/procrustean-medicine-a096bcfcd358",
  },
  {
    slug: "short-selling-medicine",
    title: "Short Selling Medicine",
    date: "2021-02-08",
    summary:
      "How investors bet against your health: the GameStop squeeze, and how short sellers used my whistleblower case in their campaign against Questcor. Written in 2021.",
    mediumUrl: "https://drseanorr.medium.com/short-selling-medicine-ca296a76a76a",
  },
];

export function getPost(slug: string): Post | undefined {
  return POSTS.find((p) => p.slug === slug);
}

export function sortedPosts(): Post[] {
  return [...POSTS].sort((a, b) => b.date.localeCompare(a.date));
}
