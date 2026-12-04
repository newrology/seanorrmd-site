import Link from "next/link";
import { Eyebrow, PageHeader } from "@/components/editorial";
import { pageMeta } from "@/lib/meta";
import { PROFILES, SITE_URL } from "@/lib/site";
import {
  ABSTRACTS,
  ARTICLES,
  BIBLIOGRAPHY_CHECKED,
  ORCID_ID,
  ORCID_URL,
  ORR_PATTERN,
  doiUrl,
  pmcUrl,
  pubmedUrl,
  type Work,
} from "@/lib/publications";

export const metadata = pageMeta({
  title: "Publications",
  description:
    "Bibliography of Dr. Sean C. Orr: peer-reviewed articles, invited reviews and conference abstracts in vascular and interventional neurology, with DOI, PubMed and ORCID links.",
  path: "/publications",
});

const checkedDate = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
}).format(new Date(BIBLIOGRAPHY_CHECKED));

// Research profiles shown beside the ORCID iD, taken from the verified list in lib/site.ts.
const RESEARCH_PROFILES = PROFILES.filter((p) =>
  ["Google Scholar", "Scopus", "ResearchGate"].includes(p.label),
);

const allWorks = [...ARTICLES, ...ABSTRACTS];
const onOrcidCount = allWorks.filter((w) => w.onOrcid).length;
const allOnOrcid = onOrcidCount === allWorks.length;

function workJsonLd(w: Work, kind: "article" | "abstract") {
  const sameAs = [w.doi && doiUrl(w.doi), w.pmid && pubmedUrl(w.pmid), w.pmcid && pmcUrl(w.pmcid)].filter(
    Boolean,
  ) as string[];
  return {
    "@type": "ScholarlyArticle",
    name: w.title,
    headline: w.title,
    datePublished: String(w.year),
    ...(kind === "abstract" ? { genre: "Conference abstract" } : {}),
    author: w.authors.map((a) => (ORR_PATTERN.test(a) ? { "@id": `${SITE_URL}/#person` } : { "@type": "Person", name: a })),
    ...(w.details ? { isPartOf: { "@type": "Periodical", name: w.venue } } : { description: `Presented at the ${w.venue}, ${w.place}` }),
    ...(w.doi ? { identifier: { "@type": "PropertyValue", propertyID: "DOI", value: w.doi } } : {}),
    ...(sameAs.length ? { url: sameAs[0], sameAs } : {}),
    ...(w.note?.includes("Spanish") ? { inLanguage: "es" } : { inLanguage: "en" }),
  };
}

const bibliographyJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${SITE_URL}/publications#bibliography`,
  url: `${SITE_URL}/publications`,
  name: "Publications: Sean C. Orr, M.D.",
  about: { "@id": `${SITE_URL}/#person` },
  isPartOf: { "@id": `${SITE_URL}/#website` },
  dateModified: BIBLIOGRAPHY_CHECKED,
  hasPart: [
    ...ARTICLES.map((w) => workJsonLd(w, "article")),
    ...ABSTRACTS.map((w) => workJsonLd(w, "abstract")),
  ],
};

const linkClass =
  "inline-flex items-center gap-1 text-sm font-semibold text-gold-deep underline decoration-gold/50 underline-offset-4 transition-colors hover:text-navy";

function Authors({ names, etAl }: { names: string[]; etAl?: boolean }) {
  return (
    <p className="mt-2 text-sm leading-relaxed text-navy/75">
      {names.map((name, i) => (
        <span key={`${name}-${i}`}>
          {ORR_PATTERN.test(name) ? <strong className="font-semibold text-navy">{name}</strong> : name}
          {i < names.length - 1 ? ", " : etAl ? ", et al." : "."}
        </span>
      ))}
    </p>
  );
}

