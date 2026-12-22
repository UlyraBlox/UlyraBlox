// Like lagu + hitungan like.
// Data di Upstash Redis:
//   likes:rank          sorted set, member = assetId, score = jumlah like
//   likes:users:{id}    set browser key yang sudah like (anti dobel)
//   likes:meta:{id}     JSON judul/artis/cover (diambil server dari Roblox,
//                       bukan dari client, supaya tidak bisa dipalsukan)
// GET  /api/like?ids=1,2,3&key=<browserKey>  -> { counts, liked }
// POST /api/like { id, key }                 -> { liked, count }
const { redis } = require("./_redis");

function cleanKey(k) {
  const s = String(k || "");
  return /^[A-Za-z0-9_-]{8,64}$/.test(s) ? s : null;
}

async function fetchMeta(id) {
  try {
    const res = await fetch(
      `https://apis.roblox.com/toolbox-service/v1/items/details?assetIds=${id}`,
      { headers: { "User-Agent": "UlyraBlox/1.0 (+https://vercel.app)" } }
    );
    if (!res.ok) return null;
    const data = await res.json();
    const d = (data.data || [])[0];
    if (!d || !d.asset) return null;
    const a = d.asset;
    const ad = a.audioDetails || {};
    let cover = null;
    try {
      const tr = await fetch(
        `https://thumbnails.roblox.com/v1/assets?assetIds=${id}&size=150x150&format=Png&isCircular=false`
      );
      const td = await tr.json();
      const t = (td.data || [])[0];
      if (t && t.state === "Completed") cover = t.imageUrl;
    } catch (_) {}
    return {
      id: a.id,
      title: ad.title || a.name || "Untitled",
      artist: ad.artist || (d.creator && d.creator.name) || "Unknown",
      genre: ad.musicGenre || "",
      duration: a.duration || 0,
      cover,
      upVotePercent:
        d.voting && typeof d.voting.upVotePercent === "number" ? d.voting.upVotePercent : null,
    };
  } catch (_) {
    return null;
  }
}

module.exports = async (req, res) => {
  try {
    if (req.method === "GET") {
      const ids = String(req.query.ids || "")
        .split(",")
        .filter((s) => /^\d{1,20}$/.test(s))
        .slice(0, 100);
      const key = cleanKey(req.query.key);
      const counts = {};
      const liked = {};
      for (const id of ids) {
        const score = await redis(["ZSCORE", "likes:rank", id]);
        counts[id] = score ? Math.max(0, parseInt(score, 10) || 0) : 0;
        liked[id] = key
          ? (await redis(["SISMEMBER", `likes:users:${id}`, key])) === 1
          : false;
      }
      return res.status(200).json({ counts, liked });
    }

    if (req.method === "POST") {
      const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
      const id = String(body.id || "");
      const key = cleanKey(body.key);
      if (!/^\d{1,20}$/.test(id) || !key) {
        return res.status(400).json({ error: "invalid_request" });
      }
      const already = (await redis(["SISMEMBER", `likes:users:${id}`, key])) === 1;
      let likedNow;
      if (already) {
        await redis(["SREM", `likes:users:${id}`, key]);
        await redis(["ZINCRBY", "likes:rank", -1, id]);
        likedNow = false;
      } else {
        await redis(["SADD", `likes:users:${id}`, key]);
        await redis(["ZINCRBY", "likes:rank", 1, id]);
        likedNow = true;
        const hasMeta = await redis(["EXISTS", `likes:meta:${id}`]);
        if (!hasMeta) {
          const meta = await fetchMeta(id);
          if (meta) await redis(["SET", `likes:meta:${id}`, JSON.stringify(meta)]);
        }
      }
      await redis(["ZREMRANGEBYSCORE", "likes:rank", "-inf", 0]);
      const score = await redis(["ZSCORE", "likes:rank", id]);
      const count = score ? Math.max(0, parseInt(score, 10) || 0) : 0;
      return res.status(200).json({ liked: likedNow, count });
    }

    return res.status(405).json({ error: "method_not_allowed" });
  } catch (e) {
    if (e.code === "database_not_configured") {
      return res.status(503).json({
        error: "database_not_configured",
        message:
          "Database like belum tersambung. Tambahkan Upstash Redis di Vercel (Storage), lalu redeploy.",
      });
    }
    return res.status(500).json({ error: "like_failed", message: String(e.message || e) });
  }
};
