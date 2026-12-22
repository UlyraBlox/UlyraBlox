"use strict";
/* UlyraBlox — cari ID musik Roblox dari Creator Store.
   Search/preview lewat /api/* (proxy Vercel, API Roblox tidak ada CORS).
   Favorit di localStorage. Like + Top 100 lewat /api/like & /api/top. */

const LANGS = [
  { code: "en", label: "English", short: "EN" },
  { code: "id", label: "Bahasa Indonesia", short: "ID" },
  { code: "es", label: "Español", short: "ES" },
  { code: "pt", label: "Português", short: "PT" },
  { code: "ja", label: "日本語", short: "JA" },
  { code: "ko", label: "한국어", short: "KO" },
  { code: "zh", label: "中文", short: "ZH" },
  { code: "ar", label: "العربية", short: "AR" },
];

const T = {
  en: { tagline:"Roblox music IDs, fast.", searchPh:"Search songs, artists, themes…", search:"Search",
    howto:"<b>How to use:</b> copy <b>rbxassetid://ID</b>, then paste it into the <b>SoundId</b> property in Roblox Studio. Some audio is locked by Roblox for logged-out users, so its preview can't play here — but the ID still works in your Studio.",
    browse:"Browse", top:"Top 100", favorites:"Favorites", recommended:"Recommended", searching:"Searching the Creator Store…",
    found:(n)=>`${n} songs found in the Creator Store`, loadMore:"Load more", play:"Play", pause:"Pause",
    copyId:"Copy ID", openRoblox:"Open in Roblox", copied:(v)=>`Copied: ${v}`, copyFailed:"Copy failed, long-press to copy manually",
    noResults:"No songs found. Try another keyword.", noFavorites:"No favorites yet. Tap the heart on a song to save it here.",
    noLikes:"No liked songs yet. Like a song and it will show up here.", topTitle:"Top 100", topSub:"Most liked songs on UlyraBlox",
    favTitle:"Favorites", locked:"Preview locked by Roblox for logged-out users. The ID still works in Studio.",
    listenRoblox:"Listen on Roblox", previewError:"Preview failed to load. Try again.", dbOff:"Likes database is not connected yet, so Top 100 is empty for now.",
    shuffleOn:"Shuffle on", shuffleOff:"Shuffle off", resultsFor:(q)=>`Results for “${q}”` },
  id: { tagline:"ID musik Roblox, cepat.", searchPh:"Cari lagu, artis, tema…", search:"Cari",
    howto:"<b>Cara pakai:</b> salin <b>rbxassetid://ID</b>, lalu tempel ke properti <b>SoundId</b> di Roblox Studio. Sebagian audio dikunci Roblox untuk yang belum login, jadi preview-nya tidak bisa diputar di sini — tapi ID-nya tetap jalan di Studio kamu.",
    browse:"Jelajahi", top:"Top 100", favorites:"Favorit", recommended:"Rekomendasi", searching:"Mencari di Creator Store…",
    found:(n)=>`${n} lagu ketemu di Creator Store`, loadMore:"Muat lagi", play:"Putar", pause:"Jeda",
    copyId:"Salin ID", openRoblox:"Buka di Roblox", copied:(v)=>`Tersalin: ${v}`, copyFailed:"Gagal menyalin, tekan lama untuk salin manual",
    noResults:"Tidak ada lagu ketemu. Coba kata kunci lain.", noFavorites:"Belum ada favorit. Ketuk hati di lagu untuk menyimpannya di sini.",
    noLikes:"Belum ada lagu yang di-like. Like lagu dan lagu itu muncul di sini.", topTitle:"Top 100", topSub:"Lagu paling banyak di-like di UlyraBlox",
    favTitle:"Favorit", locked:"Preview dikunci Roblox untuk yang belum login. ID-nya tetap jalan di Studio.",
    listenRoblox:"Dengarkan di Roblox", previewError:"Preview gagal dimuat. Coba lagi.", dbOff:"Database like belum tersambung, jadi Top 100 masih kosong.",
    shuffleOn:"Acak nyala", shuffleOff:"Acak mati", resultsFor:(q)=>`Hasil untuk “${q}”` },
  es: { tagline:"IDs de música de Roblox, rápido.", searchPh:"Busca canciones, artistas, temas…", search:"Buscar",
    howto:"<b>Cómo usar:</b> copia <b>rbxassetid://ID</b> y pégalo en la propiedad <b>SoundId</b> en Roblox Studio. Parte del audio está bloqueado por Roblox sin iniciar sesión, así que su vista previa no suena aquí, pero el ID funciona en tu Studio.",
    browse:"Explorar", top:"Top 100", favorites:"Favoritos", recommended:"Recomendado", searching:"Buscando en Creator Store…",
    found:(n)=>`${n} canciones en Creator Store`, loadMore:"Cargar más", play:"Reproducir", pause:"Pausar",
    copyId:"Copiar ID", openRoblox:"Abrir en Roblox", copied:(v)=>`Copiado: ${v}`, copyFailed:"No se pudo copiar",
    noResults:"Sin resultados. Prueba otra palabra.", noFavorites:"Aún no hay favoritos. Toca el corazón de una canción.",
    noLikes:"Aún no hay canciones con me gusta.", topTitle:"Top 100", topSub:"Canciones con más me gusta en UlyraBlox",
    favTitle:"Favoritos", locked:"Vista previa bloqueada por Roblox sin iniciar sesión. El ID funciona en Studio.",
    listenRoblox:"Escuchar en Roblox", previewError:"La vista previa falló. Inténtalo de nuevo.", dbOff:"La base de datos de me gusta aún no está conectada.",
    shuffleOn:"Aleatorio activado", shuffleOff:"Aleatorio desactivado", resultsFor:(q)=>`Resultados para “${q}”` },
  pt: { tagline:"IDs de música do Roblox, rápido.", searchPh:"Buscar músicas, artistas, temas…", search:"Buscar",
    howto:"<b>Como usar:</b> copie <b>rbxassetid://ID</b> e cole na propriedade <b>SoundId</b> no Roblox Studio. Parte do áudio é bloqueada pelo Roblox sem login, então a prévia não toca aqui, mas o ID funciona no seu Studio.",
    browse:"Explorar", top:"Top 100", favorites:"Favoritos", recommended:"Recomendado", searching:"Buscando na Creator Store…",
    found:(n)=>`${n} músicas na Creator Store`, loadMore:"Carregar mais", play:"Tocar", pause:"Pausar",
    copyId:"Copiar ID", openRoblox:"Abrir no Roblox", copied:(v)=>`Copiado: ${v}`, copyFailed:"Falha ao copiar",
    noResults:"Nenhuma música encontrada. Tente outra palavra.", noFavorites:"Sem favoritos ainda. Toque no coração de uma música.",
    noLikes:"Nenhuma música curtida ainda.", topTitle:"Top 100", topSub:"Músicas mais curtidas no UlyraBlox",
    favTitle:"Favoritos", locked:"Prévia bloqueada pelo Roblox sem login. O ID funciona no Studio.",
    listenRoblox:"Ouvir no Roblox", previewError:"A prévia falhou. Tente de novo.", dbOff:"O banco de curtidas ainda não está conectado.",
    shuffleOn:"Aleatório ligado", shuffleOff:"Aleatório desligado", resultsFor:(q)=>`Resultados para “${q}”` },
  ja: { tagline:"Robloxの音楽IDをすばやく。", searchPh:"曲・アーティスト・テーマを検索…", search:"検索",
    howto:"<b>使い方：</b><b>rbxassetid://ID</b>をコピーして、Roblox Studioの<b>SoundId</b>プロパティに貼り付けてください。一部の音声は未ログインだとRobloxにロックされ、ここでは再生できませんが、IDはStudioで使えます。",
    browse:"探す", top:"Top 100", favorites:"お気に入り", recommended:"おすすめ", searching:"Creator Storeを検索中…",
    found:(n)=>`Creator Storeで${n}曲見つかりました`, loadMore:"もっと読み込む", play:"再生", pause:"一時停止",
    copyId:"IDをコピー", openRoblox:"Robloxで開く", copied:(v)=>`コピーしました: ${v}`, copyFailed:"コピーに失敗しました",
    noResults:"曲が見つかりません。別のキーワードを試してください。", noFavorites:"お気に入りはまだありません。曲のハートをタップしてください。",
    noLikes:"いいねされた曲はまだありません。", topTitle:"Top 100", topSub:"UlyraBloxで最もいいねされた曲",
    favTitle:"お気に入り", locked:"未ログインのためプレビューはRobloxにロックされています。IDはStudioで使えます。",
    listenRoblox:"Robloxで聴く", previewError:"プレビューに失敗しました。もう一度お試しください。", dbOff:"いいねのデータベースはまだ接続されていません。",
    shuffleOn:"シャッフルオン", shuffleOff:"シャッフルオフ", resultsFor:(q)=>`「${q}」の結果` },
  ko: { tagline:"Roblox 음악 ID를 빠르게.", searchPh:"노래, 아티스트, 테마 검색…", search:"검색",
    howto:"<b>사용법:</b> <b>rbxassetid://ID</b>를 복사해 Roblox Studio의 <b>SoundId</b> 속성에 붙여넣으세요. 일부 오디오는 로그인하지 않으면 Roblox가 잠가서 여기서 재생할 수 없지만, ID는 Studio에서 작동합니다.",
    browse:"둘러보기", top:"Top 100", favorites:"즐겨찾기", recommended:"추천", searching:"Creator Store 검색 중…",
    found:(n)=>`Creator Store에서 ${n}곡 찾음`, loadMore:"더 불러오기", play:"재생", pause:"일시정지",
    copyId:"ID 복사", openRoblox:"Roblox에서 열기", copied:(v)=>`복사됨: ${v}`, copyFailed:"복사 실패",
    noResults:"노래를 찾지 못했습니다. 다른 키워드를 시도하세요.", noFavorites:"아직 즐겨찾기가 없습니다. 노래의 하트를 눌러보세요.",
    noLikes:"아직 좋아요한 노래가 없습니다.", topTitle:"Top 100", topSub:"UlyraBlox에서 좋아요가 가장 많은 노래",
    favTitle:"즐겨찾기", locked:"로그인하지 않아 미리듣기가 Roblox에 잠겨 있습니다. ID는 Studio에서 작동합니다.",
    listenRoblox:"Roblox에서 듣기", previewError:"미리듣기에 실패했습니다. 다시 시도하세요.", dbOff:"좋아요 데이터베이스가 아직 연결되지 않았습니다.",
    shuffleOn:"셔플 켜짐", shuffleOff:"셔플 꺼짐", resultsFor:(q)=>`“${q}” 결과` },
  zh: { tagline:"快速查找 Roblox 音乐 ID。", searchPh:"搜索歌曲、艺人、主题…", search:"搜索",
    howto:"<b>用法：</b>复制 <b>rbxassetid://ID</b>，粘贴到 Roblox Studio 的 <b>SoundId</b> 属性。部分音频在未登录时被 Roblox 锁定，这里无法预览，但 ID 在 Studio 里可用。",
    browse:"浏览", top:"Top 100", favorites:"收藏", recommended:"推荐", searching:"正在搜索 Creator Store…",
    found:(n)=>`在 Creator Store 找到 ${n} 首歌`, loadMore:"加载更多", play:"播放", pause:"暂停",
    copyId:"复制 ID", openRoblox:"在 Roblox 打开", copied:(v)=>`已复制: ${v}`, copyFailed:"复制失败",
    noResults:"没有找到歌曲，换个关键词试试。", noFavorites:"还没有收藏，点歌曲上的爱心保存。",
    noLikes:"还没有被点赞的歌曲。", topTitle:"Top 100", topSub:"UlyraBlox 点赞最多的歌曲",
    favTitle:"收藏", locked:"未登录时预览被 Roblox 锁定，ID 在 Studio 里可用。",
    listenRoblox:"在 Roblox 收听", previewError:"预览加载失败，请重试。", dbOff:"点赞数据库尚未连接。",
    shuffleOn:"随机播放开", shuffleOff:"随机播放关", resultsFor:(q)=>`“${q}”的结果` },
  ar: { tagline:"معرّفات موسيقى Roblox بسرعة.", searchPh:"ابحث عن أغانٍ وفنانين ومواضيع…", search:"بحث",
    howto:"<b>طريقة الاستخدام:</b> انسخ <b>rbxassetid://ID</b> والصقه في خاصية <b>SoundId</b> في Roblox Studio. بعض الصوتيات مقفلة من Roblox دون تسجيل دخول، فلا تعمل المعاينة هنا، لكن المعرّف يعمل في Studio.",
    browse:"تصفح", top:"Top 100", favorites:"المفضلة", recommended:"موصى به", searching:"جارٍ البحث في Creator Store…",
    found:(n)=>`تم العثور على ${n} أغنية في Creator Store`, loadMore:"تحميل المزيد", play:"تشغيل", pause:"إيقاف مؤقت",
    copyId:"نسخ المعرّف", openRoblox:"فتح في Roblox", copied:(v)=>`تم النسخ: ${v}`, copyFailed:"فشل النسخ",
    noResults:"لم يتم العثور على أغانٍ. جرّب كلمة أخرى.", noFavorites:"لا مفضلة بعد. اضغط قلب أغنية لحفظها هنا.",
    noLikes:"لا أغانٍ معجب بها بعد.", topTitle:"Top 100", topSub:"الأغاني الأكثر إعجابًا في UlyraBlox",
    favTitle:"المفضلة", locked:"المعاينة مقفلة من Roblox دون تسجيل دخول. المعرّف يعمل في Studio.",
    listenRoblox:"استمع في Roblox", previewError:"فشلت المعاينة. حاول مرة أخرى.", dbOff:"قاعدة بيانات الإعجاب غير متصلة بعد.",
    shuffleOn:"الخلط يعمل", shuffleOff:"الخلط متوقف", resultsFor:(q)=>`نتائج “${q}”` },
};

