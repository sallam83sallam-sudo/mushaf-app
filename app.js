const PIXABAY_API_KEY = '59203630-bb67959478a0d0f52b3e5fac1';

const reelsContainer = document.getElementById('reels-container');
const toastEl = document.getElementById('toast');
const tabsContainer = document.getElementById('category-tabs');
const durationBar = document.getElementById('duration-bar');
const shareModal = document.getElementById('share-modal');
const btnNativeShare = document.getElementById('btn-native-share');
const btnFallbackSave = document.getElementById('btn-fallback-save');
const btnCloseModal = document.getElementById('btn-close-modal');

const hooksModal = document.getElementById('hooks-modal');
const openingHooksList = document.getElementById('opening-hooks-list');
const closingHooksList = document.getElementById('closing-hooks-list');
const btnCopyFullCaption = document.getElementById('btn-copy-full-caption');
const btnCloseHooks = document.getElementById('btn-close-hooks');

const RECITER_STORAGE_KEY = 'quran_reels_reciter_v32';
const WISDOM_STORAGE_KEY = 'quran_reels_wisdom_v32';

const RECITERS = [
  { id: 'alafasy', name: 'مشاري راشد العفاسي', folders: ['Alafasy_128kbps'], region: 'الخليج' },
  { id: 'maher-muaiqly', name: 'ماهر المعيقلي', folders: ['MaherAlMuaiqly128kbps', 'Alafasy_128kbps'], region: 'الخليج' },
  { id: 'yasser-dussary', name: 'ياسر الدوسري', folders: ['Yasser_Ad-Dussary_128kbps', 'Alafasy_128kbps'], region: 'الخليج' },
  { id: 'nasser-qatami', name: 'ناصر القطامي', folders: ['Nasser_Alqatami_128kbps', 'Alafasy_128kbps'], region: 'الخليج' },
  { id: 'saad-ghamdi', name: 'سعد الغامدي', folders: ['Ghamadi_40kbps', 'Alafasy_128kbps'], region: 'الخليج' },
  { id: 'fares-abbad', name: 'فارس عباد', folders: ['Fares_Abbad_64kbps', 'Alafasy_128kbps'], region: 'الخليج' },
  { id: 'muhammad-ayyoub', name: 'محمد أيوب', folders: ['Muhammad_Ayyoub_128kbps', 'Alafasy_128kbps'], region: 'الخليج' },
  { id: 'sudais', name: 'عبد الرحمن السديس', folders: ['Abdurrahmaan_As-Sudais_192kbps', 'Alafasy_128kbps'], region: 'الخليج' },
  { id: 'shuraym', name: 'سعود الشريم', folders: ['Saood_ash-Shuraym_128kbps', 'Alafasy_128kbps'], region: 'الخليج' },
  { id: 'ahmed-ajmi', name: 'أحمد العجمي', folders: ['Ahmed_ibn_Ali_al-Ajamy_128kbps_ketaballah.net', 'Alafasy_128kbps'], region: 'الخليج' },
  { id: 'hani-rifai', name: 'هاني الرفاعي', folders: ['Hani_Rifai_192kbps', 'Alafasy_128kbps'], region: 'الخليج' },
  { id: 'salah-budair', name: 'صلاح البدير', folders: ['Salah_Al_Budair_128kbps', 'Alafasy_128kbps'], region: 'الخليج' },
  { id: 'ibrahim-akhdar', name: 'إبراهيم الأخضر', folders: ['Ibrahim_Akhdar_32kbps', 'Alafasy_128kbps'], region: 'الخليج' },
  { id: 'abdul-basit-muj', name: 'عبد الباسط عبد الصمد (مجود)', folders: ['Abdul_Basit_Mujawwad_128kbps', 'Abdul_Basit_Murattal_192kbps'], region: 'مصر' },
  { id: 'abdul-basit-mur', name: 'عبد الباسط عبد الصمد (مرتل)', folders: ['Abdul_Basit_Murattal_192kbps'], region: 'مصر' },
  { id: 'husary-mur', name: 'محمود خليل الحصري (مرتل)', folders: ['Husary_128kbps'], region: 'مصر' },
  { id: 'husary-muj', name: 'محمود خليل الحصري (مجود)', folders: ['Husary_Mujawwad_128kbps', 'Husary_128kbps'], region: 'مصر' },
  { id: 'minshawy-muj', name: 'محمد صديق المنشاوي (مجود)', folders: ['Minshawy_Mujawwad_192kbps', 'Minshawy_Murattal_128kbps'], region: 'مصر' },
  { id: 'minshawy-mur', name: 'محمد صديق المنشاوي (مرتل)', folders: ['Minshawy_Murattal_128kbps'], region: 'مصر' },
  { id: 'mustafa-ismail', name: 'مصطفى إسماعيل', folders: ['Mustafa_Ismail_48kbps', 'Husary_128kbps'], region: 'مصر' }
];

const BG_THEMES = [
  { label: 'شاطئ وأمواج', query: 'ocean waves beach shore', colors: ['#0f2027', '#203a43'] },
  { label: 'أفق وغيوم الغروب', query: 'sunset clouds horizon', colors: ['#1e3c72', '#2a5298'] },
  { label: 'مطر وأوراق شجر', query: 'rain drops leaves forest', colors: ['#141e30', '#243b55'] },
  { label: 'نجوم الليل', query: 'night stars sky trees', colors: ['#090a0f', '#1b2735'] },
  { label: 'نهر وشلال', query: 'river stream waterfall forest', colors: ['#134e5e', '#2c5364'] },
  { label: 'غروب على البحر', query: 'golden sunset sea waves', colors: ['#3a1c71', '#8e4466'] }
];

const AERIAL_BLACKLIST = [
  'drone', 'aerial', 'bird', 'birds eye', 'top view', 'top down',
  'overhead', 'from above', 'helicopter', 'flyover', 'flying over', 'topview'
];

const QURAN_OPENING_HOOKS = [
  'توقّف لحظة.. هذه الآية رسالة لقلبك اليوم ✨',
  'اسمع هذه التلاوة بقلبك قبل أذنك 🤍',
  'لا تتجاوز هذا المقطع قبل أن تستشعر هذه الآية 📖',
  'ثوانٍ من القرآن تُصلح بها يومك كله 🌿',
  'لعلّ هذه الآية هي الجواب الذي تنتظره 🤲',
  'خذ نفساً عميقاً واستمع لكلام الله 🌙'
];

const QURAN_CLOSING_HOOKS = [
  'شاركها بنية الصدقة الجارية 🤍',
  'اكتب «سبحان الله» في التعليقات 🌿',
  'أرسلها لمن تحب له الخير والطمأنينة ✨',
  'احفظ المقطع ليكون شاهداً لك لا عليك 📖',
  'دع غيرك يرتاح قلبه بهذه التلاوة 🤲'
];

