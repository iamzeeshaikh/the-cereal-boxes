import { Suspense } from "react";

import { OrderConfirmedDetails } from "@/components/order/order-confirmed-details";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/data/site";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Order Received | The Cereal Boxes",
  description: "Your cereal box order has been received. We email a free digital proof before anything is printed.",
  path: "/order-confirmed",
  noindex: true,
});

export default function OrderConfirmedPage() {
  return (
    <section className="pt-10 pb-16">
      <Container>
        <div className="max-w-3xl">
          <h1 className="text-5xl text-[var(--color-ink)]">Order received</h1>
          <p className="mt-4 text-lg leading-8 text-[var(--color-muted)]">
            Thank you. Your order is with our team and a copy is on its way to your inbox.
          </p>
          <Suspense fallback={null}>
            <OrderConfirmedDetails />
          </Suspense>
          <p className="mt-6 text-[var(--color-muted)]">
            Questions? Call {siteConfig.phone} or email {siteConfig.email} and quote your order number.
          </p>
        </div>
      </Container>
    </section>
  );
}
