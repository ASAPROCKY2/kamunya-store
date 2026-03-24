// src/Payments/payments.service.ts
import { eq, and, type SQL, desc, gte, lte, ilike } from "drizzle-orm";
import db from "../Drizzle/db";
import { PaymentsTable } from "../Drizzle/schema";
import axios from "axios";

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

/* =============================
   M-PESA STK PUSH
============================= */
export const initiateMpesaPayment = async (
  phoneNumber: string,
  amount: number,
  saleID: number
) => {
  try {
    const shortCode = process.env.SANDBOX_SHORTCODE!;
    const passkey = process.env.PASSKEY!;
    const consumerKey = process.env.CONSUMER_KEY!;
    const consumerSecret = process.env.CONSUMER_SECRET!;

    // Timestamp & Password
    const now = new Date();
    const timestamp = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(
      now.getDate()
    ).padStart(2, "0")}${String(now.getHours()).padStart(2, "0")}${String(
      now.getMinutes()
    ).padStart(2, "0")}${String(now.getSeconds()).padStart(2, "0")}`;

    const password = Buffer.from(shortCode + passkey + timestamp).toString("base64");

    // Get Access Token
    const authResponse = await axios.get(
      "https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials",
      {
        headers: {
          Authorization: `Basic ${Buffer.from(`${consumerKey}:${consumerSecret}`).toString("base64")}`,
        },
      }
    );

    const token = authResponse.data.access_token;

    // Initiate STK Push
    const stkResponse = await axios.post(
      "https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest",
      {
        BusinessShortCode: shortCode,
        Password: password,
        Timestamp: timestamp,
        TransactionType: "CustomerPayBillOnline",
        Amount: amount,
        PartyA: phoneNumber,
        PartyB: shortCode,
        PhoneNumber: phoneNumber,
        CallBackURL: `https://your-domain.com/api/payments/stkpush-callback/${saleID}`, // Update with your real URL later
        AccountReference: saleID.toString(),
        TransactionDesc: `Payment for sale ${saleID}`,
      },
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    // Save payment as pending in DB
    await createPaymentService({
      saleID,
      merchantRequestID: stkResponse.data.MerchantRequestID,
      checkoutRequestID: stkResponse.data.CheckoutRequestID,
      phoneNumber,
      status: "pending",
      amount,
    });

    return stkResponse.data;
  } catch (error: any) {
    console.error("STK Push Error:", error.response?.data || error.message || error);
    throw error;
  }
};