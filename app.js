"use strict";
/* UlyraBlox — cari ID musik Roblox dari Creator Store.
   Search/preview lewat /api/* (proxy Vercel, API Roblox tidak ada CORS).
   Favorit di localStorage. Preview distream lewat /api/preview. */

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
  en: { tagline:"Every audio from the Roblox Creator Store. Preview it, then copy the ID for your map.", searchPh:"Search songs, artists, themes…", search:"Search",
    howto:"<b>How to use:</b> copy <b>rbxassetid://ID</b>, then paste it into the <b>SoundId</b> property in Roblox Studio. Some audio is locked by Roblox for logged-out users, so its preview can't play here — but the ID still works in your Studio.",
    browse:"Browse", favorites:"Favorites", recommended:"Recommended", searching:"Searching the Creator Store…",
    found:(n)=>`${n} songs found in the Creator Store`, loadMore:"Load more", play:"Play", pause:"Pause",
    copyId:"Copy ID", openRoblox:"Open in Roblox", copied:(v)=>`Copied: ${v}`, copyFailed:"Copy failed, long-press to copy manually",
    noResults:"No songs found. Try another keyword.", noFavorites:"No favorites yet. Tap the heart on a song to save it here.",
    favTitle:"Favorites", locked:"Preview locked by Roblox for logged-out users. The ID still works in Studio.",
    listenRoblox:"Listen on Roblox", previewError:"Preview failed to load. Try again.",
    newFolder:"+ New folder", folders:"Folders", addToFolder:"Add to folder", folderNamePh:"Folder name…", create:"Create", rename:"Rename", deleteFolder:"Delete", removeFromFolder:"Remove", back:"Back", emptyFolder:"This folder is empty. Add songs with the folder button on a song.", unfiled:"Favorites without a folder", songsCount:(n)=>`${n} songs`, folderCreated:"Folder created", addedToFolder:"Added to folder", confirmDeleteFolder:"Delete this folder? Songs stay in Favorites.", shuffleOn:"Shuffle on", shuffleOff:"Shuffle off", recommendedTitle:"Recommended for you", recommendedSub:"Popular Creator Store audio, sorted by most votes.", shufflePlay:"Shuffle play", resultsFor:(q)=>`Results for “${q}”` },
  id: { tagline:"Semua audio dari Creator Store Roblox. Dengarkan preview-nya, lalu salin ID-nya buat map kamu.", searchPh:"Cari lagu, artis, tema…", search:"Cari",
    howto:"<b>Cara pakai:</b> salin <b>rbxassetid://ID</b>, lalu tempel ke properti <b>SoundId</b> di Roblox Studio. Sebagian audio dikunci Roblox untuk yang belum login, jadi preview-nya tidak bisa diputar di sini — tapi ID-nya tetap jalan di Studio kamu.",
    browse:"Jelajahi", favorites:"Favorit", recommended:"Rekomendasi", searching:"Mencari di Creator Store…",
    found:(n)=>`${n} lagu ketemu di Creator Store`, loadMore:"Muat lagi", play:"Putar", pause:"Jeda",
    copyId:"Salin ID", openRoblox:"Buka di Roblox", copied:(v)=>`Tersalin: ${v}`, copyFailed:"Gagal menyalin, tekan lama untuk salin manual",
    noResults:"Tidak ada lagu ketemu. Coba kata kunci lain.", noFavorites:"Belum ada favorit. Ketuk hati di lagu untuk menyimpannya di sini.",
    favTitle:"Favorit", locked:"Preview dikunci Roblox untuk yang belum login. ID-nya tetap jalan di Studio.",
    listenRoblox:"Dengarkan di Roblox", previewError:"Preview gagal dimuat. Coba lagi.",
    newFolder:"+ Folder baru", folders:"Folder", addToFolder:"Tambah ke folder", folderNamePh:"Nama folder…", create:"Buat", rename:"Ganti nama", deleteFolder:"Hapus", removeFromFolder:"Keluarkan", back:"Kembali", emptyFolder:"Folder ini kosong. Tambah lagu pakai tombol folder di lagu.", unfiled:"Favorit tanpa folder", songsCount:(n)=>`${n} lagu`, folderCreated:"Folder dibuat", addedToFolder:"Ditambahkan ke folder", confirmDeleteFolder:"Hapus folder ini? Lagunya tetap ada di Favorit.", shuffleOn:"Acak nyala", shuffleOff:"Acak mati", recommendedTitle:"Rekomendasi buat kamu", recommendedSub:"Audio Creator Store populer, urut dari vote terbanyak.", shufflePlay:"Putar acak", resultsFor:(q)=>`Hasil untuk “${q}”` },
  es: { tagline:"Todo el audio de la Creator Store de Roblox. Escúchalo y copia el ID para tu mapa.", searchPh:"Busca canciones, artistas, temas…", search:"Buscar",
    howto:"<b>Cómo usar:</b> copia <b>rbxassetid://ID</b> y pégalo en la propiedad <b>SoundId</b> en Roblox Studio. Parte del audio está bloqueado por Roblox sin iniciar sesión, así que su vista previa no suena aquí, pero el ID funciona en tu Studio.",
    browse:"Explorar", favorites:"Favoritos", recommended:"Recomendado", searching:"Buscando en Creator Store…",
    found:(n)=>`${n} canciones en Creator Store`, loadMore:"Cargar más", play:"Reproducir", pause:"Pausar",
    copyId:"Copiar ID", openRoblox:"Abrir en Roblox", copied:(v)=>`Copiado: ${v}`, copyFailed:"No se pudo copiar",
    noResults:"Sin resultados. Prueba otra palabra.", noFavorites:"Aún no hay favoritos. Toca el corazón de una canción.",
    favTitle:"Favoritos", locked:"Vista previa bloqueada por Roblox sin iniciar sesión. El ID funciona en Studio.",
    listenRoblox:"Escuchar en Roblox", previewError:"La vista previa falló. Inténtalo de nuevo.",
    newFolder:"+ Nueva carpeta", folders:"Carpetas", addToFolder:"Añadir a carpeta", folderNamePh:"Nombre de carpeta…", create:"Crear", rename:"Renombrar", deleteFolder:"Eliminar", removeFromFolder:"Quitar", back:"Volver", emptyFolder:"Esta carpeta está vacía.", unfiled:"Favoritos sin carpeta", songsCount:(n)=>`${n} canciones`, folderCreated:"Carpeta creada", addedToFolder:"Añadido a la carpeta", confirmDeleteFolder:"¿Eliminar esta carpeta?", shuffleOn:"Aleatorio activado", shuffleOff:"Aleatorio desactivado", recommendedTitle:"Recomendado para ti", recommendedSub:"Audio popular de Creator Store, ordenado por votos.", shufflePlay:"Aleatorio", resultsFor:(q)=>`Resultados para “${q}”` },
  pt: { tagline:"Todo o áudio da Creator Store do Roblox. Ouça a prévia e copie o ID para o seu mapa.", searchPh:"Buscar músicas, artistas, temas…", search:"Buscar",
    howto:"<b>Como usar:</b> copie <b>rbxassetid://ID</b> e cole na propriedade <b>SoundId</b> no Roblox Studio. Parte do áudio é bloqueada pelo Roblox sem login, então a prévia não toca aqui, mas o ID funciona no seu Studio.",
    browse:"Explorar", favorites:"Favoritos", recommended:"Recomendado", searching:"Buscando na Creator Store…",
    found:(n)=>`${n} músicas na Creator Store`, loadMore:"Carregar mais", play:"Tocar", pause:"Pausar",
    copyId:"Copiar ID", openRoblox:"Abrir no Roblox", copied:(v)=>`Copiado: ${v}`, copyFailed:"Falha ao copiar",
    noResults:"Nenhuma música encontrada. Tente outra palavra.", noFavorites:"Sem favoritos ainda. Toque no coração de uma música.",
    favTitle:"Favoritos", locked:"Prévia bloqueada pelo Roblox sem login. O ID funciona no Studio.",
    listenRoblox:"Ouvir no Roblox", previewError:"A prévia falhou. Tente de novo.",
    newFolder:"+ Nova pasta", folders:"Pastas", addToFolder:"Adicionar à pasta", folderNamePh:"Nome da pasta…", create:"Criar", rename:"Renomear", deleteFolder:"Excluir", removeFromFolder:"Remover", back:"Voltar", emptyFolder:"Esta pasta está vazia.", unfiled:"Favoritos sem pasta", songsCount:(n)=>`${n} músicas`, folderCreated:"Pasta criada", addedToFolder:"Adicionado à pasta", confirmDeleteFolder:"Excluir esta pasta?", shuffleOn:"Aleatório ligado", shuffleOff:"Aleatório desligado", recommendedTitle:"Recomendado para você", recommendedSub:"Áudio popular da Creator Store, ordenado por votos.", shufflePlay:"Aleatório", resultsFor:(q)=>`Resultados para “${q}”` },
  ja: { tagline:"Roblox Creator Storeのすべての音声。プレビューして、IDをコピーしてマップに使おう。", searchPh:"曲・アーティスト・テーマを検索…", search:"検索",
    howto:"<b>使い方：</b><b>rbxassetid://ID</b>をコピーして、Roblox Studioの<b>SoundId</b>プロパティに貼り付けてください。一部の音声は未ログインだとRobloxにロックされ、ここでは再生できませんが、IDはStudioで使えます。",
    browse:"探す", favorites:"お気に入り", recommended:"おすすめ", searching:"Creator Storeを検索中…",
    found:(n)=>`Creator Storeで${n}曲見つかりました`, loadMore:"もっと読み込む", play:"再生", pause:"一時停止",
    copyId:"IDをコピー", openRoblox:"Robloxで開く", copied:(v)=>`コピーしました: ${v}`, copyFailed:"コピーに失敗しました",
    noResults:"曲が見つかりません。別のキーワードを試してください。", noFavorites:"お気に入りはまだありません。曲のハートをタップしてください。",
    favTitle:"お気に入り", locked:"未ログインのためプレビューはRobloxにロックされています。IDはStudioで使えます。",
    listenRoblox:"Robloxで聴く", previewError:"プレビューに失敗しました。もう一度お試しください。",
    newFolder:"+ 新しいフォルダ", folders:"フォルダ", addToFolder:"フォルダに追加", folderNamePh:"フォルダ名…", create:"作成", rename:"名前変更", deleteFolder:"削除", removeFromFolder:"外す", back:"戻る", emptyFolder:"このフォルダは空です。", unfiled:"フォルダなしのお気に入り", songsCount:(n)=>`${n}曲`, folderCreated:"フォルダを作成しました", addedToFolder:"フォルダに追加しました", confirmDeleteFolder:"このフォルダを削除しますか？", shuffleOn:"シャッフルオン", shuffleOff:"シャッフルオフ", recommendedTitle:"あなたへのおすすめ", recommendedSub:"Creator Storeの人気音声、投票順。", shufflePlay:"シャッフル再生", resultsFor:(q)=>`「${q}」の結果` },
  ko: { tagline:"Roblox Creator Store의 모든 오디오. 미리 듣고 ID를 복사해 맵에 쓰세요.", searchPh:"노래, 아티스트, 테마 검색…", search:"검색",
    howto:"<b>사용법:</b> <b>rbxassetid://ID</b>를 복사해 Roblox Studio의 <b>SoundId</b> 속성에 붙여넣으세요. 일부 오디오는 로그인하지 않으면 Roblox가 잠가서 여기서 재생할 수 없지만, ID는 Studio에서 작동합니다.",
    browse:"둘러보기", favorites:"즐겨찾기", recommended:"추천", searching:"Creator Store 검색 중…",
    found:(n)=>`Creator Store에서 ${n}곡 찾음`, loadMore:"더 불러오기", play:"재생", pause:"일시정지",
    copyId:"ID 복사", openRoblox:"Roblox에서 열기", copied:(v)=>`복사됨: ${v}`, copyFailed:"복사 실패",
    noResults:"노래를 찾지 못했습니다. 다른 키워드를 시도하세요.", noFavorites:"아직 즐겨찾기가 없습니다. 노래의 하트를 눌러보세요.",
    favTitle:"즐겨찾기", locked:"로그인하지 않아 미리듣기가 Roblox에 잠겨 있습니다. ID는 Studio에서 작동합니다.",
    listenRoblox:"Roblox에서 듣기", previewError:"미리듣기에 실패했습니다. 다시 시도하세요.",
    newFolder:"+ 새 폴더", folders:"폴더", addToFolder:"폴더에 추가", folderNamePh:"폴더 이름…", create:"만들기", rename:"이름 변경", deleteFolder:"삭제", removeFromFolder:"빼기", back:"뒤로", emptyFolder:"이 폴더는 비어 있습니다.", unfiled:"폴더 없는 즐겨찾기", songsCount:(n)=>`${n}곡`, folderCreated:"폴더를 만들었습니다", addedToFolder:"폴더에 추가했습니다", confirmDeleteFolder:"이 폴더를 삭제할까요?", shuffleOn:"셔플 켜짐", shuffleOff:"셔플 꺼짐", recommendedTitle:"맞춤 추천", recommendedSub:"Creator Store 인기 오디오, 투표순 정렬.", shufflePlay:"셔플 재생", resultsFor:(q)=>`“${q}” 결과` },
  zh: { tagline:"Roblox Creator Store 的全部音频。先预览，再复制 ID 用到你的地图。", searchPh:"搜索歌曲、艺人、主题…", search:"搜索",
    howto:"<b>用法：</b>复制 <b>rbxassetid://ID</b>，粘贴到 Roblox Studio 的 <b>SoundId</b> 属性。部分音频在未登录时被 Roblox 锁定，这里无法预览，但 ID 在 Studio 里可用。",
    browse:"浏览", favorites:"收藏", recommended:"推荐", searching:"正在搜索 Creator Store…",
    found:(n)=>`在 Creator Store 找到 ${n} 首歌`, loadMore:"加载更多", play:"播放", pause:"暂停",
    copyId:"复制 ID", openRoblox:"在 Roblox 打开", copied:(v)=>`已复制: ${v}`, copyFailed:"复制失败",
    noResults:"没有找到歌曲，换个关键词试试。", noFavorites:"还没有收藏，点歌曲上的爱心保存。",
    favTitle:"收藏", locked:"未登录时预览被 Roblox 锁定，ID 在 Studio 里可用。",
    listenRoblox:"在 Roblox 收听", previewError:"预览加载失败，请重试。",
    newFolder:"+ 新建文件夹", folders:"文件夹", addToFolder:"添加到文件夹", folderNamePh:"文件夹名称…", create:"创建", rename:"重命名", deleteFolder:"删除", removeFromFolder:"移出", back:"返回", emptyFolder:"这个文件夹是空的。", unfiled:"未分类的收藏", songsCount:(n)=>`${n} 首歌`, folderCreated:"文件夹已创建", addedToFolder:"已添加到文件夹", confirmDeleteFolder:"删除这个文件夹吗？", shuffleOn:"随机播放开", shuffleOff:"随机播放关", recommendedTitle:"为你推荐", recommendedSub:"Creator Store 热门音频，按投票排序。", shufflePlay:"随机播放", resultsFor:(q)=>`“${q}”的结果` },
  ar: { tagline:"كل الصوتيات من Creator Store في Roblox. عاينها ثم انسخ المعرّف لخريطتك.", searchPh:"ابحث عن أغانٍ وفنانين ومواضيع…", search:"بحث",
    howto:"<b>طريقة الاستخدام:</b> انسخ <b>rbxassetid://ID</b> والصقه في خاصية <b>SoundId</b> في Roblox Studio. بعض الصوتيات مقفلة من Roblox دون تسجيل دخول، فلا تعمل المعاينة هنا، لكن المعرّف يعمل في Studio.",
    browse:"تصفح", favorites:"المفضلة", recommended:"موصى به", searching:"جارٍ البحث في Creator Store…",
    found:(n)=>`تم العثور على ${n} أغنية في Creator Store`, loadMore:"تحميل المزيد", play:"تشغيل", pause:"إيقاف مؤقت",
    copyId:"نسخ المعرّف", openRoblox:"فتح في Roblox", copied:(v)=>`تم النسخ: ${v}`, copyFailed:"فشل النسخ",
    noResults:"لم يتم العثور على أغانٍ. جرّب كلمة أخرى.", noFavorites:"لا مفضلة بعد. اضغط قلب أغنية لحفظها هنا.",
    favTitle:"المفضلة", locked:"المعاينة مقفلة من Roblox دون تسجيل دخول. المعرّف يعمل في Studio.",
    listenRoblox:"استمع في Roblox", previewError:"فشلت المعاينة. حاول مرة أخرى.",
    newFolder:"+ مجلد جديد", folders:"المجلدات", addToFolder:"أضف إلى مجلد", folderNamePh:"اسم المجلد…", create:"إنشاء", rename:"إعادة تسمية", deleteFolder:"حذف", removeFromFolder:"إزالة", back:"رجوع", emptyFolder:"هذا المجلد فارغ.", unfiled:"مفضلة بدون مجلد", songsCount:(n)=>`${n} أغنية`, folderCreated:"تم إنشاء المجلد", addedToFolder:"أُضيف إلى المجلد", confirmDeleteFolder:"حذف هذا المجلد؟", shuffleOn:"الخلط يعمل", shuffleOff:"الخلط متوقف", recommendedTitle:"موصى به لك", recommendedSub:"صوتيات Creator Store الشائعة، مرتبة حسب التصويت.", shufflePlay:"تشغيل عشوائي", resultsFor:(q)=>`نتائج “${q}”` },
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
  folderId: null,
  modalSong: null,
};
if (!T[state.lang]) state.lang = "en";
const t = () => T[state.lang];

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


