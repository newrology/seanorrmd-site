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

// Source: LinkedIn recommendations on Sean's profile, quoted word for word
// (whole sentences only). Not yet approved for the live site.
export const ENDORSEMENTS: Endorsement[] = [
  {
    quote:
      "It was a pleasure to work with Dr. Orr over many different assignments. If ever I had to make a single recommendation for a neurologist it would be Dr. Orr with absolutely no equivocation.",
    name: "Chad Christensen",
    role: "Recruited Dr. Orr to support a hospital neurology group",
    approved: false,
  },
  {
    quote:
      "Dr. Orr is a great physician who not only understands his role as a caregiver but has a view of the future and the role new therapies and technology play in Stroke treatment.",
    name: "Jeffrey Aber, MBA",
    role: "Healthcare strategy executive",
    approved: false,
  },
  {
    quote:
      "I have seen Sean Orr to be an excellent diagnostician, who can quickly resolve confusing issues. Additionally Sean is a man of high integrity who stands by his words.",
    name: "Patricia Quinlan",
    role: "Owner, Quinlan Medical Management",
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
