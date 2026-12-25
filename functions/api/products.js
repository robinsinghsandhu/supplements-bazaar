const headers = { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" };
export async function onRequestGet({ env }) {
  if (!env.DB) return Response.json({ error: "Catalogue unavailable" }, { status: 503, headers });
  try {
    const { results } = await env.DB.prepare("SELECT id, name_en, name_hi, category, description_en, description_hi, price_paise, servings, protein_g FROM products WHERE published = 1 AND verification_status = 'verified' ORDER BY name_en LIMIT 100").all();
    return Response.json({ products: results }, { headers });
  } catch {
    return Response.json({ error: "Catalogue unavailable" }, { status: 503, headers });
  }
}
