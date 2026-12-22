// Helper Upstash Redis REST. Env dari integrasi Vercel Storage (Upstash)
// atau manual: UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN,
// juga menerima nama lama KV_REST_API_URL / KV_REST_API_TOKEN.
function redisConfig() {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  if (!url || !token) return null;
  return { url: url.replace(/\/$/, ""), token };
}

async function redis(command) {
  const cfg = redisConfig();
  if (!cfg) {
    const err = new Error("database_not_configured");
    err.code = "database_not_configured";
    throw err;
  }
  const res = await fetch(cfg.url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(command),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.error) {
    throw new Error(data.error || `redis_http_${res.status}`);
  }
  return data.result;
}

module.exports = { redis, redisConfig };