/* ---------- ikon SVG (tanpa emoji) ---------- */
const ICON_PATHS = {
  folder:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  heart:'<path d="M12 20.5C7 16.5 3.5 13.3 3.5 9.6 3.5 7 5.4 5 7.8 5c1.7 0 3.2.9 4.2 2.3C13 5.9 14.5 5 16.2 5c2.4 0 4.3 2 4.3 4.6 0 3.7-3.5 6.9-8.5 10.9z"/>',
  thumbs:'<path d="M7 11v9H4v-9z"/><path d="M7 11l4.2-7.2c1.6.3 2.6 1.6 2.4 3.2L13 10h6.2c1 0 1.7.9 1.5 1.9l-1 6.2c-.2 1-1 1.9-2.1 1.9H7"/>',
  copy:'<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  external:'<path d="M14 4h6v6"/><path d="M20 4L10 14"/><path d="M20 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h5"/>',
  lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  play:'<path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/>',
  pause:'<rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none"/><rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none"/>',
  next:'<path d="M6 5v14l9-7z" fill="currentColor" stroke="none"/><rect x="17" y="5" width="3" height="14" rx="1" fill="currentColor" stroke="none"/>',
  prev:'<path d="M18 5v14l-9-7z" fill="currentColor" stroke="none"/><rect x="4" y="5" width="3" height="14" rx="1" fill="currentColor" stroke="none"/>',
  shuffle:'<path d="M4 6h4l8 12h4"/><path d="M17 15l3 3-3 3"/><path d="M4 18h4l2.5-3.8"/><path d="M13.5 9.8L16 6h4"/><path d="M17 3l3 3-3 3"/>',
  chevDown:'<path d="M5 9l7 7 7-7"/>',
  chevUp:'<path d="M5 15l7-7 7 7"/>',
  close:'<path d="M6 6l12 12M18 6L6 18"/>',
  spinner:'<circle cx="12" cy="12" r="8" stroke-dasharray="38 14"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.5 2.6 3.8 5.7 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3z"/>',
  sparkle:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
};
function icon(name, cls) {
  const filled = name === "heartFilled";
  const body = ICON_PATHS[filled ? "heart" : name] || "";
  return `<svg class="icon ${cls || ""}" viewBox="0 0 24 24" fill="${filled ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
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
  $("tabFavorites").innerHTML = `${icon("heart")} ${esc(t().favorites)}`;
  $("loadMoreBtn").textContent = t().loadMore;
  const cur = LANGS.find((l) => l.code === state.lang);
  $("langBtn").innerHTML = `${icon("globe")} ${cur ? cur.short : "EN"} ${icon("chevDown")}`;
  updateShufflePlayBtn();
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
  const recActive = !state.theme && !state.keyword;
  $("themeChips").innerHTML =
    `<button class="chip ${recActive ? "active" : ""}" data-rec="1">${icon("sparkle")} ${esc(t().recommended)}</button>` +
    THEMES.map(([label, kw]) =>
      `<button class="chip ${state.theme === kw ? "active" : ""}" data-kw="${esc(kw)}">${esc(label)}</button>`
    ).join("");
  const rec = $("themeChips").querySelector("[data-rec]");
  if (rec) rec.onclick = () => {
    state.theme = null;
    state.keyword = "";
    $("searchInput").value = "";
    state.tab = "browse";
    syncTabs();
    loadSongs(true);
  };
  $("themeChips").querySelectorAll(".chip[data-kw]").forEach((c) => {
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
  } catch (e) {
    if (reset) state.songs = [];
    toast(t().previewError);
  }
  state.loading = false;
  renderList();
}

function setListHead() {
  if (state.tab === "favorites") {
    const folder = currentFolder();
    $("listTitle").textContent = folder ? folder.name : t().favTitle;
    $("listSub").textContent = folder ? t().songsCount(folder.songs.length) : t().unfiled;
  } else if (state.loading && !state.songs.length) {
    $("listTitle").textContent = state.keyword ? t().resultsFor(state.keyword) : t().recommendedTitle;
    $("listSub").textContent = t().searching;
  } else if (state.keyword) {
    $("listTitle").textContent = t().resultsFor(state.keyword);
    $("listSub").textContent = state.songs.length ? t().found((state.totalResults || 0) >= 1000 ? "1000+" : (state.totalResults || state.songs.length)) : "";
  } else {
    $("listTitle").textContent = t().recommendedTitle;
    $("listSub").textContent = t().recommendedSub;
  }
  updateShufflePlayBtn();
}

/* Daftar yang diacak tombol Shuffle play: yang sedang tampil.
   Di tab Favorites (bukan di dalam folder) semua favorit ikut,
   termasuk yang sudah masuk folder. */
function shufflePool() {
  if (state.tab === "favorites" && !state.folderId) return favorites();
  return visibleSongs();
}
function updateShufflePlayBtn() {
  const btn = $("shufflePlayBtn");
  if (!btn) return;
  btn.innerHTML = `${icon("shuffle")} ${esc(t().shufflePlay)}`;
  btn.disabled = !shufflePool().length;
  btn.classList.toggle("active", state.shuffle);
  btn.setAttribute("aria-pressed", state.shuffle ? "true" : "false");
}
function shufflePlay() {
  const pool = shufflePool();
  if (!pool.length) return;
  state.shuffle = true;
  state.queue = pool.slice();
  let candidates = pool.map((s, i) => i).filter((i) => pool[i].id !== state.currentId);
  if (!candidates.length) candidates = pool.map((s, i) => i);
  const idx = candidates[Math.floor(Math.random() * candidates.length)];
  state.currentIndex = idx;
  updatePlayerLabels();
  updateShufflePlayBtn();
  toast(t().shuffleOn);
  playSong(state.queue[idx]);
}

function visibleSongs() {
  if (state.tab === "favorites") {
    const folder = currentFolder();
    if (folder) return folder.songs;
    return favorites().filter((s) => !inAnyFolder(s.id));
  }
  return state.songs;
}

function songRow(song, rank) {
  const playing = state.currentId === song.id && !$("audio").paused;
  const isCurrent = state.currentId === song.id;
  const initials = esc((song.title || "?").trim().slice(0, 2).toUpperCase());
  const cover = song.cover
    ? `<img class="cover" src="${esc(song.cover)}" alt="" loading="lazy">`
    : `<div class="cover-fallback">${initials}</div>`;
  const locked = state.lockedIds.has(song.id);
  return `<article class="song ${isCurrent ? "playing" : ""}" data-id="${song.id}">
    <div class="cover-wrap">
      ${cover}
      <button class="play-bar" data-act="play">${playing ? icon("pause") + esc(t().pause) : icon("play") + esc(t().play)}</button>
    </div>
    <div class="song-body">
      <div class="song-top">
        <div class="song-title">${rank ? `<span class="rank">${rank}</span> ` : ""}${esc(song.title)}</div>
        <span class="song-top-btns">
          <button class="fav-btn" data-act="folder" aria-label="${esc(t().addToFolder)}">${icon("folder")}</button>
          <button class="fav-btn ${isFav(song.id) ? "active" : ""}" data-act="fav" aria-label="Favorite">${isFav(song.id) ? icon("heartFilled") : icon("heart")}</button>
        </span>
      </div>
      <div class="song-artist-row">
        <div class="song-artist">${esc(song.artist)}${song.genre ? " · " + esc(song.genre) : song.album ? " · " + esc(song.album) : ""}</div>
        ${song.duration ? `<span class="song-dur">${fmtDur(song.duration)}</span>` : ""}
      </div>
      <div class="song-actions">
        <span class="action id-chip">${song.id}</span>
        ${song.upVotePercent != null ? `<span class="action vote-chip">${icon("thumbs")} ${song.upVotePercent}%</span>` : ""}
      </div>
      <div class="song-actions">
        <button class="action copy-main" data-act="copy">${icon("copy")} ${esc(t().copyId)}</button>
        <button class="action" data-act="copyRbx">${icon("copy")} rbxassetid://</button>
      </div>
      <div class="song-actions">
        <a class="action" style="text-decoration:none" target="_blank" rel="noopener" href="https://www.roblox.com/library/${song.id}">${icon("external")} ${esc(t().openRoblox)}</a>
        ${state.tab === "favorites" && state.folderId ? `<button class="action" data-act="unfolder">${esc(t().removeFromFolder)}</button>` : ""}
      </div>
      ${locked ? `<div class="locked-note">${icon("lock")} ${esc(t().locked)}<br><a class="listen-btn" target="_blank" rel="noopener" href="https://www.roblox.com/library/${song.id}">${esc(t().listenRoblox)}</a></div>` : ""}
    </div>
  </article>`;
}

function renderList() {
  setListHead();
  const list = visibleSongs();
  const box = $("songList");
  if (state.loading && state.tab === "browse" && !list.length) return; // skeleton tetap
  let headHtml = "";
  if (state.tab === "favorites") {
    headHtml = state.folderId
      ? `<button class="action" id="folderBack">${esc(t().back)}</button>`
      : foldersHtml();
  }
  box.innerHTML = headHtml + list.map((s, i) => songRow(s, i + 1)).join("");
  bindFolders(box);
  const back = box.querySelector("#folderBack");
  if (back) back.onclick = () => { state.folderId = null; renderList(); };
  const empty = $("emptyState");
  if (!list.length) {
    empty.hidden = false;
    empty.textContent =
      state.tab === "favorites" ? (state.folderId ? t().emptyFolder : t().noFavorites) : t().noResults;
  } else empty.hidden = true;
  $("loadMoreBtn").hidden = !(state.tab === "browse" && state.cursor);
  box.querySelectorAll(".song").forEach((row) => {
    const id = Number(row.dataset.id);
    const song = list.find((s) => s.id === id);
    row.querySelector('[data-act="play"]').onclick = () => togglePlay(song, list);
    row.querySelector('[data-act="fav"]').onclick = () => toggleFav(song);
    row.querySelector('[data-act="folder"]').onclick = () => openFolderModal(song);
    const unf = row.querySelector('[data-act="unfolder"]');
    if (unf) unf.onclick = () => { removeSongFromFolder(state.folderId, song.id); renderList(); };
    row.querySelector('[data-act="copy"]').onclick = () => copyText(String(song.id));
    row.querySelector('[data-act="copyRbx"]').onclick = () => copyText(`rbxassetid://${song.id}`);
  });
}


