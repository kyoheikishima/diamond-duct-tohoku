export async function onRequestGet({ env }) {
  return new Response(JSON.stringify({ ok: true }))
}
