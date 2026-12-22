// Resolve URL preview audio. Sebagian lagu dikunci Roblox untuk
// pengunjung yang tidak login (assetdelivery balas 401) — di sini
// status itu dideteksi server-side supaya UI bisa jujur menampilkan
// "preview terkunci" + tombol Listen on Roblox.
module.exports = async (req, res) => {
  const id = String(req.query.id || "");
  if (!/^\d{1,20}$/.test(id)) {
    return res.status(400).json({ error: "invalid_id" });
  }
  try {
    const r = await fetch(`https://assetdelivery.roblox.com/v1/asset/?id=${id}`, {
      redirect: "manual",
      headers: { "User-Agent": "UlyraBlox/1.0 (+https://vercel.app)" },
    });
    if (r.status >= 300 && r.status < 400) {
      const location = r.headers.get("location");
      if (location) return res.status(200).json({ url: location, locked: false });
    }
    if (r.status === 401 || r.status === 403) {
      return res.status(200).json({ url: null, locked: true });
    }
    if (r.ok) {
      // Jarang: file langsung tanpa redirect.
      return res
        .status(200)
        .json({ url: `https://assetdelivery.roblox.com/v1/asset/?id=${id}`, locked: false });
    }
    return res.status(200).json({ url: null, locked: false, error: `roblox_http_${r.status}` });
  } catch (e) {
    return res.status(502).json({ error: "preview_failed", message: String(e.message || e) });
  }
};