/* ---------- folder favorit (playlist) ---------- */
function folders() {
  try { return JSON.parse(localStorage.getItem("ulyra_folders") || "[]"); } catch (_) { return []; }
}
function saveFolders(list) { localStorage.setItem("ulyra_folders", JSON.stringify(list)); }
function songSnapshot(song) {
  return { id: song.id, title: song.title, artist: song.artist, album: song.album || "",
    genre: song.genre || "", duration: song.duration || 0, cover: song.cover || null,
    upVotePercent: song.upVotePercent != null ? song.upVotePercent : null };
}
function currentFolder() { return folders().find((f) => f.id === state.folderId) || null; }
function inAnyFolder(id) { return folders().some((f) => f.songs.some((s) => s.id === id)); }
function createFolder(name) {
  name = String(name || "").trim().slice(0, 40);
  if (!name) return null;
  const list = folders();
  const folder = { id: "f" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), name, songs: [] };
  list.push(folder);
  saveFolders(list);
  return folder;
}
function addSongToFolder(folderId, song) {
  const list = folders();
  const folder = list.find((f) => f.id === folderId);
  if (!folder) return false;
  if (!folder.songs.some((s) => s.id === song.id)) folder.songs.push(songSnapshot(song));
  saveFolders(list);
  if (!isFav(song.id)) { const favs = favorites(); favs.unshift(songSnapshot(song)); saveFavorites(favs); }
  return true;
}
function removeSongFromFolder(folderId, songId) {
  const list = folders();
  const folder = list.find((f) => f.id === folderId);
  if (!folder) return;
  folder.songs = folder.songs.filter((s) => s.id !== songId);
  saveFolders(list);
}
function renameFolder(folderId, name) {
  name = String(name || "").trim().slice(0, 40);
  if (!name) return;
  const list = folders();
  const folder = list.find((f) => f.id === folderId);
  if (folder) { folder.name = name; saveFolders(list); }
}
function deleteFolder(folderId) {
  saveFolders(folders().filter((f) => f.id !== folderId));
  if (state.folderId === folderId) state.folderId = null;
}