const WISDOM_OPENING_HOOKS = [
  'حكمة قصيرة قد تغيّر نظرتك ليومك ✨',
  'تأمّل هذه الكلمات جيداً.. ستحتاجها يوماً 💡',
  'جملة واحدة تختصر سنيناً من التجربة 🌿',
  'قف لثوانٍ واقرأ هذه الحكمة بتركيز 🤍',
  'رسالة هادئة لعقلك وقلبك اليوم 🌙'
];

const WISDOM_CLOSING_HOOKS = [
  'احفظها لتعود إليها وقت الحاجة 🔖',
  'أرسلها لصديق يحتاج سماعها اليوم 🤍',
  'شاركنا رأيك في التعليقات 💬',
  'شاركها ليعمّ الأثر الطيب ✨'
];

const SURAH_META = [
  [1, 'الفاتحة', 7], [2, 'البقرة', 286], [3, 'آل عمران', 200], [4, 'النساء', 176], [5, 'المائدة', 120],
  [6, 'الأنعام', 165], [7, 'الأعراف', 206], [8, 'الأنفال', 75], [9, 'التوبة', 129], [10, 'يونس', 109],
  [11, 'هود', 123], [12, 'يوسف', 111], [13, 'الرعد', 43], [14, 'إبراهيم', 52], [15, 'الحجر', 99],
  [16, 'النحل', 128], [17, 'الإسراء', 111], [18, 'الكهف', 110], [19, 'مريم', 98], [20, 'طه', 135],
  [21, 'الأنبياء', 112], [22, 'الحج', 78], [23, 'المؤمنون', 118], [24, 'النور', 64], [25, 'الفرقان', 77],
  [26, 'الشعراء', 227], [27, 'النمل', 93], [28, 'القصص', 88], [29, 'العنكبوت', 69], [30, 'الروم', 60],
  [31, 'لقمان', 34], [32, 'السجدة', 30], [33, 'الأحزاب', 73], [34, 'سبأ', 54], [35, 'فاطر', 45],
  [36, 'يس', 83], [37, 'الصافات', 182], [38, 'ص', 88], [39, 'الزمر', 75], [40, 'غافر', 85],
  [41, 'فصلت', 54], [42, 'الشورى', 53], [43, 'الزخرف', 89], [44, 'الدخان', 59], [45, 'الجاثية', 37],
  [46, 'الأحقاف', 35], [47, 'محمد', 38], [48, 'الفتح', 29], [49, 'الحجرات', 18], [50, 'ق', 45],
  [51, 'الذاريات', 60], [52, 'الطور', 49], [53, 'النجم', 62], [54, 'القمر', 55], [55, 'الرحمن', 78],
  [56, 'الواقعة', 96], [57, 'الحديد', 29], [58, 'المجادلة', 22], [59, 'الحشر', 24], [60, 'الممتحنة', 13],
  [61, 'الصف', 14], [62, 'الجمعة', 11], [63, 'المنافقون', 11], [64, 'التغابن', 18], [65, 'الطلاق', 12],
  [66, 'التحريم', 12], [67, 'الملك', 30], [68, 'القلم', 52], [69, 'الحاقة', 52], [70, 'المعارج', 44],
  [71, 'نوح', 28], [72, 'الجن', 28], [73, 'المزمل', 20], [74, 'المدثر', 56], [75, 'القيامة', 40],
  [76, 'الإنسان', 31], [77, 'المرسلات', 50], [78, 'النبأ', 40], [79, 'النازعات', 46], [80, 'عبس', 42],
  [81, 'التكوير', 29], [82, 'الانفطار', 19], [83, 'المطففين', 36], [84, 'الانشقاق', 25], [85, 'البروج', 22],
  [86, 'الطارق', 17], [87, 'الأعلى', 19], [88, 'الغاشية', 26], [89, 'الفجر', 30], [90, 'البلد', 20],
  [91, 'الشمس', 15], [92, 'الليل', 21], [93, 'الضحى', 11], [94, 'الشرح', 8], [95, 'التين', 8],
  [96, 'العلق', 19], [97, 'القدر', 5], [98, 'البينة', 8], [99, 'الزلزلة', 8], [100, 'العاديات', 11],
  [101, 'القارعة', 11], [102, 'التكاثر', 8], [103, 'العصر', 3], [104, 'الهمزة', 9], [105, 'الفيل', 5],
  [106, 'قريش', 4], [107, 'الماعون', 7], [108, 'الكوثر', 3], [109, 'الكافرون', 6], [110, 'النصر', 3],
  [111, 'المسد', 5], [112, 'الإخلاص', 4], [113, 'الفلق', 5], [114, 'الناس', 6]
];

const DEFAULT_WISDOMS = [
  { tag: 'حديث نبوي', source: 'النبي محمد ﷺ', text: 'إنما الأعمال بالنيات، وإنما لكل امرئ ما نوى.' },
  { tag: 'قول مأثور', source: 'الإمام الشافعي', text: 'إذا نطق السفيه فلا تجبه، فخيرٌ من إجابته السكوت.' },
  { tag: 'حكمة عربية', source: 'علي بن أبي طالب', text: 'قيمة كل امرئٍ ما يحسنه، والناس أعداء ما جهلوا.' }
];

const WISDOM_PALETTES = [
  { color: '#ffffff' },
  { color: '#fef3c7' },
  { color: '#e0f2fe' },
  { color: '#dcfce7' },
  { color: '#fde68a' }
];

let seenWisdomIndices = new Set();
try {
  const saved = JSON.parse(localStorage.getItem(WISDOM_STORAGE_KEY) || '[]');
  seenWisdomIndices = new Set(Array.isArray(saved) ? saved : []);
} catch {}

let currentTab = 'quran';
let selectedDurationSec = 15;
let videoPool = {};
let activeAudio = null;
let activeCard = null;
let activeAyahIdx = 0;
let highlightRafId = null;
let lastSpokenKey = '';
let isLoadingMore = false;
let isRecording = false;
let pendingShareData = null;
let hooksModalCard = null;

let dafCtx = null;
let dafPlayer = null;

function getWisdomPool() {
  return Array.isArray(window.WISDOM_LIBRARY) && window.WISDOM_LIBRARY.length
    ? window.WISDOM_LIBRARY
    : DEFAULT_WISDOMS;
}

function getEffectiveDurationSec(type = currentTab) {
  if (type === 'wisdom') return Math.max(30, Math.min(60, selectedDurationSec));
  return selectedDurationSec;
}

function updateDurationUI() {
  const isWisdom = currentTab === 'wisdom';
  if (isWisdom && selectedDurationSec < 30) selectedDurationSec = 30;

  durationBar?.querySelectorAll('.dur-btn').forEach(btn => {
    const sec = Number(btn.dataset.sec);
    const hide15 = isWisdom && sec < 30;
    btn.classList.toggle('hidden', hide15);
    btn.classList.toggle('active', sec === selectedDurationSec);
  });

  document.querySelectorAll('.reel-card').forEach(card => {
    const badge = card.querySelector('.bg-counter');
    if (badge && card._theme && card._item) {
      badge.textContent = `مشهد: ${card._theme.label} • ${getEffectiveDurationSec(card._item.type)}ث • Full HD`;
    }
  });
}

