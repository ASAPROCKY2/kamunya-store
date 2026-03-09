import "dotenv/config";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import db, { client } from "./db";
import path from "path";

// Make path absolute and case-correct
const migrationsFolder = path.join(__dirname, "migrations");

async function migration() {
    console.log("......Migrations Started......");
    try {
        await migrate(db, { migrationsFolder });
        console.log("......Migrations Completed......");
    } catch (error) {
        console.error("Migration failed:", error);
        process.exit(1); // Exit on error
    } finally {
        await client.end();
        process.exit(0); // Exit successfully
    }
}

migration();