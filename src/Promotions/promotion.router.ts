import { Express, Request, Response, NextFunction } from "express";

import {
  createPromotionController,
  getAllPromotionsController,
  getActivePromotionsController,
  getPromotionByIdController,
  updatePromotionController,
  deletePromotionController,
  filterPromotionsController,
} from "./promotion.controller";

const PromotionsRoutes = (app: Express) => {

  /* =============================
     PUBLIC ROUTES
  ============================= */

  // Get all promotions
  app.get(
    "/promotions",
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await getAllPromotionsController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Get active promotions (for hero/banner carousel)
  app.get(
    "/promotions/active",
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await getActivePromotionsController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Filter promotions
  app.get(
    "/promotions/filter",
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await filterPromotionsController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  /* =============================
     DYNAMIC ID ROUTE (KEEP LAST)
  ============================= */

  // Get promotion by ID
  app.get(
    "/promotions/:id",
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await getPromotionByIdController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  /* =============================
     PROMOTION MANAGEMENT ROUTES
  ============================= */

  // Create promotion
  app.post(
    "/promotions",
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await createPromotionController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Update promotion
  app.put(
    "/promotions/:id",
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await updatePromotionController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Delete promotion
  app.delete(
    "/promotions/:id",
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await deletePromotionController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );
};

export default PromotionsRoutes;