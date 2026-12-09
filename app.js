const API_BASE = 'https://api.alquran.cloud/v1';
const AUDIO_CDN = 'https://cdn.islamic.network/quran/audio/128';
const WHATSAPP_NUMBER = '201208882667';
const TOTAL_PAGES = 604;

const RECITERS = [
  { id: 'ar.husary', name: 'محمود خليل الحصري (المعلم)' },
  { id: 'ar.minshawi', name: 'محمد صديق المنشاوي' },
  { id: 'ar.abdulbasitmurattal', name: 'عبد الباسط عبد الصمد' },
  { id: 'ar.alafasy', name: 'مشاري راشد العفاسي' },
  { id: 'ar.yasseraldossari', name: 'ياسر الدوسري' },
  { id: 'ar.faresabbad', name: 'فارس عباد' },
  { id: 'ar.saadalghamdi', name: 'سعد الغامدي' },
  { id: 'ar.mahermuaiqly', name: 'ماهر المعيقلي' },
  { id: 'ar.hudhaify', name: 'علي بن عبد الرحمن الحذيفي' },
  { id: 'ar.saoodshuraym', name: 'سعود الشريم' },
  { id: 'ar.abdurrahmaansudais', name: 'عبد الرحمن السديس' },
  { id: 'ar.shaatree', name: 'أبو بكر الشاطري' },
  { id: 'ar.muhammadjibreel', name: 'محمد جبريل' }
];

// أرقام أول صفحة لكل سورة في مصحف المدينة (١ إلى ١١٤)
const SURAH_START_PAGES = [
  1, 2, 50, 77, 106, 128, 151, 177, 187, 208, 221, 235, 249, 255, 262, 267, 282, 293, 305, 312,
  322, 332, 342, 350, 359, 367, 377, 385, 396, 404, 411, 415, 418, 428, 434, 440, 446, 453, 458, 467,
  477, 483, 489, 496, 499, 502, 507, 511, 515, 518, 520, 523, 526, 528, 531, 534, 537, 542, 545, 549,
  551, 553, 554, 556, 558, 560, 562, 564, 566, 568, 570, 572, 574, 575, 577, 578, 580, 582, 583, 585,
  586, 587, 587, 589, 590, 591, 591, 592, 593, 594, 595, 595, 596, 596, 597, 597, 598, 598, 599, 599,
  600, 600, 601, 601, 601, 602, 602, 602, 603, 603, 603, 604, 604, 604
];

let allSurahs = [];
let currentPage = parseInt(localStorage.getItem('lastMushafPage')) || 1;
let pagesCache = {};
let selectedReciter = localStorage.getItem('selectedReciter') || 'ar.husary';
let fontSize = parseInt(localStorage.getItem('quranFontSize')) || 24;
let isReciteMode = false;
let isTajweedOn = true;

// مشغل صوت مزدوج متصل بدون سكتة
let audioMain = new Audio();
let audioNext = new Audio();
let isPlayingSequence = false;
let playQueue = [];
let playIndex = 0;

const pagesTrack = document.getElementById('pages-track');
const surahListEl = document.getElementById('surah-list');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');

function toArabicDigits(num) {
  return String(num).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
}

// تحليل ألوان التجويد الرسمية بدقة
function parseOfficialTajweed(rawText) {
  return rawText.replace(/\[([a-zA-Z]+)(?::\d+)?\[([^\]]+)\]/g, (_, rule, letters) => {
    let cls = '';
    if (['g', 'n', 'idgh', 'ikhf', 'iql', 'ghn'].some(k => rule.startsWith(k))) {
      cls = 'tj-ghunnah';
    } else if (rule.startsWith('q')) {
      cls = 'tj-qalqalah';
    } else if (rule.startsWith('m') || rule.startsWith('p')) {
      cls = 'tj-madd';
    } else if (rule.startsWith('h') || rule.startsWith('s') || rule.startsWith('l')) {
      cls = 'tj-silent';
    }
    return cls ? `<span class="${cls}">${letters}</span>` : letters;
  });
}

document.addEventListener('DOMContentLoaded', async () => {
  document.body.classList.add('tajweed-enabled');
  if (localStorage.getItem('quranTheme') === 'dark') {
    document.body.classList.add('theme-dark');
  }
  renderRecitersModal();
  buildAllPageSlots();
  await loadSurahList();
  await goToPage(currentPage, false);
});

