import type { Metadata } from "next";

import { siteConfig } from "@/data/site";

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
      streetAddress: "2975 Coburn Hollow Road",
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
      streetAddress: "2975 Coburn Hollow Road",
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

/**
 * Single source of truth for the advertised per-unit price. It is derived from
 * the on-site quote configurator (src/data/configurator.ts + QTY_SCALE in
 * box-configurator.tsx): the cheapest build (kraft board, unprinted) at the
 * 10,000-unit tier, low estimate band → (0.95 - 0.18) × 0.82 × 0.88 ≈ $0.56.
 *
 * The same constant drives the Offer price in Product schema AND the visible
 * "Starting at $0.56 per box" line on every product page, so a merchant
 * listing can never advertise a price the landing page does not show.
 */
export const PRODUCT_UNIT_PRICE = 0.56;
export const PRODUCT_PRICE_CURRENCY = "USD";

/** "$0.56" — the visible form of PRODUCT_UNIT_PRICE. */
export const PRODUCT_UNIT_PRICE_DISPLAY = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: PRODUCT_PRICE_CURRENCY,
}).format(PRODUCT_UNIT_PRICE);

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
  unitPrice?: number;
  additionalProperty?: Array<{ name: string; value: string }>;
}) {
  // Canonical URLs on thecerealboxes.com never carry a trailing slash
  // (the server 308-redirects /x/ to /x), so strip it for schema URLs.
  const productUrl = canonicalUrl(input.path);
  // Never conditional: a product that arrives without an explicit unit price
  // still ships with the site's advertised price, never a priceless Offer.
  const price =
    typeof input.unitPrice === "number" && input.unitPrice > 0
      ? input.unitPrice
      : PRODUCT_UNIT_PRICE;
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
    offers: {
      "@type": "Offer",
      url: productUrl,
      priceCurrency: PRODUCT_PRICE_CURRENCY,
      price: price.toFixed(2),
      priceValidUntil: priceValidUntil(),
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.siteUrl,
      },
      // Mirrors /shipping-policy: nationwide US delivery is offered, but the
      // policy states timelines vary by project and are confirmed at quoting,
      // so no fixed handling/transit day counts are advertised here.
      shippingDetails: {
        "@type": "OfferShippingDetails",
        shippingDestination: {
          "@type": "DefinedRegion",
          addressCountry: "US",
        },
      },
      // Mirrors /refund-returns-policy: custom-produced packaging, returns
      // generally not accepted after production approval.
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        applicableCountry: "US",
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
