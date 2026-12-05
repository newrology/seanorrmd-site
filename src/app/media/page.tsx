import Link from "next/link";
import { PageHeader } from "@/components/editorial";
import { VideoFacade } from "@/components/video-facade";
import { APPEARANCES } from "@/lib/appearances";
import { TALKS } from "@/lib/talks";
import { SITE_URL } from "@/lib/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Media",
  description:
    "Press mentions, podcast appearances, conference talks, and The Braincast video series from Dr. Sean C. Orr.",
  path: "/media",
});

const dateFormat = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});

const appearancesJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${SITE_URL}/media#appearances`,
  url: `${SITE_URL}/media`,
  name: "Media: Sean C. Orr, M.D.",
  about: { "@id": `${SITE_URL}/#person` },
  hasPart: APPEARANCES.map((a) => ({
    "@type": "VideoObject",
    name: a.title,
    description: a.summary,
    uploadDate: a.date,
    thumbnailUrl: `https://i.ytimg.com/vi/${a.youtubeId}/hqdefault.jpg`,
    contentUrl: `https://www.youtube.com/watch?v=${a.youtubeId}`,
    embedUrl: `https://www.youtube-nocookie.com/embed/${a.youtubeId}`,
    url: a.sourceUrl,
    publisher: { "@type": "Organization", name: a.outlet },
    actor: { "@id": `${SITE_URL}/#person` },
  })),
};

const talksJsonLd = TALKS.map((t) => ({
  "@context": "https://schema.org",
  "@type": "Event",
  name: `${t.event}: ${t.session}`,
  description: t.description,
  startDate: t.date,
  endDate: t.date,
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  image: [`${SITE_URL}/opengraph-image`],
  organizer: { "@type": "Organization", name: t.organizer },
  location: {
    "@type": "Place",
    name: t.venue,
    address: {
      "@type": "PostalAddress",
      addressLocality: t.city.split(", ")[0],
      addressRegion: t.city.split(", ")[1],
      addressCountry: "US",
    },
  },
  performer: { "@id": `${SITE_URL}/#person` },
}));

const placeholderSections = [
  {
    title: "Press Mentions",
    description: "Featured coverage and media mentions.",
  },
];

export default function MediaPage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(appearancesJsonLd).replace(/</g, "\\u003c") }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(talksJsonLd).replace(/</g, "\\u003c") }}
      />
      <PageHeader eyebrow="Press" title="Media">
        <p>
          Talks, interviews, and media appearances. To book a talk, see{" "}
          <Link
            href="/speaking"
            className="font-medium text-gold underline decoration-gold/40 underline-offset-4 hover:text-gold-light"
          >
            Speaking
          </Link>
          . For media inquiries, please use the{" "}
          <Link
            href="/contact"
            className="font-medium text-gold underline decoration-gold/40 underline-offset-4 hover:text-gold-light"
          >
            contact form
          </Link>
          .{" "}
          <a
            href="/sean-orr-md-headshot.jpg"
            download
            className="font-medium text-gold underline decoration-gold/40 underline-offset-4 hover:text-gold-light"
          >
            Download a high-resolution headshot
          </a>
          .
        </p>
      </PageHeader>
    <div className="px-6 py-16 md:py-24">
      <div className="mx-auto max-w-5xl">
        {/* The Braincast */}
        <section>
          <div className="band-paper relative overflow-hidden rounded-xl border border-navy/10 p-8 md:p-12">
            <span className="rule-gold" aria-hidden="true" />
            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep">
              Video Series
            </p>
            <h2 className="mt-3 font-serif text-4xl font-medium text-navy">
              The Braincast
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-navy/75">
              Deep dives on brain health, neuroscience, physician advocacy, and
              the intersection of medicine and media. Featuring conversations
              with experts, researchers, and physicians who are pushing the
              field forward.
            </p>
            <a
              href="https://www.youtube.com/@TheNeurogenesisProject"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block rounded-full bg-navy px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-cream transition-colors hover:bg-navy-light"
            >
              Watch on YouTube &rarr;
            </a>
          </div>
        </section>

        {/* Podcast and TV appearances */}
        <section className="mt-16" aria-labelledby="appearances-heading">
          <span className="rule-gold" aria-hidden="true" />
          <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep">
            Interviews
          </p>
          <h2 id="appearances-heading" className="mt-3 font-serif text-4xl font-medium text-navy">
            Podcast &amp; TV Appearances
          </h2>
          <div className="mt-10 space-y-14">
            {APPEARANCES.map((a) => (
              <article key={a.youtubeId} className="grid items-start gap-8 lg:grid-cols-5">
                <div className="lg:col-span-3">
                  <VideoFacade youtubeId={a.youtubeId} title={a.title} />
                </div>
                <div className="lg:col-span-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-gold-deep">
                    {a.outlet}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-medium leading-snug text-navy">
                    {a.title}
                  </h3>
                  <p className="mt-2 text-sm text-navy/70">
                    {a.show}
                    {a.host ? ` · Host ${a.host}` : ""} ·{" "}
                    <time dateTime={a.date}>{dateFormat.format(new Date(a.date))}</time>
                  </p>
                  <p className="mt-4 text-base leading-relaxed text-navy/80">{a.summary}</p>
                  <a
                    href={a.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-block text-sm font-semibold text-gold-deep underline underline-offset-4 hover:text-navy"
                  >
                    View on {a.outlet} <span aria-hidden="true">&rarr;</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Conference talks */}
        <section className="mt-16" aria-labelledby="talks-heading">
          <span className="rule-gold" aria-hidden="true" />
          <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep">
            Speaking
          </p>
          <h2 id="talks-heading" className="mt-3 font-serif text-4xl font-medium text-navy">
            Conference Talks
          </h2>
          <ul className="mt-10 divide-y divide-navy/10 border-y border-navy/10">
            {TALKS.map((t) => (
              <li key={`${t.date}-${t.session}`} className="grid gap-2 py-8 md:grid-cols-4 md:gap-8">
                <p className="text-sm font-semibold text-gold-deep">
                  <time dateTime={t.date}>{dateFormat.format(new Date(t.date))}</time>
                </p>
                <div className="md:col-span-3">
                  <h3 className="font-serif text-2xl font-medium leading-snug text-navy">
                    {t.session}
                  </h3>
                  <p className="mt-2 text-base text-navy/80">
                    {t.role} · {t.event}
                  </p>
                  <p className="mt-1 text-sm text-navy/70">
                    {t.venue}, {t.city}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Placeholder sections */}
        <div className="mt-16 grid gap-6">
          {placeholderSections.map((section) => (
            <div
              key={section.title}
              className="rounded-xl border border-dashed border-navy/20 bg-white/60 p-8 text-center"
            >
              <h3 className="font-serif text-xl text-navy">{section.title}</h3>
              <p className="mt-2 text-sm text-gray">{section.description}</p>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.15em] text-navy/70">
                Coming soon
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
    </div>
  );
}
