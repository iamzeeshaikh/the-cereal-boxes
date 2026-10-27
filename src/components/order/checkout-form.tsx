"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

import { CART_KEY } from "@/components/order/order-box";
import {
  COD_COUNTRIES,
  HANDLING_DAYS,
  MAX_PACKS,
  PACK_PRICE,
  PACK_QTY,
  PAYMENT_METHODS,
  SHIP_COUNTRIES,
  TRANSIT_LINE,
  money,
} from "@/lib/order";

type Line = { slug: string; packs: number };

const input =
  "w-full rounded-xl border border-[rgba(21,36,58,0.16)] bg-white px-3 py-2.5 text-base text-[var(--color-ink)]";
const label = "grid gap-1 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-muted)]";
const set = "rounded-[24px] border border-[rgba(21,36,58,0.08)] bg-white p-5 sm:p-6";

/**
 * Checkout for the online order box. No card is taken here: the order is emailed to the
 * office and paid by PayPal invoice, bank transfer invoice, or cash on delivery in the US
 * and Canada. /api/order re-prices every line from the catalog.
 */
export function CheckoutForm({ catalog }: { catalog: Record<string, string> }) {
  const [cart, setCart] = useState<Line[]>([]);
  const [country, setCountry] = useState("US");
  const [payment, setPayment] = useState("paypal");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const loaded = useRef(Date.now());

  useEffect(() => {
    let lines: Line[] = [];
    try {
      lines = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
    } catch {}
    const q = new URLSearchParams(window.location.search);
    const add = q.get("add");
    if (add && catalog[add]) {
      const packs = Math.min(MAX_PACKS, Math.max(1, parseInt(q.get("packs") || "1", 10) || 1));
      const hit = lines.find((l) => l.slug === add);
      if (hit) hit.packs = packs;
      else lines.push({ slug: add, packs });
      window.history.replaceState(null, "", "/checkout");
    }
    lines = lines.filter((l) => catalog[l.slug] && l.packs >= 1 && l.packs <= MAX_PACKS);
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(lines));
    } catch {}
    // Reading localStorage only works after hydration.
    setCart(lines);
  }, [catalog]);

  const save = (lines: Line[]) => {
    setCart(lines);
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(lines));
    } catch {}
  };
  const total = useMemo(() => cart.reduce((s, l) => s + l.packs * PACK_PRICE, 0), [cart]);
  const codAllowed = COD_COUNTRIES.includes(country);
  const effectivePayment = payment === "cod" && !codAllowed ? "paypal" : payment;

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const form = event.currentTarget;
    const bad = Array.from(form.querySelectorAll<HTMLInputElement>("[required]")).filter((el) => {
      const ok = el.value.trim() && (el.type !== "email" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim()));
      el.setAttribute("aria-invalid", ok ? "false" : "true");
      return !ok;
    });
    if (country !== "GB") {
      const region = form.querySelector<HTMLInputElement>("[name=region]");
      if (region && !region.value.trim()) {
        region.setAttribute("aria-invalid", "true");
        bad.push(region);
      }
    }
    if (bad.length) {
      setError("Please fill in the highlighted fields.");
      bad[0].focus();
      return;
    }
    const file = (form.elements.namedItem("artwork") as HTMLInputElement | null)?.files?.[0];
    if (file && file.size > 4 * 1024 * 1024) {
      setError("The artwork file is over 4 MB. Email it to us after ordering instead.");
      return;
    }
    const data = new FormData(form);
    data.set("payment", effectivePayment);
    data.append("items", JSON.stringify(cart));
    data.append("ts", String(loaded.current));
    setBusy(true);
    const w = window as unknown as { gtag?: (...args: unknown[]) => void };
    w.gtag?.("event", "begin_checkout", { currency: "USD", value: total });
    try {
      const res = await fetch("/api/order", { method: "POST", body: data, headers: { Accept: "application/json" } });
      const json = await res.json().catch(() => ({ ok: false, error: "Server error" }));
      if (!json.ok) throw new Error(json.error || "Could not place the order");
      w.gtag?.("event", "purchase", { transaction_id: json.ref, currency: "USD", value: json.total });
      try {
        localStorage.removeItem(CART_KEY);
      } catch {}
      window.location.href = `/order-confirmed?ref=${encodeURIComponent(json.ref)}&pay=${encodeURIComponent(json.payment)}`;
    } catch (err) {
      setError(`${err instanceof Error ? err.message : "Could not place the order"}. Please try again, or call (503) 461-4788.`);
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} noValidate className="mt-8 grid items-start gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
      <div className="grid gap-6">
        <fieldset className={set}>
          <legend className="px-2 font-semibold text-[var(--color-ink)]">Your details</legend>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className={`${label} sm:col-span-2`}>Full name *<input name="name" autoComplete="name" required maxLength={120} className={input} /></label>
            <label className={label}>Email *<input name="email" type="email" autoComplete="email" required maxLength={180} className={input} /></label>
            <label className={label}>Phone *<input name="phone" type="tel" autoComplete="tel" required maxLength={40} className={input} /></label>
            <label className={`${label} sm:col-span-2`}>Company (optional)<input name="company" autoComplete="organization" maxLength={140} className={input} /></label>
          </div>
        </fieldset>

        <fieldset className={set}>
          <legend className="px-2 font-semibold text-[var(--color-ink)]">Shipping address</legend>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className={`${label} sm:col-span-2`}>
              Country *
              <select name="country" autoComplete="country" required value={country} onChange={(e) => setCountry(e.target.value)} className={input}>
                {SHIP_COUNTRIES.map((c) => (
                  <option key={c.code} value={c.code}>{c.name}</option>
                ))}
              </select>
            </label>
            <label className={`${label} sm:col-span-2`}>Address *<input name="address1" autoComplete="address-line1" required maxLength={200} className={input} /></label>
            <label className={`${label} sm:col-span-2`}>Apartment, suite, unit (optional)<input name="address2" autoComplete="address-line2" maxLength={200} className={input} /></label>
            <label className={label}>City *<input name="city" autoComplete="address-level2" required maxLength={100} className={input} /></label>
            <label className={label}>State, province or county<input name="region" autoComplete="address-level1" maxLength={60} className={input} /></label>
            <label className={label}>ZIP or postcode *<input name="postal" autoComplete="postal-code" required maxLength={20} className={input} /></label>
          </div>
          <p className="mt-3 text-sm text-[var(--color-muted)]">
            Shipping somewhere else? <Link className="underline" href="/request-a-quote">Request a quote</Link> with your country.
          </p>
        </fieldset>

        <fieldset className={set}>
          <legend className="px-2 font-semibold text-[var(--color-ink)]">Payment</legend>
          {PAYMENT_METHODS.map((m) => {
            const off = m.id === "cod" && !codAllowed;
            return (
              <label key={m.id} className={`flex gap-3 border-t border-[rgba(21,36,58,0.08)] py-3 first-of-type:border-t-0 ${off ? "cursor-not-allowed opacity-45" : "cursor-pointer"}`}>
                <input type="radio" name="payment" value={m.id} disabled={off} checked={effectivePayment === m.id} onChange={() => setPayment(m.id)} className="mt-1" />
                <span>
                  <strong className="text-[var(--color-ink)]">{m.name}</strong>
                  <br />
                  <span className="text-sm text-[var(--color-muted)]">{m.detail}</span>
                </span>
              </label>
            );
          })}
        </fieldset>

        <fieldset className={set}>
          <legend className="px-2 font-semibold text-[var(--color-ink)]">Artwork and notes</legend>
          <div className="grid gap-4">
            <label className={label}>Logo or artwork file (optional, up to 4 MB)<input name="artwork" type="file" accept=".pdf,.ai,.eps,.svg,.png,.jpg,.jpeg,.zip" className="text-sm font-normal normal-case tracking-normal" /></label>
            <label className={label}>Notes: size, colors, finish, deadline (optional)<textarea name="notes" rows={4} maxLength={3000} className={input} /></label>
          </div>
        </fieldset>
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px" }} />
      </div>

      <aside className={`${set} lg:sticky lg:top-28`}>
        <h2 className="text-2xl text-[var(--color-ink)]">Your order</h2>
        <div className="mt-4 divide-y divide-[rgba(21,36,58,0.08)] text-sm">
          {cart.length ? (
            cart.map((l, i) => (
              <div key={l.slug} className="flex items-start justify-between gap-3 py-3">
                <div>
                  <a className="font-semibold text-[var(--color-ink)] underline" href={`/${l.slug}`}>{catalog[l.slug]}</a>
                  <div className="mt-2 flex items-center gap-3">
                    <select
                      aria-label={`Quantity for ${catalog[l.slug]}`}
                      value={l.packs}
                      onChange={(e) => save(cart.map((x, j) => (j === i ? { ...x, packs: Number(e.target.value) } : x)))}
                      className="rounded-lg border border-[rgba(21,36,58,0.16)] px-2 py-1.5"
                    >
                      {Array.from({ length: MAX_PACKS }, (_, k) => k + 1).map((n) => (
                        <option key={n} value={n}>{(n * PACK_QTY).toLocaleString("en-US")} boxes</option>
                      ))}
                    </select>
                    <button type="button" onClick={() => save(cart.filter((_, j) => j !== i))} className="text-xs text-[#b91c1c] underline">Remove</button>
                  </div>
                </div>
                <span className="whitespace-nowrap font-semibold">{money(l.packs * PACK_PRICE)}</span>
              </div>
            ))
          ) : (
            <p className="py-3">Your order is empty. <Link className="underline" href="/cereal-boxes">Choose cereal boxes</Link></p>
          )}
        </div>
        <div className="mt-3 grid gap-2 border-t border-[rgba(21,36,58,0.08)] pt-3 text-sm">
          <div className="flex justify-between"><span>Shipping</span><span className="font-semibold text-[#1d7a3a]">Free</span></div>
          <div className="flex justify-between text-base font-semibold"><span>Total</span><span>{money(total)}</span></div>
        </div>
        <p className="mt-3 text-xs leading-6 text-[var(--color-muted)]">
          Production {HANDLING_DAYS[0]}–{HANDLING_DAYS[1]} business days after proof approval, then {TRANSIT_LINE}. Prices in US dollars.
        </p>
        <p role="alert" className="mt-2 min-h-[1em] text-sm text-[#b91c1c]">{error}</p>
        <button
          type="submit"
          disabled={!cart.length || busy}
          className="mt-2 inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[var(--color-ink)] px-6 text-sm font-semibold uppercase tracking-[0.14em] text-white disabled:opacity-50"
        >
          {busy ? "Placing order…" : "Place order"}
        </button>
        <p className="mt-3 text-xs text-[var(--color-muted)]">Questions? Call (503) 461-4788 or email Info@thecerealboxes.com.</p>
      </aside>
    </form>
  );
}
