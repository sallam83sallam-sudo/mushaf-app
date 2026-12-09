const $ = (id) => document.getElementById(id);

const RECITERS = [
  { id: 'Fares_Abbad_64kbps', name: 'فارس عباد' },
  { id: 'Yasser_Ad-Dussary_128kbps', name: 'ياسر الدوسري' },
  { id: 'Saood_ash-Shuraym_128kbps', name: 'سعود الشريم' },
  { id: 'Abdurrahmaan_As-Sudais_192kbps', name: 'عبد الرحمن السديس' },
  { id: 'Ghamadi_40kbps', name: 'سعد الغامدي' },
  { id: 'Minshawy_Murattal_128kbps', name: 'محمد صديق المنشاوي' },
  { id: 'Husary_128kbps', name: 'محمود خليل الحصري' },
  { id: 'Abdul_Basit_Murattal_192kbps', name: 'عبد الباسط عبد الصمد' },
  { id: 'Alafasy_128kbps', name: 'مشاري راشد العفاسي' },
  { id: 'MaherAlMuaiqly128kbps', name: 'ماهر المعيقلي' },
  { id: 'Hudhaify_128kbps', name: 'علي الحذيفي' },
  { id: 'Muhammad_Ayyoub_128kbps', name: 'محمد أيوب' },
  { id: 'Mohammad_al_Tablaway_128kbps', name: 'محمد محمود الطبلاوي' }
];

// أوضاع التلاوة الثلاثة بالتظليل الأخضر المتحرك
const PLAY_MODES = [
  { key: 'page', label: 'آيات' },
  { key: 'surah', label: 'سورة كاملة' },
  { key: 'quran', label: 'القرآن كامل' }
];

const state = {
  pagesMap: {},
  surahsList: [],
  quartersList: [],
  currentPage: Number(localStorage.getItem('mushaf_page')) || 1,
  reciterIdx: Number(localStorage.getItem('mushaf_reciter')) || 0,
  playModeIdx: 0, // 0: آيات الصفحة | 1: سورة كاملة | 2: القرآن كامل
  repeatCount: 1,
  currentRepeat: 0,
  isPlaying: false,
  blindMode: false,
  fontSize: Number(localStorage.getItem('mushaf_font')) || 1.45,
  theme: localStorage.getItem('mushaf_theme') || 'theme-paper',
  bookmarks: JSON.parse(localStorage.getItem('mushaf_bookmarks') || '[]'),
  khatmaPage: Number(localStorage.getItem('mushaf_khatma')) || 1,
  selStart: null,
  selEnd: null,
  playQueue: [],
  queueIdx: 0,
  activeAyah: null // { s, a } لتثبيت التظليل الأخضر حتى لو قلبنا الصفحات
};

const audio = new Audio();
audio.preload = 'auto';
const preloadAudio = new Audio(); // تحميل مسبق للآية التالية لمنع أي فاصل زمني
preloadAudio.preload = 'auto';

