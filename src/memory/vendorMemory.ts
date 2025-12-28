import { db } from "../db/database";

export function createVendorMemoryTable() {
  db.run(`
    CREATE TABLE IF NOT EXISTS vendor_memory (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      vendor TEXT NOT NULL,
      memoryKey TEXT NOT NULL,
      memoryValue TEXT NOT NULL,
      confidence REAL DEFAULT 0.5,
      createdAt TEXT DEFAULT CURRENT_TIMESTAMP,
      updatedAt TEXT DEFAULT CURRENT_TIMESTAMP
    )
  `);
}
// Insert new vendor memory
export function insertVendorMemory(
  vendor: string,
  memoryKey: string,
  memoryValue: string,
  confidence: number = 0.6
) {
  db.run(
    `
    INSERT INTO vendor_memory (vendor, memoryKey, memoryValue, confidence)
    VALUES (?, ?, ?, ?)
    `,
    [vendor, memoryKey, memoryValue, confidence]
  );
}
// Get vendor memory by vendor name
export function getVendorMemory(vendor: string): Promise<any[]> {
  return new Promise((resolve, reject) => {
    db.all(
      `
      SELECT * FROM vendor_memory
      WHERE vendor = ?
      `,
      [vendor],
      (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      }
    );
  });
}
// Update confidence of vendor memory
export function updateVendorMemoryConfidence(
  id: number,
  newConfidence: number
) {
  db.run(
    `
    UPDATE vendor_memory
    SET confidence = ?, updatedAt = CURRENT_TIMESTAMP
    WHERE id = ?
    `,
    [newConfidence, id]
  );
}
