import { Express, Request, Response, NextFunction } from "express";
import {
  createSaleController,
  getAllSalesController,
  getSaleByIdController,
  updateSaleController,
  deleteSaleController,
  filterSalesController,
} from "./Sales.controller";

const SalesRoutes = (app: Express) => {

  /* =============================
     PUBLIC ROUTES
  ============================= */

  // Get all sales
  app.get(
    "/sales",
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await getAllSalesController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Filter sales
  app.get(
    "/sales/filter",
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await filterSalesController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  /* =============================
     DYNAMIC ID ROUTE (KEEP LAST)
  ============================= */

  // Get sale by ID
  app.get(
    "/sales/:id",
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await getSaleByIdController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  /* =============================
     SALE MANAGEMENT ROUTES
  ============================= */

  // Create sale
  app.post(
    "/sales",
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await createSaleController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Update sale
  app.put(
    "/sales/:id",
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await updateSaleController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Delete sale
  app.delete(
    "/sales/:id",
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await deleteSaleController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );
};

export default SalesRoutes;