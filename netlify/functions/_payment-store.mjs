import { getStore } from "@netlify/blobs";

export const store = getStore("westbridge-payments");

export function response(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" }
  });
}

export function randomToken(bytes = 24) {
  const values = new Uint8Array(bytes);
  crypto.getRandomValues(values);
  return Array.from(values, (value) => value.toString(16).padStart(2, "0")).join("");
}

export function receiptNumber() {
  return `WB-${new Date().toISOString().slice(0, 10).replaceAll("-", "")}-${randomToken(4).toUpperCase()}`;
}

export async function getRecord(token) {
  return store.get(`payment/${token}`, { type: "json", consistency: "strong" });
}

export async function saveRecord(record) {
  await store.setJSON(`payment/${record.access_token}`, record);
  return record;
}

export function authorized(body) {
  return Boolean(process.env.ADMIN_PASSWORD && body?.password === process.env.ADMIN_PASSWORD);
}

export function corsHeaders() {
  return {
    "Access-Control-Allow-Origin": process.env.SITE_URL || "https://westbproperty.com",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS"
  };
}
