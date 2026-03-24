import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";

// =============================
// ROUTE IMPORTS
// =============================
import UserRoutes from "./Users/Users.router"; // ✅ User router
import ProductsRoutes from "./products/Products.router"; // ✅ Products router
import CategoriesRoutes from "./Category/category.router"; // ✅ Categories router
import SalesRoutes from "./sales/Sales.router"; // ✅ Sales router
import SalesItemsRoutes from "./SalesItems/salesItems.router"; // ✅ Sales Items router
import PaymentsRoutes from "./payments/Payments.router"; // ✅ Payments router
import DeliveriesRoutes from "./Deliveries/deliveries.router"; // ✅ Deliveries router
import StockMovementsRoutes from "./Stock/stock.router"; // ✅ Stock Movements router
import ExpensesRoutes from "./Expenses/expenses.router"; // ✅ Expenses router
import PromotionsRoutes from "./Promotions/promotion.router"; // ✅ Promotions router

// =============================
// APP SETUP
// =============================
const app = express();

// Parse JSON bodies
app.use(express.json());

// Enable CORS for your frontend
app.use(
  cors({
    origin: "http://localhost:5173", // frontend URL
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  })
);

// =============================
// ROOT ROUTE
// =============================
app.get("/", (_req, res) => {
  res.send("🛒 KamunyaStore API is live");
});

// =============================
// REGISTER ROUTES
// =============================
UserRoutes(app); // ✅ Register User routes
ProductsRoutes(app); // ✅ Register Products routes
CategoriesRoutes(app); // ✅ Register Categories routes
SalesRoutes(app); // ✅ Register Sales routes
SalesItemsRoutes(app); // ✅ Register Sales Items routes
PaymentsRoutes(app); // ✅ Register Payments routes
DeliveriesRoutes(app); // ✅ Register Deliveries routes
StockMovementsRoutes(app); // ✅ Register Stock Movements routes
ExpensesRoutes(app); // ✅ Register Expenses routes
PromotionsRoutes(app); // ✅ Register Promotions routes

// =============================
// SERVER
// =============================
const PORT = process.env.PORT || 8081;

app.listen(PORT, () => {
  console.log(`🛒 KamunyaStore backend running on http://localhost:${PORT}`);
});

export default app;