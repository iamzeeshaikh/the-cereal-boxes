/*
 * llms.txt — a plain-text map of the site for AI assistants and answer
 * engines, built from the same data as the pages so it never drifts.
 */
import { blogPosts, contentPages } from "@/data/catalog";
import { locationStates } from "@/data/locations";
import { siteConfig } from "@/data/site";

export const dynamic = "force-static";

export function GET() {
  const url = (path: string) => `${siteConfig.siteUrl}${path}`;
  const line = (title: string, path: string, note: string) => `- [${title}](${url(path)}): ${note}`;
  const pages = contentPages.filter((p) => !p.noindex);
  const body = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.description}`,
    "",
    `Quote-based custom cereal packaging for brands across the USA. Office: ${siteConfig.address}. Phone ${siteConfig.phone}. Email ${siteConfig.email}.`,
    "Quotes typically within 24 hours; production usually about two to three weeks after proof approval; low minimums; free design support.",
    "",
    "## Products and guides",
    ...pages.map((p) => line(p.title, `/${p.slug}`, p.metaDescription)),
    "",
    "## Articles",
    ...blogPosts.map((b) => line(b.title, `/blog/${b.slug}`, b.metaDescription)),
    "",
    "## Locations",
    ...locationStates.flatMap((s) => [
      line(s.h1, `/locations/${s.slug}`, s.metaDescription),
      ...s.cities.map((c) => line(c.h1, `/locations/${s.slug}/${c.slug}`, c.metaDescription)),
    ]),
    "",
    "## Company",
    line("Request a quote", "/request-a-quote", "Send box size, quantity, materials and artwork for a custom quote."),
    line("FAQ", "/faq", "Ordering, artwork, proofs, production and shipping questions."),
    line("Contact", "/contact-us", "Phone, email and office address."),
    "",
  ].join("\n");
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
