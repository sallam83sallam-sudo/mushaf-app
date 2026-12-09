// --- محرك التسميع المباشر على المصحف (أخضر / أصفر / أحمر + نغمات) ---
let activeRec = null;
let tasmeeQueue = [];
let tasmeeIdx = 0;

function normalizeAr(txt) {
  return txt
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, '') // إزالة التشكيل وعلامات الوقف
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
    osc.frequency.value = type === 'ok' ? 660 : 240;
    gain.gain.value = 0.12;
    osc.start();
    setTimeout(() => { osc.stop(); ctx.close(); }, type === 'ok' ? 140 : 260);
  } catch (e) {}
}

function startLiveMushafTasmee() {
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRec) { showToast('المتصفح لا يدعم التعرف الصوتي'); return; }

  // تجهيز قائمة الآيات (المحددة من 1 لـ 7 أو آيات الصفحة الحالية)
  tasmeeQueue = buildQueueForPlayback(Boolean(state.selStart));
  if (!tasmeeQueue.length) { showToast('حدد الآيات أولاً'); return; }
  tasmeeIdx = 0;

  // تفعيل إخفاء الآيات تلقائياً للتسميع الغيبي
  state.blindMode = true;
  document.body.classList.add('blind-mode');
  $('blind-mode-btn').classList.add('active');
  $('speech-modal').classList.add('hidden');

  // إنشاء الشريط السفلي الشفاف للتسميع المباشر
  let strip = $('live-tasmee-strip');
  if (!strip) {
    strip = document.createElement('div');
    strip.id = 'live-tasmee-strip';
    strip.className = 'live-tasmee-strip';
    document.body.appendChild(strip);
  }
  strip.classList.remove('hidden');

  if (activeRec) { try { activeRec.stop(); } catch (e) {} }
  activeRec = new SpeechRec();
  activeRec.lang = 'ar-SA';
  activeRec.continuous = true;
  activeRec.interimResults = true;

  function renderCurrentTargetPrompt() {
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
      <div id="live-tasmee-words" class="live-tasmee-words" style="color:#666;">🎙️ في انتظار صوتك...</div>
    `;
    $('stop-live-tasmee').onclick = stopLiveTasmee;
  }

  renderCurrentTargetPrompt();

  activeRec.onresult = (e) => {
    if (tasmeeIdx >= tasmeeQueue.length) return;
    const transcript = e.results[e.results.length - 1][0].transcript;
    const isFinal = e.results[e.results.length - 1].isFinal;

    const cur = tasmeeQueue[tasmeeIdx];
    const sObj = state.surahsList.find((x) => x.number === cur.s);
    const aObj = sObj ? sObj.ayahs.find((y) => y.numberInSurah === cur.a) : null;
    if (!aObj) return;

    let origClean = aObj.text;
    if (cur.a === 1 && cur.s !== 1 && cur.s !== 9) {
      origClean = origClean.replace(/^بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ\s*/, '');
    }

    const expectedWords = normalizeAr(origClean).split(' ').filter(Boolean);
    const spokenWords = normalizeAr(transcript).split(' ').filter(Boolean);

    // مقارنة الكلمات وتلوينها (أخضر للصح، أحمر للغلط، أصفر للناقص)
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
      // الآية صحيحة -> كشفها بالأخضر والانتقال للآية التالية
      if (ayahEl) {
        ayahEl.classList.remove('tasmee-err');
        ayahEl.classList.add('revealed', 'tasmee-ok');
      }
      playBeep('ok');
      tasmeeIdx++;
      setTimeout(renderCurrentTargetPrompt, 600);
    } else if (isFinal && spokenWords.length >= expectedWords.length) {
      // خطأ في الآية -> تلوين بالأحمر وتنبيه صوتي
      if (ayahEl) {
        ayahEl.classList.add('revealed', 'tasmee-err');
      }
      playBeep('err');
    }
  };

  activeRec.onerror = () => showToast('تأكد من السماح بالمايكروفون في المتصفح');
  activeRec.start();
}

function stopLiveTasmee() {
  if (activeRec) { try { activeRec.stop(); } catch (e) {} activeRec = null; }
  const strip = $('live-tasmee-strip');
  if (strip) strip.classList.add('hidden');
}

$('mic-tasmee-btn').onclick = startLiveMushafTasmee;
$('act-tasmee').onclick = startLiveMushafTasmee;
$('open-smart-mic-btn').onclick = () => { $('index-modal').classList.add('hidden'); startLiveMushafTasmee(); };
$('open-voice-rec-btn').onclick = () => { $('index-modal').classList.add('hidden'); startLiveMushafTasmee(); };
$('close-speech-modal').onclick = () => $('speech-modal').classList.add('hidden');