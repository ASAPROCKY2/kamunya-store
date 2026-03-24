// src/Sales/sales.controller.ts

import { Request, Response } from "express";
import {
  createSaleService,
  getAllSalesService,
  getSaleByIdService,
  updateSaleService,
  deleteSaleService,
  filterSalesService,
} from "./Sales.service";

/* =====================================================
   CREATE SALE
===================================================== */
export const createSaleController = async (req: Request, res: Response) => {
  try {
    const {
      customerID,
      saleType,
      paymentStatus,
      saleStatus,
      deliveryRequired,
      totalAmount,
      items,
    } = req.body;

    /* Validate Required Fields */

    if (!saleType || !paymentStatus || !saleStatus || totalAmount === undefined) {
      return res.status(400).json({
        message:
          "saleType, paymentStatus, saleStatus, and totalAmount are required.",
      });
    }

    /* Validate Items */

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        message: "Sale must include at least one product item.",
      });
    }

    const created = await createSaleService({
      customerID,
      saleType,
      paymentStatus,
      saleStatus,
      deliveryRequired,
      totalAmount,
      items,
    });

    res.status(201).json({
      message: "Sale created successfully",
      data: created,
    });
  } catch (error: any) {
    console.error("createSaleController:", error);

    res.status(500).json({
      error: error.message,
    });
  }
};

/* =====================================================
   GET ALL SALES
===================================================== */
export const getAllSalesController = async (_req: Request, res: Response) => {
  try {
    const sales = await getAllSalesService();

    res.status(200).json({
      data: sales,
    });
  } catch (error: any) {
    console.error("getAllSalesController:", error);

    res.status(500).json({
      error: error.message,
    });
  }
};

/* =====================================================
   GET SALE BY ID
===================================================== */
export const getSaleByIdController = async (req: Request, res: Response) => {
  try {
    const saleID = Number(req.params.id);

    if (isNaN(saleID)) {
      return res.status(400).json({
        message: "Invalid sale ID",
      });
    }

    const sale = await getSaleByIdService(saleID);

    if (!sale) {
      return res.status(404).json({
        message: "Sale not found",
      });
    }

    res.status(200).json({
      data: sale,
    });
  } catch (error: any) {
    console.error("getSaleByIdController:", error);

    res.status(500).json({
      error: error.message,
    });
  }
};

/* =====================================================
   UPDATE SALE
===================================================== */
export const updateSaleController = async (req: Request, res: Response) => {
  try {
    const saleID = Number(req.params.id);

    if (isNaN(saleID)) {
      return res.status(400).json({
        message: "Invalid sale ID",
      });
    }

    const existing = await getSaleByIdService(saleID);

    if (!existing) {
      return res.status(404).json({
        message: "Sale not found",
      });
    }

    await updateSaleService(saleID, req.body);

    res.status(200).json({
      message: "Sale updated successfully",
    });
  } catch (error: any) {
    console.error("updateSaleController:", error);

    res.status(500).json({
      error: error.message,
    });
  }
};

/* =====================================================
   DELETE SALE
===================================================== */
export const deleteSaleController = async (req: Request, res: Response) => {
  try {
    const saleID = Number(req.params.id);

    if (isNaN(saleID)) {
      return res.status(400).json({
        message: "Invalid sale ID",
      });
    }

    const existing = await getSaleByIdService(saleID);

    if (!existing) {
      return res.status(404).json({
        message: "Sale not found",
      });
    }

    await deleteSaleService(saleID);

    res.status(200).json({
      message: "Sale deleted successfully",
    });
  } catch (error: any) {
    console.error("deleteSaleController:", error);

    res.status(500).json({
      error: error.message,
    });
  }
};

/* =====================================================
   FILTER SALES
===================================================== */
export const filterSalesController = async (req: Request, res: Response) => {
  try {
    const customerIDParam = Array.isArray(req.query.customerID)
      ? req.query.customerID[0]
      : req.query.customerID;

    const minTotalParam = Array.isArray(req.query.minTotal)
      ? req.query.minTotal[0]
      : req.query.minTotal;

    const maxTotalParam = Array.isArray(req.query.maxTotal)
      ? req.query.maxTotal[0]
      : req.query.maxTotal;

    const saleTypeParam = Array.isArray(req.query.saleType)
      ? req.query.saleType[0]
      : req.query.saleType;

    const paymentStatusParam = Array.isArray(req.query.paymentStatus)
      ? req.query.paymentStatus[0]
      : req.query.paymentStatus;

    const saleStatusParam = Array.isArray(req.query.saleStatus)
      ? req.query.saleStatus[0]
      : req.query.saleStatus;

    const filters = {
      customerID: customerIDParam ? Number(customerIDParam) : undefined,
      minTotal: minTotalParam ? Number(minTotalParam) : undefined,
      maxTotal: maxTotalParam ? Number(maxTotalParam) : undefined,
      saleType: saleTypeParam as "pos" | "online" | undefined,
      paymentStatus: paymentStatusParam as
        | "pending"
        | "paid"
        | "failed"
        | undefined,
      saleStatus: saleStatusParam as
        | "completed"
        | "cancelled"
        | undefined,
    };

    const sales = await filterSalesService(filters);

    res.status(200).json({
      data: sales,
    });
  } catch (error: any) {
    console.error("filterSalesController:", error);

    res.status(500).json({
      error: error.message,
    });
  }
};