// إنشاء 604 خانة أفقية للتقليب الفوري من اليمين لليسار
function buildAllPageSlots() {
  const frag = document.createDocumentFragment();
  for (let p = 1; p <= TOTAL_PAGES; p++) {
    const sheet = document.createElement('section');
    sheet.className = 'mushaf-sheet';
    sheet.id = `sheet-${p}`;
    sheet.dataset.page = p;
    sheet.innerHTML = `<div class="loader">جاري تحميل صفحة ${toArabicDigits(p)}...</div>`;
    frag.appendChild(sheet);
  }
  pagesTrack.appendChild(frag);

  // مراقبة التقليب الأفقي بالإصبع
  let scrollTimeout = null;
  pagesTrack.addEventListener('scroll', () => {
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
      const pageWidth = pagesTrack.clientWidth;
      if (!pageWidth) return;
      const index = Math.round(Math.abs(pagesTrack.scrollLeft) / pageWidth) + 1;
      const clamped = Math.min(TOTAL_PAGES, Math.max(1, index));
      if (clamped !== currentPage) {
        onPageChanged(clamped);
      }
    }, 90);
  });
}

async function goToPage(pageNum, smooth = true) {
  const target = Math.min(TOTAL_PAGES, Math.max(1, parseInt(pageNum) || 1));
  const sheet = document.getElementById(`sheet-${target}`);
  if (sheet) {
    sheet.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', inline: 'start' });
  }
  await onPageChanged(target);
}

async function onPageChanged(pageNum) {
  currentPage = pageNum;
  localStorage.setItem('lastMushafPage', pageNum);
  document.getElementById('page-indicator-badge').textContent = `ص ${toArabicDigits(pageNum)}`;

  await renderPageContent(pageNum);
  if (pageNum < TOTAL_PAGES) renderPageContent(pageNum + 1);
  if (pageNum > 1) renderPageContent(pageNum - 1);

  updateTopBarForPage(pageNum);
}

async function fetchPageData(pageNum) {
  if (pagesCache[pageNum]) return pagesCache[pageNum];
  const localKey = `mushaf_page_tj_${pageNum}`;
  const saved = localStorage.getItem(localKey);
  if (saved) {
    pagesCache[pageNum] = JSON.parse(saved);
    return pagesCache[pageNum];
  }
  const res = await fetch(`${API_BASE}/page/${pageNum}/quran-tajweed`);
  const json = await res.json();
  if (json.code === 200) {
    pagesCache[pageNum] = json.data;
    try { localStorage.setItem(localKey, JSON.stringify(json.data)); } catch (e) {}
    return json.data;
  }
  return null;
}

