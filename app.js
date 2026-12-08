const API_BASE = 'https://api.alquran.cloud/v1';
const AUDIO_CDN = 'https://cdn.islamic.network/quran/audio/128';
const WHATSAPP_NUMBER = '201208882667';

let allSurahs = [];
let currentSurahNumber = 1;
let currentSurahName = 'سورة الفاتحة';
let currentSurahAyahs = [];
let showFullBaqarah = false;

let isReciteMode = false;
let isListening = false;
let recognition = null;
let targetAyahIndex = 0;
let silenceTimer = null;
let silenceCountdownInterval = null;
let silenceSecondsLeft = 5;
let correctCount = 0;
let wrongCount = 0;

// متغيرات مشغل الصوت للـ 10 قراء
let isPlayingAudio = false;
let audioPlaylist = [];
let currentAudioIdx = 0;

let fontSize = parseInt(localStorage.getItem('quranFontSize')) || 28;
let showTajweedColors = localStorage.getItem('showTajweedColors') !== 'false';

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
const silenceBadge = document.getElementById('silence-timer-badge');
const feedbackIcon = document.getElementById('recite-feedback-icon');
const quranAudio = document.getElementById('quran-audio');

document.addEventListener('DOMContentLoaded', async () => {
    applySavedSettings();
    updateOnlineStatus();
    window.addEventListener('online', updateOnlineStatus);
    window.addEventListener('offline', updateOnlineStatus);

    setupSpeechRecognition();
    setupAudioPlayerControls();
    await fetchSurahList();
    const savedSurah = parseInt(localStorage.getItem('lastSurah')) || 1;
    loadSurah(savedSurah);
});

function updateOnlineStatus() {
    const badge = document.getElementById('offline-badge');
    if (navigator.onLine) {
        badge.textContent = '🟢 متصل';
    } else {
        badge.textContent = '🟠 وضع أوفلاين (بدون إنترنت)';
    }
}

function applySavedSettings() {
    document.documentElement.style.setProperty('--quran-size', `${fontSize}px`);
    const savedTheme = localStorage.getItem('quranTheme') || 'theme-paper';
    document.body.className = savedTheme;
    if (showTajweedColors) {
        document.body.classList.add('show-tajweed');
        document.getElementById('tajweed-colors-btn').classList.add('active');
    } else {
        document.getElementById('tajweed-colors-btn').classList.remove('active');
    }
}

// ==========================================
// 1. تلوين أحكام التجويد تلقائياً في النص
// ==========================================
function applyTajweedHighlight(text) {
    let html = text;
    // الإقلاب: نون ساكنة أو تنوين متبوع بباء أو ميم صغيرة ۢ
    html = html.replace(/([نًٌٍ][ْ]?[\s]*ب[^\s]*|[^\s]*ۢ[^\s]*)/g, '<span class="tj-iqlab">$1</span>');
    // الإدغام بغنة: نون ساكنة أو تنوين متبوع بـ (ي ن م و) مشددة أو غير مشددة
    html = html.replace(/([نًٌٍ][ْ]?[\s]+[ينمو][ّ]?[^\s]*)/g, '<span class="tj-idgham">$1</span>');
    // الإخفاء الحقيقي: نون ساكنة مجردة متبوعة بحروف الإخفاء
    html = html.replace(/(ن[\s]+[تثجدذزسشصضطظفقك][^\s]*)/g, '<span class="tj-ikhfa">$1</span>');
    // القلقلة: ق ط ب ج د ساكنة
    html = html.replace(/([قطبجد]ْ)/g, '<span class="tj-qalqalah">$1</span>');
    // المدود: علامة المد الطويل ٓ
    html = html.replace(/([^\s]*ٓ[^\s]*)/g, '<span class="tj-madd">$1</span>');
    return html;
}

