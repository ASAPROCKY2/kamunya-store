import { Express, Request, Response, NextFunction } from "express";

import {
  createProductController,
  getAllProductsController,
  getProductByIdController,
  getProductBySkuController,
  updateProductController,
  deleteProductController,
  filterProductsController,
} from "./Products.controller";

const ProductsRoutes = (app: Express) => {

  /* =============================
     PUBLIC ROUTES
  ============================= */

  // Get all products
  app.get(
    "/products",
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await getAllProductsController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Filter products
  app.get(
    "/products/filter",
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await filterProductsController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Get product by SKU
  app.get(
    "/products/sku/:sku",
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await getProductBySkuController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  /* =============================
     DYNAMIC ID ROUTE (KEEP LAST)
  ============================= */

  // Get product by ID
  app.get(
    "/products/:id",
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await getProductByIdController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  /* =============================
     PRODUCT MANAGEMENT ROUTES
  ============================= */

  // Create product
  app.post(
    "/products",
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await createProductController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Update product
  app.put(
    "/products/:id",
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await updateProductController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Delete product
  app.delete(
    "/products/:id",
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await deleteProductController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );
};

export default ProductsRoutes;