const THEMES = [
  ["Lofi","lofi"],["Phonk","phonk"],["Phonk Drift","phonk drift"],["Horror","horror"],
  ["Anime","anime"],["Christmas","christmas"],["Tycoon","tycoon"],["Obby","obby"],
  ["Racing","racing"],["Chill","chill"],["Epic","epic orchestra"],["Meme","meme"],
  ["Jazz","jazz"],["Piano","piano"],["EDM","edm"],["Rock","rock"],
  ["Classical","classical"],["Nature / Rain","rain nature"],["Night City","night city synthwave"],
  ["Boss Battle","boss battle"],["Cute","cute kawaii"],["Retro Game","retro game chiptune"],
];

const $ = (id) => document.getElementById(id);
const state = {
  lang: localStorage.getItem("ulyra_lang") || "en",
  tab: "browse",
  keyword: "",
  theme: null,
  songs: [],
  cursor: null,
  loading: false,
  queue: [],
  currentIndex: -1,
  currentId: null,
  shuffle: false,
  minimized: false,
  lockedIds: new Set(),
  likeCounts: {},
  likedByMe: {},
};
if (!T[state.lang]) state.lang = "en";
const t = () => T[state.lang];

function browserKey() {
  let k = localStorage.getItem("ulyra_key");
  if (!k) {
    k = "u" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
    localStorage.setItem("ulyra_key", k);
  }
  return k;
}
function favorites() {
  try { return JSON.parse(localStorage.getItem("ulyra_favs") || "[]"); } catch (_) { return []; }
}
function saveFavorites(list) { localStorage.setItem("ulyra_favs", JSON.stringify(list)); }
function isFav(id) { return favorites().some((s) => s.id === id); }

