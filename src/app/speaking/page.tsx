import Link from "next/link";
import { Eyebrow, PageHeader } from "@/components/editorial";
import { BOOKING_ENABLED, BOOKING_URL, ONE_SHEET_PATH, SITE_URL } from "@/lib/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Speaking",
  description:
    "Book Dr. Sean C. Orr, fellowship-trained neurologist and physician entrepreneur, for keynotes, panels, and interviews on The Neuroeconomy, stroke care, and physician independence.",
  path: "/speaking",
});

// Signature talks. Titles and descriptions are Sean's to approve.
const talks = [
  {
    title: "The Neuroeconomy",
    audience: "Business leaders, employers, physicians",
    description:
      "Why income now rides on frontal lobe function, and what that means for how we protect the brain at work.",
  },
  {
    title: "What the First Stroke Teams Got Right",
    audience: "Hospital and physician leaders",
    description:
      "Lessons from the early days of interventional neurology on building teams that move fast when minutes matter.",
  },
  {
    title: "Doctors Who Own Their Voice Own Their Future",
    audience: "Physicians and medical groups",
    description:
      "How physicians can stay independent, speak for their profession, and build beyond the exam room.",
  },
];

const steps = BOOKING_ENABLED
  ? [
      "Book a 15-minute call, or send the event, date, audience, and format.",
      "We talk through the room and the topic to see if it's a fit.",
      "You get a confirmed topic, bio, and headshot for your program.",
    ]
  : [
      "Send the event, date, audience, and format.",
      "We set up a short call to see if it's a fit.",
      "You get a confirmed topic, bio, and headshot for your program.",
    ];

const CONTACT_HREF = "/contact?reason=Speaking%20engagement";

const speakingJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${SITE_URL}/speaking#page`,
  url: `${SITE_URL}/speaking`,
  name: "Speaking: Sean C. Orr, M.D.",
  description:
    "Keynotes, panels, and interviews with Dr. Sean C. Orr on The Neuroeconomy, stroke care, and physician independence.",
  isPartOf: { "@id": `${SITE_URL}/#website` },
  about: { "@id": `${SITE_URL}/#person` },
  significantLink: [`${SITE_URL}/contact?reason=Speaking%20engagement`, `${SITE_URL}${ONE_SHEET_PATH}`, `${SITE_URL}/media`],
  mainEntity: {
    "@type": "ItemList",
    name: "Signature talks",
    itemListElement: talks.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "CreativeWork",
        name: t.title,
        description: t.description,
        audience: { "@type": "Audience", audienceType: t.audience },
        creator: { "@id": `${SITE_URL}/#person` },
      },
    })),
  },
};

export default function SpeakingPage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(speakingJsonLd).replace(/</g, "\\u003c") }}
      />
      <PageHeader eyebrow="Keynotes · Panels · Interviews" title="Speaking">
        <p>
          A neurologist&apos;s view of brain health, stroke care, and physician
          independence, for audiences who want substance over slides.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          {BOOKING_ENABLED ? (
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block rounded-full bg-gold px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-navy transition-colors hover:bg-gold-light"
            >
              Book a 15-minute call
            </a>
          ) : (
            <Link
              href={CONTACT_HREF}
              className="inline-block rounded-full bg-gold px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-navy transition-colors hover:bg-gold-light"
            >
              Request a speaking date
            </Link>
          )}
          <a
            href={ONE_SHEET_PATH}
            download
            className="text-xs font-semibold uppercase tracking-[0.15em] text-cream/80 underline decoration-cream/30 underline-offset-4 transition-colors hover:text-gold"
          >
            Download the speaker one-sheet (PDF)
          </a>
        </div>
      </PageHeader>

      <div className="px-6 py-16 md:py-24">
        <div className="mx-auto max-w-5xl">
          <section aria-labelledby="talks-heading">
            <Eyebrow>Signature talks</Eyebrow>
            <h2 id="talks-heading" className="mt-4 font-serif text-3xl font-medium text-navy md:text-4xl">
              Three talks, tailored to your room
            </h2>
            <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-navy/10 bg-navy/10 md:grid-cols-3">
              {talks.map((t, i) => (
                <article key={t.title} className="flex flex-col bg-white p-7">
                  <span className="font-serif text-sm italic text-gold-deep">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-serif text-2xl leading-snug text-navy">{t.title}</h3>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-[0.12em] text-gold-deep">
                    {t.audience}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-navy/75">{t.description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="mt-16 grid gap-10 md:grid-cols-2" aria-labelledby="booking-heading">
            <div>
              <Eyebrow>How booking works</Eyebrow>
              <h2 id="booking-heading" className="mt-4 font-serif text-3xl font-medium text-navy">
                Three steps
              </h2>
              <ol className="mt-6 space-y-4">
                {steps.map((s, i) => (
                  <li key={s} className="flex gap-4 text-base leading-relaxed text-navy/80">
                    <span className="font-serif text-lg italic text-gold-deep">{i + 1}.</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="band-paper flex flex-col justify-center rounded-xl border border-navy/10 p-8">
              <p className="font-serif text-2xl leading-snug text-navy">
                Planning an event?
              </p>
              {BOOKING_ENABLED ? (
                <>
                  <a
                    href={BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-block self-start rounded-full bg-navy px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-cream transition-colors hover:bg-navy-light"
                  >
                    Book a 15-minute call
                  </a>
                  <p className="mt-3 text-sm text-navy/70">
                    Prefer to write?{" "}
                    <Link href={CONTACT_HREF} className="font-semibold text-gold-deep underline underline-offset-4 hover:text-navy">
                      Send the details
                    </Link>{" "}
                    or{" "}
                    <a href={ONE_SHEET_PATH} download className="font-semibold text-gold-deep underline underline-offset-4 hover:text-navy">
                      download the one-sheet
                    </a>
                    .
                  </p>
                </>
              ) : (
                <>
                  <Link
                    href={CONTACT_HREF}
                    className="mt-6 inline-block self-start rounded-full bg-navy px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-cream transition-colors hover:bg-navy-light"
                  >
                    Request a speaking date
                  </Link>
                  <p className="mt-3 text-sm text-navy/70">
                    Need a bio for your program?{" "}
                    <a href={ONE_SHEET_PATH} download className="font-semibold text-gold-deep underline underline-offset-4 hover:text-navy">
                      Download the one-sheet
                    </a>
                    .
                  </p>
                </>
              )}
              <Link
                href="/media"
                className="mt-4 text-sm font-semibold text-gold-deep underline underline-offset-4 hover:text-navy"
              >
                See past talks and interviews <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
