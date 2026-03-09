// src/Deliveries/deliveries.service.ts
import { eq, and, type SQL, desc, ilike } from "drizzle-orm";
import db from "../Drizzle/db";
import { DeliveriesTable } from "../Drizzle/schema";

/* =============================
   CREATE DELIVERY
============================= */
export const createDeliveryService = async ({
  saleID,
  deliveryAgentID,
  deliveryFee = 0,
  status = "pending",
}: {
  saleID: number;
  deliveryAgentID?: number;
  deliveryFee?: number;
  status?: "pending" | "in_transit" | "delivered" | "cancelled";
}) => {
  const [created] = await db
    .insert(DeliveriesTable)
    .values({
      saleID,
      deliveryAgentID,
      deliveryFee: deliveryFee.toString(),
      status,
    })
    .returning();

  return created;
};

/* =============================
   GET ALL DELIVERIES
============================= */
export const getAllDeliveriesService = async () => {
  return db
    .select()
    .from(DeliveriesTable)
    .orderBy(desc(DeliveriesTable.createdAt));
};

/* =============================
   GET DELIVERY BY ID
============================= */
export const getDeliveryByIdService = async (deliveryID: number) => {
  const [delivery] = await db
    .select()
    .from(DeliveriesTable)
    .where(eq(DeliveriesTable.deliveryID, deliveryID));

  return delivery ?? null;
};

/* =============================
   UPDATE DELIVERY
============================= */
export const updateDeliveryService = async (
  deliveryID: number,
  updates: {
    deliveryAgentID?: number;
    deliveryFee?: number;
    status?: "pending" | "in_transit" | "delivered" | "cancelled";
  }
) => {
  const formattedUpdates: any = { ...updates };

  if (updates.deliveryFee !== undefined) {
    formattedUpdates.deliveryFee = updates.deliveryFee.toString();
  }

  return db
    .update(DeliveriesTable)
    .set(formattedUpdates)
    .where(eq(DeliveriesTable.deliveryID, deliveryID));
};

/* =============================
   DELETE DELIVERY
============================= */
export const deleteDeliveryService = async (deliveryID: number) => {
  return db
    .delete(DeliveriesTable)
    .where(eq(DeliveriesTable.deliveryID, deliveryID));
};

/* =============================
   FILTER DELIVERIES
============================= */
export const filterDeliveriesService = async (filters: {
  saleID?: number;
  deliveryAgentID?: number;
  status?: "pending" | "in_transit" | "delivered" | "cancelled";
}) => {
  const conditions: SQL[] = [];

  if (filters.saleID !== undefined) {
    conditions.push(eq(DeliveriesTable.saleID, filters.saleID));
  }

  if (filters.deliveryAgentID !== undefined) {
    conditions.push(eq(DeliveriesTable.deliveryAgentID, filters.deliveryAgentID));
  }

  if (filters.status) {
    conditions.push(eq(DeliveriesTable.status, filters.status));
  }

  return db
    .select()
    .from(DeliveriesTable)
    .where(conditions.length ? and(...conditions) : undefined)
    .orderBy(desc(DeliveriesTable.createdAt));
};