// ==========================================
// 2. إصلاح جذري للمايك + توحيد الرسم العثماني + مؤقت 5 ثوانٍ + أصوات
// ==========================================
function normalizeArabic(text) {
    return text
        .replace(/الٓمٓ/g, 'الم الف لام ميم')
        .replace(/الٓمٓصٓ/g, 'المص الف لام ميم صاد')
        .replace(/الٓر/g, 'الر الف لام را')
        .replace(/كهيعص/g, 'كهيعص كاف ها يا عين صاد')
        .replace(/حٰمٓ/g, 'حم حا ميم')
        .replace(/يٰسٓ/g, 'يس ياسين')
        .replace(/طٰهٰ/g, 'طه طاها')
        .replace(/[\u064B-\u065F\u06D6-\u06ED]/g, '') // حذف التشكيل وعلامات الوقف
        .replace(/\u0670/g, 'ا') // تحويل الألف الخنجرية (مثل الرَّحْمَٰنِ -> الرحمان)
        .replace(/[أإآٱ]/g, 'ا')
        .replace(/ى/g, 'ي')
        .replace(/ة/g, 'ه')
        .replace(/ؤ/g, 'و')
        .replace(/ئ/g, 'ي')
        .replace(/[^\u0621-\u064A\s]/g, '')
        .replace(/\s+/g, ' ')
        .trim();
}

// توليد أصوات التنبيه (صح أخضر / خطأ أحمر) برمجياً بدون تأخير
function playFeedbackTone(type) {
    try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);

        if (type === 'success') {
            osc.type = 'sine';
            osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
            osc.frequency.setValueAtTime(880, ctx.currentTime + 0.12); // A5
            gain.gain.setValueAtTime(0.2, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
            osc.start();
            osc.stop(ctx.currentTime + 0.35);
        } else {
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(220, ctx.currentTime);
            osc.frequency.setValueAtTime(165, ctx.currentTime + 0.15);
            gain.gain.setValueAtTime(0.18, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
            osc.start();
            osc.stop(ctx.currentTime + 0.35);
        }
    } catch (e) {}
}

function resetSilenceTimer() {
    clearTimeout(silenceTimer);
    clearInterval(silenceCountdownInterval);
    if (!isListening) return;

    silenceSecondsLeft = 5;
    silenceBadge.textContent = `إظهار تلقائي خلال: ${silenceSecondsLeft}ث`;

    silenceCountdownInterval = setInterval(() => {
        silenceSecondsLeft--;
        if (silenceSecondsLeft > 0) {
            silenceBadge.textContent = `إظهار تلقائي خلال: ${silenceSecondsLeft}ث`;
        }
    }, 1000);

    silenceTimer = setTimeout(() => {
        if (!isListening) return;
        const items = getActiveAyahElements();
        if (targetAyahIndex < items.length) {
            const currentEl = items[targetAyahIndex];
            currentEl.classList.remove('hidden-ayah', 'active-target');
            speechTranscript.textContent = '⏱️ تم إظهار الآية بعد 5 ثوانٍ من الصمت — أكمل التسميع';
            targetAyahIndex++;
            highlightNextTargetAyah();
            resetSilenceTimer();
        }
    }, 5000);
}

function getActiveAyahElements() {
    if (!document.getElementById('opening-spread').classList.contains('hidden')) {
        return Array.from(document.querySelectorAll('#opening-spread .ayah-item'));
    }
    return Array.from(document.querySelectorAll('#ayahs-container .ayah-item'));
}

function highlightNextTargetAyah() {
    const items = getActiveAyahElements();
    items.forEach(el => el.classList.remove('active-target'));
    while (targetAyahIndex < items.length && !items[targetAyahIndex].classList.contains('hidden-ayah')) {
        targetAyahIndex++;
    }
    if (targetAyahIndex < items.length) {
        items[targetAyahIndex].classList.add('active-target');
        items[targetAyahIndex].scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
        showToast('ما شاء الله! أتممت تسميع الصفحة بالكامل 🎉');
        stopListening();
    }
}

