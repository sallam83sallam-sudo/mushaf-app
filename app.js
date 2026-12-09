/* =========================================================
   المصحف المعلم والمسمّع - الإصدار الاحترافي المتكامل (v5)
   ========================================================= */

// 1. قائمة القراء الـ 13 بروابط مباشرة موثوقة (EveryAyah للآيات + MP3Quran للمتصل)
const RECITERS = [
  {
    id: 'fares',
    name: 'فارس عباد',
    riwaya: 'حفص عن عاصم',
    ayahBase: 'https://everyayah.com/data/Fares_Abbad_64kbps',
    surahBase: 'https://server8.mp3quran.net/frs_a'
  },
  {
    id: 'dosari',
    name: 'ياسر الدوسري',
    riwaya: 'حفص عن عاصم',
    ayahBase: 'https://everyayah.com/data/Yasser_Ad-Dussary_128kbps',
    surahBase: 'https://server11.mp3quran.net/yasser'
  },
  {
    id: 'shuraim',
    name: 'سعود الشريم',
    riwaya: 'حفص عن عاصم',
    ayahBase: 'https://everyayah.com/data/Saood_ash-Shuraym_128kbps',
    surahBase: 'https://server7.mp3quran.net/shur'
  },
  {
    id: 'sudais',
    name: 'عبد الرحمن السديس',
    riwaya: 'حفص عن عاصم',
    ayahBase: 'https://everyayah.com/data/Abdurrahmaan_As-Sudais_192kbps',
    surahBase: 'https://server11.mp3quran.net/sds'
  },
  {
    id: 'ghamdi',
    name: 'سعد الغامدي',
    riwaya: 'حفص عن عاصم',
    ayahBase: 'https://everyayah.com/data/Ghamadi_40kbps',
    surahBase: 'https://server7.mp3quran.net/s_gmd'
  },
  {
    id: 'husary',
    name: 'محمود خليل الحصري',
    riwaya: 'حفص - المصحف المرتل',
    ayahBase: 'https://everyayah.com/data/Husary_128kbps',
    surahBase: 'https://server13.mp3quran.net/husr'
  },
  {
    id: 'husary_muallim',
    name: 'الحصري (المصحف المعلم)',
    riwaya: 'حفص - معلم',
    ayahBase: 'https://everyayah.com/data/Husary_Muallim_128kbps',
    surahBase: 'https://server13.mp3quran.net/husr'
  },
  {
    id: 'minshawi',
    name: 'محمد صديق المنشاوي',
    riwaya: 'حفص عن عاصم',
    ayahBase: 'https://everyayah.com/data/Minshawy_Murattal_128kbps',
    surahBase: 'https://server10.mp3quran.net/minsh'
  },
  {
    id: 'abdulbasit',
    name: 'عبد الباسط عبد الصمد',
    riwaya: 'حفص عن عاصم',
    ayahBase: 'https://everyayah.com/data/Abdul_Basit_Murattal_192kbps',
    surahBase: 'https://server7.mp3quran.net/basit'
  },
  {
    id: 'afasy',
    name: 'مشاري راشد العفاسي',
    riwaya: 'حفص عن عاصم',
    ayahBase: 'https://everyayah.com/data/Alafasy_128kbps',
    surahBase: 'https://server8.mp3quran.net/afs'
  },
  {
    id: 'muaiqly',
    name: 'ماهر المعيقلي',
    riwaya: 'حفص عن عاصم',
    ayahBase: 'https://everyayah.com/data/MaherAlMuaiqly128kbps',
    surahBase: 'https://server12.mp3quran.net/maher'
  },
  {
    id: 'hudhaify',
    name: 'علي بن عبد الرحمن الحذيفي',
    riwaya: 'حفص عن عاصم',
    ayahBase: 'https://everyayah.com/data/Hudhaify_128kbps',
    surahBase: 'https://server9.mp3quran.net/hthfi'
  },
  {
    id: 'shatri',
    name: 'أبو بكر الشاطري',
    riwaya: 'حفص عن عاصم',
    ayahBase: 'https://everyayah.com/data/Abu_Bakr_Ash-Shaatree_128kbps',
    surahBase: 'https://server11.mp3quran.net/shatri'
  }
];

