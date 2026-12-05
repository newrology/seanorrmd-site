/**
 * Short quotes from colleagues, shown on the home page.
 *
 * Add a quote only with the person's written permission to publish their
 * exact words, name and title, and set `approved: true` once you have it.
 * Never paraphrase, never write a quote for someone, and never use patients.
 *
 * Entries with `approved: false` are placeholders. They show only on preview
 * deployments, marked as placeholders, and never on the live site.
 */
export type Endorsement = {
  quote: string;
  name: string;
  role: string;
  approved: boolean;
};

export const ENDORSEMENTS: Endorsement[] = [
  {
    quote: "Placeholder: one or two sentences in their own words, sent with their permission.",
    name: "A podcast or show host",
    role: "for example, the host of an interview Dr. Orr appeared on",
    approved: false,
  },
  {
    quote: "Placeholder: one or two sentences in their own words, sent with their permission.",
    name: "A physician colleague or mentor",
    role: "for example, someone who trained or practiced with Dr. Orr",
    approved: false,
  },
  {
    quote: "Placeholder: one or two sentences in their own words, sent with their permission.",
    name: "An event organizer",
    role: "for example, someone who booked Dr. Orr for a panel or talk",
    approved: false,
  },
];

/**
 * Preview deployments show placeholders so the layout can be reviewed.
 * Production shows approved quotes only, so a merge can't publish a placeholder.
 */
export function visibleEndorsements(): Endorsement[] {
  const isProduction = process.env.VERCEL_ENV === "production";
  return ENDORSEMENTS.filter((e) => e.approved || !isProduction);
}
