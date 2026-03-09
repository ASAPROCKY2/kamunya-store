import { eq, and, type SQL, desc, gte, lte, ilike } from "drizzle-orm";
import db from "../Drizzle/db";
import { ProductsTable } from "../Drizzle/schema";

/* =============================
   CREATE PRODUCT
============================= */
export const createProductService = async ({
  name,
  category,
  sku,
  buyingPrice,
  sellingPrice,
  stockQuantity = 0,
  reorderLevel = 0,
  imageURL,
  isActive = true,
}: {
  name: string;
  category?: string;
  sku: string;
  buyingPrice: number;
  sellingPrice: number;
  stockQuantity?: number;
  reorderLevel?: number;
  imageURL?: string;
  isActive?: boolean;
}) => {
  const [created] = await db
    .insert(ProductsTable)
    .values({
      name,
      category,
      sku,
      buyingPrice: buyingPrice.toString(),
      sellingPrice: sellingPrice.toString(),
      stockQuantity,
      reorderLevel,
      imageURL,
      isActive,
    })
    .returning();

  return created;
};

/* =============================
   GET ALL PRODUCTS
============================= */
export const getAllProductsService = async () => {
  return db
    .select()
    .from(ProductsTable)
    .orderBy(desc(ProductsTable.createdAt));
};

/* =============================
   GET PRODUCT BY ID
============================= */
export const getProductByIdService = async (productID: number) => {
  const [product] = await db
    .select()
    .from(ProductsTable)
    .where(eq(ProductsTable.productID, productID));

  return product ?? null;
};

/* =============================
   GET PRODUCT BY SKU
============================= */
export const getProductBySkuService = async (sku: string) => {
  const [product] = await db
    .select()
    .from(ProductsTable)
    .where(eq(ProductsTable.sku, sku));

  return product ?? null;
};

/* =============================
   UPDATE PRODUCT
============================= */
export const updateProductService = async (
  productID: number,
  updates: {
    name?: string;
    category?: string;
    sku?: string;
    buyingPrice?: number;
    sellingPrice?: number;
    stockQuantity?: number;
    reorderLevel?: number;
    imageURL?: string;
    isActive?: boolean;
  }
) => {
  const formattedUpdates: any = { ...updates };

  if (updates.buyingPrice !== undefined) {
    formattedUpdates.buyingPrice = updates.buyingPrice.toString();
  }

  if (updates.sellingPrice !== undefined) {
    formattedUpdates.sellingPrice = updates.sellingPrice.toString();
  }

  return db
    .update(ProductsTable)
    .set(formattedUpdates)
    .where(eq(ProductsTable.productID, productID));
};

/* =============================
   DELETE PRODUCT
============================= */
export const deleteProductService = async (productID: number) => {
  return db
    .delete(ProductsTable)
    .where(eq(ProductsTable.productID, productID));
};

/* =============================
   FILTER PRODUCTS
============================= */
export const filterProductsService = async (filters: {
  minPrice?: number;
  maxPrice?: number;
  category?: string;
  name?: string;
  isActive?: boolean;
}) => {
  const conditions: SQL[] = [];

  if (filters.minPrice !== undefined) {
    conditions.push(
      gte(ProductsTable.sellingPrice, filters.minPrice.toString())
    );
  }

  if (filters.maxPrice !== undefined) {
    conditions.push(
      lte(ProductsTable.sellingPrice, filters.maxPrice.toString())
    );
  }

  if (filters.category) {
    conditions.push(eq(ProductsTable.category, filters.category));
  }

  if (filters.isActive !== undefined) {
    conditions.push(eq(ProductsTable.isActive, filters.isActive));
  }

  if (filters.name && filters.name.trim() !== "") {
    conditions.push(ilike(ProductsTable.name, `%${filters.name.trim()}%`));
  }

  return db
    .select()
    .from(ProductsTable)
    .where(conditions.length ? and(...conditions) : undefined)
    .orderBy(desc(ProductsTable.createdAt));
};