function showToast(msg, duration = 2500) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.remove('hidden');
  clearTimeout(toastEl._t);
  if (duration > 0) {
    toastEl._t = setTimeout(() => toastEl.classList.add('hidden'), duration);
  }
}

function pad3(n) { return String(n).padStart(3, '0'); }
function pickRandom(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

function getSavedReciterMode() {
  try { return localStorage.getItem(RECITER_STORAGE_KEY) || 'auto'; } catch { return 'auto'; }
}
function saveReciterMode(val) {
  try { localStorage.setItem(RECITER_STORAGE_KEY, val); } catch {}
}

function stripDiacritics(str) { return str.replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, ''); }

function getWordWeights(words) {
  const weights = words.map(w => Math.max(2, stripDiacritics(w).length));
  const total = weights.reduce((a, b) => a + b, 0) || 1;
  let acc = 0;
  return weights.map(w => {
    const start = acc / total;
    acc += w;
    return { start, end: acc / total };
  });
}

function getActiveWordIndexByProgress(words, progress) {
  if (!words?.length) return 0;
  const p = Math.max(0, Math.min(0.9999, progress));
  const ranges = getWordWeights(words);
  for (let i = 0; i < ranges.length; i++) {
    if (p >= ranges[i].start && p < ranges[i].end) return i;
  }
  return words.length - 1;
}

function buildQuranAudioCandidates(clip, reciter) {
  return (reciter.folders || []).map(folder => {
    const urls = [];
    for (let a = clip.start; a <= clip.end; a++) {
      urls.push(`https://everyayah.com/data/${folder}/${pad3(clip.surah)}${pad3(a)}.mp3`);
    }
    return urls;
  });
}

function pickRandomSurahClip() {
  const [surah, name, totalVerses] = pickRandom(SURAH_META);
  if (totalVerses <= 6) return { surah, start: 1, end: totalVerses, name: `سُورَةُ ${name}`, fullSurah: true };
  const span = Math.min(3, totalVerses);
  const start = Math.floor(Math.random() * (totalVerses - span + 1)) + 1;
  return { surah, start, end: start + span - 1, name: `سُورَةُ ${name}`, fullSurah: false };
}

function getNextWisdomItem() {
  const pool = getWisdomPool();
  if (seenWisdomIndices.size >= pool.length) seenWisdomIndices.clear();
  const remaining = [];
  for (let i = 0; i < pool.length; i++) if (!seenWisdomIndices.has(i)) remaining.push(i);
  const idx = pickRandom(remaining);
  seenWisdomIndices.add(idx);
  try { localStorage.setItem(WISDOM_STORAGE_KEY, JSON.stringify([...seenWisdomIndices])); } catch {}
  const w = pool[idx];
  return {
    type: 'wisdom',
    badge: `✦ ${w.tag} ✦`,
    openingHook: pickRandom(WISDOM_OPENING_HOOKS),
    closingHook: pickRandom(WISDOM_CLOSING_HOOKS),
    text: w.text,
    surahName: w.source,
    reciterName: 'دف إسلامي هادئ',
    palette: WISDOM_PALETTES[idx % WISDOM_PALETTES.length],
    audioCandidates: []
  };
}

function createIslamicDafEngine(ctx, destination) {
  const compressor = ctx.createDynamicsCompressor();
  compressor.threshold.setValueAtTime(-16, ctx.currentTime);
  compressor.knee.setValueAtTime(18, ctx.currentTime);
  compressor.ratio.setValueAtTime(3.5, ctx.currentTime);

  const masterGain = ctx.createGain();
  masterGain.gain.setValueAtTime(0.95, ctx.currentTime);

  const delay = ctx.createDelay(0.4);
  delay.delayTime.setValueAtTime(0.18, ctx.currentTime);
  const delayFilter = ctx.createBiquadFilter();
  delayFilter.type = 'lowpass';
  delayFilter.frequency.setValueAtTime(750, ctx.currentTime);
  const delayFeedback = ctx.createGain();
  delayFeedback.gain.setValueAtTime(0.22, ctx.currentTime);
  const wetGain = ctx.createGain();
  wetGain.gain.setValueAtTime(0.26, ctx.currentTime);

  compressor.connect(masterGain);
  masterGain.connect(destination);
  masterGain.connect(delay);
  delay.connect(delayFilter);
  delayFilter.connect(delayFeedback);
  delayFeedback.connect(delay);
  delayFilter.connect(wetGain);
  wetGain.connect(destination);

  const noiseLen = Math.floor(ctx.sampleRate * 0.14);
  const noiseBuf = ctx.createBuffer(1, noiseLen, ctx.sampleRate);
  const ch = noiseBuf.getChannelData(0);
  for (let i = 0; i < noiseLen; i++) ch[i] = (Math.random() * 2 - 1) * Math.exp(-i / (noiseLen * 0.25));

  function hitDum(time, level = 1.0) {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(155, time);
    osc.frequency.exponentialRampToValueAtTime(78, time + 0.085);
    osc.frequency.exponentialRampToValueAtTime(64, time + 0.36);
    g.gain.setValueAtTime(0.001, time);
    g.gain.linearRampToValueAtTime(0.75 * level, time + 0.008);
    g.gain.exponentialRampToValueAtTime(0.001, time + 0.42);
    osc.connect(g); g.connect(compressor); osc.start(time); osc.stop(time + 0.44);
  }

  function hitTak(time, level = 0.75) {
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass'; bp.frequency.setValueAtTime(720, time); bp.Q.setValueAtTime(1.6, time);
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.001, time);
    ng.gain.linearRampToValueAtTime(0.36 * level, time + 0.004);
    ng.gain.exponentialRampToValueAtTime(0.001, time + 0.11);
    src.connect(bp); bp.connect(ng); ng.connect(compressor); src.start(time);
  }

  const pattern = [
    { kind: 'dum', level: 1.0 }, null, { kind: 'tak', level: 0.75 }, { kind: 'tak', level: 0.36 },
    { kind: 'dum', level: 0.88 }, { kind: 'dum', level: 0.56 }, { kind: 'tak', level: 0.82 }, { kind: 'tak', level: 0.32 }
  ];
  let step = 0;
  const playStep = () => {
    const beat = pattern[step % pattern.length];
    const t = ctx.currentTime + 0.02;
    if (beat) beat.kind === 'dum' ? hitDum(t, beat.level) : hitTak(t, beat.level);
    step++;
  };
  playStep();
  const timer = setInterval(playStep, 390);
  return {
    stop() {
      clearInterval(timer);
      try { masterGain.gain.setValueAtTime(0.0001, ctx.currentTime); } catch {}
    }
  };
}

function startCalmAudio() {
  stopCalmAudio();
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    dafCtx = new AudioCtx();
    if (dafCtx.state === 'suspended') dafCtx.resume().catch(() => {});
    dafPlayer = createIslamicDafEngine(dafCtx, dafCtx.destination);
  } catch {}
}

