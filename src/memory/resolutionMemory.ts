import { db } from "../db/database";

// Create table
export function createResolutionMemoryTable() {
  db.run(`
    CREATE TABLE IF NOT EXISTS resolution_memory (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      invoiceId TEXT NOT NULL,
      vendor TEXT NOT NULL,
      decision TEXT NOT NULL,
      confidenceImpact REAL,
      createdAt TEXT DEFAULT CURRENT_TIMESTAMP
    )
  `);
}

// Insert resolution decision
export function insertResolutionMemory(
  invoiceId: string,
  vendor: string,
  decision: "approved" | "rejected"
) {
  const confidenceImpact = decision === "approved" ? 0.1 : -0.2;

  db.run(
    `
    INSERT INTO resolution_memory
    (invoiceId, vendor, decision, confidenceImpact)
    VALUES (?, ?, ?, ?)
    `,
    [invoiceId, vendor, decision, confidenceImpact]
  );
}
