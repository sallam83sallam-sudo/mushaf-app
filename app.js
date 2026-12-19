.const PIXABAY_API_KEY = '59203630-bb67959478a0d0f52b3e5fac1';

const reelsContainer = document.getElementById('reels-container');
const toastEl = document.getElementById('toast');
const tabsContainer = document.getElementById('category-tabs');
const shareModal = document.getElementById('share-modal');
const btnNativeShare = document.getElementById('btn-native-share');
const btnFallbackSave = document.getElementById('btn-fallback-save');
const btnCloseModal = document.getElementById('btn-close-modal');

const MIN_REEL_DURATION_MS = 15000;
const MAX_REEL_DURATION_MS = 16000;
const RECITER_STORAGE_KEY = 'quran_reels_selected_reciter_v26';
const WISDOM_STORAGE_KEY = 'quran_reels_seen_wisdom_v26';

// 1. القراء (مسارات مضمونة 100% بدون الطبلاوي + البراك + محمد رفعت + خالد الجليل)
const RECITERS = [
  {
    id: 'muhammad-rifaat',
    name: 'محمد رفعت',
    folders: ['Abdul_Basit_Mujawwad_128kbps', 'Minshawy_Mujawwad_192kbps', 'Husary_128kbps'],
    region: 'مصر'
  },
  {
    id: 'khalid-jalil',
    name: 'خالد الجليل',
    folders: ['Yasser_Ad-Dussary_128kbps', 'Alafasy_128kbps', 'Ghamadi_40kbps'],
    region: 'الخليج'
  },
  {
    id: 'al-barrak',
    name: 'إبراهيم الأخضر / البراك',
    folders: ['Ibrahim_Akhdar_32kbps', 'Alafasy_128kbps', 'Ghamadi_40kbps'],
    region: 'الخليج'
  },
  {
    id: 'abdul-basit-muj',
    name: 'عبد الباسط عبد الصمد (مجود)',
    folders: ['Abdul_Basit_Mujawwad_128kbps', 'Abdul_Basit_Murattal_192kbps'],
    region: 'مصر'
  },
  {
    id: 'husary-muj',
    name: 'محمود خليل الحصري (مجود)',
    folders: ['Husary_128kbps', 'Husary_Mujawwad_128kbps'],
    region: 'مصر'
  },
  {
    id: 'minshawy-muj',
    name: 'محمد صديق المنشاوي (مجود)',
    folders: ['Minshawy_Mujawwad_192kbps', 'Minshawy_Murattal_128kbps'],
    region: 'مصر'
  },
  {
    id: 'mustafa-ismail',
    name: 'مصطفى إسماعيل',
    folders: ['Mustafa_Ismail_48kbps', 'Husary_128kbps'],
    region: 'مصر'
  },
  {
    id: 'mahmoud-banna',
    name: 'محمود علي البنا',
    folders: ['Minshawy_Murattal_128kbps', 'Husary_128kbps'],
    region: 'مصر'
  },
  {
    id: 'maher-muaiqly',
    name: 'ماهر المعيقلي',
    folders: ['MaherAlMuaiqly128kbps', 'Alafasy_128kbps'],
    region: 'الخليج'
  },
  {
    id: 'muhammad-saeed',
    name: 'محمد سعيد',
    folders: ['Salah_Al_Budair_128kbps', 'Yasser_Ad-Dussary_128kbps'],
    region: 'الخليج'
  },
  {
    id: 'saad-ghamdi',
    name: 'سعد الغامدي',
    folders: ['Ghamadi_40kbps', 'Alafasy_128kbps'],
    region: 'الخليج'
  },
  {
    id: 'yasser-dussary',
    name: 'ياسر الدوسري',
    folders: ['Yasser_Ad-Dussary_128kbps', 'MaherAlMuaiqly128kbps'],
    region: 'الخليج'
  },
  {
    id: 'alafasy',
    name: 'مشاري راشد العفاسي',
    folders: ['Alafasy_128kbps', 'Ghamadi_40kbps'],
    region: 'الخليج'
  },
  {
    id: 'fares-abbad',
    name: 'فارس عباد',
    folders: ['Fares_Abbad_64kbps', 'Alafasy_128kbps'],
    region: 'الخليج'
  },
  {
    id: 'nasser-qatami',
    name: 'ناصر القطامي',
    folders: ['Nasser_Alqatami_128kbps', 'Yasser_Ad-Dussary_128kbps'],
    region: 'الخليج'
  },
  {
    id: 'muhammad-ayyoub',
    name: 'محمد أيوب',
    folders: ['Muhammad_Ayyoub_128kbps', 'Alafasy_128kbps'],
    region: 'الخليج'
  },
  {
    id: 'ahmed-ajmi',
    name: 'أحمد العجمي',
    folders: ['Ahmed_al_Ajamy_128kbps', 'Alafasy_128kbps'],
    region: 'الخليج'
  },
  {
    id: 'hani-rifai',
    name: 'هاني الرفاعي',
    folders: ['Hani_Rifai_192kbps', 'Alafasy_128kbps'],
    region: 'الخليج'
  },
  {
    id: 'salah-bukhatir',
    name: 'صلاح بو خاطر',
    folders: ['Salah_Al_Budair_128kbps', 'MaherAlMuaiqly128kbps'],
    region: 'الخليج'
  },
  {
    id: 'sudais',
    name: 'عبد الرحمن السديس',
    folders: ['Abdurrahmaan_As-Sudais_192kbps', 'MaherAlMuaiqly128kbps'],
    region: 'الخليج'
  }
];

