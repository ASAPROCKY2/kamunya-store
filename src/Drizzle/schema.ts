import { relations } from "drizzle-orm";
import {
  text,
  varchar,
  serial,
  decimal,
  integer,
  boolean,
  timestamp,
  pgTable,
  pgEnum,
} from "drizzle-orm/pg-core";

/* =====================================================
   ENUMS
===================================================== */

export const UserRoles = pgEnum("user_roles", [
  "admin",
  "cashier",
  "delivery_agent",
  "customer",
]);

export const SaleTypes = pgEnum("sale_types", ["pos", "online"]);

export const PaymentStatusEnum = pgEnum("payment_status_enum", [
  "pending",
  "paid",
  "failed",
]);

export const SaleStatusEnum = pgEnum("sale_status_enum", [
  "completed",
  "cancelled",
]);

export const DeliveryStatusEnum = pgEnum("delivery_status_enum", [
  "pending",
  "in_transit",
  "delivered",
  "cancelled",
]);

export const StockMovementTypeEnum = pgEnum("stock_movement_type_enum", [
  "purchase",
  "sale",
  "adjustment",
  "return",
]);

/* =====================================================
   1️⃣ USERS TABLE
===================================================== */

export const UsersTable = pgTable("users", {
  userID: serial("UserID").primaryKey(),
  fullName: varchar("FullName", { length: 150 }).notNull(),
  email: varchar("Email", { length: 150 }).unique(),
  password: text("Password"),
  phone: varchar("Phone", { length: 20 }),
  role: UserRoles("Role").notNull(),
  imageURL: text("ImageURL"),
  isActive: boolean("IsActive").default(true),
  createdAt: timestamp("CreatedAt").defaultNow(),
  updatedAt: timestamp("UpdatedAt").defaultNow(),
});

/* =====================================================
   2️⃣ CATEGORIES TABLE
===================================================== */

export const CategoriesTable = pgTable("categories", {
  categoryID: serial("CategoryID").primaryKey(),
  name: varchar("Name", { length: 100 }).notNull(),
  imageURL: text("ImageURL"),
  isActive: boolean("IsActive").default(true),
  createdAt: timestamp("CreatedAt").defaultNow(),
  updatedAt: timestamp("UpdatedAt").defaultNow(),
});

/* =====================================================
   3️⃣ PRODUCTS TABLE
===================================================== */

export const ProductsTable = pgTable("products", {
  productID: serial("ProductID").primaryKey(),
  name: varchar("Name", { length: 150 }).notNull(),
  category: varchar("Category", { length: 100 }),
  categoryID: integer("CategoryID").references(
    () => CategoriesTable.categoryID,
    { onDelete: "set null" }
  ),
  sku: varchar("SKU", { length: 50 }).unique().notNull(),
  buyingPrice: decimal("BuyingPrice", { precision: 10, scale: 2 }).notNull(),
  sellingPrice: decimal("SellingPrice", { precision: 10, scale: 2 }).notNull(),
  stockQuantity: integer("StockQuantity").default(0).notNull(),
  reorderLevel: integer("ReorderLevel").default(0).notNull(),
  imageURL: text("ImageURL"),
  isActive: boolean("IsActive").default(true),
  isPopular: boolean("IsPopular").default(false),
  createdAt: timestamp("CreatedAt").defaultNow(),
  updatedAt: timestamp("UpdatedAt").defaultNow(),
});

/* =====================================================
   4️⃣ SALES TABLE
===================================================== */

export const SalesTable = pgTable("sales", {
  saleID: serial("SaleID").primaryKey(),
  customerID: integer("CustomerID").references(() => UsersTable.userID, {
    onDelete: "set null",
  }),
  saleType: SaleTypes("SaleType").notNull(),
  paymentStatus: PaymentStatusEnum("PaymentStatus").notNull(),
  saleStatus: SaleStatusEnum("SaleStatus").notNull(),
  deliveryRequired: boolean("DeliveryRequired").default(false),
  totalAmount: decimal("TotalAmount", { precision: 12, scale: 2 }).notNull(),
  createdAt: timestamp("CreatedAt").defaultNow(),
  updatedAt: timestamp("UpdatedAt").defaultNow(),
});

/* =====================================================
   5️⃣ SALE ITEMS TABLE
===================================================== */

export const SaleItemsTable = pgTable("sale_items", {
  saleItemID: serial("SaleItemID").primaryKey(),
  saleID: integer("SaleID")
    .notNull()
    .references(() => SalesTable.saleID, { onDelete: "cascade" }),
  productID: integer("ProductID")
    .notNull()
    .references(() => ProductsTable.productID, { onDelete: "cascade" }),
  quantity: integer("Quantity").notNull(),
  buyingPrice: decimal("BuyingPrice", { precision: 10, scale: 2 }).notNull(),
  sellingPrice: decimal("SellingPrice", { precision: 10, scale: 2 }).notNull(),
  profit: decimal("Profit", { precision: 10, scale: 2 }).notNull(),
  createdAt: timestamp("CreatedAt").defaultNow(),
  updatedAt: timestamp("UpdatedAt").defaultNow(),
});

/* =====================================================
   6️⃣ PAYMENTS TABLE
===================================================== */

export const PaymentsTable = pgTable("payments", {
  paymentID: serial("PaymentID").primaryKey(),
  saleID: integer("SaleID")
    .notNull()
    .references(() => SalesTable.saleID, { onDelete: "cascade" }),
  merchantRequestID: varchar("MerchantRequestID", { length: 100 }),
  checkoutRequestID: varchar("CheckoutRequestID", { length: 100 }),
  mpesaReceiptNumber: varchar("MpesaReceiptNumber", { length: 50 }),
  phoneNumber: varchar("PhoneNumber", { length: 20 }).notNull(),
  status: PaymentStatusEnum("Status").notNull(),
  amount: decimal("Amount", { precision: 12, scale: 2 }).notNull(),
  createdAt: timestamp("CreatedAt").defaultNow(),
  updatedAt: timestamp("UpdatedAt").defaultNow(),
});

