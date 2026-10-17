import data from "@/data/page-faqs.json";

/**
 * Extra FAQs keyed by route (no trailing slash; "/" for home) so every
 * indexable page carries at least ten. Answers may hold one authored
 * <a href="/path">anchor</a>: FaqAnswer renders it, and buildFaqSchema gets
 * the plain text through withExtras' callers.
 */
type Item = { question: string; answer: string };
type Entry = { h2: string; faqs: { q: string; a: string }[] };
const DATA = data as Record<string, Entry>;

export const plainText = (s: string) => s.replace(/<[^>]+>/g, "");
export const extraFaqs = (route: string): Item[] => (DATA[route]?.faqs ?? []).map((f) => ({ question: f.q, answer: f.a }));
export const extraHeading = (route: string) => DATA[route]?.h2 ?? "Frequently Asked Questions";

export function withExtras(route: string, items: Item[]): Item[] {
  const seen = new Set(items.map((f) => f.question.trim().toLowerCase()));
  return [...items, ...extraFaqs(route).filter((f) => !seen.has(f.question.trim().toLowerCase()))];
}

/** Schema-safe copy: answers with their link markup removed. */
export const forSchema = (items: Item[]): Item[] => items.map((f) => ({ question: f.question, answer: plainText(f.answer) }));
