import { Container } from "@/components/ui/container";
import { FAQAccordion } from "@/components/ui/faq-accordion";
import { pageExtras } from "@/data/page-extras";
import { buildFaqSchema } from "@/lib/seo";
import { withExtras, extraHeading, forSchema } from "@/lib/page-faqs";

/* Company-page sections and FAQs from src/data/page-extras.ts. */
export function PageExtras({ page, route }: { page: keyof typeof pageExtras; route: string }) {
  const extra = pageExtras[page];
  const faqs = withExtras(route, extra.faqs);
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
        {faqs.length ? (
          <div className="surface-card p-7 sm:p-9">
            <h2 className="text-3xl text-[var(--color-ink)] sm:text-4xl">{extra.faqs.length ? "Questions about this page" : extraHeading(route)}</h2>
            <div className="mt-6">
              <FAQAccordion items={faqs} />
            </div>
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqSchema(forSchema(faqs))) }}
            />
          </div>
        ) : null}
      </Container>
    </section>
  );
}
