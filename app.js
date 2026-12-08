const API_BASE = 'https://api.alquran.cloud/v1';

// رقم الواتساب الخاص بمتابعة التسميع مع الشيوخ
const WHATSAPP_NUMBER = '201208882667';

let allSurahs = [];
let currentSurahNumber = 1;
let currentSurahName = 'سورة الفاتحة';
let isReciteMode = false;
let isListening = false;
let recognition = null;
let fontSize = parseInt(localStorage.getItem('quranFontSize')) || 28;

// عناصر الواجهة
const surahListEl = document.getElementById('surah-list');
const ayahsContainer = document.getElementById('ayahs-container');
const currentSurahTitle = document.getElementById('current-surah-title');
const bannerSurahName = document.getElementById('banner-surah-name');
const bannerSurahInfo = document.getElementById('banner-surah-info');
const bismillahEl = document.getElementById('bismillah');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');
const micBtn = document.getElementById('mic-btn');
const speechLiveBox = document.getElementById('speech-live-box');
const speechTranscript = document.getElementById('speech-transcript');

document.addEventListener('DOMContentLoaded', async () => {
    applySavedSettings();
    setupSpeechRecognition();
    await fetchSurahList();
    const savedSurah = parseInt(localStorage.getItem('lastSurah')) || 1;
    loadSurah(savedSurah);
});

function applySavedSettings() {
    document.documentElement.style.setProperty('--quran-size', `${fontSize}px`);
    const savedTheme = localStorage.getItem('quranTheme') || 'theme-paper';
    document.body.className = savedTheme;
}

// دالة إزالة التشكيل وتوحيد الحروف العربية لمقارنة صوت القارئ بالنص القرآني بدقة
function normalizeArabic(text) {
    return text
        .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, '') // إزالة التشكيل وعلامات الوقف
        .replace(/[أإآٱ]/g, 'ا')
        .replace(/ى/g, 'ي')
        .replace(/ة/g, 'ه')
        .replace(/[^\u0621-\u064A\s]/g, '')
        .replace(/\s+/g, ' ')
        .trim();
}

// إعداد محرك التعرف على الصوت (الميكروفون)
function setupSpeechRecognition() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
        micBtn.style.display = 'none';
        return;
    }

    recognition = new SpeechRecognition();
    recognition.lang = 'ar-SA';
    recognition.continuous = true;
    recognition.interimResults = true;

    recognition.onresult = (event) => {
        let spokenText = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
            spokenText += event.results[i][0].transcript + ' ';
        }
        speechTranscript.textContent = `سمعتك تقول: "${spokenText.trim()}"`;
        checkRecitationMatch(spokenText);
    };

    recognition.onerror = (event) => {
        if (event.error === 'not-allowed') {
            showToast('يرجى السماح للمتصفح باستخدام الميكروفون (يعمل عند رفع الموقع على HTTPS)');
            stopListening();
        }
    };

    recognition.onend = () => {
        if (isListening) {
            recognition.start(); // استمرار الاستماع تلقائياً
        }
    };
}

// مطابقة الكلام المنطوق مع الآيات المخفية وإظهارها تلقائياً
function checkRecitationMatch(spokenText) {
    const cleanSpoken = normalizeArabic(spokenText);
    if (cleanSpoken.length < 4) return;

    const ayahElements = document.querySelectorAll('.ayah-item');
    ayahElements.forEach(el => {
        const cleanAyah = el.dataset.cleanText;
        // التحقق من تطابق جزء كافٍ من الآية (أول 3 كلمات أو تطابق كامل)
        const ayahWords = cleanAyah.split(' ');
        const keyPhrase = ayahWords.slice(0, Math.min(3, ayahWords.length)).join(' ');

        if (cleanSpoken.includes(keyPhrase) || cleanAyah.includes(cleanSpoken)) {
            if (el.classList.contains('hidden-ayah')) {
                el.classList.remove('hidden-ayah');
                el.classList.add('verified-ayah');
                showToast('أحسنت! تم إظهار الآية تلقائياً ✓');
            }
        }
    });
}

