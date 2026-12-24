const RECITERS = [
  { id: "Husary_128kbps", name: "محمود خليل الحصري" },
  { id: "Minshawy_Murattal_128kbps", name: "محمد صديق المنشاوي" },
  { id: "Abdul_Basit_Murattal_192kbps", name: "عبد الباسط عبد الصمد" },
  { id: "Mustafa_Ismail_48kbps", name: "مصطفى إسماعيل" },
  { id: "Fares_Abbad_64kbps", name: "فارس عباد" },
  { id: "Maher_AlMuaiqly128kbps", name: "ماهر المعيقلي" },
  { id: "Ghamadi_40kbps", name: "سعد الغامدي" },
  { id: "Yasser_Ad-Dussary_128kbps", name: "ياسر الدوسري" },
  { id: "Muhammad_Al_Tablaway_128kbps", name: "محمود علي البنا" },
  { id: "Ahmed_ibn_Ali_al-Ajamy_128kbps_ketab", name: "أحمد العجمي" }
];

const RADIO_STREAM_URL = "https://stream.radiojar.com/8s5u5tpdtwzuv";
const STORAGE_KEY = "mushaf_hifz_state_v38";

const state = {
  surahs: [],
  currentSurah: 1,
  ayahs: [],
  currentAyahIndex: 0,
  bookmark: { surah: 1, ayah: 1 },
  reciter: RECITERS[0].id,
  repeatCount: 1,
  repeatRemaining: 1,
  loopMode: false,
  isPlaying: false,
  isRadioPlaying: false,
  hifzMode: false,
  tajweedMode: true,
  fontSize: 30,
  darkMode: false
};

const els = {};

function cacheElements() {
  const ids = [
    "menu-toggle", "close-drawer", "side-drawer", "drawer-backdrop",
    "surah-search", "surah-list", "surah-title", "juz-label",
    "save-bookmark-btn", "bookmark-go-btn", "bookmark-badge",
    "hifz-toggle", "tajweed-toggle", "font-decrease", "font-increase",
    "theme-toggle", "radio-toggle", "radio-player", "status-banner",
    "ayahs-container", "prev-surah", "next-surah", "play-toggle",
    "reciter-select", "repeat-select", "loop-mode-btn",
    "current-ayah-label", "ayah-player", "toast"
  ];
  ids.forEach((id) => {
    els[id] = document.getElementById(id);
  });
}

function showToast(message) {
  if (!els.toast) return;
  els.toast.textContent = message;
  els.toast.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    els.toast.classList.remove("show");
  }, 2400);
}

function setStatus(message = "") {
  if (!els.status-banner && !els["status-banner"]) return;
  const banner = els["status-banner"];
  if (!message) {
    banner.hidden = true;
    banner.textContent = "";
    return;
  }
  banner.hidden = false;
  banner.textContent = message;
}

function loadSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (saved.currentSurah) state.currentSurah = Number(saved.currentSurah) || 1;
    if (saved.bookmark) state.bookmark = saved.bookmark;
    if (saved.reciter) state.reciter = saved.reciter;
    if (saved.repeatCount) state.repeatCount = Number(saved.repeatCount) || 1;
    if (typeof saved.loopMode === "boolean") state.loopMode = saved.loopMode;
    if (typeof saved.hifzMode === "boolean") state.hifzMode = saved.hifzMode;
    if (typeof saved.tajweedMode === "boolean") state.tajweedMode = saved.tajweedMode;
    if (saved.fontSize) state.fontSize = Number(saved.fontSize) || 30;
    if (typeof saved.darkMode === "boolean") state.darkMode = saved.darkMode;
  } catch (_) {}
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      currentSurah: state.currentSurah,
      bookmark: state.bookmark,
      reciter: state.reciter,
      repeatCount: state.repeatCount,
      loopMode: state.loopMode,
      hifzMode: state.hifzMode,
      tajweedMode: state.tajweedMode,
      fontSize: state.fontSize,
      darkMode: state.darkMode
    }));
  } catch (_) {}
}

