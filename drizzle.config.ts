import mysql from "mysql2/promise";
import { drizzle } from "drizzle-orm/mysql2";

const pool = mysql.createPool({
  host: "127.0.0.1",
  user: "root",
  password: "Admin123",
  database: "atuka_db",
});

export const db = drizzle(pool);