// توليد صورة SVG احترافية باسم القارئ
function getReciterAvatar(name) {
  const initials = name.split(' ').slice(0, 2).map(w => w[0]).join(' ');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#2d3b2d"/><stop offset="100%" stop-color="#673ab7"/></linearGradient></defs>
    <circle cx="40" cy="40" r="40" fill="url(#g)"/>
    <text x="40" y="47" text-anchor="middle" fill="#f3e5ab" font-family="Cairo,sans-serif" font-size="24" font-weight="bold">${initials}</text>
  </svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

// حالة التطبيق المحفوظة
const state = {
  currentPage: parseInt(localStorage.getItem('mushaf_page')) || 1,
  reciterId: localStorage.getItem('mushaf_reciter') || 'fares',
  reciterMode: localStorage.getItem('mushaf_rmode') || 'ayah', // 'continuous' | 'ayah'
  bookmark: JSON.parse(localStorage.getItem('mushaf_bookmark') || 'null'),
  notes: JSON.parse(localStorage.getItem('mushaf_notes') || '{}'),
  downloadedSurahs: JSON.parse(localStorage.getItem('mushaf_downloads') || '{}'),
  fontScale: parseFloat(localStorage.getItem('mushaf_font_scale')) || 1,
  tajweedEnabled: localStorage.getItem('mushaf_tajweed') !== 'false',
  darkMode: localStorage.getItem('mushaf_dark') === 'true',
  memorizeMode: false,
  playbackRate: 1.0,
  gapSeconds: 0,
  repeatAyahCount: 0,
  currentAyahRepeatDone: 0,
  isPlaying: false,
  playlist: [],
  playlistIndex: 0,
  customLoop: false,
  selectedAyah: null,
  pageAyahs: [],
  surahsMeta: [],
  pillVisible: true
};

// مشغل الصوت المزدوج لمنع السكتات (Double-Buffer Audio)
const audioA = new Audio();
const audioB = new Audio();
let activeAudio = audioA;
let preloadAudio = audioB;

// أدوات مساعدة
const $ = id => document.getElementById(id);
function showToast(msg) {
  const t = $('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), 2500);
}
function pad3(num) {
  return String(num).padStart(3, '0');
}
function toArabicDigits(num) {
  return String(num).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
}
function getCurrentReciter() {
  return RECITERS.find(r => r.id === state.reciterId) || RECITERS[0];
}

// تهيئة الإعدادات المحفوظة
function applySavedPreferences() {
  document.documentElement.style.setProperty('--font-scale', state.fontScale);
  $('font-size-label').textContent = Math.round(state.fontScale * 100) + '%';
  document.body.classList.toggle('dark-mode', state.darkMode);
  $('toggle-dark-mode').checked = state.darkMode;
  document.body.classList.toggle('tajweed-enabled', state.tajweedEnabled);
  $('toggle-tajweed').checked = state.tajweedEnabled;
  updateReciterUI();
}

function updateReciterUI() {
  const rec = getCurrentReciter();
  const avatar = getReciterAvatar(rec.name);
  const modeLabel = state.reciterMode === 'continuous' ? 'متصل' : 'آيات';
  $('pill-reciter-name').textContent = `${rec.name} (${modeLabel})`;
  $('pill-reciter-img').src = avatar;
  $('pill-reciter-img-exp').src = avatar;
  $('sheet-reciter-title').textContent = `${rec.name} (حفص - ${modeLabel})`;
  $('sheet-reciter-mode').textContent = rec.riwaya;
  $('sheet-reciter-avatar').src = avatar;
}

// جلب بيانات السور الـ 114 مرة واحدة للفهرس والمقاطع المخصصة
async function loadSurahsMeta() {
  try {
    const res = await fetch('https://api.alquran.cloud/v1/surah');
    const json = await res.json();
    if (json.code === 200) {
      state.surahsMeta = json.data;
      populateCustomRangeSelectors();
    }
  } catch (e) {
    console.warn('تعذر جلب قائمة السور من الشبكة');
  }
}

// تحليل وتلوين أحكام التجويد من نص API التجويد بدون أي أكواد ظاهرة
function parseTajweedText(rawText) {
  // إزالة أي وسوم غير معروفة وتحويل وسوم التجويد القياسية إلى ألوان نظيفة
  const map = {
    'h': 'tj-silent',
    's': 'tj-silent',
    'l': 'tj-silent',
    'n': 'tj-ghunnah',
    'p': 'tj-madd-wajib',
    'm': 'tj-madd-lazim',
    'q': 'tj-qalqalah',
    'o': 'tj-madd-arid',
    'c': 'tj-ghunnah',
    'f': 'tj-ghunnah',
    'w': 'tj-ghunnah',
    'i': 'tj-ghunnah',
    'a': 'tj-ghunnah',
    'u': 'tj-ghunnah',
    'g': 'tj-ghunnah'
  };

  // تنسيق [rule:id[text]] أو [rule[text]]
  let cleaned = rawText.replace(/\[([a-z])(?::\d+)?\[([^\]]+)\]/g, (_, code, chars) => {
    const cls = map[code] || '';
    return cls ? `<span class="${cls}">${chars}</span>` : chars;
  });

  // تنظيف أي أقواس متبقية إن وجدت
  cleaned = cleaned.replace(/\[[^\]]*\]/g, '');
  return cleaned;
}

// تحميل وعرض صفحة المصحف (1 إلى 604)
async function loadPage(pageNumber) {
  if (pageNumber < 1) pageNumber = 1;
  if (pageNumber > 604) pageNumber = 604;
  state.currentPage = pageNumber;
  localStorage.setItem('mushaf_page', pageNumber);

  const container = $('page-container');
  container.className = 'mushaf-page' + (pageNumber <= 2 ? ' ornate-opening' : '');
  if (state.memorizeMode) container.classList.add('memorize-hidden');

  try {
    // جلب الصفحة بنص التجويد + النص العثماني
    const res = await fetch(`https://api.alquran.cloud/v1/page/${pageNumber}/quran-tajweed`);
    const data = await res.json();
    if (data.code !== 200) throw new Error('API error');

    const ayahs = data.data.ayahs;
    state.pageAyahs = ayahs;

    const firstAyah = ayahs[0];
    const surahName = firstAyah.surah.name;
    const juzNum = firstAyah.juz;
    const hizbNum = Math.ceil(firstAyah.hizbQuarter / 4);

    // تحديث التذييل وشريط لوحة التحكم
    $('footer-surah').textContent = surahName;
    $('footer-page').textContent = pageNumber;
    $('footer-juz').textContent = `جزء ${juzNum}`;
    $('sheet-surah').textContent = surahName;
    $('sheet-page').textContent = pageNumber;
    $('sheet-juz-hizb').textContent = `جزء ${juzNum} ، حزب ${hizbNum}`;

    // إظهار العلامة المرجعية إذا كانت الصفحة محفوظة
    const isBookmarked = state.bookmark && state.bookmark.page === pageNumber;
    $('top-bookmark-ribbon').classList.toggle('hidden', !isBookmarked);

    // بناء محتوى الصفحة
    let html = '';
    let currentSurahNum = null;

    ayahs.forEach(ayah => {
      if (ayah.surah.number !== currentSurahNum) {
        currentSurahNum = ayah.surah.number;
        if (ayah.numberInSurah === 1) {
          html += `<div class="surah-banner">${ayah.surah.name}</div>`;
          if (currentSurahNum !== 1 && currentSurahNum !== 9) {
            html += `<div class="basmalah-line">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</div>`;
          }
        }
      }

      let textHtml = parseTajweedText(ayah.text);
      // إزالة البسملة المدمجة في أول آية لغير الفاتحة
      if (ayah.numberInSurah === 1 && currentSurahNum !== 1 && currentSurahNum !== 9) {
        textHtml = textHtml.replace(/^بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ\s*/, '');
      }

      const key = `${ayah.surah.number}:${ayah.numberInSurah}`;
      html += `<span class="ayah-span" data-key="${key}" data-surah="${ayah.surah.number}" data-ayah="${ayah.numberInSurah}" data-surah-name="${ayah.surah.name}">` +
              `<span class="ayah-word">${textHtml}</span>` +
              `<span class="ayah-end-badge">${toArabicDigits(ayah.numberInSurah)}</span>` +
              `</span> `;
    });

    container.innerHTML = `<div class="quran-text-block">${html}</div>`;
    attachAyahInteractions();

  } catch (err) {
    container.innerHTML = `<div class="loading-spinner">تعذر تحميل الصفحة ${pageNumber}. تأكد من الاتصال بالإنترنت.</div>`;
  }
}

// التفاعل عند لمس الآيات (تحديد + إظهار القائمة الدائرية أو كشف الآية في وضع التسميع)
function attachAyahInteractions() {
  document.querySelectorAll('.ayah-span').forEach(span => {
    span.addEventListener('click', e => {
      e.stopPropagation();
      if (state.memorizeMode && !span.classList.contains('revealed')) {
        span.classList.add('revealed');
        return;
      }
      document.querySelectorAll('.ayah-span').forEach(s => s.classList.remove('selected-ayah'));
      span.classList.add('selected-ayah');
      state.selectedAyah = {
        key: span.dataset.key,
        surah: parseInt(span.dataset.surah),
        ayah: parseInt(span.dataset.ayah),
        surahName: span.dataset.surahName,
        text: span.querySelector('.ayah-word').textContent
      };
      $('radial-overlay').classList.remove('hidden');
    });
  });
}

// =========================================================
// محرك الصوت الاحترافي (متصل للسور + آيات بدون سكتات)
// =========================================================

function getAyahAudioUrl(reciter, surahNum, ayahNum) {
  return `${reciter.ayahBase}/${pad3(surahNum)}${pad3(ayahNum)}.mp3`;
}

function getSurahAudioUrl(reciter, surahNum) {
  return `${reciter.surahBase}/${pad3(surahNum)}.mp3`;
}

function buildPlaylistFromAyahs(ayahObjects) {
  const rec = getCurrentReciter();
  return ayahObjects.map(a => ({
    surah: a.surah.number || a.surah,
    ayah: a.numberInSurah || a.ayah,
    page: a.page || state.currentPage,
    url: getAyahAudioUrl(rec, a.surah.number || a.surah, a.numberInSurah || a.ayah)
  }));
}

async function startPlayback(items, loop = false) {
  if (!items || !items.length) return;
  state.playlist = items;
  state.playlistIndex = 0;
  state.customLoop = loop;
  state.currentAyahRepeatDone = 0;
  state.isPlaying = true;
  updatePlayUI(true);
  playIndex(0);
}

function playIndex(idx) {
  if (idx >= state.playlist.length) {
    if (state.customLoop) {
      idx = 0;
      state.playlistIndex = 0;
    } else {
      stopPlayback();
      return;
    }
  }

  const item = state.playlist[idx];
  state.playlistIndex = idx;

  // تظليل الآية الحالية إن كانت في نفس الصفحة
  highlightPlayingAyah(item.surah, item.ayah);

  activeAudio.src = item.url;
  activeAudio.playbackRate = state.playbackRate;
  activeAudio.play().catch(() => {
    showToast('جاري محاولة الاتصال بسيرفر الصوت...');
  });

  // تحميل مسبق للآية التالية لمنع أي سكتة
  const nextItem = state.playlist[idx + 1] || (state.customLoop ? state.playlist[0] : null);
  if (nextItem) {
    preloadAudio.src = nextItem.url;
    preloadAudio.load();
  }

  activeAudio.onended = () => {
    if (state.repeatAyahCount > 0 && state.currentAyahRepeatDone < state.repeatAyahCount) {
      state.currentAyahRepeatDone++;
      setTimeout(() => playIndex(idx), state.gapSeconds * 1000);
      return;
    }
    state.currentAyahRepeatDone = 0;
    setTimeout(() => playIndex(idx + 1), state.gapSeconds * 1000);
  };
}

function highlightPlayingAyah(surah, ayah) {
  document.querySelectorAll('.ayah-span').forEach(s => s.classList.remove('active-ayah'));
  if (!ayah) return;
  const el = document.querySelector(`.ayah-span[data-key="${surah}:${ayah}"]`);
  if (el) {
    el.classList.add('active-ayah');
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

function stopPlayback() {
  state.isPlaying = false;
  activeAudio.pause();
  activeAudio.currentTime = 0;
  document.querySelectorAll('.ayah-span').forEach(s => s.classList.remove('active-ayah'));
  updatePlayUI(false);
}

function togglePauseResume() {
  if (!state.isPlaying) {
    playCurrentPage();
    return;
  }
  if (activeAudio.paused) {
    activeAudio.play();
    $('pill-pause-btn').textContent = '⏸';
  } else {
    activeAudio.pause();
    $('pill-pause-btn').textContent = '▶';
  }
}

function updatePlayUI(playing) {
  $('pill-compact').classList.toggle('hidden', playing);
  $('pill-expanded').classList.toggle('hidden', !playing);
  $('pill-pause-btn').textContent = '⏸';
}

function playCurrentPage() {
  const rec = getCurrentReciter();
  if (state.reciterMode === 'continuous' && state.pageAyahs.length) {
    const surahNum = state.pageAyahs[0].surah.number;
    startPlayback([{ surah: surahNum, ayah: null, url: getSurahAudioUrl(rec, surahNum) }]);
    showToast(`تلاوة متصلة: ${state.pageAyahs[0].surah.name}`);
  } else {
    startPlayback(buildPlaylistFromAyahs(state.pageAyahs));
  }
}

// =========================================================
// التقليب الأفقي للصفحات باللمس والماوس (RTL Swipe)
// =========================================================
let touchStartX = 0;
$('mushaf-viewport').addEventListener('touchstart', e => {
  touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

$('mushaf-viewport').addEventListener('touchend', e => {
  const diffX = e.changedTouches[0].screenX - touchStartX;
  if (Math.abs(diffX) > 55) {
    // في المصحف العربي RTL: السحب لليمين يفتح الصفحة التالية، ولليسار السابقة
    if (diffX > 0) loadPage(state.currentPage + 1);
    else loadPage(state.currentPage - 1);
  }
}, { passive: true });

// إظهار/إخفاء الكبسولة السفلية بلمسة على الشاشة
$('mushaf-viewport').addEventListener('click', () => {
  state.pillVisible = !state.pillVisible;
  $('floating-pill').classList.toggle('pill-hidden', !state.pillVisible);
});

// =========================================================
// أحداث الكبسولة السفلية ولوحة التحكم (Bottom Sheet)
// =========================================================
$('pill-play-btn').onclick = e => { e.stopPropagation(); playCurrentPage(); };
$('pill-stop-btn').onclick = e => { e.stopPropagation(); stopPlayback(); };
$('pill-pause-btn').onclick = e => { e.stopPropagation(); togglePauseResume(); };
$('pill-prev-btn').onclick = e => { e.stopPropagation(); if (state.playlistIndex > 0) playIndex(state.playlistIndex - 1); };
$('pill-next-btn').onclick = e => { e.stopPropagation(); playIndex(state.playlistIndex + 1); };

function openBottomSheet() {
  $('bottom-sheet').classList.remove('hidden');
  $('sheet-backdrop').classList.remove('hidden');
}
function closeBottomSheet() {
  $('bottom-sheet').classList.add('hidden');
  $('sheet-backdrop').classList.add('hidden');
}
$('pill-settings-btn').onclick = e => { e.stopPropagation(); openBottomSheet(); };
$('pill-settings-btn-exp').onclick = e => { e.stopPropagation(); openBottomSheet(); };
$('pill-reciter-trigger').onclick = e => { e.stopPropagation(); openRecitersModal(); };
$('close-sheet-btn').onclick = closeBottomSheet;
$('sheet-backdrop').onclick = closeBottomSheet;

// التبديل بين تبويبات لوحة التحكم (التلاوة | العرض | المزيد)
document.querySelectorAll('.sheet-tab').forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll('.sheet-tab').forEach(b => b.classList.remove('active'));
    document.querySelectorAll('.sheet-tab-content').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    $(btn.dataset.tab).classList.add('active');
  };
});

// أزرار التحكم داخل تبويب التلاوة
$('ctrl-play').onclick = () => { closeBottomSheet(); playCurrentPage(); };
$('ctrl-stop').onclick = stopPlayback;
$('ctrl-prev').onclick = () => { if (state.playlistIndex > 0) playIndex(state.playlistIndex - 1); };
$('ctrl-next').onclick = () => playIndex(state.playlistIndex + 1);

$('ctrl-pause-gap').onclick = () => {
  const gaps = [0, 1, 2, 3, 5];
  state.gapSeconds = gaps[(gaps.indexOf(state.gapSeconds) + 1) % gaps.length];
  $('gap-val').textContent = `${state.gapSeconds} ث`;
};

$('ctrl-speed').onclick = () => {
  const speeds = [1.0, 1.1, 1.25, 1.5, 0.85];
  state.playbackRate = speeds[(speeds.indexOf(state.playbackRate) + 1) % speeds.length];
  activeAudio.playbackRate = state.playbackRate;
  $('speed-val').textContent = `${state.playbackRate}x`;
};

$('ctrl-repeat-ayah').onclick = () => {
  const reps = [0, 1, 2, 3, 5, 10];
  state.repeatAyahCount = reps[(reps.indexOf(state.repeatAyahCount) + 1) % reps.length];
  $('rep-ayah-val').textContent = state.repeatAyahCount;
};

$('ctrl-repeat-range').onclick = () => {
  closeBottomSheet();
  $('custom-range-modal').classList.remove('hidden');
};

// تسجيل صوت المستخدم والاستماع إليه
let mediaRecorder = null;
let recordedChunks = [];
let recordedAudioUrl = null;

$('btn-record-voice').onclick = async () => {
  const btn = $('btn-record-voice');
  if (mediaRecorder && mediaRecorder.state === 'recording') {
    mediaRecorder.stop();
    btn.classList.remove('recording');
    btn.textContent = '🎙️ تسجيل';
    return;
  }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    recordedChunks = [];
    mediaRecorder = new MediaRecorder(stream);
    mediaRecorder.ondataavailable = e => { if (e.data.size > 0) recordedChunks.push(e.data); };
    mediaRecorder.onstop = () => {
      const blob = new Blob(recordedChunks, { type: 'audio/webm' });
      recordedAudioUrl = URL.createObjectURL(blob);
      $('btn-play-recording').disabled = false;
      showToast('تم حفظ تسجيلك بنجاح');
    };
    mediaRecorder.start();
    btn.classList.add('recording');
    btn.textContent = '⏹ إيقاف التسجيل';
  } catch (e) {
    showToast('يرجى السماح بصلاحية الميكروفون');
  }
};

$('btn-play-recording').onclick = () => {
  if (recordedAudioUrl) {
    const a = new Audio(recordedAudioUrl);
    a.play();
  }
};

// =========================================================
// نافذة اختيار القراء الـ 13 (متصل | آيات)
// =========================================================
function openRecitersModal() {
  renderRecitersList();
  $('reciters-modal').classList.remove('hidden');
}
$('open-reciters-modal').onclick = openRecitersModal;
$('close-reciters-modal').onclick = () => $('reciters-modal').classList.add('hidden');

document.querySelectorAll('.seg-btn').forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll('.seg-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    state.reciterMode = btn.dataset.rmode;
    localStorage.setItem('mushaf_rmode', state.reciterMode);
    updateReciterUI();
    renderRecitersList();
  };
});

