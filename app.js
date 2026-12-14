(() => {
  'use strict';

  document.documentElement.classList.add('js-enabled');

  function t(key, params) {
    if (window.AudioTimerI18n && typeof window.AudioTimerI18n.t === 'function') {
      const translated = window.AudioTimerI18n.t(key, params);
      if (translated) {
        return translated;
      }
    }
    return '';
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ------------------------------------------------------------------------
     Official Google Play Badge Localization (DE / EN)
     ------------------------------------------------------------------------ */
  const PLAY_BADGE_ASSETS = {
    de: {
      src: 'assets/Badge_GetItOnGP_dede_Digital_Fullcolor_GooglePlay.png',
      alt: 'Jetzt bei Google Play',
    },
    en: {
      src: 'assets/GetItOnGooglePlay_Badge_Web_color_English.png',
      alt: 'Get it on Google Play',
    },
  };

  function syncPlayBadges(lang) {
    const playBadgeImgs = document.querySelectorAll('[data-play-badge]');
    if (playBadgeImgs.length === 0) {
      return;
    }
    const activeLang =
      lang ||
      (window.AudioTimerI18n && typeof window.AudioTimerI18n.getLang === 'function'
        ? window.AudioTimerI18n.getLang()
        : document.documentElement.lang) ||
      'de';
    const badge = activeLang.toLowerCase().startsWith('de')
      ? PLAY_BADGE_ASSETS.de
      : PLAY_BADGE_ASSETS.en;

    playBadgeImgs.forEach((img) => {
      if (img.getAttribute('src') !== badge.src) {
        img.setAttribute('src', badge.src);
      }
      img.setAttribute('alt', badge.alt);
    });
  }

  syncPlayBadges();
  window.addEventListener('audiotimer:langchange', (event) => {
    syncPlayBadges(event && event.detail ? event.detail.lang : undefined);
  });

  /* ------------------------------------------------------------------------
     Scroll Reveal (IntersectionObserver)
     ------------------------------------------------------------------------ */
  const revealNodes = document.querySelectorAll('[data-reveal]');
  if (revealNodes.length > 0) {
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-revealed');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -24px 0px' },
      );
      revealNodes.forEach((el) => observer.observe(el));
    } else {
      revealNodes.forEach((el) => el.classList.add('is-revealed'));
    }
  }

  /* ------------------------------------------------------------------------
     Interactive Live Timer Widget (Hero Mockup)
     ------------------------------------------------------------------------ */
  const mockup = document.getElementById('liveTimerMockup');
  if (!mockup) {
    return;
  }

  const ringArc = document.getElementById('timerRingArc');
  const ringLabel = document.getElementById('timerPhaseLabel');
  const ringDigits = document.getElementById('timerDigits');
  const ringTotal = document.getElementById('timerTotalLine');
  const equalizer = document.getElementById('timerEqualizer');
  const soundBtn = document.getElementById('timerSoundBtn');
  const soundLabel = document.getElementById('timerSoundLabel');
  const cueBanner = document.getElementById('timerCueBanner');
  const cueText = document.getElementById('timerCueText');
  const phaseButtons = mockup.querySelectorAll('[data-phase-btn]');
  const toggleBtn = document.getElementById('timerToggleBtn');
  const toggleBtnLabel = document.getElementById('timerToggleLabel');
  const signalBtn = document.getElementById('timerSignalBtn');
  const resetBtn = document.getElementById('timerResetBtn');

  const WORK_DURATION_MS = 20_000;
  const REST_DURATION_MS = 10_000;
  const TOTAL_ROUNDS = 8;
  const FINAL_COUNTDOWN_SECONDS = 5;
  // 8 rounds of 20s work + 7 rests of 10s (last round finishes without rest) = 230s (03:50)
  const TOTAL_WORKOUT_MS = TOTAL_ROUNDS * WORK_DURATION_MS + (TOTAL_ROUNDS - 1) * REST_DURATION_MS;

  const RADIUS = 108;
  const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
  if (ringArc) {
    ringArc.style.strokeDasharray = `${CIRCUMFERENCE} ${CIRCUMFERENCE}`;
  }

  /* Energetic Coaching Voice Mode phrases (bilingual via i18n) */
  const WORK_ROUND_CUE_KEYS = [
    'widget.coach.work1',
    'widget.coach.work2',
    'widget.coach.work3',
    'widget.coach.work4',
    'widget.coach.work5',
  ];
  const DEMO_WORK_CUE_KEYS = [
    'widget.coach.go',
    'widget.coach.halfway',
    'widget.coach.work2',
    'widget.coach.work3',
    'widget.coach.finalRound',
  ];
  const REST_CUE_KEYS = [
    'widget.coach.rest1',
    'widget.coach.rest2',
    'widget.coach.rest3',
  ];
  const DEMO_COUNTDOWN_DIGITS = ['3', '2', '1'];

  function getActiveLang() {
    const raw =
      (window.AudioTimerI18n && typeof window.AudioTimerI18n.getLang === 'function'
        ? window.AudioTimerI18n.getLang()
        : document.documentElement.lang) || 'en';
    return raw.toLowerCase().startsWith('de') ? 'de' : 'en';
  }

  function pickWorkCue(round, index, options = {}) {
    const { allowSpecial = true, demo = false } = options;
    if (demo) {
      return {
        cueKey: DEMO_WORK_CUE_KEYS[index % DEMO_WORK_CUE_KEYS.length],
        cueParams: { round },
      };
    }
    if (allowSpecial) {
      if (round === 1) {
        return { cueKey: 'widget.coach.go', cueParams: undefined };
      }
      if (round === Math.floor(TOTAL_ROUNDS / 2) + 1) {
        return { cueKey: 'widget.coach.halfway', cueParams: undefined };
      }
      if (round === TOTAL_ROUNDS) {
        return { cueKey: 'widget.coach.finalRound', cueParams: undefined };
      }
    }
    return {
      cueKey: WORK_ROUND_CUE_KEYS[index % WORK_ROUND_CUE_KEYS.length],
      cueParams: { round },
    };
  }

  function pickRestCue(index) {
    return {
      cueKey: REST_CUE_KEYS[index % REST_CUE_KEYS.length],
      cueParams: undefined,
    };
  }

  function resolveCuePhrase(cueSpec) {
    if (!cueSpec) {
      return '';
    }
    if (typeof cueSpec === 'string') {
      return cueSpec;
    }
    if (cueSpec.cueKey) {
      return t(cueSpec.cueKey, cueSpec.cueParams);
    }
    return cueSpec.phrase || '';
  }

  /* Real App Sound Assets (exact 880 Hz PCM WAVs + MP3 fallback for Safari) */
  function createBeepAudio(baseName) {
    const audio = new Audio();
    audio.preload = 'auto';

    const canPlayWav = Boolean(audio.canPlayType && audio.canPlayType('audio/wav; codecs="1"'));
    const primarySrc = canPlayWav ? `assets/${baseName}.wav` : `assets/${baseName}.mp3`;
    const fallbackSrc = canPlayWav ? `assets/${baseName}.mp3` : `assets/${baseName}.wav`;
    let usedFallback = false;

    audio.addEventListener('error', () => {
      if (!usedFallback) {
        usedFallback = true;
        audio.src = fallbackSrc;
      }
    });

    audio.src = primarySrc;
    return audio;
  }

  const beepSounds = {
    short: createBeepAudio('beep_short'),
    long: createBeepAudio('beep_long'),
  };

  /* Browser Web Speech API (window.speechSynthesis) — Energetic Coaching Voice Mode */
  const hasSpeechSupport =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance !== 'undefined';

  const cachedVoicesByLang = { de: null, en: null };
  let speechDelayTimeoutId = null;

  function scoreVoiceCandidate(voice, lang) {
    const name = voice.name || '';
    const vLang = voice.lang || '';
    let score = 0;

    if (/google/i.test(name)) {
      score += 50;
    }
    if (/natural|neural|online|premium|enhanced|wavenet|studio/i.test(name)) {
      score += 45;
    }
    if (
      /katja|conrad|amala|killian|anna|markus|petra|yannick|samantha|aria|guy|jenny|daniel|serena|karen|alex|martha|siri/i.test(
        name,
      )
    ) {
      score += 20;
    }
    if (lang === 'de' && /^de[-_]DE$/i.test(vLang)) {
      score += 15;
    } else if (lang === 'en' && /^en[-_](US|GB)$/i.test(vLang)) {
      score += 15;
    }
    if (voice.default) {
      score += 5;
    }
    if (/espeak|festival|eloquence|compact|hedda|stefan|david|zira|hazel/i.test(name)) {
      score -= 20;
    }
    return score;
  }

  function selectBestVoice(lang) {
    if (!hasSpeechSupport) {
      return null;
    }
    try {
      const voices = window.speechSynthesis.getVoices();
      if (!voices || voices.length === 0) {
        return null;
      }
      const langRegex = lang === 'de' ? /^de/i : /^en/i;
      const matches = voices.filter((v) => langRegex.test(v.lang || ''));
      if (matches.length === 0) {
        return null;
      }
      let best = matches[0];
      let bestScore = scoreVoiceCandidate(best, lang);
      for (let i = 1; i < matches.length; i += 1) {
        const candidateScore = scoreVoiceCandidate(matches[i], lang);
        if (candidateScore > bestScore) {
          best = matches[i];
          bestScore = candidateScore;
        }
      }
      return best;
    } catch (_err) {
      return null;
    }
  }

  function refreshCachedVoices() {
    cachedVoicesByLang.de = selectBestVoice('de');
    cachedVoicesByLang.en = selectBestVoice('en');
  }

  function getVoiceForLang(lang) {
    if (!cachedVoicesByLang[lang]) {
      cachedVoicesByLang[lang] = selectBestVoice(lang);
    }
    return cachedVoicesByLang[lang];
  }

  if (hasSpeechSupport) {
    refreshCachedVoices();
    if (typeof window.speechSynthesis.addEventListener === 'function') {
      window.speechSynthesis.addEventListener('voiceschanged', refreshCachedVoices);
    } else {
      window.speechSynthesis.onvoiceschanged = refreshCachedVoices;
    }
  }

  function cancelSpeech() {
    if (speechDelayTimeoutId) {
      window.clearTimeout(speechDelayTimeoutId);
      speechDelayTimeoutId = null;
    }
    if (!hasSpeechSupport) {
      return;
    }
    try {
      window.speechSynthesis.cancel();
    } catch (_err) {
      // Ignore synthesis errors in restricted environments
    }
  }

  function speakPhrase(phrase, delayMs = 0) {
    if (!hasSpeechSupport || !phrase || !soundEnabled) {
      return;
    }
    cancelSpeech();

    const triggerSpeak = () => {
      if (!soundEnabled) {
        return;
      }
      try {
        const lang = getActiveLang();
        const voice = getVoiceForLang(lang);
        const utterance = new window.SpeechSynthesisUtterance(phrase);
        utterance.lang = voice ? voice.lang : lang === 'de' ? 'de-DE' : 'en-US';
        if (voice) {
          utterance.voice = voice;
        }
        utterance.rate = 1.12;
        utterance.pitch = 1.08;
        window.speechSynthesis.speak(utterance);
      } catch (_err) {
        // Ignore synthesis errors cleanly
      }
    };

    if (delayMs > 0) {
      speechDelayTimeoutId = window.setTimeout(() => {
        speechDelayTimeoutId = null;
        triggerSpeak();
      }, delayMs);
    } else {
      triggerSpeak();
    }
  }

  /* Muted by default on page load so visitors are never startled */
  let soundEnabled = false;

  function playAppBeep(kind) {
    if (!soundEnabled) {
      return;
    }
    const audio = kind === 'long' ? beepSounds.long : beepSounds.short;
    if (!audio) {
      return;
    }
    try {
      const other = kind === 'long' ? beepSounds.short : beepSounds.long;
      if (other && !other.paused) {
        other.pause();
        other.currentTime = 0;
      }
      audio.pause();
      audio.currentTime = 0;
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {});
      }
    } catch (_err) {
      // Ignore playback errors in restricted environments
    }
  }

  function stopAllAudio() {
    cancelSpeech();
    [beepSounds.short, beepSounds.long].forEach((audio) => {
      if (!audio) {
        return;
      }
      try {
        audio.pause();
        audio.currentTime = 0;
      } catch (_err) {
        // Ignore
      }
    });
  }

  function syncSoundButton() {
    mockup.dataset.sound = soundEnabled ? 'on' : 'off';
    if (soundBtn) {
      soundBtn.classList.toggle('is-on', soundEnabled);
      soundBtn.setAttribute('aria-pressed', String(soundEnabled));
      const ariaLabel = t(soundEnabled ? 'widget.soundToggleAriaOn' : 'widget.soundToggleAriaOff');
      if (ariaLabel) {
        soundBtn.setAttribute('aria-label', ariaLabel);
      }
    }
    if (soundLabel) {
      soundLabel.textContent = t(soundEnabled ? 'widget.soundOn' : 'widget.soundOff');
    }
  }

  function setSoundEnabled(enabled) {
    soundEnabled = Boolean(enabled);
    if (!soundEnabled) {
      stopAllAudio();
    }
    syncSoundButton();
  }

  const state = {
    phase: 'work',
    round: 3,
    remainingMs: 14_000,
    running: true,
    lastTick: performance.now(),
    lastDisplayedSecond: 14,
    workCueIdx: 0,
    demoWorkCueIdx: 0,
    restCueIdx: 0,
    demoDigitIdx: 0,
    nextDemoBeepKind: 'long',
    lastCue: {
      type: 'cueKey',
      cueKey: WORK_ROUND_CUE_KEYS[0],
      cueParams: { round: 3 },
      phrase: null,
      statusKey: null,
      signalKind: null,
    },
  };

  let speakingTimeoutId = null;

  function formatMmSs(ms) {
    const clampedSec = Math.max(0, Math.ceil(ms / 1000));
    const minutes = Math.floor(clampedSec / 60);
    const seconds = clampedSec % 60;
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }

  function currentPhaseDurationMs() {
    return state.phase === 'work' ? WORK_DURATION_MS : REST_DURATION_MS;
  }

  function computeElapsedWorkoutMs() {
    const completedRounds = state.round - 1;
    const baseCompletedMs = completedRounds * (WORK_DURATION_MS + REST_DURATION_MS);
    if (state.phase === 'work') {
      return baseCompletedMs + (WORK_DURATION_MS - state.remainingMs);
    }
    return baseCompletedMs + WORK_DURATION_MS + (REST_DURATION_MS - state.remainingMs);
  }

  function resolveCueText() {
    if (state.lastCue.type === 'status' && state.lastCue.statusKey) {
      return t(state.lastCue.statusKey);
    }
    const phrase =
      state.lastCue.type === 'cueKey' && state.lastCue.cueKey
        ? t(state.lastCue.cueKey, state.lastCue.cueParams)
        : state.lastCue.phrase || '';
    if (state.lastCue.signalKind === 'short') {
      return t('widget.cueSignalShort', { phrase });
    }
    if (state.lastCue.signalKind === 'long') {
      return t('widget.cueSignalLong', { phrase });
    }
    return t('widget.cueVoiceFormat', { phrase });
  }

  function pulseEqualizer(durationMs = 900) {
    if (!equalizer || !soundEnabled) {
      return;
    }
    equalizer.classList.add('is-speaking');
    if (speakingTimeoutId) {
      window.clearTimeout(speakingTimeoutId);
    }
    speakingTimeoutId = window.setTimeout(() => {
      equalizer.classList.remove('is-speaking');
    }, durationMs);
  }

  function showCue(cueSpec, options = {}) {
    const { flash = true, signalKind = null } = options;
    if (cueSpec && typeof cueSpec === 'object' && cueSpec.cueKey) {
      state.lastCue = {
        type: 'cueKey',
        cueKey: cueSpec.cueKey,
        cueParams: cueSpec.cueParams || null,
        phrase: null,
        statusKey: null,
        signalKind,
      };
    } else {
      state.lastCue = {
        type: 'phrase',
        cueKey: null,
        cueParams: null,
        phrase: typeof cueSpec === 'string' ? cueSpec : '',
        statusKey: null,
        signalKind,
      };
    }

    if (cueText) {
      cueText.textContent = resolveCueText();
    }
    if (flash && cueBanner) {
      cueBanner.classList.add('is-flashing');
      window.setTimeout(() => cueBanner.classList.remove('is-flashing'), 750);
    }
    if (flash && soundEnabled) {
      pulseEqualizer(signalKind === 'short' ? 420 : 900);
    }
  }

  function showStatusCue(statusKey) {
    state.lastCue = {
      type: 'status',
      cueKey: null,
      cueParams: null,
      phrase: null,
      statusKey,
      signalKind: null,
    };

    if (cueText) {
      cueText.textContent = resolveCueText();
    }
    if (cueBanner) {
      cueBanner.classList.add('is-flashing');
      window.setTimeout(() => cueBanner.classList.remove('is-flashing'), 750);
    }
  }

  function playCueSequence(kind, cueSpec) {
    if (!soundEnabled) {
      return;
    }
    playAppBeep(kind);
    speakPhrase(resolveCuePhrase(cueSpec), kind === 'long' ? 420 : 130);
  }

  function render() {
    mockup.dataset.phase = state.phase;
    mockup.dataset.paused = String(!state.running);
    mockup.classList.toggle('is-rest', state.phase === 'rest');
    mockup.classList.toggle('is-paused', !state.running);
    syncSoundButton();

    const phaseDuration = currentPhaseDurationMs();
    const fraction = Math.max(0, Math.min(1, state.remainingMs / phaseDuration));

    if (ringArc) {
      ringArc.style.strokeDashoffset = String(CIRCUMFERENCE * (1 - fraction));
    }

    if (ringLabel) {
      const labelKey = !state.running
        ? 'widget.labelPaused'
        : state.phase === 'work'
          ? 'widget.labelWork'
          : 'widget.labelRest';
      ringLabel.textContent = t(labelKey, { round: state.round, total: TOTAL_ROUNDS });
    }

    if (ringDigits) {
      ringDigits.textContent = formatMmSs(state.remainingMs);
    }

    if (ringTotal) {
      const elapsedSec = Math.floor(computeElapsedWorkoutMs() / 1000) * 1000;
      ringTotal.textContent = t('widget.totalLine', {
        elapsed: formatMmSs(elapsedSec),
        total: formatMmSs(TOTAL_WORKOUT_MS),
      });
    }

    phaseButtons.forEach((btn) => {
      const active = btn.dataset.phaseBtn === state.phase;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    if (toggleBtn && toggleBtnLabel) {
      toggleBtnLabel.textContent = t(state.running ? 'widget.btnPause' : 'widget.btnResume');
      toggleBtn.setAttribute('aria-pressed', String(!state.running));
    }
  }

  function switchPhase(nextPhase, triggerAudio) {
    state.phase = nextPhase;
    state.remainingMs = nextPhase === 'work' ? WORK_DURATION_MS : REST_DURATION_MS;
    state.lastDisplayedSecond = Math.ceil(state.remainingMs / 1000);
    state.running = true;
    state.lastTick = performance.now();

    let cueSpec;
    if (nextPhase === 'work') {
      cueSpec = pickWorkCue(state.round, state.workCueIdx);
      state.workCueIdx += 1;
    } else {
      cueSpec = pickRestCue(state.restCueIdx);
      state.restCueIdx += 1;
    }

    if (triggerAudio) {
      setSoundEnabled(true);
      showCue(cueSpec, { signalKind: 'long' });
      playCueSequence('long', cueSpec);
    } else {
      showCue(cueSpec, { signalKind: null });
    }
    render();
  }

  if (soundBtn) {
    soundBtn.addEventListener('click', () => {
      const nextEnabled = !soundEnabled;
      setSoundEnabled(nextEnabled);
      if (nextEnabled) {
        playAppBeep('short');
        pulseEqualizer(420);
        showStatusCue('widget.cueSoundOn');
      } else {
        if (equalizer) {
          equalizer.classList.remove('is-speaking');
        }
        showStatusCue('widget.cueMuted');
      }
      render();
    });
  }

  phaseButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.phaseBtn === 'rest' ? 'rest' : 'work';
      switchPhase(target, true);
    });
  });

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      state.running = !state.running;
      state.lastTick = performance.now();
      if (!state.running) {
        cancelSpeech();
      }
      showStatusCue(state.running ? 'widget.cueRunning' : 'widget.cuePaused');
      render();
    });
  }

  if (signalBtn) {
    signalBtn.addEventListener('click', () => {
      setSoundEnabled(true);
      const kind = state.nextDemoBeepKind;
      state.nextDemoBeepKind = kind === 'long' ? 'short' : 'long';

      let cueSpec;
      if (kind === 'long') {
        if (state.phase === 'work') {
          cueSpec = pickWorkCue(state.round, state.demoWorkCueIdx, { demo: true });
          state.demoWorkCueIdx += 1;
        } else {
          cueSpec = pickRestCue(state.restCueIdx);
          state.restCueIdx += 1;
        }
      } else {
        const currentSec = Math.ceil(state.remainingMs / 1000);
        if (currentSec >= 1 && currentSec <= FINAL_COUNTDOWN_SECONDS) {
          cueSpec = String(currentSec);
        } else {
          cueSpec = DEMO_COUNTDOWN_DIGITS[state.demoDigitIdx % DEMO_COUNTDOWN_DIGITS.length];
          state.demoDigitIdx += 1;
        }
      }

      playCueSequence(kind, cueSpec);
      showCue(cueSpec, { signalKind: kind });
      render();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      cancelSpeech();
      state.remainingMs = currentPhaseDurationMs();
      state.lastDisplayedSecond = Math.ceil(state.remainingMs / 1000);
      state.lastTick = performance.now();
      showStatusCue(state.phase === 'work' ? 'widget.cueResetWork' : 'widget.cueResetRest');
      render();
    });
  }

  window.addEventListener('audiotimer:langchange', () => {
    cancelSpeech();
    syncSoundButton();
    if (cueText) {
      cueText.textContent = resolveCueText();
    }
    render();
  });

  function tick(now) {
    const dt = now - state.lastTick;
    state.lastTick = now;

    if (state.running) {
      state.remainingMs -= dt;
      if (state.remainingMs <= 0) {
        let cueSpec;
        if (state.phase === 'work') {
          if (state.round >= TOTAL_ROUNDS) {
            state.round = 1;
          }
          state.phase = 'rest';
          state.remainingMs = REST_DURATION_MS;
          state.lastDisplayedSecond = Math.ceil(REST_DURATION_MS / 1000);
          cueSpec = pickRestCue(state.restCueIdx);
          state.restCueIdx += 1;
        } else {
          state.round = state.round >= TOTAL_ROUNDS ? 1 : state.round + 1;
          state.phase = 'work';
          state.remainingMs = WORK_DURATION_MS;
          state.lastDisplayedSecond = Math.ceil(WORK_DURATION_MS / 1000);
          cueSpec = pickWorkCue(state.round, state.workCueIdx);
          state.workCueIdx += 1;
        }

        showCue(cueSpec, { signalKind: soundEnabled ? 'long' : null });
        if (soundEnabled) {
          playCueSequence('long', cueSpec);
        }
      } else {
        const currentSecond = Math.ceil(state.remainingMs / 1000);
        if (currentSecond !== state.lastDisplayedSecond) {
          state.lastDisplayedSecond = currentSecond;
          if (currentSecond >= 1 && currentSecond <= FINAL_COUNTDOWN_SECONDS) {
            const digitPhrase = String(currentSecond);
            showCue(digitPhrase, { signalKind: soundEnabled ? 'short' : null });
            if (soundEnabled) {
              playCueSequence('short', digitPhrase);
            }
          }
        }
      }
      render();
    }

    window.requestAnimationFrame(tick);
  }

  showCue(state.lastCue, { flash: false });
  render();
  window.requestAnimationFrame(tick);
})();
