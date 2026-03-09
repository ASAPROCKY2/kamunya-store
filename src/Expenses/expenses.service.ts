// src/Expenses/expenses.service.ts
import { eq, and, type SQL, desc, ilike, sql } from "drizzle-orm";
import db from "../Drizzle/db";
import { ExpensesTable } from "../Drizzle/schema";

/* =============================
   CREATE EXPENSE
============================= */
export const createExpenseService = async ({
  description,
  amount,
  category,
  incurredAt,
}: {
  description: string;
  amount: number;
  category?: string;
  incurredAt?: Date;
}) => {
  const [created] = await db
    .insert(ExpensesTable)
    .values({
      description,
      amount: amount.toString(), // must store as string
      category,
      incurredAt,
    })
    .returning();

  return created;
};

/* =============================
   GET ALL EXPENSES
============================= */
export const getAllExpensesService = async () => {
  return db
    .select()
    .from(ExpensesTable)
    .orderBy(desc(ExpensesTable.createdAt));
};

/* =============================
   GET EXPENSE BY ID
============================= */
export const getExpenseByIdService = async (expenseID: number) => {
  const [expense] = await db
    .select()
    .from(ExpensesTable)
    .where(eq(ExpensesTable.expenseID, expenseID));

  return expense ?? null;
};

/* =============================
   UPDATE EXPENSE
============================= */
export const updateExpenseService = async (
  expenseID: number,
  updates: {
    description?: string;
    amount?: number;
    category?: string;
    incurredAt?: Date;
  }
) => {
  const formattedUpdates: any = { ...updates };

  if (updates.amount !== undefined) {
    formattedUpdates.amount = updates.amount.toString(); // store as string
  }

  return db
    .update(ExpensesTable)
    .set(formattedUpdates)
    .where(eq(ExpensesTable.expenseID, expenseID));
};

/* =============================
   DELETE EXPENSE
============================= */
export const deleteExpenseService = async (expenseID: number) => {
  return db
    .delete(ExpensesTable)
    .where(eq(ExpensesTable.expenseID, expenseID));
};

/* =============================
   FILTER EXPENSES
============================= */
export const filterExpensesService = async (filters: {
  description?: string;
  category?: string;
  minAmount?: number;
  maxAmount?: number;
}) => {
  const conditions: SQL[] = [];

  if (filters.description) {
    conditions.push(ilike(ExpensesTable.description, `%${filters.description}%`));
  }

  if (filters.category) {
    conditions.push(eq(ExpensesTable.category, filters.category));
  }

  if (filters.minAmount !== undefined) {
    // convert string column to numeric for comparison
    conditions.push(sql`${ExpensesTable.amount}::numeric >= ${filters.minAmount}`);
  }

  if (filters.maxAmount !== undefined) {
    conditions.push(sql`${ExpensesTable.amount}::numeric <= ${filters.maxAmount}`);
  }

  return db
    .select()
    .from(ExpensesTable)
    .where(conditions.length ? and(...conditions) : undefined)
    .orderBy(desc(ExpensesTable.createdAt));
};