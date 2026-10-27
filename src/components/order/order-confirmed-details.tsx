"use client";

import { useSearchParams } from "next/navigation";

import { HANDLING_DAYS, PAYMENT_METHODS, TRANSIT_LINE } from "@/lib/order";

export function OrderConfirmedDetails() {
  const params = useSearchParams();
  const ref = params.get("ref");
  const pay = PAYMENT_METHODS.find((m) => m.id === params.get("pay")) ?? PAYMENT_METHODS[0];
  return (
    <>
      {ref ? (
        <p className="mt-4 text-[var(--color-ink)]">
          Your order number: <strong>{ref}</strong>
        </p>
      ) : null}
      <h2 className="mt-8 text-2xl text-[var(--color-ink)]">What happens next</h2>
      <ol className="mt-3 list-decimal space-y-2 pl-6 leading-7 text-[var(--color-muted)]">
        <li>We check your artwork and email a free digital proof.</li>
        <li>You approve the proof or ask for changes. Nothing is printed before you approve.</li>
        <li>{pay.detail}</li>
        <li>
          Production takes {HANDLING_DAYS[0]}–{HANDLING_DAYS[1]} business days, then your order ships free and arrives in {TRANSIT_LINE}.
        </li>
      </ol>
    </>
  );
}
