import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact | VELMORA",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 space-y-6">
      <div className="border-b border-[#EAEAEC] pb-5">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF3F6C]">
          Customer Support
        </p>
        <h1 className="mt-2 text-3xl font-extrabold uppercase tracking-tight text-[#282C3F]">
          Contact VELMORA
        </h1>
        <p className="mt-2 text-sm text-[#696B79]">
          Need help with an order, return, or product inquiry? Reach our support
          team below.
        </p>
      </div>

      <div className="space-y-4 rounded-sm border border-[#EAEAEC] bg-[#F5F5F6] p-6 text-sm text-[#282C3F]">
        <p>
          <span className="font-bold uppercase text-xs tracking-wider">Support Email:</span>{" "}
          support@velmora.example.com
        </p>
        <p>
          <span className="font-bold uppercase text-xs tracking-wider">Care Hours:</span>{" "}
          Monday – Saturday, 9:00 AM – 6:00 PM
        </p>
        <p>
          <span className="font-bold uppercase text-xs tracking-wider">Studio Office:</span>{" "}
          42 Commerce Avenue, Design District, Bengaluru 560001
        </p>
      </div>
    </div>
  );
}
