import { Express, Request, Response, NextFunction } from "express";

import {
  createSaleItemController,
  getAllSaleItemsController,
  getSaleItemByIdController,
  updateSaleItemController,
  deleteSaleItemController,
  filterSaleItemsController,
} from "./salesItems.controller";

const SalesItemsRoutes = (app: Express) => {
  /* =============================
     PUBLIC ROUTES
  ============================= */

  // Get all sale items
  app.get(
    "/sale-items",
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await getAllSaleItemsController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Filter sale items
  app.get(
    "/sale-items/filter",
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await filterSaleItemsController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  /* =============================
     DYNAMIC ID ROUTE (KEEP LAST)
  ============================= */

  // Get sale item by ID
  app.get(
    "/sale-items/:id",
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await getSaleItemByIdController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  /* =============================
     SALE ITEM MANAGEMENT ROUTES
  ============================= */

  // Create sale item
  app.post(
    "/sale-items",
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await createSaleItemController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Update sale item
  app.put(
    "/sale-items/:id",
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await updateSaleItemController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Delete sale item
  app.delete(
    "/sale-items/:id",
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await deleteSaleItemController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );
};

export default SalesItemsRoutes;