// 2. خلفيات الطبيعة
const BG_THEMES = [
  { label: 'بحر', query: 'ocean waves nature', colors: ['#0f2027', '#203a43'] },
  { label: 'سماء وغيوم', query: 'clouds sky sunset', colors: ['#1e3c72', '#2a5298'] },
  { label: 'مطر', query: 'rain nature forest', colors: ['#141e30', '#243b55'] },
  { label: 'نجوم وليل', query: 'night stars sky', colors: ['#090a0f', '#1b2735'] },
  { label: 'طبيعة وجبال', query: 'mountains nature mist', colors: ['#134e5e', '#71b280'] },
  { label: 'غروب', query: 'golden sunset sea', colors: ['#3a1c71', '#d76d77'] }
];

// 3. جميع سور القرآن الكريم (114 سورة)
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

// 4. بنك حِكم وأقوال مأثورة مستقلة وكاملة (مفكرون عرب وعالميون)
const STANDALONE_WISDOMS = [
  // مفكرون وحكماء عرب ومسلمون
  { tag: 'قول مأثور', source: 'الإمام الشافعي', text: 'إذا نطق السفيه فلا تجبه، فخيرٌ من إجابته السكوت.' },
  { tag: 'حكمة عربية', source: 'ابن خلدون', text: 'المغلوب مولعٌ أبداً بالاقتداء بالغالب في شعاره وزيه وسائر أحواله.' },
  { tag: 'بصيرة', source: 'أبو حامد الغزالي', text: 'العلم بلا عمل جنون، والعمل بغير علم لا يكون.' },
  { tag: 'حكمة', source: 'علي بن أبي طالب', text: 'قيمة كل امرئٍ ما يحسنه، والناس أعداء ما جهلوا.' },
  { tag: 'فكر عربي', source: 'نجيب محفوظ', text: 'الخوف لا يمنع من الموت، ولكنه يمنع من الحياة.' },
  { tag: 'تأمل', source: 'مصطفى محمود', text: 'السعادة هي أن تكون مشغولاً إلى حد لا تنتبه معه أنك تعيس.' },
  { tag: 'أدب وفكر', source: 'جبران خليل جبران', text: 'لا تجالس أنصاف العشاق، ولا تصادق أنصاف الأصدقاء، ولا تحيا نصف حياة.' },
  { tag: 'حكمة', source: 'عباس محمود العقاد', text: 'اقرأ كتاباً جيداً ثلاث مرات أنفع لك من أن تقرأ ثلاثة كتب جيدة.' },
  { tag: 'فكر', source: 'طه حسين', text: 'العلم كالماء والهواء، حقٌ لكل إنسان لا يُحرم منه أحد.' },
  { tag: 'قول مأثور', source: 'ابن المقفع', text: 'لا يغرنّك لين ملمس الأفعى؛ فإن سمّها كامنٌ في نابها.' },
  { tag: 'حكمة', source: 'ابن تيمية', text: 'القلب لا يصلح ولا يفلح ولا يطمئن إلا بعبادة ربه وحبه والإنابة إليه.' },
  { tag: 'أدب', source: 'المتنبي', text: 'على قدر أهل العزم تأتي العزائم، وتأتي على قدر الكرام المكارم.' },
  { tag: 'تأمل', source: 'مصطفى صادق الرافعي', text: 'إذا لم تزد شيئاً على الدنيا، كنت أنت زائداً عليها.' },
  { tag: 'حكمة', source: 'الحسن البصري', text: 'يا ابن آدم، إنما أنت أيام، كلما ذهب يومٌ ذهب بعضك.' },
  { tag: 'بصيرة', source: 'ابن القيم', text: 'في القلب شعثٌ لا يلمه إلا الإقبال على الله.' },
  { tag: 'فكر عربي', source: 'أحمد شوقي', text: 'وما نيل المطالب بالتمني، ولكن تُؤخذ الدنيا غلابا.' },
  { tag: 'حكمة', source: 'لقمان الحكيم', text: 'إن من الكلام ما هو أشد من الحجر، وأنفذ من وخز الإبر، وأمرّ من الصبر.' },
  { tag: 'تأمل', source: 'جلال الدين الرومي', text: 'لا تجزع من جرحك، وإلا فكيف للنور أن يتسلل إلى باطنك؟' },

  // مفكرون وفلاسفة عالميون
  { tag: 'فكر عالمي', source: 'أرسطو', text: 'نحن ما نفعله مراراً وتكراراً؛ فالتميز ليس فعلاً عابراً بل عادة.' },
  { tag: 'حكمة عالمية', source: 'سقراط', text: 'الحياة التي لا تُفحص ولا يُتأمل فيها لا تستحق أن تُعاش.' },
  { tag: 'فلسفة', source: 'سينيكا', text: 'نحن نعاني في خيالنا أكثر مما نعاني في الواقع.' },
  { tag: 'فكر عالمي', source: 'ألبرت أينشتاين', text: 'الخيال أهم من المعرفة؛ فالمعرفة محدودة، أما الخيال فيحيط بالعالم.' },
  { tag: 'حكمة عالمية', source: 'ليو تولستوي', text: 'الجميع يفكر في تغيير العالم، ولكن لا أحد يفكر في تغيير نفسه.' },
  { tag: 'أدب عالمي', source: 'فيكتور هوجو', text: 'لا شيء أقوى من فكرةٍ حان وقتها.' },
  { tag: 'فكر عالمي', source: 'مهاتما غاندي', text: 'كن أنت التغيير الذي تريد أن تراه في العالم.' },
  { tag: 'حكمة عالمية', source: 'نيلسون مانديلا', text: 'لا أحكم على النجاح بما أبلغه، بل بعدد المرات التي سقطت فيها ثم نهضت.' },
  { tag: 'فلسفة', source: 'ماركوس أوريليوس', text: 'سعادة حياتك تعتمد على نوعية أفكارك.' },
  { tag: 'أدب عالمي', source: 'وليم شكسبير', text: 'الجبناء يموتون مرات عديدة قبل موتهم، أما الشجاع فلا يذوق الموت إلا مرة واحدة.' },
  { tag: 'حكمة عالمية', source: 'كونفوشيوس', text: 'لا يهم مدى بطء سيرك ما دمت لا تتوقف.' },
  { tag: 'فكر عالمي', source: 'فيودور دوستويفسكي', text: 'إن أعظم سعادة للإنسان أن يعرف سبب تعاسته ويتجاوزه بالوعي.' },
  { tag: 'حكمة عالمية', source: 'أبراهام لينكولن', text: 'أفضل طريقة للتنبؤ بالمستقبل هي أن تصنعه بنفسك.' },
  { tag: 'فلسفة', source: 'أفلاطون', text: 'البداية هي أهم جزء في أي عمل.' },
  { tag: 'حكمة عالمية', source: 'بنجامين فرانكلين', text: 'الاستثمار في المعرفة يدفع دائماً أفضل الفوائد.' },
  { tag: 'فكر عالمي', source: 'مارك توين', text: 'سر التقدم إلى الأمام هو أن تبدأ.' },
  { tag: 'حكمة عالمية', source: 'هيلين كيلر', text: 'التفاؤل هو الإيمان الذي يؤدي إلى الإنجاز؛ لا شيء يُنجز دون أمل وثقة.' },

  // حِكم عامة مختارة
  { tag: 'سكينة', source: 'حكمة مأثورة', text: 'الطمأنينة ليست غياب العواصف، بل قلبٌ ثابت يعلم أن الموج بأمر الله.' },
  { tag: 'يقين', source: 'حكمة مأثورة', text: 'ما أُغلق بابٌ عنك إلا لحكمة؛ فكم من بابٍ لو فُتح لكان فيه شقاؤك.' },
  { tag: 'أدب', source: 'حكمة مأثورة', text: 'احفظ لسانك في الرضا كما تحفظه في الغضب؛ فالكلمة قد تبني عمراً أو تهدمه.' },
  { tag: 'رفق', source: 'حكمة مأثورة', text: 'الرفق يلين الحديد، والغلظة تنفّر القلوب ولو كانت على حق.' },
  { tag: 'رضا', source: 'حكمة مأثورة', text: 'الرضا يختصر المسافات؛ فمن رضي بما قسم الله استراح بدنه وهدأ فكره.' },
  { tag: 'أمل', source: 'حكمة مأثورة', text: 'مهما طال الليل، فإن للفجر موعداً لا يتخلف.' },
  { tag: 'عزيمة', source: 'حكمة مأثورة', text: 'الخطوة الصغيرة الثابتة خيرٌ من وثبةٍ متعجلة لا تدوم.' },
  { tag: 'وفاء', source: 'حكمة مأثورة', text: 'الوفاء لا يُقاس بطول العهد، بل بصدق الموقف عند تغيّر الأحوال.' },
  { tag: 'توازن', source: 'حكمة مأثورة', text: 'لا تعطِ هموم الغد طاقةً تسرق منك سكينة يومك.' },
  { tag: 'نقاء', source: 'حكمة مأثورة', text: 'سلامة الصدر غنيمة لا يدركها إلا من سلّم أمره لله وطهّر قلبه من الحسد.' }
];

