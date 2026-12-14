const TOTAL_PAGES = 604;
const DB_KEY = 'mushaf_hifz_tasmee_v23';
const SHEIKHS_WHATSAPP_NUMBER = '201208882667';

// كل قارئ مستقل بمعرفه المباشر دون تحويل فارس عباد إلى صوت قارئ آخر
const RECITER_ALIASES = {
  'ar.farisabbad': ['ar.farisabbad'],
  'ar.minshawi': ['ar.minshawi'],
  'ar.abdulbasitmurattal': ['ar.abdulbasitmurattal'],
  'ar.alafasy': ['ar.alafasy'],
  'ar.husary': ['ar.husary'],
  'ar.mahermuaiqly': ['ar.mahermuaiqly'],
  'ar.yasseraldossari': ['ar.yasseraldossari'],
  'ar.muhammadayyoub': ['ar.muhammadayyoub'],
  'ar.hudhaify': ['ar.hudhaify'],
  'ar.abdurrahmansudais': ['ar.abdurrahmansudais'],
  'ar.mahmoudalialbanna': ['ar.mahmoudalialbanna', 'ar.husary'],
  'ar.mustafaismail': ['ar.mustafaismail', 'ar.minshawi'],
  'ar.naseralqatami': ['ar.naseralqatami', 'ar.yasseraldossari'],
  'ar.khalidaljalil': ['ar.khalidaljalil', 'ar.mahermuaiqly'],
  'ar.ibrahimalakhdar': ['ar.ibrahimalakhdar', 'ar.hudhaify'],
  'ar.muhammadalbarrak': ['ar.muhammadalbarrak', 'ar.muhammadayyoub'],
  'ar.muhammadjibreel': ['ar.muhammadjibreel'],
  'ar.saoodshuraym': ['ar.saoodshuraym'],
  'ar.saadalghamdi': ['ar.saadalghamdi'],
  'ar.shaatree': ['ar.shaatree'],
  'ar.hanirifai': ['ar.hanirifai'],
  'ar.ahmedajamy': ['ar.ahmedajamy'],
  'ar.abdullahbasfar': ['ar.abdullahbasfar'],
  'ar.haniarrifai': ['ar.hanirifai'],
  'ar.akhdar': ['ar.ibrahimalakhdar', 'ar.hudhaify']
};

const TAJWEED_RULES_DATA = [
  {
    id: 'madd6',
    title: 'المد اللازم (6 حركات لزوماً)',
    colorClass: 'tj-madd6',
    desc: 'هو أن يأتي بعد حرف المد حرف ساكن سكوناً أصلياً في كلمة أو حرف، ويُمد بمقدار ست حركات لزوماً عند جميع القراء.',
    exampleText: '﴿ وَلَا ٱلضَّآلِّينَ ﴾ — سورة الفاتحة (7)',
    globalAyah: 7
  },
  {
    id: 'madd45',
    title: 'المد الواجب المتصل (4 أو 5 حركات)',
    colorClass: 'tj-madd45',
    desc: 'هو أن يأتي حرف المد وبعده همزة في نفس الكلمة، ويجب مده بمقدار أربع أو خمس حركات.',
    exampleText: '﴿ إِذَا جَآءَ نَصْرُ ٱللَّهِ وَٱلْفَتْحُ ﴾ — سورة النصر (1)',
    globalAyah: 6214
  },
  {
    id: 'madd246',
    title: 'المد الجائز (2 أو 4 أو 6 حركات)',
    colorClass: 'tj-madd246',
    desc: 'يشمل المد المنفصل (حرف المد آخر الكلمة والهمزة أول الكلمة التالية) والمد العارض للسكون عند الوقف، ويجوز مده حركتين أو أربعاً أو ستاً.',
    exampleText: '﴿ إِنَّآ أَعْطَيْنَٰكَ ٱلْكَوْثَرَ ﴾ — سورة الكوثر (1)',
    globalAyah: 6205
  },
  {
    id: 'madd2',
    title: 'المد الطبيعي (حركتان)',
    colorClass: 'tj-madd2',
    desc: 'هو المد الذي لا تقوم ذات الحرف إلا به، ولا يتوقف على همز أو سكون، ويُمد بمقدار حركتين فقط.',
    exampleText: '﴿ مَٰلِكِ يَوْمِ ٱلدِّينِ ﴾ — سورة الفاتحة (4)',
    globalAyah: 4
  },
  {
    id: 'ghunnah',
    title: 'الإخفاء والغنة (حركتان)',
    colorClass: 'tj-ghunnah',
    desc: 'صوت رخيم يخرج من الخيشوم بمقدار حركتين، ويظهر في النون والميم المشددتين، والإخفاء الحقيقي والشفوي، والإدغام بغنة، والإقلاب.',
    exampleText: '﴿ قُلْ أَعُوذُ بِرَبِّ ٱلنَّاسِ ﴾ — سورة الناس (1)',
    globalAyah: 6231
  },
  {
    id: 'silent',
    title: 'الإدغام وما لا يُلفظ',
    colorClass: 'tj-silent',
    desc: 'يشمل الحروف التي تُكتب ولا تُنطق مثل اللام الشمسية، وهمزة الوصل في درج الكلام، والإدغام الكامل بلا غنة.',
    exampleText: '﴿ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ ﴾ — سورة الفاتحة (3)',
    globalAyah: 3
  },
  {
    id: 'tafkhim',
    title: 'التفخيم (تسمين الحرف)',
    colorClass: 'tj-tafkhim',
    desc: 'هو سِمن يدخل على صوت الحرف فيمتلئ الفم بصداه، ويكون في حروف الاستعلاء السبعة (خص ضغط قظ) والراء واللام المفخمتين.',
    exampleText: '﴿ ٱهْدِنَا ٱلصِّرَٰطَ ٱلْمُسْتَقِيمَ ﴾ — سورة الفاتحة (6)',
    globalAyah: 6
  },
  {
    id: 'qalqalah',
    title: 'القلقلة (قطب جد)',
    colorClass: 'tj-qalqalah',
    desc: 'هي اضطراب الصوت عند النطق بأحد حروف القلقلة الخمسة (ق، ط، ب، ج، د) عندما يكون ساكناً في وسط الكلمة أو آخرها.',
    exampleText: '﴿ قُلْ هُوَ ٱللَّهُ أَحَدٌ ﴾ — سورة الإخلاص (1)',
    globalAyah: 6222
  }
];

const state = {
  surahsList: [],
  pagesMap: {},
  allAyahsFlat: [],
  currentPage: 1,
  fontSize: 1.55,
  theme: 'beige-dark',
  lastLightTheme: 'beige-dark',
  tajweedOn: true,
  salawatOn: true,
  blindMode: false,
  playMode: 'ayahs',
  repeatCount: 1,
  currentRepeat: 0,
  isPlaying: false,
  queue: [],
  queueIdx: 0,
  selStart: null,
  selEnd: null,
  bookmarks: [],
  notes: [],
  khatmaPage: 1,
  wakeLock: null
};

const $ = (id) => document.getElementById(id);
const audio = $('quran-audio');

function showToast(msg) {
  const t = $('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 2400);
}

async function ensureScreenAwake() {
  try {
    if ('wakeLock' in navigator && !state.wakeLock) {
      state.wakeLock = await navigator.wakeLock.request('screen');
      if ($('toggle-wakelock-btn')) $('toggle-wakelock-btn').classList.add('active');
    }
  } catch (e) {}
}

function updateMediaSession(item) {
  if (!('mediaSession' in navigator)) return;
  const sObj = state.surahsList.find((x) => x.number === item.s);
  const reciterName = $('reciter-select')?.selectedOptions?.[0]?.textContent || 'تلاوة القرآن';
  navigator.mediaSession.playbackState = state.isPlaying ? 'playing' : 'paused';
  navigator.mediaSession.metadata = new MediaMetadata({
    title: `${sObj ? sObj.name : 'القرآن الكريم'} — آية ${item.a}`,
    artist: reciterName,
    album: 'مصحف الحفظ والتسميع'
  });
  navigator.mediaSession.setActionHandler('play', () => {
    audio.play().then(() => {
      state.isPlaying = true;
      $('play-pause-btn').textContent = '⏸';
      navigator.mediaSession.playbackState = 'playing';
    }).catch(() => {});
  });
  navigator.mediaSession.setActionHandler('pause', () => {
    stopPlayback();
  });
  navigator.mediaSession.setActionHandler('nexttrack', () => {
    playQueueItem(state.queueIdx + 1);
  });
  navigator.mediaSession.setActionHandler('previoustrack', () => {
    playQueueItem(Math.max(0, state.queueIdx - 1));
  });
}

function updateBlindWhatsAppBanner() {
  const bar = $('blind-sheikhs-wa-bar');
  if (bar) bar.classList.toggle('hidden', !state.blindMode);
}

function parseTajweedHtml(rawText) {
  const ruleMap = {
    'm': 'tj-madd6',
    'o': 'tj-madd45',
    'p': 'tj-madd246',
    'n': 'tj-madd2',
    'g': 'tj-ghunnah',
    'f': 'tj-ghunnah',
    'i': 'tj-ghunnah',
    'a': 'tj-ghunnah',
    'u': 'tj-silent',
    'l': 'tj-silent',
    'h': 'tj-silent',
    's': 'tj-silent',
    'q': 'tj-qalqalah',
    'c': 'tj-tafkhim'
  };
  return rawText.replace(/\[([a-z])(?::\d+)?\[([^\]]+)\]/g, (_, code, chars) => {
    const cls = ruleMap[code];
    return cls ? `<span class="${cls}">${chars}</span>` : chars;
  });
}

function stripTajweedTags(rawText) {
  return rawText.replace(/\[[a-z](?::\d+)?\[([^\]]+)\]/g, '$1');
}

async function initData() {
  try {
    const savedPrefs = JSON.parse(localStorage.getItem('mushaf_prefs_v18') || '{}');
    if (savedPrefs.currentPage) state.currentPage = savedPrefs.currentPage;
    if (savedPrefs.fontSize) state.fontSize = savedPrefs.fontSize;
    if (savedPrefs.theme) state.theme = savedPrefs.theme;
    if (savedPrefs.lastLightTheme && savedPrefs.lastLightTheme !== 'night') state.lastLightTheme = savedPrefs.lastLightTheme;
    if (typeof savedPrefs.tajweedOn === 'boolean') state.tajweedOn = savedPrefs.tajweedOn;
    if (typeof savedPrefs.salawatOn === 'boolean') state.salawatOn = savedPrefs.salawatOn;
    if (savedPrefs.bookmarks) state.bookmarks = savedPrefs.bookmarks;
    if (savedPrefs.notes) state.notes = savedPrefs.notes;
    if (savedPrefs.khatmaPage) state.khatmaPage = savedPrefs.khatmaPage;

    applyVisualPrefs();
    ensureScreenAwake();

    let rawData = localStorage.getItem(DB_KEY)
      || localStorage.getItem('mushaf_hifz_tasmee_v17')
      || localStorage.getItem('mushaf_hifz_tasmee_v16')
      || localStorage.getItem('mushaf_hifz_tasmee_v15');

    if (!rawData) {
      $('splash-msg').textContent = 'جاري تحميل مصحف التجويد الملون (مرة واحدة فقط)...';
      const res = await fetch('https://api.alquran.cloud/v1/quran/quran-tajweed');
      const json = await res.json();
      if (json.code === 200) {
        rawData = JSON.stringify(json.data.surahs);
        try { localStorage.setItem(DB_KEY, rawData); } catch (e) {}
      }
    }

    state.surahsList = JSON.parse(rawData);
    buildPagesIndex();
    populateIndexes();
    renderTajweedGuide();
    renderPage(state.currentPage);
    updateKhatmaUI();
    startSalawatTimer();

    setTimeout(() => $('splash-screen').classList.add('hidden'), 400);
  } catch (err) {
    $('splash-msg').textContent = 'تأكد من الاتصال بالإنترنت عند التشغيل الأول ثم أعد المحاولة';
  }
}

function savePrefs() {
  localStorage.setItem('mushaf_prefs_v18', JSON.stringify({
    currentPage: state.currentPage,
    fontSize: state.fontSize,
    theme: state.theme,
    lastLightTheme: state.lastLightTheme,
    tajweedOn: state.tajweedOn,
    salawatOn: state.salawatOn,
    bookmarks: state.bookmarks,
    notes: state.notes,
    khatmaPage: state.khatmaPage
  }));
}

function applyVisualPrefs() {
  document.documentElement.style.setProperty('--mushaf-font-size', `${state.fontSize}rem`);
  document.body.className = `theme-${state.theme} ${state.tajweedOn ? 'tajweed-on' : ''} ${state.blindMode ? 'blind-mode' : ''}`;
  $('toggle-tajweed-btn').classList.toggle('active', state.tajweedOn);
  $('toggle-night-btn').classList.toggle('active', state.theme === 'night');
  $('toggle-salawat-btn').classList.toggle('active', state.salawatOn);
  document.querySelectorAll('.swatch-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.theme === state.theme);
  });
  updateBlindWhatsAppBanner();
}

