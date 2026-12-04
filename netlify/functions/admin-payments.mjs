import { store, authorized, corsHeaders, getRecord, response, saveRecord } from "./_payment-store.mjs";

async function listRecords() {
  const { blobs } = await store.list({ prefix: "payment/" });
  const records = [];
  for (const blob of blobs) {
    const record = await store.get(blob.key, { type: "json", consistency: "strong" });
    if (record) records.push(record);
  }
  return records.sort((a, b) => (a.status === "pending" ? -1 : 1) - (b.status === "pending" ? -1 : 1) || new Date(b.submitted_at) - new Date(a.submitted_at));
}

async function sendReceipt(record, request) {
  const template = process.env.EMAILJS_RECEIPT_TEMPLATE_ID;
  if (!template) throw new Error("EMAILJS_RECEIPT_TEMPLATE_ID is not configured.");
  if (record.receipt_sent_at) return record;
  const siteUrl = process.env.SITE_URL || new URL(request.url).origin;
  const receiptUrl = `${siteUrl}/receipt.html?token=${encodeURIComponent(record.access_token)}&lang=es`;
  const emailResponse = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      service_id: process.env.EMAILJS_SERVICE_ID,
      template_id: template,
      user_id: process.env.EMAILJS_PUBLIC_KEY,
      template_params: {
        to_email: record.applicant_email,
        recipient_email: record.applicant_email,
        email: record.applicant_email,
        applicant_email: record.applicant_email,
        applicant_name: record.applicant_name,
        application_id: record.application_id,
        receipt_number: record.receipt_number,
        amount: record.amount_display,
        amount_display: record.amount_display,
        receipt_url: receiptUrl,
        subject: "Payment received — Westbridge Properties",
        message: `Your payment has been received and confirmed. View your receipt: ${receiptUrl}`
      }
    })
  });
  if (!emailResponse.ok) throw new Error(`Receipt email failed (${emailResponse.status}).`);
  record.receipt_sent_at = new Date().toISOString();
  await saveRecord(record);
  return record;
}

export default async (request) => {
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: corsHeaders() });
  try {
    const body = await request.json();
    if (!authorized(body)) return response({ error: "Unauthorized" }, 401);
    const action = body.action || "list";
    if (action === "list") return response(await listRecords());
    const record = await getRecord(String(body.accessToken || ""));
    if (!record) return response({ error: "Payment proof not found." }, 404);
    if (action === "confirm") {
      if (record.status === "rejected") return response({ error: "Cannot confirm a rejected payment." }, 409);
      record.status = "paid";
      record.confirmed_at = record.confirmed_at || new Date().toISOString();
      if (Number.isInteger(body.amountCents)) {
        record.amount_cents = body.amountCents;
        record.amount_display = `$${(body.amountCents / 100).toFixed(2)}`;
      }
      await saveRecord(record);
      return response(record);
    }
    if (action === "reject") {
      if (record.status === "paid") return response({ error: "Cannot reject a paid payment." }, 409);
      record.status = "rejected";
      record.rejected_at = record.rejected_at || new Date().toISOString();
      await saveRecord(record);
      return response(record);
    }
    if (action === "send-receipt") {
      if (record.status !== "paid") return response({ error: "Confirm the payment before sending a receipt." }, 409);
      return response(await sendReceipt(record, request));
    }
    return response({ error: "Unknown action." }, 400);
  } catch (error) {
    console.error("admin-payments failed", error);
    return response({ error: error.message || "Admin request failed." }, 500);
  }
};