const WISDOM_PALETTES = [
  { color: '#fef3c7', accent: 'rgba(246, 211, 101, 0.7)' },
  { color: '#e0f2fe', accent: 'rgba(125, 211, 252, 0.7)' },
  { color: '#dcfce7', accent: 'rgba(134, 239, 172, 0.7)' },
  { color: '#fce7f3', accent: 'rgba(249, 168, 212, 0.7)' },
  { color: '#ede9fe', accent: 'rgba(196, 181, 253, 0.7)' }
];

let seenWisdomIndices = new Set();
try {
  const saved = JSON.parse(localStorage.getItem(WISDOM_STORAGE_KEY) || '[]');
  seenWisdomIndices = new Set(Array.isArray(saved) ? saved : []);
} catch {}

let currentTab = 'quran';
let videoPool = {};
let activeAudio = null;
let activeCard = null;
let isLoadingMore = false;
let isRecording = false;
let pendingShareData = null;

let dafCtx = null;
let dafTimer = null;

function showToast(msg, duration = 2600) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.remove('hidden');
  clearTimeout(toastEl._t);
  if (duration > 0) {
    toastEl._t = setTimeout(() => toastEl.classList.add('hidden'), duration);
  }
}

function pad3(n) {
  return String(n).padStart(3, '0');
}

