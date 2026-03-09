import mysql from "mysql2";
import dotenv from "dotenv";

dotenv.config();

let db;

try {

  db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    connectionLimit: 10
  });

  console.log("MySQL Connected");

} catch (error) {
  console.error("Database Connection Error:", error.message);
}

export default db;