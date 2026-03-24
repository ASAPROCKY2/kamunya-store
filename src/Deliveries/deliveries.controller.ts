// src/Deliveries/deliveries.controller.ts

import { Request, Response } from "express";
import {
  createDeliveryService,
  getAllDeliveriesService,
  getDeliveryByIdService,
  updateDeliveryService,
  deleteDeliveryService,
  filterDeliveriesService,
} from "./deliveries.service";

/* =====================================================
   CREATE DELIVERY
===================================================== */
export const createDeliveryController = async (req: Request, res: Response) => {
  try {
    const { saleID, deliveryAgentID, deliveryFee, status } = req.body;

    if (!saleID) {
      return res.status(400).json({
        success: false,
        message: "saleID is required",
      });
    }

    const delivery = await createDeliveryService({
      saleID: Number(saleID),
      deliveryAgentID: deliveryAgentID ? Number(deliveryAgentID) : undefined,
      deliveryFee,
      status,
    });

    return res.status(201).json({
      success: true,
      message: "Delivery created successfully",
      data: delivery,
    });
  } catch (error: any) {
    console.error("createDeliveryController error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to create delivery",
      error: error.message,
    });
  }
};

/* =====================================================
   GET ALL DELIVERIES
===================================================== */
export const getAllDeliveriesController = async (
  _req: Request,
  res: Response
) => {
  try {
    const deliveries = await getAllDeliveriesService();

    return res.status(200).json({
      success: true,
      data: deliveries,
    });
  } catch (error: any) {
    console.error("getAllDeliveriesController error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch deliveries",
      error: error.message,
    });
  }
};

/* =====================================================
   GET DELIVERY BY ID
===================================================== */
export const getDeliveryByIdController = async (
  req: Request,
  res: Response
) => {
  try {
    const deliveryID = Number(req.params.id);

    if (!deliveryID || isNaN(deliveryID)) {
      return res.status(400).json({
        success: false,
        message: "Invalid delivery ID",
      });
    }

    const delivery = await getDeliveryByIdService(deliveryID);

    if (!delivery) {
      return res.status(404).json({
        success: false,
        message: "Delivery not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: delivery,
    });
  } catch (error: any) {
    console.error("getDeliveryByIdController error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch delivery",
      error: error.message,
    });
  }
};

/* =====================================================
   UPDATE DELIVERY
===================================================== */
export const updateDeliveryController = async (
  req: Request,
  res: Response
) => {
  try {
    const deliveryID = Number(req.params.id);

    if (!deliveryID || isNaN(deliveryID)) {
      return res.status(400).json({
        success: false,
        message: "Invalid delivery ID",
      });
    }

    const existingDelivery = await getDeliveryByIdService(deliveryID);

    if (!existingDelivery) {
      return res.status(404).json({
        success: false,
        message: "Delivery not found",
      });
    }

    const updated = await updateDeliveryService(deliveryID, req.body);

    return res.status(200).json({
      success: true,
      message: "Delivery updated successfully",
      data: updated,
    });
  } catch (error: any) {
    console.error("updateDeliveryController error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update delivery",
      error: error.message,
    });
  }
};

/* =====================================================
   DELETE DELIVERY
===================================================== */
export const deleteDeliveryController = async (
  req: Request,
  res: Response
) => {
  try {
    const deliveryID = Number(req.params.id);

    if (!deliveryID || isNaN(deliveryID)) {
      return res.status(400).json({
        success: false,
        message: "Invalid delivery ID",
      });
    }

    const existingDelivery = await getDeliveryByIdService(deliveryID);

    if (!existingDelivery) {
      return res.status(404).json({
        success: false,
        message: "Delivery not found",
      });
    }

    await deleteDeliveryService(deliveryID);

    return res.status(200).json({
      success: true,
      message: "Delivery deleted successfully",
    });
  } catch (error: any) {
    console.error("deleteDeliveryController error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to delete delivery",
      error: error.message,
    });
  }
};

/* =====================================================
   FILTER DELIVERIES
===================================================== */
export const filterDeliveriesController = async (
  req: Request,
  res: Response
) => {
  try {
    const saleIDParam = Array.isArray(req.query.saleID)
      ? req.query.saleID[0]
      : req.query.saleID;

    const deliveryAgentIDParam = Array.isArray(req.query.deliveryAgentID)
      ? req.query.deliveryAgentID[0]
      : req.query.deliveryAgentID;

    const statusParam = Array.isArray(req.query.status)
      ? req.query.status[0]
      : req.query.status;

    const saleID = saleIDParam ? Number(saleIDParam) : undefined;
    const deliveryAgentID = deliveryAgentIDParam
      ? Number(deliveryAgentIDParam)
      : undefined;

    const deliveries = await filterDeliveriesService({
      saleID,
      deliveryAgentID,
      status: statusParam as
        | "pending"
        | "in_transit"
        | "delivered"
        | "cancelled"
        | undefined,
    });

    return res.status(200).json({
      success: true,
      data: deliveries,
    });
  } catch (error: any) {
    console.error("filterDeliveriesController error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to filter deliveries",
      error: error.message,
    });
  }
};