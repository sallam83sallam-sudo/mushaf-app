const TOTAL_PAGES = 604;
const DB_KEY = 'mushaf_hifz_tasmee_v11';

// قاعدة بيانات أحكام التجويد الثمانية (شرح صوتي + مثال قرآني مسموع بصوت الشيخ)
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
  currentPage: 1,
  fontSize: 1.5,
  theme: 'cream',
  tajweedOn: true,
  salawatOn: true,
  blindMode: false,
  focusMode: false,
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
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 2300);
}

// --- محلل أحكام التجويد الثمانية (دار المعرفة) ---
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

// --- تحميل البيانات المسبق وتخزينها محلياً ---
async function initData() {
  try {
    const savedPrefs = JSON.parse(localStorage.getItem('mushaf_prefs_v11') || '{}');
    if (savedPrefs.currentPage) state.currentPage = savedPrefs.currentPage;
    if (savedPrefs.fontSize) state.fontSize = savedPrefs.fontSize;
    if (savedPrefs.theme) state.theme = savedPrefs.theme;
    if (typeof savedPrefs.tajweedOn === 'boolean') state.tajweedOn = savedPrefs.tajweedOn;
    if (typeof savedPrefs.salawatOn === 'boolean') state.salawatOn = savedPrefs.salawatOn;
    if (savedPrefs.bookmarks) state.bookmarks = savedPrefs.bookmarks;
    if (savedPrefs.notes) state.notes = savedPrefs.notes;
    if (savedPrefs.khatmaPage) state.khatmaPage = savedPrefs.khatmaPage;

    applyVisualPrefs();

    let rawData = localStorage.getItem(DB_KEY) || localStorage.getItem('mushaf_hifz_tasmee_v10');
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

    setTimeout(() => $('splash-screen').classList.add('hidden'), 450);
  } catch (err) {
    $('splash-msg').textContent = 'تأكد من الاتصال بالإنترنت عند التشغيل الأول ثم أعد المحاولة';
  }
}

function savePrefs() {
  localStorage.setItem('mushaf_prefs_v11', JSON.stringify({
    currentPage: state.currentPage,
    fontSize: state.fontSize,
    theme: state.theme,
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
}

function buildPagesIndex() {
  state.pagesMap = {};
  state.surahsList.forEach((surah) => {
    surah.ayahs.forEach((ayah) => {
      const p = ayah.page;
      if (!state.pagesMap[p]) state.pagesMap[p] = [];
      state.pagesMap[p].push({
        surahNumber: surah.number,
        surahName: surah.name,
        ayahNumber: ayah.numberInSurah,
        globalNumber: ayah.number,
        rawText: ayah.text,
        juz: ayah.juz,
        hizbQuarter: ayah.hizbQuarter
      });
    });
  });
}

// --- عرض الصفحة ---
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
    const isSel = isAyahSelected(item.surahNumber, item.ayahNumber);

    html += `<span class="ayah-span ${isSel ? 'selected' : ''}" data-s="${item.surahNumber}" data-a="${item.ayahNumber}" data-g="${item.globalNumber}"><span class="ayah-text-body">${formattedHtml}</span><span class="ayah-num">﴿${item.ayahNumber}﴾</span></span> `;
  });

  $('ayahs-container').innerHTML = html;
  $('mushaf-viewport').scrollTop = 0;

  document.querySelectorAll('.ayah-span').forEach((el) => {
    el.addEventListener('click', () => onAyahTap(el));
  });
}

// --- دليل أحكام التجويد الناطق والمسموع ---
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

