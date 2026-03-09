import { eq, and, type SQL, desc, gte, lte } from "drizzle-orm";
import db from "../Drizzle/db";
import { SaleItemsTable } from "../Drizzle/schema";

/* =============================
   CREATE SALE ITEM
============================= */
export const createSaleItemService = async ({
  saleID,
  productID,
  quantity,
  buyingPrice,
  sellingPrice,
  profit,
}: {
  saleID: number;
  productID: number;
  quantity: number;
  buyingPrice: number;
  sellingPrice: number;
  profit: number;
}) => {
  const [created] = await db
    .insert(SaleItemsTable)
    .values({
      saleID,
      productID,
      quantity,
      buyingPrice: buyingPrice.toString(),
      sellingPrice: sellingPrice.toString(),
      profit: profit.toString(),
    })
    .returning();

  return created;
};

/* =============================
   GET ALL SALE ITEMS
============================= */
export const getAllSaleItemsService = async () => {
  return db
    .select()
    .from(SaleItemsTable)
    .orderBy(desc(SaleItemsTable.createdAt));
};

/* =============================
   GET SALE ITEM BY ID
============================= */
export const getSaleItemByIdService = async (saleItemID: number) => {
  const [item] = await db
    .select()
    .from(SaleItemsTable)
    .where(eq(SaleItemsTable.saleItemID, saleItemID));

  return item ?? null;
};

/* =============================
   UPDATE SALE ITEM
============================= */
export const updateSaleItemService = async (
  saleItemID: number,
  updates: {
    quantity?: number;
    buyingPrice?: number;
    sellingPrice?: number;
    profit?: number;
  }
) => {
  const formattedUpdates: any = { ...updates };

  if (updates.buyingPrice !== undefined) {
    formattedUpdates.buyingPrice = updates.buyingPrice.toString();
  }

  if (updates.sellingPrice !== undefined) {
    formattedUpdates.sellingPrice = updates.sellingPrice.toString();
  }

  if (updates.profit !== undefined) {
    formattedUpdates.profit = updates.profit.toString();
  }

  return db
    .update(SaleItemsTable)
    .set(formattedUpdates)
    .where(eq(SaleItemsTable.saleItemID, saleItemID));
};

/* =============================
   DELETE SALE ITEM
============================= */
export const deleteSaleItemService = async (saleItemID: number) => {
  return db
    .delete(SaleItemsTable)
    .where(eq(SaleItemsTable.saleItemID, saleItemID));
};

/* =============================
   FILTER SALE ITEMS
============================= */
export const filterSaleItemsService = async (filters: {
  saleID?: number;
  productID?: number;
  minQuantity?: number;
  maxQuantity?: number;
  minProfit?: number;
  maxProfit?: number;
}) => {
  const conditions: SQL[] = [];

  if (filters.saleID !== undefined) {
    conditions.push(eq(SaleItemsTable.saleID, filters.saleID));
  }

  if (filters.productID !== undefined) {
    conditions.push(eq(SaleItemsTable.productID, filters.productID));
  }

  if (filters.minQuantity !== undefined) {
    conditions.push(gte(SaleItemsTable.quantity, filters.minQuantity));
  }

  if (filters.maxQuantity !== undefined) {
    conditions.push(lte(SaleItemsTable.quantity, filters.maxQuantity));
  }

  if (filters.minProfit !== undefined) {
    conditions.push(gte(SaleItemsTable.profit, filters.minProfit.toString()));
  }

  if (filters.maxProfit !== undefined) {
    conditions.push(lte(SaleItemsTable.profit, filters.maxProfit.toString()));
  }

  return db
    .select()
    .from(SaleItemsTable)
    .where(conditions.length ? and(...conditions) : undefined)
    .orderBy(desc(SaleItemsTable.createdAt));
};