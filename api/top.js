// Top 100 lagu paling banyak di-like di UlyraBlox.
// GET /api/top?key=<browserKey> -> { songs: [{...meta, likes, likedByMe}] }
const { redis } = require("./_redis");

module.exports = async (req, res) => {
  try {
    const key = /^[A-Za-z0-9_-]{8,64}$/.test(String(req.query.key || ""))
      ? String(req.query.key)
      : null;
    const flat = await redis(["ZREVRANGE", "likes:rank", 0, 99, "WITHSCORES"]);
    const entries = [];
    for (let i = 0; i + 1 < (flat || []).length; i += 2) {
      entries.push({ id: String(flat[i]), likes: parseInt(flat[i + 1], 10) || 0 });
    }
    const songs = [];
    for (const e of entries) {
      if (e.likes <= 0) continue;
      let meta = null;
      const raw = await redis(["GET", `likes:meta:${e.id}`]);
      if (raw) {
        try {
          meta = JSON.parse(raw);
        } catch (_) {}
      }
      if (!meta) {
        meta = { id: Number(e.id), title: `Song ${e.id}`, artist: "", genre: "", duration: 0, cover: null, upVotePercent: null };
      }
      const likedByMe = key
        ? (await redis(["SISMEMBER", `likes:users:${e.id}`, key])) === 1
        : false;
      songs.push({ ...meta, likes: e.likes, likedByMe });
    }
    return res.status(200).json({ songs });
  } catch (e) {
    if (e.code === "database_not_configured") {
      return res.status(503).json({
        error: "database_not_configured",
        songs: [],
        message:
          "Database like belum tersambung. Tambahkan Upstash Redis di Vercel (Storage), lalu redeploy.",
      });
    }
    return res.status(500).json({ error: "top_failed", songs: [], message: String(e.message || e) });
  }
};
