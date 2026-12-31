const CORS = { "access-control-allow-origin": "*", "access-control-allow-headers": "content-type", "access-control-allow-methods": "GET,POST,OPTIONS" };
const json = (data, status = 200) => Response.json(data, { status, headers: CORS });

export const onRequestOptions = () => new Response(null, { headers: CORS });

export async function onRequestGet({ request, env }) {
  const me = new URL(request.url).searchParams.get("id") || "";
  const { results } = await env.DB.prepare("SELECT id, name, score FROM scores ORDER BY score DESC LIMIT 20").all();
  return json(results.map(r => ({ name: r.name, score: r.score, me: r.id === me })));
}

export async function onRequestPost({ request, env }) {
  let b;
  try { b = await request.json(); } catch { return json({ error: "json" }, 400); }
  const id = String(b.id || "");
  const name = String(b.name || "").trim().slice(0, 14);
  const score = Number(b.score);
  if (!/^[a-z0-9]{8,40}$/.test(id) || !name || !Number.isInteger(score) || score < 0 || score > 1000000)
    return json({ error: "invalide" }, 400);
  await env.DB.prepare(
    "INSERT INTO scores (id, name, score) VALUES (?1, ?2, ?3) ON CONFLICT(id) DO UPDATE SET name = ?2, score = MAX(score, ?3)"
  ).bind(id, name, score).run();
  return json({ ok: true });
}
