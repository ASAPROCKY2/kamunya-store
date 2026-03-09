// src/Deliveries/deliveries.router.ts
import { Express, Request, Response, NextFunction } from "express";
import {
  createDeliveryController,
  getAllDeliveriesController,
  getDeliveryByIdController,
  updateDeliveryController,
  deleteDeliveryController,
  filterDeliveriesController,
} from "./deliveries.controller";

const DeliveriesRoutes = (app: Express) => {
  /* =============================
     PUBLIC ROUTES
  ============================= */

  // Get all deliveries
  app.get(
    "/deliveries",
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await getAllDeliveriesController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Filter deliveries
  app.get(
    "/deliveries/filter",
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await filterDeliveriesController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  /* =============================
     DYNAMIC ID ROUTE (KEEP LAST)
  ============================= */

  // Get delivery by ID
  app.get(
    "/deliveries/:id",
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await getDeliveryByIdController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  /* =============================
     DELIVERY MANAGEMENT ROUTES
  ============================= */

  // Create delivery
  app.post(
    "/deliveries",
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await createDeliveryController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Update delivery
  app.put(
    "/deliveries/:id",
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await updateDeliveryController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Delete delivery
  app.delete(
    "/deliveries/:id",
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await deleteDeliveryController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );
};

export default DeliveriesRoutes;