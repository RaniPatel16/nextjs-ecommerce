import { NextResponse } from "next/server";
import { getProductReviews } from "@/lib/services/review.service";

export async function GET(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const reviews = await getProductReviews(id);
    return NextResponse.json({ reviews }, { status: 200 });
  } catch {
    return NextResponse.json(
      { message: "Failed to fetch reviews" },
      { status: 500 }
    );
  }
}