function stopCalmAudio() {
  if (dafPlayer) { dafPlayer.stop(); dafPlayer = null; }
  if (dafCtx) { dafCtx.close().catch(() => {}); dafCtx = null; }
}

function isAerialShot(hit) {
  const tags = (hit.tags || '').toLowerCase();
  return AERIAL_BLACKLIST.some(bad => tags.includes(bad));
}

async function getPixabayVideo(theme) {
  if (!videoPool[theme.query]) {
    try {
      const url = `https://pixabay.com/api/videos/?key=${PIXABAY_API_KEY}&q=${encodeURIComponent(theme.query)}&per_page=20`;
      const res = await fetch(url);
      const data = await res.json();
      const hits = (data.hits || []).filter(h => !isAerialShot(h));
      videoPool[theme.query] = hits
        .map(h => ({
          previewUrl: h.videos?.small?.url || h.videos?.medium?.url || '',
          hdUrl: h.videos?.large?.url || h.videos?.medium?.url || h.videos?.small?.url || ''
        }))
        .filter(v => v.previewUrl);
    } catch { videoPool[theme.query] = []; }
  }
  const list = videoPool[theme.query];
  return list.length ? pickRandom(list) : null;
}

async function fetchItemByTab(tab) {
  if (tab === 'wisdom') return getNextWisdomItem();
  const clip = pickRandomSurahClip();
  const savedMode = getSavedReciterMode();
  const reciter = savedMode === 'auto' ? pickRandom(RECITERS) : (RECITERS.find(r => r.id === savedMode) || RECITERS[0]);
  const ayahNumbers = [];
  for (let a = clip.start; a <= clip.end; a++) ayahNumbers.push(a);

  const ayahsRaw = await Promise.all(ayahNumbers.map(async (a) => {
    try {
      const res = await fetch(`https://api.alquran.cloud/v1/ayah/${clip.surah}:${a}/quran-uthmani`);
      const json = await res.json();
      return json?.data?.text || null;
    } catch { return null; }
  }));

  const finalAyahs = ayahsRaw.filter(Boolean);
  const safeAyahs = finalAyahs.length ? finalAyahs : ['أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ'];
  return {
    type: 'quran',
    badge: '﴿ وَذَكِّرْ ﴾',
    openingHook: pickRandom(QURAN_OPENING_HOOKS),
    closingHook: pickRandom(QURAN_CLOSING_HOOKS),
    text: `﴿ ${safeAyahs.join(' ۝ ')} ﴾`,
    ayahsData: safeAyahs.map(t => ({ text: t, words: t.trim().split(/\s+/) })),
    surahName: `${clip.name} • ${clip.fullSurah ? 'سورة كاملة' : `آيات ${clip.start}-${clip.end}`}`,
    reciterName: reciter.name,
    audioCandidates: buildQuranAudioCandidates(clip, reciter),
    _clip: clip,
    _reciter: reciter
  };
}

function setCardSpokenWord(card, wordText, key) {
  if (!card || !wordText || key === lastSpokenKey) return;
  const wordEl = card.querySelector('.live-spoken-word');
  if (!wordEl) return;
  lastSpokenKey = key;
  wordEl.textContent = wordText;
  wordEl.classList.remove('word-pop');
  void wordEl.offsetWidth;
  wordEl.classList.add('word-pop');
}

function clearWordHighlight() {
  if (highlightRafId) { cancelAnimationFrame(highlightRafId); highlightRafId = null; }
  lastSpokenKey = '';
}

function startWordHighlightLoop(card, item, audio) {
  clearWordHighlight();
  if (!item?.ayahsData?.length) return;
  const firstWord = item.ayahsData[0]?.words?.[0];
  if (firstWord) setCardSpokenWord(card, firstWord, '0:0');
  const tick = () => {
    if (activeCard !== card || activeAudio !== audio) return;
    if (!audio.paused && audio.duration > 0 && Number.isFinite(audio.duration)) {
      const ayahObj = item.ayahsData[activeAyahIdx];
      if (ayahObj?.words?.length) {
        const wIdx = getActiveWordIndexByProgress(ayahObj.words, audio.currentTime / audio.duration);
        setCardSpokenWord(card, ayahObj.words[wIdx], `${activeAyahIdx}:${wIdx}`);
      }
    }
    highlightRafId = requestAnimationFrame(tick);
  };
  highlightRafId = requestAnimationFrame(tick);
}

function stopActiveAudio() {
  clearWordHighlight();
  stopCalmAudio();
  if (activeAudio) { activeAudio.pause(); activeAudio.src = ''; activeAudio = null; }
}

function playReelAudio(item, card) {
  stopActiveAudio();
  if (!item) return;
  if (item.type === 'wisdom') { startCalmAudio(); return; }
  const candidates = item.audioCandidates || [];
  if (!candidates.length) return;

  let folderIdx = 0;
  activeAyahIdx = 0;
  const audio = new Audio();
  audio.preload = 'auto';
  activeAudio = audio;

  const playCurrent = () => {
    if (activeCard !== card || activeAudio !== audio) return;
    const list = candidates[folderIdx] || [];
    if (!list.length) return;
    const firstWord = item.ayahsData?.[activeAyahIdx]?.words?.[0];
    if (firstWord) setCardSpokenWord(card, firstWord, `${activeAyahIdx}:0`);
    audio.src = list[activeAyahIdx % list.length];
    audio.play().catch(() => {});
  };

  audio.onerror = () => {
    if (folderIdx + 1 < candidates.length) { folderIdx++; activeAyahIdx = 0; playCurrent(); }
    else if (activeAyahIdx + 1 < (candidates[0]?.length || 0)) { activeAyahIdx++; playCurrent(); }
  };
  audio.onended = () => {
    const list = candidates[folderIdx] || [];
    activeAyahIdx = (activeAyahIdx + 1) % Math.max(1, list.length);
    playCurrent();
  };
  playCurrent();
  startWordHighlightLoop(card, item, audio);
}

function unloadVideoElement(vid) {
  if (!vid) return;
  vid.pause();
  if (vid.hasAttribute('src')) { vid.removeAttribute('src'); vid.load(); }
}

function loadAndPlayVideoElement(card) {
  const vid = card?.querySelector('.bg-video');
  const url = card?.dataset?.previewUrl;
  if (!vid || !url) return;
  if (vid.getAttribute('src') !== url) { vid.setAttribute('src', url); vid.load(); }
  vid.play().catch(() => {});
}

function unloadAllBgVideos() {
  document.querySelectorAll('.bg-video').forEach(unloadVideoElement);
}

function buildFullCaption(item) {
  return `${item.openingHook}\n\n${item.text}\n— ${item.surahName}\n\n${item.closingHook}`;
}

function triggerFileDownload(url, filename) {
  const a = document.createElement('a');
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  showToast('✅ تم الحفظ بنجاح!');
}