function setupSpeechRecognition() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
        micBtn.style.display = 'none';
        return;
    }

    recognition = new SpeechRecognition();
    recognition.lang = 'ar-SA';
    recognition.continuous = false; // إعادة التشغيل السريع بعد كل جملة لمنع تراكم النص وتعلقه
    recognition.interimResults = true;

    recognition.onresult = (event) => {
        resetSilenceTimer(); // إعادة ضبط عداد الـ 5 ثوانٍ بمجرد سماع صوت
        let currentTranscript = '';
        let isFinal = false;

        for (let i = event.resultIndex; i < event.results.length; i++) {
            currentTranscript += event.results[i][0].transcript + ' ';
            if (event.results[i].isFinal) isFinal = true;
        }

        const cleanSpoken = currentTranscript.trim();
        if (cleanSpoken) {
            speechTranscript.textContent = `سمعتك تقول: "${cleanSpoken}"`;
            evaluateCurrentAyah(cleanSpoken, isFinal);
        }
    };

    recognition.onerror = (event) => {
        if (event.error === 'not-allowed') {
            showToast('يرجى السماح للمتصفح باستخدام الميكروفون');
            stopListening();
        }
    };

    recognition.onend = () => {
        if (isListening) {
            try { recognition.start(); } catch (e) {}
        }
    };
}

function evaluateCurrentAyah(spokenText, isFinal) {
    const items = getActiveAyahElements();
    if (targetAyahIndex >= items.length) return;

    const currentEl = items[targetAyahIndex];
    const targetClean = currentEl.dataset.cleanText;
    const spokenClean = normalizeArabic(spokenText);
    if (spokenClean.length < 2) return;

    const targetWords = targetClean.split(' ');
    const spokenWords = spokenClean.split(' ');

    // حساب نسبة تطابق الكلمات مع مراعاة الألف الخنجرية (الرحمن / الرحمان)
    let matchedWords = 0;
    targetWords.forEach(tw => {
        const twAlt = tw.replace(/ا/g, '');
        const found = spokenWords.some(sw => {
            const swAlt = sw.replace(/ا/g, '');
            return sw === tw || swAlt === twAlt || (tw.length >= 4 && sw.includes(tw.slice(0, 4)));
        });
        if (found) matchedWords++;
    });

    const matchRatio = matchedWords / targetWords.length;

    // إذا تطابق 55% فأكثر من كلمات الآية أو نطقها القارئ كاملة
    if (matchRatio >= 0.55 || (targetWords.length <= 2 && matchedWords >= 1)) {
        currentEl.classList.remove('hidden-ayah', 'active-target', 'wrong-ayah');
        currentEl.classList.add('verified-ayah');

        correctCount++;
        document.getElementById('score-correct').textContent = correctCount;
        feedbackIcon.textContent = '✓ صحيح';
        feedbackIcon.className = 'feedback-icon ok';
        playFeedbackTone('success');

        targetAyahIndex++;
        highlightNextTargetAyah();
        resetSilenceTimer();

        // إعادة تشغيل الجلسة لتفريغ الذاكرة للآية التالية
        try { recognition.stop(); } catch (e) {}
    } else if (isFinal && spokenWords.length >= Math.max(2, targetWords.length - 1)) {
        // نطق جملة كاملة ولكنها لا تطابق الآية المطلوبة -> خطأ أحمر + صوت خطأ
        currentEl.classList.add('wrong-ayah');
        wrongCount++;
        document.getElementById('score-wrong').textContent = wrongCount;
        feedbackIcon.textContent = '✗ خطأ، أعد المحاولة';
        feedbackIcon.className = 'feedback-icon err';
        playFeedbackTone('error');
        resetSilenceTimer();
    }
}

function startListening() {
    if (!recognition) {
        showToast('متصفحك لا يدعم التعرف الصوتي، استخدم Google Chrome');
        return;
    }
    if (!isReciteMode) {
        toggleReciteMode(true);
    }
    correctCount = 0;
    wrongCount = 0;
    document.getElementById('score-correct').textContent = '0';
    document.getElementById('score-wrong').textContent = '0';
    feedbackIcon.textContent = '';

    targetAyahIndex = 0;
    highlightNextTargetAyah();

    isListening = true;
    try { recognition.start(); } catch (e) {}
    micBtn.classList.add('listening');
    micBtn.textContent = '🛑 إيقاف المايك';
    speechLiveBox.classList.remove('hidden');
    resetSilenceTimer();
}