let toastTimer = null;
function toast(msg) {
  const el = $("toast");
  el.textContent = msg;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, 2400);
}

async function copyText(value) {
  try {
    await navigator.clipboard.writeText(value);
    toast(t().copied(value));
  } catch (_) {
    const ta = document.createElement("textarea");
    ta.value = value;
    ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); toast(t().copied(value)); }
    catch (e) { toast(t().copyFailed); }
    ta.remove();
  }
}

function fmtDur(sec) {
  sec = Math.max(0, Math.round(sec || 0));
  return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, "0")}`;
}
function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

/* ---------- bahasa ---------- */
function applyLang() {
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
  $("tagline").textContent = t().tagline;
  $("searchInput").placeholder = t().searchPh;
  $("searchBtn").textContent = t().search;
  $("howto").innerHTML = t().howto;
  $("tabBrowse").textContent = t().browse;
  $("tabTop").textContent = t().top;
  $("tabFavorites").textContent = t().favorites;
  $("loadMoreBtn").textContent = t().loadMore;
  const cur = LANGS.find((l) => l.code === state.lang);
  $("langBtn").textContent = cur ? cur.short : "EN";
  renderChips();
  renderList();
  updatePlayerLabels();
}
function renderLangMenu() {
  $("langMenu").innerHTML = LANGS.map((l) =>
    `<button data-lang="${l.code}" class="${l.code === state.lang ? "active" : ""}"><span>${esc(l.label)}</span><span>${l.short}</span></button>`
  ).join("");
  $("langMenu").querySelectorAll("button").forEach((b) => {
    b.onclick = () => {
      state.lang = b.dataset.lang;
      localStorage.setItem("ulyra_lang", state.lang);
      $("langMenu").hidden = true;
      applyLang();
    };
  });
}
$("langBtn").onclick = () => {
  renderLangMenu();
  $("langMenu").hidden = !$("langMenu").hidden;
};
document.addEventListener("click", (e) => {
  if (!e.target.closest(".lang-wrap")) $("langMenu").hidden = true;
});

/* ---------- chip tema ---------- */
function renderChips() {
  $("themeChips").innerHTML = THEMES.map(([label, kw]) =>
    `<button class="chip ${state.theme === kw ? "active" : ""}" data-kw="${esc(kw)}">${esc(label)}</button>`
  ).join("");
  $("themeChips").querySelectorAll(".chip").forEach((c) => {
    c.onclick = () => {
      const kw = c.dataset.kw;
      state.theme = state.theme === kw ? null : kw;
      state.keyword = state.theme || "";
      $("searchInput").value = "";
      state.tab = "browse";
      syncTabs();
      loadSongs(true);
    };
  });
}

/* ---------- data lagu ---------- */
async function fetchSongs(keyword, cursor) {
  const params = new URLSearchParams();
  if (keyword) params.set("keyword", keyword);
  if (cursor) params.set("cursor", cursor);
  const res = await fetch(`/api/search?${params.toString()}`);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || `http_${res.status}`);
  return data;
}

async function refreshLikes(ids) {
  if (!ids.length) return;
  try {
    const res = await fetch(`/api/like?ids=${ids.join(",")}&key=${encodeURIComponent(browserKey())}`);
    const data = await res.json().catch(() => ({}));
    if (res.ok) {
      Object.assign(state.likeCounts, data.counts || {});
      Object.assign(state.likedByMe, data.liked || {});
    }
  } catch (_) { /* database belum tersambung: angka like tetap 0 */ }
}

async function loadSongs(reset) {
  if (state.loading) return;
  state.loading = true;
  if (reset) {
    state.songs = [];
    state.cursor = null;
    $("songList").innerHTML = `<div class="skeleton"></div><div class="skeleton"></div><div class="skeleton"></div>`;
    $("emptyState").hidden = true;
    $("loadMoreBtn").hidden = true;
    setListHead();
  }
  try {
    const data = await fetchSongs(state.keyword, reset ? null : state.cursor);
    const seen = new Set(state.songs.map((s) => s.id));
    for (const s of data.songs || []) if (!seen.has(s.id)) state.songs.push(s);
    state.cursor = data.nextPageCursor || null;
    state.totalResults = data.totalResults || state.songs.length;
    await refreshLikes(state.songs.map((s) => s.id));
  } catch (e) {
    if (reset) state.songs = [];
    toast(t().previewError);
  }
  state.loading = false;
  renderList();
}

function setListHead() {
  if (state.tab === "top") {
    $("listTitle").textContent = t().topTitle;
    $("listSub").textContent = t().topSub;
  } else if (state.tab === "favorites") {
    $("listTitle").textContent = t().favTitle;
    $("listSub").textContent = "";
  } else if (state.loading && !state.songs.length) {
    $("listTitle").textContent = state.keyword ? t().resultsFor(state.keyword) : t().recommended;
    $("listSub").textContent = t().searching;
  } else {
    $("listTitle").textContent = state.keyword ? t().resultsFor(state.keyword) : t().recommended;
    $("listSub").textContent = state.songs.length ? t().found(state.totalResults || state.songs.length) : "";
  }
}

function visibleSongs() {
  if (state.tab === "favorites") return favorites();
  return state.songs;
}

function songRow(song, rank) {
  const playing = state.currentId === song.id && !$("audio").paused;
  const isCurrent = state.currentId === song.id;
  const initials = esc((song.title || "?").trim().slice(0, 2).toUpperCase());
  const cover = song.cover
    ? `<img class="cover" src="${esc(song.cover)}" alt="" loading="lazy">`
    : `<div class="cover-fallback">${initials}</div>`;
  const likeCount = song.likes != null ? song.likes : (state.likeCounts[song.id] || 0);
  const liked = song.likedByMe != null ? song.likedByMe : !!state.likedByMe[song.id];
  const locked = state.lockedIds.has(song.id);
  return `<article class="song ${isCurrent ? "playing" : ""}" data-id="${song.id}">
    <div class="cover-wrap">
      ${cover}
      <button class="play-bar" data-act="play">${playing ? "⏸ " + esc(t().pause) : "▶ " + esc(t().play)}</button>
    </div>
    <div class="song-body">
      <div class="song-top">
        <div class="song-title">${rank ? `<span class="rank">#${rank}</span> ` : ""}${esc(song.title)}</div>
        <button class="fav-btn ${isFav(song.id) ? "active" : ""}" data-act="fav" aria-label="Favorite">${isFav(song.id) ? "♥" : "♡"}</button>
      </div>
      <div class="song-artist">${esc(song.artist)}${song.album ? " · " + esc(song.album) : ""}</div>
      <div class="song-meta">
        <span>🆔 ${song.id}</span>
        ${song.duration ? `<span>⏱ ${fmtDur(song.duration)}</span>` : ""}
        ${song.genre ? `<span>${esc(song.genre)}</span>` : ""}
        ${song.upVotePercent != null ? `<span>👍 ${song.upVotePercent}%</span>` : ""}
      </div>
      <div class="song-actions">
        <button class="action like-btn ${liked ? "active" : ""}" data-act="like">${liked ? "♥" : "♡"} ${likeCount}</button>
        <button class="action" data-act="copy">${esc(t().copyId)}</button>
        <button class="action" data-act="copyRbx">rbxassetid://</button>
        <a class="action" style="text-decoration:none" target="_blank" rel="noopener" href="https://www.roblox.com/library/${song.id}">${esc(t().openRoblox)}</a>
      </div>
      ${locked ? `<div class="locked-note">🔒 ${esc(t().locked)}<br><a class="listen-btn" target="_blank" rel="noopener" href="https://www.roblox.com/library/${song.id}">${esc(t().listenRoblox)}</a></div>` : ""}
    </div>
  </article>`;
}

function renderList() {
  setListHead();
  const list = visibleSongs();
  const box = $("songList");
  if (state.loading && state.tab === "browse" && !list.length) return; // skeleton tetap
  box.innerHTML = list.map((s, i) => songRow(s, state.tab === "top" ? i + 1 : 0)).join("");
  const empty = $("emptyState");
  if (!list.length) {
    empty.hidden = false;
    empty.textContent =
      state.tab === "favorites" ? t().noFavorites :
      state.tab === "top" ? (state.dbOff ? t().dbOff : t().noLikes) :
      t().noResults;
  } else empty.hidden = true;
  $("loadMoreBtn").hidden = !(state.tab === "browse" && state.cursor);
  box.querySelectorAll(".song").forEach((row) => {
    const id = Number(row.dataset.id);
    const song = list.find((s) => s.id === id);
    row.querySelector('[data-act="play"]').onclick = () => togglePlay(song, list);
    row.querySelector('[data-act="fav"]').onclick = () => toggleFav(song);
    row.querySelector('[data-act="like"]').onclick = () => toggleLike(song);
    row.querySelector('[data-act="copy"]').onclick = () => copyText(String(song.id));
    row.querySelector('[data-act="copyRbx"]').onclick = () => copyText(`rbxassetid://${song.id}`);
  });
}