function openHooksModal(card) {
  hooksModalCard = card;
  const item = card._item;
  const openList = item.type === 'quran' ? QURAN_OPENING_HOOKS : WISDOM_OPENING_HOOKS;
  const closeList = item.type === 'quran' ? QURAN_CLOSING_HOOKS : WISDOM_CLOSING_HOOKS;
  openingHooksList.innerHTML = openList.map(h => `<div class="hook-row ${item.openingHook === h ? 'selected' : ''}"><button class="hook-pick-btn" data-kind="open" type="button">${h}</button><button class="hook-copy-mini" data-copy="1" type="button">نسخ</button></div>`).join('');
  closingHooksList.innerHTML = closeList.map(h => `<div class="hook-row ${item.closingHook === h ? 'selected' : ''}"><button class="hook-pick-btn" data-kind="close" type="button">${h}</button><button class="hook-copy-mini" data-copy="1" type="button">نسخ</button></div>`).join('');
  hooksModal.classList.remove('hidden');
}

hooksModal?.addEventListener('click', async (e) => {
  const row = e.target.closest('.hook-row');
  if (!row || !hooksModalCard) return;
  const text = row.querySelector('.hook-pick-btn')?.textContent || '';
  if (e.target.closest('.hook-copy-mini')) { await navigator.clipboard.writeText(text); showToast('تم نسخ الهوك ✅'); return; }
  const pickBtn = e.target.closest('.hook-pick-btn');
  if (!pickBtn) return;
  if (pickBtn.dataset.kind === 'open') { hooksModalCard._item.openingHook = text; const el = hooksModalCard.querySelector('.opening-hook'); if (el) el.textContent = text; }
  else { hooksModalCard._item.closingHook = text; const el = hooksModalCard.querySelector('.closing-hook'); if (el) el.textContent = text; }
  openHooksModal(hooksModalCard);
  showToast('تم تطبيق الهوك ✨');
});

btnCopyFullCaption?.addEventListener('click', async () => {
  if (!hooksModalCard?._item) return;
  await navigator.clipboard.writeText(buildFullCaption(hooksModalCard._item));
  showToast('تم نسخ الكابشن كامل ✅');
});
btnCloseHooks?.addEventListener('click', () => { hooksModal.classList.add('hidden'); hooksModalCard = null; });
btnCloseModal?.addEventListener('click', () => { shareModal.classList.add('hidden'); if (pendingShareData?.url) URL.revokeObjectURL(pendingShareData.url); pendingShareData = null; });
btnFallbackSave?.addEventListener('click', () => { if (!pendingShareData) return; triggerFileDownload(pendingShareData.url, pendingShareData.filename); shareModal.classList.add('hidden'); });
btnNativeShare?.addEventListener('click', async () => {
  if (!pendingShareData) return;
  const { file, shareText, url, filename } = pendingShareData;
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try { await navigator.share({ files: [file], title: 'استوديو سَلَامْ', text: shareText }); shareModal.classList.add('hidden'); return; } catch {}
  }
  triggerFileDownload(url, filename);
  shareModal.classList.add('hidden');
});

async function createReelCard(tab) {
  const theme = pickRandom(BG_THEMES);
  const [item, videoAsset] = await Promise.all([fetchItemByTab(tab), getPixabayVideo(theme)]);
  const card = document.createElement('section');
  card.className = 'reel-card';
  card.style.background = `linear-gradient(135deg, ${theme.colors[0]}, ${theme.colors[1]})`;
  if (videoAsset?.previewUrl) card.dataset.previewUrl = videoAsset.previewUrl;

  const savedReciter = getSavedReciterMode();
  const firstWord = item.ayahsData?.[0]?.words?.[0] || '';
  const centerHtml = item.type === 'wisdom'
    ? `<div class="wisdom-card-frame" style="--wisdom-color:${item.palette?.color || '#fef3c7'}"><div class="reel-badge">${item.badge}</div><div class="ayah-text wisdom-text">${item.text}</div><div class="wisdom-source">${item.surahName} • ${item.reciterName}</div></div>`
    : `<div class="single-word-stage"><div class="live-spoken-word">${firstWord}</div></div><div class="meta-pill"><span>${item.surahName}</span><span class="meta-dot">•</span><span class="reciter-label">${item.reciterName}</span></div><select class="reciter-select"><option value="auto" ${savedReciter === 'auto' ? 'selected' : ''}>تلقائي (عشوائي)</option>${RECITERS.map(r => `<option value="${r.id}" ${savedReciter === r.id ? 'selected' : ''}>${r.region} — ${r.name}</option>`).join('')}</select>`;

  card.innerHTML = `
    <div class="live-bg"></div>
    ${videoAsset?.previewUrl ? `<video class="bg-video" muted loop playsinline preload="none"></video>` : ''}
    <div class="video-scrim ${item.type === 'quran' ? 'quran-scrim' : ''}"></div>
    <div class="reel-content">
      <div class="opening-hook">${item.openingHook}</div>
      <div class="reel-center-block">${centerHtml}<div class="bg-counter">مشهد: ${theme.label} • ${getEffectiveDurationSec(item.type)}ث • Full HD</div></div>
      <div class="closing-hook">${item.closingHook}</div>
    </div>
    <div class="side-actions">
      <button class="action-btn btn-share" type="button"><span class="action-icon">📤</span><span>مشاركة</span></button>
      <button class="action-btn btn-download" type="button"><span class="action-icon">⬇️</span><span>حفظ HD</span></button>
      <button class="action-btn btn-hooks" type="button"><span class="action-icon">🪝</span><span>هوكات</span></button>
      <button class="action-btn btn-copy" type="button"><span class="action-icon">📋</span><span>نسخ</span></button>
    </div>
    <div class="play-indicator">▶️</div>
  `;
  card._item = item; card._theme = theme;

  const reciterSelect = card.querySelector('.reciter-select');
  reciterSelect?.addEventListener('click', e => e.stopPropagation());
  reciterSelect?.addEventListener('change', e => {
    e.stopPropagation();
    const chosenId = e.target.value; saveReciterMode(chosenId);
    const chosenReciter = chosenId === 'auto' ? pickRandom(RECITERS) : (RECITERS.find(r => r.id === chosenId) || RECITERS[0]);
    item.reciterName = chosenReciter.name; item._reciter = chosenReciter;
    if (item._clip) item.audioCandidates = buildQuranAudioCandidates(item._clip, chosenReciter);
    const labelEl = card.querySelector('.reciter-label'); if (labelEl) labelEl.textContent = item.reciterName;
    if (activeCard === card) playReelAudio(item, card);
    showToast(`تم اختيار: ${item.reciterName}`);
  });

  const indicator = card.querySelector('.play-indicator');
  card.addEventListener('click', e => {
    if (e.target.closest('.side-actions, .reciter-select')) return;
    if (item.type === 'wisdom') { if (dafCtx) { stopCalmAudio(); indicator.textContent = '⏸️'; } else { startCalmAudio(); indicator.textContent = '🥁'; } }
    else if (!activeAudio) { playReelAudio(item, card); indicator.textContent = '🔊'; }
    else if (activeAudio.paused) { activeAudio.play().catch(() => {}); indicator.textContent = '▶️'; }
    else { activeAudio.pause(); indicator.textContent = '⏸️'; }
    indicator.classList.add('show'); setTimeout(() => indicator.classList.remove('show'), 550);
  });

  card.querySelector('.btn-hooks')?.addEventListener('click', e => { e.stopPropagation(); openHooksModal(card); });
  card.querySelector('.btn-copy')?.addEventListener('click', async e => { e.stopPropagation(); await navigator.clipboard.writeText(buildFullCaption(item)); showToast('تم نسخ النص والهوكات ✅'); });
card.querySelector('.btn-share')?.addEventListener('click', async e => {
    e.stopPropagation();
    const shareText = typeof buildFullCaption === 'function' ? buildFullCaption(item) : '';
    const videoEl = card.querySelector('video.bg-video');
    const videoSrc = videoEl?.currentSrc || videoEl?.src || item?.videoUrl || '';

    // 1) لو في ملف فيديو مباشر متاح وجرب مشاركته كملف
    if (videoSrc && navigator.share && navigator.canShare) {
      try {
        const res = await fetch(videoSrc, { mode: 'cors' });
        if (res.ok) {
          const blob = await res.blob();
          const file = new File([blob], `SalamReel_${Date.now()}.mp4`, { type: blob.type || 'video/mp4' });
          if (navigator.canShare({ files: [file] })) {
            await navigator.share({ title: 'استوديو سَلَامْ', text: shareText, files: [file] });
            showToast('✅ تمت مشاركة الفيديو!');
            return;
          }
        }
      } catch (err) {
        if (err?.name === 'AbortError') return;
      }
    }

    // 2) مشاركة نصية كـ fallback مضمون
    if (navigator.share) {
      try {
        await navigator.share({ title: 'استوديو سَلَامْ', text: shareText });
        showToast('✅ تمت المشاركة!');
        return;
      } catch (err) {
        if (err?.name === 'AbortError') return;
      }
    }

    pendingShareData = { file: null, shareText, url: videoSrc || null, filename: `SalamReel_${Date.now()}.txt` };
    shareModal?.classList.remove('hidden');
  });

  card.querySelector('.btn-download')?.addEventListener('click', async e => {
    e.stopPropagation();
    const text = typeof buildFullCaption === 'function' ? buildFullCaption(item) : '';
    const videoEl = card.querySelector('video.bg-video');
    const videoSrc = videoEl?.currentSrc || videoEl?.src || item?.videoUrl || '';

    // محاولة تحميل ملف الفيديو الأصلي لو متاح بدون حجب CORS
    if (videoSrc) {
      try {
        const res = await fetch(videoSrc, { mode: 'cors' });
        if (res.ok) {
          const blob = await res.blob();
          const url = URL.createObjectURL(blob);
          triggerFileDownload(url, `SalamReel_${Date.now()}.mp4`);
          setTimeout(() => URL.revokeObjectURL(url), 4000);
          return;
        }
      } catch (_) {}
    }

    // fallback: حفظ النص كما كان
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    triggerFileDownload(url, `SalamReel_${Date.now()}.txt`);
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  });

  return card;
}