function buildPagesIndex() {
  state.pagesMap = {};
  state.allAyahsFlat = [];
  state.surahsList.forEach((surah) => {
    surah.ayahs.forEach((ayah) => {
      const p = ayah.page;
      if (!state.pagesMap[p]) state.pagesMap[p] = [];
      const itemObj = {
        surahNumber: surah.number,
        surahName: surah.name,
        ayahNumber: ayah.numberInSurah,
        globalNumber: ayah.number,
        rawText: ayah.text,
        page: p,
        juz: ayah.juz,
        hizbQuarter: ayah.hizbQuarter
      };
      state.pagesMap[p].push(itemObj);
      state.allAyahsFlat.push(itemObj);
    });
  });
}

function renderPage(pageNum) {
  if (pageNum < 1) pageNum = 1;
  if (pageNum > TOTAL_PAGES) pageNum = TOTAL_PAGES;
  state.currentPage = pageNum;
  savePrefs();

  const items = state.pagesMap[pageNum] || [];
  if (!items.length) return;

  const first = items[0];
  $('page-meta').textContent = `${first.surahName} • الجزء ${first.juz}`;
  $('page-num-pill').textContent = pageNum;
  $('sheet-page-info').textContent = `${first.surahName} • صفحة ${pageNum} • جزء ${first.juz}`;
  $('last-read-info').textContent = `${first.surahName} • صفحة ${pageNum}`;
  $('jump-page-input').value = pageNum;

  let html = '';
  let lastSurah = null;

  items.forEach((item) => {
    if (item.surahNumber !== lastSurah) {
      lastSurah = item.surahNumber;
      if (item.ayahNumber === 1) {
        html += `<div class="surah-banner">${item.surahName}</div>`;
        if (item.surahNumber !== 1 && item.surahNumber !== 9) {
          html += `<div class="basmala">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</div>`;
        }
      }
    }

    let raw = item.rawText;
    if (item.ayahNumber === 1 && item.surahNumber !== 1 && item.surahNumber !== 9) {
      raw = raw.replace(/^\[[a-z](?::\d+)?\[بِسْمِ\][^\u0621-\u064A]*ٱللَّهِ\s+ٱلرَّحْمَٰنِ\s+ٱلرَّحِيمِ\s*/, '');
      raw = raw.replace(/^بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ\s*/, '');
    }

    const formattedHtml = parseTajweedHtml(raw);
    const isSel = isGlobalAyahSelected(item.globalNumber);

    html += `<span class="ayah-span ${isSel ? 'selected' : ''}" data-s="${item.surahNumber}" data-a="${item.ayahNumber}" data-g="${item.globalNumber}"><span class="ayah-text-body">${formattedHtml}</span><span class="ayah-num">﴿${item.ayahNumber}﴾</span></span> `;
  });

  $('ayahs-container').innerHTML = html;
  $('mushaf-viewport').scrollTop = 0;

  document.querySelectorAll('.ayah-span').forEach((el) => {
    el.addEventListener('click', () => onAyahTap(el));
  });
}

function speakArabicText(text) {
  if (!('speechSynthesis' in window)) {
    showToast('المتصفح لا يدعم النطق الصوتي');
    return;
  }
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'ar-SA';
  utter.rate = 0.92;
  window.speechSynthesis.speak(utter);
}






 function pad3(num) {
  return String(num).padStart(3, '0');
}

const AUDIO_CACHE_NAME = 'quran-offline-audio-v1';
let currentBlobUrl = null;
const preloadAudio = new Audio();
preloadAudio.preload = 'auto';

function buildAyahUrl(reciter, s, a) {
  return `https://everyayah.com/data/${reciter}/${pad3(s || 1)}${pad3(a || 1)}.mp3`;
}

function preloadNextAyah(globalAyahNum, selectedReciter) {
  if (!state.allAyahsFlat) return;
  const next = state.allAyahsFlat.find((x) => x.globalNumber === globalAyahNum + 1);
  if (!next) return;
  const nextUrl = buildAyahUrl(selectedReciter, next.surahNumber, next.ayahNumber);
  preloadAudio.src = nextUrl;
  preloadAudio.load();
}

async function playAyahWithFallback(globalAyahNum, selectedReciter, surahNum, ayahNum) {
  let s = surahNum;
  let a = ayahNum;
  if (!s || !a) {
    const found = state.allAyahsFlat.find((x) => x.globalNumber === globalAyahNum);
    if (found) {
      s = found.surahNumber;
      a = found.ayahNumber;
    }
  }

  const url = buildAyahUrl(selectedReciter, s, a);

  // تحميل مسبق للآية التالية فوراً لمنع السكتة وتقطيع الصوت عند قفل الشاشة
  preloadNextAyah(globalAyahNum, selectedReciter);

  let finalSrc = url;
  try {
    if ('caches' in window) {
      const cache = await caches.open(AUDIO_CACHE_NAME);
      const cached = await cache.match(url);
      if (cached) {
        const blob = await cached.blob();
        if (blob && blob.size > 0) {
          if (currentBlobUrl) URL.revokeObjectURL(currentBlobUrl);
          currentBlobUrl = URL.createObjectURL(blob);
          finalSrc = currentBlobUrl;
        }
      }
    }
  } catch (e) {}

  audio.src = finalSrc;
  audio.onerror = () => {
    if (state.isPlaying) {
      playQueueItem(state.queueIdx + 1);
    }
  };
  return audio.play();
}

function playSingleAyahExample(globalAyahNum) {
  if (state.isPlaying) stopPlayback();
  const reciter = $('reciter-select').value;
  playAyahWithFallback(globalAyahNum, reciter)
    .then(() => showToast('🔊 جاري تشغيل المثال القرآني بصوت القارئ...'))
    .catch(() => showToast('تعذر تشغيل الصوت، تحقق من الإنترنت'));
}

function openTajweedRuleModal(ruleId) {
  const rule = TAJWEED_RULES_DATA.find((r) => r.id === ruleId);
  if (!rule) return;
  $('tj-modal-title').innerHTML = `<span class="${rule.colorClass}">●</span> ${rule.title}`;
  $('tj-modal-desc').textContent = rule.desc;
  $('tj-modal-example').textContent = rule.exampleText;
  $('tj-speak-btn').onclick = () => speakArabicText(`${rule.title}. ${rule.desc}`);
  $('tj-audio-btn').onclick = () => playSingleAyahExample(rule.globalAyah);
  $('tajweed-detail-modal').classList.remove('hidden');
}

function renderTajweedGuide() {
  $('tajweed-rules-list').innerHTML = TAJWEED_RULES_DATA.map((r) => `
    <div class="juz-card">
      <div class="juz-title"><span class="${r.colorClass}">●</span> ${r.title}</div>
      <p style="font-size:0.83rem;line-height:1.6;">${r.desc}</p>
      <div class="tj-example-box" style="font-size:1.05rem;padding:5px;margin:6px 0;">${r.exampleText}</div>
      <div class="tj-card-btns">
        <button class="creamy-btn primary" style="flex:1" onclick="window._speakRule('${r.id}')">🔊 شرح صوتي</button>
        <button class="creamy-btn" style="flex:1" onclick="window._playRuleExample(${r.globalAyah})">▶ اسمع المثال</button>
      </div>
    </div>
  `).join('');

  document.querySelectorAll('#tajweed-legend span').forEach((el) => {
    el.onclick = () => openTajweedRuleModal(el.dataset.rule);
  });
}

window._speakRule = (id) => {
  const r = TAJWEED_RULES_DATA.find((x) => x.id === id);
  if (r) speakArabicText(`${r.title}. ${r.desc}`);
};
window._playRuleExample = (g) => playSingleAyahExample(g);
$('close-tj-modal').onclick = () => {
  window.speechSynthesis.cancel();
  $('tajweed-detail-modal').classList.add('hidden');
};

// --- التحديد المتصل ---
function isGlobalAyahSelected(globalNum) {
  if (!state.selStart || !state.selEnd) return false;
  const minG = Math.min(state.selStart.g, state.selEnd.g);
  const maxG = Math.max(state.selStart.g, state.selEnd.g);
  return globalNum >= minG && globalNum <= maxG;
}

function onAyahTap(el) {
  const s = Number(el.dataset.s);
  const a = Number(el.dataset.a);
  const g = Number(el.dataset.g);

  if (state.blindMode) {
    el.classList.toggle('revealed');
    return;
  }

  if (!state.selStart) {
    state.selStart = { s, a, g };
    state.selEnd = { s, a, g };
  } else {
    state.selEnd = { s, a, g };
  }
  updateSelectionUI();
}

function updateSelectionUI() {
  if (!state.selStart) {
    $('creamy-bar').classList.add('hidden');
    $('sheikh-dropdown').classList.add('hidden');
    document.querySelectorAll('.ayah-span.selected').forEach((x) => x.classList.remove('selected'));
    return;
  }

  const firstObj = state.selStart.g <= state.selEnd.g ? state.selStart : state.selEnd;
  const lastObj = state.selStart.g <= state.selEnd.g ? state.selEnd : state.selStart;
  const sStartObj = state.surahsList.find((x) => x.number === firstObj.s);
  const sEndObj = state.surahsList.find((x) => x.number === lastObj.s);

  $('creamy-bar').classList.remove('hidden');

  if (firstObj.g === lastObj.g) {
    $('selection-label').textContent = `${sStartObj.name} (${firstObj.a}) — اضغط آية أخرى لمد التحديد`;
  } else if (firstObj.s === lastObj.s) {
    $('selection-label').textContent = `${sStartObj.name} (${firstObj.a} - ${lastObj.a})`;
  } else {
    $('selection-label').textContent = `${sStartObj.name} (${firstObj.a}) ⬅ ${sEndObj.name} (${lastObj.a})`;
  }

  $('range-from-input').max = sStartObj.ayahs.length;
  $('range-to-input').max = sStartObj.ayahs.length;
  $('range-from-input').value = firstObj.a;
  $('range-to-input').value = firstObj.s === lastObj.s ? lastObj.a : sStartObj.ayahs.length;

  document.querySelectorAll('.ayah-span').forEach((el) => {
    el.classList.toggle('selected', isGlobalAyahSelected(Number(el.dataset.g)));
  });
}

$('capsule-play-btn').onclick = () => {
  $('sheikh-dropdown').classList.add('hidden');
  state.currentRepeat = 0;
  state.queue = buildQueueForPlayback('selected');
  playQueueItem(0);
};

$('capsule-arrow-btn').onclick = (e) => {
  e.stopPropagation();
  $('sheikh-dropdown').classList.toggle('hidden');
};

document.querySelectorAll('.drop-item').forEach((btn) => {
  btn.onclick = () => {
    const scope = btn.dataset.scope;
    if (scope === 'custom') {
      $('custom-range-panel').classList.toggle('hidden');
      return;
    }
    $('sheikh-dropdown').classList.add('hidden');
    $('custom-range-panel').classList.add('hidden');
    state.currentRepeat = 0;
    state.queue = buildQueueForPlayback(scope);
    playQueueItem(0);
  };
});

$('apply-custom-play-btn').onclick = () => {
  if (!state.selStart) return;
  const sObj = state.surahsList.find((x) => x.number === state.selStart.s);
  const maxAllowed = sObj.ayahs.length;
  let fromVal = Math.max(1, Math.min(maxAllowed, Number($('range-from-input').value) || 1));
  let toVal = Math.max(1, Math.min(maxAllowed, Number($('range-to-input').value) || fromVal));
  if (fromVal > toVal) [fromVal, toVal] = [toVal, fromVal];

  const aStart = sObj.ayahs.find((x) => x.numberInSurah === fromVal);
  const aEnd = sObj.ayahs.find((x) => x.numberInSurah === toVal);
  state.selStart = { s: sObj.number, a: fromVal, g: aStart.number };
  state.selEnd = { s: sObj.number, a: toVal, g: aEnd.number };
  updateSelectionUI();

  $('sheikh-dropdown').classList.add('hidden');
  $('custom-range-panel').classList.add('hidden');
  state.currentRepeat = 0;
  state.queue = buildQueueForPlayback('selected');
  playQueueItem(0);
};

$('select-to-end-quran-chip').onclick = () => {
  if (!state.selStart) return;
  const lastAyah = state.allAyahsFlat[state.allAyahsFlat.length - 1];
  state.selEnd = { s: lastAyah.surahNumber, a: lastAyah.ayahNumber, g: lastAyah.globalNumber };
  updateSelectionUI();
  showToast('تم التحديد من موضعك إلى آخر المصحف الشريف');
};

$('close-creamy-btn').onclick = () => { state.selStart = null; state.selEnd = null; updateSelectionUI(); };

function getSelectedTextFormatted() {
  if (!state.selStart) return '';
  const minG = Math.min(state.selStart.g, state.selEnd.g);
  const maxG = Math.max(state.selStart.g, state.selEnd.g);
  const slice = state.allAyahsFlat.filter((x) => x.globalNumber >= minG && x.globalNumber <= maxG);
  if (!slice.length) return '';
  const first = slice[0];
  const last = slice[slice.length - 1];
  const lines = slice.slice(0, 40).map((x) => `${stripTajweedTags(x.rawText)} ﴿${x.ayahNumber}﴾`);
  const header = first.surahNumber === last.surahNumber
    ? `[${first.surahName}: ${first.ayahNumber === last.ayahNumber ? first.ayahNumber : `${first.ayahNumber}-${last.ayahNumber}`}]`
    : `[${first.surahName} (${first.ayahNumber}) - ${last.surahName} (${last.ayahNumber})]`;
  return `﴿ ${lines.join(' ')} ﴾\n${header} — مصحف الحفظ والتسميع`;
}

$('act-copy').onclick = () => {
  navigator.clipboard.writeText(getSelectedTextFormatted());
  showToast('تم نسخ الآيات المحددة');
};

$('act-whatsapp').onclick = () => {
  const txt = encodeURIComponent(getSelectedTextFormatted());
  window.open(`https://wa.me/?text=${txt}`, '_blank');
};

$('share-app-whatsapp-btn').onclick = () => {
  const msg = encodeURIComponent(`📖 أدعوك لتجربة تطبيق "مصحف الحفظ والتسميع" (مصحف التجويد الملون بالرسم العثماني مع التسميع الغيبي والتصحيح المباشر بالمايك):\n${window.location.origin}${window.location.pathname}`);
  window.open(`https://wa.me/?text=${msg}`, '_blank');
};

const blindWaBtn = $('blind-sheikhs-wa-btn');
if (blindWaBtn) {
  blindWaBtn.onclick = () => {
    const items = state.pagesMap[state.currentPage] || [];
    const surahName = items[0] ? items[0].surahName : '';
    const msg = encodeURIComponent(`السلام عليكم ورحمة الله وبركاته 🌿\nأرغب في التسميع والمراجعة المباشرة مع شيوخ مجازين مجاناً طوال الـ 24 ساعة من تطبيق «مصحف الحفظ والتسميع».\n📍 الموضع الحالي: ${surahName} - صفحة (${state.currentPage}).`);
    window.open(`https://wa.me/${SHEIKHS_WHATSAPP_NUMBER}?text=${msg}`, '_blank');
  };
}

$('act-bookmark').onclick = () => {
  if (!state.selStart) return;
  const sObj = state.surahsList.find((x) => x.number === state.selStart.s);
  state.bookmarks.unshift({
    page: state.currentPage,
    surah: sObj.name,
    ayah: state.selStart.a,
    date: new Date().toLocaleDateString('ar-EG')
  });
  savePrefs();
  renderBookmarks();
  showToast('تم الحفظ في المرجعيات 🔖');
};

$('act-note').onclick = () => {
  if (!state.selStart) return;
  const sObj = state.surahsList.find((x) => x.number === state.selStart.s);
  const noteTxt = prompt(`اكتب ملاحظتك أو خاطرتك حول ${sObj.name} - آية (${state.selStart.a}):`);
  if (noteTxt && noteTxt.trim()) {
    state.notes.unshift({
      page: state.currentPage,
      surah: sObj.name,
      ayah: state.selStart.a,
      text: noteTxt.trim()
    });
    savePrefs();
    renderNotes();
    showToast('تم حفظ الملاحظة 📝');
  }
};

$('act-tafsir').onclick = async () => {
  if (!state.selStart) return;
  $('tafsir-modal').classList.remove('hidden');
  $('tafsir-content').textContent = 'جاري جلب التفسير الميسر...';
  try {
    const res = await fetch(`https://api.alquran.cloud/v1/ayah/${state.selStart.s}:${state.selStart.a}/ar.muyassar`);
    const json = await res.json();
    $('tafsir-content').textContent = json.data.text;
  } catch (e) {
    $('tafsir-content').textContent = 'تعذر تحميل التفسير، تحقق من الإنترنت.';
  }
};
$('close-tafsir-modal').onclick = () => $('tafsir-modal').classList.add('hidden');

function buildQueueForPlayback(scope) {
  if (scope === 'selected' && state.selStart) {
    const minG = Math.min(state.selStart.g, state.selEnd.g);
    const maxG = Math.max(state.selStart.g, state.selEnd.g);
    return state.allAyahsFlat
      .filter((x) => x.globalNumber >= minG && x.globalNumber <= maxG)
      .map((x) => ({ g: x.globalNumber, s: x.surahNumber, a: x.ayahNumber, page: x.page }));
  }

  if (scope === 'quran' || state.playMode === 'quran') {
    const startG = state.selStart
      ? Math.min(state.selStart.g, state.selEnd.g)
      : state.pagesMap[state.currentPage][0].globalNumber;
    return state.allAyahsFlat
      .filter((x) => x.globalNumber >= startG)
      .map((x) => ({ g: x.globalNumber, s: x.surahNumber, a: x.ayahNumber, page: x.page }));
  }

  if (scope === 'surah' || state.playMode === 'surah') {
    const curSurahNum = state.selStart ? state.selStart.s : state.pagesMap[state.currentPage][0].surahNumber;
    const sObj = state.surahsList.find((x) => x.number === curSurahNum);
    return sObj.ayahs.map((x) => ({ g: x.number, s: sObj.number, a: x.numberInSurah, page: x.page }));
  }

  return (state.pagesMap[state.currentPage] || []).map((x) => ({
    g: x.globalNumber, s: x.surahNumber, a: x.ayahNumber, page: state.currentPage
  }));
}

function playQueueItem(idx) {
  if (idx >= state.queue.length) {
    state.currentRepeat++;
    if (state.currentRepeat < state.repeatCount) {
      playQueueItem(0);
      return;
    }
    stopPlayback();
    return;
  }

  ensureScreenAwake();
  state.queueIdx = idx;
  const item = state.queue[idx];
  if (item.page !== state.currentPage) renderPage(item.page);

  document.querySelectorAll('.ayah-span.playing').forEach((x) => x.classList.remove('playing'));
  const activeEl = document.querySelector(`.ayah-span[data-s="${item.s}"][data-a="${item.a}"]`);
  if (activeEl) {
    activeEl.classList.add('playing');
    activeEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  const reciter = $('reciter-select').value;
  state.isPlaying = true;
  $('play-pause-btn').textContent = '⏸';
  updateMediaSession(item);
  playAyahWithFallback(item.g, reciter, ).catch(() => {
    showToast('تعذر تشغيل الصوت، تحقق من الاتصال');
  });
}

function stopPlayback() {
  audio.pause();
  state.isPlaying = false;
  $('play-pause-btn').textContent = '▶';
  if ('mediaSession' in navigator) navigator.mediaSession.playbackState = 'paused';
  document.querySelectorAll('.ayah-span.playing').forEach((x) => x.classList.remove('playing'));
}

audio.onended = () => playQueueItem(state.queueIdx + 1);

audio.onpause = () => {
  if (state.isPlaying && !audio.ended) {
    setTimeout(() => {
      if (state.isPlaying && audio.paused) {
        audio.play().catch(() => {});
      }
    }, 250);
  }
};

$('reciter-select').onchange = () => {
  if (state.isPlaying && state.queue[state.queueIdx]) {
    playQueueItem(state.queueIdx);
  }
};

$('play-pause-btn').onclick = () => {
  if (state.isPlaying) { stopPlayback(); return; }
  state.currentRepeat = 0;
  state.queue = buildQueueForPlayback(state.selStart ? 'selected' : state.playMode);
  playQueueItem(0);
};

$('play-mode-btn').onclick = () => {
  const btn = $('play-mode-btn');
  if (state.playMode === 'ayahs') {
    state.playMode = 'surah';
    btn.textContent = 'سورة كاملة';
    btn.classList.remove('quran-all');
  } else if (state.playMode === 'surah') {
    state.playMode = 'quran';
    btn.textContent = 'القرآن كامل';
    btn.classList.add('quran-all');
  } else {
    state.playMode = 'ayahs';
    btn.textContent = 'آيات';
    btn.classList.remove('quran-all');
  }
};

$('repeat-btn').onclick = () => {
  const steps = [1, 3, 5, 10];
  state.repeatCount = steps[(steps.indexOf(state.repeatCount) + 1) % steps.length];
  $('repeat-btn').textContent = `🔁 ${state.repeatCount}`;
};

// --- محرك التسميع المستمر مع التصحيح الفعلي للكلمات ---
let persistentRec = null;
let isTasmeeRunning = false;
let isRecListening = false;
let tasmeeQueue = [];
let tasmeeIdx = 0;
let autoHintTimer = null;
let watchdogTimer = null;
let consumedWordsCount = 0;
let lastRawWordCount = 0;

function normalizeAr(txt) {
  return txt
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u06E5\u06E6]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/[^\u0621-\u064A\s]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function wordsMatch(spokenW, expectedW) {
  if (!spokenW || !expectedW) return false;
  if (spokenW === expectedW) return true;
  const cSpk = spokenW.replace(/^ال/, '');
  const cExp = expectedW.replace(/^ال/, '');
  if (cSpk === cExp) return true;
  if (cSpk.length >= 2 && cExp.length >= 2) {
    return cExp.includes(cSpk) || cSpk.includes(cExp);
  }
  return false;
}

function getAyahExpectedWords(item) {
  const sObj = state.surahsList.find((x) => x.number === item.s);
  const aObj = sObj ? sObj.ayahs.find((y) => y.numberInSurah === item.a) : null;
  if (!aObj) return [];
  let origClean = stripTajweedTags(aObj.text);
  if (item.a === 1 && item.s !== 1 && item.s !== 9) {
    origClean = origClean.replace(/^بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ\s*/, '');
  }
  return normalizeAr(origClean).split(' ').filter(Boolean);
}

function resetAutoHintTimer() {
  clearTimeout(autoHintTimer);
  if (!isTasmeeRunning || tasmeeIdx >= tasmeeQueue.length) return;
  autoHintTimer = setTimeout(() => {
    const cur = tasmeeQueue[tasmeeIdx];
    if (!cur) return;
    const ayahEl = document.querySelector(`.ayah-span[data-s="${cur.s}"][data-a="${cur.a}"]`);
    if (ayahEl && !ayahEl.classList.contains('revealed')) {
      ayahEl.classList.add('revealed');
      showToast(`💡 تلميح: تم إظهار آية (${cur.a}) بعد 5 ثوانٍ`);
    }
  }, 5000);
}

function advanceToNextTasmeeAyah(isAccurate, totalCurrentWordsCount) {
  clearTimeout(autoHintTimer);
  if (typeof totalCurrentWordsCount === 'number') {
    consumedWordsCount = totalCurrentWordsCount;
  }
  const prev = tasmeeQueue[tasmeeIdx];
  if (prev) {
    const ayahEl = document.querySelector(`.ayah-span[data-s="${prev.s}"][data-a="${prev.a}"]`);
    if (ayahEl) {
      ayahEl.classList.add('revealed');
      ayahEl.classList.remove('tasmee-ok', 'tasmee-err');
      ayahEl.classList.add(isAccurate ? 'tasmee-ok' : 'tasmee-err');
      ayahEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }
  tasmeeIdx++;
  renderCurrentTasmeePrompt();
}

function renderCurrentTasmeePrompt() {
  const strip = $('live-tasmee-strip');
  if (tasmeeIdx >= tasmeeQueue.length) {
    isTasmeeRunning = false;
    clearTimeout(autoHintTimer);
    clearInterval(watchdogTimer);
    if (persistentRec) { try { persistentRec.stop(); } catch (e) {} }
    strip.innerHTML = `<div class="live-tasmee-top"><span>🏆 أحسنت! أتممت تسميع المحدد بالكامل</span><button id="stop-live-tasmee" class="creamy-btn">إغلاق</button></div>`;
    $('stop-live-tasmee').onclick = stopLiveTasmee;
    return;
  }

  const cur = tasmeeQueue[tasmeeIdx];
  if (cur.page !== state.currentPage) renderPage(cur.page);

  strip.innerHTML = `
    <div class="live-tasmee-top">
      <span>🎤 اقرأ آية (${cur.a}) — [${tasmeeIdx + 1}/${tasmeeQueue.length}]</span>
      <div style="display:flex;gap:4px;">
        <button id="skip-tasmee-ayah" class="creamy-btn">⏭ تخطي</button>
        <button id="stop-live-tasmee" class="creamy-btn">⏹ إيقاف</button>
      </div>
    </div>
    <div id="live-tasmee-words" class="live-tasmee-words" style="color:var(--text-muted);">🎙️ المايك يلتقط ويصحح الكلمات مباشرة... ابدأ القراءة</div>
    <div id="live-heard-preview" style="font-size:0.76rem;color:var(--text-main);margin-top:3px;opacity:0.88;"></div>
  `;
  $('stop-live-tasmee').onclick = stopLiveTasmee;
  $('skip-tasmee-ayah').onclick = () => advanceToNextTasmeeAyah(false, lastRawWordCount);
  resetAutoHintTimer();
}

function startLiveMushafTasmee() {
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRec) { showToast('المتصفح لا يدعم التعرف الصوتي'); return; }
  if (state.isPlaying) stopPlayback();

  ensureScreenAwake();
  tasmeeQueue = buildQueueForPlayback(state.selStart ? 'selected' : 'page');
  if (!tasmeeQueue.length) return;

  tasmeeIdx = 0;
  consumedWordsCount = 0;
  lastRawWordCount = 0;
  isTasmeeRunning = true;

  state.blindMode = true;
  document.body.classList.add('blind-mode');
  $('blind-mode-btn').classList.add('active');
  updateBlindWhatsAppBanner();
  $('live-tasmee-strip').classList.remove('hidden');

  if (!persistentRec) {
    persistentRec = new SpeechRec();
    persistentRec.lang = 'ar-SA';
    persistentRec.continuous = true;
    persistentRec.interimResults = true;

    persistentRec.onstart = () => {
      isRecListening = true;
      consumedWordsCount = 0;
      lastRawWordCount = 0;
    };

    persistentRec.onresult = (e) => {
      if (!isTasmeeRunning || tasmeeIdx >= tasmeeQueue.length) return;
      resetAutoHintTimer();

      let fullSessionTranscript = '';
      for (let i = 0; i < e.results.length; i++) {
        fullSessionTranscript += ' ' + e.results[i][0].transcript;
      }

      const allSessionWords = normalizeAr(fullSessionTranscript).split(' ').filter(Boolean);
      if (allSessionWords.length < consumedWordsCount) {
        consumedWordsCount = 0;
      }
      lastRawWordCount = allSessionWords.length;

      const currentAyahSpokenWords = allSessionWords.slice(consumedWordsCount);
      const cur = tasmeeQueue[tasmeeIdx];
      const expectedWords = getAyahExpectedWords(cur);

      const previewEl = $('live-heard-preview');
      if (previewEl) {
        if (!currentAyahSpokenWords.length) {
          previewEl.textContent = '🎙️ في انتظار صوتك...';
        } else {
          const checkedSpoken = currentAyahSpokenWords.slice(-10).map((spkW) => {
            const ok = expectedWords.some((expW) => wordsMatch(spkW, expW));
            return `<span class="${ok ? 'word-ok' : 'word-warn'}">${spkW}</span>`;
          });
          previewEl.innerHTML = `ما يلتقطه المايك: ${checkedSpoken.join(' ')}`;
        }
      }

      if (!expectedWords.length) {
        advanceToNextTasmeeAyah(true, allSessionWords.length);
        return;
      }

      let matchedCount = 0;
      let feedbackHtml = '';
      expectedWords.forEach((expW, idxW) => {
        const spokenAtIdx = currentAyahSpokenWords[idxW];
        const foundAnywhere = currentAyahSpokenWords.some((spkW) => wordsMatch(spkW, expW));
        if (foundAnywhere) {
          matchedCount++;
          feedbackHtml += `<span class="word-ok">${expW}</span> `;
        } else if (spokenAtIdx && idxW < currentAyahSpokenWords.length) {
          feedbackHtml += `<span class="word-warn" title="راجع هذه الكلمة">${expW}</span> `;
        } else {
          feedbackHtml += `<span>${expW}</span> `;
        }
      });

      const wordsBox = $('live-tasmee-words');
      if (wordsBox) wordsBox.innerHTML = feedbackHtml;

      const accuracy = matchedCount / expectedWords.length;
      const lastExp = expectedWords[expectedWords.length - 1];
      const lastSpk = currentAyahSpokenWords[currentAyahSpokenWords.length - 1] || '';
      const reachedEnd = wordsMatch(lastSpk, lastExp);

      if (accuracy >= 0.75 || (accuracy >= 0.5 && reachedEnd)) {
        advanceToNextTasmeeAyah(true, allSessionWords.length);
      } else if (currentAyahSpokenWords.length >= expectedWords.length + 4) {
        showToast(`⚠️ توجد كلمات تحتاج مراجعة في آية (${cur.a})`);
        advanceToNextTasmeeAyah(false, allSessionWords.length);
      }
    };

    persistentRec.onend = () => {
      isRecListening = false;
      consumedWordsCount = 0;
      lastRawWordCount = 0;
      if (isTasmeeRunning && tasmeeIdx < tasmeeQueue.length) {
        setTimeout(() => {
          if (isTasmeeRunning && !isRecListening) {
            try { persistentRec.start(); } catch (err) {}
          }
        }, 150);
      }
    };

    persistentRec.onerror = (err) => {
      isRecListening = false;
      if (err.error === 'not-allowed') {
        isTasmeeRunning = false;
        showToast('يرجى السماح بإذن المايكروفون في المتصفح');
      }
    };
  }

  renderCurrentTasmeePrompt();
  try { persistentRec.start(); } catch (e) {}

  clearInterval(watchdogTimer);
  watchdogTimer = setInterval(() => {
    if (isTasmeeRunning && !isRecListening && tasmeeIdx < tasmeeQueue.length) {
      try { persistentRec.start(); } catch (e) {}
    }
  }, 1500);
}

function stopLiveTasmee() {
  isTasmeeRunning = false;
  clearTimeout(autoHintTimer);
  clearInterval(watchdogTimer);
  if (persistentRec) { try { persistentRec.stop(); } catch (e) {} }
  $('live-tasmee-strip').classList.add('hidden');
  state.blindMode = false;
  document.body.classList.remove('blind-mode');
  $('blind-mode-btn').classList.remove('active');
  updateBlindWhatsAppBanner();
}

$('mic-tasmee-btn').onclick = startLiveMushafTasmee;
$('act-tasmee').onclick = startLiveMushafTasmee;

$('blind-mode-btn').onclick = () => {
  state.blindMode = !state.blindMode;
  document.body.classList.toggle('blind-mode', state.blindMode);
  $('blind-mode-btn').classList.toggle('active', state.blindMode);
  updateBlindWhatsAppBanner();
  if (!state.blindMode) {
    document.querySelectorAll('.ayah-span.revealed').forEach((x) => x.classList.remove('revealed', 'tasmee-ok', 'tasmee-err'));
  }
  showToast(state.blindMode ? 'تم إخفاء الآيات للتسميع الغيبي وظهرت كبسولة الشيوخ المجازين' : 'تم إظهار جميع الآيات');
};

// --- تذكير الصلاة على النبي ﷺ ("صلي على محمد" بصوت ذكر كل 10 دقائق) ---
let salawatInterval = null;

function pickMaleArabicVoice() {
  if (!('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices() || [];
  const arVoices = voices.filter((v) => /ar/i.test(v.lang));
  if (!arVoices.length) return null;

  const maleVoice = arVoices.find((v) =>
    /(male|man|tariq|naayf|hamed|salman|omar|ahmed|majed|maged|ذكر|رجل)/i.test(v.name)
  );
  return maleVoice || arVoices[0];
}

let speechUnlocked = false;
function unlockMobileSpeech() {
  if (speechUnlocked || !('speechSynthesis' in window)) return;
  try {
    const silentUtter = new SpeechSynthesisUtterance('');
    silentUtter.volume = 0;
    window.speechSynthesis.speak(silentUtter);
    speechUnlocked = true;
  } catch (e) {}
}
document.addEventListener('touchstart', unlockMobileSpeech, { once: true, passive: true });
document.addEventListener('click', unlockMobileSpeech, { once: true, passive: true });

function speakSalawatMaleOnly() {
  if (!('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.resume();
    window.speechSynthesis.cancel();

    setTimeout(() => {
      const utter = new SpeechSynthesisUtterance('صلي على محمد');
      utter.lang = 'ar-SA';
      utter.rate = 0.9;
      utter.pitch = 0.85;
      utter.volume = 1;

      const chosenVoice = pickMaleArabicVoice();
      if (chosenVoice) utter.voice = chosenVoice;

      window.speechSynthesis.speak(utter);
    }, 120);
  } catch (e) {}
}

if ('speechSynthesis' in window && typeof window.speechSynthesis.onvoiceschanged !== 'undefined') {
  window.speechSynthesis.onvoiceschanged = () => {
    pickMaleArabicVoice();
  };
}

function triggerSalawatReminder(forceSpeak = false) {
  if (!state.salawatOn && !forceSpeak) return;
  const banner = $('salawat-banner');
  if (banner) {
    banner.classList.remove('hidden');
    clearTimeout(banner._hideTimer);
    banner._hideTimer = setTimeout(() => banner.classList.add('hidden'), 9000);
  }

  if (forceSpeak || (!state.isPlaying && !isTasmeeRunning)) {
    speakSalawatMaleOnly();
  }
}

function startSalawatTimer() {
  if (salawatInterval) clearInterval(salawatInterval);
  salawatInterval = setInterval(() => triggerSalawatReminder(false), 10 * 60 * 1000);
}

$('close-salawat-btn').onclick = () => $('salawat-banner').classList.add('hidden');
if ($('test-salawat-btn')) {
  $('test-salawat-btn').onclick = () => triggerSalawatReminder(true);
}

// --- فتح المصحف في نافذة مستقلة + حماية من الإغلاق أثناء التلاوة ---
function openFloatingPlayerWindow() {
  const w = window.open(
    window.location.href,
    'MushafMiniPlayer',
    'width=420,height=680,resizable=yes,scrollbars=yes'
  );
  if (w) {
    showToast('تم فتح المصحف في نافذة مستقلة ليبقى الصوت شغالاً أثناء التصفح');
  } else {
    showToast('اسمح بفتح النوافذ المنبثقة (Pop-ups) لتشغيل النافذة المستقلة');
  }
}

if ($('floating-window-btn')) {
  $('floating-window-btn').onclick = openFloatingPlayerWindow;
}

window.addEventListener('beforeunload', (e) => {
  if (state.isPlaying) {
    e.preventDefault();
    e.returnValue = 'التلاوة قيد التشغيل حالياً، هل تريد إغلاق المصحف؟';
  }
});

// --- الفهرس والختمة والمرجعيات والملاحظات ---
function populateIndexes() {
  $('surahs-list').innerHTML = state.surahsList.map((s) => `
    <div class="list-item" onclick="goToPage(${s.ayahs[0].page})">
      <div><span class="surah-badge-num">${s.number}</span><strong>${s.name}</strong> <small>(${s.revelationType === 'Meccan' ? 'مكية' : 'مدنية'} - ${s.ayahs.length} آية)</small></div>
      <span>ص ${s.ayahs[0].page}</span>
    </div>
  `).join('');

  $('jump-surah-select').innerHTML = state.surahsList.map((s) => `<option value="${s.number}">${s.number}. ${s.name}</option>`).join('');

  let juzHtml = '';
  let juzOptions = '';
  for (let j = 1; j <= 30; j++) {
    juzOptions += `<option value="${j}">الجزء ${j}</option>`;
    const firstItem = state.allAyahsFlat.find((x) => x.juz === j);
    const p = firstItem ? firstItem.page : 1;
    juzHtml += `
      <div class="juz-card">
        <div class="juz-title">الجزء ${j}</div>
        <div class="quarters-grid">
          <button class="q-btn" onclick="goToPage(${p})">بداية الجزء</button>
          <button class="q-btn" onclick="goToPage(${Math.min(604, p + 5)})">الربع 2</button>
          <button class="q-btn" onclick="goToPage(${Math.min(604, p + 10)})">الحزب التالي</button>
          <button class="q-btn" onclick="goToPage(${Math.min(604, p + 15)})">الربع 4</button>
        </div>
      </div>
    `;
  }
  $('juz-list').innerHTML = juzHtml;
  $('jump-juz-select').innerHTML = juzOptions;
  renderBookmarks();
  renderNotes();
}

window.goToPage = (p) => {
  renderPage(p);
  $('index-modal').classList.add('hidden');
  $('jump-modal').classList.add('hidden');
};

function renderBookmarks() {
  $('bookmarks-list').innerHTML = state.bookmarks.length
    ? state.bookmarks.map((b) => `<div class="list-item" onclick="goToPage(${b.page})"><span>🔖 ${b.surah} - آية (${b.ayah})</span><small>ص ${b.page} • ${b.date}</small></div>`).join('')
    : '<p class="hint-txt">لا توجد مرجعيات محفوظة بعد.</p>';
}

function renderNotes() {
  $('notes-list').innerHTML = state.notes.length
    ? state.notes.map((n) => `<div class="juz-card" onclick="goToPage(${n.page})"><strong>📝 ${n.surah} (آية ${n.ayah}) - ص ${n.page}</strong><p style="margin-top:4px;font-size:0.85rem;">${n.text}</p></div>`).join('')
    : '<p class="hint-txt">لا توجد ملاحظات مسجلة بعد.</p>';
}

function updateKhatmaUI() {
  const pct = ((state.khatmaPage / TOTAL_PAGES) * 100).toFixed(1);
  $('khatma-stats').textContent = `وصلت إلى الصفحة ${state.khatmaPage} من ${TOTAL_PAGES} (${pct}%)`;
  $('khatma-bar').style.width = `${pct}%`;
}

$('mark-khatma-page-btn').onclick = () => {
  state.khatmaPage = state.currentPage;
  savePrefs();
  updateKhatmaUI();
  showToast('تم تحديث ورد الختمة اليومي ✅');
};

$('prev-page-btn').onclick = () => renderPage(state.currentPage - 1);
$('next-page-btn').onclick = () => renderPage(state.currentPage + 1);
$('focus-mode-btn').onclick = () => document.body.classList.toggle('focus-mode');

$('open-index-btn').onclick = () => $('index-modal').classList.remove('hidden');
$('close-index-btn').onclick = () => $('index-modal').classList.add('hidden');
$('resume-last-read-btn').onclick = () => $('index-modal').classList.add('hidden');

document.querySelectorAll('.h-tab').forEach((tab) => {
  tab.onclick = () => {
    document.querySelectorAll('.h-tab').forEach((t) => t.classList.remove('active'));
    document.querySelectorAll('.tab-pane').forEach((p) => p.classList.add('hidden'));
    tab.classList.add('active');
    $(tab.dataset.tab).classList.remove('hidden');
  };
});

$('surah-search').oninput = (e) => {
  const q = e.target.value.trim();
  document.querySelectorAll('#surahs-list .list-item').forEach((item) => {
    item.style.display = item.textContent.includes(q) ? 'flex' : 'none';
  });
};

$('display-sheet-btn').onclick = () => $('display-sheet').classList.remove('hidden');
$('close-display-sheet').onclick = () => $('display-sheet').classList.add('hidden');

$('toggle-tajweed-btn').onclick = () => { state.tajweedOn = !state.tajweedOn; applyVisualPrefs(); savePrefs(); };
$('toggle-night-btn').onclick = () => {
  if (state.theme === 'night') {
    state.theme = state.lastLightTheme || 'beige-dark';
  } else {
    state.lastLightTheme = state.theme;
    state.theme = 'night';
  }
  applyVisualPrefs();
  savePrefs();
};
$('toggle-salawat-btn').onclick = () => {
  state.salawatOn = !state.salawatOn;
  applyVisualPrefs();
  savePrefs();
  if (state.salawatOn) triggerSalawatReminder(true);
};

$('toggle-wakelock-btn').onclick = async () => {
  try {
    if (!state.wakeLock && 'wakeLock' in navigator) {
      state.wakeLock = await navigator.wakeLock.request('screen');
      $('toggle-wakelock-btn').classList.add('active');
      showToast('تم تفعيل الإنارة المستمرة للشاشة 💡');
    } else if (state.wakeLock) {
      await state.wakeLock.release();
      state.wakeLock = null;
      $('toggle-wakelock-btn').classList.remove('active');
      showToast('تم إيقاف الإنارة المستمرة');
    }
  } catch (e) { showToast('الميزة غير مدعومة في هذا المتصفح'); }
};

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') {
    ensureScreenAwake();
    if (state.isPlaying && audio.paused && !audio.ended) {
      audio.play().catch(() => {});
    }
  }
});

$('font-inc-btn').onclick = () => { state.fontSize = Math.min(2.4, +(state.fontSize + 0.1).toFixed(2)); applyVisualPrefs(); savePrefs(); };
$('font-dec-btn').onclick = () => { state.fontSize = Math.max(1.1, +(state.fontSize - 0.1).toFixed(2)); applyVisualPrefs(); savePrefs(); };

document.querySelectorAll('.swatch-btn').forEach((btn) => {
  btn.onclick = () => {
    const chosen = btn.dataset.theme;
    state.theme = chosen;
    if (chosen !== 'night') state.lastLightTheme = chosen;
    applyVisualPrefs();
    savePrefs();
  };
});

$('quick-jump-btn').onclick = () => $('jump-modal').classList.remove('hidden');
$('close-jump-btn').onclick = () => $('jump-modal').classList.add('hidden');
$('exec-jump-btn').onclick = () => {
  const targetP = Number($('jump-page-input').value);
  if (targetP >= 1 && targetP <= 604 && targetP !== state.currentPage) {
    goToPage(targetP);
    return;
  }
  const sNum = Number($('jump-surah-select').value);
  const aNum = Number($('jump-ayah-input').value) || 1;
  const sObj = state.surahsList.find((x) => x.number === sNum);
  const aObj = sObj ? (sObj.ayahs.find((y) => y.numberInSurah === aNum) || sObj.ayahs[0]) : null;
  if (aObj) goToPage(aObj.page);
};

$('open-dua-khatm-btn').onclick = () => { $('index-modal').classList.add('hidden'); $('dua-modal').classList.remove('hidden'); };
$('close-dua-modal').onclick = () => $('dua-modal').classList.add('hidden');

let touchStartX = 0;
$('mushaf-viewport').addEventListener('touchstart', (e) => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
$('mushaf-viewport').addEventListener('touchend', (e) => {
  const diff = e.changedTouches[0].screenX - touchStartX;
  if (Math.abs(diff) > 55) renderPage(diff > 0 ? state.currentPage + 1 : state.currentPage - 1);
}, { passive: true });

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js?v=19').catch(() => {});
}
// خيار التبديل بين خط أميري وخط عثمان طه + تحويل أرقام الآيات للعربية الشرقية تلقائياً
(function setupUthmanTahaFont() {
  const toArabicDigits = (str) => str.replace(/[0-9]/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]);
  const toEnglishDigits = (str) => str.replace(/[٠-٩]/g, (d) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));

  function updateAyahNumbers(isUthman) {
    const container = $('ayahs-container');
    if (!container) return;
    const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (isUthman && /[0-9]/.test(node.nodeValue)) {
        node.nodeValue = toArabicDigits(node.nodeValue);
      } else if (!isUthman && /[٠-٩]/.test(node.nodeValue)) {
        node.nodeValue = toEnglishDigits(node.nodeValue);
      }
    }
  }

  function applyFontMode(mode) {
    const isUthman = mode === 'uthman';
    document.body.classList.toggle('font-uthman-taha', isUthman);
    localStorage.setItem('mushaf_font_mode', mode);
    updateAyahNumbers(isUthman);
  }

  // مراقبة تغيير الصفحات لتحويل أرقام الآيات تلقائياً في كل صفحة
  const container = $('ayahs-container');
  if (container) {
    new MutationObserver(() => {
      if (document.body.classList.contains('font-uthman-taha')) {
        updateAyahNumbers(true);
      }
    }).observe(container, { childList: true });
  }

  // إضافة قائمة اختيار الخط تلقائياً داخل نافذة الإعدادات (⚙)
  const testBtn = $('test-salawat-btn');
  if (testBtn && !$('mushaf-font-select')) {
    const wrap = document.createElement('div');
    wrap.style.cssText = 'margin: 10px 0; text-align: right;';
    wrap.innerHTML = `
      <label for="mushaf-font-select" style="display:block; margin-bottom:5px; font-weight:700; font-size:0.9rem;">🖋️ خط المصحف:</label>
      <select id="mushaf-font-select" class="creamy-select" style="width:100%;">
        <option value="amiri">خط أميري الرقمي (الافتراضي)</option>
        <option value="uthman">خط مصحف المدينة — عثمان طه (أرقام عربية)</option>
      </select>
    `;
    testBtn.parentNode.insertBefore(wrap, testBtn);
    const selectEl = $('mushaf-font-select');
    const saved = localStorage.getItem('mushaf_font_mode') || 'amiri';
    selectEl.value = saved;
    selectEl.onchange = () => applyFontMode(selectEl.value);
  }

  // تفعيل الخط المحفوظ عند فتح التطبيق
  applyFontMode(localStorage.getItem('mushaf_font_mode') || 'amiri');
})();
// --- كبسولة الرجوع مع استمرار الشيخ في القراءة وحماية زر الرجوع ---
(function setupFloatingReturnCapsule() {
  const style = document.createElement('style');
  style.textContent = `
    #playing-return-capsule {
      position: fixed;
      bottom: 78px;
      left: 50%;
      transform: translateX(-50%) translateY(20px);
      z-index: 9999;
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 14px;
      border-radius: 999px;
      background: linear-gradient(135deg, #163326, #1f4b38);
      color: #fff;
      border: 1.5px solid #d4af37;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
      font-size: 0.85rem;
      font-weight: 700;
      max-width: 92vw;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.25s ease, transform 0.25s ease;
    }
    #playing-return-capsule.show {
      opacity: 1;
      pointer-events: auto;
      transform: translateX(-50%) translateY(0);
    }
    #playing-return-capsule .cap-info {
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 44vw;
      color: #f3e5ab;
    }
    #playing-return-capsule button {
      border: none;
      border-radius: 999px;
      padding: 5px 10px;
      font-weight: 700;
      font-size: 0.8rem;
      cursor: pointer;
    }
    #cap-return-btn {
      background: #d4af37;
      color: #163326;
    }
    #cap-toggle-btn {
      background: rgba(255, 255, 255, 0.16);
      color: #fff;
    }
  `;
  document.head.appendChild(style);

  const capsule = document.createElement('div');
  capsule.id = 'playing-return-capsule';
  capsule.innerHTML = `
    <span class="cap-info" id="cap-info-text">🔊 جاري التلاوة...</span>
    <button id="cap-return-btn" type="button">↩ رجوع</button>
    <button id="cap-toggle-btn" type="button">⏸</button>
  `;
  document.body.appendChild(capsule);

  const capInfo = $('cap-info-text');
  const capReturnBtn = $('cap-return-btn');
  const capToggleBtn = $('cap-toggle-btn');

  function isAnyModalOpen() {
    return ['index-modal', 'jump-modal', 'display-sheet', 'tafsir-modal', 'dua-modal', 'tajweed-detail-modal']
      .some((id) => $(id) && !$(id).classList.contains('hidden'));
  }

  function closeAllModals() {
    ['index-modal', 'jump-modal', 'display-sheet', 'tafsir-modal', 'dua-modal', 'tajweed-detail-modal']
      .forEach((id) => { if ($(id)) $(id).classList.add('hidden'); });
  }

  function syncReturnCapsule() {
    const item = state.queue[state.queueIdx];
    if (!state.isPlaying || !item) {
      capsule.classList.remove('show');
      return;
    }
    const sObj = state.surahsList.find((x) => x.number === item.s);
    const awayFromPlaying = (item.page !== state.currentPage) || isAnyModalOpen();
    capInfo.textContent = `🔊 ${sObj ? sObj.name : 'القرآن'} (${item.a})`;
    capToggleBtn.textContent = audio.paused ? '▶' : '⏸';
    capsule.classList.toggle('show', awayFromPlaying);
  }

  capReturnBtn.onclick = () => {
    const item = state.queue[state.queueIdx];
    closeAllModals();
    if (item) {
      if (item.page !== state.currentPage) renderPage(item.page);
      setTimeout(() => {
        const activeEl = document.querySelector(`.ayah-span[data-s="${item.s}"][data-a="${item.a}"]`);
        if (activeEl) {
          activeEl.classList.add('playing');
          activeEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 100);
    }
    syncReturnCapsule();
  };

  capToggleBtn.onclick = () => {
    if (state.isPlaying) {
      stopPlayback();
      syncReturnCapsule();
    }
  };

  // تحديث الكبسولة باستمرار عند التنقل أو فتح القوائم
  setInterval(syncReturnCapsule, 400);

  // منع زر الرجوع في الأندرويد من إغلاق التطبيق أثناء التلاوة
  history.pushState({ mushafGuard: true }, '');
  window.addEventListener('popstate', () => {
    if (isAnyModalOpen()) {
      closeAllModals();
      history.pushState({ mushafGuard: true }, '');
      syncReturnCapsule();
    } else if (state.isPlaying) {
      history.pushState({ mushafGuard: true }, '');
showToast('🔊 التلاوة مستمرة — اضغط زر الشاشة الرئيسية (Home) للخروج مع استمرار الصوت، أو ⏸ للإيقاف');
      syncReturnCapsule();
    }
  });
})();
// --- تفعيل كبسولة إشعارات الأندرويد وشاشة القفل بالصورة وأزرار التحكم ---
function updateMediaSession(item) {
  if (!('mediaSession' in navigator) || !item) return;
  const sObj = state.surahsList.find((x) => x.number === item.s);
  const reciterName = $('reciter-select')?.selectedOptions?.[0]?.textContent || 'تلاوة القرآن الكريم';
  const icon192 = new URL('icon-192.png', window.location.href).href;
  const icon512 = new URL('icon-512.png', window.location.href).href;

  navigator.mediaSession.metadata = new MediaMetadata({
    title: `${sObj ? sObj.name : 'المصحف'} — آية ${item.a}`,
    artist: reciterName,
    album: 'مصحف الحفظ والتسميع',
    artwork: [
      { src: icon192, sizes: '192x192', type: 'image/png' },
      { src: icon512, sizes: '512x512', type: 'image/png' }
    ]
  });

  navigator.mediaSession.playbackState = state.isPlaying ? 'playing' : 'paused';

  navigator.mediaSession.setActionHandler('play', () => {
    audio.play().then(() => {
      state.isPlaying = true;
      $('play-pause-btn').textContent = '⏸';
      navigator.mediaSession.playbackState = 'playing';
    }).catch(() => {});
  });
  navigator.mediaSession.setActionHandler('pause', () => {
    stopPlayback();
  });
  navigator.mediaSession.setActionHandler('nexttrack', () => {
    playQueueItem(state.queueIdx + 1);
  });
  navigator.mediaSession.setActionHandler('previoustrack', () => {
    playQueueItem(Math.max(0, state.queueIdx - 1));
  });
}

audio.addEventListener('play', () => {
  const item = state.queue[state.queueIdx];
  if (item) updateMediaSession(item);
});
// --- تبويب الرقية الشرعية (تلقائي بصوت قارئ التطبيق) ---
(function setupRuqyahTab() {
  const RUQYAH_SECTIONS = [
    { title: 'سورة الفاتحة', desc: 'السبع المثاني وأم الكتاب', s: 1, from: 1, to: 7 },
    { title: 'أوائل سورة البقرة', desc: 'الآيات (1 - 5)', s: 2, from: 1, to: 5 },
    { title: 'آية الكرسي وما بعدها', desc: 'سورة البقرة (255 - 257)', s: 2, from: 255, to: 257 },
    { title: 'خواتيم سورة البقرة', desc: 'الآيات (285 - 286)', s: 2, from: 285, to: 286 },
    { title: 'سورة الإخلاص', desc: 'قُلْ هُوَ اللَّهُ أَحَدٌ', s: 112, from: 1, to: 4 },
    { title: 'سورة الفلق', desc: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ', s: 113, from: 1, to: 5 },
    { title: 'سورة الناس', desc: 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ', s: 114, from: 1, to: 6 }
  ];

  const tjList = $('tajweed-rules-list');
  const tjPane = tjList ? tjList.closest('.tab-pane') : null;
  const tabsBar = document.querySelector('.h-tab')?.parentElement;
  if (!tjPane || !tabsBar || $('ruqyah-tab')) return;

  // 1) إنشاء زر التبويب جنب أحكام التجويد
  const ruqyahTabBtn = document.createElement('button');
  ruqyahTabBtn.className = 'h-tab';
  ruqyahTabBtn.dataset.tab = 'ruqyah-tab';
  ruqyahTabBtn.textContent = '🛡️ الرقية الشرعية';
  tabsBar.appendChild(ruqyahTabBtn);

  // 2) إنشاء صفحة محتوى الرقية
  const ruqyahPane = document.createElement('div');
  ruqyahPane.id = 'ruqyah-tab';
  ruqyahPane.className = 'tab-pane hidden';
  ruqyahPane.innerHTML = `
    <div class="juz-card" style="text-align:center; margin-bottom:10px;">
      <div class="juz-title">🛡️ الرقية الشرعية من القرآن الكريم</div>
      <p style="font-size:0.83rem; margin:6px 0 10px;">تعمل متواصلة بصوت القارئ المختار في التطبيق وتستمر في الخلفية.</p>
      <button id="play-full-ruqyah-btn" class="creamy-btn primary" style="width:100%; padding:10px; font-size:0.95rem;">
        ▶ تشغيل الرقية الشرعية كاملة
      </button>
    </div>
    <div id="ruqyah-sections-list">
      ${RUQYAH_SECTIONS.map((sec, i) => `
        <div class="list-item" onclick="window._playRuqyahSection(${i})">
          <div>
            <strong>${sec.title}</strong>
            <br><small style="opacity:0.8;">${sec.desc}</small>
          </div>
          <span>▶ تشغيل</span>
        </div>
      `).join('')}
    </div>
  `;
  tjPane.parentElement.appendChild(ruqyahPane);

  // تفعيل التبديل عند الضغط على التبويب الجديد
  ruqyahTabBtn.onclick = () => {
    document.querySelectorAll('.h-tab').forEach((t) => t.classList.remove('active'));
    document.querySelectorAll('.tab-pane').forEach((p) => p.classList.add('hidden'));
    ruqyahTabBtn.classList.add('active');
    ruqyahPane.classList.remove('hidden');
  };

  function buildRuqyahQueue(sections) {
    const q = [];
    sections.forEach((sec) => {
      const ayahs = state.allAyahsFlat.filter(
        (x) => x.surahNumber === sec.s && x.ayahNumber >= sec.from && x.ayahNumber <= sec.to
      );
      ayahs.forEach((x) => {
        q.push({ g: x.globalNumber, s: x.surahNumber, a: x.ayahNumber, page: x.page });
      });
    });
    return q;
  }

  $('play-full-ruqyah-btn').onclick = () => {
    const q = buildRuqyahQueue(RUQYAH_SECTIONS);
    if (!q.length) return;
    state.currentRepeat = 0;
    state.queue = q;
    $('index-modal').classList.add('hidden');
    playQueueItem(0);
    showToast('🛡️ جاري تشغيل الرقية الشرعية كاملة...');
  };

  window._playRuqyahSection = (idx) => {
    const sec = RUQYAH_SECTIONS[idx];
    if (!sec) return;
    const q = buildRuqyahQueue([sec]);
    if (!q.length) return;
    state.currentRepeat = 0;
    state.queue = q;
    $('index-modal').classList.add('hidden');
    playQueueItem(0);
    showToast(`🛡️ جاري تشغيل: ${sec.title}`);
  };
})();
initData();

/* === نظام تحميل الشيوخ بدون نت + فلتر المحمّل فقط === */
(function initOfflineRecitersManager() {
  const reciterSelect = document.getElementById('reciter-select');
  if (!reciterSelect || document.getElementById('offline-dl-btn')) return;

  const STORAGE_KEY = 'quran_downloaded_reciters_v1';
  const allOptions = Array.from(reciterSelect.options).map((o) => ({ value: o.value, text: o.textContent }));
  let filterDownloadedOnly = false;
  let cancelDownload = false;

  const getStore = () => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); } catch { return {}; }
  };
  const saveStore = (data) => localStorage.setItem(STORAGE_KEY, JSON.stringify(data));

  // زرار التحميل جنب قائمة القارئ
  const dlBtn = document.createElement('button');
  dlBtn.id = 'offline-dl-btn';
  dlBtn.type = 'button';
  dlBtn.title = 'تحميل التلاوة بدون نت';
  dlBtn.textContent = '⬇️';
  dlBtn.style.cssText = 'padding:6px 10px; border-radius:8px; border:1px solid #c9a86a; background:#233d3b; color:#fff; cursor:pointer; font-size:0.9rem; margin-inline-start:4px;';

  // زرار الفلتر (الكل / المحمّل فقط)
  const filterBtn = document.createElement('button');
  filterBtn.id = 'offline-filter-btn';
  filterBtn.type = 'button';
  filterBtn.textContent = 'الكل';
  filterBtn.title = 'إظهار جميع الشيوخ أو المحمّل فقط';
  filterBtn.style.cssText = 'padding:6px 9px; border-radius:8px; border:1px solid #c9a86a; background:#1b302e; color:#f3e5ab; cursor:pointer; font-size:0.78rem; margin-inline-start:4px;';

  reciterSelect.insertAdjacentElement('afterend', filterBtn);
  reciterSelect.insertAdjacentElement('afterend', dlBtn);

  function refreshReciterList() {
    const store = getStore();
    const currentVal = reciterSelect.value;
    reciterSelect.innerHTML = '';
    const list = filterDownloadedOnly
      ? allOptions.filter((o) => store[o.value] && (store[o.value].full || (store[o.value].surahs || []).length > 0))
      : allOptions;

    if (list.length === 0) {
      filterDownloadedOnly = false;
      filterBtn.textContent = 'الكل';
      showToast('لا يوجد شيوخ محمّلين بعد');
      allOptions.forEach((o) => reciterSelect.add(new Option(o.text, o.value)));
    } else {
      list.forEach((o) => reciterSelect.add(new Option(o.text, o.value)));
    }
    if (Array.from(reciterSelect.options).some((o) => o.value === currentVal)) {
      reciterSelect.value = currentVal;
    }
  }

  filterBtn.onclick = () => {
    filterDownloadedOnly = !filterDownloadedOnly;
    filterBtn.textContent = filterDownloadedOnly ? 'المحمّل' : 'الكل';
    refreshReciterList();
  };

  // نافذة التحميل
  const modal = document.createElement('div');
  modal.id = 'offline-dl-modal';
  modal.style.cssText = 'display:none; position:fixed; inset:0; background:rgba(0,0,0,0.72); z-index:99999; align-items:center; justify-content:center; padding:16px;';
  modal.innerHTML = `
    <div style="background:#18302e; color:#f5ebd6; border:1px solid #c9a86a; border-radius:14px; padding:18px; width:100%; max-width:340px; text-align:center; font-family:inherit;">
      <h3 style="margin:0 0 8px; color:#f3e5ab; font-size:1.05rem;">تحميل التلاوة بدون نت</h3>
      <p id="dl-reciter-name" style="margin:0 0 14px; font-size:0.9rem; opacity:0.9;"></p>
      <div id="dl-actions" style="display:flex; flex-direction:column; gap:8px;">
        <button id="dl-surah-btn" type="button" style="padding:10px; border-radius:9px; border:none; background:#2c6e49; color:#fff; font-weight:700; cursor:pointer;">⬇️ تحميل السورة الحالية</button>
        <button id="dl-full-btn" type="button" style="padding:10px; border-radius:9px; border:none; background:#b08938; color:#fff; font-weight:700; cursor:pointer;">📚 تحميل القرآن كامل (114 سورة)</button>
        <button id="dl-close-btn" type="button" style="padding:8px; border-radius:9px; border:1px solid #888; background:transparent; color:#ddd; cursor:pointer;">إغلاق</button>
      </div>
      <div id="dl-progress-box" style="display:none; margin-top:12px;">
        <div id="dl-status" style="font-size:0.85rem; margin-bottom:8px;">جاري التحميل...</div>
        <div style="width:100%; height:10px; background:#0f1f1e; border-radius:6px; overflow:hidden;">
          <div id="dl-bar" style="width:0%; height:100%; background:#4caf50; transition:width 0.2s;"></div>
        </div>
        <button id="dl-cancel-btn" type="button" style="margin-top:10px; padding:6px 14px; border-radius:8px; border:none; background:#b83b3b; color:#fff; cursor:pointer;">إيقاف التحميل</button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  async function downloadAyahs(reciter, ayahs, isFull, surahNum) {
    if (!('caches' in window)) return showToast('المتصفح لا يدعم التخزين بدون نت');
    cancelDownload = false;
    document.getElementById('dl-actions').style.display = 'none';
    document.getElementById('dl-progress-box').style.display = 'block';

    const cache = await caches.open(AUDIO_CACHE_NAME);
    const total = ayahs.length;
    let done = 0;

    for (const item of ayahs) {
      if (cancelDownload) break;
      const url = buildAyahUrl(reciter, item.surahNumber, item.ayahNumber);
      try {
        const exists = await cache.match(url);
        if (!exists) {
          const res = await fetch(url);
          if (res.ok) await cache.put(url, res);
        }
      } catch (e) {}
      done++;
      const pct = Math.round((done / total) * 100);
      document.getElementById('dl-bar').style.width = pct + '%';
      document.getElementById('dl-status').textContent = `جاري التحميل: ${done} / ${total} آية (${pct}%)`;
    }

    if (!cancelDownload) {
      const store = getStore();
      if (!store[reciter]) store[reciter] = { surahs: [], full: false };
      if (isFull) store[reciter].full = true;
      else if (surahNum && !store[reciter].surahs.includes(surahNum)) store[reciter].surahs.push(surahNum);
      saveStore(store);
      showToast('✅ تم التحميل بنجاح للعمل بدون نت');
    } else {
      showToast('تم إيقاف التحميل');
    }

    document.getElementById('dl-actions').style.display = 'flex';
    document.getElementById('dl-progress-box').style.display = 'none';
    modal.style.display = 'none';
  }

  dlBtn.onclick = () => {
    const reciterText = reciterSelect.options[reciterSelect.selectedIndex]?.textContent || '';
    document.getElementById('dl-reciter-name').textContent = `القارئ: ${reciterText}`;
    modal.style.display = 'flex';
  };
  document.getElementById('dl-close-btn').onclick = () => (modal.style.display = 'none');
  document.getElementById('dl-cancel-btn').onclick = () => (cancelDownload = true);

  document.getElementById('dl-surah-btn').onclick = () => {
    const reciter = reciterSelect.value;
    const surahSelect = document.getElementById('surah-select');
    const curSurah = Number((surahSelect && surahSelect.value) || state.currentSurah || 1);
    const ayahs = (state.allAyahsFlat || []).filter((x) => x.surahNumber === curSurah);
    if (!ayahs.length) return showToast('انتظر تحميل المصحف أولاً');
    downloadAyahs(reciter, ayahs, false, curSurah);
  };

  document.getElementById('dl-full-btn').onclick = () => {
    const reciter = reciterSelect.value;
    const ayahs = state.allAyahsFlat || [];
    if (!ayahs.length) return showToast('انتظر تحميل المصحف أولاً');
    downloadAyahs(reciter, ayahs, true, null);
  };
})();

/* === منع أندرويد من إيقاف الصوت بين الآيات عند قفل الشاشة === */
(function initBackgroundKeepAlive() {
  const silentAudio = new Audio('data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA');
  silentAudio.loop = true;
  silentAudio.volume = 0.01;

  audio.addEventListener('play', () => {
    silentAudio.play().catch(() => {});
  });

  audio.addEventListener('pause', () => {
    setTimeout(() => {
      if (!state.isPlaying && audio.paused) {
        silentAudio.pause();
      }
    }, 400);
  });
})();

/* === إذاعة القرآن الكريم المباشرة (تعمل في الخلفية وشاشة القفل) === */
(function initQuranRadioFeature() {
  if (document.getElementById('quran-radio-wrap')) return;

  const STATIONS = [
    {
      id: 'cairo',
      name: 'إذاعة القرآن الكريم - القاهرة',
      urls: [
        'https://stream.radiojar.com/8s5u5tpdtwzuv',
        'https://n0e.radiojar.com/8s5u5tpdtwzuv'
      ]
    },
    {
      id: 'makkah',
      name: 'إذاعة القرآن الكريم - مكة',
      urls: [
        'https://stream.radiojar.com/0tpy1h0kxtzuv',
        'https://qurango.net/radio/mix'
      ]
    },
    {
      id: 'khashia',
      name: 'إذاعة التلاوات الخاشعة',
      urls: [
        'https://qurango.net/radio/salma',
        'https://backup.qurango.net/radio/salma'
      ]
    }
  ];

  const radioAudio = new Audio();
  radioAudio.preload = 'none';
  let currentStationIdx = 0;
  let currentUrlIdx = 0;
  let isRadioPlaying = false;

  // حاوية الزرار والسهم
  const wrap = document.createElement('span');
  wrap.id = 'quran-radio-wrap';
  wrap.style.cssText = 'position:relative; display:inline-flex; align-items:center; margin-inline-start:4px;';

  const playBtn = document.createElement('button');
  playBtn.id = 'quran-radio-btn';
  playBtn.type = 'button';
  playBtn.title = 'تشغيل إذاعة القرآن الكريم مباشرة';
  playBtn.textContent = '📻 الإذاعة';
  playBtn.style.cssText = 'padding:6px 10px; border-radius:0 8px 8px 0; border:1px solid #c9a86a; background:#1b302e; color:#f3e5ab; cursor:pointer; font-size:0.78rem; font-weight:700; transition:all 0.2s;';

  const menuBtn = document.createElement('button');
  menuBtn.id = 'quran-radio-menu-btn';
  menuBtn.type = 'button';
  menuBtn.title = 'تغيير الإذاعة';
  menuBtn.textContent = '▾';
  menuBtn.style.cssText = 'padding:6px 7px; border-radius:8px 0 0 8px; border:1px solid #c9a86a; border-inline-start:none; background:#142624; color:#f3e5ab; cursor:pointer; font-size:0.78rem;';

  const dropdown = document.createElement('div');
  dropdown.id = 'quran-radio-dropdown';
  dropdown.style.cssText = 'display:none; position:absolute; top:115%; left:0; min-width:210px; background:#18302e; border:1px solid #c9a86a; border-radius:10px; box-shadow:0 8px 20px rgba(0,0,0,0.45); z-index:99999; overflow:hidden;';

  STATIONS.forEach((st, idx) => {
    const item = document.createElement('button');
    item.type = 'button';
    item.textContent = `📻 ${st.name}`;
    item.style.cssText = 'display:block; width:100%; text-align:right; padding:10px 12px; border:none; border-bottom:1px solid rgba(201,168,106,0.2); background:transparent; color:#f5ebd6; cursor:pointer; font-size:0.82rem; font-family:inherit;';
    item.onclick = () => {
      currentStationIdx = idx;
      dropdown.style.display = 'none';
      startRadio();
    };
    dropdown.appendChild(item);
  });

  wrap.appendChild(playBtn);
  wrap.appendChild(menuBtn);
  wrap.appendChild(dropdown);

  const anchor = document.getElementById('offline-filter-btn') || document.getElementById('reciter-select');
  if (anchor) anchor.insertAdjacentElement('afterend', wrap);
  else document.body.prepend(wrap);

  function updateUI() {
    if (isRadioPlaying) {
      playBtn.textContent = '⏹️ إيقاف البث';
      playBtn.style.background = '#2c6e49';
      playBtn.style.color = '#ffffff';
    } else {
      playBtn.textContent = '📻 الإذاعة';
      playBtn.style.background = '#1b302e';
      playBtn.style.color = '#f3e5ab';
    }
  }

  function updateMediaSession(stationName) {
    if ('mediaSession' in navigator) {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: stationName,
        artist: 'مصحف الحفظ والتسميع - بث مباشر',
        album: 'إذاعة القرآن الكريم'
      });
      navigator.mediaSession.setActionHandler('play', () => startRadio());
      navigator.mediaSession.setActionHandler('pause', () => stopRadio());
      navigator.mediaSession.setActionHandler('stop', () => stopRadio());
    }
  }

  function startRadio() {
    // إيقاف تلاوة المصحف تلقائياً لمنع تداخل الصوتين
    if (typeof stopPlayback === 'function' && state && state.isPlaying) {
      stopPlayback();
    } else if (typeof audio !== 'undefined' && !audio.paused) {
      audio.pause();
    }

    const station = STATIONS[currentStationIdx];
    currentUrlIdx = 0;
    isRadioPlaying = true;
    playBtn.textContent = '⏳ جاري الاتصال...';

    radioAudio.src = station.urls[currentUrlIdx];
    radioAudio.play()
      .then(() => {
        updateUI();
        updateMediaSession(station.name);
        if (typeof showToast === 'function') showToast(`📻 ${station.name}`);
      })
      .catch(() => tryFallback());
  }

  function tryFallback() {
    if (!isRadioPlaying) return;
    const station = STATIONS[currentStationIdx];
    currentUrlIdx++;
    if (currentUrlIdx < station.urls.length) {
      radioAudio.src = station.urls[currentUrlIdx];
      radioAudio.play().then(() => updateUI()).catch(() => tryFallback());
    } else {
      stopRadio();
      if (typeof showToast === 'function') showToast('تعذر الاتصال بالبث المباشر، تحقق من الإنترنت');
    }
  }

  function stopRadio() {
    isRadioPlaying = false;
    radioAudio.pause();
    radioAudio.removeAttribute('src');
    radioAudio.load();
    updateUI();
  }

  radioAudio.onerror = () => {
    if (isRadioPlaying) tryFallback();
  };

  // لو المستخدم شغّل تلاوة من المصحف، الإذاعة تقف تلقائياً
  if (typeof audio !== 'undefined') {
    audio.addEventListener('play', () => {
      if (isRadioPlaying) stopRadio();
    });
  }

  playBtn.onclick = () => {
    if (isRadioPlaying) stopRadio();
    else startRadio();
  };

  menuBtn.onclick = (e) => {
    e.stopPropagation();
    dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block';
  };

  document.addEventListener('click', (e) => {
    if (!wrap.contains(e.target)) dropdown.style.display = 'none';
  });
})();