function toggleFav(song) {
  const list = favorites();
  const idx = list.findIndex((s) => s.id === song.id);
  if (idx >= 0) list.splice(idx, 1);
  else list.unshift({ id: song.id, title: song.title, artist: song.artist, album: song.album || "", genre: song.genre || "", duration: song.duration || 0, cover: song.cover || null, upVotePercent: song.upVotePercent != null ? song.upVotePercent : null });
  saveFavorites(list);
  renderList();
}

async function toggleLike(song) {
  try {
    const res = await fetch("/api/like", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: song.id, key: browserKey() }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      toast(data.error === "database_not_configured" ? t().dbOff : t().previewError);
      return;
    }
    state.likeCounts[song.id] = data.count;
    state.likedByMe[song.id] = data.liked;
    if (state.tab === "top") loadTop();
    else renderList();
  } catch (_) {
    toast(t().previewError);
  }
}

async function loadTop() {
  state.loading = true;
  $("songList").innerHTML = `<div class="skeleton"></div><div class="skeleton"></div>`;
  $("emptyState").hidden = true;
  $("loadMoreBtn").hidden = true;
  setListHead();
  try {
    const res = await fetch(`/api/top?key=${encodeURIComponent(browserKey())}`);
    const data = await res.json().catch(() => ({}));
    state.dbOff = data.error === "database_not_configured";
    state.songs = data.songs || [];
    for (const s of state.songs) {
      state.likeCounts[s.id] = s.likes;
      state.likedByMe[s.id] = s.likedByMe;
    }
  } catch (_) {
    state.songs = [];
    state.dbOff = false;
  }
  state.loading = false;
  renderList();
}

