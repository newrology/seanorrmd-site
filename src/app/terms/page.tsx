import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, Prose } from "@/components/editorial";
import { CONTACT_EMAIL, PATIENT_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms that govern use of seanorrmd.com, including the medical disclaimer.",
  alternates: { canonical: "/terms" },
};

const LAST_UPDATED = "November 29, 2026";

export default function TermsPage() {
  return (
    <div>
      <PageHeader eyebrow="Legal" title="Terms of Service">
        <p>Last updated: {LAST_UPDATED}</p>
      </PageHeader>
      <div className="px-6 py-14 md:py-20">
        <Prose>
          <p>
            These Terms of Service (&ldquo;Terms&rdquo;) govern your use of seanorrmd.com (the
            &ldquo;Site&rdquo;), the personal professional website of Sean C. Orr, M.D. (&ldquo;I,&rdquo;
            &ldquo;me,&rdquo; or &ldquo;my&rdquo;). By using the Site, you agree to these Terms. If you
            do not agree, please do not use the Site.
          </p>

          <h2>Not medical advice</h2>
          <p>
            Everything on the Site, including articles, blog posts, videos, and interviews, is for
            general information and education only. It is not medical advice, diagnosis, or
            treatment, and it is not a substitute for care from a qualified clinician who knows your
            situation.
          </p>
          <p>
            Using the Site, reading its content, or contacting me through it does not create a
            physician-patient relationship. Never ignore professional medical advice or delay
            seeking it because of something you read here.{" "}
            <strong>If you think you may have a medical emergency, call 911 or your local emergency
            number right away.</strong>
          </p>
          <p>
            Patients and prospective patients should contact The Neurogenesis Project directly at{" "}
            <a href={PATIENT_URL} target="_blank" rel="noopener noreferrer">
              neurogenesisproject.com
            </a>
            .
          </p>

          <h2>Opinions are my own</h2>
          <p>
            Views expressed on the Site, including in the blog, are my personal views. They do not
            necessarily represent the positions of The Neurogenesis Project, Action Potential
            Supplements, Doctor Media Group, Florida Doctor Magazine, or any other organization I am
            involved with.
          </p>

          <h2>Using the Site</h2>
          <p>You agree to use the Site only for lawful purposes. You agree not to:</p>
          <ul>
            <li>Violate any applicable law or regulation while using the Site.</li>
            <li>Send harmful, threatening, abusive, defamatory, or otherwise objectionable material through the contact form.</li>
            <li>Attempt to gain unauthorized access to the Site or the systems that run it.</li>
            <li>Interfere with or disrupt the Site, including by sending automated or bulk requests.</li>
            <li>Impersonate any person or misrepresent your affiliation with any person or organization.</li>
          </ul>

          <h2>Intellectual property</h2>
          <p>
            The Site&apos;s text, images, design, and other content are owned by me or my licensors
            and are protected by U.S. and international copyright and trademark laws. You may view
            and print pages for your personal, non-commercial use, and you may quote brief excerpts
            with attribution and a link back. Any other copying, distribution, or reuse needs my
            prior written permission. Media may use the headshot offered on the{" "}
            <Link href="/media">Media page</Link> in coverage of my work.
          </p>

          <h2>AI-assisted content</h2>
          <p>
            Some content on the Site is drafted or edited with the help of artificial intelligence
            tools. I review all such content before it is published and take editorial
            responsibility for it.
          </p>

          <h2>Links to other websites</h2>
          <p>
            The Site links to websites and social media accounts that I do not control, including
            those of my ventures. I am not responsible for their content, policies, or practices.
          </p>

          <h2>Disclaimer of warranties</h2>
          <p>
            The Site is provided &ldquo;as is&rdquo; and &ldquo;as available.&rdquo; To the fullest
            extent permitted by law, I make no warranties, express or implied, about the Site or its
            content, including warranties of accuracy, completeness, fitness for a particular
            purpose, or uninterrupted availability.
          </p>

          <h2>Limitation of liability</h2>
          <p>
            To the fullest extent permitted by law, I will not be liable for any indirect,
            incidental, special, consequential, or punitive damages, or any loss of profits, data, or
            goodwill, arising from your use of, or inability to use, the Site or its content.
            Nothing in these Terms limits liability that cannot be limited by law.
          </p>

          <h2>Indemnification</h2>
          <p>
            You agree to indemnify and hold me harmless from claims, losses, and expenses, including
            reasonable attorneys&apos; fees, arising from your misuse of the Site or your violation
            of these Terms.
          </p>

          <h2>Governing law</h2>
          <p>
            These Terms are governed by the laws of the State of Georgia, without regard to its
            conflict-of-law rules. Any dispute arising from these Terms or the Site will be brought
            in the state or federal courts located in Georgia, and you consent to their
            jurisdiction. If you are a consumer in the EEA or the United Kingdom, you also keep any
            protections that the law of your country of residence gives you and that cannot be
            waived.
          </p>

          <h2>Privacy</h2>
          <p>
            My <Link href="/privacy">Privacy Notice</Link> explains how information collected
            through the Site is handled.
          </p>

          <h2>Changes to these Terms</h2>
          <p>
            I may update these Terms from time to time. The new version will be posted here with a
            new &ldquo;Last updated&rdquo; date, and your continued use of the Site after that means
            you accept it.
          </p>

          <h2>Severability</h2>
          <p>
            If any part of these Terms is found unenforceable, the rest remains in effect.
          </p>

          <h2>Contact</h2>
          <p>
            Questions about these Terms can go to{" "}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> or through the{" "}
            <Link href="/contact">contact form</Link>.
          </p>
        </Prose>
      </div>
    </div>
  );
}