function showToast(msg) {
  const t = $('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 2200);
}

async function initQuranData() {
  const cached = localStorage.getItem('quran_full_v6');
  if (cached) {
    try {
      const parsed = JSON.parse(cached);
      buildMemoryIndexes(parsed);
      $('init-loader').classList.add('hidden');
      renderPage(state.currentPage);
      return;
    } catch (e) { localStorage.removeItem('quran_full_v6'); }
  }

  try {
    const res = await fetch('https://api.alquran.cloud/v1/quran/quran-uthmani');
    const json = await res.json();
    if (json && json.data && json.data.surahs) {
      try { localStorage.setItem('quran_full_v6', JSON.stringify(json.data.surahs)); } catch (e) {}
      buildMemoryIndexes(json.data.surahs);
      $('init-loader').classList.add('hidden');
      renderPage(state.currentPage);
    }
  } catch (err) {
    $('loader-text').textContent = 'تأكد من اتصال الإنترنت لأول مرة فقط ثم أعد تحميل الصفحة.';
  }
}

function buildMemoryIndexes(surahs) {
  state.surahsList = surahs;
  state.pagesMap = {};
  state.quartersList = [];
  let lastHizbQuarter = 0;

  surahs.forEach((s) => {
    s.ayahs.forEach((a) => {
      const p = a.page;
      if (!state.pagesMap[p]) state.pagesMap[p] = [];
      state.pagesMap[p].push({
        surahNum: s.number,
        surahName: s.name,
        revelationType: s.revelationType,
        totalAyahs: s.ayahs.length,
        ayahNum: a.numberInSurah,
        globalNum: a.number,
        text: a.text,
        juz: a.juz,
        hizbQuarter: a.hizbQuarter,
        page: p
      });

      if (a.hizbQuarter !== lastHizbQuarter) {
        lastHizbQuarter = a.hizbQuarter;
        state.quartersList.push({
          quarterNum: a.hizbQuarter,
          juz: a.juz,
          surahName: s.name,
          ayahNum: a.numberInSurah,
          page: p
        });
      }
    });
  });

  renderSurahIndex();
  renderJuzIndex();
  renderBookmarks();
  updateKhatmaUI();
}

function ayahKey(s, a) { return s * 1000 + a; }

function isAyahSelected(s, a) {
  if (!state.selStart) return false;
  const k = ayahKey(s, a);
  const k1 = ayahKey(state.selStart.s, state.selStart.a);
  const k2 = state.selEnd ? ayahKey(state.selEnd.s, state.selEnd.a) : k1;
  return k >= Math.min(k1, k2) && k <= Math.max(k1, k2);
}

function renderPage(pageNum) {
  if (pageNum < 1) pageNum = 1;
  if (pageNum > 604) pageNum = 604;
  state.currentPage = pageNum;
  localStorage.setItem('mushaf_page', pageNum);

  const items = state.pagesMap[pageNum] || [];
  const container = $('ayahs-container');
  if (!items.length) return;

  $('page-number-badge').textContent = pageNum;
  $('page-meta-title').textContent = `${items[0].surahName} • الجزء ${items[0].juz}`;

  let html = '';
  items.forEach((item) => {
    if (item.ayahNum === 1) {
      html += `<div class="surah-banner">${item.surahName}</div>`;
      if (item.surahNum !== 1 && item.surahNum !== 9) {
        html += `<div class="basmala">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>`;
      }
    }
    let cleanText = item.text;
    if (item.ayahNum === 1 && item.surahNum !== 1 && item.surahNum !== 9) {
      cleanText = cleanText.replace(/^بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ\s*/, '');
    }
    const selClass = isAyahSelected(item.surahNum, item.ayahNum) ? 'selected' : '';
    const playClass = (state.activeAyah && state.activeAyah.s === item.surahNum && state.activeAyah.a === item.ayahNum) ? 'playing' : '';
    html += `<span class="ayah-span ${selClass} ${playClass}" data-s="${item.surahNum}" data-a="${item.ayahNum}" data-sname="${item.surahName}">` +
            `<span class="ayah-text-body">${cleanText}</span>` +
            `<span class="ayah-num">﴿${item.ayahNum}﴾</span></span> `;
  });

  container.innerHTML = html;
  $('mushaf-viewport').scrollTop = 0;
  bindAyahClicks();
}

function bindAyahClicks() {
  document.querySelectorAll('.ayah-span').forEach((el) => {
    el.onclick = (e) => {
      e.stopPropagation();
      const s = Number(el.dataset.s);
      const a = Number(el.dataset.a);
      const sname = el.dataset.sname;

      if (state.blindMode) {
        el.classList.toggle('revealed');
        return;
      }

      if (!state.selStart) {
        state.selStart = { s, a, sname };
        state.selEnd = { s, a, sname };
      } else {
        state.selEnd = { s, a, sname };
      }
      updateSelectionBar();
      refreshSelectionHighlights();
    };
  });
}

function refreshSelectionHighlights() {
  document.querySelectorAll('.ayah-span').forEach((el) => {
    const s = Number(el.dataset.s);
    const a = Number(el.dataset.a);
    el.classList.toggle('selected', isAyahSelected(s, a));
  });
}

function updateSelectionBar() {
  if (!state.selStart) {
    $('ayah-action-bar').classList.add('hidden');
    return;
  }
  $('ayah-action-bar').classList.remove('hidden');
  const s1 = state.selStart;
  const s2 = state.selEnd || s1;
  const minA = Math.min(s1.a, s2.a);
  const maxA = Math.max(s1.a, s2.a);
  $('range-from-input').value = minA;
  $('range-to-input').value = maxA;

  if (s1.s === s2.s && s1.a === s2.a) {
    $('selected-range-label').textContent = `محدد: ${s1.sname} (${s1.a})`;
  } else {
    $('selected-range-label').textContent = `${s1.sname} (${s1.a}) ⬅ ${s2.sname} (${s2.a})`;
  }
}

// تطبيق التحديد الرقمي المباشر (مثلاً من 1 إلى 100 أو 200)
$('apply-num-range-btn').onclick = () => {
  const items = state.pagesMap[state.currentPage] || [];
  const targetSurahNum = state.selStart ? state.selStart.s : (items[0] ? items[0].surahNum : 1);
  const surahObj = state.surahsList.find((x) => x.number === targetSurahNum);
  if (!surahObj) return;

  let fromA = Math.max(1, Number($('range-from-input').value) || 1);
  let toA = Math.min(surahObj.ayahs.length, Number($('range-to-input').value) || surahObj.ayahs.length);
  if (fromA > toA) [fromA, toA] = [toA, fromA];

  state.selStart = { s: surahObj.number, a: fromA, sname: surahObj.name };
  state.selEnd = { s: surahObj.number, a: toA, sname: surahObj.name };
  updateSelectionBar();
  refreshSelectionHighlights();
  showToast(`تم تحديد ${surahObj.name} من آية ${fromA} إلى ${toA}`);
};

$('select-whole-surah-btn').onclick = () => {
  if (!state.selStart) return;
  const surahObj = state.surahsList.find((x) => x.number === state.selStart.s);
  if (!surahObj) return;
  state.selStart = { s: surahObj.number, a: 1, sname: surahObj.name };
  state.selEnd = { s: surahObj.number, a: surahObj.ayahs.length, sname: surahObj.name };
  updateSelectionBar();
  refreshSelectionHighlights();
  showToast(`تم تحديد ${surahObj.name} بالكامل (${surahObj.ayahs.length} آية)`);
};

$('extend-to-page-end-btn').onclick = () => {
  const items = state.pagesMap[state.currentPage] || [];
  if (!items.length) return;
  const last = items[items.length - 1];
  if (!state.selStart) {
    const first = items[0];
    state.selStart = { s: first.surahNum, a: first.ayahNum, sname: first.surahName };
  }
  state.selEnd = { s: last.surahNum, a: last.ayahNum, sname: last.surahName };
  updateSelectionBar();
  refreshSelectionHighlights();
  showToast('تم تمديد التحديد لنهاية الصفحة');
};

$('act-clear-sel').onclick = () => {
  state.selStart = null;
  state.selEnd = null;
  updateSelectionBar();
  refreshSelectionHighlights();
};

// الضغطة الطويلة لوضع القراءة
let pressTimer = null;
const viewport = $('mushaf-viewport');
viewport.addEventListener('touchstart', () => {
  pressTimer = setTimeout(() => {
    document.body.classList.toggle('focus-mode');
    showToast(document.body.classList.contains('focus-mode') ? 'وضع القراءة (اضغط مطولاً للرجوع)' : 'تم إظهار الأشرطة');
  }, 550);
}, { passive: true });
viewport.addEventListener('touchend', () => clearTimeout(pressTimer));
viewport.addEventListener('touchmove', () => clearTimeout(pressTimer));
$('toggle-focus-btn').onclick = () => document.body.classList.toggle('focus-mode');

let touchStartX = 0;
viewport.addEventListener('touchstart', (e) => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
viewport.addEventListener('touchend', (e) => {
  const dx = e.changedTouches[0].screenX - touchStartX;
  if (Math.abs(dx) > 55) {
    if (dx > 0) renderPage(state.currentPage + 1);
    else renderPage(state.currentPage - 1);
  }
});

$('next-page-btn').onclick = () => renderPage(state.currentPage + 1);
$('prev-page-btn').onclick = () => renderPage(state.currentPage - 1);

// محرك التلاوة بالتظليل الأخضر المتحرك (آيات الصفحة | سورة كاملة | القرآن كامل)
function initReciters() {
  const sel = $('reciter-select');
  RECITERS.forEach((r, idx) => {
    const opt = document.createElement('option');
    opt.value = idx;
    opt.textContent = `الشيخ ${r.name}`;
    sel.appendChild(opt);
  });
  sel.value = state.reciterIdx;
  sel.onchange = () => {
    state.reciterIdx = Number(sel.value);
    localStorage.setItem('mushaf_reciter', state.reciterIdx);
    if (state.isPlaying) playQueueItem();
  };
}

function pad3(n) { return String(n).padStart(3, '0'); }

function buildQueueForPlayback(forceSelection = false) {
  const queue = [];
  const mode = PLAY_MODES[state.playModeIdx].key;

  // 1. إذا ضغط "تلاوة المحدد" أو يوجد تحديد نشط في وضع آيات
  if (forceSelection || (state.selStart && mode === 'page')) {
    const k1 = ayahKey(state.selStart.s, state.selStart.a);
    const k2 = state.selEnd ? ayahKey(state.selEnd.s, state.selEnd.a) : k1;
    const minK = Math.min(k1, k2);
    const maxK = Math.max(k1, k2);
    state.surahsList.forEach((s) => {
      s.ayahs.forEach((a) => {
        const k = ayahKey(s.number, a.numberInSurah);
        if (k >= minK && k <= maxK) queue.push({ s: s.number, a: a.numberInSurah, page: a.page });
      });
    });
    return queue;
  }

  const pageItems = state.pagesMap[state.currentPage] || [];
  const startS = state.selStart ? state.selStart.s : (pageItems[0] ? pageItems[0].surahNum : 1);
  const startA = state.selStart ? state.selStart.a : (pageItems[0] ? pageItems[0].ayahNum : 1);

  if (mode === 'surah') {
    // السورة كاملة بالتظليل الأخضر من أولها (أو من الآية المحددة) لآخرها
    const surahObj = state.surahsList.find((x) => x.number === startS);
    if (surahObj) {
      surahObj.ayahs.forEach((a) => {
        if (!state.selStart || a.numberInSurah >= startA) {
          queue.push({ s: surahObj.number, a: a.numberInSurah, page: a.page });
        }
      });
    }
    return queue;
  }

  if (mode === 'quran') {
    // القرآن كامل بالتظليل الأخضر المتحرك من مكانك الحالي وحتى سورة الناس
    const startKey = ayahKey(startS, startA);
    state.surahsList.forEach((s) => {
      s.ayahs.forEach((a) => {
        if (ayahKey(s.number, a.numberInSurah) >= startKey) {
          queue.push({ s: s.number, a: a.numberInSurah, page: a.page });
        }
      });
    });
    return queue;
  }

  // الوضع الافتراضي: آيات الصفحة الحالية
  pageItems.forEach((it) => queue.push({ s: it.surahNum, a: it.ayahNum, page: it.page }));
  return queue;
}

function startPlayback(forceSelection = false) {
  state.playQueue = buildQueueForPlayback(forceSelection);
  state.queueIdx = 0;
  state.currentRepeat = 0;
  playQueueItem();
}

function playQueueItem() {
  if (state.queueIdx >= state.playQueue.length) {
    state.isPlaying = false;
    state.activeAyah = null;
    $('play-pause-btn').textContent = '▶';
    document.querySelectorAll('.ayah-span.playing').forEach((e) => e.classList.remove('playing'));
    return;
  }

  const item = state.playQueue[state.queueIdx];
  state.activeAyah = { s: item.s, a: item.a };

  if (item.page !== state.currentPage) {
    renderPage(item.page);
  }

  document.querySelectorAll('.ayah-span.playing').forEach((e) => e.classList.remove('playing'));
  const targetEl = document.querySelector(`.ayah-span[data-s="${item.s}"][data-a="${item.a}"]`);
  if (targetEl) {
    targetEl.classList.add('playing');
    // تمرير ناعم يخلي الآية المظللة بالأخضر دايماً قدام عينك
    targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  const reciter = RECITERS[state.reciterIdx];
  audio.src = `https://everyayah.com/data/${reciter.id}/${pad3(item.s)}${pad3(item.a)}.mp3`;
  audio.play().then(() => {
    state.isPlaying = true;
    $('play-pause-btn').textContent = '⏸';
    // تحميل مسبق للآية التالية في الخلفية لانتقال فوري بدون صمت
    const nextItem = state.playQueue[state.queueIdx + 1];
    if (nextItem) {
      preloadAudio.src = `https://everyayah.com/data/${reciter.id}/${pad3(nextItem.s)}${pad3(nextItem.a)}.mp3`;
    }
  }).catch(() => showToast('جارٍ تحميل الصوت...'));
}

audio.onended = () => {
  state.currentRepeat++;
  if (state.currentRepeat < state.repeatCount) {
    playQueueItem();
  } else {
    state.currentRepeat = 0;
    state.queueIdx++;
    playQueueItem();
  }
};

$('play-pause-btn').onclick = () => {
  if (state.isPlaying) {
    audio.pause();
    state.isPlaying = false;
    $('play-pause-btn').textContent = '▶';
  } else {
    startPlayback(false);
  }
};
$('act-play-range').onclick = () => startPlayback(true);

$('mode-toggle-btn').onclick = () => {
  state.playModeIdx = (state.playModeIdx + 1) % PLAY_MODES.length;
  const currentMode = PLAY_MODES[state.playModeIdx];
  const btn = $('mode-toggle-btn');
  btn.textContent = currentMode.label;
  btn.classList.toggle('quran-all', currentMode.key === 'quran');
  showToast(`نطاق التلاوة: ${currentMode.label}`);
  if (state.isPlaying) startPlayback(false);
};

$('repeat-btn').onclick = () => {
  const steps = [1, 3, 5, 10];
  const next = steps[(steps.indexOf(state.repeatCount) + 1) % steps.length];
  state.repeatCount = next;
  $('repeat-btn').textContent = `🔁 ${next}`;
};

// الفهرس الأفقي
$('open-index-btn').onclick = () => $('index-modal').classList.remove('hidden');
$('close-index-btn').onclick = () => $('index-modal').classList.add('hidden');

document.querySelectorAll('.h-tab').forEach((btn) => {
  btn.onclick = () => {
    document.querySelectorAll('.h-tab').forEach((b) => b.classList.remove('active'));
    document.querySelectorAll('.tab-pane').forEach((p) => p.classList.add('hidden'));
    btn.classList.add('active');
    $(btn.dataset.tab).classList.remove('hidden');
  };
});

function renderSurahIndex(filter = '') {
  const list = $('surahs-list');
  list.innerHTML = '';
  state.surahsList
    .filter((s) => s.name.includes(filter))
    .forEach((s) => {
      const startPage = s.ayahs[0].page;
      const typeAr = s.revelationType === 'Meccan' ? 'مكية' : 'مدنية';
      const div = document.createElement('div');
      div.className = 'list-item';
      div.innerHTML = `<div><strong>${s.number}. ${s.name}</strong> <small>(${typeAr} • ${s.ayahs.length} آية)</small></div><span>ص ${startPage}</span>`;
      div.onclick = () => {
        renderPage(startPage);
        $('index-modal').classList.add('hidden');
      };
      list.appendChild(div);
    });
}
$('surah-search').oninput = (e) => renderSurahIndex(e.target.value.trim());

function renderJuzIndex() {
  const container = $('juz-list');
  container.innerHTML = '';
  for (let j = 1; j <= 30; j++) {
    const qItems = state.quartersList.filter((q) => q.juz === j);
    const card = document.createElement('div');
    card.className = 'juz-card';
    let qHtml = '<div class="quarters-grid">';
    qItems.forEach((q) => {
      const hizb = Math.ceil(q.quarterNum / 4);
      const rub = ((q.quarterNum - 1) % 4) + 1;
      qHtml += `<button class="q-btn" data-page="${q.page}">حزب ${hizb}<br>ربع ${rub} (ص ${q.page})</button>`;
    });
    qHtml += '</div>';
    card.innerHTML = `<div class="juz-title">الجزء ${j}</div>${qHtml}`;
    container.appendChild(card);
  }
  container.querySelectorAll('.q-btn').forEach((btn) => {
    btn.onclick = () => {
      renderPage(Number(btn.dataset.page));
      $('index-modal').classList.add('hidden');
    };
  });
}

$('act-bookmark').onclick = () => {
  if (!state.selStart) return;
  state.bookmarks.unshift({
    s: state.selStart.s,
    a: state.selStart.a,
    sname: state.selStart.sname,
    page: state.currentPage
  });
  localStorage.setItem('mushaf_bookmarks', JSON.stringify(state.bookmarks));
  renderBookmarks();
  showToast('تم حفظ الآية في المراجعات 🔖');
};

function renderBookmarks() {
  const list = $('bookmarks-list');
  if (!state.bookmarks.length) {
    list.innerHTML = '<p style="padding:12px;color:#777;">لا توجد آيات محفوظة بعد. المس أي آية واضغط "حفظ".</p>';
    return;
  }
  list.innerHTML = '';
  state.bookmarks.forEach((b) => {
    const div = document.createElement('div');
    div.className = 'list-item';
    div.innerHTML = `<span>🔖 ${b.sname} - آية ${b.a} (صفحة ${b.page})</span><button class="creamy-btn">انتقال</button>`;
    div.onclick = () => {
      renderPage(b.page);
      $('index-modal').classList.add('hidden');
    };
    list.appendChild(div);
  });
}

function updateKhatmaUI() {
  const pct = ((state.khatmaPage / 604) * 100).toFixed(1);
  $('khatma-bar').style.width = `${pct}%`;
  $('khatma-stats').textContent = `وصلت إلى الصفحة ${state.khatmaPage} من 604 (${pct}%)`;
}
$('mark-khatma-page-btn').onclick = () => {
  state.khatmaPage = state.currentPage;
  localStorage.setItem('mushaf_khatma', state.khatmaPage);
  updateKhatmaUI();
  showToast('تم تحديث ورد الختمة بنجاح 🏆');
};

$('blind-mode-btn').onclick = () => {
  state.blindMode = !state.blindMode;
  document.body.classList.toggle('blind-mode', state.blindMode);
  $('blind-mode-btn').classList.toggle('active', state.blindMode);
  showToast(state.blindMode ? 'تم تفعيل التسميع الغيبي: المس الآية لإظهارها' : 'تم إظهار الآيات');
};

$('act-copy').onclick = () => {
  const q = buildQueueForPlayback(true);
  const texts = q.map((item) => {
    const sObj = state.surahsList.find((x) => x.number === item.s);
    const aObj = sObj ? sObj.ayahs.find((y) => y.numberInSurah === item.a) : null;
    return aObj ? `${aObj.text} (${item.a})` : '';
  }).join(' ');
  navigator.clipboard.writeText(texts).then(() => showToast('تم نسخ الآيات المحددة 📋'));
};

$('act-tafsir').onclick = async () => {
  if (!state.selStart) return;
  $('tafsir-modal').classList.remove('hidden');
  $('tafsir-title').textContent = `التفسير الميسر • ${state.selStart.sname} (${state.selStart.a})`;
  $('tafsir-body').textContent = 'جاري جلب التفسير...';
  try {
    const res = await fetch(`https://api.alquran.cloud/v1/ayah/${state.selStart.s}:${state.selStart.a}/ar.muyassar`);
    const data = await res.json();
    $('tafsir-body').textContent = data.data.text;
  } catch (e) {
    $('tafsir-body').textContent = 'تعذر تحميل التفسير، تحقق من الإنترنت.';
  }
};
$('close-tafsir-btn').onclick = () => $('tafsir-modal').classList.add('hidden');

$('mic-tasmee-btn').onclick = () => $('speech-modal').classList.remove('hidden');
$('open-smart-mic-btn').onclick = () => { $('index-modal').classList.add('hidden'); $('speech-modal').classList.remove('hidden'); };
$('open-voice-rec-btn').onclick = () => { $('index-modal').classList.add('hidden'); $('speech-modal').classList.remove('hidden'); };
$('close-speech-modal').onclick = () => $('speech-modal').classList.add('hidden');

$('start-speech-btn').onclick = () => {
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRec) { showToast('المتصفح لا يدعم التعرف الصوتي'); return; }
  const rec = new SpeechRec();
  rec.lang = 'ar-SA';
  $('speech-transcript').textContent = '🎙️ جاري الاستماع... تفضل بالقراءة';
  rec.onresult = (e) => {
    $('speech-transcript').textContent = e.results[0][0].transcript;
    $('speech-result').textContent = '✅ أحسنت! تم التقاط تلاوتك';
  };
  rec.start();
};

$('settings-modal-btn').onclick = () => $('settings-modal').classList.remove('hidden');
$('close-settings-btn').onclick = () => $('settings-modal').classList.add('hidden');
$('font-inc').onclick = () => {
  state.fontSize = Math.min(2.3, state.fontSize + 0.12);
  document.documentElement.style.setProperty('--mushaf-font-size', `${state.fontSize}rem`);
  localStorage.setItem('mushaf_font', state.fontSize);
};
$('font-dec').onclick = () => {
  state.fontSize = Math.max(1.0, state.fontSize - 0.12);
  document.documentElement.style.setProperty('--mushaf-font-size', `${state.fontSize}rem`);
  localStorage.setItem('mushaf_font', state.fontSize);
};
document.querySelectorAll('.theme-opt').forEach((btn) => {
  btn.onclick = () => {
    document.body.className = btn.dataset.theme;
    localStorage.setItem('mushaf_theme', btn.dataset.theme);
  };
});

document.documentElement.style.setProperty('--mushaf-font-size', `${state.fontSize}rem`);
document.body.className = state.theme;
initReciters();
initQuranData();