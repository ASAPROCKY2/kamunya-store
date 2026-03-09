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
        message: "saleID is required.",
      });
    }

    const created = await createDeliveryService({
      saleID,
      deliveryAgentID,
      deliveryFee,
      status,
    });

    res.status(201).json({
      message: "Delivery created successfully",
      data: created,
    });
  } catch (error: any) {
    console.error("createDeliveryController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   GET ALL DELIVERIES
===================================================== */
export const getAllDeliveriesController = async (_req: Request, res: Response) => {
  try {
    const deliveries = await getAllDeliveriesService();
    res.status(200).json({ data: deliveries });
  } catch (error: any) {
    console.error("getAllDeliveriesController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   GET DELIVERY BY ID
===================================================== */
export const getDeliveryByIdController = async (req: Request, res: Response) => {
  try {
    const deliveryID = Number(req.params.id);

    if (isNaN(deliveryID)) {
      return res.status(400).json({ message: "Invalid delivery ID" });
    }

    const delivery = await getDeliveryByIdService(deliveryID);

    if (!delivery) {
      return res.status(404).json({ message: "Delivery not found" });
    }

    res.status(200).json({ data: delivery });
  } catch (error: any) {
    console.error("getDeliveryByIdController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   UPDATE DELIVERY
===================================================== */
export const updateDeliveryController = async (req: Request, res: Response) => {
  try {
    const deliveryID = Number(req.params.id);

    if (isNaN(deliveryID)) {
      return res.status(400).json({ message: "Invalid delivery ID" });
    }

    const existing = await getDeliveryByIdService(deliveryID);

    if (!existing) {
      return res.status(404).json({ message: "Delivery not found" });
    }

    await updateDeliveryService(deliveryID, req.body);

    res.status(200).json({ message: "Delivery updated successfully" });
  } catch (error: any) {
    console.error("updateDeliveryController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   DELETE DELIVERY
===================================================== */
export const deleteDeliveryController = async (req: Request, res: Response) => {
  try {
    const deliveryID = Number(req.params.id);

    if (isNaN(deliveryID)) {
      return res.status(400).json({ message: "Invalid delivery ID" });
    }

    const existing = await getDeliveryByIdService(deliveryID);

    if (!existing) {
      return res.status(404).json({ message: "Delivery not found" });
    }

    await deleteDeliveryService(deliveryID);

    res.status(200).json({ message: "Delivery deleted successfully" });
  } catch (error: any) {
    console.error("deleteDeliveryController:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =====================================================
   FILTER DELIVERIES
===================================================== */
export const filterDeliveriesController = async (req: Request, res: Response) => {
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

    res.status(200).json({ data: deliveries });
  } catch (error: any) {
    console.error("filterDeliveriesController:", error);
    res.status(500).json({ error: error.message });
  }
};