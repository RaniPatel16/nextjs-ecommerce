import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth-helpers";
import { getUserCart } from "@/lib/services/cart.service";
import { CheckoutForm } from "@/components/orders/CheckoutForm";

export const dynamic = "force-dynamic";

export default async function CheckoutPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login?callbackUrl=/checkout");
  }

  if (user.role !== "USER") {
    return (
      <div className="rounded-2xl border border-indigo-200 bg-white p-8 text-center space-y-4">
        <h1 className="text-2xl font-bold text-indigo-950">
          Customer Account Required for Checkout
        </h1>
        <p className="text-sm text-stone-600 max-w-md mx-auto">
          You are currently signed in with a <strong>{user.role}</strong> staff
          account. Only Customer (<strong>USER</strong>) accounts can place
          orders.
        </p>
        <div className="flex justify-center gap-3 pt-2">
          <Link
            href="/admin"
            className="rounded-full bg-indigo-950 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-900"
          >
            Go to Operations Console
          </Link>
          <Link
            href="/products"
            className="rounded-full border border-stone-300 px-5 py-2.5 text-sm font-semibold text-stone-700 hover:bg-stone-50"
          >
            Back to Storefront
          </Link>
        </div>
      </div>
    );
  }

  const cartItems = await getUserCart(user.id);

  return <CheckoutForm initialItems={cartItems} defaultName={user.name} />;
}