$('filter-downloaded-only').onchange = renderRecitersList;

function renderRecitersList() {
  const list = $('reciters-list');
  const onlyDownloaded = $('filter-downloaded-only').checked;
  const modeText = state.reciterMode === 'continuous' ? 'متصل' : 'آيات';

  list.innerHTML = RECITERS.filter(r => {
    const count = (state.downloadedSurahs[r.id] || []).length;
    return !onlyDownloaded || count > 0;
  }).map(r => {
    const count = (state.downloadedSurahs[r.id] || []).length;
    const isSelected = r.id === state.reciterId;
    return `
      <div class="reciter-item-card ${isSelected ? 'selected' : ''}" data-rid="${r.id}">
        <span>⌄</span>
        <div class="reciter-item-details">
          <strong>${r.name} (حفص - ${modeText})</strong>
          <small>تم تحميل ${count} سورة</small>
        </div>
        <img src="${getReciterAvatar(r.name)}" class="reciter-avatar-md" alt="" />
      </div>
    `;
  }).join('');

  list.querySelectorAll('.reciter-item-card').forEach(card => {
    card.onclick = () => {
      state.reciterId = card.dataset.rid;
      localStorage.setItem('mushaf_reciter', state.reciterId);
      updateReciterUI();
      $('reciters-modal').classList.add('hidden');
      showToast(`تم اختيار: ${getCurrentReciter().name}`);
      if (state.isPlaying) playCurrentPage();
    };
  });
}

