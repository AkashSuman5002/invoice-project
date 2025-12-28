import { createVendorMemoryTable } from "./memory/vendorMemory";
import { createCorrectionMemoryTable } from "./memory/correctionMemory";
import { createResolutionMemoryTable } from "./memory/resolutionMemory";
import { processInvoice } from "./engine/invoiceProcessor";

createVendorMemoryTable();
createCorrectionMemoryTable();
createResolutionMemoryTable();

const invoice = {
  invoiceId: "TEST-001",
  vendor: "Supplier GmbH",
  fields: {
    invoiceNumber: "INV-TEST-001",
    invoiceDate: "10.01.2024",
    serviceDate: null
  },
  confidence: 0.5,
  rawText:
    "Rechnung\nRechnungsnr: INV-TEST-001\nRechnungsdatum: 10.01.2024\nLeistungsdatum: 08.01.2024"
};

(async () => {
  console.log("=== FIRST RUN ===");
  console.log(await processInvoice(invoice));

  console.log("\n=== SECOND RUN (SAME INVOICE) ===");
  console.log(await processInvoice(invoice));
})();