function applyVisualSettings() {
  document.body.classList.toggle("theme-dark", state.darkMode);
  document.body.classList.toggle("hifz-mode", state.hifzMode);
  document.body.classList.toggle("tajweed-on", state.tajweedMode);
  document.documentElement.style.setProperty("--quran-size", `${state.fontSize}px`);

  els["hifz-toggle"]?.classList.toggle("active", state.hifzMode);
  els["tajweed-toggle"]?.classList.toggle("active", state.tajweedMode);
  els["loop-mode-btn"]?.classList.toggle("active", state.loopMode);
  if (els["repeat-select"]) els["repeat-select"].value = String(state.repeatCount);
  if (els["reciter-select"]) els["reciter-select"].value = state.reciter;
  if (els["bookmark-badge"]) els["bookmark-badge"].textContent = String(state.bookmark.surah || 1);
}

function populateReciters() {
  const select = els["reciter-select"];
  if (!select) return;
  select.innerHTML = RECITERS.map(
    (r) => `<option value="${r.id}">${r.name}</option>`
  ).join("");
  select.value = state.reciter;
}

function formatTajweedText(text) {
  if (!state.tajweedMode) return text;
  return text
    .replace(/([اويٰ][\u064e\u0650\u064f]?[\u0651]?)/g, '<span class="tj-madd">$1</span>')
    .replace(/([نم][\u0651])/g, '<span class="tj-ghunna">$1</span>')
    .replace(/([قطبجد][\u0652])/g, '<span class="tj-qalqalah">$1</span>');
}

function buildAudioUrl(surahNum, ayahNum) {
  const s = String(surahNum).padStart(3, "0");
  const a = String(ayahNum).padStart(3, "0");
  return `https://everyayah.com/data/${state.reciter}/${s}${a}.mp3`;
}

function renderSurahList(filter = "") {
  const container = els["surah-list"];
  if (!container) return;
  const q = filter.trim();
  const list = state.surahs.filter(
    (s) => !q || s.name.includes(q) || s.englishName.toLowerCase().includes(q.toLowerCase()) || String(s.number) === q
  );
  container.innerHTML = list.map((s) => `
    <button type="button" class="surah-row ${s.number === state.currentSurah ? "active" : ""}" data-surah="${s.number}">
      <span>${s.number}. ${s.name}</span>
      <small>${s.numberOfAyahs} آية</small>
    </button>
  `).join("");
}

function updateActiveAyahUI() {
  const items = els["ayahs-container"]?.querySelectorAll(".ayah-item") || [];
  items.forEach((el, idx) => {
    el.classList.toggle("active", idx === state.currentAyahIndex);
  });
  const currentAyah = state.ayahs[state.currentAyahIndex];
  const ayahNum = currentAyah ? currentAyah.numberInSurah : 1;
  if (els["current-ayah-label"]) {
    els["current-ayah-label"].textContent = `آية ${ayahNum}`;
  }
  const activeEl = items[state.currentAyahIndex];
  if (activeEl && state.isPlaying) {
    activeEl.scrollIntoView({ behavior: "smooth", block: "center" });
  }
}

function renderAyahs() {
  const container = els["ayahs-container"];
  if (!container) return;

  if (!state.ayahs.length) {
    container.innerHTML = '<div class="loading-state">لا توجد آيات متاحة حالياً.</div>';
    return;
  }

  container.innerHTML = state.ayahs.map((ayah, idx) => `
    <span class="ayah-item ${idx === state.currentAyahIndex ? "active" : ""}" data-index="${idx}">
      <span class="ayah-text">${formatTajweedText(ayah.text)}</span>
      <span class="ayah-num">${ayah.numberInSurah}</span>
    </span>
  `).join(" ");
}

async function fetchSurahList() {
  const cacheKey = "mushaf_surah_list_v1";
  try {
    const res = await fetch("https://api.alquran.cloud/v1/surah");
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    if (Array.isArray(data.data) && data.data.length) {
      state.surahs = data.data;
      localStorage.setItem(cacheKey, JSON.stringify(state.surahs));
      renderSurahList(els["surah-search"]?.value || "");
      return;
    }
  } catch (_) {}

  const cached = localStorage.getItem(cacheKey);
  if (cached) {
    state.surahs = JSON.parse(cached);
    renderSurahList();
  }
}

