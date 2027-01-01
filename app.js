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

  /* 10 Distinct Synthesized Workout Beat Tracks — one fresh track & studio cover for every EMOM round */
  const DEMO_TRACKS = [
    {
      name: '01 · Overdrive Pulse',
      artist: 'Pulse Lab',
      style: 'Electro House',
      bpm: 126,
      cover: 'assets/covers/track-01.webp',
      bassWave: 'sawtooth',
      bassCutoff: 440,
      kick: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0],
      hat: [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 1],
      clap: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
      bass: [82.41, 0, 82.41, 0, 98.0, 0, 110.0, 0, 82.41, 0, 73.42, 0, 98.0, 0, 110.0, 0],
    },
    {
      name: '02 · Sprint Mode',
      artist: 'Volt Runner',
      style: 'HIIT Techno',
      bpm: 138,
      cover: 'assets/covers/track-02.webp',
      bassWave: 'square',
      bassCutoff: 560,
      kick: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0, 1, 0, 0, 0],
      hat: [1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 1],
      clap: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1],
      bass: [92.5, 0, 185.0, 92.5, 110.0, 0, 123.47, 0, 92.5, 0, 185.0, 0, 146.83, 0, 123.47, 110.0],
    },
    {
      name: '03 · Iron Tempo',
      artist: 'Heavy Grid',
      style: 'Dark Bass',
      bpm: 118,
      cover: 'assets/covers/track-03.webp',
      bassWave: 'sawtooth',
      bassCutoff: 360,
      kick: [1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1, 0],
      hat: [0, 0, 1, 0, 1, 0, 1, 0, 0, 0, 1, 0, 1, 0, 1, 1],
      clap: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
      bass: [73.42, 0, 0, 73.42, 87.31, 0, 98.0, 0, 73.42, 0, 65.41, 0, 87.31, 0, 73.42, 0],
    },
    {
      name: '04 · Kinetic Surge',
      artist: 'Neon Circuit',
      style: 'Synth Drive',
      bpm: 132,
      cover: 'assets/covers/track-04.webp',
      bassWave: 'triangle',
      bassCutoff: 620,
      kick: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0],
      hat: [0, 1, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 0, 1, 1, 1],
      clap: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
      bass: [110.0, 0, 130.81, 0, 146.83, 0, 164.81, 0, 110.0, 0, 146.83, 0, 164.81, 146.83, 130.81, 0],
    },
    {
      name: '05 · Barbell Riot',
      artist: 'Steelworks',
      style: 'Industrial',
      bpm: 124,
      cover: 'assets/covers/track-05.webp',
      bassWave: 'square',
      bassCutoff: 400,
      kick: [1, 0, 1, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 0],
      hat: [0, 0, 1, 1, 0, 0, 1, 0, 0, 0, 1, 1, 0, 1, 1, 0],
      clap: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0],
      bass: [65.41, 65.41, 0, 77.78, 87.31, 0, 77.78, 0, 65.41, 0, 98.0, 0, 87.31, 77.78, 65.41, 0],
    },
    {
      name: '06 · Apex Velocity',
      artist: 'Hyperline',
      style: 'Fast Break',
      bpm: 144,
      cover: 'assets/covers/track-06.webp',
      bassWave: 'sawtooth',
      bassCutoff: 680,
      kick: [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0],
      hat: [1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0],
      clap: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
      bass: [98.0, 0, 98.0, 116.54, 130.81, 0, 146.83, 0, 98.0, 0, 130.81, 0, 116.54, 0, 98.0, 87.31],
    },
    {
      name: '07 · Deep Grit',
      artist: 'Subforge',
      style: 'Trap Bounce',
      bpm: 116,
      cover: 'assets/covers/track-07.webp',
      bassWave: 'triangle',
      bassCutoff: 340,
      kick: [1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 1, 0, 0, 1, 0],
      hat: [1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1],
      clap: [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0],
      bass: [61.74, 0, 0, 61.74, 0, 73.42, 82.41, 0, 61.74, 0, 0, 73.42, 92.5, 0, 82.41, 0],
    },
    {
      name: '08 · Turbo Cadence',
      artist: 'Aero Beats',
      style: 'Tech House',
      bpm: 130,
      cover: 'assets/covers/track-08.webp',
      bassWave: 'sawtooth',
      bassCutoff: 500,
      kick: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1],
      hat: [0, 0, 1, 0, 0, 1, 1, 0, 0, 0, 1, 0, 0, 1, 1, 1],
      clap: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0],
      bass: [87.31, 0, 130.81, 0, 87.31, 103.83, 116.54, 0, 87.31, 0, 130.81, 0, 116.54, 0, 103.83, 0],
    },
    {
      name: '09 · Redline Focus',
      artist: 'Kinetix',
      style: 'Hard Electro',
      bpm: 136,
      cover: 'assets/covers/track-09.webp',
      bassWave: 'square',
      bassCutoff: 590,
      kick: [1, 0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 0, 1, 0, 1, 0],
      hat: [0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1],
      clap: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1],
      bass: [103.83, 0, 103.83, 0, 123.47, 0, 138.59, 0, 103.83, 123.47, 155.56, 0, 138.59, 0, 123.47, 0],
    },
    {
      name: '10 · Final Push',
      artist: 'Peak State',
      style: 'Power Anthem',
      bpm: 140,
      cover: 'assets/covers/track-10.webp',
      bassWave: 'sawtooth',
      bassCutoff: 650,
      kick: [1, 0, 0, 0, 1, 0, 1, 0, 1, 0, 0, 0, 1, 0, 1, 1],
      hat: [1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1],
      clap: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0],
      bass: [110.0, 0, 164.81, 0, 146.83, 0, 164.81, 196.0, 110.0, 0, 146.83, 0, 164.81, 196.0, 220.0, 0],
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
      masterCompressor.threshold.value = -10;
      masterCompressor.knee.value = 18;
      masterCompressor.ratio.value = 4;
      masterCompressor.attack.value = 0.004;
      masterCompressor.release.value = 0.14;
      masterCompressor.connect(audioCtx.destination);

      musicGain = audioCtx.createGain();
      musicGain.gain.setValueAtTime(MUSIC_GAIN_NORMAL, audioCtx.currentTime);
      musicGain.connect(masterCompressor);

      // Direct unity-gain path to destination so the 0.48-amplitude sine beeps
      // play uncolored, matching Android SoundPool playback at volume 1.0f.
      cueGain = audioCtx.createGain();
      cueGain.gain.setValueAtTime(1.0, audioCtx.currentTime);
      cueGain.connect(audioCtx.destination);

      shortBeepBuffer = createAndroidBeepBuffer(audioCtx, BEEP_SHORT_DURATION_MS);
      longBeepBuffer = createAndroidBeepBuffer(audioCtx, BEEP_LONG_DURATION_MS);

      // Shared white-noise buffer for hi-hat & clap synthesis
      const bufferLen = Math.floor(audioCtx.sampleRate * 0.25);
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

  function synthKick(time) {
    if (!audioCtx || !musicGain) {
      return;
    }
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(148, time);
    osc.frequency.exponentialRampToValueAtTime(44, time + 0.11);

    gain.gain.setValueAtTime(0.75, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.18);

    osc.connect(gain);
    gain.connect(musicGain);
    osc.start(time);
    osc.stop(time + 0.19);
  }

  function synthHat(time, accent) {
    if (!audioCtx || !musicGain || !noiseBuffer) {
      return;
    }
    const src = audioCtx.createBufferSource();
    src.buffer = noiseBuffer;

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(7600, time);

    const gain = audioCtx.createGain();
    const peak = accent ? 0.14 : 0.085;
    gain.gain.setValueAtTime(peak, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.048);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(musicGain);
    src.start(time);
    src.stop(time + 0.055);
  }

  function synthClap(time) {
    if (!audioCtx || !musicGain || !noiseBuffer) {
      return;
    }
    const src = audioCtx.createBufferSource();
    src.buffer = noiseBuffer;

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1750, time);
    filter.Q.setValueAtTime(1.4, time);

    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(0.18, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.11);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(musicGain);
    src.start(time);
    src.stop(time + 0.12);
  }

  function synthBass(time, freq, track) {
    if (!audioCtx || !musicGain || !freq) {
      return;
    }
    const osc = audioCtx.createOscillator();
    const filter = audioCtx.createBiquadFilter();
    const gain = audioCtx.createGain();

    osc.type = track.bassWave || 'sawtooth';
    osc.frequency.setValueAtTime(freq, time);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(track.bassCutoff || 440, time);
    filter.Q.setValueAtTime(2.6, time);

    const stepSec = 60 / track.bpm / 4;
    const noteDur = Math.max(0.09, stepSec * 1.65);

    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(0.22, time + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, time + noteDur);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(musicGain);
    osc.start(time);
    osc.stop(time + noteDur + 0.02);
  }

  function scheduleBeatStep() {
    if (!audioCtx || !soundEnabled) {
      return;
    }
    const track = DEMO_TRACKS[currentTrackIdx];
    const stepDuration = 60 / track.bpm / 4; // 16th note

    while (nextStepTime < audioCtx.currentTime + 0.11) {
      const idx = currentStep % 16;
      if (track.kick[idx]) {
        synthKick(nextStepTime);
      }
      if (track.hat[idx]) {
        synthHat(nextStepTime, idx % 4 === 2);
      }
      if (track.clap[idx]) {
        synthClap(nextStepTime);
      }
      if (track.bass[idx]) {
        synthBass(nextStepTime, track.bass[idx], track);
      }
      nextStepTime += stepDuration;
      currentStep = (currentStep + 1) % 16;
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
    currentStep = 0;
    nextStepTime = ctx.currentTime + 0.04;
    beatSchedulerId = window.setInterval(scheduleBeatStep, 25);
  }

  function stopWorkoutBeat() {
    if (beatSchedulerId !== null) {
      window.clearInterval(beatSchedulerId);
      beatSchedulerId = null;
    }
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
      nextStepTime = audioCtx.currentTime + 0.05;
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

    if (toggleBtn && toggleBtnLabel) {
      toggleBtnLabel.textContent = t(state.running ? 'widget.btnPause' : 'widget.btnResume');
      toggleBtn.setAttribute('aria-pressed', String(!state.running));
    }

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