// =========================================================
// القائمة الدائرية للآية وقائمة "الاستماع إلى؟"
// =========================================================
$('radial-close-btn').onclick = () => $('radial-overlay').classList.add('hidden');
$('radial-overlay').onclick = e => { if (e.target === $('radial-overlay')) $('radial-overlay').classList.add('hidden'); };

document.querySelectorAll('.radial-btn').forEach(btn => {
  btn.onclick = async () => {
    const action = btn.dataset.action;
    const sel = state.selectedAyah;
    $('radial-overlay').classList.add('hidden');
    if (!sel) return;

    if (action === 'play-from') {
      $('scope-ayah-label').textContent = `آية ${sel.ayah}`;
      $('scope-page-label').textContent = `صفحة ${state.currentPage}`;
      $('scope-surah-label').textContent = sel.surahName;
      $('scope-surah-from-label').textContent = `${sel.surahName} من الآية ${sel.ayah}`;
      $('listen-scope-modal').classList.remove('hidden');
    } else if (action === 'bookmark') {
      state.bookmark = { page: state.currentPage, surahName: sel.surahName, ayah: sel.ayah };
      localStorage.setItem('mushaf_bookmark', JSON.stringify(state.bookmark));
      $('top-bookmark-ribbon').classList.remove('hidden');
      showToast(`تم حفظ العلامة المرجعية عند ${sel.surahName} آية ${sel.ayah}`);
    } else if (action === 'copy') {
      navigator.clipboard.writeText(`﴿${sel.text}﴾ [${sel.surahName}: ${sel.ayah}]`);
      showToast('تم نسخ الآية الكريمة');
    } else if (action === 'share') {
      const shareText = `﴿${sel.text}﴾ [${sel.surahName}: ${sel.ayah}]`;
      if (navigator.share) navigator.share({ text: shareText }).catch(() => {});
      else {
        navigator.clipboard.writeText(shareText);
        showToast('تم نسخ الآية للمشاركة');
      }
    } else if (action === 'tafsir') {
      openTafsirModal(sel);
    } else if (action === 'recite') {
      openSpeechModal(sel);
    }
  };
});