/* ---------- tab & pencarian ---------- */
function syncTabs() {
  document.querySelectorAll(".tab").forEach((b) =>
    b.classList.toggle("active", b.dataset.tab === state.tab));
}
document.querySelectorAll(".tab").forEach((b) => {
  b.onclick = () => {
    state.tab = b.dataset.tab;
    syncTabs();
    if (state.tab === "top") loadTop();
    else if (state.tab === "favorites") renderList();
    else loadSongs(true);
  };
});
function doSearch() {
  state.keyword = $("searchInput").value.trim();
  state.theme = null;
  state.tab = "browse";
  syncTabs();
  renderChips();
  loadSongs(true);
}
$("searchBtn").onclick = doSearch;
$("searchInput").addEventListener("keydown", (e) => { if (e.key === "Enter") doSearch(); });
$("loadMoreBtn").onclick = () => loadSongs(false);

/* ---------- player ---------- */
const audio = $("audio");
let playToken = 0;

async function togglePlay(song, list) {
  if (state.currentId === song.id && audio.src) {
    if (audio.paused) audio.play().catch(() => {});
    else audio.pause();
    return;
  }
  state.queue = list.slice();
  state.currentIndex = list.findIndex((s) => s.id === song.id);
  await playSong(song);
}

async function playSong(song) {
  const token = ++playToken;
  state.currentId = song.id;
  showPlayer(song);
  audio.pause();
  audio.removeAttribute("src");
  $("playBtn").textContent = "…";
  $("miniPlayBtn").textContent = "…";
  renderList();
  try {
    const res = await fetch(`/api/preview?id=${song.id}`);
    const data = await res.json().catch(() => ({}));
    if (token !== playToken) return;
    if (data.locked) {
      state.lockedIds.add(song.id);
      $("playerLocked").hidden = false;
      $("playerLocked").innerHTML =
        `🔒 ${esc(t().locked)} <a target="_blank" rel="noopener" href="https://www.roblox.com/library/${song.id}">${esc(t().listenRoblox)}</a>`;
      $("playBtn").textContent = "▶";
      $("miniPlayBtn").textContent = "▶";
      renderList();
      return;
    }
    if (!data.url) throw new Error(data.error || "no_url");
    $("playerLocked").hidden = true;
    audio.src = data.url;
    await audio.play();
  } catch (e) {
    if (token !== playToken) return;
    $("playBtn").textContent = "▶";
    $("miniPlayBtn").textContent = "▶";
    toast(t().previewError);
  }
  renderList();
}