const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    const card = entry.target;
    if (entry.isIntersecting) {
      activeCard = card;
      if (!isRecording) { loadAndPlayVideoElement(card); playReelAudio(card._item, card); }
      const cards = [...reelsContainer.children];
      if (cards.indexOf(card) >= cards.length - 2 && !isLoadingMore) loadMoreReels(2, currentTab);
    } else unloadVideoElement(card.querySelector('.bg-video'));
  }
}, { threshold: 0.65 });

async function loadMoreReels(count = 3, tab = currentTab) {
  isLoadingMore = true;
  for (let i = 0; i < count; i++) {
    if (tab !== currentTab) break;
    const card = await createReelCard(tab);
    if (tab !== currentTab) break;
    reelsContainer.appendChild(card);
    observer.observe(card);
  }
  isLoadingMore = false;
}

durationBar?.addEventListener('click', e => {
  const btn = e.target.closest('.dur-btn'); if (!btn) return;
  selectedDurationSec = Number(btn.dataset.sec) || 30;
  updateDurationUI();
  showToast(`تم ضبط مدة الفيديو على ${getEffectiveDurationSec()} ثانية`);
});

// ===== استوديو البوستات =====
const postsStudio = document.getElementById('posts-studio');
const postCanvas = document.getElementById('post-canvas');
const postCounterEl = document.getElementById('post-counter');
const postThemeBar = document.getElementById('post-theme-bar');
const inpPostTitle = document.getElementById('inp-post-title');
const inpBoxes = [0, 1, 2, 3].map(i => document.getElementById(`inp-box-${i}`));
const inpPostCaption = document.getElementById('inp-post-caption');
const postTemplateUpload = document.getElementById('post-template-upload');
const postAudioUpload = document.getElementById('post-audio-upload');
const btnPreviewAnim = document.getElementById('btn-preview-anim');
const btnRecVoice = document.getElementById('btn-rec-voice');
const btnClearVoice = document.getElementById('btn-clear-voice');
const voiceStatusBadge = document.getElementById('voice-status-badge');
const chkMixDaf = document.getElementById('chk-mix-daf');

let currentPostTheme = 'salam';
let postIndex = 0;
let customExternalTemplate = null;
const themeTemplates = {
  salam: { src: 'template-salam.jpg?v=32', img: null, ready: false },
  'ramadan-night': { src: 'template-ramadan-night.jpg?v=32', img: null, ready: false },
  'ramadan-day': { src: 'template-ramadan-day.jpg?v=32', img: null, ready: false }
};

let customPostAudioBlob = null;
let customPostAudioLabel = '';
let micRecorder = null;
let micStream = null;
let previewRafId = null;
let previewAudioEl = null;
let previewAudioUrl = null;
let previewDafCtx = null;
let previewDafEngine = null;

function drawRoundRect(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath(); ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad); ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad); ctx.arcTo(x, y, x + w, y, rad); ctx.closePath();
}

function drawImageCover(ctx, img, w, h) {
  const iw = img.naturalWidth || w, ih = img.naturalHeight || h;
  const scale = Math.max(w / iw, h / ih);
  const dw = iw * scale, dh = ih * scale;
  ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
}

function easeOutBack(t) { const c1 = 1.45, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); }

function getFilteredPosts() {
  const all = Array.isArray(window.SALAM_POSTS) && window.SALAM_POSTS.length ? window.SALAM_POSTS : [];
  const filtered = all.filter(p => (p.theme || 'salam') === currentPostTheme);
  return filtered.length ? filtered : [{ theme: currentPostTheme, category: 'سَلَامْ', title: 'اطمئن.. جبر الله قريب', boxes: ['يا رب', 'ارزقنا راحة البال', 'واجبر خواطرنا', 'وارزقنا من واسع فضلك'], caption: '#سَلَامْ' }];
}

