import { Request, Response } from "express";
import {
  createSaleItemService,
  getAllSaleItemsService,
  getSaleItemByIdService,
  updateSaleItemService,
  deleteSaleItemService,
  filterSaleItemsService,
} from "./salesItems.service";

/* =====================================================
   CREATE SALE ITEM
===================================================== */
export const createSaleItemController = async (req: Request, res: Response) => {
  try {
    const { saleID, productID, quantity, buyingPrice, sellingPrice, profit } =
      req.body;

    if (
      saleID === undefined ||
      productID === undefined ||
      quantity === undefined ||
      buyingPrice === undefined ||
      sellingPrice === undefined ||
      profit === undefined
    ) {
      return res.status(400).json({
        message:
          "saleID, productID, quantity, buyingPrice, sellingPrice, and profit are required.",
      });
    }

    const created = await createSaleItemService({
      saleID,
      productID,
      quantity,
      buyingPrice,
      sellingPrice,
      profit,
    });

    res.status(201).json({
      message: "Sale item created successfully",
      data: created,
    });
  } catch (error: any) {
    console.error("createSaleItemController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   GET ALL SALE ITEMS
===================================================== */
export const getAllSaleItemsController = async (_req: Request, res: Response) => {
  try {
    const items = await getAllSaleItemsService();

    res.status(200).json({ data: items });
  } catch (error: any) {
    console.error("getAllSaleItemsController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   GET SALE ITEM BY ID
===================================================== */
export const getSaleItemByIdController = async (req: Request, res: Response) => {
  try {
    const saleItemID = Number(req.params.id);

    if (isNaN(saleItemID)) {
      return res.status(400).json({ message: "Invalid sale item ID" });
    }

    const item = await getSaleItemByIdService(saleItemID);

    if (!item) {
      return res.status(404).json({ message: "Sale item not found" });
    }

    res.status(200).json({ data: item });
  } catch (error: any) {
    console.error("getSaleItemByIdController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   UPDATE SALE ITEM
===================================================== */
export const updateSaleItemController = async (req: Request, res: Response) => {
  try {
    const saleItemID = Number(req.params.id);

    if (isNaN(saleItemID)) {
      return res.status(400).json({ message: "Invalid sale item ID" });
    }

    const existing = await getSaleItemByIdService(saleItemID);

    if (!existing) {
      return res.status(404).json({ message: "Sale item not found" });
    }

    await updateSaleItemService(saleItemID, req.body);

    res.status(200).json({ message: "Sale item updated successfully" });
  } catch (error: any) {
    console.error("updateSaleItemController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   DELETE SALE ITEM
===================================================== */
export const deleteSaleItemController = async (req: Request, res: Response) => {
  try {
    const saleItemID = Number(req.params.id);

    if (isNaN(saleItemID)) {
      return res.status(400).json({ message: "Invalid sale item ID" });
    }

    const existing = await getSaleItemByIdService(saleItemID);

    if (!existing) {
      return res.status(404).json({ message: "Sale item not found" });
    }

    await deleteSaleItemService(saleItemID);

    res.status(200).json({ message: "Sale item deleted successfully" });
  } catch (error: any) {
    console.error("deleteSaleItemController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   FILTER SALE ITEMS
===================================================== */
export const filterSaleItemsController = async (req: Request, res: Response) => {
  try {
    const saleIDParam = Array.isArray(req.query.saleID)
      ? req.query.saleID[0]
      : req.query.saleID;

    const productIDParam = Array.isArray(req.query.productID)
      ? req.query.productID[0]
      : req.query.productID;

    const minQuantityParam = Array.isArray(req.query.minQuantity)
      ? req.query.minQuantity[0]
      : req.query.minQuantity;

    const maxQuantityParam = Array.isArray(req.query.maxQuantity)
      ? req.query.maxQuantity[0]
      : req.query.maxQuantity;

    const minProfitParam = Array.isArray(req.query.minProfit)
      ? req.query.minProfit[0]
      : req.query.minProfit;

    const maxProfitParam = Array.isArray(req.query.maxProfit)
      ? req.query.maxProfit[0]
      : req.query.maxProfit;

    const filters = {
      saleID: saleIDParam ? Number(saleIDParam) : undefined,
      productID: productIDParam ? Number(productIDParam) : undefined,
      minQuantity: minQuantityParam ? Number(minQuantityParam) : undefined,
      maxQuantity: maxQuantityParam ? Number(maxQuantityParam) : undefined,
      minProfit: minProfitParam ? Number(minProfitParam) : undefined,
      maxProfit: maxProfitParam ? Number(maxProfitParam) : undefined,
    };

    const items = await filterSaleItemsService(filters);

    res.status(200).json({ data: items });
  } catch (error: any) {
    console.error("filterSaleItemsController:", error);
    res.status(500).json({ error: error.message });
  }
};