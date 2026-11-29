import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | NovaMart",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-gray-900">About NovaMart</h1>
      <p className="mt-4 text-gray-600 leading-relaxed">
        NovaMart is a full-stack e-commerce storefront built with Next.js App
        Router, MongoDB, Auth.js, and Zustand. Our goal is to make online
        shopping simple, fast, and reliable with Cash on Delivery support and
        transparent order tracking from confirmation to delivery.
      </p>
      <div className="mt-8 grid gap-6 sm:grid-cols-3">
        <div className="rounded-xl border border-gray-200 p-5">
          <h2 className="font-semibold text-gray-900">Verified Reviews</h2>
          <p className="mt-2 text-sm text-gray-600">
            Only customers with delivered orders can leave product reviews.
          </p>
        </div>
        <div className="rounded-xl border border-gray-200 p-5">
          <h2 className="font-semibold text-gray-900">Easy Returns</h2>
          <p className="mt-2 text-sm text-gray-600">
            Request returns within 7 days of delivery straight from your order page.
          </p>
        </div>
        <div className="rounded-xl border border-gray-200 p-5">
          <h2 className="font-semibold text-gray-900">Cash on Delivery</h2>
          <p className="mt-2 text-sm text-gray-600">
            Pay securely at your doorstep when your order arrives.
          </p>
        </div>
      </div>
    </div>
  );
}