function loadDefaultTemplateImage() {
  Object.entries(themeTemplates).forEach(([key, entry]) => {
    if (entry.img) return;
    const img = new Image();
    img.onload = () => { entry.img = img; entry.ready = true; renderCurrentPostCanvas(); };
    img.onerror = () => { entry.ready = false; renderCurrentPostCanvas(); };
    img.src = entry.src;
  });
}

function getThemeStyle(theme) {
  if (theme === 'ramadan-night') return { pillFill: 'rgba(8,28,50,0.94)', pillStroke: '#f6d365', titleColor: '#fde68a', boxFill: 'rgba(11,34,57,0.90)', boxStroke: '#d4a017', boxText: '#fff8e7' };
  if (theme === 'ramadan-day') return { pillFill: '#0a2540', pillStroke: '#d4a017', titleColor: '#fde68a', boxFill: 'rgba(244,232,200,0.94)', boxStroke: '#c99b3b', boxText: '#11223a' };
  if (theme === 'culture') return { pillFill: '#d9a42e', pillStroke: '#fef08a', titleColor: '#06201c', boxFill: '#0f3d36', boxStroke: '#e2bd62', boxText: '#f8fafc' };
  return { pillFill: '#07223a', pillStroke: '#e6c16a', titleColor: '#f6d365', boxFill: '#ba9553', boxStroke: '#e4c47d', boxText: '#0a192f' };
}

function renderPostFrame(ctx, w, h, animProgress = null) {
  ctx.direction = 'rtl';
  const entry = themeTemplates[currentPostTheme];
  const usingImg = !customExternalTemplate && entry?.ready && entry.img;
  if (customExternalTemplate) drawImageCover(ctx, customExternalTemplate, w, h);
  else if (usingImg) drawImageCover(ctx, entry.img, w, h);
  else {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#07223a'); g.addColorStop(1, '#133152');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  }

  const style = getThemeStyle(currentPostTheme);
  const layersStart = [0.04, 0.21, 0.37, 0.53, 0.69];
  const getAnim = (idx) => {
    if (animProgress === null) return { alpha: 1, dy: 0, scale: 1 };
    const t = Math.max(0, Math.min(1, (animProgress - layersStart[idx]) / 0.11));
    if (t <= 0) return { alpha: 0, dy: -45, scale: 0.92 };
    const eased = easeOutBack(t);
    return { alpha: Math.min(1, t * 1.4), dy: (1 - eased) * -42, scale: 0.94 + 0.06 * eased };
  };

  const titleY = usingImg && currentPostTheme !== 'salam' ? 0.415 : 0.494;
  const titleW = usingImg && currentPostTheme !== 'salam' ? 0.68 : 0.78;
  const titleH = usingImg && currentPostTheme !== 'salam' ? 0.112 : 0.136;

  const tAnim = getAnim(0);
  if (tAnim.alpha > 0.01) {
    ctx.save(); ctx.globalAlpha = tAnim.alpha;
    const cx = w * 0.5, cy = h * titleY + tAnim.dy;
    ctx.translate(cx, cy); ctx.scale(tAnim.scale, tAnim.scale);
    const pw = w * titleW, ph = h * titleH;
    ctx.fillStyle = style.pillFill; drawRoundRect(ctx, -pw / 2, -ph / 2, pw, ph, ph / 2); ctx.fill();
    ctx.strokeStyle = style.pillStroke; ctx.lineWidth = Math.max(3, w * 0.0045); ctx.stroke();
    ctx.fillStyle = style.titleColor; ctx.font = `800 ${Math.round(w * 0.042)}px Cairo, sans-serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText((inpPostTitle?.value || '').trim(), 0, 2);
    ctx.restore();
  }

  const widths = usingImg && currentPostTheme !== 'salam' ? [0.34, 0.44, 0.54, 0.64] : [0.376, 0.458, 0.602, 0.806];
  const ys = usingImg && currentPostTheme !== 'salam' ? [0.500, 0.574, 0.648, 0.722] : [0.605, 0.690, 0.775, 0.860];
  const bhRatio = usingImg && currentPostTheme !== 'salam' ? 0.060 : 0.070;

  widths.forEach((bwRatio, i) => {
    const a = getAnim(i + 1);
    if (a.alpha <= 0.01) return;
    ctx.save(); ctx.globalAlpha = a.alpha;
    const cx = w * 0.5, cy = h * (ys[i] + bhRatio / 2) + a.dy;
    ctx.translate(cx, cy); ctx.scale(a.scale, a.scale);
    const bw = w * bwRatio, bh = h * bhRatio;
    ctx.fillStyle = style.boxFill; drawRoundRect(ctx, -bw / 2, -bh / 2, bw, bh, 16); ctx.fill();
    ctx.strokeStyle = style.boxStroke; ctx.lineWidth = Math.max(2, w * 0.003); ctx.stroke();
    ctx.fillStyle = style.boxText; ctx.font = `800 ${Math.round(w * 0.032)}px Cairo, sans-serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText((inpBoxes[i]?.value || '').trim(), 0, 2);
    ctx.restore();
  });
}

async function renderCurrentPostCanvas(animProgress = null) {
  if (!postCanvas) return;
  await document.fonts.ready;
  postCanvas.width = 1080; postCanvas.height = 1440;
  renderPostFrame(postCanvas.getContext('2d'), 1080, 1440, animProgress);
}

function stopPostPreview() {
  if (previewRafId) { cancelAnimationFrame(previewRafId); previewRafId = null; }
  if (previewAudioEl) { previewAudioEl.pause(); previewAudioEl = null; }
  if (previewAudioUrl) { URL.revokeObjectURL(previewAudioUrl); previewAudioUrl = null; }
  if (previewDafEngine) { previewDafEngine.stop(); previewDafEngine = null; }
  if (previewDafCtx) { previewDafCtx.close().catch(() => {}); previewDafCtx = null; }
  if (btnPreviewAnim) btnPreviewAnim.textContent = '▶️ معاينة الحركة';
}

async function startPostPreview() {
  if (previewRafId) { stopPostPreview(); renderCurrentPostCanvas(null); return; }
  stopPostPreview();
  let durationMs = 12000;
  const useDaf = !customPostAudioBlob || chkMixDaf?.checked;

  if (customPostAudioBlob) {
    previewAudioUrl = URL.createObjectURL(customPostAudioBlob);
    previewAudioEl = new Audio(previewAudioUrl);
    await new Promise(r => { previewAudioEl.onloadedmetadata = r; previewAudioEl.onerror = r; setTimeout(r, 1500); });
    if (previewAudioEl.duration > 3 && Number.isFinite(previewAudioEl.duration)) durationMs = Math.min(60000, (previewAudioEl.duration + 1.2) * 1000);
    previewAudioEl.play().catch(() => {});
  }
  if (useDaf) {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      previewDafCtx = new AudioCtx();
      if (previewDafCtx.state === 'suspended') previewDafCtx.resume().catch(() => {});
      const g = previewDafCtx.createGain();
      g.gain.setValueAtTime(customPostAudioBlob ? 0.24 : 0.9, previewDafCtx.currentTime);
      g.connect(previewDafCtx.destination);
      previewDafEngine = createIslamicDafEngine(previewDafCtx, g);
    } catch {}
  }

  if (btnPreviewAnim) btnPreviewAnim.textContent = '⏹️ إيقاف المعاينة';
  const start = performance.now();
  const step = (now) => {
    const p = Math.min(1, (now - start) / durationMs);
    renderCurrentPostCanvas(p);
    if (p < 1) previewRafId = requestAnimationFrame(step);
    else { stopPostPreview(); renderCurrentPostCanvas(null); }
  };
  previewRafId = requestAnimationFrame(step);
}

