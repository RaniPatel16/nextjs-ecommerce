import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About VELMORA | Discover Your Everyday Style",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      <div className="border-b border-[#EAEAEC] pb-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B78B55]">
          Our Story
        </p>
        <h1 className="mt-2 text-3xl font-extrabold uppercase tracking-tight text-[#282C3F]">
          About VELMORA
        </h1>
        <p className="mt-4 text-sm text-[#696B79] leading-relaxed">
          VELMORA is a curated fashion and lifestyle marketplace built to
          deliver everyday style across menswear, womenswear, electronics, and
          home living — backed by Cash on Delivery checkout and transparent
          order tracking.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <div className="rounded-sm border border-[#EAEAEC] bg-[#F5F5F6] p-5">
          <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#282C3F]">
            Verified Reviews
          </h2>
          <p className="mt-2 text-xs text-[#696B79] leading-relaxed">
            Only customers with delivered orders can leave product reviews.
          </p>
        </div>
        <div className="rounded-sm border border-[#EAEAEC] bg-[#F5F5F6] p-5">
          <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#282C3F]">
            7-Day Returns
          </h2>
          <p className="mt-2 text-xs text-[#696B79] leading-relaxed">
            Request returns within 7 days of delivery straight from your order page.
          </p>
        </div>
        <div className="rounded-sm border border-[#EAEAEC] bg-[#F5F5F6] p-5">
          <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#282C3F]">
            Cash on Delivery
          </h2>
          <p className="mt-2 text-xs text-[#696B79] leading-relaxed">
            Pay conveniently at your doorstep when your order arrives.
          </p>
        </div>
      </div>
    </div>
  );
}