async function renderPageContent(pageNum) {
  const sheet = document.getElementById(`sheet-${pageNum}`);
  if (!sheet || sheet.dataset.loaded === 'true') return;

  try {
    const pageData = await fetchPageData(pageNum);
    if (!pageData || !pageData.ayahs.length) return;

    const firstAyah = pageData.ayahs[0];
    const lastAyah = pageData.ayahs[pageData.ayahs.length - 1];
    const juzNum = firstAyah.juz;
    const surahNameHeader = lastAyah.surah.name;

    // الزخرفة الافتتاحية المذهبة للصفحتين 1 (الفاتحة) و 2 (أوائل البقرة)
    const isOrnateOpening = (pageNum === 1 || pageNum === 2);

    let html = `
      <div class="sheet-top-meta">
        <span>الْجُزْءُ ${toArabicDigits(juzNum)}</span>
        <span>${surahNameHeader}</span>
      </div>
      <div class="sheet-body-frame ${isOrnateOpening ? 'ornate-opening' : ''}">
        ${isOrnateOpening ? '<span class="ornate-corner tr"></span><span class="ornate-corner tl"></span><span class="ornate-corner br"></span><span class="ornate-corner bl"></span>' : ''}
        <div class="ayahs-flow" style="font-size: ${fontSize}px;">
    `;

    let lastSurahInPage = null;

    pageData.ayahs.forEach(ayah => {
      if (ayah.numberInSurah === 1 && ayah.surah.number !== lastSurahInPage) {
        lastSurahInPage = ayah.surah.number;
        html += `
          <div class="surah-banner-box">
            <h2>${ayah.surah.name}</h2>
          </div>
        `;
        if (ayah.surah.number !== 1 && ayah.surah.number !== 9) {
          html += `<div class="bismillah-line">بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ</div>`;
        }
      }

      let raw = ayah.text;
      if (ayah.surah.number !== 1 && ayah.numberInSurah === 1) {
        raw = raw.replace(/^بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ\s*/, '')
                 .replace(/^\[h:\d+\[بِ\]سْمِ \[h:\d+\[ٱ\]للَّهِ \[h:\d+\[ٱ\]لرَّحْمَـٰنِ \[h:\d+\[ٱ\]لرَّحِيمِ\s*/, '');
      }

      const formatted = parseOfficialTajweed(raw);
      html += `<span class="ayah-unit" id="global-ayah-${ayah.number}" data-global="${ayah.number}" data-insurah="${ayah.numberInSurah}" data-page="${pageNum}" onclick="handleAyahClick(${ayah.number}, ${pageNum})"><span class="ayah-text-body">${formatted}</span> <span class="ayah-num-mark">﴿${toArabicDigits(ayah.numberInSurah)}﴾</span> </span>`;
    });

    html += `
        </div>
      </div>
      <div class="sheet-bottom-meta">
        <button class="flip-hint-btn" onclick="goToPage(${pageNum + 1})">التالي ←</button>
        <span class="page-num-pill">${toArabicDigits(pageNum)}</span>
        <button class="flip-hint-btn" onclick="goToPage(${pageNum - 1})">→ السابق</button>
      </div>
    `;

    sheet.innerHTML = html;
    sheet.dataset.loaded = 'true';

    if (pageNum === currentPage) updateTopBarForPage(pageNum);
  } catch (e) {
    sheet.innerHTML = `<div class="loader">تعذر تحميل صفحة ${toArabicDigits(pageNum)}. تأكد من الإنترنت.</div>`;
  }
}

function updateTopBarForPage(pageNum) {
  const data = pagesCache[pageNum];
  if (!data || !data.ayahs.length) return;
  const first = data.ayahs[0];
  const last = data.ayahs[data.ayahs.length - 1];
  document.getElementById('current-surah-title').textContent = first.surah.name;

  const fromIn = document.getElementById('from-ayah-input');
  const toIn = document.getElementById('to-ayah-input');
  fromIn.value = first.numberInSurah;
  toIn.value = last.numberInSurah;
}

window.handleAyahClick = function(globalNum, pageNum) {
  const el = document.getElementById(`global-ayah-${globalNum}`);
  if (isReciteMode && el) {
    el.classList.toggle('revealed');
    return;
  }
  const pageData = pagesCache[pageNum];
  if (!pageData) return;
  const startIdx = pageData.ayahs.findIndex(a => a.number === globalNum);
  if (startIdx !== -1) {
    startQueuePlayback(pageData.ayahs.slice(startIdx));
  }
};

// ==========================================
// التلاوة المتصلة بدون أي سكتة (Gapless Audio)
// ==========================================
function getAyahAudioUrl(globalAyahNumber) {
  return `${AUDIO_CDN}/${selectedReciter}/${globalAyahNumber}.mp3`;
}

function startQueuePlayback(ayahsArray) {
  stopAudioPlayback();
  if (!ayahsArray || !ayahsArray.length) return;
  playQueue = ayahsArray;
  playIndex = 0;
  isPlayingSequence = true;

  document.getElementById('play-page-btn').classList.add('hidden');
  document.getElementById('play-range-btn').classList.add('hidden');
  document.getElementById('stop-audio-btn').classList.remove('hidden');

  if (document.body.classList.contains('full-reading-mode')) {
    document.getElementById('mini-player-pill').classList.remove('hidden');
  }
  playCurrentIndex();
}

function playCurrentIndex() {
  if (!isPlayingSequence || playIndex >= playQueue.length) {
    if (document.getElementById('repeat-range-chk').checked && playQueue.length) {
      playIndex = 0;
    } else {
      stopAudioPlayback();
      return;
    }
  }

  const item = playQueue[playIndex];
  document.querySelectorAll('.ayah-unit.active-audio').forEach(el => el.classList.remove('active-audio'));
  const el = document.getElementById(`global-ayah-${item.number}`);
  if (el) el.classList.add('active-audio');

  // تحميل مسبق للآية التالية في الخلفية لمنع السكتة
  const nextItem = playQueue[playIndex + 1];
  if (nextItem) {
    audioNext.src = getAyahAudioUrl(nextItem.number);
    audioNext.preload = 'auto';
    audioNext.load();
  }

  audioMain.src = getAyahAudioUrl(item.number);
  audioMain.play().catch(() => {});

  audioMain.ontimeupdate = () => {
    if (audioMain.duration && (audioMain.duration - audioMain.currentTime) <= 0.18) {
      audioMain.ontimeupdate = null;
      playIndex++;
      playCurrentIndex();
    }
  };

  audioMain.onended = () => {
    if (audioMain.ontimeupdate) {
      audioMain.ontimeupdate = null;
      playIndex++;
      playCurrentIndex();
    }
  };
}

function stopAudioPlayback() {
  isPlayingSequence = false;
  audioMain.pause();
  audioMain.ontimeupdate = null;
  audioNext.pause();
  document.querySelectorAll('.ayah-unit.active-audio').forEach(el => el.classList.remove('active-audio'));
  document.getElementById('play-page-btn').classList.remove('hidden');
  document.getElementById('play-range-btn').classList.remove('hidden');
  document.getElementById('stop-audio-btn').classList.add('hidden');
  document.getElementById('mini-player-pill').classList.add('hidden');
}

document.getElementById('play-page-btn').onclick = () => {
  const data = pagesCache[currentPage];
  if (data && data.ayahs.length) startQueuePlayback(data.ayahs);
};

document.getElementById('play-range-btn').onclick = () => {
  const data = pagesCache[currentPage];
  if (!data) return;
  const from = parseInt(document.getElementById('from-ayah-input').value) || 1;
  const to = parseInt(document.getElementById('to-ayah-input').value) || 999;
  const filtered = data.ayahs.filter(a => a.numberInSurah >= from && a.numberInSurah <= to);
  startQueuePlayback(filtered.length ? filtered : data.ayahs);
};

document.getElementById('stop-audio-btn').onclick = stopAudioPlayback;

// ==========================================
// الفهرس والقراء وباقي الأدوات
// ==========================================
async function loadSurahList() {
  try {
    const cached = localStorage.getItem('surahsMeta');
    if (cached) {
      allSurahs = JSON.parse(cached);
      renderSurahList(allSurahs);
    }
    const res = await fetch(`${API_BASE}/surah`);
    const data = await res.json();
    if (data.code === 200) {
      allSurahs = data.data;
      localStorage.setItem('surahsMeta', JSON.stringify(allSurahs));
      renderSurahList(allSurahs);
    }
  } catch (e) {}
}

function renderSurahList(list) {
  surahListEl.innerHTML = '';
  list.forEach(s => {
    const startPage = SURAH_START_PAGES[s.number - 1] || 1;
    const li = document.createElement('li');
    li.innerHTML = `<span>${toArabicDigits(s.number)}. ${s.name}</span><small>ص ${toArabicDigits(startPage)}</small>`;
    li.onclick = () => {
      goToPage(startPage, false);
      closeSidebar();
    };
    surahListEl.appendChild(li);
  });
}

document.getElementById('surah-search').oninput = (e) => {
  const q = e.target.value.trim();
  const filtered = allSurahs.filter(s => s.name.includes(q) || String(s.number) === q);
  renderSurahList(filtered);
};

function renderRecitersModal() {
  const grid = document.getElementById('reciters-list');
  grid.innerHTML = '';
  RECITERS.forEach(r => {
    const card = document.createElement('div');
    card.className = `reciter-card ${r.id === selectedReciter ? 'selected' : ''}`;
    card.innerHTML = `<span>${r.name}</span><span>${r.id === selectedReciter ? '✔' : '🎧'}</span>`;
    card.onclick = () => {
      selectedReciter = r.id;
      localStorage.setItem('selectedReciter', r.id);
      document.getElementById('mini-reciter-name').textContent = r.name.split('(')[0].trim();
      renderRecitersModal();
      document.getElementById('reciter-modal').classList.add('hidden');
      showToast(`القارئ: ${r.name}`);
    };
    grid.appendChild(card);
  });
}

document.getElementById('reciter-modal-btn').onclick = () => document.getElementById('reciter-modal').classList.remove('hidden');
document.getElementById('close-reciter-modal').onclick = () => document.getElementById('reciter-modal').classList.add('hidden');
document.getElementById('tajweed-guide-btn').onclick = () => document.getElementById('tajweed-modal').classList.remove('hidden');
document.getElementById('close-tajweed-modal').onclick = () => document.getElementById('tajweed-modal').classList.add('hidden');

document.getElementById('tajweed-toggle-btn').onclick = (e) => {
  isTajweedOn = !isTajweedOn;
  e.target.classList.toggle('active', isTajweedOn);
  document.body.classList.toggle('tajweed-enabled', isTajweedOn);
};

document.getElementById('mode-toggle-btn').onclick = (e) => {
  isReciteMode = !isReciteMode;
  e.target.classList.toggle('active', isReciteMode);
  document.body.classList.toggle('recite-enabled', isReciteMode);
  document.querySelectorAll('.ayah-unit.revealed').forEach(el => el.classList.remove('revealed'));
  showToast(isReciteMode ? 'تم تفعيل وضع التسميع (اضغط على الآية لكشفها)' : 'تمت العودة لوضع القراءة');
};

document.getElementById('fullscreen-btn').onclick = () => {
  document.body.classList.add('full-reading-mode');
  document.getElementById('exit-fullscreen-btn').classList.remove('hidden');
  if (isPlayingSequence) document.getElementById('mini-player-pill').classList.remove('hidden');
  if (document.documentElement.requestFullscreen) {
    document.documentElement.requestFullscreen().catch(() => {});
  }
};

document.getElementById('exit-fullscreen-btn').onclick = () => {
  document.body.classList.remove('full-reading-mode');
  document.getElementById('exit-fullscreen-btn').classList.add('hidden');
  document.getElementById('mini-player-pill').classList.add('hidden');
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
};

document.getElementById('mini-play-pause-btn').onclick = () => {
  if (audioMain.paused) {
    audioMain.play();
    document.getElementById('mini-play-pause-btn').textContent = '⏸';
  } else {
    audioMain.pause();
    document.getElementById('mini-play-pause-btn').textContent = '▶';
  }
};

document.getElementById('font-inc-btn').onclick = () => {
  if (fontSize < 38) {
    fontSize += 2;
    document.querySelectorAll('.ayahs-flow').forEach(el => el.style.fontSize = fontSize + 'px');
    localStorage.setItem('quranFontSize', fontSize);
  }
};

document.getElementById('font-dec-btn').onclick = () => {
  if (fontSize > 18) {
    fontSize -= 2;
    document.querySelectorAll('.ayahs-flow').forEach(el => el.style.fontSize = fontSize + 'px');
    localStorage.setItem('quranFontSize', fontSize);
  }
};

document.getElementById('theme-toggle-btn').onclick = () => {
  document.body.classList.toggle('theme-dark');
  localStorage.setItem('quranTheme', document.body.classList.contains('theme-dark') ? 'dark' : 'paper');
};

document.getElementById('bookmark-save-btn').onclick = () => {
  localStorage.setItem('bookmarkedPage', currentPage);
  showToast(`🔖 تم حفظ العلامة عند صفحة ${toArabicDigits(currentPage)}`);
};

document.getElementById('bookmark-go-btn').onclick = () => {
  const saved = parseInt(localStorage.getItem('bookmarkedPage'));
  if (saved) goToPage(saved, true);
  else showToast('لم تحفظ أي علامة بعد');
};

// التسميع بالمايك
let recognition = null;
let isListening = false;
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
if (SpeechRecognition) {
  recognition = new SpeechRecognition();
  recognition.lang = 'ar-SA';
  recognition.continuous = true;
  recognition.interimResults = true;
  recognition.onresult = (event) => {
    let transcript = '';
    for (let i = event.resultIndex; i < event.results.length; i++) {
      transcript += event.results[i][0].transcript;
    }
    document.getElementById('speech-transcript').textContent = transcript;
  };
  recognition.onend = () => { if (isListening) recognition.start(); };
}

document.getElementById('mic-btn').onclick = (e) => {
  if (!recognition) {
    showToast('المتصفح لا يدعم التسميع الصوتي');
    return;
  }
  isListening = !isListening;
  const box = document.getElementById('speech-live-box');
  if (isListening) {
    recognition.start();
    e.target.classList.add('listening');
    e.target.textContent = '⏹ إيقاف المايك';
    box.classList.remove('hidden');
  } else {
    recognition.stop();
    e.target.classList.remove('listening');
    e.target.textContent = '🎤 سمّع بصوتك';
    box.classList.add('hidden');
  }
};

function closeSidebar() {
  sidebar.classList.remove('open');
  overlay.classList.remove('show');
}
document.getElementById('menu-btn').onclick = () => {
  sidebar.classList.add('open');
  overlay.classList.add('show');
};
document.getElementById('close-sidebar-btn').onclick = closeSidebar;
overlay.onclick = closeSidebar;

document.getElementById('whatsapp-sheikh-btn').onclick = () => {
  const msg = encodeURIComponent(`السلام عليكم، أرغب في تسميع صفحة ${currentPage} من المصحف`);
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank');
};

function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}