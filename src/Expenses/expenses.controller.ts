// src/Expenses/expenses.controller.ts
import { Request, Response } from "express";
import {
  createExpenseService,
  getAllExpensesService,
  getExpenseByIdService,
  updateExpenseService,
  deleteExpenseService,
  filterExpensesService,
} from "./expenses.service";

/* =====================================================
   CREATE EXPENSE
===================================================== */
export const createExpenseController = async (req: Request, res: Response) => {
  try {
    const { description, amount, category, incurredAt } = req.body;

    if (!description || amount === undefined) {
      return res.status(400).json({
        message: "description and amount are required.",
      });
    }

    const created = await createExpenseService({
      description,
      amount,
      category,
      incurredAt,
    });

    res.status(201).json({
      message: "Expense created successfully",
      data: created,
    });
  } catch (error: any) {
    console.error("createExpenseController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   GET ALL EXPENSES
===================================================== */
export const getAllExpensesController = async (_req: Request, res: Response) => {
  try {
    const expenses = await getAllExpensesService();
    res.status(200).json({ data: expenses });
  } catch (error: any) {
    console.error("getAllExpensesController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   GET EXPENSE BY ID
===================================================== */
export const getExpenseByIdController = async (req: Request, res: Response) => {
  try {
    const expenseID = Number(req.params.id);

    if (isNaN(expenseID)) {
      return res.status(400).json({ message: "Invalid expense ID" });
    }

    const expense = await getExpenseByIdService(expenseID);

    if (!expense) {
      return res.status(404).json({ message: "Expense not found" });
    }

    res.status(200).json({ data: expense });
  } catch (error: any) {
    console.error("getExpenseByIdController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   UPDATE EXPENSE
===================================================== */
export const updateExpenseController = async (req: Request, res: Response) => {
  try {
    const expenseID = Number(req.params.id);

    if (isNaN(expenseID)) {
      return res.status(400).json({ message: "Invalid expense ID" });
    }

    const existing = await getExpenseByIdService(expenseID);

    if (!existing) {
      return res.status(404).json({ message: "Expense not found" });
    }

    await updateExpenseService(expenseID, req.body);

    res.status(200).json({ message: "Expense updated successfully" });
  } catch (error: any) {
    console.error("updateExpenseController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   DELETE EXPENSE
===================================================== */
export const deleteExpenseController = async (req: Request, res: Response) => {
  try {
    const expenseID = Number(req.params.id);

    if (isNaN(expenseID)) {
      return res.status(400).json({ message: "Invalid expense ID" });
    }

    const existing = await getExpenseByIdService(expenseID);

    if (!existing) {
      return res.status(404).json({ message: "Expense not found" });
    }

    await deleteExpenseService(expenseID);

    res.status(200).json({ message: "Expense deleted successfully" });
  } catch (error: any) {
    console.error("deleteExpenseController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   FILTER EXPENSES
===================================================== */
export const filterExpensesController = async (req: Request, res: Response) => {
  try {
    const descriptionParam = Array.isArray(req.query.description)
      ? req.query.description[0]
      : req.query.description;

    const categoryParam = Array.isArray(req.query.category)
      ? req.query.category[0]
      : req.query.category;

    const minAmountParam = Array.isArray(req.query.minAmount)
      ? req.query.minAmount[0]
      : req.query.minAmount;

    const maxAmountParam = Array.isArray(req.query.maxAmount)
      ? req.query.maxAmount[0]
      : req.query.maxAmount;

    const minAmount = minAmountParam ? Number(minAmountParam) : undefined;
    const maxAmount = maxAmountParam ? Number(maxAmountParam) : undefined;

    const expenses = await filterExpensesService({
      description: descriptionParam as string | undefined,
      category: categoryParam as string | undefined,
      minAmount,
      maxAmount,
    });

    res.status(200).json({ data: expenses });
  } catch (error: any) {
    console.error("filterExpensesController:", error);
    res.status(500).json({ error: error.message });
  }
};