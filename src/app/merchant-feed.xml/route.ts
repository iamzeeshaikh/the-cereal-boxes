import { buildGallery } from "@/lib/gallery";
import { contentPages } from "@/data/catalog";
import { siteConfig } from "@/data/site";
import { HANDLING_DAYS, PACK_PRICE_TEXT, PACK_QTY, SHIP_COUNTRIES } from "@/lib/order";

/**
 * Google Merchant feed, built from the same catalog and the same src/lib/order.ts
 * constants as the product pages, their Offer JSON-LD, the checkout and /api/order:
 * one item per product page, 100 boxes for $56.00, free shipping to US/GB/CA/AU.
 */
export const dynamic = "force-static";

const x = (s: unknown) =>
  String(s ?? "").replace(/[<>&'"]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" })[c]!);
const abs = (path: string) => encodeURI(new URL(path, siteConfig.siteUrl).toString().replace(/%20/g, " "));

export function GET() {
  const items = contentPages
    .filter((page) => page.kind === "product" && !page.noindex)
    .map((page) => {
      const imgs = [...new Set(buildGallery(page).map((g) => g.image))].slice(0, 6).map(abs);
      return `  <item>
    <g:id>TCB-${x(page.slug)}</g:id>
    <title>${x(`${page.title} - ${PACK_QTY} Custom Printed Boxes`)}</title>
    <description>${x(`${page.metaDescription} Sold in runs of ${PACK_QTY} boxes on our standard printed build, after a free digital proof.`)}</description>
    <link>${siteConfig.siteUrl}/${x(page.slug)}</link>
    <g:image_link>${x(imgs[0])}</g:image_link>${imgs
      .slice(1)
      .map((u) => `\n    <g:additional_image_link>${x(u)}</g:additional_image_link>`)
      .join("")}
    <g:availability>in_stock</g:availability>
    <g:condition>new</g:condition>
    <g:price>${PACK_PRICE_TEXT} USD</g:price>
    <g:multipack>${PACK_QTY}</g:multipack>
    <g:brand>${x(siteConfig.name)}</g:brand>
    <g:identifier_exists>no</g:identifier_exists>
    <g:mpn>${x(page.slug)}</g:mpn>
    <g:product_type>Custom cereal packaging</g:product_type>
${SHIP_COUNTRIES.map((c) => `    <g:shipping><g:country>${c.code}</g:country><g:service>Free shipping</g:service><g:price>0.00 USD</g:price><g:min_transit_time>${c.transit[0]}</g:min_transit_time><g:max_transit_time>${c.transit[1]}</g:max_transit_time></g:shipping>`).join("\n")}
    <g:min_handling_time>${HANDLING_DAYS[0]}</g:min_handling_time>
    <g:max_handling_time>${HANDLING_DAYS[1]}</g:max_handling_time>
  </item>`;
    })
    .join("\n");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
<channel>
  <title>${x(siteConfig.name)}</title>
  <link>${siteConfig.siteUrl}/</link>
  <description>Custom printed cereal boxes.</description>
${items}
</channel>
</rss>
`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
}
