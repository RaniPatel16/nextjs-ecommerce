import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions | NovaMart",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-6">
      <h1 className="text-3xl font-bold text-gray-900">Terms &amp; Conditions</h1>
      <section className="space-y-2 text-sm text-gray-600 leading-relaxed">
        <h2 className="text-lg font-semibold text-gray-900">1. Orders &amp; Payment</h2>
        <p>
          All orders are placed using Cash on Delivery (COD). Product prices and
          availability are verified on the server when your order is placed.
        </p>
      </section>
      <section className="space-y-2 text-sm text-gray-600 leading-relaxed">
        <h2 className="text-lg font-semibold text-gray-900">2. Cancellations</h2>
        <p>
          You may cancel an order while its status is Pending or Confirmed. Once
          an order is Shipped, cancellation is no longer available.
        </p>
      </section>
      <section className="space-y-2 text-sm text-gray-600 leading-relaxed">
        <h2 className="text-lg font-semibold text-gray-900">3. Returns</h2>
        <p>
          Delivered items are eligible for return requests within 7 days of the
          delivery date, subject to admin review.
        </p>
      </section>
    </div>
  );
}
