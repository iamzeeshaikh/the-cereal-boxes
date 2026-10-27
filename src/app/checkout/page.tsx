import { CheckoutForm } from "@/components/order/checkout-form";
import { Container } from "@/components/ui/container";
import { contentPages } from "@/data/catalog";
import { PACK_LINE, SHIP_LINE } from "@/lib/order";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Checkout | The Cereal Boxes",
  description: `Order custom cereal boxes online: ${PACK_LINE} per design, ${SHIP_LINE.toLowerCase()}. Pay by invoice after you approve your free proof.`,
  path: "/checkout",
  noindex: true,
});

export default function CheckoutPage() {
  const catalog = Object.fromEntries(
    contentPages.filter((page) => page.kind === "product").map((page) => [page.slug, page.title]),
  );
  return (
    <section className="pt-10 pb-16">
      <Container>
        <h1 className="text-5xl text-[var(--color-ink)]">Checkout</h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-[var(--color-muted)]">
          {SHIP_LINE}. Nothing is printed or charged before you approve a free digital proof of your artwork.
        </p>
        <CheckoutForm catalog={catalog} />
      </Container>
    </section>
  );
}
