// src/Payments/payments.service.ts
import { eq, and, type SQL, desc, gte, lte, ilike } from "drizzle-orm";
import db from "../Drizzle/db";
import { PaymentsTable } from "../Drizzle/schema";

/* =============================
   CREATE PAYMENT
============================= */
export const createPaymentService = async ({
  saleID,
  merchantRequestID,
  checkoutRequestID,
  mpesaReceiptNumber,
  phoneNumber,
  status,
  amount,
}: {
  saleID: number;
  merchantRequestID?: string;
  checkoutRequestID?: string;
  mpesaReceiptNumber?: string;
  phoneNumber: string;
  status: "pending" | "paid" | "failed";
  amount: number;
}) => {
  const [created] = await db
    .insert(PaymentsTable)
    .values({
      saleID,
      merchantRequestID,
      checkoutRequestID,
      mpesaReceiptNumber,
      phoneNumber,
      status,
      amount: amount.toString(),
    })
    .returning();

  return created;
};

/* =============================
   GET ALL PAYMENTS
============================= */
export const getAllPaymentsService = async () => {
  return db
    .select()
    .from(PaymentsTable)
    .orderBy(desc(PaymentsTable.createdAt));
};

/* =============================
   GET PAYMENT BY ID
============================= */
export const getPaymentByIdService = async (paymentID: number) => {
  const [payment] = await db
    .select()
    .from(PaymentsTable)
    .where(eq(PaymentsTable.paymentID, paymentID));

  return payment ?? null;
};

/* =============================
   UPDATE PAYMENT
============================= */
export const updatePaymentService = async (
  paymentID: number,
  updates: {
    merchantRequestID?: string;
    checkoutRequestID?: string;
    mpesaReceiptNumber?: string;
    phoneNumber?: string;
    status?: "pending" | "paid" | "failed";
    amount?: number;
  }
) => {
  const formattedUpdates: any = { ...updates };

  if (updates.amount !== undefined) {
    formattedUpdates.amount = updates.amount.toString();
  }

  return db
    .update(PaymentsTable)
    .set(formattedUpdates)
    .where(eq(PaymentsTable.paymentID, paymentID));
};

/* =============================
   DELETE PAYMENT
============================= */
export const deletePaymentService = async (paymentID: number) => {
  return db
    .delete(PaymentsTable)
    .where(eq(PaymentsTable.paymentID, paymentID));
};

/* =============================
   FILTER PAYMENTS
============================= */
export const filterPaymentsService = async (filters: {
  saleID?: number;
  phoneNumber?: string;
  status?: "pending" | "paid" | "failed";
  minAmount?: number;
  maxAmount?: number;
}) => {
  const conditions: SQL[] = [];

  if (filters.saleID !== undefined) {
    conditions.push(eq(PaymentsTable.saleID, filters.saleID));
  }

  if (filters.phoneNumber && filters.phoneNumber.trim() !== "") {
    conditions.push(ilike(PaymentsTable.phoneNumber, `%${filters.phoneNumber.trim()}%`));
  }

  if (filters.status) {
    conditions.push(eq(PaymentsTable.status, filters.status));
  }

  if (filters.minAmount !== undefined) {
    conditions.push(gte(PaymentsTable.amount, filters.minAmount.toString()));
  }

  if (filters.maxAmount !== undefined) {
    conditions.push(lte(PaymentsTable.amount, filters.maxAmount.toString()));
  }

  return db
    .select()
    .from(PaymentsTable)
    .where(conditions.length ? and(...conditions) : undefined)
    .orderBy(desc(PaymentsTable.createdAt));
};