// خيارات قائمة "الاستماع إلى؟"
$('close-scope-modal').onclick = () => $('listen-scope-modal').classList.add('hidden');
document.querySelectorAll('.scope-list li').forEach(li => {
  li.onclick = async () => {
    const scope = li.dataset.scope;
    const sel = state.selectedAyah;
    $('listen-scope-modal').classList.add('hidden');
    if (scope === 'custom') {
      $('custom-range-modal').classList.remove('hidden');
      return;
    }
    const rec = getCurrentReciter();
    if (scope === 'ayah' && sel) {
      startPlayback([{ surah: sel.surah, ayah: sel.ayah, url: getAyahAudioUrl(rec, sel.surah, sel.ayah) }]);
    } else if (scope === 'page') {
      playCurrentPage();
    } else if (scope === 'surah' && sel) {
      startPlayback([{ surah: sel.surah, ayah: null, url: getSurahAudioUrl(rec, sel.surah) }]);
    } else if (scope === 'surah-from' && sel) {
      const surahInfo = state.surahsMeta.find(s => s.number === sel.surah);
      const total = surahInfo ? surahInfo.numberOfAyahs : sel.ayah + 10;
      const items = [];
      for (let a = sel.ayah; a <= total; a++) {
        items.push({ surah: sel.surah, ayah: a, url: getAyahAudioUrl(rec, sel.surah, a) });
      }
      startPlayback(items);
    }
  };
});