function startListening() {
    if (!recognition) {
        showToast('متصفحك لا يدعم التعرف الصوتي، جرب Google Chrome');
        return;
    }
    // تفعيل وضع التسميع تلقائياً عند تشغيل المايك
    if (!isReciteMode) {
        toggleReciteMode(true);
    }
    isListening = true;
    recognition.start();
    micBtn.classList.add('listening');
    micBtn.textContent = '🛑 إيقاف المايك';
    speechLiveBox.classList.remove('hidden');
}

function stopListening() {
    isListening = false;
    if (recognition) recognition.stop();
    micBtn.classList.remove('listening');
    micBtn.textContent = '🎤 ابدأ التسميع';
    speechLiveBox.classList.add('hidden');
}

micBtn.onclick = () => {
    if (isListening) {
        stopListening();
    } else {
        startListening();
    }
};

async function fetchSurahList() {
    try {
        const res = await fetch(`${API_BASE}/surah`);
        const data = await res.json();
        allSurahs = data.data;
        renderSurahList(allSurahs);
    } catch (err) {
        surahListEl.innerHTML = '<li style="padding:16px">تأكد من اتصالك بالإنترنت</li>';
    }
}

function renderSurahList(surahs) {
    surahListEl.innerHTML = '';
    surahs.forEach(surah => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${surah.number}. ${surah.name}</span>
            <small>${surah.numberOfAyahs} آية</small>
        `;
        li.onclick = () => {
            loadSurah(surah.number);
            toggleSidebar(false);
        };
        surahListEl.appendChild(li);
    });
}

async function loadSurah(number) {
    if (number < 1 || number > 114) return;
    currentSurahNumber = number;
    ayahsContainer.innerHTML = '<div class="loader">جاري تحميل مصحف المدينة...</div>';

    try {
        const res = await fetch(`${API_BASE}/surah/${number}/quran-uthmani`);
        const data = await res.json();
        const surah = data.data;

        currentSurahName = surah.name;
        currentSurahTitle.textContent = surah.name;
        bannerSurahName.textContent = surah.name;
        const type = surah.revelationType === 'Meccan' ? 'مكية' : 'مدنية';
        bannerSurahInfo.textContent = `${type} - عدد آياتها ${surah.numberOfAyahs}`;

        bismillahEl.style.display = (number === 1 || number === 9) ? 'none' : 'block';

        ayahsContainer.innerHTML = '';
        surah.ayahs.forEach(ayah => {
            let text = ayah.text;
            if (number !== 1 && ayah.numberInSurah === 1) {
                text = text.replace('بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ ', '');
            }

            const span = document.createElement('span');
            span.className = 'ayah-item' + (isReciteMode ? ' hidden-ayah' : '');
            span.dataset.cleanText = normalizeArabic(text);
            span.innerHTML = `${text} <span class="ayah-num">﴿${ayah.numberInSurah}﴾</span> `;

            span.onclick = () => {
                if (isReciteMode) {
                    span.classList.toggle('hidden-ayah');
                } else {
                    openTafsir(number, ayah.numberInSurah, text);
                }
            };

            ayahsContainer.appendChild(span);
        });

        window.scrollTo({ top: 0, behavior: 'smooth' });
        localStorage.setItem('lastSurah', number);

    } catch (err) {
        ayahsContainer.innerHTML = '<div class="loader">حدث خطأ في التحميل، تأكد من الإنترنت.</div>';
    }
}

// وضع التسميع الغيبي
const reciteBtn = document.getElementById('recite-mode-btn');
const reciteBanner = document.getElementById('recite-banner');

function toggleReciteMode(forceState) {
    isReciteMode = typeof forceState === 'boolean' ? forceState : !isReciteMode;
    document.body.classList.toggle('recite-mode', isReciteMode);
    reciteBtn.classList.toggle('active', isReciteMode);
    reciteBanner.classList.toggle('hidden', !isReciteMode);

    document.querySelectorAll('.ayah-item').forEach(el => {
        el.classList.toggle('hidden-ayah', isReciteMode);
        el.classList.remove('verified-ayah');
    });

    if (!isReciteMode && isListening) {
        stopListening();
    }
}

reciteBtn.onclick = () => toggleReciteMode();

document.getElementById('reveal-all-btn').onclick = () => {
    document.querySelectorAll('.ayah-item').forEach(el => {
        el.classList.remove('hidden-ayah');
    });
};

// التفسير الميسر
const tafsirModal = document.getElementById('tafsir-modal');
const tafsirTitle = document.getElementById('tafsir-title');
const tafsirAyahText = document.getElementById('tafsir-ayah-text');
const tafsirBodyText = document.getElementById('tafsir-body-text');

async function openTafsir(surahNum, ayahNum, ayahText) {
    tafsirTitle.textContent = `التفسير الميسر - ${currentSurahName} (آية ${ayahNum})`;
    tafsirAyahText.textContent = ayahText;
    tafsirBodyText.textContent = 'جاري جلب التفسير الميسر...';
    tafsirModal.classList.remove('hidden');

    try {
        const res = await fetch(`${API_BASE}/ayah/${surahNum}:${ayahNum}/ar.muyassar`);
        const data = await res.json();
        tafsirBodyText.textContent = data.data.text;
    } catch (err) {
        tafsirBodyText.textContent = 'تعذر تحميل التفسير حالياً، تأكد من اتصالك بالإنترنت.';
    }
}

document.getElementById('close-tafsir').onclick = () => tafsirModal.classList.add('hidden');

// نافذة أحكام التجويد ومخارج الحروف
const tajweedModal = document.getElementById('tajweed-modal');
document.getElementById('tajweed-guide-btn').onclick = () => tajweedModal.classList.remove('hidden');
document.getElementById('close-tajweed').onclick = () => tajweedModal.classList.add('hidden');

// ربط الواتساب لمتابعة التسميع مع الشيوخ
document.getElementById('whatsapp-btn').onclick = () => {
    const message = `السلام عليكم ورحمة الله وبركاته، أرغب في متابعة التسميع عبر زوم. أنا أراجع حالياً: ${currentSurahName}`;
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
};

// القائمة الجانبية والبحث
function toggleSidebar(show) {
    sidebar.classList.toggle('open', show);
    overlay.classList.toggle('show', show);
}

document.getElementById('menu-btn').onclick = () => toggleSidebar(true);
document.getElementById('close-sidebar').onclick = () => toggleSidebar(false);
overlay.onclick = () => toggleSidebar(false);

document.getElementById('surah-search').oninput = (e) => {
    const term = e.target.value.trim();
    const filtered = allSurahs.filter(s => s.name.includes(term));
    renderSurahList(filtered);
};

// الخط والمظهر
document.getElementById('font-increase').onclick = () => {
    if (fontSize < 44) {
        fontSize += 2;
        document.documentElement.style.setProperty('--quran-size', `${fontSize}px`);
        localStorage.setItem('quranFontSize', fontSize);
    }
};

document.getElementById('font-decrease').onclick = () => {
    if (fontSize > 18) {
        fontSize -= 2;
        document.documentElement.style.setProperty('--quran-size', `${fontSize}px`);
        localStorage.setItem('quranFontSize', fontSize);
    }
};

document.getElementById('theme-toggle').onclick = () => {
    const isDark = document.body.classList.contains('theme-dark');
    const newTheme = isDark ? 'theme-paper' : 'theme-dark';
    document.body.className = newTheme;
    localStorage.setItem('quranTheme', newTheme);
};

document.getElementById('prev-surah').onclick = () => loadSurah(currentSurahNumber - 1);
document.getElementById('next-surah').onclick = () => loadSurah(currentSurahNumber + 1);

document.getElementById('save-bookmark-btn').onclick = () => {
    localStorage.setItem('bookmarkedSurah', currentSurahNumber);
    showToast('تم حفظ علامة القراءة في هذه السورة 🔖');
};

document.getElementById('bookmark-go-btn').onclick = () => {
    const saved = parseInt(localStorage.getItem('bookmarkedSurah'));
    if (saved) {
        loadSurah(saved);
        showToast('تم الانتقال لعلامتك المحفوظة');
    } else {
        showToast('لم تقم بحفظ أي علامة بعد');
    }
};

function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2500);
}