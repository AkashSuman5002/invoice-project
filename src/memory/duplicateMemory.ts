import { db } from "../db/database";

export function saveProcessedInvoice(
  invoiceId: string,
  vendor: string,
  invoiceNumber: string,
  invoiceDate: string
) {
  db.run(
    `
    INSERT INTO processed_invoices
    (invoiceId, vendor, invoiceNumber, invoiceDate)
    VALUES (?, ?, ?, ?)
    `,
    [invoiceId, vendor, invoiceNumber, invoiceDate]
  );
}

export function isDuplicateInvoice(
  vendor: string,
  invoiceNumber: string
): Promise<boolean> {
  return new Promise((resolve) => {
    db.get(
      `
      SELECT id FROM processed_invoices
      WHERE vendor = ? AND invoiceNumber = ?
      `,
      [vendor, invoiceNumber],
      (err, row) => {
        if (err) {
          console.error(err);
          resolve(false);
        } else {
          resolve(!!row);
        }
      }
    );
  });
}