// =========================================================
// نافذة تكرار المقطع المخصص (Custom Range Loop)
// =========================================================
function populateCustomRangeSelectors() {
  const sStart = $('range-start-surah');
  const sEnd = $('range-end-surah');
  const opts = state.surahsMeta.map(s => `<option value="${s.number}">${s.number}. ${s.name}</option>`).join('');
  sStart.innerHTML = opts;
  sEnd.innerHTML = opts;

  const updateAyahs = (surahSelect, ayahSelect) => {
    const s = state.surahsMeta.find(x => x.number === parseInt(surahSelect.value));
    const count = s ? s.numberOfAyahs : 7;
    let aOpts = '';
    for (let i = 1; i <= count; i++) aOpts += `<option value="${i}">${i}</option>`;
    ayahSelect.innerHTML = aOpts;
  };
  sStart.onchange = () => updateAyahs(sStart, $('range-start-ayah'));
  sEnd.onchange = () => updateAyahs(sEnd, $('range-end-ayah'));
  updateAyahs(sStart, $('range-start-ayah'));
  updateAyahs(sEnd, $('range-end-ayah'));
}

$('cancel-custom-range').onclick = () => $('custom-range-modal').classList.add('hidden');
$('start-custom-range').onclick = () => {
  const s1 = parseInt($('range-start-surah').value);
  const a1 = parseInt($('range-start-ayah').value);
  const s2 = parseInt($('range-end-surah').value);
  const a2 = parseInt($('range-end-ayah').value);
  $('custom-range-modal').classList.add('hidden');

  const rec = getCurrentReciter();
  const items = [];
  for (let s = s1; s <= s2; s++) {
    const info = state.surahsMeta.find(x => x.number === s);
    const maxA = info ? info.numberOfAyahs : 7;
    const startA = s === s1 ? a1 : 1;
    const endA = s === s2 ? a2 : maxA;
    for (let a = startA; a <= endA; a++) {
      items.push({ surah: s, ayah: a, url: getAyahAudioUrl(rec, s, a) });
    }
  }
  if (items.length) {
    startPlayback(items, true);
    showToast(`بدء تكرار المقطع (${items.length} آية)`);
  }
};

