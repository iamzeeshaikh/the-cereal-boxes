/*
 * The FAQ page's own question bank. It used to print the homepage FAQs plus
 * the first product pages' FAQs, which made /faq 87% the same as the homepage
 * and repeated product questions in a second FAQPage schema. These questions
 * are about ordering in general; product questions stay on product pages.
 */
export type FaqGroup = { title: string; intro: string; items: { question: string; answer: string }[] };

export const faqHubGroups: FaqGroup[] = [
  {
    title: "Minimums, pricing and quotes",
    intro: "How an order is priced and what we need to quote it.",
    items: [
      {
        question: "What information do you need to quote a cereal box?",
        answer:
          "Send the box size or the product it holds and its net weight, the quantity, the board you prefer if you know it, how much of the box is printed, and any finishes such as foil or a window. Artwork is not required to quote; a rough idea is enough to price the structure.",
      },
      {
        question: "How quickly will I receive a quote?",
        answer:
          "Quotes typically come back within 24 hours of a complete request. If something is missing, such as the quantity or the box size, we ask for it first so the price you receive is one you can order against.",
      },
      {
        question: "Why does the price per box fall as the quantity rises?",
        answer:
          "Setup work such as plates, cutting dies and press make-ready is the same whether you order a short run or a long one. Spread across more boxes, that fixed cost shrinks per unit, which is why the per-box price drops at higher quantities.",
      },
      {
        question: "Which choices raise the cost of a cereal box the most?",
        answer:
          "Specialty finishes like foil and embossing, full lamination, windows, inserts and unusual structures add the most. Board grade and print coverage matter too. If budget is tight, we can show which finish delivers most of the shelf effect for the least cost.",
      },
      {
        question: "Are short runs and long runs printed the same way?",
        answer:
          "Not always. Short runs are often printed digitally, which needs no plates and suits changing artwork, while longer runs usually move to offset, where the setup cost is spread over more boxes. The quote names the method that fits your quantity.",
      },
    ],
  },
  {
    title: "Artwork, dielines and proofs",
    intro: "Getting from an idea to a print-ready file.",
    items: [
      {
        question: "Which artwork file formats should I send?",
        answer:
          "Vector files such as AI, PDF or EPS with fonts outlined work best, with images at print resolution. If you only have a logo and a brief, our free design support can build the layout on our dieline.",
      },
      {
        question: "What is a dieline and who provides it?",
        answer:
          "A dieline is the flat outline of the box showing cut lines, folds, glue areas and each panel. We supply it for your size, so your designer places artwork on the right panels and nothing important lands on a fold.",
      },
      {
        question: "Will I see a proof before anything is printed?",
        answer:
          "Yes. Every order gets a digital proof showing the artwork on the dieline. Production starts only after you approve it, so color, copy and panel placement can be corrected at no cost before printing.",
      },
      {
        question: "Can you match the exact colors of my brand?",
        answer:
          "Brand colors are matched using Pantone references where exact consistency matters, or built in CMYK for full-color artwork. Tell us your Pantone numbers, and expect slight shifts between a screen and printed board.",
      },
      {
        question: "Where should the nutrition facts and barcode go?",
        answer:
          "Most cereal boxes carry the Nutrition Facts panel and ingredient list on a side panel and the barcode on the bottom or back where it scans flat. We mark these zones on the dieline so the regulatory text never wraps a fold.",
      },
    ],
  },
  {
    title: "Production, shipping and reorders",
    intro: "What happens after you approve the proof.",
    items: [
      {
        question: "How long does production take after proof approval?",
        answer:
          "Production usually takes about two to three weeks after the proof is approved, depending on quantity, structure and finishing. Specialty finishes can add time, so mention any launch date when you request the quote.",
      },
      {
        question: "Do boxes arrive assembled or flat?",
        answer:
          "Folding cartons ship flat and glued along the side seam, ready to be erected on a packing line or by hand. Flat shipping keeps freight and storage costs down compared with assembled boxes.",
      },
      {
        question: "Where do you ship cereal packaging?",
        answer:
          "We ship across the USA. Freight is planned around the order size, from parcel cartons for short runs to palletized shipments for wholesale quantities.",
      },
      {
        question: "Can I reorder the same box later without starting over?",
        answer:
          "Yes. The approved dieline and artwork are kept on file, so a reorder only needs the quantity and any copy changes. That keeps color and structure consistent from one run to the next.",
      },
      {
        question: "Can one order include boxes and inner bags?",
        answer:
          "Yes. Cereal boxes and the liners or mylar bags that go inside them can be quoted together, which helps make sure the bag fits the carton and keeps the product fresh on the shelf.",
      },
    ],
  },
];

export const faqHubItems = faqHubGroups.flatMap((group) => group.items);
