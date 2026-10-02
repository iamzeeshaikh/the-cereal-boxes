import { Container } from "@/components/ui/container";
import { FAQAccordion } from "@/components/ui/faq-accordion";
import { pageExtras } from "@/data/page-extras";
import { buildFaqSchema } from "@/lib/seo";

/* Company-page sections and FAQs from src/data/page-extras.ts. */
export function PageExtras({ page }: { page: keyof typeof pageExtras }) {
  const extra = pageExtras[page];
  return (
    <section className="pb-16">
      <Container className="grid gap-8">
        {extra.sections.map((section) => (
          <div key={section.title} className="surface-card p-7 sm:p-9">
            <h2 className="text-3xl text-[var(--color-ink)] sm:text-4xl">{section.title}</h2>
            <p className="mt-4 text-base leading-8 text-[var(--color-muted)]">{section.body}</p>
            {section.bullets?.length ? (
              <ul className="mt-5 list-disc space-y-2 pl-5 text-base leading-7 text-[var(--color-muted)]">
                {section.bullets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}
          </div>
        ))}
        {extra.faqs.length ? (
          <div className="surface-card p-7 sm:p-9">
            <h2 className="text-3xl text-[var(--color-ink)] sm:text-4xl">Questions about this page</h2>
            <div className="mt-6">
              <FAQAccordion items={extra.faqs} />
            </div>
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqSchema(extra.faqs)) }}
            />
          </div>
        ) : null}
      </Container>
    </section>
  );
}