function stopListening() {
    isListening = false;
    clearTimeout(silenceTimer);
    clearInterval(silenceCountdownInterval);
    if (recognition) {
        try { recognition.stop(); } catch (e) {}
    }
    micBtn.classList.remove('listening');
    micBtn.textContent = '🎤 ابدأ التسميع';
    speechLiveBox.classList.add('hidden');
    getActiveAyahElements().forEach(el => el.classList.remove('active-target'));
}

micBtn.onclick = () => {
    if (isListening) stopListening();
    else startListening();
};

// ==========================================
// 3. مشغل الـ 10 قراء والاستماع المستمر
// ==========================================
function setupAudioPlayerControls() {
    const scopeSelect = document.getElementById('play-scope');
    const rangeInputs = document.getElementById('ayah-range-inputs');

    scopeSelect.onchange = () => {
        rangeInputs.classList.toggle('hidden', scopeSelect.value !== 'range');
    };

    document.getElementById('audio-panel-toggle').onclick = () => {
        document.getElementById('audio-player-bar').classList.toggle('collapsed');
    };

    document.getElementById('play-audio-btn').onclick = startReciterPlayback;
    document.getElementById('stop-audio-btn').onclick = stopReciterPlayback;
    document.getElementById('download-offline-btn').onclick = downloadCurrentSurahOffline;

    quranAudio.onended = () => {
        if (!isPlayingAudio) return;
        currentAudioIdx++;
        if (currentAudioIdx < audioPlaylist.length) {
            playTrackAtIndex(currentAudioIdx);
        } else if (document.getElementById('play-scope').value === 'khatmah' && currentSurahNumber < 114) {
            // الانتقال التلقائي للسورة التالية في وضع الختمة المستمرة
            loadSurah(currentSurahNumber + 1).then(() => {
                startReciterPlayback();
            });
        } else {
            stopReciterPlayback();
            showToast('انتهت التلاوة المباركة');
        }
    };
}

function startReciterPlayback() {
    if (!currentSurahAyahs.length) return;
    const reciter = document.getElementById('reciter-select').value;
    const scope = document.getElementById('play-scope').value;

    let ayahsToPlay = [...currentSurahAyahs];

    if (scope === 'range') {
        const from = Math.max(1, parseInt(document.getElementById('from-ayah').value) || 1);
        const to = Math.min(currentSurahAyahs.length, parseInt(document.getElementById('to-ayah').value) || currentSurahAyahs.length);
        ayahsToPlay = currentSurahAyahs.filter(a => a.numberInSurah >= from && a.numberInSurah <= to);
    }

    if (!ayahsToPlay.length) {
        showToast('تأكد من تحديد أرقام الآيات بشكل صحيح');
        return;
    }

    audioPlaylist = ayahsToPlay.map(ayah => ({
        url: `${AUDIO_CDN}/${reciter}/${ayah.number}.mp3`,
        numberInSurah: ayah.numberInSurah
    }));

    currentAudioIdx = 0;
    isPlayingAudio = true;
    document.getElementById('play-audio-btn').classList.add('hidden');
    document.getElementById('stop-audio-btn').classList.remove('hidden');
    document.getElementById('now-playing-info').classList.remove('hidden');

    playTrackAtIndex(0);
}

