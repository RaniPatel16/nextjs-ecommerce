import { notFound } from "next/navigation";
import { getProductById } from "@/lib/services/product.service";
import { updateProductAction } from "@/actions/product.actions";
import { ProductForm } from "@/components/admin/ProductForm";

export const dynamic = "force-dynamic";

export default async function AdminEditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProductById(id, true);
  if (!product) {
    notFound();
  }

  const boundUpdateAction = updateProductAction.bind(null, product._id);

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-slate-900">
        Edit Product: {product.name}
      </h2>
      <ProductForm
        initialProduct={product}
        action={boundUpdateAction}
        submitLabel="Save Changes"
      />
    </div>
  );
}