function playSingleAyahExample(globalAyahNum) {
  if (state.isPlaying) stopPlayback();
  const reciter = $('reciter-select').value;
  audio.src = `https://cdn.islamic.network/quran/audio/128/${reciter}/${globalAyahNum}.mp3`;
  audio.play()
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

// --- تحديد الآيات وكشفها باللمس ---
function isAyahSelected(s, a) {
  if (!state.selStart || !state.selEnd) return false;
  if (state.selStart.s !== s) return false;
  const minA = Math.min(state.selStart.a, state.selEnd.a);
  const maxA = Math.max(state.selStart.a, state.selEnd.a);
  return a >= minA && a <= maxA;
}

function onAyahTap(el) {
  const s = Number(el.dataset.s);
  const a = Number(el.dataset.a);
  const g = Number(el.dataset.g);

  if (state.blindMode) {
    el.classList.toggle('revealed');
    return;
  }

  if (!state.selStart || state.selStart.s !== s || (state.selStart.a !== state.selEnd.a)) {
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
    document.querySelectorAll('.ayah-span.selected').forEach((x) => x.classList.remove('selected'));
    return;
  }

  const sObj = state.surahsList.find((x) => x.number === state.selStart.s);
  const minA = Math.min(state.selStart.a, state.selEnd.a);
  const maxA = Math.max(state.selStart.a, state.selEnd.a);

  $('creamy-bar').classList.remove('hidden');
  $('selection-label').textContent = minA === maxA
    ? `${sObj.name} (${minA})`
    : `${sObj.name} (${minA} - ${maxA})`;

  $('range-from-input').max = sObj.ayahs.length;
  $('range-to-input').max = sObj.ayahs.length;
  $('range-from-input').value = minA;
  $('range-to-input').value = maxA;

  document.querySelectorAll('.ayah-span').forEach((el) => {
    el.classList.toggle('selected', isAyahSelected(Number(el.dataset.s), Number(el.dataset.a)));
  });
}

$('apply-range-btn').onclick = () => {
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
  showToast(`تم تحديد من آية ${fromVal} إلى ${toVal}`);
};

$('select-full-surah-chip').onclick = () => {
  if (!state.selStart) return;
  const sObj = state.surahsList.find((x) => x.number === state.selStart.s);
  const first = sObj.ayahs[0];
  const last = sObj.ayahs[sObj.ayahs.length - 1];
  state.selStart = { s: sObj.number, a: first.numberInSurah, g: first.number };
  state.selEnd = { s: sObj.number, a: last.numberInSurah, g: last.number };
  updateSelectionUI();
  showToast(`تم تحديد ${sObj.name} بالكامل (${last.numberInSurah} آية)`);
};

$('select-to-end-chip').onclick = () => {
  if (!state.selStart) return;
  const pageItems = (state.pagesMap[state.currentPage] || []).filter((x) => x.surahNumber === state.selStart.s);
  if (!pageItems.length) return;
  const last = pageItems[pageItems.length - 1];
  state.selEnd = { s: last.surahNumber, a: last.ayahNumber, g: last.globalNumber };
  updateSelectionUI();
};

$('close-creamy-btn').onclick = () => { state.selStart = null; state.selEnd = null; updateSelectionUI(); };

function getSelectedTextFormatted() {
  if (!state.selStart) return '';
  const sObj = state.surahsList.find((x) => x.number === state.selStart.s);
  const minA = Math.min(state.selStart.a, state.selEnd.a);
  const maxA = Math.max(state.selStart.a, state.selEnd.a);
  const lines = sObj.ayahs
    .filter((x) => x.numberInSurah >= minA && x.numberInSurah <= maxA)
    .map((x) => `${stripTajweedTags(x.text)} ﴿${x.numberInSurah}﴾`);
  return `﴿ ${lines.join(' ')} ﴾\n[${sObj.name}: ${minA === maxA ? minA : `${minA}-${maxA}`}] — مصحف الحفظ والتسميع`;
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

// --- التلاوة الصوتية ---
function buildQueueForPlayback(useSelectionOnly) {
  if (useSelectionOnly && state.selStart) {
    const sObj = state.surahsList.find((x) => x.number === state.selStart.s);
    const minA = Math.min(state.selStart.a, state.selEnd.a);
    const maxA = Math.max(state.selStart.a, state.selEnd.a);
    return sObj.ayahs
      .filter((x) => x.numberInSurah >= minA && x.numberInSurah <= maxA)
      .map((x) => ({ g: x.number, s: sObj.number, a: x.numberInSurah, page: x.page }));
  }

  if (state.playMode === 'quran') {
    const all = [];
    state.surahsList.forEach((s) => {
      if (s.number >= (state.pagesMap[state.currentPage][0].surahNumber)) {
        s.ayahs.forEach((a) => all.push({ g: a.number, s: s.number, a: a.numberInSurah, page: a.page }));
      }
    });
    return all;
  }

  if (state.playMode === 'surah') {
    const curSurahNum = state.pagesMap[state.currentPage][0].surahNumber;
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
  audio.src = `https://cdn.islamic.network/quran/audio/128/${reciter}/${item.g}.mp3`;
  audio.play().then(() => {
    state.isPlaying = true;
    $('play-pause-btn').textContent = '⏸';
  }).catch(() => showToast('تعذر تشغيل الصوت، تحقق من الاتصال'));
}

function stopPlayback() {
  audio.pause();
  state.isPlaying = false;
  $('play-pause-btn').textContent = '▶';
  document.querySelectorAll('.ayah-span.playing').forEach((x) => x.classList.remove('playing'));
}

audio.onended = () => playQueueItem(state.queueIdx + 1);

$('play-pause-btn').onclick = () => {
  if (state.isPlaying) { stopPlayback(); return; }
  state.currentRepeat = 0;
  state.queue = buildQueueForPlayback(false);
  playQueueItem(0);
};

$('act-play-sel').onclick = () => {
  state.currentRepeat = 0;
  state.queue = buildQueueForPlayback(true);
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

// --- محرك التسميع المباشر بالمايك + مؤقت التلميح التلقائي بعد 5 ثوانٍ ---
let activeRec = null;
let tasmeeQueue = [];
let tasmeeIdx = 0;
let autoHintTimer = null;

function normalizeAr(txt) {
  return txt
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/[^\u0621-\u064A\s]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function playBeep(type) {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain); gain.connect(ctx.destination);
    osc.frequency.value = type === 'ok' ? 660 : 230;
    gain.gain.value = 0.12;
    osc.start();
    setTimeout(() => { osc.stop(); ctx.close(); }, type === 'ok' ? 140 : 260);
  } catch (e) {}
}

function resetAutoHintTimer() {
  clearTimeout(autoHintTimer);
  if (!activeRec || tasmeeIdx >= tasmeeQueue.length) return;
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

function startLiveMushafTasmee() {
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRec) { showToast('المتصفح لا يدعم التعرف الصوتي'); return; }
  if (state.isPlaying) stopPlayback();

  tasmeeQueue = buildQueueForPlayback(Boolean(state.selStart));
  if (!tasmeeQueue.length) return;
  tasmeeIdx = 0;

  state.blindMode = true;
  document.body.classList.add('blind-mode');
  $('blind-mode-btn').classList.add('active');

  const strip = $('live-tasmee-strip');
  strip.classList.remove('hidden');

  if (activeRec) { try { activeRec.stop(); } catch (e) {} }
  activeRec = new SpeechRec();
  activeRec.lang = 'ar-SA';
  activeRec.continuous = true;
  activeRec.interimResults = true;

  function renderCurrentPrompt() {
    clearTimeout(autoHintTimer);
    if (tasmeeIdx >= tasmeeQueue.length) {
      strip.innerHTML = `<div class="live-tasmee-top"><span>🏆 أحسنت! أتممت تسميع المقطع بالكامل</span><button id="stop-live-tasmee" class="creamy-btn">إغلاق</button></div>`;
      $('stop-live-tasmee').onclick = stopLiveTasmee;
      playBeep('ok');
      return;
    }
    const cur = tasmeeQueue[tasmeeIdx];
    if (cur.page !== state.currentPage) renderPage(cur.page);
    strip.innerHTML = `
      <div class="live-tasmee-top">
        <span>🎤 اقرأ الآن: آية (${cur.a}) — [${tasmeeIdx + 1} من ${tasmeeQueue.length}]</span>
        <button id="stop-live-tasmee" class="creamy-btn">⏹ إيقاف</button>
      </div>
      <div id="live-tasmee-words" class="live-tasmee-words" style="color:#666;">🎙️ في انتظار صوتك (أو تظهر الآية تلقائياً بعد 5 ثوانٍ)...</div>
    `;
    $('stop-live-tasmee').onclick = stopLiveTasmee;
    resetAutoHintTimer();
  }

  renderCurrentPrompt();

  activeRec.onresult = (e) => {
    if (tasmeeIdx >= tasmeeQueue.length) return;
    resetAutoHintTimer();

    const transcript = e.results[e.results.length - 1][0].transcript;
    const isFinal = e.results[e.results.length - 1].isFinal;

    const cur = tasmeeQueue[tasmeeIdx];
    const sObj = state.surahsList.find((x) => x.number === cur.s);
    const aObj = sObj ? sObj.ayahs.find((y) => y.numberInSurah === cur.a) : null;
    if (!aObj) return;

    let origClean = stripTajweedTags(aObj.text);
    if (cur.a === 1 && cur.s !== 1 && cur.s !== 9) {
      origClean = origClean.replace(/^بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ\s*/, '');
    }

    const expectedWords = normalizeAr(origClean).split(' ').filter(Boolean);
    const spokenWords = normalizeAr(transcript).split(' ').filter(Boolean);

    let matchedCount = 0;
    let feedbackHtml = '';
    expectedWords.forEach((expW, i) => {
      const spkW = spokenWords[i];
      if (!spkW) {
        feedbackHtml += `<span class="word-warn">${expW}</span> `;
      } else if (spkW === expW || expW.includes(spkW) || spkW.includes(expW)) {
        matchedCount++;
        feedbackHtml += `<span class="word-ok">${expW}</span> `;
      } else {
        feedbackHtml += `<span class="word-err">${spkW}</span> `;
      }
    });

    const wordsBox = $('live-tasmee-words');
    if (wordsBox) wordsBox.innerHTML = feedbackHtml;

    const ayahEl = document.querySelector(`.ayah-span[data-s="${cur.s}"][data-a="${cur.a}"]`);
    const accuracy = matchedCount / Math.max(1, expectedWords.length);

    if (accuracy >= 0.75) {
      clearTimeout(autoHintTimer);
      if (ayahEl) {
        ayahEl.classList.remove('tasmee-err');
        ayahEl.classList.add('revealed', 'tasmee-ok');
      }
      playBeep('ok');
      tasmeeIdx++;
      setTimeout(renderCurrentPrompt, 550);
    } else if (isFinal && spokenWords.length >= expectedWords.length) {
      if (ayahEl) ayahEl.classList.add('revealed', 'tasmee-err');
      playBeep('err');
    }
  };

  activeRec.onerror = () => showToast('تأكد من السماح بالمايكروفون في المتصفح');
  activeRec.start();
}

function stopLiveTasmee() {
  clearTimeout(autoHintTimer);
  if (activeRec) { try { activeRec.stop(); } catch (e) {} activeRec = null; }
  $('live-tasmee-strip').classList.add('hidden');
  state.blindMode = false;
  document.body.classList.remove('blind-mode');
  $('blind-mode-btn').classList.remove('active');
}

$('mic-tasmee-btn').onclick = startLiveMushafTasmee;
$('act-tasmee').onclick = startLiveMushafTasmee;

// --- التسميع الغيبي ---
$('blind-mode-btn').onclick = () => {
  state.blindMode = !state.blindMode;
  document.body.classList.toggle('blind-mode', state.blindMode);
  $('blind-mode-btn').classList.toggle('active', state.blindMode);
  if (!state.blindMode) {
    document.querySelectorAll('.ayah-span.revealed').forEach((x) => x.classList.remove('revealed', 'tasmee-ok', 'tasmee-err'));
  }
  showToast(state.blindMode ? 'تم إخفاء الآيات للتسميع الغيبي (المس أي آية لكشفها)' : 'تم إظهار جميع الآيات');
};

// --- تذكير الصلاة على النبي ﷺ كل 10 دقائق ---
let salawatInterval = null;
function triggerSalawatReminder() {
  if (!state.salawatOn) return;
  $('salawat-banner').classList.remove('hidden');
  setTimeout(() => $('salawat-banner').classList.add('hidden'), 9000);

  if (!state.isPlaying && !activeRec && 'speechSynthesis' in window) {
    speakArabicText('صلِّ على محمد، صلِّ على محمد');
  }
}

function startSalawatTimer() {
  if (salawatInterval) clearInterval(salawatInterval);
  salawatInterval = setInterval(triggerSalawatReminder, 10 * 60 * 1000);
}
$('close-salawat-btn').onclick = () => $('salawat-banner').classList.add('hidden');

// --- الفهارس والانتقال السريع والختمة ---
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
    const firstItem = Object.values(state.pagesMap).flat().find((x) => x.juz === j);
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

// --- التنقل والأزرار ---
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
$('toggle-night-btn').onclick = () => { state.theme = state.theme === 'night' ? 'cream' : 'night'; applyVisualPrefs(); savePrefs(); };
$('toggle-salawat-btn').onclick = () => {
  state.salawatOn = !state.salawatOn;
  applyVisualPrefs();
  savePrefs();
  if (state.salawatOn) triggerSalawatReminder();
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

$('font-inc-btn').onclick = () => { state.fontSize = Math.min(2.4, +(state.fontSize + 0.1).toFixed(2)); applyVisualPrefs(); savePrefs(); };
$('font-dec-btn').onclick = () => { state.fontSize = Math.max(1.1, +(state.fontSize - 0.1).toFixed(2)); applyVisualPrefs(); savePrefs(); };

document.querySelectorAll('.swatch-btn').forEach((btn) => {
  btn.onclick = () => { state.theme = btn.dataset.theme; applyVisualPrefs(); savePrefs(); };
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
  navigator.serviceWorker.register('./sw.js?v=11').catch(() => {});
}

initData();