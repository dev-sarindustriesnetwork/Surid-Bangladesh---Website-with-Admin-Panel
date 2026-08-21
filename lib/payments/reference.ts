import "server-only";
import crypto from "node:crypto";

export function donationReference(prefix: string = "DON") {
  const date = new Date();
  return `SURID-${prefix}-${date.getUTCFullYear()}-${String(date.getUTCMonth()+1).padStart(2,"0")}-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
}

export function receiptNumber() {
  return `SURID-RCP-${new Date().getUTCFullYear()}-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
}

export const generateDonationReference = donationReference;
export const generateReceiptNumber = receiptNumber;