function playTrackAtIndex(idx) {
    const track = audioPlaylist[idx];
    if (!track) return;

    const reciterName = document.getElementById('reciter-select').selectedOptions[0].text;
    document.getElementById('now-playing-info').textContent =
        `🎧 يتلو الآن: ${reciterName} — ${currentSurahName} (آية ${track.numberInSurah})`;

    // تظليل الآية المقروءة حالياً
    document.querySelectorAll('.ayah-item').forEach(el => {
        el.classList.toggle('playing-ayah', parseInt(el.dataset.ayahNum) === track.numberInSurah);
    });

    const activeEl = document.querySelector(`.ayah-item[data-ayah-num="${track.numberInSurah}"]`);
    if (activeEl) activeEl.scrollIntoView({ behavior: 'smooth', block: 'center' });

    quranAudio.src = track.url;
    quranAudio.play().catch(() => {
        showToast('تعذر تشغيل الصوت، تأكد من الاتصال أو تحميل السورة أوفلاين');
    });
}

function stopReciterPlayback() {
    isPlayingAudio = false;
    quranAudio.pause();
    quranAudio.currentTime = 0;
    document.getElementById('play-audio-btn').classList.remove('hidden');
    document.getElementById('stop-audio-btn').classList.add('hidden');
    document.getElementById('now-playing-info').classList.add('hidden');
    document.querySelectorAll('.ayah-item').forEach(el => el.classList.remove('playing-ayah'));
}

// تحميل صوتيات ونص السورة الحالية للعمل بدون إنترنت (Offline Cache)
async function downloadCurrentSurahOffline() {
    if (!('caches' in window)) {
        showToast('متصفحك لا يدعم التخزين أوفلاين');
        return;
    }
    const reciter = document.getElementById('reciter-select').value;
    showToast(`جاري حفظ ${currentSurahName} للعمل بدون إنترنت...`);

    try {
        const cache = await caches.open('mushaf-offline-v2');
        await cache.add(`${API_BASE}/surah/${currentSurahNumber}/quran-uthmani`);

        for (const ayah of currentSurahAyahs) {
            const audioUrl = `${AUDIO_CDN}/${reciter}/${ayah.number}.mp3`;
            await cache.add(audioUrl).catch(() => {});
        }
        showToast(`✅ تم حفظ ${currentSurahName} بنجاح للاستماع والقراءة بدون إنترنت!`);
    } catch (e) {
        showToast('حدث خطأ أثناء الحفظ أوفلاين');
    }
}

// ==========================================
// 4. تحميل السور والواجهة المزخرفة للفاتحة وأوائل البقرة
// ==========================================
async function fetchSurahList() {
    const cacheKey = 'cached_surah_list';
    try {
        const res = await fetch(`${API_BASE}/surah`);
        const data = await res.json();
        allSurahs = data.data;
        localStorage.setItem(cacheKey, JSON.stringify(allSurahs));
        renderSurahList(allSurahs);
    } catch (err) {
        const cached = localStorage.getItem(cacheKey);
        if (cached) {
            allSurahs = JSON.parse(cached);
            renderSurahList(allSurahs);
        } else {
            surahListEl.innerHTML = '<li style="padding:16px">تأكد من اتصالك بالإنترنت لأول مرة</li>';
        }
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
            showFullBaqarah = false;
            loadSurah(surah.number);
            toggleSidebar(false);
        };
        surahListEl.appendChild(li);
    });
}

async function fetchSurahDataWithCache(number) {
    const localKey = `surah_uthmani_${number}`;
    try {
        const res = await fetch(`${API_BASE}/surah/${number}/quran-uthmani`);
        const data = await res.json();
        localStorage.setItem(localKey, JSON.stringify(data.data));
        return data.data;
    } catch (err) {
        const saved = localStorage.getItem(localKey);
        if (saved) return JSON.parse(saved);
        throw err;
    }
}

function buildAyahElement(ayah, surahNumber) {
    let text = ayah.text;
    if (surahNumber !== 1 && ayah.numberInSurah === 1) {
        text = text.replace('بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ ', '');
    }

    const span = document.createElement('span');
    span.className = 'ayah-item' + (isReciteMode ? ' hidden-ayah' : '');
    span.dataset.cleanText = normalizeArabic(text);
    span.dataset.ayahNum = ayah.numberInSurah;
    span.innerHTML = `${applyTajweedHighlight(text)} <span class="ayah-num">﴿${ayah.numberInSurah}﴾</span> `;

    span.onclick = () => {
        if (isReciteMode) {
            span.classList.toggle('hidden-ayah');
        } else {
            openTafsir(surahNumber, ayah.numberInSurah, text);
        }
    };
    return span;
}

