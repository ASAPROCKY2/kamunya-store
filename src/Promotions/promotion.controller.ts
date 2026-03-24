import { Request, Response } from "express";
import {
  createPromotionService,
  getAllPromotionsService,
  getActivePromotionsService,
  getPromotionByIdService,
  updatePromotionService,
  deletePromotionService,
  filterPromotionsService,
} from "./promotion.service";

/* =====================================================
   CREATE PROMOTION
===================================================== */
export const createPromotionController = async (
  req: Request,
  res: Response
) => {
  try {
    const { title, imageURL, link, isActive } = req.body;

    if (!title) {
      return res.status(400).json({
        message: "Promotion title is required.",
      });
    }

    const created = await createPromotionService({
      title,
      imageURL,
      link,
      isActive,
    });

    res.status(201).json({
      message: "Promotion created successfully",
      data: created,
    });
  } catch (error: any) {
    console.error("createPromotionController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   GET ALL PROMOTIONS
===================================================== */
export const getAllPromotionsController = async (
  _req: Request,
  res: Response
) => {
  try {
    const promotions = await getAllPromotionsService();

    res.status(200).json({
      data: promotions,
    });
  } catch (error: any) {
    console.error("getAllPromotionsController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   GET ACTIVE PROMOTIONS
   (For Hero / Carousel)
===================================================== */
export const getActivePromotionsController = async (
  _req: Request,
  res: Response
) => {
  try {
    const promotions = await getActivePromotionsService();

    res.status(200).json({
      data: promotions,
    });
  } catch (error: any) {
    console.error("getActivePromotionsController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   GET PROMOTION BY ID
===================================================== */
export const getPromotionByIdController = async (
  req: Request,
  res: Response
) => {
  try {
    const promoID = Number(req.params.id);

    if (isNaN(promoID)) {
      return res.status(400).json({
        message: "Invalid promotion ID",
      });
    }

    const promotion = await getPromotionByIdService(promoID);

    if (!promotion) {
      return res.status(404).json({
        message: "Promotion not found",
      });
    }

    res.status(200).json({
      data: promotion,
    });
  } catch (error: any) {
    console.error("getPromotionByIdController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   UPDATE PROMOTION
===================================================== */
export const updatePromotionController = async (
  req: Request,
  res: Response
) => {
  try {
    const promoID = Number(req.params.id);

    if (isNaN(promoID)) {
      return res.status(400).json({
        message: "Invalid promotion ID",
      });
    }

    const existing = await getPromotionByIdService(promoID);

    if (!existing) {
      return res.status(404).json({
        message: "Promotion not found",
      });
    }

    await updatePromotionService(promoID, req.body);

    res.status(200).json({
      message: "Promotion updated successfully",
    });
  } catch (error: any) {
    console.error("updatePromotionController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   DELETE PROMOTION
===================================================== */
export const deletePromotionController = async (
  req: Request,
  res: Response
) => {
  try {
    const promoID = Number(req.params.id);

    if (isNaN(promoID)) {
      return res.status(400).json({
        message: "Invalid promotion ID",
      });
    }

    const existing = await getPromotionByIdService(promoID);

    if (!existing) {
      return res.status(404).json({
        message: "Promotion not found",
      });
    }

    await deletePromotionService(promoID);

    res.status(200).json({
      message: "Promotion deleted successfully",
    });
  } catch (error: any) {
    console.error("deletePromotionController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   FILTER PROMOTIONS
===================================================== */
export const filterPromotionsController = async (
  req: Request,
  res: Response
) => {
  try {
    const titleParam = Array.isArray(req.query.title)
      ? req.query.title[0]
      : req.query.title;

    const isActiveParam = Array.isArray(req.query.isActive)
      ? req.query.isActive[0]
      : req.query.isActive;

    const isActive =
      isActiveParam !== undefined
        ? isActiveParam === "true"
        : undefined;

    const promotions = await filterPromotionsService({
      title: titleParam ? String(titleParam) : undefined,
      isActive,
    });

    res.status(200).json({
      data: promotions,
    });
  } catch (error: any) {
    console.error("filterPromotionsController:", error);
    res.status(500).json({ error: error.message });
  }
};