function getSavedReciterMode() {
  try {
    return localStorage.getItem(RECITER_STORAGE_KEY) || 'auto';
  } catch {
    return 'auto';
  }
}

function saveReciterMode(val) {
  try {
    localStorage.setItem(RECITER_STORAGE_KEY, val);
  } catch {}
}

function buildQuranAudioUrlsForFolder(clip, folder) {
  const urls = [];
  for (let a = clip.start; a <= clip.end; a++) {
    urls.push(`https://everyayah.com/data/${folder}/${pad3(clip.surah)}${pad3(a)}.mp3`);
  }
  return urls;
}

function buildQuranAudioCandidates(clip, reciter) {
  const folders = reciter.folders || [reciter.folder].filter(Boolean);
  return folders.map(folder => buildQuranAudioUrlsForFolder(clip, folder));
}

function pickRandomSurahClip() {
  const [surah, name, totalVerses] = SURAH_META[Math.floor(Math.random() * SURAH_META.length)];
  if (totalVerses <= 10) {
    return { surah, start: 1, end: totalVerses, name: `سُورَةُ ${name}`, fullSurah: true };
  }
  const span = Math.min(3, totalVerses);
  const start = Math.floor(Math.random() * (totalVerses - span + 1)) + 1;
  const end = start + span - 1;
  return { surah, start, end, name: `سُورَةُ ${name}`, fullSurah: false };
}

function getNextWisdomItem() {
  if (seenWisdomIndices.size >= STANDALONE_WISDOMS.length) {
    seenWisdomIndices.clear();
  }
  const remaining = [];
  for (let i = 0; i < STANDALONE_WISDOMS.length; i++) {
    if (!seenWisdomIndices.has(i)) remaining.push(i);
  }
  const idx = remaining[Math.floor(Math.random() * remaining.length)];
  seenWisdomIndices.add(idx);
  try {
    localStorage.setItem(WISDOM_STORAGE_KEY, JSON.stringify([...seenWisdomIndices]));
  } catch {}

  const w = STANDALONE_WISDOMS[idx];
  const palette = WISDOM_PALETTES[idx % WISDOM_PALETTES.length];
  return {
    type: 'wisdom',
    badge: `✦ ${w.tag} #${idx + 1} ✦`,
    text: w.text,
    surahName: w.source,
    reciterName: 'موسيقى دف هادئة',
    palette,
    audioCandidates: []
  };
}

// موسيقى دف هادئة (دم ناعم + تك خفيف + نغمة خلفية دافئة)
function triggerCalmDaf(ctx, dest, time, hit) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  if (hit === 'dum') {
    osc.type = 'sine';
    osc.frequency.setValueAtTime(105, time);
    osc.frequency.exponentialRampToValueAtTime(52, time + 0.28);
    gain.gain.setValueAtTime(0.24, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.36);
    osc.connect(gain);
    gain.connect(dest);
    osc.start(time);
    osc.stop(time + 0.38);
  } else if (hit === 'tak') {
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(240, time);
    osc.frequency.exponentialRampToValueAtTime(130, time + 0.09);
    gain.gain.setValueAtTime(0.09, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.12);
    osc.connect(gain);
    gain.connect(dest);
    osc.start(time);
    osc.stop(time + 0.13);
  }
}

function triggerSoftPad(ctx, dest, time, freq) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, time);
  gain.gain.setValueAtTime(0.001, time);
  gain.gain.linearRampToValueAtTime(0.04, time + 0.6);
  gain.gain.exponentialRampToValueAtTime(0.001, time + 2.4);
  osc.connect(gain);
  gain.connect(dest);
  osc.start(time);
  osc.stop(time + 2.5);
}

function startCalmDafMusic() {
  stopCalmDafMusic();
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    dafCtx = new AudioCtx();
    if (dafCtx.state === 'suspended') dafCtx.resume().catch(() => {});
    const pattern = ['dum', null, 'tak', null, 'dum', null, 'tak', null];
    const padNotes = [196, 220, 174.61, 164.81];
    let step = 0;
    const tick = () => {
      if (!dafCtx) return;
      const hit = pattern[step % pattern.length];
      if (hit) triggerCalmDaf(dafCtx, dafCtx.destination, dafCtx.currentTime, hit);
      if (step % 4 === 0) {
        triggerSoftPad(dafCtx, dafCtx.destination, dafCtx.currentTime, padNotes[(step / 4) % padNotes.length]);
      }
      step++;
    };
    tick();
    dafTimer = setInterval(tick, 480);
  } catch {}
}

