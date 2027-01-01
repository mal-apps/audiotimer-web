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

  function getActiveLang() {
    const raw =
      (window.AudioTimerI18n && typeof window.AudioTimerI18n.getLang === 'function'
        ? window.AudioTimerI18n.getLang()
        : document.documentElement.lang) || 'en';
    return raw.toLowerCase().startsWith('de') ? 'de' : 'en';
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
     Scroll-Revealed Top-Nav CTA Button
     ------------------------------------------------------------------------ */
  const navCtaBtn = document.getElementById('navCtaBtn');
  const heroActions = document.getElementById('heroActions');

  if (navCtaBtn && heroActions) {
    const setNavCtaVisible = (visible) => {
      navCtaBtn.classList.toggle('is-visible', visible);
      navCtaBtn.setAttribute('aria-hidden', String(!visible));
      navCtaBtn.setAttribute('tabindex', visible ? '0' : '-1');
    };

    if ('IntersectionObserver' in window) {
      const ctaObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const passedHero = !entry.isIntersecting && entry.boundingClientRect.top < 120;
            setNavCtaVisible(passedHero);
          });
        },
        { threshold: 0, rootMargin: '-72px 0px 0px 0px' },
      );
      ctaObserver.observe(heroActions);
    } else {
      window.addEventListener(
        'scroll',
        () => {
          setNavCtaVisible(window.scrollY > 420);
        },
        { passive: true },
      );
    }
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
    const activeLang = (lang || getActiveLang()).toLowerCase().startsWith('de') ? 'de' : 'en';
    const badge = PLAY_BADGE_ASSETS[activeLang];

    playBadgeImgs.forEach((img) => {
      if (img.getAttribute('src') !== badge.src) {
        img.setAttribute('src', badge.src);
      }
      img.setAttribute('alt', badge.alt);
    });
  }

  /* ------------------------------------------------------------------------
     Localized App Screenshot Gallery & Lightbox
     ------------------------------------------------------------------------ */
  const GALLERY_ITEMS = [
    { file: '01_home.jpg', webp: '01_home.webp', capKey: 'gallery.cap1' },
    { file: '02_emom.png', webp: '02_emom.webp', capKey: 'gallery.cap2' },
    { file: '04_tabata.png', webp: '04_tabata.webp', capKey: 'gallery.cap3' },
    { file: '05_custom.png', webp: '05_custom.webp', capKey: 'gallery.cap4' },
  ];

  const lightbox = document.getElementById('screenshotLightbox');
  const lightboxViewport = document.getElementById('lightboxViewport');
  const lightboxTrack = document.getElementById('lightboxTrack');
  const lightboxSlides = lightbox ? Array.from(lightbox.querySelectorAll('[data-lightbox-slide]')) : [];
  const lightboxSlideImgs = lightboxSlides.map((slide) => slide.querySelector('img'));
  const lightboxDots = lightbox ? Array.from(lightbox.querySelectorAll('[data-lightbox-dot]')) : [];
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  let activeLightboxIndex = -1;
  let lastFocusedBeforeLightbox = null;
  let suppressBackdropClickUntil = 0;

  function screenshotPath(lang, filename) {
    const folder = lang === 'de' ? 'de' : 'en';
    return `assets/screenshots/${folder}/${filename}`;
  }

  function syncLightboxSlideSources(lang) {
    const activeLang = (lang || getActiveLang()).toLowerCase().startsWith('de') ? 'de' : 'en';
    GALLERY_ITEMS.forEach((item, idx) => {
      const img = lightboxSlideImgs[idx];
      if (!img) {
        return;
      }
      const nextSrc = screenshotPath(activeLang, item.file);
      if (img.getAttribute('src') !== nextSrc) {
        img.setAttribute('src', nextSrc);
      }
      const caption = t(item.capKey);
      if (caption) {
        img.setAttribute('alt', caption);
      }
    });
  }

  function syncScreenshots(lang) {
    const activeLang = (lang || getActiveLang()).toLowerCase().startsWith('de') ? 'de' : 'en';

    document.querySelectorAll('[data-shot-webp]').forEach((sourceEl) => {
      const filename = sourceEl.getAttribute('data-shot-webp');
      if (filename) {
        sourceEl.setAttribute('srcset', screenshotPath(activeLang, filename));
      }
    });

    document.querySelectorAll('[data-shot-img]').forEach((imgEl) => {
      const filename = imgEl.getAttribute('data-shot-img');
      const capKey = imgEl.getAttribute('data-shot-cap-key');
      if (filename) {
        imgEl.setAttribute('src', screenshotPath(activeLang, filename));
      }
      if (capKey) {
        const altText = t(capKey);
        if (altText) {
          imgEl.setAttribute('alt', altText);
        }
      }
    });

    syncLightboxSlideSources(activeLang);

    if (activeLightboxIndex >= 0 && lightbox && !lightbox.hidden) {
      renderLightbox(activeLightboxIndex, activeLang, { animate: false });
    }
  }

  function setLightboxTrackOffset(index, dragOffsetPx = 0, animate = true) {
    if (!lightboxTrack) {
      return;
    }
    lightboxTrack.classList.toggle('is-dragging', !animate);
    if (dragOffsetPx === 0) {
      lightboxTrack.style.transform = `translate3d(${-index * 100}%, 0, 0)`;
    } else {
      lightboxTrack.style.transform = `translate3d(calc(${-index * 100}% + ${dragOffsetPx}px), 0, 0)`;
    }
  }

  function renderLightbox(index, lang, options = {}) {
    if (!lightbox || !lightboxCaption) {
      return;
    }
    const { animate = true } = options;
    const total = GALLERY_ITEMS.length;
    activeLightboxIndex = ((index % total) + total) % total;
    const item = GALLERY_ITEMS[activeLightboxIndex];
    const activeLang = (lang || getActiveLang()).toLowerCase().startsWith('de') ? 'de' : 'en';
    const caption = t(item.capKey);

    syncLightboxSlideSources(activeLang);
    setLightboxTrackOffset(activeLightboxIndex, 0, animate);
    lightboxCaption.textContent = caption;

    lightboxSlides.forEach((slide, idx) => {
      slide.setAttribute('aria-hidden', String(idx !== activeLightboxIndex));
    });

    lightboxDots.forEach((dot, idx) => {
      const isActive = idx === activeLightboxIndex;
      dot.classList.toggle('is-active', isActive);
      dot.setAttribute('aria-selected', String(isActive));
      dot.setAttribute('aria-current', isActive ? 'true' : 'false');
    });
  }

  function openLightbox(index) {
    if (!lightbox) {
      return;
    }
    lastFocusedBeforeLightbox = document.activeElement;
    renderLightbox(index, undefined, { animate: false });
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    const closeBtn = lightbox.querySelector('.lightbox__close');
    if (closeBtn) {
      closeBtn.focus({ preventScroll: true });
    }
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) {
      return;
    }
    lightbox.hidden = true;
    document.body.style.overflow = '';
    activeLightboxIndex = -1;
    if (lastFocusedBeforeLightbox && typeof lastFocusedBeforeLightbox.focus === 'function') {
      lastFocusedBeforeLightbox.focus();
    }
  }

  if (lightbox) {
    document.querySelectorAll('[data-lightbox-index]').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const idx = Number.parseInt(trigger.getAttribute('data-lightbox-index') || '0', 10);
        openLightbox(Number.isNaN(idx) ? 0 : idx);
      });
    });

    lightbox.querySelectorAll('[data-lightbox-close]').forEach((el) => {
      el.addEventListener('click', () => {
        if (performance.now() < suppressBackdropClickUntil) {
          return;
        }
        closeLightbox();
      });
    });

    if (lightboxPrev) {
      lightboxPrev.addEventListener('click', () => {
        renderLightbox(activeLightboxIndex - 1, undefined, { animate: true });
      });
    }

    if (lightboxNext) {
      lightboxNext.addEventListener('click', () => {
        renderLightbox(activeLightboxIndex + 1, undefined, { animate: true });
      });
    }

    lightboxDots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const idx = Number.parseInt(dot.getAttribute('data-lightbox-dot') || '0', 10);
        if (!Number.isNaN(idx)) {
          renderLightbox(idx, undefined, { animate: true });
        }
      });
    });

    if (lightboxViewport) {
      let dragActive = false;
      let activePointerId = null;
      let gestureLocked = null; // null | 'horizontal' | 'vertical'
      let startX = 0;
      let startY = 0;
      let lastDx = 0;
      let startTime = 0;

      lightboxViewport.addEventListener('click', (event) => {
        if (performance.now() < suppressBackdropClickUntil) {
          return;
        }
        if (!event.target.closest('.lightbox__bezel')) {
          closeLightbox();
        }
      });

      const beginSwipe = (clientX, clientY, pointerId = null) => {
        dragActive = true;
        activePointerId = pointerId;
        gestureLocked = null;
        startX = clientX;
        startY = clientY;
        lastDx = 0;
        startTime = performance.now();
      };

      const moveSwipe = (clientX, clientY, event) => {
        const dx = clientX - startX;
        const dy = clientY - startY;

        if (gestureLocked === null) {
          if (Math.abs(dx) < 8 && Math.abs(dy) < 8) {
            return;
          }
          gestureLocked = Math.abs(dx) > Math.abs(dy) ? 'horizontal' : 'vertical';
          if (
            gestureLocked === 'horizontal' &&
            activePointerId !== null &&
            typeof lightboxViewport.setPointerCapture === 'function'
          ) {
            try {
              lightboxViewport.setPointerCapture(activePointerId);
            } catch (_err) {
              // Ignore capture errors on synthetic events
            }
          }
        }

        if (gestureLocked !== 'horizontal') {
          return;
        }

        if (event && event.cancelable) {
          event.preventDefault();
        }

        const total = GALLERY_ITEMS.length;
        const atStartEdge = activeLightboxIndex === 0 && dx > 0;
        const atEndEdge = activeLightboxIndex === total - 1 && dx < 0;
        const resistedDx = atStartEdge || atEndEdge ? dx * 0.28 : dx;

        lastDx = dx;
        setLightboxTrackOffset(activeLightboxIndex, resistedDx, false);
      };

      const finishSwipe = () => {
        if (!dragActive) {
          return;
        }
        const capturedId = activePointerId;
        dragActive = false;
        activePointerId = null;

        if (
          capturedId !== null &&
          typeof lightboxViewport.hasPointerCapture === 'function' &&
          lightboxViewport.hasPointerCapture(capturedId)
        ) {
          try {
            lightboxViewport.releasePointerCapture(capturedId);
          } catch (_err) {
            // Ignore release errors
          }
        }

        if (gestureLocked !== 'horizontal') {
          gestureLocked = null;
          return;
        }
        gestureLocked = null;

        const elapsed = Math.max(1, performance.now() - startTime);
        const velocity = Math.abs(lastDx) / elapsed; // px per ms
        const viewportWidth = lightboxViewport.clientWidth || 320;
        const distanceThreshold = Math.min(54, viewportWidth * 0.16);
        const shouldAdvance =
          Math.abs(lastDx) >= distanceThreshold || (Math.abs(lastDx) >= 24 && velocity >= 0.35);

        suppressBackdropClickUntil = performance.now() + 260;

        const total = GALLERY_ITEMS.length;
        if (shouldAdvance && lastDx < 0 && activeLightboxIndex < total - 1) {
          renderLightbox(activeLightboxIndex + 1, undefined, { animate: true });
        } else if (shouldAdvance && lastDx > 0 && activeLightboxIndex > 0) {
          renderLightbox(activeLightboxIndex - 1, undefined, { animate: true });
        } else {
          setLightboxTrackOffset(activeLightboxIndex, 0, true);
        }
        lastDx = 0;
      };

      if ('PointerEvent' in window) {
        lightboxViewport.addEventListener('pointerdown', (event) => {
          if (lightbox.hidden || !event.isPrimary) {
            return;
          }
          if (event.pointerType === 'mouse' && event.button !== 0) {
            return;
          }
          beginSwipe(event.clientX, event.clientY, event.pointerId);
        });

        lightboxViewport.addEventListener('pointermove', (event) => {
          if (!dragActive || event.pointerId !== activePointerId) {
            return;
          }
          moveSwipe(event.clientX, event.clientY, event);
        });

        lightboxViewport.addEventListener('pointerup', (event) => {
          if (!dragActive || event.pointerId !== activePointerId) {
            return;
          }
          finishSwipe();
        });

        lightboxViewport.addEventListener('pointercancel', (event) => {
          if (!dragActive || event.pointerId !== activePointerId) {
            return;
          }
          finishSwipe();
        });
      } else {
        lightboxViewport.addEventListener(
          'touchstart',
          (event) => {
            if (lightbox.hidden || event.touches.length !== 1) {
              return;
            }
            const touch = event.touches[0];
            beginSwipe(touch.clientX, touch.clientY, null);
          },
          { passive: true },
        );

        lightboxViewport.addEventListener(
          'touchmove',
          (event) => {
            if (!dragActive || event.touches.length !== 1) {
              return;
            }
            const touch = event.touches[0];
            moveSwipe(touch.clientX, touch.clientY, event);
          },
          { passive: false },
        );

        lightboxViewport.addEventListener('touchend', finishSwipe, { passive: true });
        lightboxViewport.addEventListener('touchcancel', finishSwipe, { passive: true });
      }
    }

    document.addEventListener('keydown', (event) => {
      if (lightbox.hidden) {
        return;
      }
      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        renderLightbox(activeLightboxIndex - 1, undefined, { animate: true });
      } else if (event.key === 'ArrowRight') {
        renderLightbox(activeLightboxIndex + 1, undefined, { animate: true });
      }
    });
  }

  syncPlayBadges();
  syncScreenshots();
  window.addEventListener('audiotimer:langchange', (event) => {
    const lang = event && event.detail ? event.detail.lang : undefined;
    syncPlayBadges(lang);
    syncScreenshots(lang);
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
        { threshold: 0.1, rootMargin: '0px 0px -24px 0px' },
      );
      revealNodes.forEach((el) => observer.observe(el));
    } else {
      revealNodes.forEach((el) => el.classList.add('is-revealed'));
    }
  }

  /* ------------------------------------------------------------------------
     Interactive Live Timer Widget (Pure Web Audio API Beat + Ducking + Skip)
     ------------------------------------------------------------------------ */
  const mockup = document.getElementById('liveTimerMockup');
  if (!mockup) {
    return;
  }

  const demoTabs = mockup.querySelectorAll('[data-demo-tab]');
  const modeTitleEl = document.getElementById('mockupModeTitle');
  const modeSubtitleEl = document.getElementById('mockupModeSubtitle');
  const tabataPhaseSwitch = document.getElementById('tabataPhaseSwitch');
  const emomStatusStrip = document.getElementById('emomStatusStrip');
  const ringArc = document.getElementById('timerRingArc');
  const ringLabel = document.getElementById('timerPhaseLabel');
  const ringDigits = document.getElementById('timerDigits');
  const ringTotal = document.getElementById('timerTotalLine');
  const equalizer = document.getElementById('timerEqualizer');
  const soundBtn = document.getElementById('timerSoundBtn');
  const soundLabel = document.getElementById('timerSoundLabel');
  const nowPlayingBar = document.getElementById('nowPlayingBar');
  const nowPlayingArt = document.getElementById('nowPlayingArt');
  const nowPlayingBadge = document.getElementById('nowPlayingBadge');
  const nowPlayingDuckPill = document.getElementById('nowPlayingDuckPill');
  const nowPlayingTrack = document.getElementById('nowPlayingTrack');
  const nowPlayingSub = document.getElementById('nowPlayingSub');
  const nowPlayingSkipBtn = document.getElementById('nowPlayingSkipBtn');
  const cueBanner = document.getElementById('timerCueBanner');
  const cueText = document.getElementById('timerCueText');
  const phaseButtons = mockup.querySelectorAll('[data-phase-btn]');
  const toggleBtn = document.getElementById('timerToggleBtn');
  const toggleBtnLabel = document.getElementById('timerToggleLabel');
  const togglePauseIcon = toggleBtn ? toggleBtn.querySelector('.ctrl-btn__svg--pause') : null;
  const togglePlayIcon = toggleBtn ? toggleBtn.querySelector('.ctrl-btn__svg--play') : null;
  const signalBtn = document.getElementById('timerSignalBtn');
  const signalBtnLabel = document.getElementById('timerSignalLabel');
  const resetBtn = document.getElementById('timerResetBtn');

  /* Timing constants */
  const WORK_DURATION_MS = 20_000;
  const REST_DURATION_MS = 10_000;
  const TABATA_TOTAL_ROUNDS = 8;
  const TABATA_TOTAL_WORKOUT_MS =
    TABATA_TOTAL_ROUNDS * WORK_DURATION_MS + (TABATA_TOTAL_ROUNDS - 1) * REST_DURATION_MS;

  const EMOM_ROUND_MS = 60_000;
  const EMOM_TOTAL_ROUNDS = 10;
  const EMOM_TOTAL_WORKOUT_MS = EMOM_TOTAL_ROUNDS * EMOM_ROUND_MS;

  // Exact countdown windows from TabataEngine.kt (5 s) & EmomEngine.kt (10 s)
  const TABATA_FINAL_COUNTDOWN_SECONDS = 5;
  const EMOM_FINAL_COUNTDOWN_SECONDS = 10;
  const EMOM_HALFWAY_REMAINING_SECOND = 30;

  const RADIUS = 108;
  const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
  if (ringArc) {
    ringArc.style.strokeDasharray = `${CIRCUMFERENCE} ${CIRCUMFERENCE}`;
  }

  /* 10 Distinct Synthesized Workout Beat Tracks — contrasting timbres, density & 16-bar arrangement arcs */
  const DEMO_TRACKS = [
    {
      // 01 · Electro House (E minor, 126 BPM) — pumping club 4/4, bouncy bass, offbeat open hats & catchy syncopated hook
      name: '01 · Overdrive Pulse',
      artist: 'Pulse Lab',
      style: 'Electro House',
      bpm: 126,
      cover: 'assets/covers/track-01.webp',
      swing: 0.07,
      pump: 0.46,
      arrangement: [
        'intro', 'intro', 'groove', 'groove',
        'drive', 'drive', 'drive', 'drive',
        'break', 'break', 'peak', 'peak',
        'peak', 'peak', 'strip', 'strip',
      ],
      breakStyle: 'kickless',
      fillType: 'clap',
      kickProfile: { startHz: 158, baseHz: 46, decay: 0.19, click: 0.16, gain: 0.78 },
      hatProfile: { freq: 8600, tone: 0.13 },
      snareProfile: { type: 'clap', freq: 1650, gain: 0.21 },
      percProfile: { type: 'shaker', freq: 6200, gain: 0.07 },
      bassProfile: { wave: 'sawtooth', cutoff: 430, envAmt: 520, q: 2.2, subMix: 0.46, gain: 0.22, gate: 1.45 },
      stabProfile: { wave: 'sawtooth', cutoff: 1250, decay: 0.18, gain: 0.078 },
      leadProfile: { type: 'pluck', wave: 'triangle', cutoff: 2100, decay: 0.15, gain: 0.064 },
      kick: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0],
      hat:  [0, 1, 3, 1, 0, 1, 3, 1, 0, 1, 3, 1, 0, 1, 3, 2],
      clap: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
      perc: [0, 0, 1, 0, 0, 0, 1, 1, 0, 0, 1, 0, 0, 0, 1, 0],
      bass:  [82.41, 0, 82.41, 98.0, 0, 82.41, 110.0, 0, 82.41, 0, 73.42, 82.41, 0, 98.0, 110.0, 98.0],
      bassB: [82.41, 0, 123.47, 110.0, 0, 98.0, 82.41, 0, 73.42, 0, 82.41, 98.0, 0, 110.0, 123.47, 98.0],
      stabSteps: { 0: [329.63, 392.0, 493.88], 6: [329.63, 392.0, 493.88], 11: [293.66, 392.0, 440.0] },
      lead:  [0, 0, 329.63, 0, 0, 0, 392.0, 0, 493.88, 0, 0, 440.0, 0, 392.0, 0, 0],
      leadB: [0, 0, 493.88, 0, 587.33, 0, 493.88, 0, 440.0, 0, 392.0, 0, 440.0, 0, 493.88, 0],
    },
    {
      // 02 · HIIT Techno (F# minor, 138 BPM) — lean minimal-hypnotic acid techno, squelchy 303 bass & metallic pulse (no lush chords)
      name: '02 · Sprint Mode',
      artist: 'Volt Runner',
      style: 'HIIT Techno',
      bpm: 138,
      cover: 'assets/covers/track-02.webp',
      swing: 0.0,
      pump: 0.34,
      arrangement: [
        'intro', 'groove', 'groove', 'groove',
        'drive', 'drive', 'drive', 'break',
        'drive', 'drive', 'peak', 'peak',
        'peak', 'peak', 'peak', 'strip',
      ],
      breakStyle: 'bassonly',
      fillType: 'hat',
      kickProfile: { startHz: 178, baseHz: 48, decay: 0.16, click: 0.23, gain: 0.82 },
      hatProfile: { freq: 9800, tone: 0.14 },
      snareProfile: { type: 'clap', freq: 1950, gain: 0.17 },
      percProfile: { type: 'metal', freq: 1320, gain: 0.075 },
      bassProfile: { wave: 'sawtooth', cutoff: 380, envAmt: 920, q: 5.8, subMix: 0.38, gain: 0.2, gate: 1.05, acid: true },
      arpProfile: { wave: 'square', cutoff: 1450, decay: 0.075, gain: 0.052 },
      kick: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0],
      hat:  [1, 2, 3, 1, 1, 2, 3, 1, 1, 2, 3, 1, 1, 2, 3, 2],
      clap: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
      perc: [0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1],
      bass:  [92.5, 92.5, 185.0, 92.5, 110.0, 92.5, 185.0, 92.5, 92.5, 92.5, 185.0, 92.5, 138.59, 123.47, 110.0, 92.5],
      bassB: [92.5, 185.0, 92.5, 110.0, 123.47, 185.0, 92.5, 123.47, 92.5, 185.0, 146.83, 138.59, 123.47, 110.0, 123.47, 185.0],
      arp:   [369.99, 0, 0, 369.99, 0, 0, 440.0, 0, 369.99, 0, 0, 554.37, 0, 0, 493.88, 0],
    },
    {
      // 03 · Dark Bass (D minor, 118 BPM) — spacious brooding heavy sub-bass, warm dark fifth-pad & sparse grounded lifting groove
      name: '03 · Iron Tempo',
      artist: 'Heavy Grid',
      style: 'Dark Bass',
      bpm: 118,
      cover: 'assets/covers/track-03.webp',
      swing: 0.04,
      pump: 0.24,
      arrangement: [
        'intro', 'intro', 'groove', 'groove',
        'drive', 'drive', 'break', 'break',
        'drive', 'drive', 'peak', 'peak',
        'peak', 'strip', 'strip', 'strip',
      ],
      breakStyle: 'pad',
      fillType: 'tom',
      kickProfile: { startHz: 140, baseHz: 40, decay: 0.28, click: 0.13, gain: 0.84 },
      hatProfile: { freq: 6800, tone: 0.1 },
      snareProfile: { type: 'snare', freq: 1400, gain: 0.22 },
      percProfile: { type: 'tom', freq: 175, gain: 0.11 },
      bassProfile: { wave: 'sawtooth', cutoff: 260, envAmt: 340, q: 2.6, subMix: 0.76, gain: 0.24, gate: 2.15, glide: 0.04 },
      padProfile: { wave: 'triangle', cutoff: 760, gain: 0.046 },
      leadProfile: { type: 'pluck', wave: 'triangle', cutoff: 1050, decay: 0.24, gain: 0.056 },
      kick: [1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1, 0],
      hat:  [0, 0, 2, 0, 0, 0, 2, 0, 0, 0, 2, 0, 0, 0, 3, 0],
      clap: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
      perc: [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0],
      bass:  [73.42, 0, 0, 0, 87.31, 0, 82.41, 0, 73.42, 0, 65.41, 0, 0, 0, 73.42, 0],
      bassB: [73.42, 0, 0, 87.31, 110.0, 0, 0, 0, 73.42, 0, 65.41, 0, 87.31, 0, 65.41, 0],
      padChords: [
        [146.83, 220.0, 293.66],
        [116.54, 174.61, 293.66],
        [130.81, 196.0, 261.63],
        [146.83, 220.0, 261.63],
      ],
      lead:  [293.66, 0, 0, 0, 0, 0, 349.23, 0, 329.63, 0, 0, 0, 261.63, 0, 0, 0],
      leadB: [293.66, 0, 0, 349.23, 0, 0, 440.0, 0, 349.23, 0, 329.63, 0, 293.66, 0, 261.63, 0],
    },
    {
      // 04 · Synth Drive (A minor, 132 BPM) — melodic retrowave propulsion, singing dual-osc lead hook & pulsing 8th analog bass
      name: '04 · Kinetic Surge',
      artist: 'Neon Circuit',
      style: 'Synth Drive',
      bpm: 132,
      cover: 'assets/covers/track-04.webp',
      swing: 0.0,
      pump: 0.4,
      arrangement: [
        'intro', 'intro', 'groove', 'groove',
        'drive', 'drive', 'drive', 'drive',
        'break', 'break', 'peak', 'peak',
        'peak', 'peak', 'drive', 'strip',
      ],
      breakStyle: 'pad',
      fillType: 'snare',
      kickProfile: { startHz: 162, baseHz: 47, decay: 0.18, click: 0.18, gain: 0.76 },
      hatProfile: { freq: 9100, tone: 0.11 },
      snareProfile: { type: 'snare', freq: 1900, gain: 0.22 },
      bassProfile: { wave: 'sawtooth', cutoff: 500, envAmt: 420, q: 1.8, subMix: 0.44, gain: 0.21, gate: 1.35 },
      padProfile: { wave: 'sawtooth', cutoff: 1050, gain: 0.042 },
      leadProfile: { type: 'retro', wave: 'sawtooth', cutoff: 2150, decay: 0.28, gain: 0.068 },
      arpProfile: { wave: 'triangle', cutoff: 2100, decay: 0.11, gain: 0.055 },
      kick: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0],
      hat:  [0, 1, 2, 1, 0, 1, 2, 1, 0, 1, 2, 1, 0, 1, 3, 1],
      clap: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
      perc: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      bass:  [110.0, 0, 110.0, 0, 110.0, 0, 130.81, 0, 87.31, 0, 87.31, 0, 98.0, 0, 98.0, 0],
      bassB: [110.0, 0, 110.0, 0, 146.83, 0, 130.81, 0, 98.0, 0, 98.0, 0, 87.31, 0, 98.0, 0],
      padChords: [
        [220.0, 261.63, 329.63],
        [174.61, 220.0, 261.63],
        [261.63, 329.63, 392.0],
        [196.0, 246.94, 293.66],
      ],
      lead:  [440.0, 0, 0, 523.25, 0, 0, 659.25, 0, 587.33, 0, 523.25, 0, 493.88, 0, 0, 0],
      leadB: [659.25, 0, 0, 783.99, 0, 0, 659.25, 587.33, 523.25, 0, 587.33, 0, 659.25, 0, 523.25, 0],
      arp:   [440.0, 523.25, 659.25, 523.25, 440.0, 523.25, 587.33, 523.25, 392.0, 493.88, 587.33, 493.88, 349.23, 440.0, 523.25, 493.88],
    },
    {
      // 05 · Industrial (C Phrygian, 124 BPM) — aggressive minimal-percussive stomp, metallic anvil clangs & gritty square bass riff
      name: '05 · Barbell Riot',
      artist: 'Steelworks',
      style: 'Industrial',
      bpm: 124,
      cover: 'assets/covers/track-05.webp',
      swing: 0.0,
      pump: 0.2,
      arrangement: [
        'intro', 'groove', 'drive', 'drive',
        'drive', 'drive', 'drive', 'break',
        'peak', 'peak', 'peak', 'peak',
        'drive', 'drive', 'strip', 'break',
      ],
      breakStyle: 'perc',
      fillType: 'industrial',
      kickProfile: { startHz: 192, baseHz: 43, decay: 0.22, click: 0.28, gain: 0.85 },
      hatProfile: { freq: 7600, tone: 0.13 },
      snareProfile: { type: 'industrial', freq: 1550, gain: 0.25 },
      percProfile: { type: 'metal', freq: 920, gain: 0.105 },
      bassProfile: { wave: 'square', cutoff: 340, envAmt: 660, q: 4.2, subMix: 0.5, gain: 0.23, gate: 1.5, grit: true },
      stabProfile: { wave: 'square', cutoff: 940, decay: 0.12, gain: 0.075 },
      kick: [1, 0, 1, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 0],
      hat:  [0, 0, 2, 0, 0, 0, 3, 0, 0, 0, 2, 1, 0, 2, 0, 0],
      clap: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0],
      perc: [0, 1, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 1],
      bass:  [65.41, 65.41, 0, 69.3, 65.41, 0, 98.0, 0, 65.41, 0, 77.78, 0, 69.3, 65.41, 98.0, 0],
      bassB: [65.41, 0, 69.3, 65.41, 98.0, 0, 77.78, 69.3, 65.41, 65.41, 0, 98.0, 103.83, 98.0, 69.3, 0],
      stabSteps: { 2: [261.63, 277.18, 392.0], 11: [261.63, 311.13, 392.0] },
    },
    {
      // 06 · Fast Break (G minor, 144 BPM) — agile syncopated breakbeat, nimble rolling bass, shakers & glassy pluck motif
      name: '06 · Apex Velocity',
      artist: 'Hyperline',
      style: 'Fast Break',
      bpm: 144,
      cover: 'assets/covers/track-06.webp',
      swing: 0.04,
      pump: 0.26,
      arrangement: [
        'intro', 'intro', 'groove', 'drive',
        'drive', 'drive', 'drive', 'strip',
        'break', 'break', 'peak', 'peak',
        'peak', 'peak', 'drive', 'strip',
      ],
      breakStyle: 'kickless',
      fillType: 'snare',
      kickProfile: { startHz: 165, baseHz: 51, decay: 0.15, click: 0.19, gain: 0.77 },
      hatProfile: { freq: 9800, tone: 0.12 },
      snareProfile: { type: 'snare', freq: 2150, gain: 0.24 },
      percProfile: { type: 'shaker', freq: 7400, gain: 0.075 },
      bassProfile: { wave: 'sawtooth', cutoff: 560, envAmt: 480, q: 2.3, subMix: 0.46, gain: 0.21, gate: 1.25 },
      stabProfile: { wave: 'triangle', cutoff: 1700, decay: 0.15, gain: 0.072 },
      leadProfile: { type: 'pluck', wave: 'triangle', cutoff: 2600, decay: 0.13, gain: 0.068 },
      kick: [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0],
      hat:  [2, 1, 2, 1, 2, 1, 3, 1, 2, 1, 2, 1, 2, 1, 3, 1],
      clap: [0, 0, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 0],
      perc: [1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1],
      bass:  [98.0, 0, 98.0, 116.54, 130.81, 0, 146.83, 0, 98.0, 0, 130.81, 0, 116.54, 0, 98.0, 87.31],
      bassB: [98.0, 0, 146.83, 130.81, 116.54, 0, 98.0, 0, 116.54, 0, 130.81, 146.83, 155.56, 0, 146.83, 116.54],
      stabSteps: { 0: [392.0, 466.16, 587.33], 10: [311.13, 392.0, 466.16] },
      lead:  [0, 0, 587.33, 0, 0, 466.16, 0, 523.25, 0, 0, 587.33, 0, 698.46, 0, 587.33, 0],
      leadB: [783.99, 0, 698.46, 0, 587.33, 0, 523.25, 0, 466.16, 0, 523.25, 0, 587.33, 0, 466.16, 0],
    },
    {
      // 07 · Trap Bounce (B minor, 116 BPM) — cavernous halftime 808 bounce, rapid hat ratchets & haunting minimal bell motif
      name: '07 · Deep Grit',
      artist: 'Subforge',
      style: 'Trap Bounce',
      bpm: 116,
      cover: 'assets/covers/track-07.webp',
      swing: 0.08,
      pump: 0.18,
      arrangement: [
        'intro', 'intro', 'groove', 'groove',
        'drive', 'drive', 'drive', 'drive',
        'break', 'groove', 'peak', 'peak',
        'peak', 'peak', 'strip', 'strip',
      ],
      breakStyle: 'kickless',
      fillType: 'ratchet',
      kickProfile: { startHz: 132, baseHz: 37, decay: 0.36, click: 0.12, gain: 0.86 },
      hatProfile: { freq: 10500, tone: 0.13 },
      snareProfile: { type: 'snare', freq: 1980, gain: 0.24 },
      percProfile: { type: 'rim', freq: 1200, gain: 0.085 },
      bassProfile: { wave: 'triangle', cutoff: 260, envAmt: 220, q: 1.6, subMix: 0.78, gain: 0.26, gate: 2.55, glide: 0.055 },
      leadProfile: { type: 'bell', wave: 'sine', cutoff: 2600, decay: 0.32, gain: 0.072 },
      kick: [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0],
      hat:  [2, 1, 1, 2, 1, 1, 2, 1, 2, 1, 1, 2, 1, 2, 2, 3],
      clap: [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      perc: [0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0],
      bass:  [61.74, 0, 0, 0, 0, 0, 61.74, 0, 0, 0, 73.42, 0, 0, 0, 82.41, 0],
      bassB: [61.74, 0, 0, 0, 0, 0, 73.42, 0, 0, 0, 82.41, 0, 92.5, 0, 55.0, 0],
      lead:  [493.88, 0, 0, 587.33, 0, 0, 554.37, 0, 0, 0, 493.88, 0, 0, 0, 440.0, 0],
      leadB: [739.99, 0, 0, 659.25, 0, 0, 587.33, 0, 554.37, 0, 0, 493.88, 0, 587.33, 0, 0],
    },
    {
      // 08 · Tech House (F minor, 130 BPM) — dry minimal-percussive swung groove, tribal toms, funky bass & sparse micro-chord blips
      name: '08 · Turbo Cadence',
      artist: 'Aero Beats',
      style: 'Tech House',
      bpm: 130,
      cover: 'assets/covers/track-08.webp',
      swing: 0.14,
      pump: 0.44,
      arrangement: [
        'intro', 'intro', 'groove', 'groove',
        'groove', 'drive', 'drive', 'drive',
        'break', 'break', 'drive', 'peak',
        'peak', 'peak', 'strip', 'strip',
      ],
      breakStyle: 'perc',
      fillType: 'tom',
      kickProfile: { startHz: 154, baseHz: 46, decay: 0.17, click: 0.18, gain: 0.8 },
      hatProfile: { freq: 9000, tone: 0.13 },
      snareProfile: { type: 'clap', freq: 1750, gain: 0.2 },
      percProfile: { type: 'tom', freq: 245, gain: 0.12 },
      bassProfile: { wave: 'sawtooth', cutoff: 430, envAmt: 460, q: 2.8, subMix: 0.5, gain: 0.24, gate: 1.25 },
      stabProfile: { wave: 'triangle', cutoff: 1150, decay: 0.1, gain: 0.072 },
      kick: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0],
      hat:  [0, 1, 3, 0, 0, 1, 3, 1, 0, 1, 3, 0, 0, 1, 3, 2],
      clap: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
      perc: [0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 1, 0, 0],
      bass:  [87.31, 0, 0, 87.31, 0, 103.83, 116.54, 0, 87.31, 0, 130.81, 0, 116.54, 0, 103.83, 0],
      bassB: [87.31, 0, 130.81, 0, 0, 103.83, 116.54, 130.81, 87.31, 0, 103.83, 0, 116.54, 103.83, 77.78, 0],
      stabSteps: { 2: [349.23, 415.3, 523.25], 14: [311.13, 392.0, 466.16] },
    },
    {
      // 09 · Hard Electro (G# minor, 136 BPM) — razor-sharp cyberpunk electro, syncopated kick, edgy octave bass & laser riff
      name: '09 · Redline Focus',
      artist: 'Kinetix',
      style: 'Hard Electro',
      bpm: 136,
      cover: 'assets/covers/track-09.webp',
      swing: 0.0,
      pump: 0.34,
      arrangement: [
        'intro', 'groove', 'drive', 'drive',
        'drive', 'drive', 'break', 'break',
        'peak', 'peak', 'peak', 'peak',
        'peak', 'drive', 'strip', 'strip',
      ],
      breakStyle: 'bassonly',
      fillType: 'industrial',
      kickProfile: { startHz: 184, baseHz: 47, decay: 0.16, click: 0.25, gain: 0.82 },
      hatProfile: { freq: 9600, tone: 0.14 },
      snareProfile: { type: 'industrial', freq: 1880, gain: 0.23 },
      percProfile: { type: 'metal', freq: 1580, gain: 0.08 },
      bassProfile: { wave: 'square', cutoff: 510, envAmt: 740, q: 3.8, subMix: 0.42, gain: 0.22, gate: 1.15, grit: true },
      stabProfile: { wave: 'square', cutoff: 1320, decay: 0.11, gain: 0.068 },
      leadProfile: { type: 'pluck', wave: 'sawtooth', cutoff: 2300, decay: 0.11, gain: 0.066 },
      kick: [1, 0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 0, 1, 0, 1, 0],
      hat:  [1, 1, 3, 0, 1, 1, 3, 1, 1, 1, 3, 0, 1, 2, 3, 2],
      clap: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1],
      perc: [0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0],
      bass:  [103.83, 0, 103.83, 207.65, 123.47, 0, 138.59, 0, 103.83, 123.47, 155.56, 0, 138.59, 0, 123.47, 103.83],
      bassB: [103.83, 207.65, 103.83, 0, 138.59, 0, 155.56, 138.59, 103.83, 0, 123.47, 155.56, 164.81, 155.56, 138.59, 123.47],
      stabSteps: { 0: [415.3, 493.88, 622.25], 7: [369.99, 466.16, 554.37] },
      lead:  [415.3, 0, 493.88, 0, 622.25, 0, 0, 493.88, 415.3, 0, 554.37, 0, 622.25, 0, 493.88, 0],
      leadB: [830.61, 0, 622.25, 0, 659.25, 0, 622.25, 554.37, 493.88, 0, 554.37, 0, 622.25, 554.37, 493.88, 0],
    },
    {
      // 10 · Power Anthem (A minor -> C major lift, 140 BPM) — triumphant progressive finisher, soaring anthem lead, uplifting chords & shimmering peak arp
      name: '10 · Final Push',
      artist: 'Peak State',
      style: 'Power Anthem',
      bpm: 140,
      cover: 'assets/covers/track-10.webp',
      swing: 0.0,
      pump: 0.44,
      arrangement: [
        'intro', 'intro', 'groove', 'groove',
        'drive', 'drive', 'drive', 'drive',
        'break', 'break', 'peak', 'peak',
        'peak', 'peak', 'peak', 'strip',
      ],
      breakStyle: 'pad',
      fillType: 'snare',
      kickProfile: { startHz: 170, baseHz: 46, decay: 0.19, click: 0.21, gain: 0.82 },
      hatProfile: { freq: 9200, tone: 0.13 },
      snareProfile: { type: 'clap', freq: 1800, gain: 0.21 },
      percProfile: { type: 'shaker', freq: 7000, gain: 0.065 },
      bassProfile: { wave: 'sawtooth', cutoff: 540, envAmt: 560, q: 2.2, subMix: 0.46, gain: 0.22, gate: 1.4 },
      padProfile: { wave: 'sawtooth', cutoff: 1200, gain: 0.044 },
      stabProfile: { wave: 'sawtooth', cutoff: 1550, decay: 0.2, gain: 0.074 },
      leadProfile: { type: 'retro', wave: 'sawtooth', cutoff: 2400, decay: 0.26, gain: 0.068 },
      arpProfile: { wave: 'triangle', cutoff: 2350, decay: 0.1, gain: 0.056 },
      kick: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0],
      hat:  [1, 1, 3, 1, 1, 1, 3, 1, 1, 1, 3, 1, 1, 2, 3, 2],
      clap: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
      perc: [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 1],
      bass:  [110.0, 0, 110.0, 130.81, 87.31, 0, 87.31, 110.0, 98.0, 0, 98.0, 123.47, 130.81, 0, 146.83, 123.47],
      bassB: [110.0, 0, 164.81, 146.83, 87.31, 0, 130.81, 110.0, 98.0, 0, 146.83, 130.81, 130.81, 146.83, 164.81, 196.0],
      padChords: [
        [220.0, 329.63, 440.0],
        [174.61, 261.63, 349.23],
        [196.0, 293.66, 392.0],
        [261.63, 329.63, 392.0],
      ],
      stabSteps: { 0: [220.0, 329.63, 440.0], 4: [174.61, 261.63, 349.23], 8: [196.0, 293.66, 392.0], 12: [261.63, 329.63, 392.0] },
      lead:  [440.0, 0, 523.25, 0, 659.25, 0, 0, 587.33, 523.25, 0, 587.33, 0, 659.25, 0, 0, 0],
      leadB: [659.25, 0, 783.99, 0, 880.0, 0, 783.99, 0, 659.25, 0, 783.99, 0, 880.0, 0, 783.99, 659.25],
      arp:   [440.0, 523.25, 659.25, 880.0, 523.25, 659.25, 783.99, 659.25, 392.0, 493.88, 587.33, 783.99, 523.25, 659.25, 783.99, 880.0],
    },
  ];

  /* Pre-render & preload all 10 studio cover images once for zero-flicker, 0 px layout-shift switching */
  const trackCoverNodes = [];
  if (nowPlayingArt) {
    const existingFirst = nowPlayingArt.querySelector('img[data-cover-idx="0"]');
    DEMO_TRACKS.forEach((track, idx) => {
      let img;
      if (idx === 0 && existingFirst) {
        img = existingFirst;
      } else {
        img = document.createElement('img');
        img.className = 'now-playing__cover';
        img.dataset.coverIdx = String(idx);
        img.src = track.cover;
        img.alt = '';
        img.width = 256;
        img.height = 256;
        img.decoding = 'async';
        img.loading = 'eager';
        nowPlayingArt.appendChild(img);
      }
      if (typeof img.decode === 'function') {
        img.decode().catch(() => {});
      }
      trackCoverNodes.push(img);
    });
  }

  /* Coaching phrases — 1:1 from values/strings.xml & values-de/strings.xml */
  const TABATA_WORK_CUE_KEYS = [
    'widget.coach.tabataWork1',
    'widget.coach.tabataWork2',
    'widget.coach.tabataWork3',
    'widget.coach.tabataWork4',
    'widget.coach.tabataWork5',
    'widget.coach.tabataWork6',
    'widget.coach.tabataWork7',
    'widget.coach.tabataWork8',
    'widget.coach.tabataWork9',
    'widget.coach.tabataWork10',
    'widget.coach.tabataWork11',
    'widget.coach.tabataWork12',
  ];
  const TABATA_REST_CUE_KEYS = [
    'widget.coach.tabataRest1',
    'widget.coach.tabataRest2',
    'widget.coach.tabataRest3',
    'widget.coach.tabataRest4',
  ];
  const EMOM_ROUND_CUE_KEYS = [
    'widget.coach.emomRound1',
    'widget.coach.emomRound2',
    'widget.coach.emomRound3',
    'widget.coach.emomRound4',
    'widget.coach.emomRound5',
    'widget.coach.emomRound6',
    'widget.coach.emomRound7',
    'widget.coach.emomRound8',
    'widget.coach.emomRound9',
    'widget.coach.emomRound10',
    'widget.coach.emomRound11',
    'widget.coach.emomRound12',
  ];
  const EMOM_HALFWAY_CUE_KEYS = [
    'widget.coach.emomHalfway1',
    'widget.coach.emomHalfway2',
    'widget.coach.emomHalfway3',
  ];
  const DEMO_COUNTDOWN_DIGITS = ['3', '2', '1'];

  /* ------------------------------------------------------------------------
     Pure Web Audio API Engine (Workout Beat + Live Ducking + Original App Beeps)
     Beep synthesis mirrors app/.../speech/BeepToneGenerator.kt 1:1 and
     Tabata rest double-beep mirrors TimerForegroundService.kt.
     ------------------------------------------------------------------------ */
  const MUSIC_GAIN_NORMAL = 0.36;
  const MUSIC_GAIN_DUCKED = 0.072; // ~20% of normal volume

  const BEEP_SAMPLE_RATE = 44_100;
  const BEEP_FREQUENCY_HZ = 880.0;
  const BEEP_SHORT_DURATION_MS = 120;
  const BEEP_LONG_DURATION_MS = 480;
  const BEEP_FADE_MS = 10;
  const BEEP_PEAK_AMPLITUDE = 0.48;
  const TABATA_REST_DOUBLE_BEEP_GAP_MS = 220;

  let audioCtx = null;
  let masterCompressor = null;
  let musicGain = null;
  let musicMidEq = null;
  let musicLowShelf = null;
  let activeTrackBus = null;
  let activeMelodicBus = null;
  let cueGain = null;
  let noiseBuffer = null;
  let shortBeepBuffer = null;
  let longBeepBuffer = null;
  let activeBeepSources = [];

  let soundEnabled = false;
  let beatSchedulerId = null;
  let nextStepTime = 0;
  let currentStep = 0;
  let currentTrackIdx = 0;

  let duckToken = 0;
  let duckRestoreTimeoutId = null;
  let skipBadgeTimeoutId = null;
  let isMusicDucked = false;

  /**
   * Generates a mono PCM AudioBuffer identical to BeepToneGenerator.kt:
   * 44.1 kHz pure 880 Hz sine wave, 10 ms linear fade-in/out, 0.48 peak amplitude.
   */
  function createAndroidBeepBuffer(ctx, durationMs) {
    const sampleCount = Math.max(2, Math.floor((BEEP_SAMPLE_RATE * durationMs) / 1000));
    const fadeSamples = Math.max(1, Math.floor((BEEP_SAMPLE_RATE * BEEP_FADE_MS) / 1000));
    const buffer = ctx.createBuffer(1, sampleCount, BEEP_SAMPLE_RATE);
    const channel = buffer.getChannelData(0);

    for (let i = 0; i < sampleCount; i += 1) {
      const timeSeconds = i / BEEP_SAMPLE_RATE;
      const sine = Math.sin(2.0 * Math.PI * BEEP_FREQUENCY_HZ * timeSeconds);
      let envelope = 1.0;
      if (i < fadeSamples) {
        envelope = i / fadeSamples;
      } else if (i >= sampleCount - fadeSamples) {
        envelope = (sampleCount - 1 - i) / fadeSamples;
      }
      if (envelope < 0) envelope = 0;
      else if (envelope > 1) envelope = 1;
      channel[i] = sine * envelope * BEEP_PEAK_AMPLITUDE;
    }

    return buffer;
  }

  function ensureAudioEngine() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) {
      return null;
    }
    if (!audioCtx) {
      audioCtx = new AudioCtx();
      masterCompressor = audioCtx.createDynamicsCompressor();
      masterCompressor.threshold.value = -12;
      masterCompressor.knee.value = 16;
      masterCompressor.ratio.value = 4.5;
      masterCompressor.attack.value = 0.003;
      masterCompressor.release.value = 0.14;
      masterCompressor.connect(audioCtx.destination);

      musicGain = audioCtx.createGain();
      musicGain.gain.setValueAtTime(MUSIC_GAIN_NORMAL, audioCtx.currentTime);
      musicGain.connect(masterCompressor);

      // Keep vocal presence mids (1.45 kHz) tidy so voice cues & 880 Hz beeps stay crystal clear
      musicMidEq = audioCtx.createBiquadFilter();
      musicMidEq.type = 'peaking';
      musicMidEq.frequency.value = 1450;
      musicMidEq.Q.value = 0.85;
      musicMidEq.gain.value = -3.8;
      musicMidEq.connect(musicGain);

      musicLowShelf = audioCtx.createBiquadFilter();
      musicLowShelf.type = 'lowshelf';
      musicLowShelf.frequency.value = 95;
      musicLowShelf.gain.value = 1.8;
      musicLowShelf.connect(musicMidEq);

      // Direct unity-gain path to destination so the 0.48-amplitude sine beeps
      // play uncolored, matching Android SoundPool playback at volume 1.0f.
      cueGain = audioCtx.createGain();
      cueGain.gain.setValueAtTime(1.0, audioCtx.currentTime);
      cueGain.connect(audioCtx.destination);

      shortBeepBuffer = createAndroidBeepBuffer(audioCtx, BEEP_SHORT_DURATION_MS);
      longBeepBuffer = createAndroidBeepBuffer(audioCtx, BEEP_LONG_DURATION_MS);

      // Shared white-noise buffer (0.4 s) for hi-hat, snare & clap synthesis
      const bufferLen = Math.floor(audioCtx.sampleRate * 0.4);
      noiseBuffer = audioCtx.createBuffer(1, bufferLen, audioCtx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferLen; i += 1) {
        data[i] = Math.random() * 2 - 1;
      }
    }

    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function createFreshTrackBuses(fadeInSec = 0.025) {
    if (!audioCtx || !musicLowShelf) {
      return;
    }
    const now = audioCtx.currentTime;

    if (activeTrackBus) {
      const oldTrackBus = activeTrackBus;
      const oldMelodicBus = activeMelodicBus;
      try {
        oldTrackBus.gain.cancelScheduledValues(now);
        oldTrackBus.gain.setValueAtTime(Math.max(0.0001, oldTrackBus.gain.value), now);
        oldTrackBus.gain.setTargetAtTime(0.0001, now, 0.014);
      } catch (_err) {
        // Ignore gain ramp errors
      }
      window.setTimeout(() => {
        try {
          if (oldMelodicBus) oldMelodicBus.disconnect();
          oldTrackBus.disconnect();
        } catch (_err) {
          // Ignore already disconnected nodes
        }
      }, 140);
    }

    const trackBus = audioCtx.createGain();
    trackBus.gain.setValueAtTime(0.0001, now);
    trackBus.gain.linearRampToValueAtTime(1.0, now + Math.max(0.01, fadeInSec));
    trackBus.connect(musicLowShelf);

    // Sidechain bus for bass, stabs & arps — subtly pumps when kicks hit
    const melodicBus = audioCtx.createGain();
    melodicBus.gain.setValueAtTime(1.0, now);
    melodicBus.connect(trackBus);

    activeTrackBus = trackBus;
    activeMelodicBus = melodicBus;
  }

  function fadeOutActiveTrackBus() {
    if (!audioCtx || !activeTrackBus) {
      return;
    }
    const now = audioCtx.currentTime;
    const oldTrackBus = activeTrackBus;
    const oldMelodicBus = activeMelodicBus;
    activeTrackBus = null;
    activeMelodicBus = null;
    try {
      oldTrackBus.gain.cancelScheduledValues(now);
      oldTrackBus.gain.setValueAtTime(Math.max(0.0001, oldTrackBus.gain.value), now);
      oldTrackBus.gain.setTargetAtTime(0.0001, now, 0.014);
    } catch (_err) {
      // Ignore gain ramp errors
    }
    window.setTimeout(() => {
      try {
        if (oldMelodicBus) oldMelodicBus.disconnect();
        oldTrackBus.disconnect();
      } catch (_err) {
        // Ignore already disconnected nodes
      }
    }, 120);
  }

  function triggerSidechainPump(time, amount, releaseSec) {
    if (!activeMelodicBus || !amount || amount <= 0) {
      return;
    }
    const dip = Math.max(0.42, 1.0 - amount);
    const param = activeMelodicBus.gain;
    param.setTargetAtTime(dip, time, 0.004);
    param.setTargetAtTime(1.0, time + 0.024, Math.max(0.045, releaseSec));
  }

  function synthKick(time, track, accent = 1.0) {
    if (!audioCtx || !activeTrackBus) {
      return;
    }
    const cfg = track.kickProfile || { startHz: 158, baseHz: 46, decay: 0.19, click: 0.16, gain: 0.78 };
    const peak = cfg.gain * accent;
    const decay = cfg.decay;

    // Punchy sine body with fast pitch drop
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(cfg.startHz, time);
    osc.frequency.exponentialRampToValueAtTime(Math.max(28, cfg.baseHz), time + Math.min(0.075, decay * 0.42));

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(peak, time + 0.003);
    gain.gain.exponentialRampToValueAtTime(0.0008, time + decay);

    osc.connect(gain);
    gain.connect(activeTrackBus);
    osc.start(time);
    osc.stop(time + decay + 0.02);

    // Subtle transient click layer so the kick punches on phone speakers too
    if (noiseBuffer && cfg.click > 0) {
      const clickSrc = audioCtx.createBufferSource();
      clickSrc.buffer = noiseBuffer;
      const clickFilter = audioCtx.createBiquadFilter();
      clickFilter.type = 'bandpass';
      clickFilter.frequency.setValueAtTime(2400, time);
      clickFilter.Q.setValueAtTime(1.3, time);

      const clickGain = audioCtx.createGain();
      clickGain.gain.setValueAtTime(0.0001, time);
      clickGain.gain.linearRampToValueAtTime(cfg.click * accent, time + 0.0015);
      clickGain.gain.exponentialRampToValueAtTime(0.0005, time + 0.016);

      clickSrc.connect(clickFilter);
      clickFilter.connect(clickGain);
      clickGain.connect(activeTrackBus);
      clickSrc.start(time);
      clickSrc.stop(time + 0.02);
    }

    if (track.pump > 0) {
      const stepSec = 60 / track.bpm / 4;
      triggerSidechainPump(time, track.pump * accent, stepSec * 0.85);
    }
  }

  function synthHat(time, hatType, track, phraseLift = 1.0) {
    if (!audioCtx || !activeTrackBus || !noiseBuffer || !hatType) {
      return;
    }
    const cfg = track.hatProfile || { freq: 8600, tone: 0.13 };
    const isOpen = hatType === 3;
    const isAccent = hatType === 2;

    const src = audioCtx.createBufferSource();
    src.buffer = noiseBuffer;

    const hp = audioCtx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.setValueAtTime(Math.min(13000, cfg.freq * (isOpen ? 0.92 : 1.0) * phraseLift), time);

    const decay = isOpen ? 0.17 : isAccent ? 0.052 : 0.032;
    const peak = (isOpen ? 0.145 : isAccent ? 0.125 : 0.072) * (cfg.tone / 0.13);

    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(peak, time + 0.002);
    gain.gain.exponentialRampToValueAtTime(0.0006, time + decay);

    src.connect(hp);
    hp.connect(gain);
    gain.connect(activeTrackBus);
    src.start(time);
    src.stop(time + decay + 0.015);
  }

  function synthSnareOrClap(time, track, accent = 1.0) {
    if (!audioCtx || !activeTrackBus || !noiseBuffer) {
      return;
    }
    const cfg = track.snareProfile || { type: 'clap', freq: 1700, gain: 0.21 };
    const peak = cfg.gain * accent;

    if (cfg.type === 'snare' || cfg.type === 'industrial') {
      // Snappy pitched snare body
      const bodyOsc = audioCtx.createOscillator();
      const bodyGain = audioCtx.createGain();
      bodyOsc.type = 'triangle';
      bodyOsc.frequency.setValueAtTime(cfg.type === 'industrial' ? 235 : 195, time);
      bodyOsc.frequency.exponentialRampToValueAtTime(105, time + 0.065);

      bodyGain.gain.setValueAtTime(0.0001, time);
      bodyGain.gain.linearRampToValueAtTime(peak * 0.9, time + 0.0025);
      bodyGain.gain.exponentialRampToValueAtTime(0.0006, time + 0.095);

      bodyOsc.connect(bodyGain);
      bodyGain.connect(activeTrackBus);
      bodyOsc.start(time);
      bodyOsc.stop(time + 0.105);

      // Crisp snare wires / metallic noise
      const noise = audioCtx.createBufferSource();
      noise.buffer = noiseBuffer;
      const filter = audioCtx.createBiquadFilter();
      filter.type = cfg.type === 'industrial' ? 'bandpass' : 'highpass';
      filter.frequency.setValueAtTime(cfg.type === 'industrial' ? cfg.freq : 2500, time);
      if (cfg.type === 'industrial') {
        filter.Q.setValueAtTime(1.5, time);
      }

      const nGain = audioCtx.createGain();
      const tail = cfg.type === 'industrial' ? 0.145 : 0.115;
      nGain.gain.setValueAtTime(0.0001, time);
      nGain.gain.linearRampToValueAtTime(peak * 0.85, time + 0.003);
      nGain.gain.exponentialRampToValueAtTime(0.0006, time + tail);

      noise.connect(filter);
      filter.connect(nGain);
      nGain.connect(activeTrackBus);
      noise.start(time);
      noise.stop(time + tail + 0.015);
      return;
    }

    // Layered multi-burst handclap (3 crisp micro-transients + airy tail)
    const offsets = [0, 0.01, 0.021];
    offsets.forEach((offset, i) => {
      const t = time + offset;
      const src = audioCtx.createBufferSource();
      src.buffer = noiseBuffer;

      const filter = audioCtx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(cfg.freq + i * 95, t);
      filter.Q.setValueAtTime(1.35, t);

      const isFinalBurst = i === offsets.length - 1;
      const dur = isFinalBurst ? 0.125 : 0.022;
      const gain = audioCtx.createGain();
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(peak * (isFinalBurst ? 0.88 : 0.62), t + 0.002);
      gain.gain.exponentialRampToValueAtTime(0.0006, t + dur);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(activeTrackBus);
      src.start(t);
      src.stop(t + dur + 0.012);
    });
  }

  function synthPerc(time, track, accent = 1.0, stepIdx = 0) {
    if (!audioCtx || !activeTrackBus) {
      return;
    }
    const cfg = track.percProfile || { type: 'rim', freq: 1150, gain: 0.09 };
    const peak = cfg.gain * accent;

    if (cfg.type === 'shaker') {
      if (!noiseBuffer) return;
      const src = audioCtx.createBufferSource();
      src.buffer = noiseBuffer;
      const bp = audioCtx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(cfg.freq + (stepIdx % 2 === 0 ? 500 : -400), time);
      bp.Q.setValueAtTime(1.6, time);

      const gain = audioCtx.createGain();
      gain.gain.setValueAtTime(0.0001, time);
      gain.gain.linearRampToValueAtTime(peak, time + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0005, time + 0.045);

      src.connect(bp);
      bp.connect(gain);
      gain.connect(activeTrackBus);
      src.start(time);
      src.stop(time + 0.055);
      return;
    }

    if (cfg.type === 'tom') {
      // Warm pitched tribal conga / tom alternating high and low tuning by step
      const baseHz = cfg.freq * (stepIdx % 4 === 1 || stepIdx % 4 === 3 ? 1.24 : 0.92);
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(baseHz * 1.48, time);
      osc.frequency.exponentialRampToValueAtTime(Math.max(70, baseHz), time + 0.055);

      gain.gain.setValueAtTime(0.0001, time);
      gain.gain.linearRampToValueAtTime(peak, time + 0.003);
      gain.gain.exponentialRampToValueAtTime(0.0006, time + 0.125);

      osc.connect(gain);
      gain.connect(activeTrackBus);
      osc.start(time);
      osc.stop(time + 0.14);
      return;
    }

    if (cfg.type === 'metal') {
      // Dual-inharmonic metallic ping / industrial clang
      const bp = audioCtx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(cfg.freq * 1.25, time);
      bp.Q.setValueAtTime(2.8, time);

      const gain = audioCtx.createGain();
      gain.gain.setValueAtTime(0.0001, time);
      gain.gain.linearRampToValueAtTime(peak, time + 0.002);
      gain.gain.exponentialRampToValueAtTime(0.0005, time + 0.085);

      bp.connect(gain);
      gain.connect(activeTrackBus);

      [1.0, 1.47].forEach((ratio) => {
        const osc = audioCtx.createOscillator();
        osc.type = 'square';
        osc.frequency.setValueAtTime(cfg.freq * ratio, time);
        osc.connect(bp);
        osc.start(time);
        osc.stop(time + 0.095);
      });
      return;
    }

    // Crisp rimshot / woodblock click
    const osc = audioCtx.createOscillator();
    const filter = audioCtx.createBiquadFilter();
    const gain = audioCtx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(cfg.freq * 0.72, time);
    osc.frequency.exponentialRampToValueAtTime(cfg.freq * 0.36, time + 0.024);

    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(cfg.freq, time);
    filter.Q.setValueAtTime(2.4, time);

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(peak, time + 0.002);
    gain.gain.exponentialRampToValueAtTime(0.0005, time + 0.036);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(activeTrackBus);
    osc.start(time);
    osc.stop(time + 0.042);
  }

  function synthBass(time, freq, track, phraseLift = 1.0, accent = 1.0) {
    if (!audioCtx || !activeMelodicBus || !freq) {
      return;
    }
    const cfg = track.bassProfile || {
      wave: 'sawtooth',
      cutoff: 440,
      envAmt: 460,
      q: 2.4,
      subMix: 0.45,
      gain: 0.22,
      gate: 1.5,
    };
    const stepSec = 60 / track.bpm / 4;
    const noteDur = Math.max(0.085, stepSec * cfg.gate);

    // Warm character oscillator with resonant filter envelope
    const osc = audioCtx.createOscillator();
    const filter = audioCtx.createBiquadFilter();
    const gain = audioCtx.createGain();

    osc.type = cfg.wave;
    if (cfg.glide && cfg.glide > 0) {
      osc.frequency.setValueAtTime(freq * 0.94, time);
      osc.frequency.exponentialRampToValueAtTime(freq, time + cfg.glide);
    } else {
      osc.frequency.setValueAtTime(freq, time);
    }

    const isAcidAccent = Boolean(cfg.acid && freq >= 145);
    const baseCutoff = Math.max(115, cfg.cutoff * phraseLift);
    const envBoost = isAcidAccent ? 1.45 : 1.0;
    const envPeakHz = Math.min(3500, baseCutoff + cfg.envAmt * phraseLift * envBoost);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(envPeakHz, time);
    filter.frequency.exponentialRampToValueAtTime(
      Math.max(110, baseCutoff * (cfg.acid ? 0.56 : 0.72)),
      time + Math.min(0.18, noteDur * (cfg.acid ? 0.62 : 0.78)),
    );
    filter.Q.setValueAtTime(isAcidAccent ? Math.min(7.5, cfg.q * 1.2) : cfg.q, time);

    const peakGain = cfg.gain * accent;
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(peakGain, time + 0.007);
    gain.gain.setTargetAtTime(0.0005, time + noteDur * 0.35, Math.max(0.025, noteDur * 0.24));

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(activeMelodicBus);
    osc.start(time);
    osc.stop(time + noteDur + 0.04);

    // Optional upper-octave grit layer for industrial / hard-electro edge
    if (cfg.grit) {
      const gritOsc = audioCtx.createOscillator();
      const gritGain = audioCtx.createGain();
      gritOsc.type = 'sawtooth';
      gritOsc.frequency.setValueAtTime(freq * 2.0, time);
      gritOsc.detune.setValueAtTime(7, time);
      gritGain.gain.setValueAtTime(0.0001, time);
      gritGain.gain.linearRampToValueAtTime(peakGain * 0.24, time + 0.005);
      gritGain.gain.exponentialRampToValueAtTime(0.0005, time + Math.min(0.12, noteDur * 0.65));
      gritOsc.connect(gritGain);
      gritGain.connect(filter);
      gritOsc.start(time);
      gritOsc.stop(time + noteDur + 0.03);
    }

    // Clean fundamental sub-sine layer for studio weight & headphone depth
    const subOsc = audioCtx.createOscillator();
    const subGain = audioCtx.createGain();
    subOsc.type = 'sine';
    const subFreq = freq > 135 ? freq * 0.5 : freq;
    if (cfg.glide && cfg.glide > 0) {
      subOsc.frequency.setValueAtTime(subFreq * 0.94, time);
      subOsc.frequency.exponentialRampToValueAtTime(subFreq, time + cfg.glide);
    } else {
      subOsc.frequency.setValueAtTime(subFreq, time);
    }

    subGain.gain.setValueAtTime(0.0001, time);
    subGain.gain.linearRampToValueAtTime(peakGain * cfg.subMix, time + 0.008);
    subGain.gain.exponentialRampToValueAtTime(0.0006, time + noteDur);

    subOsc.connect(subGain);
    subGain.connect(activeMelodicBus);
    subOsc.start(time);
    subOsc.stop(time + noteDur + 0.03);
  }

  function synthStab(time, chordFreqs, track, phraseLift = 1.0, accent = 1.0) {
    if (!audioCtx || !activeMelodicBus || !chordFreqs || chordFreqs.length === 0) {
      return;
    }
    const cfg = track.stabProfile || { wave: 'sawtooth', cutoff: 1200, decay: 0.16, gain: 0.075 };
    const filter = audioCtx.createBiquadFilter();
    const env = audioCtx.createGain();

    const startHz = Math.min(3400, cfg.cutoff * 1.95 * phraseLift);
    const endHz = Math.max(220, cfg.cutoff * 0.58);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(startHz, time);
    filter.frequency.exponentialRampToValueAtTime(endHz, time + cfg.decay);
    filter.Q.setValueAtTime(1.6, time);

    const perVoiceGain = (cfg.gain * accent) / Math.sqrt(chordFreqs.length);
    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(perVoiceGain, time + 0.007);
    env.gain.exponentialRampToValueAtTime(0.0006, time + cfg.decay + 0.04);

    filter.connect(env);
    env.connect(activeMelodicBus);

    chordFreqs.forEach((f, idx) => {
      const osc = audioCtx.createOscillator();
      osc.type = cfg.wave;
      osc.frequency.setValueAtTime(f, time);
      osc.detune.setValueAtTime((idx - 1) * 5, time);
      osc.connect(filter);
      osc.start(time);
      osc.stop(time + cfg.decay + 0.06);
    });
  }

  function synthLead(time, freq, track, phraseLift = 1.0, accent = 1.0) {
    if (!audioCtx || !activeMelodicBus || !freq) {
      return;
    }
    const cfg = track.leadProfile || { type: 'pluck', wave: 'triangle', cutoff: 2000, decay: 0.16, gain: 0.064 };
    const peak = cfg.gain * accent;

    if (cfg.type === 'bell') {
      // Sparse haunting bell tone (fundamental sine + soft metallic harmonic overtone)
      const fund = audioCtx.createOscillator();
      const overtone = audioCtx.createOscillator();
      const fundGain = audioCtx.createGain();
      const overGain = audioCtx.createGain();

      fund.type = 'sine';
      fund.frequency.setValueAtTime(freq, time);
      overtone.type = 'sine';
      overtone.frequency.setValueAtTime(freq * 2.0, time);

      fundGain.gain.setValueAtTime(0.0001, time);
      fundGain.gain.linearRampToValueAtTime(peak, time + 0.004);
      fundGain.gain.exponentialRampToValueAtTime(0.0005, time + cfg.decay);

      overGain.gain.setValueAtTime(0.0001, time);
      overGain.gain.linearRampToValueAtTime(peak * 0.28, time + 0.003);
      overGain.gain.exponentialRampToValueAtTime(0.0005, time + cfg.decay * 0.45);

      fund.connect(fundGain);
      fundGain.connect(activeMelodicBus);
      overtone.connect(overGain);
      overGain.connect(activeMelodicBus);

      fund.start(time);
      fund.stop(time + cfg.decay + 0.03);
      overtone.start(time);
      overtone.stop(time + cfg.decay * 0.5 + 0.02);
      return;
    }

    const filter = audioCtx.createBiquadFilter();
    const env = audioCtx.createGain();
    const decay = cfg.decay;

    filter.type = 'lowpass';
    const peakHz = Math.min(3200, cfg.cutoff * 1.35 * phraseLift);
    filter.frequency.setValueAtTime(peakHz, time);
    filter.frequency.exponentialRampToValueAtTime(Math.max(360, cfg.cutoff * 0.52), time + decay);
    filter.Q.setValueAtTime(cfg.type === 'retro' ? 1.4 : 2.1, time);

    const detunes = cfg.type === 'retro' ? [-6, 6] : [0];
    const perOscGain = peak / Math.sqrt(detunes.length);

    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(perOscGain, time + (cfg.type === 'retro' ? 0.014 : 0.005));
    env.gain.exponentialRampToValueAtTime(0.0006, time + decay + 0.04);

    filter.connect(env);
    env.connect(activeMelodicBus);

    detunes.forEach((detuneCents) => {
      const osc = audioCtx.createOscillator();
      osc.type = cfg.wave;
      osc.frequency.setValueAtTime(freq, time);
      if (detuneCents !== 0) {
        osc.detune.setValueAtTime(detuneCents, time);
      }
      osc.connect(filter);
      osc.start(time);
      osc.stop(time + decay + 0.06);
    });
  }

  function synthPad(time, chordFreqs, track, durationSec, phraseLift = 1.0, levelScale = 1.0) {
    if (!audioCtx || !activeMelodicBus || !chordFreqs || chordFreqs.length === 0) {
      return;
    }
    const cfg = track.padProfile || { wave: 'triangle', cutoff: 960, gain: 0.042 };
    const dur = Math.min(2.6, Math.max(0.6, durationSec));
    const filter = audioCtx.createBiquadFilter();
    const env = audioCtx.createGain();

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(Math.max(260, cfg.cutoff * 0.72 * phraseLift), time);
    filter.frequency.linearRampToValueAtTime(Math.min(1800, cfg.cutoff * 1.18 * phraseLift), time + dur * 0.55);
    filter.Q.setValueAtTime(0.9, time);

    const peak = (cfg.gain * levelScale) / Math.sqrt(chordFreqs.length);
    const attack = Math.min(0.24, dur * 0.25);
    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(peak, time + attack);
    env.gain.linearRampToValueAtTime(peak * 0.88, time + dur * 0.74);
    env.gain.exponentialRampToValueAtTime(0.0005, time + dur);

    filter.connect(env);
    env.connect(activeMelodicBus);

    chordFreqs.forEach((f, idx) => {
      const osc = audioCtx.createOscillator();
      osc.type = cfg.wave;
      osc.frequency.setValueAtTime(f, time);
      osc.detune.setValueAtTime((idx - 1) * 4, time);
      osc.connect(filter);
      osc.start(time);
      osc.stop(time + dur + 0.04);
    });
  }

  function synthRiser(time, durationSec, gainPeak = 0.048) {
    if (!audioCtx || !activeTrackBus || !noiseBuffer) {
      return;
    }
    const dur = Math.min(1.3, Math.max(0.35, durationSec));
    const src = audioCtx.createBufferSource();
    src.buffer = noiseBuffer;
    src.loop = true;

    const bp = audioCtx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(420, time);
    bp.frequency.exponentialRampToValueAtTime(2200, time + dur);
    bp.Q.setValueAtTime(2.0, time);

    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(gainPeak, time + dur * 0.88);
    gain.gain.exponentialRampToValueAtTime(0.0005, time + dur);

    src.connect(bp);
    bp.connect(gain);
    gain.connect(activeTrackBus);
    src.start(time);
    src.stop(time + dur + 0.03);
  }

  function synthArp(time, freq, track, phraseLift = 1.0, accent = 1.0) {
    if (!audioCtx || !activeMelodicBus || !freq) {
      return;
    }
    const cfg = track.arpProfile || { wave: 'triangle', cutoff: 1900, decay: 0.1, gain: 0.056 };
    const osc = audioCtx.createOscillator();
    const filter = audioCtx.createBiquadFilter();
    const gain = audioCtx.createGain();

    osc.type = cfg.wave;
    osc.frequency.setValueAtTime(freq, time);

    const peakHz = Math.min(3600, cfg.cutoff * 1.55 * phraseLift);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(peakHz, time);
    filter.frequency.exponentialRampToValueAtTime(Math.max(320, cfg.cutoff * 0.48), time + cfg.decay);
    filter.Q.setValueAtTime(1.8, time);

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(cfg.gain * accent, time + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0006, time + cfg.decay + 0.025);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(activeMelodicBus);
    osc.start(time);
    osc.stop(time + cfg.decay + 0.04);
  }

  function scheduleBeatStep() {
    if (!audioCtx || !soundEnabled) {
      return;
    }
    if (!activeTrackBus) {
      createFreshTrackBuses(0.02);
    }

    const track = DEMO_TRACKS[currentTrackIdx];
    const stepDuration = 60 / track.bpm / 4; // 16th note
    const barDuration = stepDuration * 16;
    const swingAmount = track.swing || 0;
    const arrangement = track.arrangement || [
      'intro', 'intro', 'groove', 'groove',
      'drive', 'drive', 'drive', 'drive',
      'break', 'break', 'peak', 'peak',
      'peak', 'peak', 'strip', 'strip',
    ];

    while (nextStepTime < audioCtx.currentTime + 0.11) {
      const idx = currentStep % 16;
      const barIdx = Math.floor(currentStep / 16) % 16;
      const section = arrangement[barIdx];
      const prevSection = arrangement[(barIdx + 15) % 16];
      const nextSection = arrangement[(barIdx + 1) % 16];

      const isIntro = section === 'intro';
      const isGroove = section === 'groove';
      const isDrive = section === 'drive';
      const isBreak = section === 'break';
      const isPeak = section === 'peak';
      const isStrip = section === 'strip';

      const isBreakEntry = isBreak && prevSection !== 'break';
      const isBreakExit = isBreak && nextSection !== 'break';
      const isDropBar = !isBreak && prevSection === 'break';
      const isTurnaroundBar = barIdx === 3 || barIdx === 7 || barIdx === 11 || barIdx === 15;
      const useBVariation = isPeak || (isDrive && barIdx % 4 >= 2) || (isStrip && barIdx === 15);

      // Dynamic 16-bar filter & energy arc per section
      let phraseLift = 1.0;
      if (isIntro) phraseLift = 0.78 + (barIdx % 2) * 0.08;
      else if (isGroove) phraseLift = 0.94 + (barIdx % 2) * 0.06;
      else if (isDrive) phraseLift = 1.04 + (barIdx % 4) * 0.04;
      else if (isBreak) phraseLift = isBreakExit ? 1.16 : 0.85;
      else if (isPeak) phraseLift = 1.18 + (barIdx % 4) * 0.04;
      else if (isStrip) phraseLift = 0.91;

      // Optional micro-swing on offbeat 16th steps
      const swingOffset = idx % 2 === 1 ? stepDuration * swingAmount : 0;
      const stepTime = Math.max(audioCtx.currentTime + 0.002, nextStepTime + swingOffset);

      // Subtle noise riser leading out of the break into the drop
      if (isBreakExit && idx === 8) {
        synthRiser(stepTime, barDuration * 0.5, 0.048);
      }

      // 1) Kick — drops out cleanly during breaks (with natural downbeat entry on bar start) for impactful drops
      let playKick = Boolean(track.kick[idx]);
      if (isBreak) {
        playKick = isBreakEntry && idx === 0;
      } else if ((isDrive || isPeak) && isTurnaroundBar && idx === 15 && track.bpm <= 136) {
        playKick = true;
      }
      if (playKick) {
        const kickAccent =
          isDropBar && idx === 0 ? 1.08 : idx === 0 ? 1.03 : idx === 15 ? 0.76 : isIntro ? 0.92 : 0.96;
        synthKick(stepTime, track, kickAccent);
      }

      // 2) Hi-Hats — lean in intro, thinned/paused in breaks, energetic turnarounds & trap ratchets
      let hatType = track.hat[idx];
      if (isIntro && idx % 2 === 1 && hatType < 2) {
        hatType = 0;
      } else if (isBreak) {
        if (track.breakStyle === 'pad' || track.breakStyle === 'bassonly') {
          hatType = 0;
        } else if (track.breakStyle === 'perc' && hatType < 2) {
          hatType = 0;
        }
        if (isBreakExit && track.fillType === 'hat' && idx >= 12) {
          hatType = idx === 14 ? 3 : 2;
        }
      } else {
        if (isTurnaroundBar && idx === 14 && hatType < 3) {
          hatType = 3;
        } else if (barIdx === 15 && idx === 15 && hatType === 0) {
          hatType = 2;
        }
      }
      if (hatType) {
        const hatLift = isBreak ? phraseLift * 0.85 : phraseLift;
        synthHat(stepTime, hatType, track, hatLift);
        // Signature 32nd-note trap hat ratchet on turnaround / break-exit accents
        if (track.fillType === 'ratchet' && (isTurnaroundBar || isBreakExit) && (idx === 13 || idx === 14)) {
          synthHat(stepTime + stepDuration * 0.5, 1, track, hatLift * 1.08);
        }
      }

      // 3) Snare / Clap — skips first intro bar for build-up; plays tailored fills out of breaks
      let playSnare = Boolean(track.clap[idx]);
      let snareAccent = idx === 4 || idx === 12 || idx === 8 ? 1.0 : 0.62;
      if (isIntro && barIdx === 0) {
        playSnare = false;
      } else if (isBreak) {
        playSnare = false;
        if (isBreakExit && idx >= 12 && (track.fillType === 'clap' || track.fillType === 'snare' || track.fillType === 'industrial')) {
          playSnare = idx === 12 || idx === 14 || idx === 15 || (track.fillType === 'snare' && idx === 13);
          snareAccent = 0.52 + (idx - 12) * 0.14;
        }
      } else if (isTurnaroundBar && idx === 14 && !playSnare && track.snareProfile && track.snareProfile.type !== 'clap') {
        playSnare = true;
        snareAccent = 0.6;
      }
      if (playSnare) {
        synthSnareOrClap(stepTime, track, snareAccent);
      }

      // 4) Character Percussion (shaker / tribal tom / metallic clang / rim)
      const percType = track.percProfile ? track.percProfile.type : 'rim';
      let playPerc = Boolean(track.perc && track.perc[idx]);
      let percAccent = isPeak ? 1.04 : isDrive ? 0.92 : 0.78;
      if (isIntro && percType !== 'tom' && percType !== 'metal') {
        playPerc = false;
      } else if (isBreak) {
        if (track.breakStyle === 'perc') {
          percAccent = 1.08;
        } else if (isBreakExit && track.fillType === 'tom' && (idx === 12 || idx === 14 || idx === 15)) {
          playPerc = true;
          percAccent = 0.92 + (idx - 12) * 0.06;
        } else {
          playPerc = false;
        }
      }
      if (playPerc) {
        synthPerc(stepTime, track, percAccent, idx);
      }

      // 5) Bassline — instant track identity from bar 0, evolves A/B across sections & adapts to break style
      const bassPattern = useBVariation && track.bassB ? track.bassB : track.bass;
      const bassNote = bassPattern ? bassPattern[idx] : 0;
      if (bassNote) {
        let playBass = true;
        let bassAccent = isIntro ? 0.9 : isPeak ? 1.04 : 0.98;
        if (isBreak) {
          if (track.breakStyle === 'perc') {
            playBass = false;
          } else if (track.breakStyle === 'pad') {
            playBass = idx === 0;
            bassAccent = 0.78;
          } else if (track.breakStyle === 'bassonly') {
            bassAccent = isBreakExit ? 1.08 : 0.94;
          } else {
            bassAccent = 0.84;
          }
        }
        if (playBass) {
          synthBass(stepTime, bassNote, track, phraseLift, bassAccent);
        }
      }

      // 6) Atmospheric Pad Swell (only on tracks with padChords: 03 Dark Bass, 04 Synth Drive, 10 Power Anthem)
      if (track.padChords && track.padChords.length > 0 && idx === 0) {
        if (isDrive || isBreak || isPeak) {
          const chordIdx = barIdx % track.padChords.length;
          const padScale = isBreak ? 1.18 : isPeak ? 1.0 : 0.76;
          synthPad(stepTime, track.padChords[chordIdx], track, barDuration * 0.98, phraseLift, padScale);
        }
      }

      // 7) Rhythmic Chord Stabs (only on tracks with stabSteps)
      if (track.stabSteps && track.stabSteps[idx]) {
        const playStab =
          isPeak ||
          isDrive ||
          (isGroove && idx === 0) ||
          (isBreak && track.breakStyle === 'kickless' && idx === 0);
        if (playStab) {
          const stabAccent = isPeak ? 1.05 : isGroove ? 0.82 : 0.94;
          synthStab(stepTime, track.stabSteps[idx], track, phraseLift, stabAccent);
        }
      }

      // 8) Melodic Hook / Lead Motif (A phrase in drive/break, evolved B phrase in peak)
      if (track.lead) {
        const leadPattern = isPeak && track.leadB ? track.leadB : track.lead;
        const leadNote = leadPattern[idx];
        if (leadNote) {
          const allowInIntro = track.leadProfile && track.leadProfile.type === 'bell' && barIdx === 1;
          const allowInBreak = track.breakStyle === 'pad' || track.breakStyle === 'kickless';
          const playLead = isDrive || isPeak || (isBreak && allowInBreak) || allowInIntro;
          if (playLead) {
            const leadAccent = isPeak ? 1.06 : isBreak ? 0.92 : 0.94;
            synthLead(stepTime, leadNote, track, phraseLift, leadAccent);
          }
        }
      }

      // 9) Top Arpeggio / Hypnotic Pulse (only on tracks with arp; builds in drive & shines in peak)
      if (track.arp && track.arp[idx]) {
        const playArp = isPeak || (isDrive && barIdx % 2 === 1) || (isBreak && track.breakStyle === 'pad');
        if (playArp) {
          const arpLift = isPeak ? phraseLift * 1.06 : phraseLift * 0.92;
          const arpAccent = isPeak ? 1.04 : isBreak ? 0.78 : 0.88;
          synthArp(stepTime, track.arp[idx], track, arpLift, arpAccent);
        }
      }

      nextStepTime += stepDuration;
      currentStep = (currentStep + 1) % 256; // 16-bar structured arrangement arc
    }
  }

  function startWorkoutBeat() {
    const ctx = ensureAudioEngine();
    if (!ctx) {
      return;
    }
    if (beatSchedulerId !== null) {
      return;
    }
    createFreshTrackBuses(0.03);
    currentStep = 0;
    nextStepTime = ctx.currentTime + 0.04;
    beatSchedulerId = window.setInterval(scheduleBeatStep, 25);
  }

  function stopWorkoutBeat() {
    if (beatSchedulerId !== null) {
      window.clearInterval(beatSchedulerId);
      beatSchedulerId = null;
    }
    fadeOutActiveTrackBus();
    restoreMusicVolumeImmediate();
  }

  function setDuckingUi(active) {
    isMusicDucked = Boolean(active);
    mockup.dataset.ducking = String(isMusicDucked);
    if (nowPlayingBar) {
      nowPlayingBar.classList.toggle('is-ducking', isMusicDucked);
    }
    if (nowPlayingDuckPill) {
      nowPlayingDuckPill.classList.toggle('is-visible', isMusicDucked);
      nowPlayingDuckPill.setAttribute('aria-hidden', String(!isMusicDucked));
    }
  }

  function restoreMusicVolume(token) {
    if (token !== duckToken) {
      return;
    }
    if (duckRestoreTimeoutId) {
      window.clearTimeout(duckRestoreTimeoutId);
      duckRestoreTimeoutId = null;
    }
    setDuckingUi(false);
    if (audioCtx && musicGain) {
      const now = audioCtx.currentTime;
      musicGain.gain.cancelScheduledValues(now);
      musicGain.gain.setValueAtTime(musicGain.gain.value, now);
      musicGain.gain.linearRampToValueAtTime(MUSIC_GAIN_NORMAL, now + 0.28);
    }
  }

  function restoreMusicVolumeImmediate() {
    duckToken += 1;
    if (duckRestoreTimeoutId) {
      window.clearTimeout(duckRestoreTimeoutId);
      duckRestoreTimeoutId = null;
    }
    setDuckingUi(false);
    if (audioCtx && musicGain) {
      const now = audioCtx.currentTime;
      musicGain.gain.cancelScheduledValues(now);
      musicGain.gain.setValueAtTime(MUSIC_GAIN_NORMAL, now);
    }
  }

  function duckMusic(holdMs) {
    if (!soundEnabled) {
      return 0;
    }
    const ctx = ensureAudioEngine();
    duckToken += 1;
    const token = duckToken;

    if (duckRestoreTimeoutId) {
      window.clearTimeout(duckRestoreTimeoutId);
      duckRestoreTimeoutId = null;
    }

    if (ctx && musicGain) {
      const now = ctx.currentTime;
      musicGain.gain.cancelScheduledValues(now);
      musicGain.gain.setValueAtTime(musicGain.gain.value, now);
      musicGain.gain.linearRampToValueAtTime(MUSIC_GAIN_DUCKED, now + 0.065);
    }
    setDuckingUi(true);

    duckRestoreTimeoutId = window.setTimeout(() => {
      restoreMusicVolume(token);
    }, Math.max(360, holdMs));

    return token;
  }

  function stopActiveBeeps() {
    if (activeBeepSources.length === 0) {
      return;
    }
    const sources = activeBeepSources;
    activeBeepSources = [];
    sources.forEach((src) => {
      try {
        src.stop();
        src.disconnect();
      } catch (_err) {
        // Ignore already-stopped sources
      }
    });
  }

  function scheduleBeepBuffer(ctx, buffer, startTime) {
    if (!buffer || !cueGain) {
      return;
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.connect(cueGain);
    activeBeepSources.push(src);
    src.onended = () => {
      const idx = activeBeepSources.indexOf(src);
      if (idx !== -1) {
        activeBeepSources.splice(idx, 1);
      }
      try {
        src.disconnect();
      } catch (_err) {
        // Ignore disconnect errors
      }
    };
    src.start(startTime);
  }

  /* Original Android App Beeps (BeepToneGenerator.kt: 880 Hz sine, 120 ms / 480 ms, 10 ms linear fade, 0.48 peak) */
  function playWebAudioBeep(kind) {
    if (!soundEnabled) {
      return;
    }
    const ctx = ensureAudioEngine();
    if (!ctx || !cueGain || !shortBeepBuffer || !longBeepBuffer) {
      return;
    }
    stopActiveBeeps();
    const now = ctx.currentTime + 0.005;

    if (kind === 'double') {
      // Tabata rest cue (TimerForegroundService.playTabataRestDoubleBeep):
      // two 120 ms short beeps with a 220 ms start-to-start gap.
      scheduleBeepBuffer(ctx, shortBeepBuffer, now);
      scheduleBeepBuffer(ctx, shortBeepBuffer, now + TABATA_REST_DOUBLE_BEEP_GAP_MS / 1000);
      return;
    }

    if (kind === 'long') {
      scheduleBeepBuffer(ctx, longBeepBuffer, now);
      return;
    }

    scheduleBeepBuffer(ctx, shortBeepBuffer, now);
  }

  /* ------------------------------------------------------------------------
     Browser Web Speech API with Clean Fallback to Web Audio Cue
     ------------------------------------------------------------------------ */
  const hasSpeechSupport =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance !== 'undefined';

  const cachedVoicesByLang = { de: null, en: null };
  let speechDelayTimeoutId = null;
  let speechSeqId = 0;

  function scoreVoiceCandidate(voice, lang) {
    const name = voice.name || '';
    const vLang = voice.lang || '';
    let score = 0;

    if (/google/i.test(name)) score += 50;
    if (/natural|neural|online|premium|enhanced|wavenet|studio/i.test(name)) score += 45;
    if (
      /katja|conrad|amala|killian|anna|markus|petra|yannick|samantha|aria|guy|jenny|daniel|serena|karen|alex|martha|siri/i.test(
        name,
      )
    ) {
      score += 20;
    }
    if (lang === 'de' && /^de[-_]DE$/i.test(vLang)) score += 15;
    else if (lang === 'en' && /^en[-_](US|GB)$/i.test(vLang)) score += 15;
    if (voice.default) score += 5;
    if (/espeak|festival|eloquence|compact|hedda|stefan|david|zira|hazel/i.test(name)) score -= 20;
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
    speechSeqId += 1;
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
      // Ignore synthesis errors
    }
  }

  function speakPhraseWithDucking(phrase, delayMs, activeDuckToken, onDone) {
    if (!soundEnabled || !phrase) {
      if (typeof onDone === 'function') {
        onDone();
      }
      return;
    }
    cancelSpeech();
    const mySeq = speechSeqId;

    const triggerSpeak = () => {
      if (!soundEnabled || mySeq !== speechSeqId) {
        return;
      }
      if (!hasSpeechSupport) {
        // The Android beep was already played by playCueSequence; never fire a duplicate fallback beep.
        window.setTimeout(() => {
          if (mySeq !== speechSeqId) return;
          restoreMusicVolume(activeDuckToken);
          if (typeof onDone === 'function') {
            onDone();
          }
        }, 340);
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
        // Matches SpeechManager.kt energetic prosody (1.12x rate, 1.05 pitch)
        utterance.rate = 1.12;
        utterance.pitch = 1.05;

        let settled = false;
        const finish = () => {
          if (settled || mySeq !== speechSeqId) {
            return;
          }
          settled = true;
          window.setTimeout(() => restoreMusicVolume(activeDuckToken), 140);
          if (typeof onDone === 'function') {
            onDone();
          }
        };

        utterance.onend = finish;
        // Never trigger a fallback beep on error/cancel/interrupt — browsers fire onerror
        // whenever speechSynthesis.cancel() interrupts a previous utterance.
        utterance.onerror = finish;

        window.speechSynthesis.speak(utterance);
      } catch (_err) {
        if (mySeq === speechSeqId) {
          window.setTimeout(() => restoreMusicVolume(activeDuckToken), 140);
          if (typeof onDone === 'function') {
            onDone();
          }
        }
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

  /* ------------------------------------------------------------------------
     Now Playing Bar & Auto Music Skip Helpers
     ------------------------------------------------------------------------ */
  function renderNowPlaying(options = {}) {
    const { animate = false, skippedFlash = false } = options;
    const track = DEMO_TRACKS[currentTrackIdx];
    if (!nowPlayingBar || !track) {
      return;
    }

    nowPlayingBar.dataset.trackIdx = String(currentTrackIdx);

    if (nowPlayingArt) {
      trackCoverNodes.forEach((node, idx) => {
        node.classList.toggle('is-active', idx === currentTrackIdx);
      });
    }

    if (nowPlayingTrack) {
      nowPlayingTrack.textContent = track.name;
      if (animate) {
        nowPlayingTrack.classList.remove('is-animating');
        // Force reflow so animation retriggers cleanly
        void nowPlayingTrack.offsetWidth;
        nowPlayingTrack.classList.add('is-animating');
      }
    }

    if (nowPlayingSub) {
      nowPlayingSub.textContent = soundEnabled
        ? t('widget.nowPlayingPlaying', {
            artist: track.artist,
            style: track.style,
            bpm: track.bpm,
          })
        : t('widget.nowPlayingMuted');
    }

    if (skippedFlash) {
      nowPlayingBar.classList.add('is-skipped');
      if (nowPlayingBadge) {
        nowPlayingBadge.textContent = t('widget.nowPlayingSkipped');
      }
      if (skipBadgeTimeoutId) {
        window.clearTimeout(skipBadgeTimeoutId);
      }
      skipBadgeTimeoutId = window.setTimeout(() => {
        nowPlayingBar.classList.remove('is-skipped');
        if (nowPlayingBadge) {
          nowPlayingBadge.textContent = t('widget.nowPlayingLabel');
        }
      }, 2200);
    } else if (nowPlayingBadge && !nowPlayingBar.classList.contains('is-skipped')) {
      nowPlayingBadge.textContent = t('widget.nowPlayingLabel');
    }
  }

  function skipToNextTrack(options = {}) {
    const { showBanner = false } = options;
    currentTrackIdx = (currentTrackIdx + 1) % DEMO_TRACKS.length;
    currentStep = 0;
    if (audioCtx && soundEnabled) {
      createFreshTrackBuses(0.03);
      nextStepTime = audioCtx.currentTime + 0.045;
    }
    renderNowPlaying({ animate: true, skippedFlash: true });
    if (showBanner) {
      showCustomCue(t('widget.cueTrackSkip', { track: DEMO_TRACKS[currentTrackIdx].name }));
    }
  }

  /* ------------------------------------------------------------------------
     Demo State & Mode Logic (Tabata 20/10 vs EMOM + Music Skip)
     ------------------------------------------------------------------------ */
  const state = {
    mode: 'tabata', // 'tabata' | 'emom'
    phase: 'work',  // 'work' | 'rest' (always 'work' in emom)
    round: 3,
    remainingMs: 14_000,
    running: true,
    lastTick: performance.now(),
    lastDisplayedSecond: 14,
    workCueIdx: 0,
    restCueIdx: 0,
    emomRoundCueIdx: 0,
    emomHalfwayCueIdx: 0,
    demoDigitIdx: 0,
    nextDemoBeepKind: 'long',
    lastCue: {
      type: 'cueKey',
      cueKey: TABATA_WORK_CUE_KEYS[0],
      cueParams: { round: 3 },
      phrase: null,
      statusKey: null,
      rawText: null,
      signalKind: null,
    },
  };

  let speakingTimeoutId = null;
  let pendingSkipTimeoutId = null;

  /* Exact cue selection mirroring TabataSpeechFormatter.kt & EmomSpeechFormatter.kt */
  function pickWorkCue(round, index, options = {}) {
    const { allowSpecial = true } = options;
    if (allowSpecial) {
      if (round === 1) {
        return { cueKey: 'widget.coach.go', cueParams: undefined };
      }
      if (round === Math.floor(TABATA_TOTAL_ROUNDS / 2) + 1) {
        return { cueKey: 'widget.coach.tabataHalfway', cueParams: undefined };
      }
      if (round === TABATA_TOTAL_ROUNDS) {
        return { cueKey: 'widget.coach.tabataFinalRound', cueParams: undefined };
      }
    }
    return {
      cueKey: TABATA_WORK_CUE_KEYS[index % TABATA_WORK_CUE_KEYS.length],
      cueParams: { round },
    };
  }

  function pickRestCue(index) {
    return {
      cueKey: TABATA_REST_CUE_KEYS[index % TABATA_REST_CUE_KEYS.length],
      cueParams: undefined,
    };
  }

  function pickEmomRoundCue(round, index) {
    if (round === 1) {
      return { cueKey: 'widget.coach.go', cueParams: undefined };
    }
    if (round === EMOM_TOTAL_ROUNDS) {
      return { cueKey: 'widget.coach.emomFinalRound', cueParams: undefined };
    }
    if (round === Math.floor(EMOM_TOTAL_ROUNDS / 2) + 1) {
      return { cueKey: 'widget.coach.emomWorkoutHalfway', cueParams: { round } };
    }
    return {
      cueKey: EMOM_ROUND_CUE_KEYS[index % EMOM_ROUND_CUE_KEYS.length],
      cueParams: { round },
    };
  }

  function pickEmomHalfwayCue(index) {
    return {
      cueKey: EMOM_HALFWAY_CUE_KEYS[index % EMOM_HALFWAY_CUE_KEYS.length],
      cueParams: undefined,
    };
  }

  function resolveCuePhrase(cueSpec) {
    if (!cueSpec) return '';
    if (typeof cueSpec === 'string') return cueSpec;
    if (cueSpec.cueKey) return t(cueSpec.cueKey, cueSpec.cueParams);
    return cueSpec.phrase || '';
  }

  function formatMmSs(ms) {
    const clampedSec = Math.max(0, Math.ceil(ms / 1000));
    const minutes = Math.floor(clampedSec / 60);
    const seconds = clampedSec % 60;
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }

  function currentIntervalDurationMs() {
    if (state.mode === 'emom') {
      return EMOM_ROUND_MS;
    }
    return state.phase === 'work' ? WORK_DURATION_MS : REST_DURATION_MS;
  }

  function currentTotalWorkoutMs() {
    return state.mode === 'emom' ? EMOM_TOTAL_WORKOUT_MS : TABATA_TOTAL_WORKOUT_MS;
  }

  function computeElapsedWorkoutMs() {
    const completedRounds = state.round - 1;
    if (state.mode === 'emom') {
      return completedRounds * EMOM_ROUND_MS + (EMOM_ROUND_MS - state.remainingMs);
    }
    const baseCompletedMs = completedRounds * (WORK_DURATION_MS + REST_DURATION_MS);
    if (state.phase === 'work') {
      return baseCompletedMs + (WORK_DURATION_MS - state.remainingMs);
    }
    return baseCompletedMs + WORK_DURATION_MS + (REST_DURATION_MS - state.remainingMs);
  }

  function resolveCueBannerText() {
    if (state.lastCue.type === 'raw' && state.lastCue.rawText) {
      return state.lastCue.rawText;
    }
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

  function flashCueBanner() {
    if (!cueBanner) return;
    cueBanner.classList.add('is-flashing');
    window.setTimeout(() => cueBanner.classList.remove('is-flashing'), 750);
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
        rawText: null,
        signalKind,
      };
    } else {
      state.lastCue = {
        type: 'phrase',
        cueKey: null,
        cueParams: null,
        phrase: typeof cueSpec === 'string' ? cueSpec : '',
        statusKey: null,
        rawText: null,
        signalKind,
      };
    }
    if (cueText) {
      cueText.textContent = resolveCueBannerText();
    }
    if (flash) {
      flashCueBanner();
    }
    if (flash && soundEnabled) {
      pulseEqualizer(signalKind === 'short' ? 420 : 950);
    }
  }

  function showStatusCue(statusKey) {
    state.lastCue = {
      type: 'status',
      cueKey: null,
      cueParams: null,
      phrase: null,
      statusKey,
      rawText: null,
      signalKind: null,
    };
    if (cueText) {
      cueText.textContent = resolveCueBannerText();
    }
    flashCueBanner();
  }

  function showCustomCue(rawText) {
    state.lastCue = {
      type: 'raw',
      cueKey: null,
      cueParams: null,
      phrase: null,
      statusKey: null,
      rawText,
      signalKind: null,
    };
    if (cueText) {
      cueText.textContent = rawText;
    }
    flashCueBanner();
  }

  function playCueSequence(kind, cueSpec, options = {}) {
    if (!soundEnabled) {
      return;
    }
    const { onAfterCue } = options;
    const phrase = resolveCuePhrase(cueSpec);
    const holdMs = kind === 'short' ? 850 : 2400;
    const speechDelayMs = kind === 'long' ? 420 : kind === 'double' ? 340 : 120;
    const token = duckMusic(holdMs);
    playWebAudioBeep(kind);
    speakPhraseWithDucking(phrase, speechDelayMs, token, onAfterCue);
  }

  function triggerEmomRoundSwitch(options = {}) {
    const { enableAudio = false } = options;
    if (pendingSkipTimeoutId) {
      window.clearTimeout(pendingSkipTimeoutId);
      pendingSkipTimeoutId = null;
    }

    const finishedLastRound = state.round >= EMOM_TOTAL_ROUNDS;
    state.round = finishedLastRound ? 1 : state.round + 1;
    state.phase = 'work';
    state.remainingMs = EMOM_ROUND_MS;
    state.lastDisplayedSecond = Math.ceil(EMOM_ROUND_MS / 1000);
    state.running = true;
    state.lastTick = performance.now();

    let cueSpec;
    if (finishedLastRound) {
      // End of round 10: Long beep + WorkoutComplete, deliberately NO track skip (TimerForegroundService.kt)
      cueSpec = { cueKey: 'widget.coach.emomComplete', cueParams: undefined };
    } else {
      cueSpec = pickEmomRoundCue(state.round, state.emomRoundCueIdx);
      state.emomRoundCueIdx += 1;
    }

    if (enableAudio && !soundEnabled) {
      setSoundEnabled(true);
    }

    showCue(cueSpec, { signalKind: soundEnabled ? 'long' : null });

    if (soundEnabled) {
      playCueSequence('long', cueSpec);
      if (!finishedLastRound) {
        // Matches Android EMOM_LONG_BEEP_FOCUS_RELEASE_MILLIS (650 ms)
        pendingSkipTimeoutId = window.setTimeout(() => {
          pendingSkipTimeoutId = null;
          skipToNextTrack();
        }, 650);
      }
    } else if (!finishedLastRound) {
      skipToNextTrack();
    }

    render();
  }

  function setElementHidden(el, shouldHide) {
    if (!el) {
      return;
    }
    if (shouldHide) {
      if (!el.hasAttribute('hidden')) {
        el.setAttribute('hidden', '');
      }
    } else if (el.hasAttribute('hidden')) {
      el.removeAttribute('hidden');
    }
  }

  function syncToggleButton() {
    if (!toggleBtn) {
      return;
    }
    const isPaused = !state.running;
    const labelKey = isPaused ? 'widget.btnResume' : 'widget.btnPause';
    const labelText = t(labelKey);
    const actionLabel = t(isPaused ? 'widget.btnResumeAria' : 'widget.btnPauseAria') || labelText;

    toggleBtn.classList.toggle('is-paused', isPaused);
    toggleBtn.dataset.state = isPaused ? 'paused' : 'running';

    const pressedValue = String(isPaused);
    if (toggleBtn.getAttribute('aria-pressed') !== pressedValue) {
      toggleBtn.setAttribute('aria-pressed', pressedValue);
    }

    if (actionLabel) {
      if (toggleBtn.getAttribute('aria-label') !== actionLabel) {
        toggleBtn.setAttribute('aria-label', actionLabel);
      }
      if (toggleBtn.getAttribute('title') !== actionLabel) {
        toggleBtn.setAttribute('title', actionLabel);
      }
    }

    if (toggleBtnLabel) {
      if (toggleBtnLabel.dataset.i18n !== labelKey) {
        toggleBtnLabel.dataset.i18n = labelKey;
      }
      if (labelText && toggleBtnLabel.textContent !== labelText) {
        toggleBtnLabel.textContent = labelText;
      }
    }

    setElementHidden(togglePauseIcon, isPaused);
    setElementHidden(togglePlayIcon, !isPaused);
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
    renderNowPlaying();
  }

  function setSoundEnabled(enabled) {
    soundEnabled = Boolean(enabled);
    if (soundEnabled) {
      ensureAudioEngine();
      startWorkoutBeat();
    } else {
      cancelSpeech();
      stopActiveBeeps();
      stopWorkoutBeat();
      if (equalizer) {
        equalizer.classList.remove('is-speaking');
      }
    }
    syncSoundButton();
  }

  function switchDemoMode(nextMode) {
    if (nextMode !== 'tabata' && nextMode !== 'emom') {
      return;
    }
    if (pendingSkipTimeoutId) {
      window.clearTimeout(pendingSkipTimeoutId);
      pendingSkipTimeoutId = null;
    }
    cancelSpeech();
    stopActiveBeeps();

    state.mode = nextMode;
    state.phase = 'work';
    state.running = true;
    state.lastTick = performance.now();

    if (nextMode === 'emom') {
      state.round = 3;
      state.remainingMs = 12_000; // Reaches 10s final countdown & 00:00 auto track skip quickly
      state.lastDisplayedSecond = 12;
      showCue(pickEmomRoundCue(state.round, 0), { flash: false });
    } else {
      state.round = 3;
      state.remainingMs = 14_000;
      state.lastDisplayedSecond = 14;
      showCue({ cueKey: TABATA_WORK_CUE_KEYS[0], cueParams: { round: 3 } }, { flash: false });
    }

    render();
  }

  function render() {
    const isEmom = state.mode === 'emom';
    mockup.dataset.mode = state.mode;
    mockup.dataset.phase = isEmom ? 'work' : state.phase;
    mockup.dataset.paused = String(!state.running);
    mockup.classList.toggle('is-rest', !isEmom && state.phase === 'rest');
    mockup.classList.toggle('is-paused', !state.running);

    demoTabs.forEach((tab) => {
      const active = tab.dataset.demoTab === state.mode;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    if (modeTitleEl) {
      modeTitleEl.textContent = t(isEmom ? 'widget.titleEmom' : 'widget.titleTabata');
    }
    if (modeSubtitleEl) {
      modeSubtitleEl.textContent = t(isEmom ? 'widget.subtitleEmom' : 'widget.subtitleTabata');
    }

    if (tabataPhaseSwitch) {
      tabataPhaseSwitch.hidden = isEmom;
    }
    if (emomStatusStrip) {
      emomStatusStrip.hidden = !isEmom;
    }

    syncSoundButton();

    const intervalDuration = currentIntervalDurationMs();
    const fraction = Math.max(0, Math.min(1, state.remainingMs / intervalDuration));

    if (ringArc) {
      ringArc.style.strokeDashoffset = String(CIRCUMFERENCE * (1 - fraction));
    }

    if (ringLabel) {
      const totalRounds = isEmom ? EMOM_TOTAL_ROUNDS : TABATA_TOTAL_ROUNDS;
      const labelKey = !state.running
        ? 'widget.labelPaused'
        : isEmom
          ? 'widget.labelEmom'
          : state.phase === 'work'
            ? 'widget.labelWork'
            : 'widget.labelRest';
      ringLabel.textContent = t(labelKey, { round: state.round, total: totalRounds });
    }

    if (ringDigits) {
      ringDigits.textContent = formatMmSs(state.remainingMs);
    }

    if (ringTotal) {
      const elapsedSec = Math.floor(computeElapsedWorkoutMs() / 1000) * 1000;
      ringTotal.textContent = t('widget.totalLine', {
        elapsed: formatMmSs(elapsedSec),
        total: formatMmSs(currentTotalWorkoutMs()),
      });
    }

    phaseButtons.forEach((btn) => {
      const active = btn.dataset.phaseBtn === state.phase;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    syncToggleButton();

    if (signalBtnLabel) {
      signalBtnLabel.textContent = t(isEmom ? 'widget.btnRoundSwitch' : 'widget.btnSignal');
    }
  }

  function switchTabataPhase(nextPhase, triggerAudio) {
    if (state.mode !== 'tabata') {
      return;
    }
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
      playCueSequence(nextPhase === 'rest' ? 'double' : 'long', cueSpec);
    } else {
      showCue(cueSpec, { signalKind: null });
    }
    render();
  }

  /* Event Bindings */
  demoTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      switchDemoMode(tab.dataset.demoTab);
    });
  });

  if (soundBtn) {
    soundBtn.addEventListener('click', () => {
      const nextEnabled = !soundEnabled;
      setSoundEnabled(nextEnabled);
      if (nextEnabled) {
        // Beat starts immediately as audible confirmation — no synthetic beep that could
        // collide with an upcoming countdown tick and sound like a double-beep.
        pulseEqualizer(420);
        showStatusCue('widget.cueSoundOn');
      } else {
        showStatusCue('widget.cueMuted');
      }
      render();
    });
  }

  if (nowPlayingSkipBtn) {
    nowPlayingSkipBtn.addEventListener('click', () => {
      if (!soundEnabled) {
        setSoundEnabled(true);
      }
      skipToNextTrack({ showBanner: true });
      pulseEqualizer(520);
    });
  }

  phaseButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.phaseBtn === 'rest' ? 'rest' : 'work';
      switchTabataPhase(target, true);
    });
  });

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      state.running = !state.running;
      state.lastTick = performance.now();
      if (!state.running) {
        cancelSpeech();
        stopActiveBeeps();
      }
      showStatusCue(state.running ? 'widget.cueRunning' : 'widget.cuePaused');
      render();
    });
  }

  if (signalBtn) {
    signalBtn.addEventListener('click', () => {
      if (state.mode === 'emom') {
        triggerEmomRoundSwitch({ enableAudio: true });
        return;
      }

      setSoundEnabled(true);
      const kind = state.nextDemoBeepKind;
      state.nextDemoBeepKind = kind === 'long' ? 'short' : 'long';

      let cueSpec;
      if (kind === 'long') {
        if (state.phase === 'work') {
          cueSpec = pickWorkCue(state.round, state.workCueIdx, { allowSpecial: false });
          state.workCueIdx += 1;
        } else {
          cueSpec = pickRestCue(state.restCueIdx);
          state.restCueIdx += 1;
        }
      } else {
        const currentSec = Math.ceil(state.remainingMs / 1000);
        if (currentSec >= 1 && currentSec <= TABATA_FINAL_COUNTDOWN_SECONDS) {
          cueSpec = String(currentSec);
        } else {
          cueSpec = DEMO_COUNTDOWN_DIGITS[state.demoDigitIdx % DEMO_COUNTDOWN_DIGITS.length];
          state.demoDigitIdx += 1;
        }
      }

      const beepKind = kind === 'long' && state.phase === 'rest' ? 'double' : kind;
      playCueSequence(beepKind, cueSpec);
      showCue(cueSpec, { signalKind: kind });
      render();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      cancelSpeech();
      stopActiveBeeps();
      state.remainingMs = currentIntervalDurationMs();
      state.lastDisplayedSecond = Math.ceil(state.remainingMs / 1000);
      state.lastTick = performance.now();
      if (state.mode === 'emom') {
        showStatusCue('widget.cueResetEmom');
      } else {
        showStatusCue(state.phase === 'work' ? 'widget.cueResetWork' : 'widget.cueResetRest');
      }
      render();
    });
  }

  window.addEventListener('audiotimer:langchange', () => {
    cancelSpeech();
    syncSoundButton();
    if (cueText) {
      cueText.textContent = resolveCueBannerText();
    }
    render();
  });

  function tick(now) {
    const dt = Math.min(250, now - state.lastTick);
    state.lastTick = now;

    if (state.running) {
      state.remainingMs -= dt;
      if (state.remainingMs <= 0) {
        if (state.mode === 'emom') {
          triggerEmomRoundSwitch({ enableAudio: false });
        } else {
          let cueSpec;
          let beepKind;
          if (state.phase === 'work') {
            if (state.round >= TABATA_TOTAL_ROUNDS) {
              // TabataEngine.kt: final round ends without a rest (Long beep + Tabata complete!)
              // Loops back into Round 1 Work so the landing-page demo stays alive.
              state.round = 1;
              state.phase = 'work';
              state.remainingMs = WORK_DURATION_MS;
              state.lastDisplayedSecond = Math.ceil(WORK_DURATION_MS / 1000);
              cueSpec = { cueKey: 'widget.coach.tabataComplete', cueParams: undefined };
              beepKind = 'long';
            } else {
              state.phase = 'rest';
              state.remainingMs = REST_DURATION_MS;
              state.lastDisplayedSecond = Math.ceil(REST_DURATION_MS / 1000);
              cueSpec = pickRestCue(state.restCueIdx);
              state.restCueIdx += 1;
              beepKind = 'double';
            }
          } else {
            state.round = state.round >= TABATA_TOTAL_ROUNDS ? 1 : state.round + 1;
            state.phase = 'work';
            state.remainingMs = WORK_DURATION_MS;
            state.lastDisplayedSecond = Math.ceil(WORK_DURATION_MS / 1000);
            cueSpec = pickWorkCue(state.round, state.workCueIdx);
            state.workCueIdx += 1;
            beepKind = 'long';
          }

          showCue(cueSpec, { signalKind: soundEnabled ? 'long' : null });
          if (soundEnabled) {
            playCueSequence(beepKind, cueSpec);
          }
          render();
        }
      } else {
        const currentSecond = Math.ceil(state.remainingMs / 1000);
        // Strictly monotonic check + >250ms buffer from 00:00 prevents a late background-tab
        // countdown tick from colliding with an imminent phase-switch beep.
        if (currentSecond < state.lastDisplayedSecond) {
          state.lastDisplayedSecond = currentSecond;
          if (state.remainingMs > 250) {
            const countdownWindow =
              state.mode === 'emom'
                ? EMOM_FINAL_COUNTDOWN_SECONDS
                : TABATA_FINAL_COUNTDOWN_SECONDS;

            if (currentSecond >= 1 && currentSecond <= countdownWindow) {
              const digitPhrase = String(currentSecond);
              showCue(digitPhrase, { signalKind: soundEnabled ? 'short' : null });
              if (soundEnabled) {
                playCueSequence('short', digitPhrase);
              }
            } else if (
              state.mode === 'emom' &&
              currentSecond === EMOM_HALFWAY_REMAINING_SECOND
            ) {
              // EmomEngine.kt: mid-round halfway cue at 00:30 with Short (120 ms) beep
              const halfwayCue = pickEmomHalfwayCue(state.emomHalfwayCueIdx);
              state.emomHalfwayCueIdx += 1;
              showCue(halfwayCue, { signalKind: soundEnabled ? 'short' : null });
              if (soundEnabled) {
                playCueSequence('short', halfwayCue);
              }
            }
          }
        }
        render();
      }
    }

    window.requestAnimationFrame(tick);
  }

  showCue(state.lastCue, { flash: false });
  renderNowPlaying();
  render();
  window.requestAnimationFrame(tick);
})();