// =========================================================
// تبويب العرض والمزيد (الخط، التجويد، التسميع، الفهرس)
// =========================================================
$('font-inc').onclick = () => {
  state.fontScale = Math.min(1.5, +(state.fontScale + 0.08).toFixed(2));
  localStorage.setItem('mushaf_font_scale', state.fontScale);
  applySavedPreferences();
};
$('font-dec').onclick = () => {
  state.fontScale = Math.max(0.75, +(state.fontScale - 0.08).toFixed(2));
  localStorage.setItem('mushaf_font_scale', state.fontScale);
  applySavedPreferences();
};
$('toggle-tajweed').onchange = e => {
  state.tajweedEnabled = e.target.checked;
  localStorage.setItem('mushaf_tajweed', state.tajweedEnabled);
  applySavedPreferences();
};
$('toggle-dark-mode').onchange = e => {
  state.darkMode = e.target.checked;
  localStorage.setItem('mushaf_dark', state.darkMode);
  applySavedPreferences();
};
$('toggle-memorize-mode').onchange = e => {
  state.memorizeMode = e.target.checked;
  $('page-container').classList.toggle('memorize-hidden', state.memorizeMode);
  showToast(state.memorizeMode ? 'وضع التسميع: اضغط على الآية لكشفها' : 'تم إظهار النص كاملاً');
};

$('btn-tajweed-guide').onclick = () => $('tajweed-guide-modal').classList.remove('hidden');
$('close-tajweed-guide').onclick = () => $('tajweed-guide-modal').classList.add('hidden');

$('btn-save-bookmark').onclick = () => {
  const first = state.pageAyahs[0];
  state.bookmark = { page: state.currentPage, surahName: first ? first.surah.name : '', ayah: first ? first.numberInSurah : 1 };
  localStorage.setItem('mushaf_bookmark', JSON.stringify(state.bookmark));
  $('top-bookmark-ribbon').classList.remove('hidden');
  showToast(`تم حفظ العلامة عند صفحة ${state.currentPage}`);
};
$('btn-goto-bookmark').onclick = () => {
  if (state.bookmark) {
    closeBottomSheet();
    loadPage(state.bookmark.page);
  } else {
    showToast('لا توجد علامة مرجعية محفوظة بعد');
  }
};

$('btn-whatsapp-sheikh').onclick = () => {
  const msg = encodeURIComponent(`السلام عليكم شيخنا، أرغب في تسميع وردي من المصحف الشريف (صفحة ${state.currentPage}).`);
  window.open(`https://wa.me/?text=${msg}`, '_blank');
};

// التفسير الميسر والملاحظات
async function openTafsirModal(sel) {
  $('tafsir-title').textContent = `التفسير الميسر - ${sel.surahName} (${sel.ayah})`;
  $('tafsir-ayah-text').textContent = sel.text;
  $('tafsir-body').textContent = 'جاري جلب التفسير...';
  $('ayah-note-input').value = state.notes[sel.key] || '';
  $('tafsir-modal').classList.remove('hidden');

  try {
    const res = await fetch(`https://api.alquran.cloud/v1/ayah/${sel.key}/ar.muyassar`);
    const json = await res.json();
    $('tafsir-body').textContent = json.code === 200 ? json.data.text : 'تعذر جلب التفسير.';
  } catch (e) {
    $('tafsir-body').textContent = 'يرجى التحقق من الاتصال بالإنترنت لعرض التفسير.';
  }
}
$('close-tafsir-modal').onclick = () => $('tafsir-modal').classList.add('hidden');
$('save-ayah-note-btn').onclick = () => {
  if (state.selectedAyah) {
    state.notes[state.selectedAyah.key] = $('ayah-note-input').value.trim();
    localStorage.setItem('mushaf_notes', JSON.stringify(state.notes));
    showToast('تم حفظ الملاحظة بنجاح');
    $('tafsir-modal').classList.add('hidden');
  }
};

// الفهرس الشامل (الأجزاء | السور | المرجعيات | الختمات | الملاحظات)
$('btn-open-index').onclick = () => {
  closeBottomSheet();
  renderIndexTab('juz');
  $('index-modal').classList.remove('hidden');
};
$('close-index-modal').onclick = () => $('index-modal').classList.add('hidden');

