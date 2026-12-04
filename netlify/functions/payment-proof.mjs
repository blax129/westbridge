import { randomToken, receiptNumber, response, saveRecord } from "./_payment-store.mjs";

export default async (request) => {
  if (request.method === "OPTIONS") return new Response(null, { status: 204 });
  if (request.method !== "POST") return response({ error: "Method not allowed" }, 405);

  try {
    const body = await request.json();
    if (!body.applicationId || !body.screenshotUrl || !body.applicantEmail) {
      return response({ error: "Application ID, applicant email, and screenshot are required." }, 400);
    }
    const record = {
      access_token: randomToken(),
      receipt_number: receiptNumber(),
      application_id: String(body.applicationId),
      applicant_name: String(body.applicantName || "Applicant"),
      applicant_email: String(body.applicantEmail).trim(),
      property_address: String(body.propertyAddress || ""),
      screenshot_url: String(body.screenshotUrl),
      cloudinary_public_id: body.publicId || null,
      amount_cents: Number.isInteger(body.amountCents) ? body.amountCents : null,
      amount_display: Number.isInteger(body.amountCents) ? `$${(body.amountCents / 100).toFixed(2)}` : "Pending review",
      status: "pending",
      submitted_at: new Date().toISOString(),
      confirmed_at: null,
      rejected_at: null,
      receipt_sent_at: null
    };
    await saveRecord(record);
    return response({ receipt_number: record.receipt_number, access_token: record.access_token, amount_display: record.amount_display });
  } catch (error) {
    console.error("payment-proof failed", error);
    return response({ error: "Could not save payment proof." }, 500);
  }
};