async function loadSurah(number) {
    if (number < 1 || number > 114) return;
    currentSurahNumber = number;

    const openingSpreadEl = document.getElementById('opening-spread');
    const standardViewEl = document.getElementById('standard-mushaf-view');

    try {
        const surah = await fetchSurahDataWithCache(number);
        currentSurahName = surah.name;
        currentSurahAyahs = surah.ayahs;
        currentSurahTitle.textContent = surah.name;

        document.getElementById('from-ayah').value = 1;
        document.getElementById('to-ayah').value = surah.numberOfAyahs;
        document.getElementById('to-ayah').max = surah.numberOfAyahs;

        // عرض الواجهة المزخرفة المتقابلة عند فتح الفاتحة أو بداية البقرة
        if (number === 1 || (number === 2 && !showFullBaqarah)) {
            openingSpreadEl.classList.remove('hidden');
            standardViewEl.classList.add('hidden');

            const fatihaData = number === 1 ? surah : await fetchSurahDataWithCache(1);
            const baqarahData = number === 2 ? surah : await fetchSurahDataWithCache(2);

            const fatihaContainer = document.getElementById('opening-fatiha-ayahs');
            const baqarahContainer = document.getElementById('opening-baqarah-ayahs');
            fatihaContainer.innerHTML = '';
            baqarahContainer.innerHTML = '';

            fatihaData.ayahs.forEach(a => fatihaContainer.appendChild(buildAyahElement(a, 1)));
            baqarahData.ayahs.slice(0, 5).forEach(a => baqarahContainer.appendChild(buildAyahElement(a, 2)));
        } else {
            openingSpreadEl.classList.add('hidden');
            standardViewEl.classList.remove('hidden');

            bannerSurahName.textContent = surah.name;
            const type = surah.revelationType === 'Meccan' ? 'مكية' : 'مدنية';
            bannerSurahInfo.textContent = `${type} - عدد آياتها ${surah.numberOfAyahs}`;
            bismillahEl.style.display = (number === 1 || number === 9) ? 'none' : 'block';

            ayahsContainer.innerHTML = '';
            surah.ayahs.forEach(ayah => {
                ayahsContainer.appendChild(buildAyahElement(ayah, number));
            });
        }

        window.scrollTo({ top: 0, behavior: 'smooth' });
        localStorage.setItem('lastSurah', number);
    } catch (err) {
        ayahsContainer.innerHTML = '<div class="loader">يرجى الاتصال بالإنترنت لتحميل السورة لأول مرة، وبعدها ستعمل أوفلاين دائماً.</div>';
    }
}

document.getElementById('continue-baqarah-btn').onclick = () => {
    showFullBaqarah = true;
    loadSurah(2);
};

// زر تفعيل/إيقاف ألوان التجويد
document.getElementById('tajweed-colors-btn').onclick = () => {
    showTajweedColors = !showTajweedColors;
    document.body.classList.toggle('show-tajweed', showTajweedColors);
    document.getElementById('tajweed-colors-btn').classList.toggle('active', showTajweedColors);
    localStorage.setItem('showTajweedColors', showTajweedColors);
};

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
        el.classList.remove('verified-ayah', 'wrong-ayah', 'active-target');
    });

    if (!isReciteMode && isListening) {
        stopListening();
    }
}

reciteBtn.onclick = () => toggleReciteMode();

document.getElementById('reveal-all-btn').onclick = () => {
    document.querySelectorAll('.ayah-item').forEach(el => {
        el.classList.remove('hidden-ayah', 'active-target');
    });
    if (isListening) stopListening();
};