function WorkItem({ work }: { work: Work }) {
  return (
    <li className="grid gap-2 py-7 md:grid-cols-[5rem_1fr] md:gap-8">
      <p className="text-sm font-semibold text-gold-deep">{work.year}</p>
      <div>
        <h3 className="font-serif text-xl font-medium leading-snug text-navy md:text-2xl" lang={work.note?.includes("Spanish") ? "es" : undefined}>
          {work.title}
        </h3>
        <Authors names={work.authors} etAl={work.etAl} />
        <p className="mt-1 text-sm text-navy/75">
          <cite className="not-italic font-medium text-navy/85">{work.venue}</cite>
          {work.details ? <>. {work.year};{work.details}</> : work.place ? <>, {work.place}</> : <>. {work.year}</>}
          {work.note ? <span className="text-navy/60"> &middot; {work.note}</span> : null}
        </p>
        <ul className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2" aria-label="Links for this work">
          {work.doi && (
            <li>
              <a href={doiUrl(work.doi)} target="_blank" rel="noopener noreferrer" className={linkClass}>
                DOI <span className="sr-only">{work.doi}</span>
                <span aria-hidden="true">&#8599;</span>
              </a>
            </li>
          )}
          {work.pmid && (
            <li>
              <a href={pubmedUrl(work.pmid)} target="_blank" rel="noopener noreferrer" className={linkClass}>
                PubMed <span className="sr-only">PMID {work.pmid}</span>
                <span aria-hidden="true">&#8599;</span>
              </a>
            </li>
          )}
          {work.pmcid && (
            <li>
              <a href={pmcUrl(work.pmcid)} target="_blank" rel="noopener noreferrer" className={linkClass}>
                Free full text <span className="sr-only">(PubMed Central)</span>
                <span aria-hidden="true">&#8599;</span>
              </a>
            </li>
          )}
          {work.onOrcid && (
            <li>
              <a
                href={ORCID_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#A6CE39]/70 bg-[#A6CE39]/10 px-2.5 py-0.5 text-xs font-semibold text-navy transition-colors hover:border-[#A6CE39] hover:bg-[#A6CE39]/20"
              >
                <span aria-hidden="true" className="text-[#5C7A0F]">&#10003;</span>
                On ORCID record
              </a>
            </li>
          )}
        </ul>
      </div>
    </li>
  );
}

function WorkSection({
  id,
  eyebrow,
  title,
  intro,
  works,
}: {
  id: string;
  eyebrow: string;
  title: string;
  intro: string;
  works: Work[];
}) {
  return (
    <section className="mt-16" aria-labelledby={id}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 id={id} className="mt-3 font-serif text-4xl font-medium text-navy">
        {title}
      </h2>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-navy/70">{intro}</p>
      <ol className="mt-8 divide-y divide-navy/10 border-y border-navy/10">
        {works.map((w) => (
          <WorkItem key={`${w.year}-${w.title}`} work={w} />
        ))}
      </ol>
    </section>
  );
}

export default function PublicationsPage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(bibliographyJsonLd).replace(/</g, "\\u003c") }}
      />
      <PageHeader eyebrow="Bibliography" title="Publications">
        <p>
          Peer-reviewed articles, invited reviews and conference abstracts from
          the early years of vascular and interventional neurology, each linked
          to its indexed record{allOnOrcid ? " and listed on the ORCID record below" : ""}.
        </p>
      </PageHeader>

      <div className="px-6 py-16 md:py-24">
        <div className="mx-auto max-w-5xl">
          {/* ORCID panel */}
          <section aria-labelledby="orcid-heading">
            <div className="band-paper relative overflow-hidden rounded-xl border border-navy/10 p-8 md:p-12">
              <div className="grid gap-10 md:grid-cols-[1.3fr_1fr] md:items-end">
                <div>
                  <span className="rule-gold" aria-hidden="true" />
                  <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep">
                    Verified research identity
                  </p>
                  <h2 id="orcid-heading" className="mt-3 font-serif text-3xl font-medium text-navy md:text-4xl">
                    ORCID iD
                  </h2>
                  <p className="mt-3">
                    <a
                      href={ORCID_URL}
                      target="_blank"
                      rel="noopener noreferrer me"
                      className="break-all font-mono text-base font-medium text-navy underline decoration-[#A6CE39] decoration-2 underline-offset-4 hover:text-gold-deep md:text-lg"
                    >
                      {ORCID_URL}
                    </a>
                  </p>
                  <p className="mt-4 max-w-xl text-base leading-relaxed text-navy/75">
                    ORCID is the registry researchers and publishers use to tie
                    a person to their work. The live record shows each work
                    with the source that added it.
                  </p>
                  <a
                    href={ORCID_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-block rounded-full bg-navy px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-cream transition-colors hover:bg-navy-light"
                  >
                    View the ORCID record &rarr;
                  </a>
                </div>
                <dl className="grid grid-cols-3 gap-4 border-t border-navy/10 pt-6 text-center md:border-l md:border-t-0 md:pl-10 md:pt-0 md:text-left">
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-navy/60">Articles</dt>
                    <dd className="mt-1 font-serif text-4xl text-navy">{ARTICLES.length}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-navy/60">Abstracts</dt>
                    <dd className="mt-1 font-serif text-4xl text-navy">{ABSTRACTS.length}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-navy/60">On ORCID</dt>
                    <dd className="mt-1 font-serif text-4xl text-navy">{onOrcidCount}</dd>
                  </div>
                </dl>
              </div>
              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-navy/10 pt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-navy/60">Also indexed on</p>
                {RESEARCH_PROFILES.map((p) => (
                  <a
                    key={p.label}
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer me"
                    className="rounded-full border border-navy/15 bg-white px-4 py-1.5 text-sm font-medium text-navy transition-all hover:border-gold hover:text-gold-deep"
                  >
                    {p.label} &rarr;
                  </a>
                ))}
              </div>
            </div>
          </section>

          <WorkSection
            id="articles-heading"
            eyebrow="Peer reviewed"
            title="Journal Articles"
            intro="Original research, reviews and case reports, newest first. Dr. Orr's name is in bold."
            works={ARTICLES}
          />

          <WorkSection
            id="abstracts-heading"
            eyebrow="Meetings"
            title="Abstracts & Posters"
            intro="Research presented at national meetings, with the journal supplement where the abstract was printed."
            works={ABSTRACTS}
          />

          <p className="mt-12 max-w-3xl text-sm leading-relaxed text-navy/70">
            Citations follow PubMed and the publishers&apos; records and were last
            checked on {checkedDate}. ORCID iD {ORCID_ID}. To report a correction,
            please use the{" "}
            <Link href="/contact" className="font-medium text-gold-deep underline decoration-gold/50 underline-offset-4 hover:text-navy">
              contact form
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
