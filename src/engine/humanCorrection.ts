import {
  getVendorMemory,
  updateVendorMemoryConfidence
} from "../memory/vendorMemory";

export async function applyHumanCorrection(
  vendor: string,
  approved: boolean
) {
  const memories = await getVendorMemory(vendor);

  for (const memory of memories) {
    let updatedConfidence = memory.confidence;

    if (approved) {
      updatedConfidence = Math.min(1, memory.confidence + 0.1);
    } else {
      updatedConfidence = Math.max(0, memory.confidence - 0.2);
    }

    updateVendorMemoryConfidence(memory.id, updatedConfidence);
  }
}
