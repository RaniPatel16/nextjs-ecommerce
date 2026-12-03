import { NextResponse } from "next/server";
import { AuthError, requireUser } from "@/lib/auth-helpers";
import { getUserCart, saveUserCart } from "@/lib/services/cart.service";
import { updateCartSchema } from "@/lib/validations/cart.schema";

export async function GET() {
  try {
    const user = await requireUser();
    const items = await getUserCart(user.id);
    return NextResponse.json({ items }, { status: 200 });
  } catch (err) {
    if (err instanceof AuthError) {
      return NextResponse.json({ message: err.message }, { status: err.status });
    }
    return NextResponse.json({ message: "Failed to load cart" }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    const user = await requireUser();

    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ message: "Malformed JSON body" }, { status: 400 });
    }

    const parsed = updateCartSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          message: "Invalid cart payload",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const items = await saveUserCart(
      user.id,
      parsed.data.items,
      parsed.data.mode
    );
    return NextResponse.json({ items }, { status: 200 });
  } catch (err) {
    if (err instanceof AuthError) {
      return NextResponse.json({ message: err.message }, { status: err.status });
    }
    return NextResponse.json({ message: "Failed to update cart" }, { status: 500 });
  }
}
