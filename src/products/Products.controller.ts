import { Request, Response } from "express";
import {
  createProductService,
  getAllProductsService,
  getProductByIdService,
  getProductBySkuService,
  updateProductService,
  deleteProductService,
  filterProductsService,
} from "./Products.service";

/* =====================================================
   CREATE PRODUCT
===================================================== */
export const createProductController = async (
  req: Request,
  res: Response
) => {
  try {
    const {
      name,
      category,
      sku,
      buyingPrice,
      sellingPrice,
      stockQuantity,
      reorderLevel,
      imageURL,
      isActive,
    } = req.body;

    if (!name || !sku || buyingPrice === undefined || sellingPrice === undefined) {
      return res.status(400).json({
        message: "Name, SKU, buying price and selling price are required.",
      });
    }

    const created = await createProductService({
      name,
      category,
      sku,
      buyingPrice,
      sellingPrice,
      stockQuantity,
      reorderLevel,
      imageURL,
      isActive,
    });

    res.status(201).json({
      message: "Product created successfully",
      data: created,
    });
  } catch (error: any) {
    console.error("createProductController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   GET ALL PRODUCTS
===================================================== */
export const getAllProductsController = async (
  _req: Request,
  res: Response
) => {
  try {
    const products = await getAllProductsService();

    res.status(200).json({
      data: products,
    });
  } catch (error: any) {
    console.error("getAllProductsController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   GET PRODUCT BY ID
===================================================== */
export const getProductByIdController = async (
  req: Request,
  res: Response
) => {
  try {
    const productID = Number(req.params.id);

    if (isNaN(productID)) {
      return res.status(400).json({
        message: "Invalid product ID",
      });
    }

    const product = await getProductByIdService(productID);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.status(200).json({
      data: product,
    });
  } catch (error: any) {
    console.error("getProductByIdController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   GET PRODUCT BY SKU
===================================================== */
export const getProductBySkuController = async (
  req: Request,
  res: Response
) => {
  try {
    const sku = Array.isArray(req.params.sku)
      ? req.params.sku[0]
      : req.params.sku;

    if (!sku) {
      return res.status(400).json({
        message: "Product SKU is required",
      });
    }

    const product = await getProductBySkuService(sku);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.status(200).json({
      data: product,
    });
  } catch (error: any) {
    console.error("getProductBySkuController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   UPDATE PRODUCT
===================================================== */
export const updateProductController = async (
  req: Request,
  res: Response
) => {
  try {
    const productID = Number(req.params.id);

    if (isNaN(productID)) {
      return res.status(400).json({
        message: "Invalid product ID",
      });
    }

    const existing = await getProductByIdService(productID);

    if (!existing) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    await updateProductService(productID, req.body);

    res.status(200).json({
      message: "Product updated successfully",
    });
  } catch (error: any) {
    console.error("updateProductController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   DELETE PRODUCT
===================================================== */
export const deleteProductController = async (
  req: Request,
  res: Response
) => {
  try {
    const productID = Number(req.params.id);

    if (isNaN(productID)) {
      return res.status(400).json({
        message: "Invalid product ID",
      });
    }

    const existing = await getProductByIdService(productID);

    if (!existing) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    await deleteProductService(productID);

    res.status(200).json({
      message: "Product deleted successfully",
    });
  } catch (error: any) {
    console.error("deleteProductController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   FILTER PRODUCTS
===================================================== */
export const filterProductsController = async (
  req: Request,
  res: Response
) => {
  try {
    const minPriceParam = Array.isArray(req.query.minPrice)
      ? req.query.minPrice[0]
      : req.query.minPrice;

    const maxPriceParam = Array.isArray(req.query.maxPrice)
      ? req.query.maxPrice[0]
      : req.query.maxPrice;

    const categoryParam = Array.isArray(req.query.category)
      ? req.query.category[0]
      : req.query.category;

    const nameParam = Array.isArray(req.query.name)
      ? req.query.name[0]
      : req.query.name;

    const isActiveParam = Array.isArray(req.query.isActive)
      ? req.query.isActive[0]
      : req.query.isActive;

    const minPrice = minPriceParam ? Number(minPriceParam) : undefined;
    const maxPrice = maxPriceParam ? Number(maxPriceParam) : undefined;
    const isActive =
      isActiveParam !== undefined
        ? isActiveParam === "true"
        : undefined;

    const products = await filterProductsService({
      minPrice,
      maxPrice,
      category: categoryParam ? String(categoryParam) : undefined,
      name: nameParam ? String(nameParam) : undefined,
      isActive,
    });

    res.status(200).json({
      data: products,
    });
  } catch (error: any) {
    console.error("filterProductsController:", error);
    res.status(500).json({ error: error.message });
  }
};