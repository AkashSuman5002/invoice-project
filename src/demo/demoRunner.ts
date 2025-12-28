import { processInvoice } from "../engine/invoiceProcessor";
import { insertVendorMemory } from "../memory/vendorMemory";
import { insertCorrectionMemory } from "../memory/correctionMemory";

// STEP 1: First invoice (no memory)
const invoice1 = {
  invoiceId: "INV-A-001",
  vendor: "Supplier GmbH",
  fields: {
    invoiceNumber: "INV-2024-001",
    invoiceDate: "22.01.2024",
    serviceDate: null
  },
  confidence: 0.6,
  rawText: "Rechnung\nLeistungsdatum: 20.01.2024"
};

// STEP 2: Second invoice (same vendor)
const invoice2 = {
  invoiceId: "INV-A-003",
  vendor: "Supplier GmbH",
  fields: {
    invoiceNumber: "INV-2024-003",
    invoiceDate: "25.01.2024",
    serviceDate: null
  },
  confidence: 0.6,
  rawText: "Rechnung\nLeistungsdatum: 21.01.2024"
};

// STEP 3: VAT example
const invoice3 = {
  invoiceId: "INV-B-001",
  vendor: "Parts AG",
  fields: {
    invoiceNumber: "PA-7781",
    invoiceDate: "18.02.2024"
  },
  confidence: 0.7,
  rawText: "Invoice PA-7781\nMwSt. inkl."
};

(async () => {
  console.log("\n=== RUN 1: FIRST SUPPLIER INVOICE ===");
  console.log(await processInvoice(invoice1));

  // Human correction → store memory
  console.log("\n=== HUMAN CORRECTION APPLIED ===");
  insertVendorMemory(
    "Supplier GmbH",
    "serviceDateLabel",
    "Leistungsdatum"
  );

  console.log("\n=== RUN 2: SECOND SUPPLIER INVOICE (LEARNING APPLIED) ===");
  console.log(await processInvoice(invoice2));

  console.log("\n=== RUN 3: PARTS AG VAT INVOICE ===");
  insertCorrectionMemory("Parts AG", "VAT_INCLUDED", "Prices include VAT");
  console.log(await processInvoice(invoice3));
})();
