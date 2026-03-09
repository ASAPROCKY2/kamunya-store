import "dotenv/config";
import { drizzle } from "drizzle-orm/node-postgres";
import { Client } from "pg";
import * as schema from "./schema";

// PostgreSQL client with SSL
export const client = new Client({
    connectionString: process.env.DATABASE_URL,
    ssl: {
        rejectUnauthorized: false, // required for Neon
    },
});

// Connect to the database
const main = async () => {
    try {
        await client.connect();
        console.log("Connected to the database");
    } catch (error) {
        console.error("Error connecting to the database:", error);
        process.exit(1); // exit if connection fails
    }
};
main();

// Drizzle ORM instance
const db = drizzle(client, { schema, logger: true });

export default db;