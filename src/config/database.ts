// TODO: Setup koneksi SQLite disini

import sqlite3 from "sqlite3";
import { open, Database } from "sqlite";
import fs from "fs";
import path from "path";

export let db: Database<sqlite3.Database, sqlite3.Statement>;

export const initDatabase = async () => {
  const dbDir = path.resolve(__dirname, "../database");
  const dbPath = path.join(dbDir, "database.sqlite");

  if (!fs.existsSync(dbDir)) {
    fs.mkdirSync(dbDir, { recursive: true });
    console.log(`📁 Folder database dibuat: ${dbDir}`);
  }

  db = await open({
    filename: dbPath,
    driver: sqlite3.Database,
  });

  // TABEL TODO
  await db.exec(`
    CREATE TABLE IF NOT EXISTS todolist (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      deskripsi TEXT NOT NULL
    );
  `);

  // TABEL USERS (AUTH)
  await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `);

  console.log("✅ Database siap di:", dbPath);
};

export const getDb = () => {
  if (!db)
    throw new Error(
      "❌ Database belum diinisialisasi. Jalankan initDatabase() dulu."
    );
  return db;
};
