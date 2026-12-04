import type { MetadataRoute } from "next";

import { blogPosts, contentPages } from "@/data/catalog";
import { locationStates } from "@/data/locations";
import { canonicalUrl } from "@/lib/seo";

// Real last-modified dates, taken from the commits that changed each page's
// main content (git log). One fixed date for every URL told Google nothing
// had changed since July, although every page was rewritten afterwards.
//   2026-10-02  98dd187  every product/guide page rewritten
//   2026-10-17  62465b4  locations, blog posts, company pages: own FAQs added
//   2026-11-02  808eb9c  home page buying guide
//   2026-12-04  catalog hub grid, locations hub city links, sides-and-panels H1
const CONTENT_REWRITE = new Date("2026-10-02");
const FAQ_PASS = new Date("2026-10-17");
const LASTMOD_BY_PATH: Record<string, Date> = {
  "/": new Date("2026-11-02"),
  "/cereal-boxes": new Date("2026-12-04"),
  "/locations": new Date("2026-12-04"),
  "/blog/cereal-box-dimensions-guide": new Date("2026-12-04"),
  "/blog": new Date("2026-11-27"),
};
const lastmod = (path: string, fallback: Date) => LASTMOD_BY_PATH[path] ?? fallback;
const later = (a: Date, b: Date) => (a > b ? a : b);

export default function sitemap(): MetadataRoute.Sitemap {
  // Every URL goes through canonicalUrl() so the sitemap lists the exact form
  // the site serves (no trailing slash). Listing "/x/" made all 72 non-home
  // entries 308-redirect to "/x", which is what Google was being handed.
  const staticPages = [
    "/",
    "/about-us",
    "/contact-us",
    "/request-a-quote",
    "/faq",
    "/blog",
    "/html-sitemap",
  ].map((path) => ({
    url: canonicalUrl(path),
    lastModified: lastmod(path, FAQ_PASS),
  }));

  const contentUrls = contentPages
    .filter((page) => !page.noindex)
    .map((page) => ({
      url: canonicalUrl(page.canonical ?? `/${page.slug}`),
      lastModified: lastmod(`/${page.slug}`, CONTENT_REWRITE),
    }));

  const blogUrls = blogPosts.map((post) => ({
    url: canonicalUrl(`/blog/${post.slug}`),
    lastModified: lastmod(`/blog/${post.slug}`, later(new Date(post.publishedAt), FAQ_PASS)),
  }));

  const locationUrls = [
    { url: canonicalUrl("/locations"), lastModified: lastmod("/locations", FAQ_PASS) },
    ...locationStates.flatMap((state) => [
      { url: canonicalUrl(`/locations/${state.slug}`), lastModified: FAQ_PASS },
      ...state.cities.map((city) => ({
        url: canonicalUrl(`/locations/${state.slug}/${city.slug}`),
        lastModified: FAQ_PASS,
      })),
    ]),
  ];

  return [...staticPages, ...contentUrls, ...locationUrls, ...blogUrls];
}
