import { ReactNode } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth-helpers";
import { Navbar } from "@/components/store/Navbar";
import { Footer } from "@/components/store/Footer";

export default async function AccountLayout({ children }: { children: ReactNode }) {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login?callbackUrl=/orders");
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#fbf9f6]">
      <Navbar />
      <div className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <aside className="md:col-span-1">
            <div className="rounded-2xl border border-stone-200 bg-white p-4">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                My Account
              </h2>
              <nav className="mt-3 flex flex-col gap-1">
                <Link
                  href="/orders"
                  className="rounded-lg px-3 py-2 text-sm font-medium text-stone-700 hover:bg-rose-50 hover:text-rose-900"
                >
                  My Orders
                </Link>
                <Link
                  href="/account"
                  className="rounded-lg px-3 py-2 text-sm font-medium text-stone-700 hover:bg-rose-50 hover:text-rose-900"
                >
                  Profile
                </Link>
                <Link
                  href="/wishlist"
                  className="rounded-lg px-3 py-2 text-sm font-medium text-stone-700 hover:bg-rose-50 hover:text-rose-900"
                >
                  Wishlist
                </Link>
                {user.role === "ADMIN" && (
                  <Link
                    href="/admin"
                    className="rounded-lg px-3 py-2 text-sm font-semibold text-emerald-800 hover:bg-emerald-50"
                  >
                    Admin Panel
                  </Link>
                )}
              </nav>
            </div>
          </aside>
          <main className="md:col-span-3">{children}</main>
        </div>
      </div>
      <Footer />
    </div>
  );
}