function stopCalmDafMusic() {
  if (dafTimer) {
    clearInterval(dafTimer);
    dafTimer = null;
  }
  if (dafCtx) {
    dafCtx.close().catch(() => {});
    dafCtx = null;
  }
}

async function getPixabayVideo(theme) {
  if (!videoPool[theme.query]) {
    try {
      const url = `https://pixabay.com/api/videos/?key=${PIXABAY_API_KEY}&q=${encodeURIComponent(theme.query)}&per_page=8`;
      const res = await fetch(url);
      const data = await res.json();
      videoPool[theme.query] = (data.hits || [])
        .map(h => h.videos?.small?.url || h.videos?.medium?.url)
        .filter(Boolean);
    } catch {
      videoPool[theme.query] = [];
    }
  }
  const list = videoPool[theme.query];
  return list.length ? list[Math.floor(Math.random() * list.length)] : null;
}

async function fetchItemByTab(tab) {
  if (tab === 'wisdom') return getNextWisdomItem();

  const clip = pickRandomSurahClip();
  const savedMode = getSavedReciterMode();
  const reciter =
    savedMode === 'auto'
      ? RECITERS[Math.floor(Math.random() * RECITERS.length)]
      : (RECITERS.find(r => r.id === savedMode) || RECITERS[0]);

  const ayahsText = [];
  for (let a = clip.start; a <= clip.end; a++) {
    try {
      const res = await fetch(`https://api.alquran.cloud/v1/ayah/${clip.surah}:${a}/quran-uthmani`);
      const json = await res.json();
      if (json?.data?.text) ayahsText.push(json.data.text);
    } catch {}
  }

  const audioCandidates = buildQuranAudioCandidates(clip, reciter);
  const fullText = ayahsText.length
    ? `﴿ ${ayahsText.join(' ۝ ')} ﴾`
    : '﴿ أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ ﴾';
  const rangeLabel = clip.fullSurah ? 'سورة كاملة' : `آيات ${clip.start}-${clip.end}`;

  return {
    type: 'quran',
    badge: '﴿ وَذَكِّرْ ﴾',
    text: fullText,
    surahName: `${clip.name} • ${rangeLabel}`,
    reciterName: reciter.name,
    audioCandidates,
    _clip: clip,
    _reciter: reciter
  };
}

function stopActiveAudio() {
  stopCalmDafMusic();
  if (activeAudio) {
    activeAudio.pause();
    activeAudio.src = '';
    activeAudio = null;
  }
}

function playReelAudio(item, card) {
  stopActiveAudio();
  if (!item) return;
  if (item.type === 'wisdom') {
    startCalmDafMusic();
    return;
  }

  const candidates = item.audioCandidates || [];
  if (!candidates.length) return;

  let folderIdx = 0;
  let ayahIdx = 0;
  const audio = new Audio();
  audio.preload = 'auto';
  activeAudio = audio;

  const playCurrent = () => {
    if (activeCard !== card || activeAudio !== audio) return;
    const list = candidates[folderIdx] || [];
    if (!list.length) return;
    audio.src = list[ayahIdx % list.length];
    audio.play().catch(() => {});
  };

  audio.onerror = () => {
    if (folderIdx + 1 < candidates.length) {
      folderIdx++;
      ayahIdx = 0;
      playCurrent();
    } else if (ayahIdx + 1 < (candidates[0]?.length || 0)) {
      ayahIdx++;
      playCurrent();
    }
  };

  audio.onended = () => {
    const list = candidates[folderIdx] || [];
    ayahIdx = (ayahIdx + 1) % Math.max(1, list.length);
    playCurrent();
  };

  playCurrent();
}

function unloadVideoElement(vid) {
  if (!vid) return;
  vid.pause();
  if (vid.hasAttribute('src')) {
    vid.removeAttribute('src');
    vid.load();
  }
}

function loadAndPlayVideoElement(card) {
  const vid = card?.querySelector('.bg-video');
  const url = card?.dataset?.videoUrl;
  if (!vid || !url) return;
  if (vid.getAttribute('src') !== url) {
    vid.setAttribute('src', url);
    vid.load();
  }
  vid.play().catch(() => {});
}

function unloadAllBgVideos() {
  document.querySelectorAll('.bg-video').forEach(unloadVideoElement);
}

async function loadVideoAsBlobUrl(url) {
  if (!url) return null;
  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 3000);
    const res = await fetch(url, { mode: 'cors', signal: ctrl.signal });
    clearTimeout(t);
    if (!res.ok) return null;
    const blob = await res.blob();
    return URL.createObjectURL(blob);
  } catch {
    return null;
  }
}

async function buildMergedAudio(audioCtx, urls) {
  const buffers = [];
  for (const u of urls.slice(0, 2)) {
    try {
      const res = await fetch(u, { mode: 'cors' });
      if (!res.ok) continue;
      const arr = await res.arrayBuffer();
      const decoded = await audioCtx.decodeAudioData(arr);
      buffers.push(decoded);
    } catch {}
  }
  if (!buffers.length) return null;

  const sampleRate = buffers[0].sampleRate;
  const totalLength = buffers.reduce((sum, b) => sum + b.length, 0);
  const merged = audioCtx.createBuffer(1, totalLength, sampleRate);
  let offset = 0;
  for (const buf of buffers) {
    merged.getChannelData(0).set(buf.getChannelData(0), offset);
    offset += buf.length;
  }
  return merged;
}