function openFolderModal(song) {
  state.modalSong = song;
  $("folderModalTitle").textContent = t().addToFolder;
  $("newFolderInput").placeholder = t().folderNamePh;
  $("newFolderBtn").textContent = t().create;
  const list = folders();
  $("folderModalList").innerHTML = list.length
    ? list.map((f) => `<button class="modal-folder" data-folder="${f.id}">${icon("folder")} ${esc(f.name)} <span>${esc(t().songsCount(f.songs.length))}</span></button>`).join("")
    : "";
  $("folderModalList").querySelectorAll("[data-folder]").forEach((b) => {
    b.onclick = () => {
      addSongToFolder(b.dataset.folder, state.modalSong);
      $("folderModal").hidden = true;
      toast(t().addedToFolder);
      renderList();
    };
  });
  $("folderModal").hidden = false;
}
$("folderModalClose").onclick = () => { $("folderModal").hidden = true; };
$("folderModal").addEventListener("click", (e) => {
  if (e.target === $("folderModal")) $("folderModal").hidden = true;
});
$("newFolderBtn").onclick = () => {
  const folder = createFolder($("newFolderInput").value);
  if (!folder) return;
  $("newFolderInput").value = "";
  if (state.modalSong) {
    addSongToFolder(folder.id, state.modalSong);
    $("folderModal").hidden = true;
    toast(t().addedToFolder);
  } else {
    toast(t().folderCreated);
  }
  renderList();
};
$("newFolderInput").addEventListener("keydown", (e) => { if (e.key === "Enter") $("newFolderBtn").onclick(); });