async function loadSurah(surahNumber, targetAyah = 1) {
  const num = Math.min(114, Math.max(1, Number(surahNumber) || 1));
  state.currentSurah = num;
  saveState();

  const surahMeta = state.surahs.find((s) => s.number === num);
  if (els["surah-title"]) {
    els["surah-title"].textContent = surahMeta ? surahMeta.name : `سورة ${num}`;
  }

  const cacheKey = `mushaf_surah_${num}_v1`;
  let loaded = false;

  try {
    const res = await fetch(`https://api.alquran.cloud/v1/surah/${num}/quran-uthmani`);
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    if (data?.data?.ayahs?.length) {
      state.ayahs = data.data.ayahs;
      localStorage.setItem(cacheKey, JSON.stringify(data.data));
      setStatus("");
      loaded = true;
    }
  } catch (_) {
    const cached = localStorage.getItem(cacheKey);
    if (cached) {
      const parsed = JSON.parse(cached);
      state.ayahs = parsed.ayahs || [];
      setStatus("تم التحميل من الذاكرة المحلية (وضع عدم الاتصال).");
      loaded = true;
    }
  }

  if (!loaded) {
    setStatus("تعذر جلب الآيات من الإنترنت، تأكد من الاتصال ثم أعد المحاولة.");
    state.ayahs = [
      { numberInSurah: 1, juz: 1, text: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ" }
    ];
  }

  const firstJuz = state.ayahs[0]?.juz || 1;
  if (els["juz-label"]) els["juz-label"].textContent = `الجزء ${firstJuz}`;

  const foundIdx = Math.max(0, state.ayahs.findIndex((a) => a.numberInSurah >= targetAyah));
  state.currentAyahIndex = foundIdx;
  state.repeatRemaining = state.repeatCount;

  renderAyahs();
  renderSurahList(els["surah-search"]?.value || "");
  updateActiveAyahUI();
}

function stopRadio() {
  const radio = els["radio-player"];
  if (radio) {
    radio.pause();
    radio.src = "";
  }
  state.isRadioPlaying = false;
  els["radio-toggle"]?.classList.remove("playing");
  if (els["radio-toggle"]) els["radio-toggle"].textContent = "📻 إذاعة القرآن الكريم";
}

function toggleRadio() {
  const radio = els["radio-player"];
  if (!radio) return;
  if (state.isRadioPlaying) {
    stopRadio();
    return;
  }
  stopAyahAudio();
  radio.src = RADIO_STREAM_URL;
  radio.play().then(() => {
    state.isRadioPlaying = true;
    els["radio-toggle"]?.classList.add("playing");
    if (els["radio-toggle"]) els["radio-toggle"].textContent = "⏹ إيقاف إذاعة القرآن";
  }).catch(() => {
    showToast("تعذر تشغيل الإذاعة حالياً");
  });
}

function stopAyahAudio() {
  const player = els["ayah-player"];
  if (player) player.pause();
  state.isPlaying = false;
  if (els["play-toggle"]) els["play-toggle"].textContent = "▶";
}

function playCurrentAyah() {
  const player = els["ayah-player"];
  const ayah = state.ayahs[state.currentAyahIndex];
  if (!player || !ayah) return;

  stopRadio();
  player.src = buildAudioUrl(state.currentSurah, ayah.numberInSurah);
  updateActiveAyahUI();

  player.play().then(() => {
    state.isPlaying = true;
    if (els["play-toggle"]) els["play-toggle"].textContent = "❚❚";
  }).catch(() => {
    state.isPlaying = false;
    if (els["play-toggle"]) els["play-toggle"].textContent = "▶";
    showToast("تعذر تشغيل التلاوة لهذه الآية");
  });
}

function toggleDrawer(open) {
  els["side-drawer"]?.classList.toggle("open", open);
  els["drawer-backdrop"]?.classList.toggle("open", open);
  els["side-drawer"]?.setAttribute("aria-hidden", String(!open));
}

function bindEvents() {
  els["menu-toggle"]?.addEventListener("click", () => toggleDrawer(true));
  els["close-drawer"]?.addEventListener("click", () => toggleDrawer(false));
  els["drawer-backdrop"]?.addEventListener("click", () => toggleDrawer(false));

  els["surah-search"]?.addEventListener("input", (e) => {
    renderSurahList(e.target.value);
  });

  els["surah-list"]?.addEventListener("click", (e) => {
    const btn = e.target.closest(".surah-row");
    if (!btn) return;
    const surahNum = Number(btn.dataset.surah);
    toggleDrawer(false);
    stopAyahAudio();
    loadSurah(surahNum, 1);
  });

  els["ayahs-container"]?.addEventListener("click", (e) => {
    const item = e.target.closest(".ayah-item");
    if (!item) return;
    const idx = Number(item.dataset.index);
    if (state.hifzMode && !item.classList.contains("revealed")) {
      item.classList.add("revealed");
      showToast("تم إظهار الآية");
      return;
    }
    state.currentAyahIndex = idx;
    state.repeatRemaining = state.repeatCount;
    playCurrentAyah();
  });

  els["play-toggle"]?.addEventListener("click", () => {
    if (state.isPlaying) {
      stopAyahAudio();
    } else {
      playCurrentAyah();
    }
  });

  els["reciter-select"]?.addEventListener("change", (e) => {
    state.reciter = e.target.value;
    saveState();
    if (state.isPlaying) playCurrentAyah();
  });

  els["repeat-select"]?.addEventListener("change", (e) => {
    state.repeatCount = Number(e.target.value) || 1;
    state.repeatRemaining = state.repeatCount;
    saveState();
  });

  els["loop-mode-btn"]?.addEventListener("click", () => {
    state.loopMode = !state.loopMode;
    applyVisualSettings();
    saveState();
    showToast(state.loopMode ? "وضع التكرار المستمر مفعّل" : "وضع التكرار العادي");
  });

  els["ayah-player"]?.addEventListener("ended", () => {
    if (state.repeatRemaining > 1) {
      state.repeatRemaining -= 1;
      playCurrentAyah();
      return;
    }
    state.repeatRemaining = state.repeatCount;
    if (state.currentAyahIndex + 1 < state.ayahs.length) {
      state.currentAyahIndex += 1;
      playCurrentAyah();
    } else if (state.loopMode) {
      state.currentAyahIndex = 0;
      playCurrentAyah();
    } else {
      stopAyahAudio();
    }
  });

  els["radio-toggle"]?.addEventListener("click", toggleRadio);

  els["hifz-toggle"]?.addEventListener("click", () => {
    state.hifzMode = !state.hifzMode;
    if (!state.hifzMode) {
      els["ayahs-container"]?.querySelectorAll(".revealed").forEach((el) => el.classList.remove("revealed"));
    }
    applyVisualSettings();
    saveState();
    showToast(state.hifzMode ? "وضع التسميع الغيبي مفعّل (اضغط على الآية لإظهارها)" : "تم إيقاف التسميع الغيبي");
  });

  els["tajweed-toggle"]?.addEventListener("click", () => {
    state.tajweedMode = !state.tajweedMode;
    applyVisualSettings();
    saveState();
    renderAyahs();
  });

  els["font-increase"]?.addEventListener("click", () => {
    state.fontSize = Math.min(48, state.fontSize + 2);
    applyVisualSettings();
    saveState();
  });

  els["font-decrease"]?.addEventListener("click", () => {
    state.fontSize = Math.max(22, state.fontSize - 2);
    applyVisualSettings();
    saveState();
  });

  els["theme-toggle"]?.addEventListener("click", () => {
    state.darkMode = !state.darkMode;
    applyVisualSettings();
    saveState();
  });

  els["save-bookmark-btn"]?.addEventListener("click", () => {
    const ayahNum = state.ayahs[state.currentAyahIndex]?.numberInSurah || 1;
    state.bookmark = { surah: state.currentSurah, ayah: ayahNum };
    applyVisualSettings();
    saveState();
    showToast(`تم حفظ العلامة: سورة ${state.currentSurah} آية ${ayahNum}`);
  });

  els["bookmark-go-btn"]?.addEventListener("click", () => {
    stopAyahAudio();
    loadSurah(state.bookmark.surah || 1, state.bookmark.ayah || 1);
    showToast("تم الانتقال إلى العلامة المرجعية");
  });

  els["prev-surah"]?.addEventListener("click", () => {
    stopAyahAudio();
    loadSurah(state.currentSurah > 1 ? state.currentSurah - 1 : 114, 1);
  });

  els["next-surah"]?.addEventListener("click", () => {
    stopAyahAudio();
    loadSurah(state.currentSurah < 114 ? state.currentSurah + 1 : 1, 1);
  });
}

function registerServiceWorker() {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
}

document.addEventListener("DOMContentLoaded", async () => {
  cacheElements();
  loadSavedState();
  populateReciters();
  applyVisualSettings();
  bindEvents();
  registerServiceWorker();
  await fetchSurahList();
  await loadSurah(state.currentSurah, state.bookmark.surah === state.currentSurah ? state.bookmark.ayah : 1);
});