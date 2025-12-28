import { insertResolutionMemory } from "../memory/resolutionMemory";
import { applyHumanCorrection } from "./humanCorrection";

export async function applyResolution(
  invoiceId: string,
  vendor: string,
  decision: "approved" | "rejected"
) {
  // Store final decision
  insertResolutionMemory(invoiceId, vendor, decision);

  // Reinforce / decay vendor memory
  await applyHumanCorrection(vendor, decision === "approved");
}