function foldersHtml() {
  const list = folders();
  let html = `<div class="folder-head"><span>${esc(t().folders)}</span>
    <button class="action copy-main" id="newFolderQuick">${esc(t().newFolder)}</button></div>`;
  html += list.map((f) => `<div class="folder-card" data-folder="${f.id}">
      <button class="folder-open" data-open="${f.id}">${icon("folder")} <b>${esc(f.name)}</b>
        <span>${esc(t().songsCount(f.songs.length))}</span></button>
      <button class="action" data-rename="${f.id}">${esc(t().rename)}</button>
      <button class="action" data-delete="${f.id}">${esc(t().deleteFolder)}</button>
    </div>`).join("");
  return html;
}
function bindFolders(box) {
  const quick = box.querySelector("#newFolderQuick");
  if (quick) quick.onclick = () => { state.modalSong = null; openFolderModal(null); };
  box.querySelectorAll("[data-open]").forEach((b) => {
    b.onclick = () => { state.folderId = b.dataset.open; renderList(); window.scrollTo(0, 0); };
  });
  box.querySelectorAll("[data-rename]").forEach((b) => {
    b.onclick = () => {
      const f = folders().find((x) => x.id === b.dataset.rename);
      const name = prompt(t().rename, f ? f.name : "");
      if (name) { renameFolder(b.dataset.rename, name); renderList(); }
    };
  });
  box.querySelectorAll("[data-delete]").forEach((b) => {
    b.onclick = () => {
      if (confirm(t().confirmDeleteFolder)) { deleteFolder(b.dataset.delete); renderList(); }
    };
  });
}