/* =====================================================
   7️⃣ DELIVERIES TABLE (UPGRADED)
===================================================== */

export const DeliveriesTable = pgTable("deliveries", {
  deliveryID: serial("DeliveryID").primaryKey(),

  saleID: integer("SaleID")
    .notNull()
    .references(() => SalesTable.saleID, { onDelete: "cascade" }),

  deliveryAgentID: integer("DeliveryAgentID").references(
    () => UsersTable.userID,
    { onDelete: "set null" }
  ),

  /* CUSTOMER CONTACT */
  fullName: varchar("FullName", { length: 150 }),
  phone: varchar("Phone", { length: 20 }),

  /* DELIVERY ADDRESS */
  county: varchar("County", { length: 100 }),
  city: varchar("City", { length: 100 }),
  area: varchar("Area", { length: 150 }),
  street: varchar("Street", { length: 150 }),
  building: varchar("Building", { length: 150 }),
  houseNumber: varchar("HouseNumber", { length: 50 }),
  landmark: varchar("Landmark", { length: 255 }),

  /* OPTIONAL DRIVER NOTES */
  deliveryInstructions: text("DeliveryInstructions"),

  /* MAP LOCATION */
  latitude: decimal("Latitude", { precision: 10, scale: 7 }),
  longitude: decimal("Longitude", { precision: 10, scale: 7 }),

  /* DELIVERY INFO */
  deliveryFee: decimal("DeliveryFee", { precision: 10, scale: 2 }).default("0"),

  status: DeliveryStatusEnum("Status").notNull().default("pending"),

  createdAt: timestamp("CreatedAt").defaultNow(),
  updatedAt: timestamp("UpdatedAt").defaultNow(),
});

/* =====================================================
   8️⃣ STOCK MOVEMENTS TABLE
===================================================== */

export const StockMovementsTable = pgTable("stock_movements", {
  movementID: serial("MovementID").primaryKey(),
  productID: integer("ProductID")
    .notNull()
    .references(() => ProductsTable.productID, { onDelete: "cascade" }),
  type: StockMovementTypeEnum("Type").notNull(),
  quantity: integer("Quantity").notNull(),
  referenceID: integer("ReferenceID"),
  createdAt: timestamp("CreatedAt").defaultNow(),
});

/* =====================================================
   9️⃣ EXPENSES TABLE
===================================================== */

export const ExpensesTable = pgTable("expenses", {
  expenseID: serial("ExpenseID").primaryKey(),
  description: varchar("Description", { length: 255 }).notNull(),
  amount: decimal("Amount", { precision: 12, scale: 2 }).notNull(),
  category: varchar("Category", { length: 100 }),
  incurredAt: timestamp("IncurredAt").defaultNow(),
  createdAt: timestamp("CreatedAt").defaultNow(),
});

/* =====================================================
   🔟 PROMOTIONS TABLE
===================================================== */

export const PromotionsTable = pgTable("promotions", {
  promoID: serial("PromoID").primaryKey(),
  title: varchar("Title", { length: 150 }).notNull(),
  imageURL: text("ImageURL"),
  link: text("Link"),
  isActive: boolean("IsActive").default(true),
  createdAt: timestamp("CreatedAt").defaultNow(),
  updatedAt: timestamp("UpdatedAt").defaultNow(),
});

/* =====================================================
   RELATIONSHIPS
===================================================== */

export const UsersRelations = relations(UsersTable, ({ many }) => ({
  deliveries: many(DeliveriesTable),
  sales: many(SalesTable),
}));

export const CategoriesRelations = relations(CategoriesTable, ({ many }) => ({
  products: many(ProductsTable),
}));

export const ProductsRelations = relations(ProductsTable, ({ many, one }) => ({
  category: one(CategoriesTable, {
    fields: [ProductsTable.categoryID],
    references: [CategoriesTable.categoryID],
  }),
  saleItems: many(SaleItemsTable),
  stockMovements: many(StockMovementsTable),
}));

export const SalesRelations = relations(SalesTable, ({ many, one }) => ({
  customer: one(UsersTable, {
    fields: [SalesTable.customerID],
    references: [UsersTable.userID],
  }),
  items: many(SaleItemsTable),
  payments: many(PaymentsTable),
  deliveries: many(DeliveriesTable),
}));

export const SaleItemsRelations = relations(SaleItemsTable, ({ one }) => ({
  sale: one(SalesTable, {
    fields: [SaleItemsTable.saleID],
    references: [SalesTable.saleID],
  }),
  product: one(ProductsTable, {
    fields: [SaleItemsTable.productID],
    references: [ProductsTable.productID],
  }),
}));

export const PaymentsRelations = relations(PaymentsTable, ({ one }) => ({
  sale: one(SalesTable, {
    fields: [PaymentsTable.saleID],
    references: [SalesTable.saleID],
  }),
}));

export const DeliveriesRelations = relations(DeliveriesTable, ({ one }) => ({
  sale: one(SalesTable, {
    fields: [DeliveriesTable.saleID],
    references: [SalesTable.saleID],
  }),
  deliveryAgent: one(UsersTable, {
    fields: [DeliveriesTable.deliveryAgentID],
    references: [UsersTable.userID],
  }),
}));

export const StockMovementsRelations = relations(
  StockMovementsTable,
  ({ one }) => ({
    product: one(ProductsTable, {
      fields: [StockMovementsTable.productID],
      references: [ProductsTable.productID],
    }),
  })
);