// src/StockMovements/stockMovements.router.ts
import { Express, Request, Response, NextFunction } from "express";
import {
  createStockMovementController,
  getAllStockMovementsController,
  getStockMovementByIdController,
  updateStockMovementController,
  deleteStockMovementController,
  filterStockMovementsController,
} from "./stock.controller";

const StockMovementsRoutes = (app: Express) => {
  /* =============================
     PUBLIC ROUTES
  ============================= */

  // Get all stock movements
  app.get(
    "/stock-movements",
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await getAllStockMovementsController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Filter stock movements
  app.get(
    "/stock-movements/filter",
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await filterStockMovementsController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  /* =============================
     DYNAMIC ID ROUTE (KEEP LAST)
  ============================= */

  // Get stock movement by ID
  app.get(
    "/stock-movements/:id",
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await getStockMovementByIdController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  /* =============================
     STOCK MOVEMENT MANAGEMENT ROUTES
  ============================= */

  // Create stock movement
  app.post(
    "/stock-movements",
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await createStockMovementController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Update stock movement
  app.put(
    "/stock-movements/:id",
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await updateStockMovementController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Delete stock movement
  app.delete(
    "/stock-movements/:id",
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await deleteStockMovementController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );
};

export default StockMovementsRoutes;