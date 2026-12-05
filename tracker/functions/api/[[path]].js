// Cloudflare Pages Function: same-origin proxy to Blockscout (Base), read-only.
// Lets the tracker call "/api/addresses/..." without CORS issues, with 30s caching.
export async function onRequestGet({ params, request }) {
  const path = (params.path || []).join("/");
  if (!/^addresses\/0x[0-9a-fA-F]{40}(\/[a-z-]+)?$/.test(path)) {
    return new Response("Not allowed", { status: 400 });
  }
  const search = new URL(request.url).search;
  const upstream = await fetch(`https://base.blockscout.com/api/v2/${path}${search}`, {
    headers: { accept: "application/json" },
    cf: { cacheTtl: 30, cacheEverything: true }
  });
  return new Response(upstream.body, {
    status: upstream.status,
    headers: { "content-type": "application/json", "cache-control": "private, max-age=30" }
  });
}
