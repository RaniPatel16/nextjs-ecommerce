import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions | VELMORA",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 space-y-6">
      <div className="border-b border-[#EAEAEC] pb-4">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B78B55]">
          Legal &amp; Policies
        </p>
        <h1 className="mt-2 text-3xl font-extrabold uppercase tracking-tight text-[#282C3F]">
          Terms &amp; Conditions
        </h1>
      </div>

      <section className="space-y-2 text-sm text-[#696B79] leading-relaxed">
        <h2 className="text-base font-bold uppercase tracking-wide text-[#282C3F]">
          1. Orders &amp; Payment
        </h2>
        <p>
          All VELMORA orders are placed using Cash on Delivery (COD). Product
          prices and stock availability are verified on the server when your
          order is placed.
        </p>
      </section>

      <section className="space-y-2 text-sm text-[#696B79] leading-relaxed">
        <h2 className="text-base font-bold uppercase tracking-wide text-[#282C3F]">
          2. Cancellations
        </h2>
        <p>
          You may cancel an order while its status is Pending or Confirmed. Once
          an order is Shipped, cancellation is no longer available.
        </p>
      </section>

      <section className="space-y-2 text-sm text-[#696B79] leading-relaxed">
        <h2 className="text-base font-bold uppercase tracking-wide text-[#282C3F]">
          3. Returns
        </h2>
        <p>
          Delivered items are eligible for return requests within 7 days of the
          delivery date, subject to admin review.
        </p>
      </section>
    </div>
  );
}
