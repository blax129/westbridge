import { getRecord, response } from "./_payment-store.mjs";

export default async (request) => {
  if (request.method === "OPTIONS") return new Response(null, { status: 204 });
  const token = new URL(request.url).searchParams.get("token");
  if (!token) return response({ error: "Receipt token is required." }, 400);
  const record = await getRecord(token);
  if (!record) return response({ error: "Receipt not found." }, 404);
  return response(record);
};
