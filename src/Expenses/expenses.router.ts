// src/Expenses/expenses.router.ts
import { Express, Request, Response, NextFunction } from "express";
import {
  createExpenseController,
  getAllExpensesController,
  getExpenseByIdController,
  updateExpenseController,
  deleteExpenseController,
  filterExpensesController,
} from "./expenses.controller";

const ExpensesRoutes = (app: Express) => {
  /* =============================
     PUBLIC ROUTES
  ============================= */

  // Get all expenses
  app.get(
    "/expenses",
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await getAllExpensesController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Filter expenses
  app.get(
    "/expenses/filter",
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await filterExpensesController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  /* =============================
     DYNAMIC ID ROUTE (KEEP LAST)
  ============================= */

  // Get expense by ID
  app.get(
    "/expenses/:id",
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await getExpenseByIdController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  /* =============================
     EXPENSE MANAGEMENT ROUTES
  ============================= */

  // Create expense
  app.post(
    "/expenses",
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await createExpenseController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Update expense
  app.put(
    "/expenses/:id",
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await updateExpenseController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );

  // Delete expense
  app.delete(
    "/expenses/:id",
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        await deleteExpenseController(req, res);
      } catch (error) {
        next(error);
      }
    }
  );
};

export default ExpensesRoutes;