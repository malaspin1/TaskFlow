import dotenv from "dotenv";
import { fileURLToPath } from "node:url";
import mysql from "mysql2";

dotenv.config({
  path: fileURLToPath(new URL("../../../.env", import.meta.url)),
});

const pool = mysql.createPool({
  connectionLimit: Number(process.env.DB_CONNECTION_LIMIT) || 10,
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  ssl: {
    rejectUnauthorized: false,
  },
});

export default pool;