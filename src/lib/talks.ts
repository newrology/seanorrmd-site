/**
 * Conference talks and panels, newest first. Add an entry only once the
 * talk has happened and the details are confirmed.
 */
export type Talk = {
  event: string;
  session: string;
  role: string;
  date: string; // ISO date of the talk
  venue: string;
  city: string;
};

export const TALKS: Talk[] = [
  {
    event: "Disrupt Health at the Disrupt IT conference, Jax Tech Fest 2025",
    session: "The Future of Mental Health: Scalable Care for a Growing Crisis",
    role: "Panelist",
    date: "2025-08-27",
    venue: "Prime Osborn Convention Center",
    city: "Jacksonville, Florida",
  },
];
