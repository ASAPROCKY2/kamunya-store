// src/StockMovements/stockMovements.controller.ts
import { Request, Response } from "express";
import {
  createStockMovementService,
  getAllStockMovementsService,
  getStockMovementByIdService,
  updateStockMovementService,
  deleteStockMovementService,
  filterStockMovementsService,
} from "./stock.service";

/* =====================================================
   CREATE STOCK MOVEMENT
===================================================== */
export const createStockMovementController = async (req: Request, res: Response) => {
  try {
    const { productID, type, quantity, referenceID } = req.body;

    if (!productID || !type || quantity === undefined) {
      return res.status(400).json({
        message: "productID, type, and quantity are required.",
      });
    }

    const created = await createStockMovementService({
      productID,
      type,
      quantity,
      referenceID,
    });

    res.status(201).json({
      message: "Stock movement created successfully",
      data: created,
    });
  } catch (error: any) {
    console.error("createStockMovementController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   GET ALL STOCK MOVEMENTS
===================================================== */
export const getAllStockMovementsController = async (_req: Request, res: Response) => {
  try {
    const movements = await getAllStockMovementsService();
    res.status(200).json({ data: movements });
  } catch (error: any) {
    console.error("getAllStockMovementsController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   GET STOCK MOVEMENT BY ID
===================================================== */
export const getStockMovementByIdController = async (req: Request, res: Response) => {
  try {
    const movementID = Number(req.params.id);

    if (isNaN(movementID)) {
      return res.status(400).json({ message: "Invalid movement ID" });
    }

    const movement = await getStockMovementByIdService(movementID);

    if (!movement) {
      return res.status(404).json({ message: "Stock movement not found" });
    }

    res.status(200).json({ data: movement });
  } catch (error: any) {
    console.error("getStockMovementByIdController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   UPDATE STOCK MOVEMENT
===================================================== */
export const updateStockMovementController = async (req: Request, res: Response) => {
  try {
    const movementID = Number(req.params.id);

    if (isNaN(movementID)) {
      return res.status(400).json({ message: "Invalid movement ID" });
    }

    const existing = await getStockMovementByIdService(movementID);

    if (!existing) {
      return res.status(404).json({ message: "Stock movement not found" });
    }

    await updateStockMovementService(movementID, req.body);

    res.status(200).json({ message: "Stock movement updated successfully" });
  } catch (error: any) {
    console.error("updateStockMovementController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   DELETE STOCK MOVEMENT
===================================================== */
export const deleteStockMovementController = async (req: Request, res: Response) => {
  try {
    const movementID = Number(req.params.id);

    if (isNaN(movementID)) {
      return res.status(400).json({ message: "Invalid movement ID" });
    }

    const existing = await getStockMovementByIdService(movementID);

    if (!existing) {
      return res.status(404).json({ message: "Stock movement not found" });
    }

    await deleteStockMovementService(movementID);

    res.status(200).json({ message: "Stock movement deleted successfully" });
  } catch (error: any) {
    console.error("deleteStockMovementController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   FILTER STOCK MOVEMENTS
===================================================== */
export const filterStockMovementsController = async (req: Request, res: Response) => {
  try {
    const productIDParam = Array.isArray(req.query.productID)
      ? req.query.productID[0]
      : req.query.productID;

    const typeParam = Array.isArray(req.query.type) ? req.query.type[0] : req.query.type;
    const referenceIDParam = Array.isArray(req.query.referenceID)
      ? req.query.referenceID[0]
      : req.query.referenceID;

    const productID = productIDParam ? Number(productIDParam) : undefined;
    const referenceID = referenceIDParam ? Number(referenceIDParam) : undefined;

    const movements = await filterStockMovementsService({
      productID,
      type: typeParam as "purchase" | "sale" | "adjustment" | "return" | undefined,
      referenceID,
    });

    res.status(200).json({ data: movements });
  } catch (error: any) {
    console.error("filterStockMovementsController:", error);
    res.status(500).json({ error: error.message });
  }
};