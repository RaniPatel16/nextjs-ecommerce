import { createProductAction } from "@/actions/product.actions";
import { ProductForm } from "@/components/admin/ProductForm";

export default function AdminNewProductPage() {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-slate-900">Add New Product</h2>
      <ProductForm action={createProductAction} submitLabel="Create Product" />
    </div>
  );
}
