// src/db/seed.ts
import db from "./db";
import {
    UsersTable,
    CategoriesTable,
    ProductsTable,
    SalesTable,
    SaleItemsTable,
    PaymentsTable,
    DeliveriesTable,
    StockMovementsTable,
    ExpensesTable,
    PromotionsTable
} from "./schema";
import { hash } from "bcryptjs";

async function seed() {
    console.log("🌱 Seeding to database started...");

    /* =====================================================
       1️⃣ INSERT USERS
       Includes all roles: admin, cashier, delivery_agent, customer
    ===================================================== */
    console.log("Seeding users...");
    const hashedPassword = await hash("password123", 10);
    
    const users = await db.insert(UsersTable).values([
        // Admins (1-2)
        { fullName: "Admin User", email: "admin@example.com", password: hashedPassword, phone: "0712345678", role: "admin", imageURL: "https://randomuser.me/api/portraits/men/1.jpg", isActive: true },
        { fullName: "Super Admin", email: "superadmin@example.com", password: hashedPassword, phone: "0712345679", role: "admin", imageURL: "https://randomuser.me/api/portraits/women/2.jpg", isActive: true },
        
        // Cashiers (3-4)
        { fullName: "John Cashier", email: "cashier@example.com", password: hashedPassword, phone: "0723456789", role: "cashier", imageURL: "https://randomuser.me/api/portraits/men/3.jpg", isActive: true },
        { fullName: "Sarah Williams", email: "sarah.cashier@example.com", password: hashedPassword, phone: "0723456790", role: "cashier", imageURL: "https://randomuser.me/api/portraits/women/4.jpg", isActive: true },
        
        // Delivery Agents (5-6)
        { fullName: "Mary Agent", email: "agent@example.com", password: hashedPassword, phone: "0734567890", role: "delivery_agent", imageURL: "https://randomuser.me/api/portraits/women/5.jpg", isActive: true },
        { fullName: "Mike Johnson", email: "mike.agent@example.com", password: hashedPassword, phone: "0734567891", role: "delivery_agent", imageURL: "https://randomuser.me/api/portraits/men/6.jpg", isActive: true },
        
        // Customers (7-15) - 9 customers
        { fullName: "Peter Customer", email: "peter@example.com", password: hashedPassword, phone: "0745678901", role: "customer", imageURL: "https://randomuser.me/api/portraits/men/7.jpg", isActive: true },
        { fullName: "Jane Smith", email: "jane@example.com", password: hashedPassword, phone: "0756789012", role: "customer", imageURL: "https://randomuser.me/api/portraits/women/8.jpg", isActive: true },
        { fullName: "David Brown", email: "david@example.com", password: hashedPassword, phone: "0789012345", role: "customer", imageURL: "https://randomuser.me/api/portraits/men/9.jpg", isActive: true },
        { fullName: "John Doe", email: "john.doe@example.com", password: hashedPassword, phone: "0711111111", role: "customer", imageURL: "https://randomuser.me/api/portraits/men/10.jpg", isActive: true },
        { fullName: "Jane Doe", email: "jane.doe@example.com", password: hashedPassword, phone: "0722222222", role: "customer", imageURL: "https://randomuser.me/api/portraits/women/11.jpg", isActive: true },
        { fullName: "Bob Smith", email: "bob.smith@example.com", password: hashedPassword, phone: "0733333333", role: "customer", imageURL: "https://randomuser.me/api/portraits/men/12.jpg", isActive: true },
        { fullName: "Alice Johnson", email: "alice.j@example.com", password: hashedPassword, phone: "0744444444", role: "customer", imageURL: "https://randomuser.me/api/portraits/women/13.jpg", isActive: true },
        { fullName: "Charlie Brown", email: "charlie.b@example.com", password: hashedPassword, phone: "0755555555", role: "customer", imageURL: "https://randomuser.me/api/portraits/men/14.jpg", isActive: true },
        { fullName: "Diana Prince", email: "diana.p@example.com", password: hashedPassword, phone: "0766666666", role: "customer", imageURL: "https://randomuser.me/api/portraits/women/15.jpg", isActive: true },
    ]).returning({ insertedId: UsersTable.userID });

    console.log(`✅ Inserted ${users.length} users`);

    /* =====================================================
       2️⃣ INSERT CATEGORIES
    ===================================================== */
    console.log("Seeding categories...");
    const categories = await db.insert(CategoriesTable).values([
        { name: "Electronics", imageURL: "https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=500", isActive: true },
        { name: "Clothing", imageURL: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=500", isActive: true },
        { name: "Home & Kitchen", imageURL: "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=500", isActive: true },
        { name: "Books", imageURL: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=500", isActive: true },
        { name: "Stationery", imageURL: "https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?w=500", isActive: true },
    ]).returning({ insertedId: CategoriesTable.categoryID, name: CategoriesTable.name });

    console.log(`✅ Inserted ${categories.length} categories`);

    // Map category names to their IDs for reference
    const categoryMap = categories.reduce((acc, cat) => {
        acc[cat.name] = cat.insertedId;
        return acc;
    }, {} as Record<string, number>);

    /* =====================================================
       3️⃣ INSERT PRODUCTS (20 items with categoryID and isPopular flag)
    ===================================================== */
    console.log("Seeding 20 products...");
    const products = await db.insert(ProductsTable).values([
        // Electronics (1-5) - CategoryID: Electronics
        { name: "iPhone 15 Pro", category: "Electronics", categoryID: categoryMap["Electronics"], sku: "SKU-IP15P", buyingPrice: "90000", sellingPrice: "120000", stockQuantity: 15, reorderLevel: 5, imageURL: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500", isActive: true, isPopular: true },
        { name: "Samsung Galaxy S24", category: "Electronics", categoryID: categoryMap["Electronics"], sku: "SKU-SGS24", buyingPrice: "85000", sellingPrice: "115000", stockQuantity: 12, reorderLevel: 4, imageURL: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500", isActive: true, isPopular: true },
        { name: "MacBook Pro 16", category: "Electronics", categoryID: categoryMap["Electronics"], sku: "SKU-MBP16", buyingPrice: "180000", sellingPrice: "220000", stockQuantity: 8, reorderLevel: 3, imageURL: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500", isActive: true, isPopular: true },
        { name: "iPad Air", category: "Electronics", categoryID: categoryMap["Electronics"], sku: "SKU-IPA", buyingPrice: "50000", sellingPrice: "65000", stockQuantity: 20, reorderLevel: 5, imageURL: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500", isActive: true, isPopular: false },
        { name: "Sony WH-1000XM5", category: "Electronics", categoryID: categoryMap["Electronics"], sku: "SKU-SONY", buyingPrice: "25000", sellingPrice: "35000", stockQuantity: 25, reorderLevel: 8, imageURL: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=500", isActive: true, isPopular: true },
        
        // Clothing (6-10) - CategoryID: Clothing
        { name: "Nike Air Max", category: "Clothing", categoryID: categoryMap["Clothing"], sku: "SKU-NIKE", buyingPrice: "5000", sellingPrice: "8000", stockQuantity: 50, reorderLevel: 15, imageURL: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500", isActive: true, isPopular: true },
        { name: "Adidas Ultraboost", category: "Clothing", categoryID: categoryMap["Clothing"], sku: "SKU-ADIDAS", buyingPrice: "6000", sellingPrice: "9000", stockQuantity: 40, reorderLevel: 12, imageURL: "https://images.unsplash.com/photo-1608231387042-66d177e670d4?w=500", isActive: true, isPopular: true },
        { name: "Levi's Jeans", category: "Clothing", categoryID: categoryMap["Clothing"], sku: "SKU-LEVI", buyingPrice: "2500", sellingPrice: "4500", stockQuantity: 60, reorderLevel: 20, imageURL: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500", isActive: true, isPopular: false },
        { name: "Zara Jacket", category: "Clothing", categoryID: categoryMap["Clothing"], sku: "SKU-ZARA", buyingPrice: "3500", sellingPrice: "6000", stockQuantity: 30, reorderLevel: 10, imageURL: "https://images.unsplash.com/photo-1551028719-00167b16eacb?w=500", isActive: true, isPopular: true },
        { name: "H&M Hoodie", category: "Clothing", categoryID: categoryMap["Clothing"], sku: "SKU-HM", buyingPrice: "1500", sellingPrice: "2800", stockQuantity: 45, reorderLevel: 15, imageURL: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=500", isActive: true, isPopular: false },
        
        // Home & Kitchen (11-15) - CategoryID: Home & Kitchen
        { name: "Instant Pot Duo", category: "Home & Kitchen", categoryID: categoryMap["Home & Kitchen"], sku: "SKU-IPOT", buyingPrice: "7000", sellingPrice: "10000", stockQuantity: 20, reorderLevel: 6, imageURL: "https://images.unsplash.com/photo-1585515320310-259814833e62?w=500", isActive: true, isPopular: true },
        { name: "Dyson Vacuum", category: "Home & Kitchen", categoryID: categoryMap["Home & Kitchen"], sku: "SKU-DYSON", buyingPrice: "25000", sellingPrice: "35000", stockQuantity: 10, reorderLevel: 4, imageURL: "https://images.unsplash.com/photo-1558317374-067fb5f30001?w=500", isActive: true, isPopular: true },
        { name: "KitchenAid Mixer", category: "Home & Kitchen", categoryID: categoryMap["Home & Kitchen"], sku: "SKU-KITCHEN", buyingPrice: "30000", sellingPrice: "40000", stockQuantity: 8, reorderLevel: 3, imageURL: "https://images.unsplash.com/photo-1594213119663-d27d52e1cbba?w=500", isActive: true, isPopular: true },
        { name: "Bed Sheets Set", category: "Home & Kitchen", categoryID: categoryMap["Home & Kitchen"], sku: "SKU-BED", buyingPrice: "2000", sellingPrice: "3500", stockQuantity: 35, reorderLevel: 12, imageURL: "https://images.unsplash.com/photo-1584103936595-7fad0c0d5a9b?w=500", isActive: true, isPopular: false },
        { name: "Coffee Maker", category: "Home & Kitchen", categoryID: categoryMap["Home & Kitchen"], sku: "SKU-COFFEE", buyingPrice: "4000", sellingPrice: "6500", stockQuantity: 18, reorderLevel: 6, imageURL: "https://images.unsplash.com/photo-1578681994506-b8f463449012?w=500", isActive: true, isPopular: true },
        
        // Books & Stationery (16-20) - CategoryID: Books & Stationery
        { name: "The Great Gatsby", category: "Books", categoryID: categoryMap["Books"], sku: "SKU-BOOK1", buyingPrice: "500", sellingPrice: "900", stockQuantity: 100, reorderLevel: 30, imageURL: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=500", isActive: true, isPopular: true },
        { name: "Atomic Habits", category: "Books", categoryID: categoryMap["Books"], sku: "SKU-BOOK2", buyingPrice: "800", sellingPrice: "1500", stockQuantity: 80, reorderLevel: 25, imageURL: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=500", isActive: true, isPopular: true },
        { name: "Notebook Set", category: "Stationery", categoryID: categoryMap["Stationery"], sku: "SKU-NOTE", buyingPrice: "300", sellingPrice: "600", stockQuantity: 150, reorderLevel: 40, imageURL: "https://images.unsplash.com/photo-1531346680769-a1d79b57d5ad?w=500", isActive: true, isPopular: false },
        { name: "Pen Pack", category: "Stationery", categoryID: categoryMap["Stationery"], sku: "SKU-PEN", buyingPrice: "150", sellingPrice: "300", stockQuantity: 200, reorderLevel: 50, imageURL: "https://images.unsplash.com/photo-1585336261022-680e295ce3fe?w=500", isActive: true, isPopular: true },
        { name: "Desk Organizer", category: "Stationery", categoryID: categoryMap["Stationery"], sku: "SKU-DESK", buyingPrice: "800", sellingPrice: "1500", stockQuantity: 40, reorderLevel: 12, imageURL: "https://images.unsplash.com/photo-1590402494587-44b71d7772f6?w=500", isActive: true, isPopular: false },
    ]).returning({ insertedId: ProductsTable.productID });

    console.log(`✅ Inserted ${products.length} products`);

    /* =====================================================
       4️⃣ INSERT PROMOTIONS
    ===================================================== */
    console.log("Seeding promotions...");
    await db.insert(PromotionsTable).values([
        { title: "Summer Sale - 20% Off", imageURL: "https://images.unsplash.com/photo-1607083206968-13611e3d76db?w=500", link: "/summer-sale", isActive: true },
        { title: "New Arrivals", imageURL: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=500", link: "/new-arrivals", isActive: true },
        { title: "Free Shipping", imageURL: "https://images.unsplash.com/photo-1607083206325-caf1edba7a0f?w=500", link: "/free-shipping", isActive: true },
        { title: "Weekend Deals", imageURL: "https://images.unsplash.com/photo-1607083206860-9c0b9f7b8b9a?w=500", link: "/weekend-deals", isActive: true },
    ]);

    /* =====================================================
       5️⃣ INSERT SALES
    ===================================================== */
    console.log("Seeding sales...");
    const sales = await db.insert(SalesTable).values([
        { customerID: 7, saleType: "online", paymentStatus: "paid", saleStatus: "completed", deliveryRequired: true, totalAmount: "128000" },
        { customerID: 8, saleType: "pos", paymentStatus: "paid", saleStatus: "completed", deliveryRequired: false, totalAmount: "45000" },
        { customerID: 9, saleType: "online", paymentStatus: "paid", saleStatus: "completed", deliveryRequired: true, totalAmount: "35000" },
        { customerID: 10, saleType: "pos", paymentStatus: "pending", saleStatus: "completed", deliveryRequired: false, totalAmount: "2800" },
        { customerID: 11, saleType: "online", paymentStatus: "paid", saleStatus: "completed", deliveryRequired: true, totalAmount: "9200" },
        { customerID: 7, saleType: "online", paymentStatus: "paid", saleStatus: "completed", deliveryRequired: true, totalAmount: "65000" },
        { customerID: 8, saleType: "pos", paymentStatus: "paid", saleStatus: "completed", deliveryRequired: false, totalAmount: "35000" },
        { customerID: 9, saleType: "online", paymentStatus: "pending", saleStatus: "completed", deliveryRequired: true, totalAmount: "15000" },
        { customerID: 12, saleType: "pos", paymentStatus: "paid", saleStatus: "completed", deliveryRequired: false, totalAmount: "6000" },
        { customerID: 13, saleType: "online", paymentStatus: "paid", saleStatus: "completed", deliveryRequired: true, totalAmount: "8000" },
    ]).returning({ insertedId: SalesTable.saleID });

    console.log(`✅ Inserted ${sales.length} sales`);

    /* =====================================================
       6️⃣ INSERT SALE ITEMS
    ===================================================== */
    console.log("Seeding sale items...");
    await db.insert(SaleItemsTable).values([
        { saleID: 1, productID: 1, quantity: 1, buyingPrice: "90000", sellingPrice: "120000", profit: "30000" },
        { saleID: 1, productID: 5, quantity: 1, buyingPrice: "25000", sellingPrice: "35000", profit: "10000" },
        { saleID: 2, productID: 6, quantity: 2, buyingPrice: "5000", sellingPrice: "8000", profit: "6000" },
        { saleID: 2, productID: 8, quantity: 1, buyingPrice: "2500", sellingPrice: "4500", profit: "2000" },
        { saleID: 3, productID: 12, quantity: 1, buyingPrice: "25000", sellingPrice: "35000", profit: "10000" },
        { saleID: 4, productID: 19, quantity: 5, buyingPrice: "150", sellingPrice: "300", profit: "750" },
        { saleID: 4, productID: 20, quantity: 1, buyingPrice: "800", sellingPrice: "1500", profit: "700" },
        { saleID: 5, productID: 18, quantity: 3, buyingPrice: "300", sellingPrice: "600", profit: "900" },
        { saleID: 5, productID: 17, quantity: 2, buyingPrice: "800", sellingPrice: "1500", profit: "1400" },
        { saleID: 6, productID: 4, quantity: 1, buyingPrice: "50000", sellingPrice: "65000", profit: "15000" },
        { saleID: 7, productID: 13, quantity: 1, buyingPrice: "30000", sellingPrice: "40000", profit: "10000" },
        { saleID: 8, productID: 16, quantity: 10, buyingPrice: "500", sellingPrice: "900", profit: "4000" },
        { saleID: 9, productID: 10, quantity: 2, buyingPrice: "1500", sellingPrice: "2800", profit: "2600" },
        { saleID: 10, productID: 7, quantity: 1, buyingPrice: "6000", sellingPrice: "9000", profit: "3000" },
    ]);

    /* =====================================================
       7️⃣ INSERT PAYMENTS
    ===================================================== */
    console.log("Seeding payments...");
    await db.insert(PaymentsTable).values([
        { saleID: 1, merchantRequestID: "MR-001", checkoutRequestID: "CR-001", mpesaReceiptNumber: "MPESA001", phoneNumber: "0745678901", status: "paid", amount: "128000" },
        { saleID: 2, phoneNumber: "0756789012", status: "paid", amount: "45000" },
        { saleID: 3, merchantRequestID: "MR-003", checkoutRequestID: "CR-003", mpesaReceiptNumber: "MPESA003", phoneNumber: "0789012345", status: "paid", amount: "35000" },
        { saleID: 4, phoneNumber: "0711111111", status: "pending", amount: "2800" },
        { saleID: 5, merchantRequestID: "MR-005", checkoutRequestID: "CR-005", mpesaReceiptNumber: "MPESA005", phoneNumber: "0722222222", status: "paid", amount: "9200" },
        { saleID: 6, merchantRequestID: "MR-006", checkoutRequestID: "CR-006", mpesaReceiptNumber: "MPESA006", phoneNumber: "0745678901", status: "paid", amount: "65000" },
        { saleID: 7, phoneNumber: "0756789012", status: "paid", amount: "35000" },
        { saleID: 8, merchantRequestID: "MR-008", checkoutRequestID: "CR-008", phoneNumber: "0789012345", status: "pending", amount: "15000" },
        { saleID: 9, phoneNumber: "0733333333", status: "paid", amount: "6000" },
        { saleID: 10, merchantRequestID: "MR-010", checkoutRequestID: "CR-010", mpesaReceiptNumber: "MPESA010", phoneNumber: "0744444444", status: "paid", amount: "8000" },
    ]);

    /* =====================================================
       8️⃣ INSERT DELIVERIES
    ===================================================== */
    console.log("Seeding deliveries...");
    await db.insert(DeliveriesTable).values([
        { saleID: 1, deliveryAgentID: 5, deliveryFee: "500", status: "delivered" },
        { saleID: 3, deliveryAgentID: 6, deliveryFee: "350", status: "delivered" },
        { saleID: 5, deliveryAgentID: 5, deliveryFee: "200", status: "in_transit" },
        { saleID: 6, deliveryAgentID: 6, deliveryFee: "400", status: "pending" },
        { saleID: 8, deliveryAgentID: 5, deliveryFee: "150", status: "pending" },
        { saleID: 10, deliveryAgentID: 6, deliveryFee: "250", status: "in_transit" },
    ]);

    /* =====================================================
       9️⃣ INSERT STOCK MOVEMENTS
    ===================================================== */
    console.log("Seeding stock movements...");
    await db.insert(StockMovementsTable).values([
        // Purchases
        { productID: 1, type: "purchase", quantity: 20, referenceID: 1 },
        { productID: 2, type: "purchase", quantity: 15, referenceID: 2 },
        { productID: 3, type: "purchase", quantity: 10, referenceID: 3 },
        { productID: 4, type: "purchase", quantity: 25, referenceID: 4 },
        { productID: 5, type: "purchase", quantity: 30, referenceID: 5 },
        { productID: 6, type: "purchase", quantity: 50, referenceID: 6 },
        { productID: 7, type: "purchase", quantity: 40, referenceID: 7 },
        { productID: 8, type: "purchase", quantity: 60, referenceID: 8 },
        { productID: 9, type: "purchase", quantity: 30, referenceID: 9 },
        { productID: 10, type: "purchase", quantity: 45, referenceID: 10 },
        { productID: 11, type: "purchase", quantity: 20, referenceID: 11 },
        { productID: 12, type: "purchase", quantity: 10, referenceID: 12 },
        { productID: 13, type: "purchase", quantity: 8, referenceID: 13 },
        { productID: 14, type: "purchase", quantity: 35, referenceID: 14 },
        { productID: 15, type: "purchase", quantity: 18, referenceID: 15 },
        { productID: 16, type: "purchase", quantity: 100, referenceID: 16 },
        { productID: 17, type: "purchase", quantity: 80, referenceID: 17 },
        { productID: 18, type: "purchase", quantity: 150, referenceID: 18 },
        { productID: 19, type: "purchase", quantity: 200, referenceID: 19 },
        { productID: 20, type: "purchase", quantity: 40, referenceID: 20 },
        
        // Sales (negative quantities)
        { productID: 1, type: "sale", quantity: -1, referenceID: 1 },
        { productID: 5, type: "sale", quantity: -1, referenceID: 1 },
        { productID: 6, type: "sale", quantity: -2, referenceID: 2 },
        { productID: 8, type: "sale", quantity: -1, referenceID: 2 },
        { productID: 12, type: "sale", quantity: -1, referenceID: 3 },
        { productID: 19, type: "sale", quantity: -5, referenceID: 4 },
        { productID: 20, type: "sale", quantity: -1, referenceID: 4 },
        { productID: 18, type: "sale", quantity: -3, referenceID: 5 },
        { productID: 17, type: "sale", quantity: -2, referenceID: 5 },
        { productID: 4, type: "sale", quantity: -1, referenceID: 6 },
        { productID: 13, type: "sale", quantity: -1, referenceID: 7 },
        { productID: 16, type: "sale", quantity: -10, referenceID: 8 },
        { productID: 10, type: "sale", quantity: -2, referenceID: 9 },
        { productID: 7, type: "sale", quantity: -1, referenceID: 10 },
    ]);

    /* =====================================================
       10️⃣ INSERT EXPENSES
    ===================================================== */
    console.log("Seeding expenses...");
    await db.insert(ExpensesTable).values([
        { description: "Electricity bill", amount: "15000", category: "Utilities", incurredAt: new Date() },
        { description: "Internet service", amount: "5000", category: "Utilities", incurredAt: new Date() },
        { description: "Office rent", amount: "50000", category: "Rent", incurredAt: new Date() },
        { description: "Staff salaries", amount: "120000", category: "Salaries", incurredAt: new Date() },
        { description: "Marketing campaign", amount: "25000", category: "Marketing", incurredAt: new Date() },
        { description: "Cleaning supplies", amount: "3000", category: "Supplies", incurredAt: new Date() },
        { description: "Equipment maintenance", amount: "8000", category: "Maintenance", incurredAt: new Date() },
        { description: "Software licenses", amount: "12000", category: "Technology", incurredAt: new Date() },
        { description: "Transportation", amount: "4500", category: "Logistics", incurredAt: new Date() },
        { description: "Stationery supplies", amount: "2000", category: "Office", incurredAt: new Date() },
    ]);

    console.log("✅ Seeding to database completed successfully!");
    process.exit(0);
}

seed().catch((error) => {
    console.error("❌ Seeding failed:", error);
    process.exit(1);
});