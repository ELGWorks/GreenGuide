import type { ReactNode } from "react";
import { siteConfig } from "@/config/site";

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="mt-8 first:mt-0">
      <h3 id={id} className="text-lg font-bold sm:text-xl">
        {title}
      </h3>
      <div className="mt-2 space-y-3 text-sm text-muted sm:text-base [&_a]:font-medium [&_a]:text-fg [&_a]:underline [&_a]:underline-offset-4 hover:[&_a]:text-brand [&_li]:ml-5 [&_li]:list-disc [&_li]:pl-1 [&_strong]:text-fg">
        {children}
      </div>
    </section>
  );
}

/** Server component: its text is part of the page HTML, the dialog only shows/hides it. */
export function PrivacyNotice() {
  const { name, business, privacy } = siteConfig;
  const address = `${business.address.street}, ${business.address.city}, ${business.address.region} ${business.address.postalCode}`;

  return (
    <>
      <p className="text-xs text-muted">Last updated: {privacy.lastUpdated}</p>
      <p className="mt-4 text-sm text-muted sm:text-base">
        {name} respects your privacy. This notice explains what personal information we collect through this
        website, why we collect it, and the rights you have under the Philippine Data Privacy Act of 2012
        (Republic Act No. 10173) and its implementing rules.
      </p>

      <Section id="privacy-who" title="1. Who we are">
        <p>
          {name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) operates this website and decides how your personal
          information is used.
        </p>
        <ul>
          <li>Address: {address}</li>
          <li>
            Email: <a href={`mailto:${business.email}`}>{business.email}</a>
          </li>
          <li>Phone: {business.phone}</li>
        </ul>
      </Section>

      <Section id="privacy-collect" title="2. What we collect">
        <p>
          <strong>Information you give us.</strong> When you use the contact form we collect your name, email
          address, phone number (optional) and the message you write. If you contact us by email, phone or
          social media, we also receive the details you share there.
        </p>
        <p>
          <strong>Technical information.</strong> Like most websites, our hosting provider automatically
          records basic technical data such as IP address, browser type, device and the pages requested.
          This is used to keep the site secure and working.
        </p>
        <p>
          <strong>On your device.</strong> We save your light/dark theme choice in your browser&apos;s local
          storage so the site looks the way you picked. It never leaves your device and is not used to
          track you.
        </p>
      </Section>

      <Section id="privacy-why" title="3. Why we use your information">
        <ul>
          <li>To reply to your enquiry and send you a quote or information you asked for.</li>
          <li>To provide and manage our services if you become a customer.</li>
          <li>To keep our website secure and prevent spam or abuse.</li>
          <li>To comply with legal obligations.</li>
        </ul>
        <p>
          We process your contact-form details based on your consent, which you give by ticking the box on the
          form, and to take steps you request before entering into a service agreement. We do not use your
          information for marketing unless you separately agree, and we do not sell it.
        </p>
      </Section>

      <Section id="privacy-share" title="4. Who we share it with">
        <p>
          We only share information with service providers who help us run this website and respond to you,
          and only as needed for that purpose:
        </p>
        <ul>
          {privacy.thirdParties.map((t) => (
            <li key={t.name}>
              <strong>{t.name}</strong>: {t.purpose}
            </li>
          ))}
        </ul>
        <p>
          Some of these providers store data on servers outside the Philippines. We may also disclose
          information if required by law or by a lawful order of a government authority.
        </p>
      </Section>

      <Section id="privacy-keep" title="5. How long we keep it">
        <p>{privacy.retention}</p>
      </Section>

      <Section id="privacy-protect" title="6. How we protect it">
        <p>
          The website uses encrypted (HTTPS) connections, access to messages is limited to people who need
          them to respond, and we use reputable providers with their own security measures. No system is
          completely secure, but we work to protect your information and will act on any breach as the law
          requires.
        </p>
      </Section>

      <Section id="privacy-rights" title="7. Your rights">
        <p>Under the Data Privacy Act you have the right to:</p>
        <ul>
          <li>be informed about how your personal data is processed;</li>
          <li>access the personal data we hold about you;</li>
          <li>object to processing, or withdraw your consent at any time;</li>
          <li>correct inaccurate or outdated data;</li>
          <li>request that your data be erased or blocked, in the cases the law allows;</li>
          <li>data portability, where it applies; and</li>
          <li>claim compensation if you were harmed by inaccurate, unlawfully obtained or misused data.</li>
        </ul>
        <p>
          To use any of these rights, email us at <a href={`mailto:${business.email}`}>{business.email}</a>.
          We may ask you to confirm your identity first.
        </p>
      </Section>

      <Section id="privacy-complaints" title="8. Complaints">
        <p>
          If you have a concern, please contact us first so we can put it right. You also have the right to
          file a complaint with the{" "}
          <a href="https://privacy.gov.ph" target="_blank" rel="noopener noreferrer">
            National Privacy Commission
          </a>
          .
        </p>
      </Section>

      <Section id="privacy-changes" title="9. Changes to this notice">
        <p>
          We may update this notice from time to time. The &ldquo;last updated&rdquo; date at the top shows
          when it last changed.
        </p>
      </Section>
    </>
  );
}
