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
    <div className="min-h-screen flex flex-col bg-[#F5F5F6]">
      <Navbar />
      <div className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <aside className="md:col-span-1">
            <div className="rounded-sm border border-[#EAEAEC] bg-white p-4">
              <h2 className="text-[11px] font-extrabold uppercase tracking-wider text-[#696B79]">
                Account Menu
              </h2>
              <nav className="mt-3 flex flex-col gap-1">
                <Link
                  href="/orders"
                  className="rounded-sm px-3 py-2 text-xs font-bold uppercase tracking-wide text-[#282C3F] hover:bg-[#F5F5F6] hover:text-[#FF3F6C]"
                >
                  My Orders
                </Link>
                <Link
                  href="/account"
                  className="rounded-sm px-3 py-2 text-xs font-bold uppercase tracking-wide text-[#282C3F] hover:bg-[#F5F5F6] hover:text-[#FF3F6C]"
                >
                  Profile
                </Link>
                <Link
                  href="/wishlist"
                  className="rounded-sm px-3 py-2 text-xs font-bold uppercase tracking-wide text-[#282C3F] hover:bg-[#F5F5F6] hover:text-[#FF3F6C]"
                >
                  Wishlist
                </Link>
                {user.role === "ADMIN" && (
                  <Link
                    href="/admin"
                    className="rounded-sm px-3 py-2 text-xs font-bold uppercase tracking-wide text-[#B78B55] hover:bg-[#F5F5F6]"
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
