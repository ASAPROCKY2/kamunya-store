import { Express, Request, Response, NextFunction } from "express";

import {
  createCategoryController,
  getAllCategoriesController,
  getActiveCategoriesController,
  getCategoryByIdController,
  updateCategoryController,
  deleteCategoryController,
  filterCategoriesController,
} from "./category.controller";

const CategoriesRoutes = (app: Express) => {

  /* =============================
     PUBLIC ROUTES
  ============================= */

  // Get all categories
  app.get(
    "/categories",
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await getAllCategoriesController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Get active categories (used for landing page menu)
  app.get(
    "/categories/active",
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await getActiveCategoriesController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Filter categories
  app.get(
    "/categories/filter",
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await filterCategoriesController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  /* =============================
     DYNAMIC ID ROUTE (KEEP LAST)
  ============================= */

  // Get category by ID
  app.get(
    "/categories/:id",
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await getCategoryByIdController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  /* =============================
     CATEGORY MANAGEMENT ROUTES
  ============================= */

  // Create category
  app.post(
    "/categories",
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await createCategoryController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Update category
  app.put(
    "/categories/:id",
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await updateCategoryController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Delete category
  app.delete(
    "/categories/:id",
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await deleteCategoryController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );
};

export default CategoriesRoutes;