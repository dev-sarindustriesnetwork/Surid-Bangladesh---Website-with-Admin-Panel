import dotenv from "dotenv";
import mysql from "mysql2/promise";
import crypto from "node:crypto";

dotenv.config({ path: ".env.local" });
dotenv.config();

const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
const password = process.env.ADMIN_PASSWORD;
const databaseUrl = process.env.DATABASE_URL;

if (!email || !password || !databaseUrl) {
  throw new Error("Set ADMIN_EMAIL, ADMIN_PASSWORD and DATABASE_URL before provisioning.");
}

const salt = crypto.randomBytes(16).toString("hex");
const derived = crypto.pbkdf2Sync(password, salt, 210000, 32, "sha256").toString("hex");
const passwordHash = `pbkdf2_sha256$210000$${salt}$${derived}`;

const pool = mysql.createPool(databaseUrl);
await pool.execute(
  `INSERT INTO users (email, name, password_hash, role, is_active)
   VALUES (?, ?, ?, 'SUPER_ADMIN', 1)
   ON DUPLICATE KEY UPDATE password_hash = VALUES(password_hash), role = 'SUPER_ADMIN', is_active = 1`,
  [email, "SURID Administrator", passwordHash],
);
await pool.end();
console.log(`Admin provisioned: ${email}`);
