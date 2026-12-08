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

  const cartItems = await getUserCart(user.id);

  return <CheckoutForm initialItems={cartItems} defaultName={user.name} />;
}
