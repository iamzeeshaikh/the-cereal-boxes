import { Container } from "@/components/ui/container";
import { FAQAccordion } from "@/components/ui/faq-accordion";
import { buildFaqSchema } from "@/lib/seo";
import { extraFaqs, extraHeading, forSchema } from "@/lib/page-faqs";

/* A FAQ block plus its FAQPage node, for pages that had no FAQs of their own. */
export function ExtraFaqs({ route }: { route: string }) {
  const faqs = extraFaqs(route);
  if (!faqs.length) return null;
  return (
    <section className="pb-16">
      <Container className="grid gap-8">
        <div className="surface-card p-7 sm:p-9">
          <h2 className="text-3xl text-[var(--color-ink)] sm:text-4xl">{extraHeading(route)}</h2>
          <div className="mt-6">
            <FAQAccordion items={faqs} />
          </div>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqSchema(forSchema(faqs))) }} />
        </div>
      </Container>
    </section>
  );
}
