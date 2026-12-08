import Link from "next/link";
import { PageHeader, Prose } from "@/components/editorial";
import { BOOKING_ENABLED, CONTACT_EMAIL, PATIENT_URL } from "@/lib/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Privacy Notice",
  description:
    "How seanorrmd.com collects, uses, and protects personal information, including rights under the GDPR and California law (CCPA/CPRA).",
  path: "/privacy",
});

const LAST_UPDATED = "December 5, 2026";

export default function PrivacyPage() {
  return (
    <div>
      <PageHeader eyebrow="Legal" title="Privacy Notice">
        <p>Last updated: {LAST_UPDATED}</p>
      </PageHeader>
      <div className="px-6 py-14 md:py-20">
        <Prose>
          <p>
            This notice explains how Sean C. Orr, M.D. (&ldquo;I,&rdquo; &ldquo;me,&rdquo; or
            &ldquo;my&rdquo;) collects, uses, and protects personal information through this website,
            seanorrmd.com (the &ldquo;Site&rdquo;). It applies to visitors in the United States, the
            European Economic Area (EEA), the United Kingdom, and California. I am the controller of
            the personal information described here.
          </p>
          <p>
            <strong>This Site is not a patient portal.</strong> Please do not send medical or other
            health information through it. If you are a patient or prospective patient of The
            Neurogenesis Project, its own privacy policy and HIPAA Notice of Privacy Practices apply;
            you can reach the practice at{" "}
            <a href={PATIENT_URL} target="_blank" rel="noopener noreferrer">
              neurogenesisproject.com
            </a>
            .
          </p>

          <h2>Information I collect</h2>
          <h3>Information you give me</h3>
          <p>
            When you use the <Link href="/contact">contact form</Link> or email me, I receive your
            name, email address, organization (if you give one), the topic you choose, and your
            message.
          </p>
          <p>
            If you sign up for essays by email, I receive your email address and the date you signed
            up, and I use it only to send you new essays. You can unsubscribe at any time by replying
            to any essay email or writing to me.
          </p>
          {BOOKING_ENABLED && (
          <p>
            If you book a call through the &ldquo;Book a 15-minute call&rdquo; link, you leave this
            Site for a scheduling page run by LeadConnector (GoHighLevel). The details you enter there
            go to my calendar so I can hold the call, and LeadConnector&apos;s own privacy policy
            applies to that page.
          </p>
          )}
          <h3>Information collected automatically</h3>
          <p>
            Like any website, the Site&apos;s hosting provider records basic technical information
            when pages are requested: IP address, browser type, the page requested, the referring
            page, and the date and time. These logs are used to deliver the Site, keep it secure, and
            fix errors.
          </p>
          <h3>Cookies and tracking</h3>
          <p>
            The Site does not use cookies, advertising pixels, or tracking technologies that follow
            you across other websites, and it does not build profiles of visitors. Fonts are served
            from the Site itself, not from a third party. Because no non-essential cookies are set,
            there is no cookie banner. If that ever changes, I will update this notice and ask for
            your consent before setting any non-essential cookie.
          </p>
          <p>
            To see which pages people read, the Site counts page views with Vercel Web Analytics,
            provided by its hosting company. It sets no cookies and does not identify you. For each
            page view it records the page, the referring site, your country, and your browser,
            operating system and device type, and I see only the totals.
          </p>
          <p>
            The home and Media pages can play interview videos hosted on YouTube. Nothing loads from YouTube
            until you press play. The video then plays in YouTube&apos;s privacy-enhanced mode, from
            youtube-nocookie.com, and Google&apos;s privacy policy applies to that playback.
          </p>

          <h2>How I use information</h2>
          <ul>
            <li>To read and respond to your message and continue the conversation you started.</li>
            <li>To operate, secure, and troubleshoot the Site, including preventing spam and abuse.</li>
            <li>To comply with legal obligations and protect legal rights.</li>
          </ul>
          <p>
            I do not use your information for automated decision-making or profiling, and I do not
            add you to any mailing list unless you ask to be added.
          </p>

          <h2>Legal bases for processing (GDPR)</h2>
          <p>If you are in the EEA or the United Kingdom, I rely on these legal bases:</p>
          <ul>
            <li>
              <strong>Legitimate interests:</strong> replying to inquiries you send and keeping the
              Site secure and working.
            </li>
            <li>
              <strong>Contract:</strong> where your message relates to an engagement you ask me to
              take on, such as a speaking request.
            </li>
            <li>
              <strong>Legal obligation:</strong> where the law requires me to keep or disclose
              information.
            </li>
            <li>
              <strong>Consent:</strong> only if I ever ask for it, in which case you may withdraw it
              at any time.
            </li>
          </ul>

          <h2>Who receives your information</h2>
          <p>
            <strong>I do not sell your personal information, and I do not share it for
            cross-context behavioral advertising.</strong> I share it only with service providers
            that help run the Site, under contracts that limit their use of it:
          </p>
          <ul>
            <li>
              <strong>Vercel Inc.</strong> hosts the Site, keeps the technical logs described
              above, and provides the cookie-free page counts.
            </li>
            <li>
              <strong>Resend</strong> delivers contact-form messages to my email inbox.
            </li>
            <li>
              <strong>My email provider</strong> stores the messages I receive and send.
            </li>
          </ul>
          <p>
            I may also disclose information when required by law, to protect the rights, property,
            or safety of me or others, or to a colleague or one of my ventures when your message asks
            for that and you would expect it.
          </p>

          <h2>International transfers</h2>
          <p>
            The Site and its service providers are based in the United States. If you contact me
            from outside the U.S., your information will be processed in the U.S. Where the GDPR
            applies, these transfers rely on the providers&apos; Standard Contractual Clauses or
            another lawful transfer mechanism.
          </p>

          <h2>How long I keep information</h2>
          <p>
            I keep correspondence for as long as needed to handle your inquiry and any follow-up,
            and as required by law, then delete it. Hosting logs are kept by the hosting provider for
            a short period under its own retention schedule.
          </p>

          <h2>Security</h2>
          <p>
            The Site is served only over encrypted HTTPS connections, and access to messages is
            limited to me and the providers listed above. No method of transmission or storage is
            completely secure, so I cannot guarantee absolute security.
          </p>

          <h2>Your rights under the GDPR (EEA and UK)</h2>
          <ul>
            <li><strong>Access:</strong> ask for a copy of the personal data I hold about you.</li>
            <li><strong>Rectification:</strong> ask me to correct inaccurate or incomplete data.</li>
            <li><strong>Erasure:</strong> ask me to delete your data, subject to legal exceptions.</li>
            <li><strong>Restriction:</strong> ask me to limit how I use your data.</li>
            <li><strong>Portability:</strong> ask for your data in a structured, commonly used format.</li>
            <li><strong>Objection:</strong> object to processing based on legitimate interests.</li>
            <li><strong>Withdraw consent:</strong> where processing is based on consent.</li>
          </ul>
          <p>
            I will respond within one month. You also have the right to lodge a complaint with your
            local data protection authority.
          </p>

          <h2>Your California privacy rights (CCPA/CPRA)</h2>
          <p>
            In the past 12 months the Site has collected these categories of personal information:
            identifiers (name, email address, IP address), professional information (organization,
            if given), and internet activity (the technical log data described above). They come
            from you and your browser, and are used only for the purposes listed in this notice. I
            do not collect sensitive personal information through the Site.
          </p>
          <p>If you are a California resident, you have the right to:</p>
          <ul>
            <li><strong>Know</strong> what personal information I have collected about you and how it is used and disclosed.</li>
            <li><strong>Delete</strong> personal information I have collected from you, subject to exceptions.</li>
            <li><strong>Correct</strong> inaccurate personal information.</li>
            <li>
              <strong>Opt out of sale or sharing.</strong> I do not sell or share personal
              information, so there is nothing to opt out of. The Site also honors Global Privacy
              Control browser signals.
            </li>
            <li><strong>Non-discrimination</strong> for exercising any of these rights.</li>
          </ul>
          <p>
            You may make a request yourself or through an authorized agent. I will verify your
            request by matching the information you give with the information I hold, and respond
            within 45 days.
          </p>

          <h2>Other U.S. state privacy laws</h2>
          <p>
            If you live in another state with a consumer privacy law, you may have similar rights to
            access, correct, delete, and obtain a copy of your personal information, and to appeal a
            decision about your request. Contact me as described below to use them.
          </p>

          <h2>Children&apos;s privacy</h2>
          <p>
            The Site is not intended for anyone under 18, and I do not knowingly collect personal
            information from children. If you believe a child has sent me information, contact me
            and I will delete it.
          </p>

          <h2>Links to other websites</h2>
          <p>
            The Site links to my ventures and to social media platforms. Those sites have their own
            privacy policies, which I encourage you to read.
          </p>

          <h2>Changes to this notice</h2>
          <p>
            If I change this notice, I will post the new version here with a new &ldquo;Last
            updated&rdquo; date.
          </p>

          <h2>Contact</h2>
          <p>
            To ask a question or make a privacy request, email{" "}
            <a href={`mailto:${CONTACT_EMAIL}?subject=Privacy%20request`}>{CONTACT_EMAIL}</a> with
            &ldquo;Privacy request&rdquo; in the subject line, or use the{" "}
            <Link href="/contact">contact form</Link>.
          </p>
        </Prose>
      </div>
    </div>
  );
}
