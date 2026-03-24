import { eq, and, type SQL, desc } from "drizzle-orm";
import db from "../Drizzle/db";
import { DeliveriesTable } from "../Drizzle/schema";

/* =====================================================
   TYPES
===================================================== */

type DeliveryStatus = "pending" | "in_transit" | "delivered" | "cancelled";

interface DeliveryInput {
  saleID: number;
  deliveryAgentID?: number;

  /* CUSTOMER CONTACT */
  fullName?: string;
  phone?: string;

  /* ADDRESS */
  county?: string;
  city?: string;
  area?: string;
  street?: string;
  building?: string;
  houseNumber?: string;
  landmark?: string;

  /* NOTES */
  deliveryInstructions?: string;

  /* GPS */
  latitude?: number;
  longitude?: number;

  /* DELIVERY INFO */
  deliveryFee?: number;
  status?: DeliveryStatus;
}

/* =====================================================
   CREATE DELIVERY
===================================================== */

export const createDeliveryService = async (data: DeliveryInput) => {
  const {
    deliveryFee = 0,
    latitude,
    longitude,
    ...rest
  } = data;

  const [created] = await db
    .insert(DeliveriesTable)
    .values({
      ...rest,

      deliveryFee: deliveryFee.toString(),

      latitude: latitude !== undefined ? latitude.toString() : undefined,
      longitude: longitude !== undefined ? longitude.toString() : undefined,
    })
    .returning();

  return created;
};

/* =====================================================
   GET ALL DELIVERIES
===================================================== */

export const getAllDeliveriesService = async () => {
  return db
    .select()
    .from(DeliveriesTable)
    .orderBy(desc(DeliveriesTable.createdAt));
};

/* =====================================================
   GET DELIVERY BY ID
===================================================== */

export const getDeliveryByIdService = async (deliveryID: number) => {
  const [delivery] = await db
    .select()
    .from(DeliveriesTable)
    .where(eq(DeliveriesTable.deliveryID, deliveryID));

  return delivery ?? null;
};

/* =====================================================
   UPDATE DELIVERY
===================================================== */

export const updateDeliveryService = async (
  deliveryID: number,
  updates: Partial<DeliveryInput>
) => {
  const formattedUpdates: any = { ...updates };

  /* HANDLE DECIMAL FIELDS */

  if (updates.deliveryFee !== undefined) {
    formattedUpdates.deliveryFee = updates.deliveryFee.toString();
  }

  if (updates.latitude !== undefined) {
    formattedUpdates.latitude = updates.latitude.toString();
  }

  if (updates.longitude !== undefined) {
    formattedUpdates.longitude = updates.longitude.toString();
  }

  return db
    .update(DeliveriesTable)
    .set(formattedUpdates)
    .where(eq(DeliveriesTable.deliveryID, deliveryID));
};

/* =====================================================
   DELETE DELIVERY
===================================================== */

export const deleteDeliveryService = async (deliveryID: number) => {
  return db
    .delete(DeliveriesTable)
    .where(eq(DeliveriesTable.deliveryID, deliveryID));
};

/* =====================================================
   FILTER DELIVERIES
===================================================== */

export const filterDeliveriesService = async (filters: {
  saleID?: number;
  deliveryAgentID?: number;
  status?: DeliveryStatus;
  phone?: string;
  county?: string;
  city?: string;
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

  if (filters.phone) {
    conditions.push(eq(DeliveriesTable.phone, filters.phone));
  }

  if (filters.county) {
    conditions.push(eq(DeliveriesTable.county, filters.county));
  }

  if (filters.city) {
    conditions.push(eq(DeliveriesTable.city, filters.city));
  }

  return db
    .select()
    .from(DeliveriesTable)
    .where(conditions.length ? and(...conditions) : undefined)
    .orderBy(desc(DeliveriesTable.createdAt));
};