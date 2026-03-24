import { Request, Response } from "express";
import {
  createCategoryService,
  getAllCategoriesService,
  getActiveCategoriesService,
  getCategoryByIdService,
  updateCategoryService,
  deleteCategoryService,
  filterCategoriesService,
} from "./category.service";

/* =====================================================
   CREATE CATEGORY
===================================================== */
export const createCategoryController = async (
  req: Request,
  res: Response
) => {
  try {
    const { name, imageURL, isActive } = req.body;

    if (!name) {
      return res.status(400).json({
        message: "Category name is required.",
      });
    }

    const created = await createCategoryService({
      name,
      imageURL,
      isActive,
    });

    res.status(201).json({
      message: "Category created successfully",
      data: created,
    });
  } catch (error: any) {
    console.error("createCategoryController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   GET ALL CATEGORIES
===================================================== */
export const getAllCategoriesController = async (
  _req: Request,
  res: Response
) => {
  try {
    const categories = await getAllCategoriesService();

    res.status(200).json({
      data: categories,
    });
  } catch (error: any) {
    console.error("getAllCategoriesController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   GET ACTIVE CATEGORIES
===================================================== */
export const getActiveCategoriesController = async (
  _req: Request,
  res: Response
) => {
  try {
    const categories = await getActiveCategoriesService();

    res.status(200).json({
      data: categories,
    });
  } catch (error: any) {
    console.error("getActiveCategoriesController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   GET CATEGORY BY ID
===================================================== */
export const getCategoryByIdController = async (
  req: Request,
  res: Response
) => {
  try {
    const categoryID = Number(req.params.id);

    if (isNaN(categoryID)) {
      return res.status(400).json({
        message: "Invalid category ID",
      });
    }

    const category = await getCategoryByIdService(categoryID);

    if (!category) {
      return res.status(404).json({
        message: "Category not found",
      });
    }

    res.status(200).json({
      data: category,
    });
  } catch (error: any) {
    console.error("getCategoryByIdController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   UPDATE CATEGORY
===================================================== */
export const updateCategoryController = async (
  req: Request,
  res: Response
) => {
  try {
    const categoryID = Number(req.params.id);

    if (isNaN(categoryID)) {
      return res.status(400).json({
        message: "Invalid category ID",
      });
    }

    const existing = await getCategoryByIdService(categoryID);

    if (!existing) {
      return res.status(404).json({
        message: "Category not found",
      });
    }

    await updateCategoryService(categoryID, req.body);

    res.status(200).json({
      message: "Category updated successfully",
    });
  } catch (error: any) {
    console.error("updateCategoryController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   DELETE CATEGORY
===================================================== */
export const deleteCategoryController = async (
  req: Request,
  res: Response
) => {
  try {
    const categoryID = Number(req.params.id);

    if (isNaN(categoryID)) {
      return res.status(400).json({
        message: "Invalid category ID",
      });
    }

    const existing = await getCategoryByIdService(categoryID);

    if (!existing) {
      return res.status(404).json({
        message: "Category not found",
      });
    }

    await deleteCategoryService(categoryID);

    res.status(200).json({
      message: "Category deleted successfully",
    });
  } catch (error: any) {
    console.error("deleteCategoryController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   FILTER CATEGORIES
===================================================== */
export const filterCategoriesController = async (
  req: Request,
  res: Response
) => {
  try {
    const nameParam = Array.isArray(req.query.name)
      ? req.query.name[0]
      : req.query.name;

    const isActiveParam = Array.isArray(req.query.isActive)
      ? req.query.isActive[0]
      : req.query.isActive;

    const isActive =
      isActiveParam !== undefined
        ? isActiveParam === "true"
        : undefined;

    const categories = await filterCategoriesService({
      name: nameParam ? String(nameParam) : undefined,
      isActive,
    });

    res.status(200).json({
      data: categories,
    });
  } catch (error: any) {
    console.error("filterCategoriesController:", error);
    res.status(500).json({ error: error.message });
  }
};