function toggleFav(song) {
  const list = favorites();
  const idx = list.findIndex((s) => s.id === song.id);
  if (idx >= 0) list.splice(idx, 1);
  else list.unshift(songSnapshot(song));
  saveFavorites(list);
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
    if (state.tab !== "favorites") state.folderId = null;
    syncTabs();
    if (state.tab === "favorites") renderList();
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
  if (state.currentId === song.id && audio.src && !audio.error) {
    if (audio.paused) {
      try { await audio.play(); }
      catch (_) { await playSong(song); }
    } else audio.pause();
    return;
  }
  state.queue = list.slice();
  state.currentIndex = list.findIndex((s) => s.id === song.id);
  await playSong(song);
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function attemptPlay(song, attempt) {
  return new Promise((resolve, reject) => {
    let done = false;
    const finish = (fn, val) => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      audio.removeEventListener("playing", onPlaying);
      audio.removeEventListener("error", onError);
      fn(val);
    };
    const onPlaying = () => finish(resolve);
    const onError = () => finish(reject, new Error("audio_error"));
    const timer = setTimeout(() => finish(reject, new Error("audio_timeout")), 12000);
    audio.addEventListener("playing", onPlaying);
    audio.addEventListener("error", onError);
    audio.preload = "auto";
    audio.src = `/api/preview?id=${song.id}&stream=1&try=${attempt}`;
    audio.load();
    const p = audio.play();
    if (p && p.catch) p.catch((e) => {
      // AbortError bisa muncul saat src diganti; event error/timeout yang menentukan.
      if (e && e.name !== "AbortError") finish(reject, e);
    });
  });
}

