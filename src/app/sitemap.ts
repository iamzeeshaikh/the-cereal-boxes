import type { MetadataRoute } from "next";

import { blogPosts, contentPages } from "@/data/catalog";
import { locationStates } from "@/data/locations";
import { canonicalUrl } from "@/lib/seo";

// Stable last-modified date for static and content pages. Bump this when content
// is materially updated. Using a fixed date instead of new Date() stops every
// URL's lastmod resetting on each build, which Google learns to distrust. Blog
// posts keep their own real publish dates below.
const LASTMOD = new Date("2026-07-09");

export default function sitemap(): MetadataRoute.Sitemap {
  const generatedAt = LASTMOD;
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
    lastModified: generatedAt,
  }));

  const contentUrls = contentPages
    .filter((page) => !page.noindex)
    .map((page) => ({
      url: canonicalUrl(page.canonical ?? `/${page.slug}`),
      lastModified: generatedAt,
    }));

  const blogUrls = blogPosts.map((post) => ({
    url: canonicalUrl(`/blog/${post.slug}`),
    lastModified: new Date(post.publishedAt),
  }));

  const locationUrls = [
    { url: canonicalUrl("/locations"), lastModified: generatedAt },
    ...locationStates.flatMap((state) => [
      { url: canonicalUrl(`/locations/${state.slug}`), lastModified: generatedAt },
      ...state.cities.map((city) => ({
        url: canonicalUrl(`/locations/${state.slug}/${city.slug}`),
        lastModified: generatedAt,
      })),
    ]),
  ];

  return [...staticPages, ...contentUrls, ...locationUrls, ...blogUrls];
}
