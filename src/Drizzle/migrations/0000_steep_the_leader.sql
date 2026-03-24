CREATE TYPE "public"."delivery_status_enum" AS ENUM('pending', 'in_transit', 'delivered', 'cancelled');--> statement-breakpoint
CREATE TYPE "public"."payment_status_enum" AS ENUM('pending', 'paid', 'failed');--> statement-breakpoint
CREATE TYPE "public"."sale_status_enum" AS ENUM('completed', 'cancelled');--> statement-breakpoint
CREATE TYPE "public"."sale_types" AS ENUM('pos', 'online');--> statement-breakpoint
CREATE TYPE "public"."stock_movement_type_enum" AS ENUM('purchase', 'sale', 'adjustment', 'return');--> statement-breakpoint
CREATE TYPE "public"."user_roles" AS ENUM('admin', 'cashier', 'delivery_agent', 'customer');--> statement-breakpoint
CREATE TABLE "categories" (
	"CategoryID" serial PRIMARY KEY NOT NULL,
	"Name" varchar(100) NOT NULL,
	"ImageURL" text,
	"IsActive" boolean DEFAULT true,
	"CreatedAt" timestamp DEFAULT now(),
	"UpdatedAt" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "deliveries" (
	"DeliveryID" serial PRIMARY KEY NOT NULL,
	"SaleID" integer NOT NULL,
	"DeliveryAgentID" integer,
	"FullName" varchar(150),
	"Phone" varchar(20),
	"County" varchar(100),
	"City" varchar(100),
	"Area" varchar(150),
	"Street" varchar(150),
	"Building" varchar(150),
	"HouseNumber" varchar(50),
	"Landmark" varchar(255),
	"DeliveryInstructions" text,
	"Latitude" numeric(10, 7),
	"Longitude" numeric(10, 7),
	"DeliveryFee" numeric(10, 2) DEFAULT '0',
	"Status" "delivery_status_enum" DEFAULT 'pending' NOT NULL,
	"CreatedAt" timestamp DEFAULT now(),
	"UpdatedAt" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "expenses" (
	"ExpenseID" serial PRIMARY KEY NOT NULL,
	"Description" varchar(255) NOT NULL,
	"Amount" numeric(12, 2) NOT NULL,
	"Category" varchar(100),
	"IncurredAt" timestamp DEFAULT now(),
	"CreatedAt" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "payments" (
	"PaymentID" serial PRIMARY KEY NOT NULL,
	"SaleID" integer NOT NULL,
	"MerchantRequestID" varchar(100),
	"CheckoutRequestID" varchar(100),
	"MpesaReceiptNumber" varchar(50),
	"PhoneNumber" varchar(20) NOT NULL,
	"Status" "payment_status_enum" NOT NULL,
	"Amount" numeric(12, 2) NOT NULL,
	"CreatedAt" timestamp DEFAULT now(),
	"UpdatedAt" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "products" (
	"ProductID" serial PRIMARY KEY NOT NULL,
	"Name" varchar(150) NOT NULL,
	"Category" varchar(100),
	"CategoryID" integer,
	"SKU" varchar(50) NOT NULL,
	"BuyingPrice" numeric(10, 2) NOT NULL,
	"SellingPrice" numeric(10, 2) NOT NULL,
	"StockQuantity" integer DEFAULT 0 NOT NULL,
	"ReorderLevel" integer DEFAULT 0 NOT NULL,
	"ImageURL" text,
	"IsActive" boolean DEFAULT true,
	"IsPopular" boolean DEFAULT false,
	"CreatedAt" timestamp DEFAULT now(),
	"UpdatedAt" timestamp DEFAULT now(),
	CONSTRAINT "products_SKU_unique" UNIQUE("SKU")
);
--> statement-breakpoint
CREATE TABLE "promotions" (
	"PromoID" serial PRIMARY KEY NOT NULL,
	"Title" varchar(150) NOT NULL,
	"ImageURL" text,
	"Link" text,
	"IsActive" boolean DEFAULT true,
	"CreatedAt" timestamp DEFAULT now(),
	"UpdatedAt" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "sale_items" (
	"SaleItemID" serial PRIMARY KEY NOT NULL,
	"SaleID" integer NOT NULL,
	"ProductID" integer NOT NULL,
	"Quantity" integer NOT NULL,
	"BuyingPrice" numeric(10, 2) NOT NULL,
	"SellingPrice" numeric(10, 2) NOT NULL,
	"Profit" numeric(10, 2) NOT NULL,
	"CreatedAt" timestamp DEFAULT now(),
	"UpdatedAt" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "sales" (
	"SaleID" serial PRIMARY KEY NOT NULL,
	"CustomerID" integer,
	"SaleType" "sale_types" NOT NULL,
	"PaymentStatus" "payment_status_enum" NOT NULL,
	"SaleStatus" "sale_status_enum" NOT NULL,
	"DeliveryRequired" boolean DEFAULT false,
	"TotalAmount" numeric(12, 2) NOT NULL,
	"CreatedAt" timestamp DEFAULT now(),
	"UpdatedAt" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "stock_movements" (
	"MovementID" serial PRIMARY KEY NOT NULL,
	"ProductID" integer NOT NULL,
	"Type" "stock_movement_type_enum" NOT NULL,
	"Quantity" integer NOT NULL,
	"ReferenceID" integer,
	"CreatedAt" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "users" (
	"UserID" serial PRIMARY KEY NOT NULL,
	"FullName" varchar(150) NOT NULL,
	"Email" varchar(150),
	"Password" text,
	"Phone" varchar(20),
	"Role" "user_roles" NOT NULL,
	"ImageURL" text,
	"IsActive" boolean DEFAULT true,
	"CreatedAt" timestamp DEFAULT now(),
	"UpdatedAt" timestamp DEFAULT now(),
	CONSTRAINT "users_Email_unique" UNIQUE("Email")
);
--> statement-breakpoint
ALTER TABLE "deliveries" ADD CONSTRAINT "deliveries_SaleID_sales_SaleID_fk" FOREIGN KEY ("SaleID") REFERENCES "public"."sales"("SaleID") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "deliveries" ADD CONSTRAINT "deliveries_DeliveryAgentID_users_UserID_fk" FOREIGN KEY ("DeliveryAgentID") REFERENCES "public"."users"("UserID") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "payments" ADD CONSTRAINT "payments_SaleID_sales_SaleID_fk" FOREIGN KEY ("SaleID") REFERENCES "public"."sales"("SaleID") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "products" ADD CONSTRAINT "products_CategoryID_categories_CategoryID_fk" FOREIGN KEY ("CategoryID") REFERENCES "public"."categories"("CategoryID") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "sale_items" ADD CONSTRAINT "sale_items_SaleID_sales_SaleID_fk" FOREIGN KEY ("SaleID") REFERENCES "public"."sales"("SaleID") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "sale_items" ADD CONSTRAINT "sale_items_ProductID_products_ProductID_fk" FOREIGN KEY ("ProductID") REFERENCES "public"."products"("ProductID") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "sales" ADD CONSTRAINT "sales_CustomerID_users_UserID_fk" FOREIGN KEY ("CustomerID") REFERENCES "public"."users"("UserID") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "stock_movements" ADD CONSTRAINT "stock_movements_ProductID_products_ProductID_fk" FOREIGN KEY ("ProductID") REFERENCES "public"."products"("ProductID") ON DELETE cascade ON UPDATE no action;