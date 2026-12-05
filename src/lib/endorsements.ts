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
// (whole sentences only, misspellings marked [sic]). Approved by Sean on
// Dec 5, 2026.
export const ENDORSEMENTS: Endorsement[] = [
  {
    quote:
      "It was a pleasure to work with Dr. Orr over many different assignments. If ever I had to make a single recommendation for a neurologist it would be Dr. Orr with absolutely no equivocation.",
    name: "Chad Christensen",
    role: "Recruited Dr. Orr to support a hospital neurology group",
    approved: true,
  },
  {
    quote:
      "Dr. Orr is a great physician who not only understands his role as a caregiver but has a view of the future and the role new therapies and technology play in Stroke treatment.",
    name: "Jeffrey Aber, MBA",
    role: "Healthcare strategy executive",
    approved: true,
  },
  {
    quote:
      "I have seen Sean Orr to be an excellent diagnostician, who can quickly resolve confusing issues. Additionally Sean is a man of high integrity who stands by his words.",
    name: "Patricia Quinlan",
    role: "Owner, Quinlan Medical Management",
    approved: true,
  },
  {
    quote:
      "Dr. Orr is a very well rounded physician who exemplifies excellence in every aspect of his life. Furthermore, in his role as Director of Clinical Research for the Alabama Neurological Institute (ANI) his expertice [sic] in neurologic care along with knowledge of information technology and buisness [sic] created the foundation upon which the ANI Research Department currently stands.",
    name: "David Rhodes",
    role: "Director of Clinical Research, Alabama Neurological Institute",
    approved: true,
  },
  {
    quote:
      "Dr. Orr's intense committment [sic] to Neurosciences and his collaborative nature have been great contributions to expanding clinical outcomes. He is high energy, focused, and outcomes oriented.",
    name: "Kristin Vondrak",
    role: "Quality Officer",
    approved: true,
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