// التفسير الميسر
const tafsirModal = document.getElementById('tafsir-modal');
async function openTafsir(surahNum, ayahNum, ayahText) {
    document.getElementById('tafsir-title').textContent = `التفسير الميسر - آية ${ayahNum}`;
    document.getElementById('tafsir-ayah-text').textContent = ayahText;
    document.getElementById('tafsir-body-text').textContent = 'جاري جلب التفسير الميسر...';
    tafsirModal.classList.remove('hidden');

    const cacheKey = `tafsir_${surahNum}_${ayahNum}`;
    try {
        const res = await fetch(`${API_BASE}/ayah/${surahNum}:${ayahNum}/ar.muyassar`);
        const data = await res.json();
        localStorage.setItem(cacheKey, data.data.text);
        document.getElementById('tafsir-body-text').textContent = data.data.text;
    } catch (err) {
        const cached = localStorage.getItem(cacheKey);
        document.getElementById('tafsir-body-text').textContent =
            cached || 'تعذر تحميل التفسير في وضع أوفلاين (يُحفظ تلقائياً بعد فتحه أول مرة).';
    }
}

document.getElementById('close-tafsir').onclick = () => tafsirModal.classList.add('hidden');

// دليل التجويد وأمثلة MP3
const tajweedModal = document.getElementById('tajweed-modal');
const tajweedSampleAudio = document.getElementById('tajweed-sample-audio');

document.getElementById('tajweed-guide-btn').onclick = () => tajweedModal.classList.remove('hidden');
document.getElementById('close-tajweed').onclick = () => {
    tajweedSampleAudio.pause();
    tajweedModal.classList.add('hidden');
};

document.querySelectorAll('.mp3-sample-btn').forEach(btn => {
    btn.onclick = async () => {
        const s = btn.dataset.surah;
        const a = btn.dataset.ayah;
        btn.textContent = '⏳ جاري التشغيل...';
        try {
            const res = await fetch(`${API_BASE}/ayah/${s}:${a}/ar.husary`);
            const data = await res.json();
            tajweedSampleAudio.src = data.data.audio;
            await tajweedSampleAudio.play();
            btn.textContent = '🔊 استمع للمثال MP3';
        } catch (e) {
            btn.textContent = '🔊 استمع للمثال MP3';
            showToast('تأكد من الإنترنت لتشغيل مثال التجويد MP3');
        }
    };
});

// واتساب والقائمة الجانبية والخط والمظهر
document.getElementById('whatsapp-btn').onclick = () => {
    const message = `السلام عليكم ورحمة الله وبركاته، أرغب في متابعة التسميع عبر زوم. أنا أراجع حالياً: ${currentSurahName}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
};

function toggleSidebar(show) {
    sidebar.classList.toggle('open', show);
    overlay.classList.toggle('show', show);
}

document.getElementById('menu-btn').onclick = () => toggleSidebar(true);
document.getElementById('close-sidebar').onclick = () => toggleSidebar(false);
overlay.onclick = () => toggleSidebar(false);

document.getElementById('surah-search').oninput = (e) => {
    const term = e.target.value.trim();
    renderSurahList(allSurahs.filter(s => s.name.includes(term)));
};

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
    document.body.classList.remove('theme-paper', 'theme-dark');
    document.body.classList.add(newTheme);
    localStorage.setItem('quranTheme', newTheme);
};

document.getElementById('prev-surah').onclick = () => {
    showFullBaqarah = true;
    loadSurah(currentSurahNumber - 1);
};

document.getElementById('next-surah').onclick = () => {
    showFullBaqarah = true;
    loadSurah(currentSurahNumber + 1);
};

document.getElementById('save-bookmark-btn').onclick = () => {
    localStorage.setItem('bookmarkedSurah', currentSurahNumber);
    showToast('تم حفظ علامة القراءة في هذه السورة 🔖');
};

document.getElementById('bookmark-go-btn').onclick = () => {
    const saved = parseInt(localStorage.getItem('bookmarkedSurah'));
    if (saved) {
        showFullBaqarah = true;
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
    setTimeout(() => toast.classList.remove('show'), 2600);
}