async function checkLocked(song) {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const ctl = new AbortController();
      const timer = setTimeout(() => ctl.abort(), 8000);
      const res = await fetch(`/api/preview?id=${song.id}`, { signal: ctl.signal });
      clearTimeout(timer);
      const data = await res.json().catch(() => ({}));
      if (data.locked) return true;
      if (data.ok) return false;
    } catch (_) { /* coba lagi */ }
    await sleep(500 * (attempt + 1));
  }
  return false;
}

async function playSong(song) {
  const token = ++playToken;
  state.currentId = song.id;
  showPlayer(song);
  $("playBtn").innerHTML = icon("spinner", "spin");
  $("miniPlayBtn").innerHTML = icon("spinner", "spin");
  renderList();
  let lastError = null;
  for (let attempt = 0; attempt < 3; attempt++) {
    if (token !== playToken) return;
    try {
      await attemptPlay(song, attempt);
      if (token !== playToken) return;
      $("playerLocked").hidden = true;
      updatePlayerLabels();
      renderList();
      return;
    } catch (e) {
      lastError = e;
      if (token !== playToken) return;
      if (attempt < 2) await sleep(600 * (attempt + 1));
    }
  }
  if (token !== playToken) return;
  // Semua percobaan gagal: cek apakah memang terkunci sebelum bilang error.
  if (await checkLocked(song)) {
    if (token !== playToken) return;
    state.lockedIds.add(song.id);
    audio.pause();
    audio.removeAttribute("src");
    $("playerLocked").hidden = false;
    $("playerLocked").innerHTML =
      `${icon("lock")} ${esc(t().locked)} <a target="_blank" rel="noopener" href="https://www.roblox.com/library/${song.id}">${esc(t().listenRoblox)}</a>`;
  } else {
    toast(t().previewError);
  }
  updatePlayerLabels();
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
  document.body.classList.toggle("player-open", !state.minimized);
  document.body.classList.toggle("mini-open", state.minimized);
  updatePlayerLabels();
}
function updatePlayerLabels() {
  const playing = !audio.paused && !!audio.src;
  $("playBtn").innerHTML = icon(playing ? "pause" : "play");
  $("miniPlayBtn").innerHTML = icon(playing ? "pause" : "play");
  $("shuffleBtn").classList.toggle("active", state.shuffle);
  $("shuffleBtn").setAttribute("aria-pressed", state.shuffle ? "true" : "false");
}
function closePlayer() {
  playToken++;
  audio.pause();
  audio.removeAttribute("src");
  state.currentId = null;
  state.minimized = false;
  $("player").hidden = true;
  $("miniPlayer").hidden = true;
  document.body.classList.remove("player-open", "mini-open");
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
  if (!audio.src || audio.error) playSong(song);
  else if (audio.paused) audio.play().catch(() => playSong(song));
  else audio.pause();
};
$("miniPlayBtn").onclick = $("playBtn").onclick;
$("nextBtn").onclick = () => stepSong(1);
$("prevBtn").onclick = () => stepSong(-1);
$("shuffleBtn").onclick = () => {
  state.shuffle = !state.shuffle;
  updatePlayerLabels();
  updateShufflePlayBtn();
  toast(state.shuffle ? t().shuffleOn : t().shuffleOff);
};
$("shufflePlayBtn").onclick = shufflePlay;
$("playerCopyBtn").onclick = () => {
  if (state.currentId) copyText(String(state.currentId));
};
$("playerMinBtn").onclick = () => {
  state.minimized = true;
  $("player").hidden = true;
  $("miniPlayer").hidden = false;
  document.body.classList.remove("player-open");
  document.body.classList.add("mini-open");
};
$("miniExpandBtn").onclick = () => {
  state.minimized = false;
  $("miniPlayer").hidden = true;
  $("player").hidden = false;
  document.body.classList.remove("mini-open");
  document.body.classList.add("player-open");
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

function setStaticIcons() {
  $("searchIcon").innerHTML = icon("search");
  $("playerMinBtn").innerHTML = icon("chevDown");
  $("playerCloseBtn").innerHTML = icon("close");
  $("shuffleBtn").innerHTML = icon("shuffle");
  $("prevBtn").innerHTML = icon("prev");
  $("nextBtn").innerHTML = icon("next");
  $("playerCopyBtn").innerHTML = icon("copy");
  $("miniExpandBtn").innerHTML = icon("chevUp");
  $("miniCloseBtn").innerHTML = icon("close");
  $("folderModalClose").innerHTML = icon("close");
  updatePlayerLabels();
}

/* ---------- mulai ---------- */
setStaticIcons();
applyLang();
loadSongs(true);
