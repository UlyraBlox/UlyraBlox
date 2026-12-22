// Preview audio Roblox.
// File audio dari CDN Roblox datang terkompres gzip (Content-Encoding:
// gzip) dengan Range di atas byte terkompres — browser gagal memutarnya
// langsung sebagai <audio src>. Jadi di sini file diambil server-side,
// di-decompress, lalu distream sebagai audio asli (ogg/mp3) dengan
// dukungan Range, supaya seek jalan.
//   /api/preview?id=123          -> JSON { ok } atau { locked: true }
//   /api/preview?id=123&stream=1 -> stream audio
const zlib = require("zlib");

const UA = { "User-Agent": "UlyraBlox/1.0 (+https://vercel.app)" };

async function fetchAudio(id) {
  const r = await fetch(`https://assetdelivery.roblox.com/v1/asset/?id=${id}`, {
    headers: UA,
    redirect: "follow",
  });
  if (r.status === 401 || r.status === 403) return { locked: true };
  if (!r.ok) return { error: `roblox_http_${r.status}` };
  let buf = Buffer.from(await r.arrayBuffer());
  if (buf.length > 2 && buf[0] === 0x1f && buf[1] === 0x8b) {
    buf = zlib.gunzipSync(buf);
  }
  return { buf };
}

function contentType(buf) {
  if (buf.slice(0, 4).toString("latin1") === "OggS") return "audio/ogg";
  if (buf.slice(0, 3).toString("latin1") === "ID3" || (buf[0] === 0xff && (buf[1] & 0xe0) === 0xe0))
    return "audio/mpeg";
  if (buf.slice(4, 8).toString("latin1") === "ftyp") return "audio/mp4";
  return "audio/ogg";
}

module.exports = async (req, res) => {
  const id = String(req.query.id || "");
  if (!/^\d{1,20}$/.test(id)) {
    return res.status(400).json({ error: "invalid_id" });
  }
  const stream = req.query.stream === "1";
  try {
    if (!stream) {
      // Cek status saja: ikuti redirect header tanpa unduh file penuh.
      const r = await fetch(`https://assetdelivery.roblox.com/v1/asset/?id=${id}`, {
        headers: UA,
        redirect: "manual",
      });
      if (r.status === 401 || r.status === 403) {
        return res.status(200).json({ ok: false, locked: true });
      }
      if ((r.status >= 300 && r.status < 400) || r.ok) {
        return res.status(200).json({ ok: true, locked: false });
      }
      return res.status(200).json({ ok: false, locked: false, error: `roblox_http_${r.status}` });
    }

    const { buf, locked, error } = await fetchAudio(id);
    if (locked) return res.status(403).json({ error: "locked" });
    if (error || !buf) return res.status(502).json({ error: error || "preview_failed" });

    const total = buf.length;
    res.setHeader("Content-Type", contentType(buf));
    res.setHeader("Accept-Ranges", "bytes");
    res.setHeader("Cache-Control", "public, max-age=86400, s-maxage=86400");

    const range = req.headers.range;
    const m = range && /^bytes=(\d*)-(\d*)$/.exec(range.trim());
    if (m && (m[1] !== "" || m[2] !== "")) {
      let start, end;
      if (m[1] === "") {
        const suffix = parseInt(m[2], 10);
        start = Math.max(0, total - suffix);
        end = total - 1;
      } else {
        start = parseInt(m[1], 10);
        end = m[2] === "" ? total - 1 : Math.min(parseInt(m[2], 10), total - 1);
      }
      if (start > end || start >= total) {
        res.setHeader("Content-Range", `bytes */${total}`);
        return res.status(416).end();
      }
      res.status(206);
      res.setHeader("Content-Range", `bytes ${start}-${end}/${total}`);
      res.setHeader("Content-Length", end - start + 1);
      return res.end(buf.subarray(start, end + 1));
    }

    res.status(200);
    res.setHeader("Content-Length", total);
    return res.end(buf);
  } catch (e) {
    return res.status(502).json({ error: "preview_failed", message: String(e.message || e) });
  }
};