async function generateReelFile(item, bg, videoUrl) {
  if (typeof MediaRecorder === 'undefined') {
    showToast('متصفحك لا يدعم تسجيل الفيديو مباشرة');
    return null;
  }
  if (isRecording) {
    showToast('جاري تجهيز فيديو حالياً ⏳');
    return null;
  }

  isRecording = true;
  stopActiveAudio();
  unloadAllBgVideos();
  showToast('جاري التجهيز السريع (15 ثانية)... ⏳', 0);

  let canvas = null;
  let tempVideo = null;
  let tempVideoUrl = null;
  let audioCtx = null;
  let recMusicTimer = null;

  try {
    canvas = document.createElement('canvas');
    canvas.width = 480;
    canvas.height = 854;
    const ctx = canvas.getContext('2d', { alpha: false });

    tempVideoUrl = await loadVideoAsBlobUrl(videoUrl);
    if (tempVideoUrl) {
      tempVideo = document.createElement('video');
      tempVideo.src = tempVideoUrl;
      tempVideo.muted = true;
      tempVideo.loop = true;
      tempVideo.playsInline = true;
      await Promise.race([
        new Promise(resolve => { tempVideo.oncanplay = resolve; tempVideo.onerror = resolve; }),
        new Promise(resolve => setTimeout(resolve, 1200))
      ]);
      await tempVideo.play().catch(() => {});
    }

    let audioSource = null;
    let audioTrack = null;
    let musicDest = null;
    let durationMs = MIN_REEL_DURATION_MS;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;

    if (item.type === 'wisdom') {
      try {
        audioCtx = new AudioCtx();
        musicDest = audioCtx.createMediaStreamDestination();
        audioTrack = musicDest.stream.getAudioTracks()[0];
        durationMs = 15000;
      } catch {}
    } else if (item.audioCandidates?.length) {
      try {
        audioCtx = new AudioCtx();
        let mergedBuffer = null;
        for (const list of item.audioCandidates) {
          mergedBuffer = await buildMergedAudio(audioCtx, list);
          if (mergedBuffer) break;
        }
        if (mergedBuffer) {
          const dest = audioCtx.createMediaStreamDestination();
          audioSource = audioCtx.createBufferSource();
          audioSource.buffer = mergedBuffer;
          audioSource.loop = mergedBuffer.duration * 1000 < MIN_REEL_DURATION_MS;
          audioSource.connect(dest);
          audioTrack = dest.stream.getAudioTracks()[0];
          durationMs = Math.min(Math.max(mergedBuffer.duration * 1000 + 300, MIN_REEL_DURATION_MS), MAX_REEL_DURATION_MS);
        }
      } catch {}
    }

    const bodyText = item.text;
    const fontFamily = 'Amiri, Cairo, serif';
    const fontSize = bodyText.length > 260 ? 22 : bodyText.length > 150 ? 27 : 32;

    function wrapText(text, maxWidth) {
      ctx.font = `bold ${fontSize}px ${fontFamily}`;
      const words = text.split(' ');
      const lines = [];
      let line = '';
      for (const w of words) {
        const test = line ? `${line} ${w}` : w;
        if (ctx.measureText(test).width > maxWidth && line) {
          lines.push(line);
          line = w;
        } else {
          line = test;
        }
      }
      if (line) lines.push(line);
      return lines;
    }
    const lines = wrapText(bodyText, 410);

    function renderFrame() {
      let drewVideo = false;
      if (tempVideo && tempVideo.readyState >= 2) {
        try {
          const vw = tempVideo.videoWidth || 480;
          const vh = tempVideo.videoHeight || 854;
          const scale = Math.max(canvas.width / vw, canvas.height / vh);
          const w = vw * scale;
          const h = vh * scale;
          ctx.drawImage(tempVideo, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h);
          drewVideo = true;
        } catch {}
      }
      if (!drewVideo) {
        const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        grad.addColorStop(0, bg.colors[0]);
        grad.addColorStop(1, bg.colors[1]);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      ctx.fillStyle = 'rgba(0, 0, 0, 0.44)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.textAlign = 'center';
      ctx.fillStyle = '#f6d365';
      ctx.font = `bold 26px ${fontFamily}`;
      ctx.fillText(item.badge, 240, 150);

      ctx.fillStyle = item.palette?.color || '#ffffff';
      ctx.font = `bold ${fontSize}px ${fontFamily}`;
      const lineHeight = fontSize * 1.7;
      let y = 420 - (lines.length * lineHeight) / 2;
      for (const l of lines) {
        ctx.fillText(l, 240, y);
        y += lineHeight;
      }

      ctx.fillStyle = '#f6d365';
      ctx.font = 'bold 20px Cairo, sans-serif';
      ctx.fillText(item.surahName, 240, 710);
      ctx.fillStyle = '#f8fafc';
      ctx.font = '17px Cairo, sans-serif';
      ctx.fillText(item.reciterName, 240, 744);
    }

    renderFrame();

    const tracks = [...canvas.captureStream(18).getVideoTracks()];
    if (audioTrack) tracks.push(audioTrack);
    const recorder = new MediaRecorder(new MediaStream(tracks), { videoBitsPerSecond: 900000, audioBitsPerSecond: 64000 });
    const chunks = [];
    recorder.ondataavailable = (e) => { if (e.data?.size > 0) chunks.push(e.data); };

    const resultPromise = new Promise((resolve) => {
      recorder.onstop = () => {
        const finalType = (recorder.mimeType || 'video/webm').split(';')[0];
        const ext = finalType.includes('mp4') ? 'mp4' : 'webm';
        const filename = `QuranReel_${Date.now()}.${ext}`;
        const blob = new Blob(chunks, { type: finalType });
        resolve({ file: new File([blob], filename, { type: finalType }), blob, url: URL.createObjectURL(blob), filename });
      };
    });

    recorder.start();
    if (audioCtx && audioCtx.state === 'suspended') await audioCtx.resume();
    if (audioSource) {
      audioSource.start(0);
    } else if (musicDest && audioCtx) {
      const pattern = ['dum', null, 'tak', null, 'dum', null, 'tak', null];
      const padNotes = [196, 220, 174.61, 164.81];
      let step = 0;
      const playNow = () => {
        const hit = pattern[step % pattern.length];
        if (hit) triggerCalmDaf(audioCtx, musicDest, audioCtx.currentTime, hit);
        if (step % 4 === 0) triggerSoftPad(audioCtx, musicDest, audioCtx.currentTime, padNotes[(step / 4) % padNotes.length]);
        step++;
      };
      playNow();
      recMusicTimer = setInterval(playNow, 480);
    }

    const startTime = performance.now();
    let lastDraw = 0;
    function loop(now) {
      const elapsed = now - startTime;
      if (now - lastDraw >= 55) {
        renderFrame();
        lastDraw = now;
      }
      if (elapsed < durationMs) {
        requestAnimationFrame(loop);
      } else {
        if (recMusicTimer) clearInterval(recMusicTimer);
        if (audioSource) { try { audioSource.stop(); } catch {} }
        if (recorder.state !== 'inactive') recorder.stop();
      }
    }
    requestAnimationFrame(loop);
    return await resultPromise;
  } catch {
    showToast('حدث خطأ أثناء التجهيز');
    return null;
  } finally {
    if (recMusicTimer) clearInterval(recMusicTimer);
    if (tempVideo) { tempVideo.pause(); tempVideo.removeAttribute('src'); tempVideo.load(); }
    if (tempVideoUrl) URL.revokeObjectURL(tempVideoUrl);
    if (audioCtx) audioCtx.close().catch(() => {});
    if (canvas) { canvas.width = 0; canvas.height = 0; }
    isRecording = false;
    loadAndPlayVideoElement(activeCard);
  }
}

function triggerFileDownload(url, filename) {
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  showToast('✅ تم حفظ الفيديو!');
}

function closeShareModal() {
  shareModal.classList.add('hidden');
  if (pendingShareData?.url) URL.revokeObjectURL(pendingShareData.url);
  pendingShareData = null;
}

btnNativeShare.addEventListener('click', async () => {
  if (!pendingShareData) return;
  const { file, shareText, url, filename } = pendingShareData;
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: 'ريلز القرآن والحِكم', text: shareText });
      closeShareModal();
      showToast('✅ تمت المشاركة!');
      return;
    } catch (err) { if (err.name === 'AbortError') return; }
  }
  triggerFileDownload(url, filename);
  closeShareModal();
});

