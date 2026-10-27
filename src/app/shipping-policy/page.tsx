import { LegalPageLayout } from "@/components/sections/legal-page-layout";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Shipping Policy | The Cereal Boxes",
  description: "Free shipping to the US, UK, Canada and Australia on online cereal box orders, with production and delivery times.",
  path: "/shipping-policy",
});

export default function ShippingPolicyPage() {
  return (
    <LegalPageLayout
      title="Shipping Policy"
      eyebrow="Legal"
      path="/shipping-policy"
      description="This page explains how delivery timing and shipping expectations are handled for custom cereal packaging projects."
      sections={[
        {
          title: "Where we ship and what it costs",
          body: [
            "Online orders ship free to addresses in the United States, the United Kingdom, Canada and Australia. The price shown on the product page and at checkout already includes delivery, with no minimum order value.",
            "Prices are in US dollars. For orders outside the United States, any import duties or taxes charged by the destination country are paid by the recipient.",
            "For delivery to any other country, request a quote with your country and we confirm the shipping cost before you order.",
          ],
        },
        {
          title: "Production and delivery times",
          body: [
            "Production usually takes about two to three weeks (10 to 15 business days) after you approve your proof.",
            "After dispatch, delivery usually takes 2 to 5 business days in the United States and 5 to 10 business days to the United Kingdom, Canada and Australia.",
            "Large or specialty quoted projects can run on a different timeline, which is confirmed during quoting before production begins.",
          ],
        },
        {
          title: "Transit and delivery",
          body: [
            "Transit timing can vary by carrier, destination, and season. Expedited options may be available for selected packaging projects upon request.",
            "Please review your shipping address and receiving requirements carefully before final approval.",
          ],
        },
      ]}
    />
  );
}