function showPlayer(song) {
  $("playerTitle").textContent = song.title;
  $("playerArtist").textContent = song.artist;
  $("miniTitle").textContent = song.title;
  $("miniArtist").textContent = song.artist;
  const cover = song.cover || "logo.png";
  $("playerCover").src = cover;
  $("miniCover").src = cover;
  $("playerLocked").hidden = true;
  $("player").hidden = state.minimized;
  $("miniPlayer").hidden = !state.minimized;
  updatePlayerLabels();
}
function updatePlayerLabels() {
  const playing = !audio.paused && !!audio.src;
  $("playBtn").textContent = playing ? "⏸" : "▶";
  $("miniPlayBtn").textContent = playing ? "⏸" : "▶";
  $("shuffleBtn").classList.toggle("active", state.shuffle);
}
function closePlayer() {
  playToken++;
  audio.pause();
  audio.removeAttribute("src");
  state.currentId = null;
  $("player").hidden = true;
  $("miniPlayer").hidden = true;
  renderList();
}
function stepSong(dir) {
  if (!state.queue.length) return;
  let idx;
  if (state.shuffle && state.queue.length > 1) {
    do { idx = Math.floor(Math.random() * state.queue.length); }
    while (idx === state.currentIndex);
  } else {
    idx = state.currentIndex + dir;
    if (idx < 0) idx = state.queue.length - 1;
    if (idx >= state.queue.length) idx = 0;
  }
  state.currentIndex = idx;
  playSong(state.queue[idx]);
}

