import sqlite3 from "sqlite3";

export const db = new sqlite3.Database("memory.db");

db.serialize(() => {
  console.log("✅ Connected to SQLite database");

  db.run(`
    CREATE TABLE IF NOT EXISTS processed_invoices (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      invoiceId TEXT,
      vendor TEXT,
      invoiceNumber TEXT,
      invoiceDate TEXT,
      createdAt TEXT DEFAULT CURRENT_TIMESTAMP
    )
  `);
});
