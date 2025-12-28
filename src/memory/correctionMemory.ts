import { db } from "../db/database";

// Create table
export function createCorrectionMemoryTable() {
  db.run(`
    CREATE TABLE IF NOT EXISTS correction_memory (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      vendor TEXT NOT NULL,
      issueType TEXT NOT NULL,
      rule TEXT NOT NULL,
      confidence REAL DEFAULT 0.5,
      createdAt TEXT DEFAULT CURRENT_TIMESTAMP,
      updatedAt TEXT DEFAULT CURRENT_TIMESTAMP
    )
  `);
}

// Insert correction memory
export function insertCorrectionMemory(
  vendor: string,
  issueType: string,
  rule: string,
  confidence: number = 0.6
) {
  db.run(
    `
    INSERT INTO correction_memory (vendor, issueType, rule, confidence)
    VALUES (?, ?, ?, ?)
    `,
    [vendor, issueType, rule, confidence]
  );
}

// Read correction memory
export function getCorrectionMemory(
  vendor: string,
  issueType: string
): Promise<any[]> {
  return new Promise((resolve, reject) => {
    db.all(
      `
      SELECT * FROM correction_memory
      WHERE vendor = ? AND issueType = ?
      `,
      [vendor, issueType],
      (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      }
    );
  });
}