$("playBtn").onclick = () => {
  const song = state.queue[state.currentIndex];
  if (!song) return;
  if (!audio.src) playSong(song);
  else if (audio.paused) audio.play().catch(() => {});
  else audio.pause();
};
$("miniPlayBtn").onclick = $("playBtn").onclick;
$("nextBtn").onclick = () => stepSong(1);
$("prevBtn").onclick = () => stepSong(-1);
$("shuffleBtn").onclick = () => {
  state.shuffle = !state.shuffle;
  updatePlayerLabels();
  toast(state.shuffle ? t().shuffleOn : t().shuffleOff);
};
$("playerCopyBtn").onclick = () => {
  if (state.currentId) copyText(String(state.currentId));
};
$("playerMinBtn").onclick = () => {
  state.minimized = true;
  $("player").hidden = true;
  $("miniPlayer").hidden = false;
};
$("miniExpandBtn").onclick = () => {
  state.minimized = false;
  $("miniPlayer").hidden = true;
  $("player").hidden = false;
};
$("miniPlayer").addEventListener("click", (e) => {
  if (e.target.closest("button")) return;
  $("miniExpandBtn").onclick();
});
$("playerCloseBtn").onclick = closePlayer;
$("miniCloseBtn").onclick = closePlayer;

audio.addEventListener("play", () => { updatePlayerLabels(); renderList(); });
audio.addEventListener("pause", () => { updatePlayerLabels(); renderList(); });
audio.addEventListener("ended", () => stepSong(1));
audio.addEventListener("timeupdate", () => {
  const d = audio.duration || 0;
  const c = audio.currentTime || 0;
  $("timeNow").textContent = fmtDur(c);
  $("timeTotal").textContent = fmtDur(d);
  $("seekBar").value = d ? Math.round((c / d) * 100) : 0;
  $("miniProgressFill").style.width = d ? `${(c / d) * 100}%` : "0";
});
$("seekBar").addEventListener("input", (e) => {
  if (audio.duration) audio.currentTime = (Number(e.target.value) / 100) * audio.duration;
});

/* ---------- mulai ---------- */
applyLang();
loadSongs(true);
