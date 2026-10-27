"use client";

import { useState } from "react";

import { MAX_PACKS, PACK_PRICE, PACK_QTY, PAYMENT_LINE, SHIP_LINE, money } from "@/lib/order";

export const CART_KEY = "tcb-cart";

/**
 * Online order box on every product page. The price comes from src/lib/order.ts, the
 * same constant the Product Offer JSON-LD and the Merchant feed read, so the page, the
 * listing and the order can never disagree. "Add to order" keeps the line in
 * localStorage and opens /checkout.
 */
export function OrderBox({ slug, name }: { slug: string; name: string }) {
  const [packs, setPacks] = useState(1);

  function add(event: React.FormEvent) {
    event.preventDefault();
    let cart: { slug: string; packs: number }[] = [];
    try {
      cart = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
    } catch {}
    const line = cart.find((item) => item.slug === slug);
    if (line) line.packs = packs;
    else cart.push({ slug, packs });
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {}
    const w = window as unknown as { gtag?: (...args: unknown[]) => void };
    w.gtag?.("event", "add_to_cart", { currency: "USD", value: packs * PACK_PRICE, items: [{ item_id: slug, quantity: packs }] });
    window.location.href = `/checkout?add=${encodeURIComponent(slug)}&packs=${packs}`;
  }

  return (
    <form
      onSubmit={add}
      id="order"
      data-tcb-order
      className="mt-5 max-w-xl rounded-[20px] border border-[rgba(21,36,58,0.08)] bg-[var(--color-shell)] px-5 py-5"
    >
      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-muted)]">Order online</p>
      <p className="mt-2 flex flex-wrap items-baseline gap-2">
        <span className="text-3xl font-semibold text-[var(--color-ink)]">{money(PACK_PRICE)}</span>
        <span className="text-sm text-[var(--color-muted)]">for {PACK_QTY} {name.toLowerCase()}</span>
      </p>
      <p className="mt-1 text-sm font-semibold text-[#1d7a3a]">{SHIP_LINE}</p>
      <div className="mt-4 flex flex-wrap items-end gap-4">
        <label className="grid gap-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-muted)]">
          Quantity
          <select
            value={packs}
            onChange={(event) => setPacks(Number(event.target.value))}
            className="min-w-[160px] rounded-xl border border-[rgba(21,36,58,0.16)] bg-white px-3 py-2.5 text-base font-normal normal-case tracking-normal text-[var(--color-ink)]"
          >
            {Array.from({ length: MAX_PACKS }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                {(n * PACK_QTY).toLocaleString("en-US")} boxes
              </option>
            ))}
          </select>
        </label>
        <p className="pb-2 text-sm text-[var(--color-muted)]">
          Total <strong className="text-lg text-[var(--color-ink)]">{money(packs * PACK_PRICE)}</strong>
        </p>
      </div>
      <button
        type="submit"
        className="mt-4 inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[var(--color-ink)] px-6 text-sm font-semibold uppercase tracking-[0.14em] text-white hover:opacity-90"
      >
        Add to order
      </button>
      <p className="mt-3 text-xs leading-6 text-[var(--color-muted)]">
        {PAYMENT_LINE} The price covers our standard printed build. Special sizes, materials and finishes are
        priced by quote.
      </p>
    </form>
  );
}
