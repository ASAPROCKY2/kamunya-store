import { eq, and, type SQL, desc, ilike } from "drizzle-orm";
import db from "../Drizzle/db";
import { CategoriesTable } from "../Drizzle/schema";

/* =============================
   CREATE CATEGORY
============================= */
export const createCategoryService = async ({
  name,
  imageURL,
  isActive = true,
}: {
  name: string;
  imageURL?: string;
  isActive?: boolean;
}) => {
  const [created] = await db
    .insert(CategoriesTable)
    .values({
      name,
      imageURL,
      isActive,
    })
    .returning();

  return created;
};

/* =============================
   GET ALL CATEGORIES
============================= */
export const getAllCategoriesService = async () => {
  return db
    .select()
    .from(CategoriesTable)
    .orderBy(desc(CategoriesTable.createdAt));
};

/* =============================
   GET ACTIVE CATEGORIES
   (Used for landing page menu)
============================= */
export const getActiveCategoriesService = async () => {
  return db
    .select()
    .from(CategoriesTable)
    .where(eq(CategoriesTable.isActive, true))
    .orderBy(desc(CategoriesTable.createdAt));
};

/* =============================
   GET CATEGORY BY ID
============================= */
export const getCategoryByIdService = async (categoryID: number) => {
  const [category] = await db
    .select()
    .from(CategoriesTable)
    .where(eq(CategoriesTable.categoryID, categoryID));

  return category ?? null;
};

/* =============================
   UPDATE CATEGORY
============================= */
export const updateCategoryService = async (
  categoryID: number,
  updates: {
    name?: string;
    imageURL?: string;
    isActive?: boolean;
  }
) => {
  return db
    .update(CategoriesTable)
    .set(updates)
    .where(eq(CategoriesTable.categoryID, categoryID));
};

/* =============================
   DELETE CATEGORY
============================= */
export const deleteCategoryService = async (categoryID: number) => {
  return db
    .delete(CategoriesTable)
    .where(eq(CategoriesTable.categoryID, categoryID));
};

/* =============================
   FILTER CATEGORIES
============================= */
export const filterCategoriesService = async (filters: {
  name?: string;
  isActive?: boolean;
}) => {
  const conditions: SQL[] = [];

  if (filters.isActive !== undefined) {
    conditions.push(eq(CategoriesTable.isActive, filters.isActive));
  }

  if (filters.name && filters.name.trim() !== "") {
    conditions.push(ilike(CategoriesTable.name, `%${filters.name.trim()}%`));
  }

  return db
    .select()
    .from(CategoriesTable)
    .where(conditions.length ? and(...conditions) : undefined)
    .orderBy(desc(CategoriesTable.createdAt));
};