function updateVoiceStatusUI() {
  if (!voiceStatusBadge) return;
  if (customPostAudioBlob) { voiceStatusBadge.textContent = `🎙️ ${customPostAudioLabel || 'صوت مخصص جاهز'}`; btnClearVoice?.classList.remove('hidden'); }
  else { voiceStatusBadge.textContent = '🥁 دف إسلامي تلقائي'; btnClearVoice?.classList.add('hidden'); }
}

function loadPostIntoEditor(idx) {
  stopPostPreview();
  const pool = getFilteredPosts();
  postIndex = ((idx % pool.length) + pool.length) % pool.length;
  const p = pool[postIndex];
  if (postCounterEl) postCounterEl.textContent = `${postIndex + 1} / ${pool.length} • ${p.category || 'بوست'}`;
  if (inpPostTitle) inpPostTitle.value = p.title || '';
  inpBoxes.forEach((inp, i) => { if (inp) inp.value = p.boxes?.[i] || ''; });
  if (inpPostCaption) inpPostCaption.value = p.caption || '';
  renderCurrentPostCanvas(null);
}

postThemeBar?.addEventListener('click', e => {
  const btn = e.target.closest('.theme-pill'); if (!btn) return;
  currentPostTheme = btn.dataset.theme; customExternalTemplate = null;
  postThemeBar.querySelectorAll('.theme-pill').forEach(b => b.classList.toggle('active', b === btn));
  loadPostIntoEditor(0);
});

[inpPostTitle, ...inpBoxes].forEach(el => el?.addEventListener('input', () => { stopPostPreview(); renderCurrentPostCanvas(null); }));
btnPreviewAnim?.addEventListener('click', startPostPreview);
btnClearVoice?.addEventListener('click', () => { customPostAudioBlob = null; customPostAudioLabel = ''; if (postAudioUpload) postAudioUpload.value = ''; updateVoiceStatusUI(); });
postAudioUpload?.addEventListener('change', e => { const f = e.target.files?.[0]; if (!f) return; customPostAudioBlob = f; customPostAudioLabel = f.name.slice(0, 18); updateVoiceStatusUI(); });
postTemplateUpload?.addEventListener('change', e => {
  const f = e.target.files?.[0]; if (!f) return;
  const url = URL.createObjectURL(f); const img = new Image();
  img.onload = () => { customExternalTemplate = img; renderCurrentPostCanvas(null); URL.revokeObjectURL(url); };
  img.src = url;
});

btnRecVoice?.addEventListener('click', async () => {
  if (micRecorder && micRecorder.state === 'recording') { micRecorder.stop(); return; }
  if (!navigator.mediaDevices?.getUserMedia) { showToast('المايك غير مدعوم في هذا المتصفح'); return; }
  try {
    micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const chunks = []; micRecorder = new MediaRecorder(micStream);
    micRecorder.ondataavailable = e => { if (e.data?.size > 0) chunks.push(e.data); };
    micRecorder.onstop = () => {
      customPostAudioBlob = new Blob(chunks, { type: micRecorder.mimeType || 'audio/webm' });
      customPostAudioLabel = 'تسجيل صوتك جاهز';
      micStream?.getTracks().forEach(t => t.stop()); micStream = null;
      btnRecVoice.textContent = '🎤 سجّل بصوتك'; updateVoiceStatusUI();
    };
    micRecorder.start(); btnRecVoice.textContent = '⏹️ إيقاف التسجيل';
  } catch { showToast('يرجى السماح بصلاحية الميكروفون'); }
});

document.getElementById('btn-post-prev')?.addEventListener('click', () => loadPostIntoEditor(postIndex - 1));
document.getElementById('btn-post-next')?.addEventListener('click', () => loadPostIntoEditor(postIndex + 1));
document.getElementById('btn-post-random')?.addEventListener('click', () => { const pool = getFilteredPosts(); loadPostIntoEditor(Math.floor(Math.random() * pool.length)); });
document.getElementById('btn-post-copy-cap')?.addEventListener('click', async () => { await navigator.clipboard.writeText(inpPostCaption?.value || inpPostTitle?.value || ''); showToast('تم نسخ الكابشن ✅'); });
document.getElementById('btn-post-download')?.addEventListener('click', async () => {
  stopPostPreview(); await renderCurrentPostCanvas(null);
  postCanvas.toBlob(blob => { if (!blob) return; const url = URL.createObjectURL(blob); triggerFileDownload(url, `SalamPost_${currentPostTheme}_${Date.now()}.jpg`); setTimeout(() => URL.revokeObjectURL(url), 4000); }, 'image/jpeg', 0.95);
});
document.getElementById('btn-post-share')?.addEventListener('click', async () => {
  stopPostPreview(); await renderCurrentPostCanvas(null);
  postCanvas.toBlob(async blob => {
    if (!blob) return;
    const filename = `SalamPost_${currentPostTheme}_${Date.now()}.jpg`;
    const file = new File([blob], filename, { type: 'image/jpeg' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file], title: 'بوست سَلَامْ', text: inpPostCaption?.value || '' }); return; } catch {}
    }
    const url = URL.createObjectURL(blob); triggerFileDownload(url, filename); setTimeout(() => URL.revokeObjectURL(url), 4000);
  }, 'image/jpeg', 0.95);
});

tabsContainer?.addEventListener('click', e => {
  const btn = e.target.closest('.tab-btn'); if (!btn) return;
  const nextTab = btn.dataset.tab; if (nextTab === currentTab) return;
  currentTab = nextTab;
  tabsContainer.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b === btn));
  stopActiveAudio(); stopPostPreview(); unloadAllBgVideos();

  if (currentTab === 'posts') {
    reelsContainer.classList.add('hidden'); durationBar.classList.add('hidden'); postsStudio.classList.remove('hidden');
    loadDefaultTemplateImage(); updateVoiceStatusUI(); loadPostIntoEditor(0); return;
  }
  postsStudio.classList.add('hidden'); reelsContainer.classList.remove('hidden'); durationBar.classList.remove('hidden');
  updateDurationUI(); reelsContainer.innerHTML = ''; reelsContainer.scrollTop = 0; loadMoreReels(3, currentTab);
});

updateDurationUI();
loadMoreReels(3, currentTab);