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
    return response({ error: "Unknown action." }, 400);
  } catch (error) {
    console.error("admin-payments failed", error);
    return response({ error: error.message || "Admin request failed." }, 500);
  }
};
