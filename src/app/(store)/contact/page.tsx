import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | NovaMart",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-gray-900">Contact Us</h1>
      <p className="mt-3 text-gray-600">
        Need help with an order, return, or product question? Reach our support
        team below.
      </p>
      <div className="mt-8 space-y-4 rounded-xl border border-gray-200 bg-gray-50 p-6 text-sm text-gray-700">
        <p>
          <span className="font-semibold text-gray-900">Support Email:</span>{" "}
          support@novamart.example.com
        </p>
        <p>
          <span className="font-semibold text-gray-900">Customer Care Hours:</span>{" "}
          Monday – Saturday, 9:00 AM – 6:00 PM
        </p>
        <p>
          <span className="font-semibold text-gray-900">Head Office:</span> 42
          Commerce Street, Tech Park, Bengaluru 560001
        </p>
      </div>
    </div>
  );
}
