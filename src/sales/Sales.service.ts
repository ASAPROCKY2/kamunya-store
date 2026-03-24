// src/Sales/sales.service.ts

import { eq, and, type SQL, desc, gte, lte } from "drizzle-orm";
import db from "../Drizzle/db";
import { SalesTable, ProductsTable, StockMovementsTable } from "../Drizzle/schema";

/* =============================
   CREATE SALE
============================= */

export const createSaleService = async ({
  customerID,
  saleType,
  paymentStatus,
  saleStatus,
  deliveryRequired = false,
  totalAmount,
  items,
}: {
  customerID?: number;
  saleType: "pos" | "online";
  paymentStatus: "pending" | "paid" | "failed";
  saleStatus: "completed" | "cancelled";
  deliveryRequired?: boolean;
  totalAmount: number;
  items: {
    productID: number;
    quantity: number;
  }[];
}) => {

  return await db.transaction(async (tx) => {

    /* 1️⃣ Create Sale Record */

    const [sale] = await tx
      .insert(SalesTable)
      .values({
        customerID,
        saleType,
        paymentStatus,
        saleStatus,
        deliveryRequired,
        totalAmount: totalAmount.toString(),
      })
      .returning();

    /* 2️⃣ Process Each Product */

    for (const item of items) {

      const [product] = await tx
        .select()
        .from(ProductsTable)
        .where(eq(ProductsTable.productID, item.productID));

      if (!product) {
        throw new Error(`Product ${item.productID} not found`);
      }

      /* 3️⃣ Check Stock */

      if (product.stockQuantity < item.quantity) {
        throw new Error(
          `Insufficient stock for product ${product.name}`
        );
      }

      /* 4️⃣ Reduce Stock */

      await tx
        .update(ProductsTable)
        .set({
          stockQuantity: product.stockQuantity - item.quantity,
        })
        .where(eq(ProductsTable.productID, item.productID));

      /* 5️⃣ Log Stock Movement */

      await tx.insert(StockMovementsTable).values({
        productID: item.productID,
        type: "sale",
        quantity: item.quantity,
        referenceID: sale.saleID,
      });

    }

    return sale;

  });

};

/* =============================
   GET ALL SALES
============================= */

export const getAllSalesService = async () => {
  return db
    .select()
    .from(SalesTable)
    .orderBy(desc(SalesTable.createdAt));
};

/* =============================
   GET SALE BY ID
============================= */

export const getSaleByIdService = async (saleID: number) => {
  const [sale] = await db
    .select()
    .from(SalesTable)
    .where(eq(SalesTable.saleID, saleID));

  return sale ?? null;
};

/* =============================
   UPDATE SALE
============================= */

export const updateSaleService = async (
  saleID: number,
  updates: {
    customerID?: number;
    saleType?: "pos" | "online";
    paymentStatus?: "pending" | "paid" | "failed";
    saleStatus?: "completed" | "cancelled";
    deliveryRequired?: boolean;
    totalAmount?: number;
  }
) => {

  const formattedUpdates: any = { ...updates };

  if (updates.totalAmount !== undefined) {
    formattedUpdates.totalAmount = updates.totalAmount.toString();
  }

  return db
    .update(SalesTable)
    .set(formattedUpdates)
    .where(eq(SalesTable.saleID, saleID));

};

/* =============================
   DELETE SALE
============================= */

export const deleteSaleService = async (saleID: number) => {

  return db
    .delete(SalesTable)
    .where(eq(SalesTable.saleID, saleID));

};

/* =============================
   FILTER SALES
============================= */

export const filterSalesService = async (filters: {
  customerID?: number;
  saleType?: "pos" | "online";
  paymentStatus?: "pending" | "paid" | "failed";
  saleStatus?: "completed" | "cancelled";
  minTotal?: number;
  maxTotal?: number;
}) => {

  const conditions: SQL[] = [];

  if (filters.customerID !== undefined) {
    conditions.push(eq(SalesTable.customerID, filters.customerID));
  }

  if (filters.saleType) {
    conditions.push(eq(SalesTable.saleType, filters.saleType));
  }

  if (filters.paymentStatus) {
    conditions.push(eq(SalesTable.paymentStatus, filters.paymentStatus));
  }

  if (filters.saleStatus) {
    conditions.push(eq(SalesTable.saleStatus, filters.saleStatus));
  }

  if (filters.minTotal !== undefined) {
    conditions.push(
      gte(SalesTable.totalAmount, filters.minTotal.toString())
    );
  }

  if (filters.maxTotal !== undefined) {
    conditions.push(
      lte(SalesTable.totalAmount, filters.maxTotal.toString())
    );
  }

  return db
    .select()
    .from(SalesTable)
    .where(conditions.length ? and(...conditions) : undefined)
    .orderBy(desc(SalesTable.createdAt));

};