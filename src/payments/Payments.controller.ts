// src/Payments/payments.controller.ts
import { Request, Response } from "express";
import {
  createPaymentService,
  getAllPaymentsService,
  getPaymentByIdService,
  updatePaymentService,
  deletePaymentService,
  filterPaymentsService,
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

    if (!saleID || !phoneNumber || status === undefined || amount === undefined) {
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

    if (isNaN(paymentID)) {
      return res.status(400).json({ message: "Invalid payment ID" });
    }

    const payment = await getPaymentByIdService(paymentID);

    if (!payment) {
      return res.status(404).json({ message: "Payment not found" });
    }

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

    if (isNaN(paymentID)) {
      return res.status(400).json({ message: "Invalid payment ID" });
    }

    const existing = await getPaymentByIdService(paymentID);

    if (!existing) {
      return res.status(404).json({ message: "Payment not found" });
    }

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

    if (isNaN(paymentID)) {
      return res.status(400).json({ message: "Invalid payment ID" });
    }

    const existing = await getPaymentByIdService(paymentID);

    if (!existing) {
      return res.status(404).json({ message: "Payment not found" });
    }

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
    const saleIDParam = Array.isArray(req.query.saleID)
      ? req.query.saleID[0]
      : req.query.saleID;
    const phoneParam = Array.isArray(req.query.phoneNumber)
      ? req.query.phoneNumber[0]
      : req.query.phoneNumber;
    const statusParam = Array.isArray(req.query.status)
      ? req.query.status[0]
      : req.query.status;
    const minAmountParam = Array.isArray(req.query.minAmount)
      ? req.query.minAmount[0]
      : req.query.minAmount;
    const maxAmountParam = Array.isArray(req.query.maxAmount)
      ? req.query.maxAmount[0]
      : req.query.maxAmount;

    const saleID = saleIDParam ? Number(saleIDParam) : undefined;
    const minAmount = minAmountParam ? Number(minAmountParam) : undefined;
    const maxAmount = maxAmountParam ? Number(maxAmountParam) : undefined;

    const payments = await filterPaymentsService({
      saleID,
      phoneNumber: phoneParam ? String(phoneParam) : undefined,
      status: statusParam as "pending" | "paid" | "failed" | undefined,
      minAmount,
      maxAmount,
    });

    res.status(200).json({ data: payments });
  } catch (error: any) {
    console.error("filterPaymentsController:", error);
    res.status(500).json({ error: error.message });
  }
};