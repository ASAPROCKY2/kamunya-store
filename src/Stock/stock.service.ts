// src/StockMovements/stockMovements.service.ts
import { eq, and, type SQL, desc } from "drizzle-orm";
import db from "../Drizzle/db";
import { StockMovementsTable } from "../Drizzle/schema";

/* =============================
   CREATE STOCK MOVEMENT
============================= */
export const createStockMovementService = async ({
  productID,
  type,
  quantity,
  referenceID,
}: {
  productID: number;
  type: "purchase" | "sale" | "adjustment" | "return";
  quantity: number;
  referenceID?: number;
}) => {
  const [created] = await db
    .insert(StockMovementsTable)
    .values({
      productID,
      type,
      quantity,
      referenceID,
    })
    .returning();

  return created;
};

/* =============================
   GET ALL STOCK MOVEMENTS
============================= */
export const getAllStockMovementsService = async () => {
  return db
    .select()
    .from(StockMovementsTable)
    .orderBy(desc(StockMovementsTable.createdAt));
};

/* =============================
   GET STOCK MOVEMENT BY ID
============================= */
export const getStockMovementByIdService = async (movementID: number) => {
  const [movement] = await db
    .select()
    .from(StockMovementsTable)
    .where(eq(StockMovementsTable.movementID, movementID));

  return movement ?? null;
};

/* =============================
   UPDATE STOCK MOVEMENT
============================= */
export const updateStockMovementService = async (
  movementID: number,
  updates: {
    productID?: number;
    type?: "purchase" | "sale" | "adjustment" | "return";
    quantity?: number;
    referenceID?: number;
  }
) => {
  return db
    .update(StockMovementsTable)
    .set(updates)
    .where(eq(StockMovementsTable.movementID, movementID));
};

/* =============================
   DELETE STOCK MOVEMENT
============================= */
export const deleteStockMovementService = async (movementID: number) => {
  return db
    .delete(StockMovementsTable)
    .where(eq(StockMovementsTable.movementID, movementID));
};

/* =============================
   FILTER STOCK MOVEMENTS
============================= */
export const filterStockMovementsService = async (filters: {
  productID?: number;
  type?: "purchase" | "sale" | "adjustment" | "return";
  referenceID?: number;
}) => {
  const conditions: SQL[] = [];

  if (filters.productID !== undefined) {
    conditions.push(eq(StockMovementsTable.productID, filters.productID));
  }

  if (filters.type) {
    conditions.push(eq(StockMovementsTable.type, filters.type));
  }

  if (filters.referenceID !== undefined) {
    conditions.push(eq(StockMovementsTable.referenceID, filters.referenceID));
  }

  return db
    .select()
    .from(StockMovementsTable)
    .where(conditions.length ? and(...conditions) : undefined)
    .orderBy(desc(StockMovementsTable.createdAt));
};