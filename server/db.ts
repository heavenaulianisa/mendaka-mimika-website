import dotenv from "dotenv";
import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import * as schema from "../shared/schema";

// Load environment variables
dotenv.config();

// Validate DATABASE_URL
if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL must be set");
}

// Create a connection pool to the MySQL databasey
const pool = mysql.createPool({
  host: process.env.DB_HOST || "127.0.0.1", // Default to localhost
  user: process.env.DB_USER || "root", // Default to root
  password: process.env.DB_PASSWORD || "Admin123", // Default password
  database: process.env.DB_NAME || "atuka_db", // Default database name
  port: parseInt(process.env.DB_PORT || "3306"), // Default MySQL port
});

// Initialize Drizzle ORM with the MySQL connection pool
export const db = drizzle(pool, { schema, mode: "default" });
