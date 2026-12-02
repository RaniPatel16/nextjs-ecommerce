import mongoose from "mongoose";
import { connectToDatabase } from "@/lib/mongodb";
import { Product, type IProduct } from "@/models/Product";
import { Order } from "@/models/Order";
import type { ProductDTO } from "@/types";
import type { ProductInput } from "@/lib/validations/product.schema";

export interface ProductQueryFilters {
  search?: string;
  category?: string;
  subCategory?: string;
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  sort?: string;
  page?: number;
  limit?: number;
  includeInactive?: boolean;
}

function serializeProduct(doc: IProduct | Record<string, unknown>): ProductDTO {
  const p = doc as Record<string, unknown>;
  return {
    _id: String(p._id),
    name: String(p.name ?? ""),
    description: String(p.description ?? ""),
    price: Number(p.price ?? 0),
    stock: Number(p.stock ?? 0),
    category: String(p.category ?? ""),
    subCategory: String(p.subCategory ?? ""),
    brand: String(p.brand ?? ""),
    images: Array.isArray(p.images) ? p.images.map(String) : [],
    variants: Array.isArray(p.variants) ? p.variants.map(String) : ["Standard"],
    rating: Number(p.rating ?? 0),
    numReviews: Number(p.numReviews ?? 0),
    isActive: Boolean(p.isActive ?? true),
    createdAt: p.createdAt ? new Date(String(p.createdAt)).toISOString() : undefined,
  };
}

export async function getProducts(filters: ProductQueryFilters = {}) {
  await connectToDatabase();

  const page = Math.max(1, Number(filters.page) || 1);
  const limit = Math.min(50, Math.max(1, Number(filters.limit) || 9));
  const skip = (page - 1) * limit;

  const query: Record<string, unknown> = {};
  if (!filters.includeInactive) {
    query.isActive = true;
  }

  if (filters.category) {
    query.category = filters.category.toLowerCase();
  }
  if (filters.subCategory) {
    query.subCategory = filters.subCategory.toLowerCase();
  }
  if (filters.brand) {
    query.brand = filters.brand;
  }

  if (filters.minPrice !== undefined || filters.maxPrice !== undefined) {
    const priceQuery: Record<string, number> = {};
    if (filters.minPrice !== undefined && !Number.isNaN(filters.minPrice)) {
      priceQuery.$gte = filters.minPrice;
    }
    if (filters.maxPrice !== undefined && !Number.isNaN(filters.maxPrice)) {
      priceQuery.$lte = filters.maxPrice;
    }
    if (Object.keys(priceQuery).length > 0) {
      query.price = priceQuery;
    }
  }

  if (filters.search?.trim()) {
    const regex = new RegExp(filters.search.trim(), "i");
    query.$or = [{ name: regex }, { description: regex }, { brand: regex }];
  }

  let sortOption: Record<string, 1 | -1> = { createdAt: -1 };
  if (filters.sort === "price_asc") sortOption = { price: 1 };
  else if (filters.sort === "price_desc") sortOption = { price: -1 };
  else if (filters.sort === "rating") sortOption = { rating: -1, numReviews: -1 };

  const [docs, total] = await Promise.all([
    Product.find(query).sort(sortOption).skip(skip).limit(limit).lean(),
    Product.countDocuments(query),
  ]);

  return {
    products: docs.map(serializeProduct),
    total,
    page,
    totalPages: Math.max(1, Math.ceil(total / limit)),
  };
}

export async function getFilterOptions() {
  try {
    await connectToDatabase();
    const docs = await Product.find({ isActive: true })
      .select("category subCategory brand")
      .lean();

    const categoryMap = new Map<string, Set<string>>();
    const brandSet = new Set<string>();

    for (const d of docs) {
      if (!categoryMap.has(d.category)) {
        categoryMap.set(d.category, new Set());
      }
      categoryMap.get(d.category)!.add(d.subCategory);
      if (d.brand) brandSet.add(d.brand);
    }

    const categories = Array.from(categoryMap.entries()).map(([name, subs]) => ({
      name,
      subCategories: Array.from(subs).sort(),
    }));

    return {
      categories: categories.sort((a, b) => a.name.localeCompare(b.name)),
      brands: Array.from(brandSet).sort(),
    };
  } catch {
    return { categories: [], brands: [] };
  }
}

export async function getProductById(id: string, includeInactive = false) {
  if (!mongoose.isValidObjectId(id)) return null;
  await connectToDatabase();
  const query: Record<string, unknown> = { _id: id };
  if (!includeInactive) query.isActive = true;

  const doc = await Product.findOne(query).lean();
  return doc ? serializeProduct(doc) : null;
}

export async function getRelatedProducts(
  productId: string,
  category: string,
  limit = 4
) {
  await connectToDatabase();
  const docs = await Product.find({
    _id: { $ne: productId },
    category: category.toLowerCase(),
    isActive: true,
  })
    .limit(limit)
    .lean();

  return docs.map(serializeProduct);
}

export async function getHomeProducts() {
  try {
    await connectToDatabase();
    const [featured, newArrivals] = await Promise.all([
      Product.find({ isActive: true })
        .sort({ rating: -1, numReviews: -1 })
        .limit(4)
        .lean(),
      Product.find({ isActive: true }).sort({ createdAt: -1 }).limit(4).lean(),
    ]);

    return {
      featured: featured.map(serializeProduct),
      newArrivals: newArrivals.map(serializeProduct),
    };
  } catch {
    return { featured: [], newArrivals: [] };
  }
}

export async function getStaticProductIds(limit = 20): Promise<string[]> {
  try {
    await connectToDatabase();
    const docs = await Product.find({ isActive: true })
      .select("_id")
      .limit(limit)
      .lean();
    return docs.map((d) => String(d._id));
  } catch {
    return [];
  }
}

export async function createProduct(input: ProductInput): Promise<ProductDTO> {
  await connectToDatabase();
  const created = await Product.create({
    ...input,
    rating: 0,
    numReviews: 0,
  });
  return serializeProduct(created.toObject());
}

export async function updateProduct(
  id: string,
  input: Partial<ProductInput>
): Promise<ProductDTO | null> {
  if (!mongoose.isValidObjectId(id)) return null;
  await connectToDatabase();
  const updated = await Product.findByIdAndUpdate(id, input, {
    new: true,
    runValidators: true,
  }).lean();
  return updated ? serializeProduct(updated) : null;
}

export async function deleteOrArchiveProduct(id: string) {
  if (!mongoose.isValidObjectId(id)) return { found: false, softDeleted: false };
  await connectToDatabase();

  const existing = await Product.findById(id);
  if (!existing) return { found: false, softDeleted: false };

  const usedInOrder = await Order.exists({ "items.product": id });
  if (usedInOrder) {
    existing.isActive = false;
    await existing.save();
    return { found: true, softDeleted: true };
  }

  await Product.findByIdAndDelete(id);
  return { found: true, softDeleted: false };
}
