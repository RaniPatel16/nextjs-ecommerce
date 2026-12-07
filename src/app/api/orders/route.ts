import { NextResponse } from "next/server";
import { AuthError, requireUser } from "@/lib/auth-helpers";
import { getAdminOrders, getUserOrders } from "@/lib/services/order.service";

export async function GET(req: Request) {
  try {
    const user = await requireUser();
    const { searchParams } = new URL(req.url);

    if (user.role === "ADMIN" || user.role === "MANAGER") {
      const result = await getAdminOrders({
        status: searchParams.get("status") ?? "ALL",
        search: searchParams.get("search") ?? undefined,
        page: Number(searchParams.get("page") || 1),
        limit: Number(searchParams.get("limit") || 20),
      });
      return NextResponse.json(result, { status: 200 });
    }

    const orders = await getUserOrders(
      user.id,
      searchParams.get("status") ?? undefined
    );
    return NextResponse.json({ orders }, { status: 200 });
  } catch (err) {
    if (err instanceof AuthError) {
      return NextResponse.json({ message: err.message }, { status: err.status });
    }
    return NextResponse.json(
      { message: "Failed to load orders" },
      { status: 500 }
    );
  }
}
