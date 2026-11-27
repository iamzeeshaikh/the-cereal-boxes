import type { Metadata } from "next";

import { siteConfig } from "@/data/site";
import { CURRENCY, HANDLING_DAYS, PACK_PRICE_TEXT, PACK_QTY, SHIP_COUNTRIES } from "@/lib/order";

type MetadataInput = {
  title: string;
  description: string;
  path?: string;
  canonicalPath?: string;
  keywords?: string[];
  noindex?: boolean;
  image?: string;
  imageAlt?: string;
};

/**
 * thecerealboxes.com serves every URL WITHOUT a trailing slash: Next.js is on
 * its default `trailingSlash: false`, so `/cereal-boxes/` 308-redirects to
 * `/cereal-boxes`. Canonicals, schema URLs, the sitemap and internal links must
 * all use this one form, or Google is handed a redirect instead of the real URL.
 */
export function canonicalPath(path: string): string {
  const withLeadingSlash = path.startsWith("/") ? path : `/${path}`;
  const [pathname, ...rest] = withLeadingSlash.split(/(?=[?#])/);
  const trimmed = pathname.replace(/\/+$/, "");
  return `${trimmed === "" ? "/" : trimmed}${rest.join("")}`;
}

export function canonicalUrl(path: string): string {
  return new URL(canonicalPath(path), siteConfig.siteUrl).toString();
}

export function createMetadata({
  title,
  description,
  path = "/",
  canonicalPath,
  keywords = [],
  noindex = false,
  image = "/og-default.jpg",
  imageAlt = "The Cereal Boxes premium custom cereal packaging",
}: MetadataInput): Metadata {
  const url = canonicalUrl(path);
  const pageCanonicalUrl = canonicalUrl(canonicalPath ?? path);
  const imageUrl = new URL(image, siteConfig.siteUrl).toString();

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: pageCanonicalUrl,
    },
    robots: {
      index: !noindex,
      follow: !noindex,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      locale: "en_US",
      type: "website",
      images: [
        {
          url: imageUrl,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
      site: "@thecerealboxes",
    },
  };
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.siteUrl,
    logo: `${siteConfig.siteUrl}/og-default.jpg`,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.streetAddress,
      addressLocality: siteConfig.city,
      addressRegion: siteConfig.state,
      postalCode: siteConfig.postalCode,
      addressCountry: siteConfig.country,
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: siteConfig.email,
      telephone: siteConfig.phone,
      areaServed: "US",
      availableLanguage: "English",
    },
  };
}

export function buildLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteConfig.siteUrl}/#localbusiness`,
    name: siteConfig.name,
    url: siteConfig.siteUrl,
    image: `${siteConfig.siteUrl}/og-default.jpg`,
    email: siteConfig.email,
    telephone: siteConfig.phone,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.streetAddress,
      addressLocality: siteConfig.city,
      addressRegion: siteConfig.state,
      postalCode: siteConfig.postalCode,
      addressCountry: siteConfig.country,
    },
    areaServed: {
      "@type": "Country",
      name: "United States",
    },
  };
}

export function buildWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.siteUrl}/#website`,
    name: siteConfig.name,
    url: siteConfig.siteUrl,
    description: siteConfig.description,
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.siteUrl,
    },
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteConfig.siteUrl}/blog?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function buildBreadcrumbSchema(
  items: Array<{ name: string; path: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}

export function buildFaqSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildArticleSchema(input: {
  title: string;
  description: string;
  path: string;
  image: string;
  publishedAt: string;
}) {
  const url = canonicalUrl(input.path);
  const publisher = {
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.siteUrl,
    logo: { "@type": "ImageObject", url: `${siteConfig.siteUrl}/og-default.jpg` },
  };
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: input.title,
    description: input.description,
    image: [new URL(input.image, siteConfig.siteUrl).toString()],
    datePublished: input.publishedAt,
    dateModified: input.publishedAt,
    author: { "@type": "Organization", name: siteConfig.name, url: siteConfig.siteUrl },
    publisher,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
  };
}

export const PRODUCT_PRICE_CURRENCY = CURRENCY;

/**
 * priceValidUntil is computed at build time as build date + 1 year, so it never
 * goes stale the way a hard-coded date does.
 */
function priceValidUntil(): string {
  const validUntil = new Date();
  validUntil.setUTCFullYear(validUntil.getUTCFullYear() + 1);
  return validUntil.toISOString().slice(0, 10);
}

export function buildProductSchema(input: {
  name: string;
  description: string;
  path: string;
  image: string;
  category: string;
  sku?: string;
  additionalProperty?: Array<{ name: string; value: string }>;
}) {
  // Canonical URLs on thecerealboxes.com never carry a trailing slash
  // (the server 308-redirects /x/ to /x), so strip it for schema URLs.
  const productUrl = canonicalUrl(input.path);
  const sku =
    input.sku ?? input.path.replace(/\/+$/, "").split("/").filter(Boolean).pop() ?? "cereal-box";

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: input.name,
    description: input.description,
    image: [new URL(input.image, siteConfig.siteUrl).toString()],
    sku,
    brand: {
      "@type": "Brand",
      name: siteConfig.name,
    },
    category: input.category,
    url: productUrl,
    manufacturer: {
      "@type": "Organization",
      name: siteConfig.name,
    },
    // The online pack price from src/lib/order.ts (100 boxes for $56.00, owner
    // 2026-10-27): the same constant the order box, the checkout, /api/order and
    // /merchant-feed.xml read. eligibleQuantity says the price is for 100 boxes.
    offers: {
      "@type": "Offer",
      url: productUrl,
      priceCurrency: PRODUCT_PRICE_CURRENCY,
      price: PACK_PRICE_TEXT,
      eligibleQuantity: { "@type": "QuantitativeValue", value: PACK_QTY, unitCode: "C62" },
      priceValidUntil: priceValidUntil(),
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.siteUrl,
      },
      // Mirrors /shipping-policy: free shipping to the four countries, production
      // two to three weeks (10-15 business days) after proof approval.
      shippingDetails: SHIP_COUNTRIES.map((c) => ({
        "@type": "OfferShippingDetails",
        shippingRate: { "@type": "MonetaryAmount", value: "0", currency: "USD" },
        shippingDestination: { "@type": "DefinedRegion", addressCountry: c.code },
        deliveryTime: {
          "@type": "ShippingDeliveryTime",
          handlingTime: { "@type": "QuantitativeValue", minValue: HANDLING_DAYS[0], maxValue: HANDLING_DAYS[1], unitCode: "DAY" },
          transitTime: { "@type": "QuantitativeValue", minValue: c.transit[0], maxValue: c.transit[1], unitCode: "DAY" },
        },
      })),
      // Mirrors /refund-returns-policy: custom-produced packaging is not returnable;
      // defective or damaged orders are put right.
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        applicableCountry: SHIP_COUNTRIES.map((c) => c.code),
        returnPolicyCategory: "https://schema.org/MerchantReturnNotPermitted",
        url: `${siteConfig.siteUrl}/refund-returns-policy`,
      },
    },
    additionalProperty: input.additionalProperty?.map((item) => ({
      "@type": "PropertyValue",
      name: item.name,
      value: item.value,
    })),
  };
}

export function buildServiceSchema(input: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    description: input.description,
    provider: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.siteUrl,
    },
    areaServed: "United States",
    url: canonicalUrl(input.path),
  };
}
