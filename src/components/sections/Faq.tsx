import { siteConfig } from "@/config/site";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Native <details>: works without JavaScript, is keyboard accessible, and name="faq" keeps one open at a time.
 *  The slide animation is CSS only (.faq-item in globals.css). */
export function Faq() {
  const { faq } = siteConfig;

  return (
    <Section id="faq" labelledBy="faq-title" className="deco deco-waves">
      <Container className="max-w-3xl">
        <SectionHeading id="faq-title" name={faq.name} description={faq.description} />

        <div className="space-y-3">
          {faq.items.map((item) => (
            <details
              key={item.question}
              name="faq"
              className="faq-item group rounded-card border border-line bg-surface-2 transition-colors open:border-brand/50"
            >
              <summary className="flex list-none items-center justify-between gap-4 rounded-card px-5 py-4 text-sm font-medium sm:px-6 sm:py-5 sm:text-base [&::-webkit-details-marker]:hidden">
                <span className="min-w-0 break-words">{item.question}</span>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden="true"
                  focusable="false"
                  className="h-5 w-5 shrink-0 text-muted transition-transform duration-300 group-open:rotate-180"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </summary>
              <p className="px-5 pb-5 text-sm text-muted sm:px-6 sm:pb-6 sm:text-base">{item.answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </Section>
  );
}