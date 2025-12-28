import { getVendorMemory } from "../memory/vendorMemory";
import { getCorrectionMemory } from "../memory/correctionMemory";
import {
  isDuplicateInvoice,
  saveProcessedInvoice
} from "../memory/duplicateMemory";

export async function processInvoice(invoice: any) {
  const auditTrail: any[] = [];
  let reasoning = "";
  let confidenceScore = invoice.confidence ?? 0.5;
  const proposedCorrections: string[] = [];

  // =========================
  // STEP 0: DUPLICATE CHECK
  // =========================
  const duplicate = await isDuplicateInvoice(
    invoice.vendor,
    invoice.fields?.invoiceNumber
  );

  if (duplicate) {
    auditTrail.push({
      step: "decide",
      timestamp: new Date().toISOString(),
      details: "Duplicate invoice detected"
    });

    return {
      normalizedInvoice: invoice.fields,
      proposedCorrections: [],
      requiresHumanReview: true,
      reasoning: "Duplicate invoice detected based on vendor and invoice number.",
      confidenceScore: Number(confidenceScore.toFixed(2)),
      memoryUpdates: [],
      auditTrail
    };
  }

  // =========================
  // STEP 1: RECALL VENDOR MEMORY
  // =========================
  const vendorMemories = await getVendorMemory(invoice.vendor);

  auditTrail.push({
    step: "recall",
    timestamp: new Date().toISOString(),
    details: `Fetched ${vendorMemories.length} vendor memories`
  });

  // =========================
  // STEP 2: APPLY VENDOR MEMORY
  // (serviceDate from Leistungsdatum)
  // =========================
  for (const memory of vendorMemories) {
    if (
      memory.memoryKey === "serviceDateLabel" &&
      !invoice.fields.serviceDate &&
      invoice.rawText.includes(memory.memoryValue)
    ) {
      const match = invoice.rawText.match(/\d{2}\.\d{2}\.\d{4}/);

      if (match) {
        invoice.fields.serviceDate = match[0];
        confidenceScore += 0.05;

        proposedCorrections.push(
          "serviceDate auto-filled using vendor memory"
        );

        reasoning += `serviceDate filled from vendor memory (${memory.memoryValue}). `;

        auditTrail.push({
          step: "apply",
          timestamp: new Date().toISOString(),
          details: `serviceDate extracted using label ${memory.memoryValue}`
        });
      }
    }
  }

  // =========================
  // STEP 3: APPLY CORRECTION MEMORY
  // (VAT INCLUDED LOGIC)
  // =========================
  const vatMemories = await getCorrectionMemory(
    invoice.vendor,
    "VAT_INCLUDED"
  );

  if (
    vatMemories.length > 0 &&
    (invoice.rawText.toLowerCase().includes("mwst") ||
      invoice.rawText.toLowerCase().includes("vat"))
  ) {
    confidenceScore += 0.05;

    proposedCorrections.push(
      "VAT included detected – tax recalculation suggested"
    );

    reasoning += "VAT included pattern applied using correction memory. ";

    auditTrail.push({
      step: "apply",
      timestamp: new Date().toISOString(),
      details: "VAT included detected from correction memory"
    });
  }

  // =========================
  // STEP 4: DECISION
  // =========================
  const requiresHumanReview = confidenceScore < 0.8;

  auditTrail.push({
    step: "decide",
    timestamp: new Date().toISOString(),
    details: requiresHumanReview
      ? "Low confidence – sent for human review"
      : "High confidence – auto accepted"
  });

  // =========================
  // STEP 5: SAVE PROCESSED INVOICE
  // =========================
  saveProcessedInvoice(
    invoice.invoiceId,
    invoice.vendor,
    invoice.fields.invoiceNumber,
    invoice.fields.invoiceDate
  );

  // =========================
  // FINAL OUTPUT (FLOWBIT CONTRACT)
  // =========================
  return {
    normalizedInvoice: invoice.fields,
    proposedCorrections,
    requiresHumanReview,
    reasoning,
    confidenceScore: Number(confidenceScore.toFixed(2)),
    memoryUpdates: [],
    auditTrail
  };
}
