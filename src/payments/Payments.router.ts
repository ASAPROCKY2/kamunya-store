// src/Payments/payments.router.ts
import { Express, Request, Response, NextFunction } from "express";
import {
  createPaymentController,
  getAllPaymentsController,
  getPaymentByIdController,
  updatePaymentController,
  deletePaymentController,
  filterPaymentsController,
  initiateMpesaPaymentController, // new STK push controller
} from "./Payments.controller";

const PaymentsRoutes = (app: Express) => {

  /* =============================
     PUBLIC ROUTES
  ============================= */

  // Get all payments
  app.get("/payments", async (req: Request, res: Response, next: NextFunction) => {
    try {
      await getAllPaymentsController(req, res);
    } catch (error) {
      next(error);
    }
  });

  // Filter payments
  app.get("/payments/filter", async (req: Request, res: Response, next: NextFunction) => {
    try {
      await filterPaymentsController(req, res);
    } catch (error) {
      next(error);
    }
  });

  /* =============================
     DYNAMIC ID ROUTE (KEEP LAST)
  ============================= */

  // Get payment by ID
  app.get("/payments/:id", async (req: Request, res: Response, next: NextFunction) => {
    try {
      await getPaymentByIdController(req, res);
    } catch (error) {
      next(error);
    }
  });

  /* =============================
     PAYMENT MANAGEMENT ROUTES
  ============================= */

  // Create payment
  app.post("/payments", async (req: Request, res: Response, next: NextFunction) => {
    try {
      await createPaymentController(req, res);
    } catch (error) {
      next(error);
    }
  });

  // Update payment
  app.put("/payments/:id", async (req: Request, res: Response, next: NextFunction) => {
    try {
      await updatePaymentController(req, res);
    } catch (error) {
      next(error);
    }
  });

  // Delete payment
  app.delete("/payments/:id", async (req: Request, res: Response, next: NextFunction) => {
    try {
      await deletePaymentController(req, res);
    } catch (error) {
      next(error);
    }
  });

  /* =============================
     M-PESA STK PUSH ROUTE
  ============================= */

  app.post("/payments/stkpush", async (req: Request, res: Response, next: NextFunction) => {
    try {
      await initiateMpesaPaymentController(req, res);
    } catch (error) {
      next(error);
    }
  });
};

export default PaymentsRoutes;