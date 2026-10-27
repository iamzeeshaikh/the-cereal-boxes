// One price, one shipping story and one set of payment methods for every surface that
// sells: the product-page order box, the Product Offer JSON-LD (src/lib/seo.ts), the
// Merchant feed, the checkout and /api/order.
//
// Owner's decisions, 2026-10-27: every product sells online in runs of 100 boxes for
// $56.00 (the same $0.56 per box the site already published), free shipping to the US,
// UK, Canada and Australia, paid by PayPal invoice, bank transfer invoice, or cash on
// delivery in the US and Canada. Special sizes, materials and large runs still go
// through the quote form.

export const PACK_QTY = 100;
export const PACK_PRICE = 56;
export const MAX_PACKS = 50;
export const CURRENCY = "USD";
export const money = (n: number) => `$${n.toFixed(2)}`;
export const PACK_PRICE_TEXT = PACK_PRICE.toFixed(2);
export const PACK_LINE = `${PACK_QTY} boxes for ${money(PACK_PRICE)}`;

/** Production after proof approval ("about two to three weeks"), in business days. */
export const HANDLING_DAYS: [number, number] = [10, 15];
export const US_TRANSIT_DAYS: [number, number] = [2, 5];
export const INTL_TRANSIT_DAYS: [number, number] = [5, 10];

export type ShipCountry = { code: string; name: string; transit: [number, number] };
export const SHIP_COUNTRIES: ShipCountry[] = [
  { code: "US", name: "United States", transit: US_TRANSIT_DAYS },
  { code: "GB", name: "United Kingdom", transit: INTL_TRANSIT_DAYS },
  { code: "CA", name: "Canada", transit: INTL_TRANSIT_DAYS },
  { code: "AU", name: "Australia", transit: INTL_TRANSIT_DAYS },
];
export const SHIP_LINE = "Free shipping to the US, UK, Canada and Australia";
export const TRANSIT_LINE = `${US_TRANSIT_DAYS[0]}–${US_TRANSIT_DAYS[1]} business days in the US, ${INTL_TRANSIT_DAYS[0]}–${INTL_TRANSIT_DAYS[1]} to the UK, Canada and Australia`;

export type PaymentMethod = { id: "paypal" | "bank" | "cod"; name: string; detail: string };
export const PAYMENT_METHODS: PaymentMethod[] = [
  {
    id: "paypal",
    name: "PayPal invoice",
    detail:
      "We email a PayPal invoice once you approve your free digital proof. Pay with your PayPal balance or a card through PayPal. Production starts when it is paid.",
  },
  {
    id: "bank",
    name: "Bank transfer invoice",
    detail:
      "We email an invoice with our bank details once you approve your free digital proof. Production starts when the transfer arrives.",
  },
  {
    id: "cod",
    name: "Cash on delivery",
    detail:
      "Nothing is paid up front. You pay the order total when your boxes are delivered. Available for US and Canadian addresses.",
  },
];
/** Cash on delivery runs through a courier COD service that covers the US and Canada only. */
export const COD_COUNTRIES = ["US", "CA"];
export const PAYMENT_LINE =
  "Pay by PayPal invoice or bank transfer after you approve your free proof, or cash on delivery in the US and Canada.";
