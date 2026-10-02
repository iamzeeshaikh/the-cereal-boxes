import { FAQAccordion } from "@/components/ui/faq-accordion";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { faqHubGroups, faqHubItems } from "@/data/faq-hub";
import { buildBreadcrumbSchema, buildFaqSchema, createMetadata } from "@/lib/seo";

const faqItems = faqHubItems;

export const metadata = createMetadata({
  title: "FAQ | The Cereal Boxes",
  description:
    "Frequently asked questions about custom cereal boxes, printing, materials, dimensions, minimum orders, wholesale production, and cereal packaging support.",
  path: "/faq",
});

export default function FAQPage() {
  const faqSchema = buildFaqSchema(faqItems);
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "FAQ", path: "/faq" },
  ]);

  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Answers to common cereal packaging, print, and quote questions."
        description="This FAQ page helps buyers understand custom cereal box sizes, printing, low MOQ support, wholesale production, food packaging options, and project timelines."
      />
      <section className="section-space">
        <Container>
          <div className="surface-card p-7 sm:p-9">
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "FAQ" }]} />
            {faqHubGroups.map((group) => (
              <div key={group.title} className="mt-10">
                <h2 className="text-3xl text-[var(--color-ink)]">{group.title}</h2>
                <p className="mt-2 text-sm leading-7 text-[var(--color-muted)]">{group.intro}</p>
                <div className="mt-5">
                  <FAQAccordion items={group.items} />
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
    </>
  );
}
