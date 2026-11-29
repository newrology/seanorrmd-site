import Link from "next/link";
import { PageHeader } from "@/components/editorial";
import { FAQS } from "@/lib/faq";
import { pageMeta } from "@/lib/meta";
import { SITE_URL } from "@/lib/site";

export const metadata = pageMeta({
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about Dr. Sean C. Orr: his training, his ventures, The Neuroeconomy, The Braincast, and how to reach him or become a patient.",
  path: "/faq",
});

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${SITE_URL}/faq#faq`,
  url: `${SITE_URL}/faq`,
  about: { "@id": `${SITE_URL}/#person` },
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function FaqPage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <PageHeader eyebrow="Questions" title="Frequently Asked Questions">
        <p>Common questions about my training, my work, and how to reach me.</p>
      </PageHeader>
      <div className="px-6 py-16 md:py-24">
        <div className="mx-auto max-w-3xl">
          <div className="divide-y divide-navy/10 border-y border-navy/10">
            {FAQS.map((f) => (
              <section key={f.q} className="py-8">
                <h2 className="font-serif text-2xl font-medium leading-snug text-navy">{f.q}</h2>
                <p className="mt-3 text-base leading-relaxed text-navy/80">{f.a}</p>
              </section>
            ))}
          </div>
          <p className="mt-10 text-sm leading-relaxed text-navy/70">
            Something else? Use the{" "}
            <Link href="/contact" className="font-medium text-gold-deep underline underline-offset-4">
              contact form
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
