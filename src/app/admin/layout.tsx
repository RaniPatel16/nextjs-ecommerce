import { ReactNode } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth-helpers";

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login?callbackUrl=/admin");
  }

  if (user.role !== "ADMIN") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F5F5F6] px-4">
        <div className="max-w-md rounded-sm border border-[#EAEAEC] bg-white p-8 text-center shadow-sm">
          <h1 className="text-2xl font-extrabold uppercase tracking-tight text-[#282C3F]">
            Access Denied
          </h1>
          <p className="mt-2 text-xs text-[#696B79]">
            You do not have permission to view the VELMORA Admin Panel.
            Administrator privileges are required.
          </p>
          <Link
            href="/"
            className="mt-6 inline-block rounded-sm bg-[#FF3F6C] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#e6335e]"
          >
            Return to Storefront
          </Link>
        </div>
      </div>
    );
  }

  const navLinks = [
    { href: "/admin", label: "Dashboard" },
    { href: "/admin/products", label: "Products" },
    { href: "/admin/orders", label: "Orders" },
    { href: "/admin/users", label: "Users" },
    { href: "/admin/reviews", label: "Reviews" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F6] text-[#282C3F]">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#20242F] text-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link href="/admin" className="text-base font-extrabold tracking-[0.2em]">
              VELMORA <span className="text-[#B78B55]">ADMIN</span>
            </Link>
            <span className="rounded-sm bg-[#FF3F6C] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
              ADMIN
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:inline text-xs text-gray-300">
              {user.email}
            </span>
            <Link
              href="/admin/products/new"
              className="rounded-sm bg-[#FF3F6C] px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#e6335e] transition"
            >
              + Add Product
            </Link>
            <Link
              href="/"
              className="rounded-sm border border-white/25 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-white/10 transition"
            >
              Storefront &rarr;
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <aside className="lg:col-span-2">
            <div className="rounded-sm border border-[#EAEAEC] bg-white p-3 lg:sticky lg:top-24">
              <p className="px-3 pb-2 text-[10px] font-extrabold uppercase tracking-wider text-[#696B79]">
                Console
              </p>
              <nav className="flex flex-row flex-wrap gap-1 lg:flex-col">
                {navLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-sm px-3 py-2 text-xs font-bold uppercase tracking-wide text-[#282C3F] hover:bg-[#F5F5F6] hover:text-[#FF3F6C] transition"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>
          </aside>

          <main className="lg:col-span-10 min-w-0">{children}</main>
        </div>
      </div>
    </div>
  );
}
