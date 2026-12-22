// Proxy pencarian lagu Creator Store Roblox.
// API Roblox tidak mengirim header CORS, jadi browser tidak bisa fetch
// langsung; function ini meneruskan request dari server Vercel.
const UA = { "User-Agent": "UlyraBlox/1.0 (+https://vercel.app)" };

async function getJson(url) {
  const res = await fetch(url, { headers: UA });
  if (!res.ok) throw new Error(`roblox_http_${res.status}`);
  return res.json();
}

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "s-maxage=120, stale-while-revalidate=600");
  try {
    const keyword = String(req.query.keyword || "").slice(0, 80);
    const cursor = String(req.query.cursor || "").slice(0, 300);
    let url =
      "https://apis.roblox.com/toolbox-service/v1/marketplace/3?limit=30&sortType=Relevance";
    if (keyword) url += `&keyword=${encodeURIComponent(keyword)}`;
    if (cursor) url += `&cursor=${encodeURIComponent(cursor)}`;

    const search = await getJson(url);
    const ids = (search.data || []).map((d) => d.id).filter(Boolean);
    if (!ids.length) {
      return res.status(200).json({ songs: [], nextPageCursor: null, totalResults: 0 });
    }

    const [details, thumbs] = await Promise.all([
      getJson(
        `https://apis.roblox.com/toolbox-service/v1/items/details?assetIds=${ids.join(",")}`
      ).catch(() => ({ data: [] })),
      getJson(
        `https://thumbnails.roblox.com/v1/assets?assetIds=${ids.join(",")}&size=150x150&format=Png&isCircular=false`
      ).catch(() => ({ data: [] })),
    ]);

    const thumbById = {};
    for (const t of thumbs.data || []) {
      if (t.state === "Completed" && t.imageUrl) thumbById[t.targetId] = t.imageUrl;
    }

    const songs = (details.data || [])
      .filter((d) => d.asset && d.asset.id)
      .map((d) => {
        const a = d.asset;
        const ad = a.audioDetails || {};
        return {
          id: a.id,
          title: ad.title || a.name || "Untitled",
          artist: ad.artist || (d.creator && d.creator.name) || "Unknown",
          album: ad.musicAlbum || "",
          genre: ad.musicGenre || "",
          duration: a.duration || 0,
          cover: thumbById[a.id] || null,
          upVotePercent:
            d.voting && typeof d.voting.upVotePercent === "number"
              ? d.voting.upVotePercent
              : null,
        };
      });

    return res.status(200).json({
      songs,
      nextPageCursor: search.nextPageCursor || null,
      totalResults: search.totalResults || songs.length,
    });
  } catch (e) {
    return res.status(502).json({ error: "search_failed", message: String(e.message || e) });
  }
};
