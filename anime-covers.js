const coverCache = new Map();

async function showWinnerCover(title, imgEl, fallbackUrl) {
  imgEl.src = fallbackUrl || "";

  if (!title) return;

  // 1. Сначала проверяем кэш в памяти
  if (coverCache.has(title)) {
    imgEl.src = coverCache.get(title);
    return;
  }

  // 2. Ищем в локальном словаре путей (рядом с index.html)
  const store = window.ANIME_COVERS || {};
  const map = store.items || {};
  const fallback = fallbackUrl || store.fallback || "";
  const url = map[title];

  if (!url) {
    imgEl.src = fallback;
    return;
  }

  // 3. Грузим только при победе с защитой от битой ссылки
  const probe = new Image();
  probe.decoding = "async";
  probe.onload = () => {
    coverCache.set(title, url);
    imgEl.src = url;
  };
  probe.onerror = () => {
    imgEl.src = fallback;
  };
  probe.src = url;
}
