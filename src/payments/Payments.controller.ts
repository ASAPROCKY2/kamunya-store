// src/Payments/payments.controller.ts
import { Request, Response } from "express";
import {
  createPaymentService,
  getAllPaymentsService,
  getPaymentByIdService,
  updatePaymentService,
  deletePaymentService,
  filterPaymentsService,
  initiateMpesaPayment, // new STK push service
} from "./Payments.service";

/* =====================================================
   CREATE PAYMENT
===================================================== */
export const createPaymentController = async (req: Request, res: Response) => {
  try {
    const {
      saleID,
      merchantRequestID,
      checkoutRequestID,
      mpesaReceiptNumber,
      phoneNumber,
      status,
      amount,
    } = req.body;

    if (!saleID || !phoneNumber || !status || amount === undefined) {
      return res.status(400).json({
        message: "saleID, phoneNumber, status, and amount are required.",
      });
    }

    const created = await createPaymentService({
      saleID,
      merchantRequestID,
      checkoutRequestID,
      mpesaReceiptNumber,
      phoneNumber,
      status,
      amount,
    });

    res.status(201).json({
      message: "Payment created successfully",
      data: created,
    });
  } catch (error: any) {
    console.error("createPaymentController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   GET ALL PAYMENTS
===================================================== */
export const getAllPaymentsController = async (_req: Request, res: Response) => {
  try {
    const payments = await getAllPaymentsService();
    res.status(200).json({ data: payments });
  } catch (error: any) {
    console.error("getAllPaymentsController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   GET PAYMENT BY ID
===================================================== */
export const getPaymentByIdController = async (req: Request, res: Response) => {
  try {
    const paymentID = Number(req.params.id);
    if (isNaN(paymentID)) return res.status(400).json({ message: "Invalid payment ID" });

    const payment = await getPaymentByIdService(paymentID);
    if (!payment) return res.status(404).json({ message: "Payment not found" });

    res.status(200).json({ data: payment });
  } catch (error: any) {
    console.error("getPaymentByIdController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   UPDATE PAYMENT
===================================================== */
export const updatePaymentController = async (req: Request, res: Response) => {
  try {
    const paymentID = Number(req.params.id);
    if (isNaN(paymentID)) return res.status(400).json({ message: "Invalid payment ID" });

    const existing = await getPaymentByIdService(paymentID);
    if (!existing) return res.status(404).json({ message: "Payment not found" });

    await updatePaymentService(paymentID, req.body);
    res.status(200).json({ message: "Payment updated successfully" });
  } catch (error: any) {
    console.error("updatePaymentController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   DELETE PAYMENT
===================================================== */
export const deletePaymentController = async (req: Request, res: Response) => {
  try {
    const paymentID = Number(req.params.id);
    if (isNaN(paymentID)) return res.status(400).json({ message: "Invalid payment ID" });

    const existing = await getPaymentByIdService(paymentID);
    if (!existing) return res.status(404).json({ message: "Payment not found" });

    await deletePaymentService(paymentID);
    res.status(200).json({ message: "Payment deleted successfully" });
  } catch (error: any) {
    console.error("deletePaymentController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   FILTER PAYMENTS
===================================================== */
export const filterPaymentsController = async (req: Request, res: Response) => {
  try {
    const saleID = req.query.saleID ? Number(req.query.saleID) : undefined;
    const phoneNumber = req.query.phoneNumber ? String(req.query.phoneNumber) : undefined;
    const status = req.query.status as "pending" | "paid" | "failed" | undefined;
    const minAmount = req.query.minAmount ? Number(req.query.minAmount) : undefined;
    const maxAmount = req.query.maxAmount ? Number(req.query.maxAmount) : undefined;

    const payments = await filterPaymentsService({ saleID, phoneNumber, status, minAmount, maxAmount });
    res.status(200).json({ data: payments });
  } catch (error: any) {
    console.error("filterPaymentsController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   INITIATE M-PESA PAYMENT (STK PUSH)
===================================================== */
export const initiateMpesaPaymentController = async (req: Request, res: Response) => {
  try {
    const { phoneNumber, amount, saleID } = req.body;

    if (!phoneNumber || amount === undefined || !saleID) {
      return res.status(400).json({
        message: "phoneNumber, amount, and saleID are required.",
      });
    }

    const stkResponse = await initiateMpesaPayment(phoneNumber, amount, saleID);

    res.status(200).json({
      message: "STK Push initiated successfully",
      data: stkResponse,
    });
  } catch (error: any) {
    console.error("initiateMpesaPaymentController:", error);
    res.status(500).json({ error: error.message });
  }
};''