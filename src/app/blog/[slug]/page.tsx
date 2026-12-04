import { withExtras, forSchema } from "@/lib/page-faqs";
import Link from "next/link";
import { Check } from "lucide-react";
import { notFound } from "next/navigation";
import Image from "next/image";

import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Container } from "@/components/ui/container";
import { FAQAccordion } from "@/components/ui/faq-accordion";
import { PageHero } from "@/components/ui/page-hero";
import { blogPosts, getBlogPostBySlug, getContentPageBySlug } from "@/data/catalog";
import { buildArticleSchema, buildBreadcrumbSchema, buildFaqSchema, createMetadata } from "@/lib/seo";

// Render inline [anchor](/path) markdown links in body copy as internal links;
// an [anchor](https://...) link opens the outside source in a new tab.
function renderRichText(text: string) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, index) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!match) return part;
    const [, label, href] = match;
    if (/^https?:\/\//.test(href)) {
      return (
        <a
          key={index}
          href={href}
          target="_blank"
          rel="noopener"
          className="font-semibold text-[var(--color-accent)] underline underline-offset-2"
        >
          {label}
        </a>
      );
    }
    return (
      <Link
        key={index}
        href={href}
        className="font-semibold text-[var(--color-accent)] underline underline-offset-2"
      >
        {label}
      </Link>
    );
  });
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};

  return createMetadata({
    title: post.metaTitle,
    description: post.metaDescription,
    path: `/blog/${post.slug}`,
    image: post.image,
    imageAlt: post.imageAlt,
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  // Each post lists the next four posts in catalog order (wrapping round), so
  // every guide is linked from four other guides instead of only the blog index.
  const postIndex = blogPosts.findIndex((item) => item.slug === post.slug);
  const morePosts = [1, 2, 3, 4]
    .map((offset) => blogPosts[(postIndex + offset) % blogPosts.length])
    .filter((item) => item && item.slug !== post.slug);

  const relatedPages = post.relatedSlugs
    .map((relatedSlug) => getContentPageBySlug(relatedSlug))
    .filter((page): page is NonNullable<typeof page> => Boolean(page));

  const postFaqs = withExtras(`/blog/${slug}`, post.faq);
  const faqSchema = buildFaqSchema(forSchema(postFaqs));
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: post.title, path: `/blog/${post.slug}` },
  ]);
  const articleSchema = buildArticleSchema({
    title: post.title,
    description: post.metaDescription,
    path: `/blog/${post.slug}`,
    image: post.image,
    publishedAt: post.publishedAt,
  });

  return (
    <>
      <PageHero eyebrow={post.category} title={post.title} description={post.excerpt} />
      <section className="section-space">
        <Container className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_340px]">
          <div className="grid gap-6">
            <div className="surface-card p-7 sm:p-9">
              <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }, { label: post.title }]} />
              <div className="relative mt-6 aspect-[1.2/0.6] overflow-hidden rounded-[24px]">
                <Image
                  src={post.image}
                  alt={post.imageAlt}
                  fill
                  priority
                  sizes="(min-width: 1280px) 60vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <span className="chip">{post.category}</span>
                <span className="chip">{post.readTime}</span>
              </div>
              {post.intro.split(/\n{2,}/).map((paragraph) => (
                <p key={paragraph} className="mt-4 text-base leading-8 text-[var(--color-muted)]">{paragraph}</p>
              ))}
            </div>
            {/* post-body wraps only the article sections and the FAQ; "contents"
                keeps the cards as direct items of the column grid. */}
            <div className="post-body contents">
            {post.sections.map((section) => (
              <div key={section.title} className="surface-card p-7 sm:p-9">
                <h2 className="text-4xl text-[var(--color-ink)]">{section.title}</h2>
                <div className="mt-4 grid gap-4">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="text-base leading-8 text-[var(--color-muted)]">
                      {renderRichText(paragraph)}
                    </p>
                  ))}
                </div>
                {section.bullets?.length ? (
                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3 rounded-[20px] bg-[var(--color-shell)] px-4 py-4 text-sm leading-7 text-[var(--color-ink)]">
                        <span aria-hidden className="mt-1 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-[var(--color-accent)]/12 text-[var(--color-accent)]">
                          <Check className="h-3.5 w-3.5" strokeWidth={3} />
                        </span>
                        <span className="min-w-0">{renderRichText(bullet)}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
                {section.steps?.length ? (
                  <ol className="mt-6 list-decimal space-y-3 pl-6 text-base leading-8 text-[var(--color-muted)] marker:font-semibold marker:text-[var(--color-accent)]">
                    {section.steps.map((step) => (
                      <li key={step} className="pl-1">{renderRichText(step)}</li>
                    ))}
                  </ol>
                ) : null}
                {section.table ? (
                  <div className="mt-6 overflow-x-auto rounded-[20px] border border-[rgba(21,36,58,0.08)]">
                    <table className="w-full min-w-[520px] border-collapse text-left text-sm leading-6">
                      <thead className="bg-[var(--color-shell)] text-[var(--color-ink)]">
                        <tr>
                          {section.table.head.map((cell) => (
                            <th key={cell} scope="col" className="px-4 py-3 font-semibold">{cell}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.rows.map((row, rowIndex) => (
                          <tr key={rowIndex} className="border-t border-[rgba(21,36,58,0.08)]">
                            {row.map((cell, cellIndex) => (
                              <td key={cellIndex} className="px-4 py-3 align-top text-[var(--color-muted)]">{renderRichText(cell)}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : null}
              </div>
            ))}
            <div className="surface-card p-7 sm:p-9">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--color-muted)]">
                FAQ
              </p>
              <h2 className="mt-3 text-3xl text-[var(--color-ink)] sm:text-4xl">
                Common follow-up questions
              </h2>
              <div className="mt-6">
              <FAQAccordion items={postFaqs} />
              </div>
            </div>
            </div>
          </div>

          <div className="grid gap-6">
            <div className="surface-card p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--color-muted)]">
                In This Article
              </p>
              <div className="mt-4 grid gap-3">
                {post.sections.map((section) => (
                  <div key={section.title} className="rounded-[18px] bg-[var(--color-shell)] px-4 py-3 text-sm font-medium text-[var(--color-ink)]">
                    {section.title}
                  </div>
                ))}
              </div>
            </div>
            <div className="surface-card p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--color-muted)]">
                Related Pages
              </p>
              <div className="mt-4 grid gap-3">
                {relatedPages.map((page) => (
                  <Link key={page.slug} href={`/${page.slug}/`} className="rounded-[20px] bg-[var(--color-shell)] px-4 py-4 text-sm font-semibold text-[var(--color-ink)]">
                    {page.title}
                  </Link>
                ))}
              </div>
            </div>
            <div className="surface-card p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--color-muted)]">
                More Cereal Packaging Guides
              </p>
              <div className="mt-4 grid gap-3">
                {morePosts.map((item) => (
                  <Link key={item.slug} href={`/blog/${item.slug}`} className="rounded-[20px] bg-[var(--color-shell)] px-4 py-4 text-sm font-semibold text-[var(--color-ink)]">
                    {item.title}
                  </Link>
                ))}
              </div>
            </div>
            <div className="rounded-[28px] border border-[rgba(21,36,58,0.08)] bg-[linear-gradient(135deg,#0f1b2e,#15243a)] p-6 text-white shadow-[0_24px_60px_rgba(21,36,58,0.18)]">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white/58">
                Need Packaging Help?
              </p>
              <h3 className="mt-3 text-3xl text-white">Start your custom cereal box project today</h3>
              <p className="mt-3 text-sm leading-7 text-white/72">
                Use the quote page to share your packaging specs and get a custom quote within 24 hours.
              </p>
              <div className="mt-5">
                <Link
                  href="/request-a-quote"
                  className="inline-flex rounded-full bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold text-white shadow-[0_18px_28px_rgba(232,96,58,0.25)]"
                >
                  Request a Quote
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
    </>
  );
}