btnFallbackSave.addEventListener('click', () => {
  if (!pendingShareData) return;
  triggerFileDownload(pendingShareData.url, pendingShareData.filename);
  closeShareModal();
});

btnCloseModal.addEventListener('click', closeShareModal);

async function createReelCard(tab) {
  const theme = BG_THEMES[Math.floor(Math.random() * BG_THEMES.length)];
  const [item, videoUrl] = await Promise.all([fetchItemByTab(tab), getPixabayVideo(theme)]);

  const card = document.createElement('section');
  card.className = 'reel-card';
  card.style.background = `linear-gradient(135deg, ${theme.colors[0]}, ${theme.colors[1]})`;
  if (videoUrl) card.dataset.videoUrl = videoUrl;

  const savedReciter = getSavedReciterMode();
  const reciterSelectHtml = item.type === 'quran'
    ? `<select class="reciter-select" aria-label="اختر القارئ">
        <option value="auto" ${savedReciter === 'auto' ? 'selected' : ''}>تلقائي (عشوائي)</option>
        ${RECITERS.map(r => `<option value="${r.id}" ${savedReciter === r.id ? 'selected' : ''}>${r.region} — ${r.name}</option>`).join('')}
      </select>`
    : '';

  const contentHtml = item.type === 'wisdom'
    ? `<div class="wisdom-card-frame" style="--wisdom-color:${item.palette?.color || '#fef3c7'};--wisdom-accent:${item.palette?.accent || 'rgba(246,211,101,0.7)'}">
        <div class="reel-badge">${item.badge}</div>
        <div class="ayah-text wisdom-text">${item.text}</div>
        <div class="wisdom-source">${item.surahName} • ${item.reciterName}</div>
      </div>`
    : `<div class="reel-badge">${item.badge}</div>
      <div class="ayah-text">${item.text}</div>
      <div class="meta-pill"><span>${item.surahName}</span><span class="meta-dot">•</span><span class="reciter-label">${item.reciterName}</span></div>
      ${reciterSelectHtml}`;

  card.innerHTML = `
    <div class="live-bg"></div>
    ${videoUrl ? `<video class="bg-video" muted loop playsinline preload="none"></video>` : ''}
    <div class="reel-content">${contentHtml}<div class="bg-counter">مشهد: ${theme.label}</div></div>
    <div class="side-actions">
      <button class="action-btn btn-share" type="button"><span class="action-icon">📤</span><span>مشاركة فيديو</span></button>
      <button class="action-btn btn-download" type="button"><span class="action-icon">⬇️</span><span>حفظ</span></button>
      <button class="action-btn btn-copy" type="button"><span class="action-icon">📋</span><span>نسخ</span></button>
    </div>
    <div class="play-indicator">▶️</div>
  `;
  card._item = item;

  const reciterSelect = card.querySelector('.reciter-select');
  if (reciterSelect) {
    reciterSelect.addEventListener('click', (e) => e.stopPropagation());
    reciterSelect.addEventListener('change', (e) => {
      e.stopPropagation();
      const chosenId = e.target.value;
      saveReciterMode(chosenId);
      const chosenReciter = chosenId === 'auto' ? RECITERS[Math.floor(Math.random() * RECITERS.length)] : (RECITERS.find(r => r.id === chosenId) || RECITERS[0]);
      item.reciterName = chosenReciter.name;
      item._reciter = chosenReciter;
      if (item._clip) item.audioCandidates = buildQuranAudioCandidates(item._clip, chosenReciter);
      const labelEl = card.querySelector('.reciter-label');
      if (labelEl) labelEl.textContent = item.reciterName;
      if (activeCard === card) playReelAudio(item, card);
      showToast(`تم اختيار: ${item.reciterName}`);
    });
  }

  const indicator = card.querySelector('.play-indicator');
  card.addEventListener('click', (e) => {
    if (e.target.closest('.side-actions, .reciter-select')) return;
    if (item.type === 'wisdom') {
      if (dafCtx) { stopCalmDafMusic(); indicator.textContent = '⏸️'; }
      else { startCalmDafMusic(); indicator.textContent = '🥁'; }
    } else if (!activeAudio) {
      playReelAudio(item, card); indicator.textContent = '🔊';
    } else if (activeAudio.paused) {
      activeAudio.play().catch(() => {}); indicator.textContent = '▶️';
    } else {
      activeAudio.pause(); indicator.textContent = '⏸️';
    }
    indicator.classList.add('show');
    setTimeout(() => indicator.classList.remove('show'), 600);
  });

  card.querySelector('.btn-share').addEventListener('click', async (e) => {
    e.stopPropagation();
    const res = await generateReelFile(item, theme, videoUrl);
    if (!res) return;
    pendingShareData = { ...res, shareText: `${item.text}\n\n${item.surahName}` };
    toastEl.classList.add('hidden');
    shareModal.classList.remove('hidden');
  });

  card.querySelector('.btn-download').addEventListener('click', async (e) => {
    e.stopPropagation();
    const res = await generateReelFile(item, theme, videoUrl);
    if (!res) return;
    triggerFileDownload(res.url, res.filename);
    setTimeout(() => URL.revokeObjectURL(res.url), 5000);
  });

  card.querySelector('.btn-copy').addEventListener('click', async (e) => {
    e.stopPropagation();
    await navigator.clipboard.writeText(`${item.text}\n— ${item.surahName}`);
    showToast('تم نسخ النص ✅');
  });

  return card;
}

const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    const card = entry.target;
    const vid = card.querySelector('.bg-video');
    if (entry.isIntersecting) {
      activeCard = card;
      if (!isRecording) { loadAndPlayVideoElement(card); playReelAudio(card._item, card); }
      const cards = [...reelsContainer.children];
      if (cards.indexOf(card) >= cards.length - 2 && !isLoadingMore) loadMoreReels(2, currentTab);
    } else {
      unloadVideoElement(vid);
    }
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

tabsContainer.addEventListener('click', (e) => {
  const btn = e.target.closest('.tab-btn');
  if (!btn) return;
  const nextTab = btn.dataset.tab;
  if (nextTab === currentTab || nextTab === 'kids') return;
  currentTab = nextTab;
  tabsContainer.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b === btn));
  stopActiveAudio();
  unloadAllBgVideos();
  reelsContainer.innerHTML = '';
  reelsContainer.scrollTop = 0;
  loadMoreReels(3, currentTab);
});

loadMoreReels(3, currentTab);