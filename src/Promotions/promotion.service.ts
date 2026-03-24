import { eq, and, type SQL, desc, ilike } from "drizzle-orm";
import db from "../Drizzle/db";
import { PromotionsTable } from "../Drizzle/schema";

/* =============================
   CREATE PROMOTION
============================= */
export const createPromotionService = async ({
  title,
  imageURL,
  link,
  isActive = true,
}: {
  title: string;
  imageURL?: string;
  link?: string;
  isActive?: boolean;
}) => {
  const [created] = await db
    .insert(PromotionsTable)
    .values({
      title,
      imageURL,
      link,
      isActive,
    })
    .returning();

  return created;
};

/* =============================
   GET ALL PROMOTIONS
============================= */
export const getAllPromotionsService = async () => {
  return db
    .select()
    .from(PromotionsTable)
    .orderBy(desc(PromotionsTable.createdAt));
};

/* =============================
   GET ACTIVE PROMOTIONS
   (Used for hero/banner carousel)
============================= */
export const getActivePromotionsService = async () => {
  return db
    .select()
    .from(PromotionsTable)
    .where(eq(PromotionsTable.isActive, true))
    .orderBy(desc(PromotionsTable.createdAt));
};

/* =============================
   GET PROMOTION BY ID
============================= */
export const getPromotionByIdService = async (promoID: number) => {
  const [promotion] = await db
    .select()
    .from(PromotionsTable)
    .where(eq(PromotionsTable.promoID, promoID));

  return promotion ?? null;
};

/* =============================
   UPDATE PROMOTION
============================= */
export const updatePromotionService = async (
  promoID: number,
  updates: {
    title?: string;
    imageURL?: string;
    link?: string;
    isActive?: boolean;
  }
) => {
  return db
    .update(PromotionsTable)
    .set(updates)
    .where(eq(PromotionsTable.promoID, promoID));
};

/* =============================
   DELETE PROMOTION
============================= */
export const deletePromotionService = async (promoID: number) => {
  return db
    .delete(PromotionsTable)
    .where(eq(PromotionsTable.promoID, promoID));
};

/* =============================
   FILTER PROMOTIONS
============================= */
export const filterPromotionsService = async (filters: {
  title?: string;
  isActive?: boolean;
}) => {
  const conditions: SQL[] = [];

  if (filters.isActive !== undefined) {
    conditions.push(eq(PromotionsTable.isActive, filters.isActive));
  }

  if (filters.title && filters.title.trim() !== "") {
    conditions.push(ilike(PromotionsTable.title, `%${filters.title.trim()}%`));
  }

  return db
    .select()
    .from(PromotionsTable)
    .where(conditions.length ? and(...conditions) : undefined)
    .orderBy(desc(PromotionsTable.createdAt));
};