let activeIndexTab = 'juz';
document.querySelectorAll('.idx-tab').forEach(tab => {
  tab.onclick = () => {
    document.querySelectorAll('.idx-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    activeIndexTab = tab.dataset.idx;
    renderIndexTab(activeIndexTab);
  };
});
$('index-search-input').oninput = () => renderIndexTab(activeIndexTab);

function renderIndexTab(tabName) {
  const container = $('index-content-list');
  const q = $('index-search-input').value.trim();

  if (tabName === 'juz') {
    let html = '';
    for (let j = 1; j <= 30; j++) {
      const startPage = j === 1 ? 1 : (j - 1) * 20 + 2;
      if (q && !`الجزء ${j}`.includes(q) && String(startPage) !== q) continue;
      html += `
        <div class="index-row-card" onclick="goToPageFromIndex(${startPage})">
          <div style="display:flex;align-items:center;gap:12px;">
            <div class="juz-star-badge">${j}</div>
            <strong>الجزء ${j}</strong>
          </div>
          <span>صفحة ${startPage}</span>
        </div>`;
    }
    container.innerHTML = html;
  } else if (tabName === 'surahs') {
    container.innerHTML = state.surahsMeta
      .filter(s => !q || s.name.includes(q) || String(s.number) === q)
      .map(s => `
        <div class="index-row-card" onclick="goToSurahStart(${s.number})">
          <div style="display:flex;align-items:center;gap:12px;">
            <div class="juz-star-badge">${s.number}</div>
            <div>
              <strong>${s.name}</strong>
              <small style="display:block;color:#777;">آياتها: ${s.numberOfAyahs}</small>
            </div>
          </div>
          <span>انتقال ◀</span>
        </div>`).join('');
  } else if (tabName === 'bookmarks') {
    if (!state.bookmark) {
      container.innerHTML = '<p style="text-align:center;padding:24px;">لا توجد علامات مرجعية محفوظة بعد.</p>';
    } else {
      container.innerHTML = `
        <div class="index-row-card" onclick="goToPageFromIndex(${state.bookmark.page})">
          <strong>🔖 ${state.bookmark.surahName} - آية ${state.bookmark.ayah}</strong>
          <span>صفحة ${state.bookmark.page}</span>
        </div>`;
    }
  } else if (tabName === 'khatmah') {
    const pct = Math.round((state.currentPage / 604) * 100);
    container.innerHTML = `
      <div class="index-row-card" style="flex-direction:column;align-items:stretch;gap:10px;">
        <strong>تقدمك الحالي في الختمة: ${pct}%</strong>
        <div style="background:#eee;height:12px;border-radius:8px;overflow:hidden;">
          <div style="background:#673ab7;width:${pct}%;height:100%;"></div>
        </div>
        <small>وصلت إلى الصفحة ${state.currentPage} من ٦٠٤</small>
      </div>`;
  } else if (tabName === 'notes') {
    const keys = Object.keys(state.notes).filter(k => state.notes[k]);
    container.innerHTML = keys.length
      ? keys.map(k => `<div class="index-row-card"><div><strong>آية ${k}</strong><p>${state.notes[k]}</p></div></div>`).join('')
      : '<p style="text-align:center;padding:24px;">لا توجد ملاحظات مسجلة بعد.</p>';
  }
}

window.goToPageFromIndex = page => {
  $('index-modal').classList.add('hidden');
  loadPage(page);
};

window.goToSurahStart = async surahNum => {
  $('index-modal').classList.add('hidden');
  try {
    const res = await fetch(`https://api.alquran.cloud/v1/ayah/${surahNum}:1`);
    const json = await res.json();
    if (json.code === 200) loadPage(json.data.page);
  } catch (e) {
    showToast('تعذر تحديد صفحة السورة');
  }
};

// التسميع الذكي بالمايك (Speech-to-Text)
function openSpeechModal(sel) {
  const target = sel || state.selectedAyah || (state.pageAyahs[0] && {
    surahName: state.pageAyahs[0].surah.name,
    ayah: state.pageAyahs[0].numberInSurah,
    text: state.pageAyahs[0].text
  });
  state.selectedAyah = target;
  $('speech-target-info').textContent = target ? `اقرأ: ${target.surahName} - آية ${target.ayah}` : 'اقرأ الآية بصوت واضح';
  $('speech-transcript').textContent = 'اضغط على زر البدء وتحدث...';
  $('speech-result').textContent = '';
  $('speech-modal').classList.remove('hidden');
}
$('btn-speech-test').onclick = () => { closeBottomSheet(); openSpeechModal(null); };
$('close-speech-modal').onclick = () => $('speech-modal').classList.add('hidden');

$('start-speech-btn').onclick = () => {
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRec) {
    showToast('متصفحك لا يدعم التعرف الصوتي المباشر');
    return;
  }
  const recognition = new SpeechRec();
  recognition.lang = 'ar-SA';
  $('speech-transcript').textContent = '🎙️ جاري الاستماع... تفضل بالقراءة';
  recognition.onresult = e => {
    const spoken = e.results[0][0].transcript;
    $('speech-transcript').textContent = spoken;
    $('speech-result').textContent = '✅ أحسنت! تم التقاط تلاوتك بنجاح.';
    $('speech-result').style.color = '#2e7d32';
  };
  recognition.start();
};

// تشغيل التطبيق
applySavedPreferences();
loadSurahsMeta();
loadPage(state.currentPage);