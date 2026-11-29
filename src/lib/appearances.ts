// Podcast and TV appearances shown on the Media page. Newest first.
// Facts come from the outlet's own episode page; check them there before adding.

export type Appearance = {
  title: string;
  show: string;
  outlet: string;
  host?: string;
  /** ISO date the episode was published. */
  date: string;
  youtubeId: string;
  /** The outlet's own page for the episode. */
  sourceUrl: string;
  summary: string;
};

export const APPEARANCES: Appearance[] = [
  {
    title: "Legacy of Leaders with Sean Orr of The Neurogenesis Project",
    show: "Legacy of Leaders",
    outlet: "Daily News Network",
    host: "John Chappelear",
    date: "2026-11-17",
    youtubeId: "gUR1eGX4OUo",
    sourceUrl:
      "https://dailynewsnetwork.com/2026/shows/legacy-of-leaders/legacy-of-leaders-with-sean-orr-of-the-neurogenesis-project/",
    summary:
      "On Legacy of Leaders, a Daily News Network show from Buzz Media Group featuring interviews with entrepreneurs and business leaders, host John Chappelear talks with Dr. Orr, Chief Medical Officer and Co-founder of The Neurogenesis Project.",
  },
];
