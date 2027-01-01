(() => {
  'use strict';

  const DEFAULT_LANG = 'en';
  const STORAGE_KEY = 'audiotimer_lang';

  /**
   * Translation dictionary.
   * To add a new language, add its ISO 639-1 code as a new top-level key below
   * and add a corresponding `[data-lang-btn="<code>"]` button in the navbar.
   */
  const TRANSLATIONS = {
    en: {
      // Page metadata
      'meta.home.title': 'Audio Timer — Train Hands-Free. Stay Fully Focused on Your Workout',
      'meta.home.description':
        'Hands-free HIIT, EMOM, Tabata, and interval timer for Android. Clear voice cues, crisp beeps, automatic music ducking, automatic track skip, 100% offline — one-time Pro unlock, no subscription.',
      'meta.privacy.title': 'Privacy Policy — Audio Timer',
      'meta.privacy.description':
        'Privacy Policy and GDPR notice for the Audio Timer Android app: local device storage, Google AdMob banner ads, Google UMP SDK consent management, and Google Play Billing.',
      'meta.imprint.title': 'Imprint — Audio Timer',
      'meta.imprint.description':
        'Legal notice and provider identification pursuant to § 5 DDG for the Audio Timer website and Android app.',

      // Shared navigation & footer
      'nav.brandAria': 'Audio Timer Home',
      'nav.menuToggleAria': 'Toggle navigation menu',
      'nav.mainAria': 'Main navigation',
      'nav.langSwitchAria': 'Language',
      'nav.features': 'Features',
      'nav.modes': 'Modes',
      'nav.pricing': 'Pricing',
      'nav.faq': 'FAQ',
      'nav.cta': 'Google Play',
      'nav.privacy': 'Privacy',
      'nav.imprint': 'Imprint',
      'footer.meta': '© 2026 Michael Algermissen · Offline-First Workout Timer for Android',
      'footer.trademark': 'Google Play and the Google Play logo are trademarks of Google LLC.',

      // Hero section
      'hero.badge': 'HANDS-FREE WORKOUT TIMER FOR ANDROID',
      'hero.title': 'Train Hands-Free. Stay Fully Focused on Your Workout',
      'hero.subtitle':
        'Just set your phone within view and stay locked in on every rep. Audio Timer calls out every round, rest, and final countdown right over your music — smoothly lowering the volume when it speaks, and automatically skipping to the next track in any workout if you want.',
      'store.comingSoon': 'Coming soon to Google Play',
      'hero.ctaSecondary': 'Explore Timer Modes',
      'hero.trustAria': 'App highlights',
      'hero.trustOffline': 'Works 100% Offline',
      'hero.trustNoAccount': 'No Account Required',
      'hero.trustOneTime': 'One-Time Pro Unlock · No Subscription',

      // Interactive live timer widget
      'widget.aria': 'Interactive Audio Timer live preview',
      'widget.tabGroupAria': 'Switch live demo mode',
      'widget.tabTabata': 'Tabata (20/10)',
      'widget.tabEmom': 'EMOM + Track Skip',
      'widget.titleTabata': 'Tabata · Live Demo',
      'widget.subtitleTabata': '20s Work · 10s Rest · 8 Rounds',
      'widget.titleEmom': 'EMOM · Auto Track Skip',
      'widget.subtitleEmom': '01:00 Rounds · Next Track at 00:00',
      'widget.phaseGroupAria': 'Switch workout phase',
      'widget.phaseWorkBtn': 'Work · 20s',
      'widget.phaseRestBtn': 'Rest · 10s',
      'widget.emomPillLabel': 'Auto Track Skip: ON',
      'widget.emomPillSub': 'Skips track on 00:00',
      'widget.labelWork': 'WORK · Round {round} / {total}',
      'widget.labelRest': 'REST · Round {round} / {total}',
      'widget.labelEmom': 'EMOM · Round {round} / {total}',
      'widget.labelPaused': 'PAUSED · Round {round} / {total}',
      'widget.totalLine': '{elapsed} / {total} total',
      'widget.btnPause': 'Pause',
      'widget.btnResume': 'Resume',
      'widget.btnPauseAria': 'Pause timer',
      'widget.btnResumeAria': 'Resume timer',
      'widget.btnSignal': 'Test Signal',
      'widget.btnRoundSwitch': 'Round Skip',
      'widget.btnReset': 'Reset',
      'widget.btnResetAria': 'Reset current interval',
      'widget.hint':
        'Turn on audio and start the timer or tap Round Skip to hear music ducking, voice cues, and automatic track skip live.',
      'widget.cueVoiceFormat': 'Voice: “{phrase}”',
      'widget.soundOff': 'Audio OFF',
      'widget.soundOn': 'Audio ON',
      'widget.soundToggleAriaOff': 'Enable workout beat, voice cues, and live ducking',
      'widget.soundToggleAriaOn': 'Mute demo audio',
      'widget.cueSoundOn': 'Workout beat active — cues duck music smoothly.',
      'widget.cueMuted': 'Audio muted.',
      'widget.cueRunning': 'Timer running — audio cues armed.',
      'widget.cuePaused': 'Timer paused.',
      'widget.cueSignalShort': 'Tick · “{phrase}”',
      'widget.cueSignalLong': 'Signal · “{phrase}”',
      'widget.cueTrackSkip': 'Next Track · {track}',
      'widget.cueResetWork': 'WORK interval reset (20s).',
      'widget.cueResetRest': 'REST interval reset (10s).',
      'widget.cueResetEmom': 'EMOM round reset (01:00).',
      'widget.nowPlayingLabel': 'NOW PLAYING',
      'widget.nowPlayingDucked': 'DUCKING · 20%',
      'widget.nowPlayingSkipped': 'AUTO SKIPPED',
      'widget.nowPlayingMuted': 'Tap Audio ON to hear live beat',
      'widget.nowPlayingPlaying': '{artist} · {style} · {bpm} BPM',
      'widget.skipBtnAria': 'Skip to next demo track',
      'widget.coach.go': 'Go!',
      'widget.coach.tabataWork1': "Round {round}! Let's go!",
      'widget.coach.tabataWork2': 'Round {round}! Full power!',
      'widget.coach.tabataWork3': 'Round {round}! Go all in!',
      'widget.coach.tabataWork4': 'Round {round}! Stay explosive!',
      'widget.coach.tabataWork5': 'Round {round}! Max effort!',
      'widget.coach.tabataWork6': 'Round {round}! Keep the intensity!',
      'widget.coach.tabataWork7': 'Round {round}! Stay strong!',
      'widget.coach.tabataWork8': "Round {round}! You've got this!",
      'widget.coach.tabataWork9': 'Round {round}! Fast and clean!',
      'widget.coach.tabataWork10': "Round {round}! Don't slow down!",
      'widget.coach.tabataWork11': 'Round {round}! Leave nothing behind!',
      'widget.coach.tabataWork12': 'Round {round}! Keep it up!',
      'widget.coach.tabataHalfway': 'Halfway through Tabata! Push hard!',
      'widget.coach.tabataFinalRound': 'Final round! All out!',
      'widget.coach.tabataRest1': 'Rest! Catch your breath!',
      'widget.coach.tabataRest2': 'Rest! Breathe deep!',
      'widget.coach.tabataRest3': 'Rest! Shake it out!',
      'widget.coach.tabataRest4': 'Rest! Recover fast!',
      'widget.coach.tabataComplete': 'Tabata complete! Great work!',
      'widget.coach.emomRound1': "Round {round}! Let's go!",
      'widget.coach.emomRound2': 'Round {round}! Keep the pace!',
      'widget.coach.emomRound3': 'Round {round}! Stay sharp!',
      'widget.coach.emomRound4': 'Round {round}! Smooth and steady!',
      'widget.coach.emomRound5': 'Round {round}! Own this minute!',
      'widget.coach.emomRound6': 'Round {round}! Stay locked in!',
      'widget.coach.emomRound7': 'Round {round}! Strong form!',
      'widget.coach.emomRound8': 'Round {round}! Stay focused!',
      'widget.coach.emomRound9': 'Round {round}! Consistency wins!',
      'widget.coach.emomRound10': 'Round {round}! Dig deep!',
      'widget.coach.emomRound11': 'Round {round}! Stay relentless!',
      'widget.coach.emomRound12': 'Round {round}! Keep pushing!',
      'widget.coach.emomWorkoutHalfway': 'Round {round}! Halfway through the workout!',
      'widget.coach.emomFinalRound': 'Final round! Give it everything!',
      'widget.coach.emomHalfway1': 'Halfway! Stay strong!',
      'widget.coach.emomHalfway2': 'Halfway! Hold the pace!',
      'widget.coach.emomHalfway3': 'Halfway! Keep your focus!',
      'widget.coach.emomComplete': 'Workout complete! Great job!',

      // Screenshot gallery
      'gallery.kicker': 'INSIDE THE APP',
      'gallery.heading': 'Effortless readability meets clear audio cues.',
      'gallery.cap1': 'Everything within reach — all five modes one tap away.',
      'gallery.cap2': 'EMOM in action — stay fully focused with automatic track skip.',
      'gallery.cap3': 'Tabata with clear work/rest color shifts — plus automatic track skip.',
      'gallery.cap4': 'Custom Intervals — your workout, your way, with freely combinable circuits, rests, and intro countdown.',
      'gallery.zoomAria': 'Enlarge screenshot',
      'gallery.swipeHint': 'Swipe to browse screenshots · Tap any screen to zoom',
      'lightbox.closeAria': 'Close preview',
      'lightbox.prevAria': 'Previous screenshot',
      'lightbox.nextAria': 'Next screenshot',

      // Timer modes section
      'modes.kicker': 'TIMER MODES',
      'modes.heading': 'Five precision modes built for real training',
      'modes.lead':
        'Five precision modes for every workout. Whether rest timers, stopwatch, Tabata, EMOM, or custom intervals — combine voice, beeps, and vibration to match your routine.',
      'modes.countdown.badge': 'Free',
      'modes.countdown.title': 'Countdown',
      'modes.countdown.desc':
        'Down-to-the-second timers up to 99 hours with a customizable start delay. Freely combine voice, beeps, or vibration — for full control right down to the final second.',
      'modes.countdown.tag1': 'Rest Timers',
      'modes.countdown.tag2': 'Start Delay',
      'modes.countdown.tag3': 'Presets',
      'modes.stopwatch.badge': 'Free',
      'modes.stopwatch.title': 'Stopwatch',
      'modes.stopwatch.desc':
        'Track laps to 10-millisecond precision and spot your fastest and slowest splits instantly. Spoken callouts keep you locked into your rhythm, completely screen-free.',
      'modes.stopwatch.tag1': 'Calisthenics & Holds',
      'modes.stopwatch.tag2': '10ms Lap Splits',
      'modes.stopwatch.tag3': 'Spoken Pacing',
      'modes.tabata.badge': 'PRO',
      'modes.tabata.title': 'Tabata',
      'modes.tabata.desc':
        'Your partner for intense 20/10 intervals and multi-Tabata blocks including set breaks. High-contrast colors, crystal-clear audio cues, and automatic track skip keep you locked in — for maximum intensity.',
      'modes.tabata.tag1': 'HIIT & Conditioning',
      'modes.tabata.tag2': 'Multi-Tabata',
      'modes.tabata.tag3': 'Auto Track Skip',
      'modes.emom.badge': 'PRO',
      'modes.emom.title': 'EMOM',
      'modes.emom.desc':
        'Stay on beat every minute — with halfway callouts, a final countdown, and automatic track skip timed right to your rhythm.',
      'modes.emom.tag1': 'Every Minute on the Minute',
      'modes.emom.tag2': 'Auto Track Skip',
      'modes.emom.tag3': 'Halfway Alerts',
      'modes.custom.badge': 'PRO',
      'modes.custom.title': 'Custom Intervals',
      'modes.custom.desc':
        'Your workout, your way — freely combine circuits, rest periods, and intro countdowns for your own custom flow.',
      'modes.custom.tag1': 'Custom Phases',
      'modes.custom.tag2': 'Spoken Step Labels',
      'modes.custom.tag3': 'Reusable Templates',

      // Real training scenarios ("In Practice")
      'practice.kicker': 'IN PRACTICE',
      'practice.heading': 'How your workout with Audio Timer could look',
      'practice.s1.title': '10-Minute Push-Up EMOM',
      'practice.s1.desc':
        'Phone rests beside the mat. Every minute on the minute you hear 3–2–1, the round callout, and a fresh song kicks in automatically.',
      'practice.s2.title': 'Heavy Rest Timers at the Rack',
      'practice.s2.desc':
        '90-second countdown, phone stays in your pocket. A short alert at 00:10 and crisp 3–2–1 ticks bring you right back to the bar.',
      'practice.s3.title': 'All-Out Tabata Finisher',
      'practice.s3.desc':
        'Your phone sits clearly in view while the beat plays through your headphones. Instant, unmistakable color shifts let you see work vs. rest even from a distance.',

      // Features section ("Why Audio Timer")
      'features.kicker': 'WHY AUDIO TIMER',
      'features.heading': 'Built to keep your eyes off the screen',
      'features.lead':
        'No bloated fitness social feed, no login wall, no fiddling with your phone mid-set — just exact cues delivered at the exact second.',
      'features.tts.title': 'Your Music Stays in Charge',
      'features.tts.desc':
        'Clear voice cues (including Energetic Mode) briefly lower your volume in Spotify, Amazon Music, or YouTube Music while speaking, then restore it seamlessly — with optional automatic track skip for every training mode.',
      'features.signals.title': 'Audio You Can Feel Without Looking',
      'features.signals.desc':
        'Cues you can both feel and hear. Subtle ticks for the countdown, clear tones for phase changes — freely combinable for a loud gym or silent training.',
      'features.background.title': 'Rock-Solid on Your Lock Screen',
      'features.background.desc':
        'No missed cues when your screen turns off. Audio Timer keeps running reliably in the background with quick pause and stop controls right on your lock screen and in your notification bar.',
      'features.privacy.title': 'Offline-First & Zero Bloat',
      'features.privacy.desc':
        'No account, no cloud lock-in, and no subscription traps. Your workouts, presets, and settings stay locally on your device — ready even in a basement gym or outdoors offline.',

      // Hard numbers & indie developer block
      'facts.stat1.value': '< 5 MB',
      'facts.stat1.label': 'Lightweight native Android app',
      'facts.stat2.value': '$0 / month',
      'facts.stat2.label': 'No subscription, ever',
      'facts.stat3.value': '0 Accounts',
      'facts.stat3.label': 'Open, tap start, train',
      'indie.heading': 'Built by an athlete who got tired of subscription timers',
      'indie.body':
        'Most workout timers either drown you in $9.99/month paywalls, stop talking when your screen locks, or kill your playlist mid-set. Audio Timer is an independent Android app focused on doing one job exceptionally well: keeping your pace rock-solid while your eyes stay on the workout.',

      // Pricing section
      'pricing.kicker': 'PRICING',
      'pricing.heading': 'Free to start. One-time upgrade — never a subscription.',
      'pricing.free.title': 'Free',
      'pricing.free.badge': 'Start Free',
      'pricing.free.item1': 'Countdown & Stopwatch modes',
      'pricing.free.item2': 'Full voice, beep & haptic cue customization',
      'pricing.free.item3': 'Automatic music ducking & lock-screen controls',
      'pricing.free.item4': 'Supported by unobtrusive banner ads',
      'pricing.pro.title': 'Pro',
      'pricing.pro.badge': 'One-Time Purchase',
      'pricing.pro.item1': 'Everything in Free, completely ad-free',
      'pricing.pro.item2': 'Unlocks Tabata, EMOM & Custom Intervals — plus automatic track skip',
      'pricing.pro.item3': 'Pay once via Google Play — keep it forever',

      // FAQ section
      'faq.kicker': 'FAQ',
      'faq.heading': 'Common questions',
      'faq.q1': 'Does it work with Spotify, Amazon Music, and YouTube Music?',
      'faq.a1':
        "Yes. Audio Timer uses Android's native audio focus and media controls, so it ducks volume cleanly and automatically skips tracks in any training mode across major music players without needing any login or account linking.",
      'faq.q2': 'Will the timer keep running reliably when my screen is locked?',
      'faq.a2':
        'Yes. Active sessions keep running reliably in the background with quick controls on your lock screen and in your notification bar. Settings also include a short battery-optimization guide for strict Android manufacturers.',
      'faq.q3': 'Is Pro really a one-time purchase?',
      'faq.a3':
        'Yes — pay once via Google Play, no recurring fees. If you switch phones or reinstall the app with the same Google account, your Pro unlock restores automatically.',
      'faq.q4': 'Why does Automatic Track Skip ask for Notification Access?',
      'faq.a4':
        'Android requires Notification Access so Audio Timer can send a local "Next Track" command to your active music player. This happens strictly on your device — no personal notifications or messages are ever read, stored, or transmitted.',

      // Bottom CTA banner
      'cta.title': 'Ready to train without watching the clock?',
      'cta.text':
        'Put your phone down, turn your music up, and let exact audio cues pace every round.',
      'cta.secondary': 'Read Privacy Policy',

      // Privacy page
      'privacy.heroBadge': 'GDPR & Google Play',
      'privacy.heroTitle': 'Privacy Policy',
      'privacy.heroLead':
        'Last updated: December 28, 2026 · Applies to the <strong>Audio Timer</strong> Android app and this informational website.',
      'privacy.summaryPill': 'Summary at a Glance',
      'privacy.summaryTitle': 'Privacy at a Glance (Google Play)',
      'privacy.summaryIntro':
        '<strong>Audio Timer is built privacy-first and its core timer features work offline.</strong> We operate no proprietary servers and require no user account. All timer presets and preferences stay strictly local on your device.',
      'privacy.summaryItem1':
        '<strong>No account required:</strong> You can use the app immediately without signing in or providing personal details.',
      'privacy.summaryItem2':
        '<strong>Local storage only:</strong> All timer presets, custom workouts (Custom Intervals), and app preferences (such as voice mode, cue intervals, and selected background) are stored strictly locally on your device using Android Jetpack DataStore.',
      'privacy.summaryItem3':
        '<strong>Advertising with GDPR consent (free version):</strong> The free version displays banner ads via <strong>Google AdMob</strong> and uses the <strong>Google User Messaging Platform (UMP) SDK</strong> to obtain and manage your consent (see Section 4). We use no proprietary analytics or crash-tracking SDKs.',
      'privacy.summaryItemBilling':
        '<strong>Optional one-time purchase (Audio Timer Pro):</strong> Unlocking “Audio Timer Pro” is processed exclusively via <strong>Google Play Billing</strong> (see Section 5). We never receive or store any payment or banking details.',
      'privacy.summaryItem4':
        '<strong>Device permissions used solely for timer operation:</strong> Foreground service &amp; notifications keep active timers running reliably while your screen is off; local Text-to-Speech (TTS), audio focus ducking, and vibration deliver workout cues directly on your device. Optional notification access is used strictly locally to display the currently playing song &amp; cover art.',
      'privacy.summaryController':
        'Controller / Contact: Michael Algermissen, Weidenring 17, 38518 Gifhorn, Germany · <a class="legal-link" href="mailto:growthbloom.app@gmail.com">growthbloom.app@gmail.com</a>',
      'privacy.s1Title': '1. Data Controller (GDPR)',
      'privacy.s1Text':
        'The controller responsible for data processing in connection with the <strong>Audio Timer</strong> app and this website under the General Data Protection Regulation (GDPR) is:',
      'privacy.s1Address':
        '<strong>Michael Algermissen</strong><br>Weidenring 17<br>38518 Gifhorn<br>Germany<br>Email: <a class="legal-link" href="mailto:growthbloom.app@gmail.com">growthbloom.app@gmail.com</a>',
      'privacy.s2Title': '2. Core Principle of Data Processing in Audio Timer',
      'privacy.s2Intro':
        'Protecting your privacy is a foundational architectural principle of <strong>Audio Timer</strong>. All timer and workout features work offline and require no user account.',
      'privacy.s2Item1':
        '<strong>No proprietary servers or cloud accounts:</strong> We do not collect your workout data, do not transmit it to proprietary servers, and store nothing in a cloud.',
      'privacy.s2Item2':
        '<strong>100% local storage on your device:</strong> Your timer configurations, custom workouts (Custom Intervals), and app preferences (e.g., durations, rounds, audio/haptic cues, selected home background) are saved exclusively in your device’s private app storage using Android Jetpack <em>DataStore</em>. This data never leaves your device and is deleted completely when you uninstall the app.',
      'privacy.s2Item3':
        '<strong>No analytics or telemetry SDKs:</strong> Audio Timer contains no third-party usage analytics, behavioral profiling, or crash-reporting SDKs operated by us.',
      'privacy.s2Item4':
        '<strong>External processing strictly limited to ads &amp; optional purchases:</strong> External data processing takes place exclusively within the scope of banner advertising via Google AdMob and GDPR consent management via the Google UMP SDK in the free version (see Section 4), as well as when purchasing or restoring the optional “Audio Timer Pro” upgrade via Google Play Billing (see Section 5).',
      'privacy.s2Item5':
        '<strong>Target audience (18+):</strong> Audio Timer is intended for adult users and is not directed at children. We do not knowingly collect personal data from children.',
      'privacy.s3Title': '3. Android System Features & Permissions Used',
      'privacy.s3Intro':
        'To ensure timers, voice prompts, and signals operate reliably during workouts, Audio Timer accesses the following Android system features:',
      'privacy.colFeature': 'Feature / Permission',
      'privacy.colPurpose': 'Purpose & Processing',
      'privacy.perm1Desc':
        'Keeps active Countdown, Stopwatch, EMOM, Tabata, and Custom Intervals timers ticking accurately in the background even when your screen is locked, enabling reliable audio cues.',
      'privacy.perm2Desc':
        'Displays a local status notification while a timer is running or paused (required on Android 13+ for reliable background timers).',
      'privacy.perm3Desc':
        'Generates voice prompts locally via your device’s installed Text-to-Speech engine and uses system audio focus for automatic music ducking as well as optional media control commands (e.g., next track / play-pause).',
      'privacy.perm4Desc':
        'Triggers haptic feedback (vibration) at phase transitions, milestones, and timer completion when enabled by you.',
      'privacy.perm5Desc':
        'Used in the free version to request GDPR consent via the Google UMP SDK and to load banner ads via Google AdMob, as well as to process and restore the optional “Audio Timer Pro” in-app purchase via Google Play Billing. All timers continue to work completely offline without an internet connection.',
      'privacy.perm6Label': 'Notification Access (optional)',
      'privacy.perm6Desc':
        'Strictly optional and only active if you manually grant permission in Android system settings for “Show Current Song & Cover”. Reads only active media metadata (song title, artist, album art) from your currently playing media player strictly locally on your device to display it on the timer screens. Does not read personal messages or other notifications, does not store metadata permanently, and transmits nothing to any server.',
      'privacy.sAdmobTitle': '4. Advertising & Consent Management (Google AdMob & Google UMP SDK)',
      'privacy.sAdmobProvider':
        'To finance the free version of <strong>Audio Timer</strong>, we integrate banner advertising via <strong>Google AdMob</strong> as well as the <strong>Google User Messaging Platform (UMP) SDK</strong> for GDPR consent management. The provider in the EEA and Switzerland is <strong>Google Ireland Limited</strong>, Gordon House, Barrow Street, Dublin 4, Ireland.',
      'privacy.sAdmobDataHeading': 'Processed Data',
      'privacy.sAdmobDataIntro':
        'Depending on your consent selection, Google AdMob and selected IAB TCF advertising partners may process the following data:',
      'privacy.sAdmobData1':
        '<strong>Advertising ID:</strong> The Android advertising identifier (<em>Google Advertising ID</em>) for ad delivery, frequency capping, and—with your consent—personalized ads.',
      'privacy.sAdmobData2':
        '<strong>IP address:</strong> Used for technical transmission and to derive your approximate location (e.g., country/region).',
      'privacy.sAdmobData3':
        '<strong>Device &amp; OS information:</strong> Technical details such as device model, operating system version, screen size, and language settings.',
      'privacy.sAdmobData4':
        '<strong>Ad interaction &amp; performance data:</strong> Information on ad impressions, clicks, and ad delivery performance.',
      'privacy.sAdmobData5':
        '<strong>Technical diagnostic &amp; crash data:</strong> Stability, crash, error, and fraud-prevention logs required for reliable ad delivery.',
      'privacy.sAdmobLegalHeading': 'Legal Bases',
      'privacy.sAdmobLegal1':
        '<strong>Consent (Art. 6(1)(a) GDPR &amp; § 25(1) TDDDG):</strong> For storing/reading information on your device and displaying personalized advertising based on your choice in the UMP consent dialog.',
      'privacy.sAdmobLegal2':
        '<strong>Legitimate interest (Art. 6(1)(f) GDPR):</strong> Where individual IAB TCF partners specify legitimate interest for certain purposes (e.g., basic ad measurement or security) in the consent dialog; you can object to this directly within the dialog.',
      'privacy.sAdmobControlHeading': 'Withdrawal & Management of Your Choice',
      'privacy.sAdmobControlText':
        'You can review, change, or withdraw your consent at any time directly in the app settings under <strong>“Privacy Settings”</strong>. In addition, you can reset or delete your <strong>Google Advertising ID</strong> at any time in your Android system settings (typically under <em>Settings → Google → Ads</em> or <em>Settings → Privacy → Ads</em>).',
      'privacy.sAdmobTransferHeading': 'Third-Country Data Transfers & Further Information',
      'privacy.sAdmobTransferText':
        'Data may also be transferred to <strong>Google LLC</strong> in the United States. Google LLC relies on appropriate safeguards under Art. 44 et seq. GDPR, in particular certification under the <strong>EU-U.S. Data Privacy Framework (DPF)</strong> and the European Commission’s <strong>Standard Contractual Clauses (SCCs)</strong>. Further details on how Google processes data can be found in the <a class="legal-link" href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google Privacy Policy</a> and under <a class="legal-link" href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer">Google Advertising Technologies</a>.',
      'privacy.sBillingTitle': '5. In-App Purchases (Google Play Billing)',
      'privacy.sBillingP1':
        '<strong>Audio Timer</strong> offers an optional one-time in-app purchase (<strong>“Audio Timer Pro”</strong>) to unlock all Pro timer modes without limits and permanently remove banner advertising.',
      'privacy.sBillingP2':
        'Payment processing, invoicing, and purchase restoration are handled exclusively by <strong>Google Play</strong> (<strong>Google Ireland Limited</strong>, Gordon House, Barrow Street, Dublin 4, Ireland, for users in the EEA and Switzerland, or <strong>Google LLC</strong>, 1600 Amphitheatre Parkway, Mountain View, CA 94043, USA).',
      'privacy.sBillingP3':
        'We never receive access to your payment, credit card, or banking details. The app solely processes the technical entitlement status (purchase entitlement / purchase token via the <strong>Google Play Billing Library</strong>) to unlock Pro features locally on your device and hide advertising.',
      'privacy.sBillingP4':
        '<strong>Legal basis:</strong> Art. 6(1)(b) GDPR (performance of a contract to provide and restore the purchased Pro upgrade). Further details on how Google processes data in connection with Google Play can be found in the <a class="legal-link" href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google Privacy Policy</a>.',
      'privacy.s4Title': '6. Website Hosting (GitHub Pages)',
      'privacy.s4P1':
        'This static informational website is hosted via <strong>GitHub Pages</strong> (GitHub Inc., 88 Colin P. Kelly Jr. St., San Francisco, CA 94107, USA). When you visit a web page, your browser technically transmits connection data (such as IP address, date/time, browser type, and requested file) to GitHub servers to deliver the pages and maintain system security (legal basis: Art. 6(1)(f) GDPR). For data transfers to the United States, GitHub relies on appropriate safeguards under Art. 44 et seq. GDPR (EU-U.S. Data Privacy Framework and Standard Contractual Clauses). Further information can be found in the <a class="legal-link" href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener noreferrer">GitHub Privacy Statement</a>.',
      'privacy.s4P2':
        'Our website uses <strong>no cookies</strong>, <strong>no web analytics</strong>, and loads <strong>no external fonts or tracking scripts</strong> from third-party providers. Your chosen UI language preference is stored locally in your browser via <code>localStorage</code> solely to remember your selection.',
      'privacy.s5Title': '7. Contact & Your Rights Under GDPR',
      'privacy.s5P1':
        'If you contact us by email at <a class="legal-link" href="mailto:growthbloom.app@gmail.com">growthbloom.app@gmail.com</a>, your details are processed solely to handle your inquiry (Art. 6(1)(b) or (f) GDPR) and are never shared with third parties. We delete your inquiry and the associated data as soon as your request has been conclusively resolved and no statutory retention obligations apply.',
      'privacy.s5P2':
        'Under the GDPR, you have the following rights within statutory limits: access (Art. 15), rectification (Art. 16), erasure (Art. 17), restriction of processing (Art. 18), data portability (Art. 20), objection (Art. 21), and the right to lodge a complaint with a supervisory authority (Art. 77 GDPR).',

      // Imprint page
      'imprint.heroBadge': 'Legal Notice',
      'imprint.heroTitle': 'Imprint',
      'imprint.heroLead':
        'Provider identification pursuant to § 5 of the German Digital Services Act (DDG) for this website and the <strong>Audio Timer</strong> Android app.',
      'imprint.s1Title': 'Information Pursuant to § 5 DDG',
      'imprint.s1Address':
        '<strong>Michael Algermissen</strong><br>Weidenring 17<br>38518 Gifhorn<br>Germany',
      'imprint.s1ContactHeading': 'Contact',
      'imprint.s1ContactEmail':
        'Email: <a class="legal-link" href="mailto:growthbloom.app@gmail.com">growthbloom.app@gmail.com</a>',
      'imprint.s2Title': 'Responsible for Content (§ 18(2) MStV)',
      'imprint.s2Text': 'Michael Algermissen, Weidenring 17, 38518 Gifhorn, Germany.',
      'imprint.s3Title': 'Consumer Dispute Resolution (§ 36 VSBG)',
      'imprint.s3Text':
        'We are neither willing nor obliged to participate in dispute resolution proceedings before a consumer arbitration board.',
      'imprint.s4Title': 'Liability & Copyright Notice',
      'imprint.s4P1':
        'All contents of this website (texts, graphics, app branding, and design) are subject to German copyright law. Any reproduction or use beyond statutory limits requires prior written consent from the respective rights holder.',
      'imprint.s4P2':
        'For details on how data is handled, please refer to our <a class="legal-link" href="privacy.html">Privacy Policy</a>.',
    },

    de: {
      // Page metadata
      'meta.home.title': 'Audio Timer — Trainiere freihändig. Konzentrier dich voll auf dein Training',
      'meta.home.description':
        'Freihändiger HIIT-, EMOM-, Tabata- und Intervall-Timer für Android. Klare Sprachansagen, präzise Beeps, automatisches Musik-Ducking, automatischer Songwechsel, 100 % offline — Einmalkauf statt Abo.',
      'meta.privacy.title': 'Datenschutzerklärung — Audio Timer',
      'meta.privacy.description':
        'Datenschutzerklärung für die Android-App Audio Timer: lokale Speicherung auf dem Gerät, Bannerwerbung über Google AdMob, DSGVO-Einwilligungsverwaltung mit dem Google UMP SDK und In-App-Käufe über Google Play Billing.',
      'meta.imprint.title': 'Impressum — Audio Timer',
      'meta.imprint.description':
        'Impressum und Anbieterkennzeichnung gemäß § 5 DDG für die Website und Android-App Audio Timer.',

      // Shared navigation & footer
      'nav.brandAria': 'Audio Timer Startseite',
      'nav.menuToggleAria': 'Navigationsmenü umschalten',
      'nav.mainAria': 'Hauptnavigation',
      'nav.langSwitchAria': 'Sprache',
      'nav.features': 'Features',
      'nav.modes': 'Modi',
      'nav.pricing': 'Preise',
      'nav.faq': 'FAQ',
      'nav.cta': 'Google Play',
      'nav.privacy': 'Datenschutz',
      'nav.imprint': 'Impressum',
      'footer.meta': '© 2026 Michael Algermissen · Offline-First Workout Timer für Android',
      'footer.trademark': 'Google Play und das Google Play-Logo sind Marken von Google LLC.',

      // Hero section
      'hero.badge': 'FREIHÄNDIGER WORKOUT-TIMER FÜR ANDROID',
      'hero.title': 'Trainiere freihändig. Konzentrier dich voll auf dein Training',
      'hero.subtitle':
        'Stell dein Handy einfach ins Sichtfeld und bleib voll im Satz. Audio Timer sagt dir jede Runde, Pause und die letzten Sekunden klar über deine Musik an — senkt die Lautstärke beim Sprechen sanft ab und springt auf Wunsch in jedem Workout automatisch zum nächsten Song.',
      'store.comingSoon': 'Bald im Google Play Store verfügbar',
      'hero.ctaSecondary': 'Timer-Modi entdecken',
      'hero.trustAria': 'App-Highlights',
      'hero.trustOffline': '100 % Offline nutzbar',
      'hero.trustNoAccount': 'Ohne Account',
      'hero.trustOneTime': 'Einmaliges Pro-Upgrade · Kein Abo',

      // Interactive live timer widget
      'widget.aria': 'Interaktive Live-Vorschau des Audio Timer',
      'widget.tabGroupAria': 'Live-Demo-Modus wechseln',
      'widget.tabTabata': 'Tabata (20/10)',
      'widget.tabEmom': 'EMOM + Songwechsel',
      'widget.titleTabata': 'Tabata · Live-Demo',
      'widget.subtitleTabata': '20s Belastung · 10s Pause · 8 Runden',
      'widget.titleEmom': 'EMOM · Automatischer Songwechsel',
      'widget.subtitleEmom': '01:00 Runden · Songwechsel bei 00:00',
      'widget.phaseGroupAria': 'Trainingsphase umschalten',
      'widget.phaseWorkBtn': 'Belastung · 20s',
      'widget.phaseRestBtn': 'Pause · 10s',
      'widget.emomPillLabel': 'Automatischer Songwechsel: EIN',
      'widget.emomPillSub': 'Nächster Song bei 00:00',
      'widget.labelWork': 'WORK · Runde {round} / {total}',
      'widget.labelRest': 'REST · Runde {round} / {total}',
      'widget.labelEmom': 'EMOM · Runde {round} / {total}',
      'widget.labelPaused': 'PAUSIERT · Runde {round} / {total}',
      'widget.totalLine': '{elapsed} / {total} gesamt',
      'widget.btnPause': 'Pause',
      'widget.btnResume': 'Fortsetzen',
      'widget.btnPauseAria': 'Timer pausieren',
      'widget.btnResumeAria': 'Timer fortsetzen',
      'widget.btnSignal': 'Signal testen',
      'widget.btnRoundSwitch': 'Rundenwechsel',
      'widget.btnReset': 'Reset',
      'widget.btnResetAria': 'Aktuelles Intervall zurücksetzen',
      'widget.hint':
        'Schalte Audio ein und starte den Timer oder tippe auf Rundenwechsel, um Music-Ducking, Sprachansagen und den automatischen Songwechsel direkt zu hören.',
      'widget.cueVoiceFormat': 'Ansage: „{phrase}“',
      'widget.soundOff': 'Audio AUS',
      'widget.soundOn': 'Audio EIN',
      'widget.soundToggleAriaOff': 'Workout-Beat, Sprachansagen und Live-Ducking einschalten',
      'widget.soundToggleAriaOn': 'Demo-Audio stummschalten',
      'widget.cueSoundOn': 'Workout-Beat aktiv — Ansagen senken Musik sanft ab.',
      'widget.cueMuted': 'Ton stummgeschaltet.',
      'widget.cueRunning': 'Timer läuft — Audio-Signale aktiv.',
      'widget.cuePaused': 'Timer pausiert.',
      'widget.cueSignalShort': 'Tick · „{phrase}“',
      'widget.cueSignalLong': 'Signal · „{phrase}“',
      'widget.cueTrackSkip': 'Nächster Song · {track}',
      'widget.cueResetWork': 'Belastungs-Intervall zurückgesetzt (20s).',
      'widget.cueResetRest': 'Pausen-Intervall zurückgesetzt (10s).',
      'widget.cueResetEmom': 'EMOM-Runde zurückgesetzt (01:00).',
      'widget.nowPlayingLabel': 'AKTUELLER TRACK',
      'widget.nowPlayingDucked': 'DUCKING · 20 %',
      'widget.nowPlayingSkipped': 'SONGWECHSEL',
      'widget.nowPlayingMuted': 'Audio EIN tippen für Live-Beat',
      'widget.nowPlayingPlaying': '{artist} · {style} · {bpm} BPM',
      'widget.skipBtnAria': 'Zum nächsten Demo-Track springen',
      'widget.coach.go': 'Los!',
      'widget.coach.tabataWork1': "Runde {round}! Los geht's!",
      'widget.coach.tabataWork2': 'Runde {round}! Volle Power!',
      'widget.coach.tabataWork3': 'Runde {round}! Alles geben!',
      'widget.coach.tabataWork4': 'Runde {round}! Bleib explosiv!',
      'widget.coach.tabataWork5': 'Runde {round}! Vollgas!',
      'widget.coach.tabataWork6': 'Runde {round}! Intensität hochhalten!',
      'widget.coach.tabataWork7': 'Runde {round}! Stark bleiben!',
      'widget.coach.tabataWork8': 'Runde {round}! Du schaffst das!',
      'widget.coach.tabataWork9': 'Runde {round}! Schnell und sauber!',
      'widget.coach.tabataWork10': 'Runde {round}! Nicht nachlassen!',
      'widget.coach.tabataWork11': 'Runde {round}! Alles rausholen!',
      'widget.coach.tabataWork12': 'Runde {round}! Weiter so!',
      'widget.coach.tabataHalfway': 'Halbzeit beim Tabata! Vollgas!',
      'widget.coach.tabataFinalRound': 'Letzte Runde! Alles geben!',
      'widget.coach.tabataRest1': 'Pause! Kurz durchatmen!',
      'widget.coach.tabataRest2': 'Pause! Tief durchatmen!',
      'widget.coach.tabataRest3': 'Pause! Kurz ausschütteln!',
      'widget.coach.tabataRest4': 'Pause! Schnell erholen!',
      'widget.coach.tabataComplete': 'Tabata geschafft! Starke Leistung!',
      'widget.coach.emomRound1': "Runde {round}! Los geht's!",
      'widget.coach.emomRound2': 'Runde {round}! Tempo halten!',
      'widget.coach.emomRound3': 'Runde {round}! Bleib fokussiert!',
      'widget.coach.emomRound4': 'Runde {round}! Sauber und konstant!',
      'widget.coach.emomRound5': 'Runde {round}! Diese Minute gehört dir!',
      'widget.coach.emomRound6': 'Runde {round}! Voll konzentriert!',
      'widget.coach.emomRound7': 'Runde {round}! Saubere Technik!',
      'widget.coach.emomRound8': 'Runde {round}! Bleib dran!',
      'widget.coach.emomRound9': 'Runde {round}! Konstanz gewinnt!',
      'widget.coach.emomRound10': 'Runde {round}! Alles geben!',
      'widget.coach.emomRound11': 'Runde {round}! Nicht nachlassen!',
      'widget.coach.emomRound12': 'Runde {round}! Weiter pushen!',
      'widget.coach.emomWorkoutHalfway': 'Runde {round}! Halbzeit im Workout!',
      'widget.coach.emomFinalRound': 'Letzte Runde! Alles rausholen!',
      'widget.coach.emomHalfway1': 'Halbzeit! Stark bleiben!',
      'widget.coach.emomHalfway2': 'Halbzeit! Tempo halten!',
      'widget.coach.emomHalfway3': 'Halbzeit! Fokus behalten!',
      'widget.coach.emomComplete': 'Workout geschafft! Stark gemacht!',

      // Screenshot gallery
      'gallery.kicker': 'EINBLICKE IN DIE APP',
      'gallery.heading': 'Perfekte Lesbarkeit trifft auf klare Audioansagen.',
      'gallery.cap1': 'Alles griffbereit – alle fünf Modi mit einem Fingertipp.',
      'gallery.cap2': 'EMOM im Einsatz – voller Fokus dank automatischem Songwechsel.',
      'gallery.cap3': 'Tabata mit klarem Farbwechsel für Belastung und Pause – plus automatischem Songwechsel.',
      'gallery.cap4': 'Custom Intervals – Dein Workout nach Maß, frei kombinierbare Zirkel, Pausen und Intro-Countdown.',
      'gallery.zoomAria': 'Screenshot vergrößern',
      'gallery.swipeHint': 'Wischen für weitere Screenshots · Tippen zum Vergrößern',
      'lightbox.closeAria': 'Vorschau schließen',
      'lightbox.prevAria': 'Vorheriger Screenshot',
      'lightbox.nextAria': 'Nächster Screenshot',

      // Timer modes section
      'modes.kicker': 'TIMER-MODI',
      'modes.heading': 'Fünf präzise Modi für jedes Training',
      'modes.lead':
        'Fünf präzise Modi für jedes Training. Ob Satzpausen, Stoppuhr, Tabata, EMOM oder eigene Intervalle – du kombinierst Stimme, Piep und Vibration passend zu deiner Routine.',
      'modes.countdown.badge': 'Free',
      'modes.countdown.title': 'Countdown',
      'modes.countdown.desc':
        'Sekundengenaue Timer bis zu 99 Stunden mit Startverzögerung. Bestimme frei, ob du Stimme, Piep oder Vibration kombinierst – für volle Kontrolle bis zur letzten Sekunde.',
      'modes.countdown.tag1': 'Satzpausen',
      'modes.countdown.tag2': 'Startverzögerung',
      'modes.countdown.tag3': 'Vorlagen',
      'modes.stopwatch.badge': 'Free',
      'modes.stopwatch.title': 'Stoppuhr',
      'modes.stopwatch.desc':
        'Erfasse Runden auf 10 Millisekunden genau und erkenne sofort deine schnellste und langsamste Runde. Dank Sprachansagen bleibst du voll im Rhythmus, ganz ohne Display.',
      'modes.stopwatch.tag1': 'Calisthenics & Holds',
      'modes.stopwatch.tag2': '10-ms-Runden',
      'modes.stopwatch.tag3': 'Tempo-Ansagen',
      'modes.tabata.badge': 'PRO',
      'modes.tabata.title': 'Tabata',
      'modes.tabata.desc':
        'Dein Partner für intensive 20/10-Intervalle und Multi-Tabata-Blöcke inklusive Satzpausen. Kontrastreiche Farben, glasklare Audioansagen und der automatische Songwechsel halten dich voll im Fokus – für maximale Intensität.',
      'modes.tabata.tag1': 'HIIT & Kondition',
      'modes.tabata.tag2': 'Multi-Tabata',
      'modes.tabata.tag3': 'Automatischer Songwechsel',
      'modes.emom.badge': 'PRO',
      'modes.emom.title': 'EMOM',
      'modes.emom.desc':
        'Bleib jede Minute im Takt – mit Halbzeit-Ansage, Schluss-Countdown und automatischem Songwechsel, perfekt auf den Rhythmus abgestimmt.',
      'modes.emom.tag1': 'Every Minute on the Minute',
      'modes.emom.tag2': 'Automatischer Songwechsel',
      'modes.emom.tag3': 'Halbzeit-Signal',
      'modes.custom.badge': 'PRO',
      'modes.custom.title': 'Custom Intervals',
      'modes.custom.desc':
        'Dein Workout nach Maß – kombiniere Zirkel, Pausen und Intro-Countdown frei für deinen individuellen Ablauf.',
      'modes.custom.tag1': 'Eigene Phasen',
      'modes.custom.tag2': 'Gesprochene Übungen',
      'modes.custom.tag3': 'Workout-Vorlagen',

      // Real training scenarios ("Aus der Praxis")
      'practice.kicker': 'AUS DER PRAXIS',
      'practice.heading': 'So könnte dein Training mit Audio Timer ablaufen',
      'practice.s1.title': '10-Minuten-Push-Up-EMOM',
      'practice.s1.desc':
        'Das Handy liegt neben der Matte. Zu jeder vollen Minute zählt die Stimme 3–2–1, kündigt die Runde an und springt direkt zum nächsten Song.',
      'practice.s2.title': 'Satzpause am Rack',
      'practice.s2.desc':
        '90 Sekunden Countdown, das Handy bleibt in der Tasche. Ein kurzes Signal bei 00:10 und klare 3–2–1-Ticks holen dich pünktlich zurück an die Stange.',
      'practice.s3.title': 'Tabata-Finisher (8 × 20/10 s)',
      'practice.s3.desc':
        'Das Handy steht gut sichtbar bereit, der Beat läuft über Kopfhörer. Durch den klaren Farbwechsel erkennst du auch aus der Distanz, ob Belastung oder Pause läuft.',

      // Features section ("Warum Audio Timer")
      'features.kicker': 'WARUM AUDIO TIMER',
      'features.heading': 'Gemacht für volle Konzentration im Satz',
      'features.lead':
        'Kein überladener Fitness-Feed, kein Login-Zwang, kein Gefummel am Display — nur exakte Ansagen auf die Sekunde.',
      'features.tts.title': 'Deine Musik läuft einfach weiter',
      'features.tts.desc':
        'Klare Sprachansagen (inkl. Energetic-Modus) regeln Spotify, Amazon Music oder YouTube Music für die Dauer der Ansage sanft herunter und danach nahtlos wieder hoch – auf Wunsch inklusive automatischem Songwechsel für jeden Trainingsmodus.',
      'features.signals.title': 'Signale, die du auch ohne Blick aufs Handy erkennst',
      'features.signals.desc':
        'Signale, die du spürst und hörst. Feine Ticks für den Countdown, klare Töne für den Phasenwechsel – frei kombinierbar für lautes Studio oder lautloses Training.',
      'features.background.title': 'Zuverlässig auf dem Sperrbildschirm',
      'features.background.desc':
        'Kein verpasster Ton, wenn das Display ausgeht. Audio Timer läuft stabil im Hintergrund weiter und lässt sich direkt auf dem Sperrbildschirm sowie in der Benachrichtigungsleiste pausieren oder stoppen.',
      'features.privacy.title': 'Offline-First & ohne Abo-Falle',
      'features.privacy.desc':
        'Kein Konto, kein Cloud-Zwang und keine laufenden Kosten. Alle Workouts, Vorlagen und Einstellungen bleiben lokal auf deinem Gerät — startklar auch im Keller-Gym oder draußen ohne Netz.',

      // Hard numbers & indie developer block
      'facts.stat1.value': '< 5 MB',
      'facts.stat1.label': 'Schlanke, native Android-App',
      'facts.stat2.value': '0 € / Monat',
      'facts.stat2.label': 'Niemals ein Abo',
      'facts.stat3.value': '0 Accounts',
      'facts.stat3.label': 'Öffnen, starten, trainieren',
      'indie.heading': 'Gebaut aus eigenem Trainingsalltag — ohne Abo-Ballast',
      'indie.body':
        'Viele Workout-Timer verlangen 9,99 € im Monat, brechen bei gesperrtem Display ab oder würgen mitten im Satz die Musik ab. Audio Timer ist eine unabhängige Android-App mit einem einzigen Ziel: Dich sekundengenau durch dein Training zu führen, während deine Augen bei der Übung bleiben.',

      // Pricing section
      'pricing.kicker': 'PREISE',
      'pricing.heading': 'Kostenlos starten. Einmal freischalten — nie ein Abo.',
      'pricing.free.title': 'Free',
      'pricing.free.badge': 'Kostenlos',
      'pricing.free.item1': 'Countdown- & Stoppuhr-Modus',
      'pricing.free.item2': 'Freie Kombination aus Sprache, Beep & Vibration',
      'pricing.free.item3': 'Automatisches Musik-Ducking & Sperrbildschirm-Steuerung',
      'pricing.free.item4': 'Finanziert durch dezente Banner-Werbung',
      'pricing.pro.title': 'Pro',
      'pricing.pro.badge': 'Einmalkauf',
      'pricing.pro.item1': 'Alles aus Free — komplett werbefrei',
      'pricing.pro.item2': 'Schaltet Tabata, EMOM & Custom Intervals frei – inkl. automatischem Songwechsel',
      'pricing.pro.item3': 'Einmal über Google Play freischalten — dauerhaft behalten',

      // FAQ section
      'faq.kicker': 'HÄUFIGE FRAGEN',
      'faq.heading': 'Gut zu wissen',
      'faq.q1': 'Funktioniert Audio Timer mit Spotify, Amazon Music und YouTube Music?',
      'faq.a1':
        'Ja. Audio Timer nutzt die native Android-Audio- und Mediensteuerung. Deine Musik wird während Ansagen sanft abgesenkt und per automatischem Songwechsel auf Wunsch in jedem Trainingsmodus zum nächsten Titel weitergeschaltet — ganz ohne Login oder Verknüpfung.',
      'faq.q2': 'Läuft der Timer zuverlässig weiter, wenn der Bildschirm gesperrt ist?',
      'faq.a2':
        'Ja. Laufende Workouts bleiben stabil im Hintergrund aktiv und lassen sich direkt auf dem Sperrbildschirm sowie in der Benachrichtigungsleiste steuern. In den Einstellungen findest du zudem einen kurzen Hinweis zur Akku-Optimierung.',
      'faq.q3': 'Ist Pro wirklich ein einmaliger Kauf?',
      'faq.a3':
        'Ja — einmal über Google Play freischalten, kein Abo und keine versteckten Folgekosten. Bei einem Gerätewechsel oder einer Neuinstallation mit demselben Google-Konto wird Pro automatisch wiederhergestellt.',
      'faq.q4': 'Warum benötigt der automatische Songwechsel den Benachrichtigungszugriff?',
      'faq.a4':
        'Android verlangt diese Berechtigung, damit Audio Timer der aktiven Musik-App lokal den Befehl „Nächster Titel“ senden kann. Das passiert ausschließlich auf deinem Gerät — es werden weder private Nachrichten gelesen noch Daten übertragen.',

      // Bottom CTA banner
      'cta.title': 'Bereit für Training ohne Blick auf die Uhr?',
      'cta.text': 'Handy ablegen, Musik an — den Takt übernimmt Audio Timer.',
      'cta.secondary': 'Datenschutzerklärung lesen',

      // Privacy page
      'privacy.heroBadge': 'DSGVO & Google Play',
      'privacy.heroTitle': 'Datenschutzerklärung',
      'privacy.heroLead':
        'Stand: 28. Dezember 2026 · Gilt für die Android-App <strong>Audio Timer</strong> sowie diese Informationswebsite.',
      'privacy.summaryPill': 'Kurzübersicht',
      'privacy.summaryTitle': 'Datenschutz auf einen Blick (Google Play)',
      'privacy.summaryIntro':
        '<strong>Audio Timer ist konsequent auf Privatsphäre ausgelegt und alle Kern-Timer funktionieren offline.</strong> Wir betreiben keine eigenen Server und benötigen kein Benutzerkonto. Alle Timer-Presets und Einstellungen bleiben ausschließlich lokal auf deinem Gerät.',
      'privacy.summaryItem1':
        '<strong>Kein Benutzerkonto nötig:</strong> Du kannst die App sofort ohne Anmeldung oder Angabe persönlicher Daten nutzen.',
      'privacy.summaryItem2':
        '<strong>Rein lokale Speicherung:</strong> Alle Timer-Presets, eigenen Workouts (Custom Intervals) und App-Einstellungen (z. B. Sprachmodus, Signalintervalle und gewähltes Hintergrundmotiv) bleiben ausschließlich lokal auf deinem Gerät (Android Jetpack DataStore).',
      'privacy.summaryItem3':
        '<strong>Werbung mit DSGVO-Einwilligung (kostenlose Version):</strong> Die kostenlose Version zeigt Bannerwerbung über <strong>Google AdMob</strong> an und nutzt das <strong>Google User Messaging Platform (UMP) SDK</strong> zur Einwilligungsverwaltung (siehe Abschnitt 4). Wir setzen keine eigenen Analyse- oder Absturz-Tracking-SDKs ein.',
      'privacy.summaryItemBilling':
        '<strong>Optionaler Einmalkauf („Audio Timer Pro“):</strong> Das Freischalten von „Audio Timer Pro“ erfolgt ausschließlich über <strong>Google Play Billing</strong> (siehe Abschnitt 5). Wir erhalten zu keinem Zeitpunkt Zahlungs- oder Bankdaten.',
      'privacy.summaryItem4':
        '<strong>Gerätefunktionen ausschließlich für den Timer-Betrieb:</strong> Foreground Service &amp; Benachrichtigungen halten laufende Timer bei gesperrtem Bildschirm aktiv; lokale Sprachausgabe (TTS), Audiofokus-Ducking und Vibration liefern Signale direkt auf dem Gerät. Ein optionaler Benachrichtigungszugriff dient rein lokal zur Anzeige von aktuellem Song &amp; Cover.',
      'privacy.summaryController':
        'Verantwortlicher / Kontakt: Michael Algermissen, Weidenring 17, 38518 Gifhorn, Deutschland · <a class="legal-link" href="mailto:growthbloom.app@gmail.com">growthbloom.app@gmail.com</a>',
      'privacy.s1Title': '1. Verantwortlicher im Sinne der DSGVO',
      'privacy.s1Text':
        'Verantwortlicher für die Datenverarbeitung im Zusammenhang mit der App <strong>Audio Timer</strong> und dieser Website im Sinne der Datenschutz-Grundverordnung (DSGVO) ist:',
      'privacy.s1Address':
        '<strong>Michael Algermissen</strong><br>Weidenring 17<br>38518 Gifhorn<br>Deutschland<br>E-Mail: <a class="legal-link" href="mailto:growthbloom.app@gmail.com">growthbloom.app@gmail.com</a>',
      'privacy.s2Title': '2. Grundsatz der Datenverarbeitung in der App Audio Timer',
      'privacy.s2Intro':
        'Der Schutz deiner Privatsphäre ist ein zentrales Architekturprinzip von <strong>Audio Timer</strong>. Alle Timer- und Workout-Funktionen funktionieren offline und ohne Benutzerkonto.',
      'privacy.s2Item1':
        '<strong>Keine eigenen Server oder Cloud-Konten:</strong> Wir erheben keine Trainingsdaten von dir, übertragen nichts an eigene Server und speichern nichts in einer Cloud.',
      'privacy.s2Item2':
        '<strong>100 % lokale Speicherung auf deinem Gerät:</strong> Deine Timer-Konfigurationen, eigenen Workouts (Custom Intervals) und App-Einstellungen (z. B. Dauer, Rundenanzahl, Audio-/Haptik-Präferenzen, gewähltes Hintergrundmotiv) werden ausschließlich lokal im privaten App-Speicher deines Geräts mittels Android Jetpack <em>DataStore</em> (bzw. lokaler Gerätespeicherung) gesichert. Diese Daten verlassen dein Gerät nicht und werden bei einer Deinstallation der App vollständig gelöscht.',
      'privacy.s2Item3':
        '<strong>Keine Analyse- oder Telemetrie-SDKs:</strong> Audio Timer enthält keine eigenen Nutzungsanalyse-, Profiling- oder Absturzanalyse-Dienste von Drittanbietern.',
      'privacy.s2Item4':
        '<strong>Externe Datenverarbeitung ausschließlich für Werbung &amp; optionale Käufe:</strong> Eine externe Datenverarbeitung findet ausschließlich im Rahmen von Google AdMob und dem Google UMP SDK in der kostenlosen Version (siehe Abschnitt 4) sowie beim optionalen Kauf oder Wiederherstellen von „Audio Timer Pro“ über Google Play Billing (siehe Abschnitt 5) statt.',
      'privacy.s2Item5':
        '<strong>Zielgruppe (ab 18 Jahren):</strong> Audio Timer richtet sich an erwachsene Nutzerinnen und Nutzer und ist nicht für Kinder konzipiert. Wir erheben wissentlich keine personenbezogenen Daten von Kindern.',
      'privacy.s3Title': '3. Genutzte Android-Funktionen und Berechtigungen',
      'privacy.s3Intro':
        'Damit Timer, Sprachansagen und Signale während des Trainings zuverlässig funktionieren, greift Audio Timer auf folgende Android-Systemfunktionen zu:',
      'privacy.colFeature': 'Funktion / Berechtigung',
      'privacy.colPurpose': 'Zweck & Verarbeitung',
      'privacy.perm1Desc':
        'Hält laufende Countdown-, Stopwatch-, EMOM-, Tabata- und Custom-Intervals-Timer auch bei ausgeschaltetem Display oder im Hintergrund exakt im Takt und ermöglicht Audio-Cues.',
      'privacy.perm2Desc':
        'Zeigt eine lokale Status-Benachrichtigung während eines aktiven oder pausierten Timers an (erforderlich ab Android 13 für zuverlässige Hintergrund-Timer).',
      'privacy.perm3Desc':
        'Erzeugt Sprachansagen lokal über die auf deinem Android-Gerät installierte Text-to-Speech-Engine und nutzt den System-Audiofokus für automatisches Musik-Ducking sowie optionale Media-Steuerbefehle (z. B. Nächster Titel / Play-Pause).',
      'privacy.perm4Desc':
        'Gibt haptische Signale (Vibration) bei Phasenwechseln, Meilensteinen und Timer-Enden aus, sofern von dir aktiviert.',
      'privacy.perm5Desc':
        'Wird in der kostenlosen Version für die DSGVO-Einwilligungsabfrage über das Google UMP SDK und zum Laden von Werbebannern über Google AdMob sowie für die Abwicklung und Wiederherstellung des optionalen In-App-Kaufs „Audio Timer Pro“ über Google Play Billing genutzt. Alle Timer funktionieren weiterhin vollständig offline.',
      'privacy.perm6Label': 'Benachrichtigungszugriff (optional)',
      'privacy.perm6Desc':
        'Rein optional und nur aktiv, wenn du die Berechtigung manuell in den Android-Systemeinstellungen für „Aktuellen Song & Cover anzeigen“ freigibst. Liest ausschließlich aktive Medien-Metadaten (Songtitel, Interpret, Albumcover) des laufenden Media-Players strikt lokal auf dem Gerät aus, um sie auf den Timer-Screens anzuzeigen. Liest keine persönlichen Nachrichten oder sonstigen Benachrichtigungen aus, speichert keine Metadaten dauerhaft und überträgt nichts an Server.',
      'privacy.sAdmobTitle': '4. Werbung & Einwilligungsverwaltung (Google AdMob & Google UMP SDK)',
      'privacy.sAdmobProvider':
        'Zur Finanzierung der kostenlosen Version von <strong>Audio Timer</strong> binden wir Bannerwerbung über <strong>Google AdMob</strong> sowie das <strong>Google User Messaging Platform (UMP) SDK</strong> zur DSGVO-Einwilligungsverwaltung ein. Anbieter im EWR und in der Schweiz ist die <strong>Google Ireland Limited</strong>, Gordon House, Barrow Street, Dublin 4, Irland.',
      'privacy.sAdmobDataHeading': 'Verarbeitete Daten',
      'privacy.sAdmobDataIntro':
        'Je nach deiner Einwilligung können durch Google AdMob sowie ausgewählte IAB-TCF-Werbepartner folgende Daten verarbeitet werden:',
      'privacy.sAdmobData1':
        '<strong>Werbe-ID:</strong> Die Android-Werbekennung (<em>Google Advertising ID</em>) zur Auslieferung, Häufigkeitsbegrenzung und — bei entsprechender Einwilligung — Personalisierung von Werbung.',
      'privacy.sAdmobData2':
        '<strong>IP-Adresse:</strong> Zur technischen Übermittlung sowie zur Ableitung des ungefähren Standorts (z. B. Land/Region).',
      'privacy.sAdmobData3':
        '<strong>Geräte- und Betriebssysteminformationen:</strong> Technische Angaben wie Gerätemodell, Betriebssystemversion, Bildschirmgröße und Spracheinstellungen.',
      'privacy.sAdmobData4':
        '<strong>Werbe-Interaktions- und Leistungsdaten:</strong> Informationen über Anzeigenaufrufe (Impressions), Klicks und die Auslieferungsleistung.',
      'privacy.sAdmobData5':
        '<strong>Technische Diagnose- und Absturzdaten:</strong> Stabilitäts-, Absturz-, Fehler- und Betrugspräventionsdaten für eine zuverlässige Auslieferung.',
      'privacy.sAdmobLegalHeading': 'Rechtsgrundlagen',
      'privacy.sAdmobLegal1':
        '<strong>Einwilligung (Art. 6 Abs. 1 lit. a DSGVO &amp; § 25 Abs. 1 TDDDG):</strong> Für den Zugriff auf bzw. die Speicherung von Informationen auf deinem Endgerät sowie für personalisierte Werbung gemäß deiner Auswahl im UMP-Dialog.',
      'privacy.sAdmobLegal2':
        '<strong>Berechtigtes Interesse (Art. 6 Abs. 1 lit. f DSGVO):</strong> Sofern einzelne IAB-TCF-Partner im Einwilligungsdialog für bestimmte Zwecke ein berechtigtes Interesse ausweisen (z. B. grundlegende Reichweitenmessung oder Sicherheit); dort besteht jederzeit eine direkte Widerspruchsmöglichkeit.',
      'privacy.sAdmobControlHeading': 'Widerruf & Verwaltung deiner Auswahl',
      'privacy.sAdmobControlText':
        'Du kannst deine Auswahl jederzeit direkt in den App-Einstellungen unter <strong>„Datenschutz-Einstellungen“</strong> ändern oder widerrufen. Zusätzlich kannst du die <strong>Google Advertising ID</strong> jederzeit in den Android-Systemeinstellungen zurücksetzen oder löschen (in der Regel unter <em>Einstellungen → Google → Werbung</em> bzw. <em>Einstellungen → Datenschutz → Werbung</em>).',
      'privacy.sAdmobTransferHeading': 'Drittlandübermittlung & weitere Informationen',
      'privacy.sAdmobTransferText':
        'Es kann zudem zu einer Datenübermittlung an die <strong>Google LLC</strong> in den USA kommen. Dabei stützt sich Google auf geeignete Garantien gemäß Art. 44 ff. DSGVO, insbesondere eine Zertifizierung nach dem <strong>EU-U.S. Data Privacy Framework (DPF)</strong> sowie die <strong>Standardvertragsklauseln (SCC)</strong> der Europäischen Kommission. Weitere Informationen zur Datenverarbeitung durch Google findest du in der <a class="legal-link" href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Datenschutzerklärung von Google</a> sowie unter <a class="legal-link" href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer">Werbetechnologien von Google</a>.',
      'privacy.sBillingTitle': '5. In-App-Käufe (Google Play Billing)',
      'privacy.sBillingP1':
        '<strong>Audio Timer</strong> bietet einen optionalen einmaligen In-App-Kauf (<strong>„Audio Timer Pro“</strong>) an, um alle Pro-Modi ohne Limit freizuschalten und Bannerwerbung dauerhaft zu entfernen.',
      'privacy.sBillingP2':
        'Zahlungsabwicklung, Rechnungsstellung und Kaufwiederherstellung erfolgen ausschließlich über <strong>Google Play</strong> (<strong>Google Ireland Limited</strong>, Gordon House, Barrow Street, Dublin 4, Irland, für Nutzer im EWR und in der Schweiz bzw. <strong>Google LLC</strong>, 1600 Amphitheatre Parkway, Mountain View, CA 94043, USA).',
      'privacy.sBillingP3':
        'Wir erhalten keinen Zugriff auf deine Zahlungs-, Kreditkarten- oder Bankdaten. Die App verarbeitet lediglich den technischen Kaufstatus (Berechtigung / Kauf-Token über die <strong>Google Play Billing Library</strong>), um die Pro-Funktionen lokal auf deinem Gerät freizuschalten und Werbung auszublenden.',
      'privacy.sBillingP4':
        '<strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. b DSGVO (Vertragserfüllung zur Bereitstellung und Wiederherstellung des erworbenen Pro-Upgrades). Weitere Informationen zur Datenverarbeitung durch Google im Zusammenhang mit Google Play findest du in der <a class="legal-link" href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Datenschutzerklärung von Google</a>.',
      'privacy.s4Title': '6. Hosting dieser Website (GitHub Pages)',
      'privacy.s4P1':
        'Diese statische Informationswebsite wird über <strong>GitHub Pages</strong> (GitHub Inc., 88 Colin P. Kelly Jr. St., San Francisco, CA 94107, USA) bereitgestellt. Beim Aufruf einer Webseite übermittelt dein Browser technisch bedingt Verbindungsdaten (z. B. IP-Adresse, Datum/Uhrzeit, Browser-Typ, abgerufene Datei) an die Server von GitHub, um die Seiten auszuliefern und die Systemsicherheit zu gewährleisten (Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO). GitHub stützt sich für Datenübermittlungen in die USA auf geeignete Garantien gemäß Art. 44 ff. DSGVO (EU-U.S. Data Privacy Framework und Standardvertragsklauseln). Weitere Informationen findest du in der <a class="legal-link" href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener noreferrer">Datenschutzerklärung von GitHub</a>.',
      'privacy.s4P2':
        'Unsere Website setzt <strong>keine Cookies</strong>, <strong>keine Web-Analytics</strong> und lädt <strong>keine externen Schriftarten oder Tracking-Skripte</strong> von Drittanbietern nach. Deine gewählte Sprachauswahl wird ausschließlich lokal in deinem Browser über <code>localStorage</code> gespeichert.',
      'privacy.s5Title': '7. Kontakt & deine Rechte nach DSGVO',
      'privacy.s5P1':
        'Wenn du uns per E-Mail an <a class="legal-link" href="mailto:growthbloom.app@gmail.com">growthbloom.app@gmail.com</a> kontaktierst, werden deine Angaben ausschließlich zur Bearbeitung deiner Anfrage verarbeitet (Art. 6 Abs. 1 lit. b bzw. lit. f DSGVO) und nicht an Dritte weitergegeben. Wir löschen deine Anfrage und die zugehörigen Daten, sobald dein Anliegen abschließend geklärt ist und keine gesetzlichen Aufbewahrungspflichten entgegenstehen.',
      'privacy.s5P2':
        'Dir stehen nach der DSGVO im Rahmen der gesetzlichen Voraussetzungen folgende Rechte zu: Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16 DSGVO), Löschung (Art. 17 DSGVO), Einschränkung der Verarbeitung (Art. 18 DSGVO), Datenübertragbarkeit (Art. 20 DSGVO), Widerspruch (Art. 21 DSGVO) sowie das Recht auf Beschwerde bei einer Datenschutz-Aufsichtsbehörde (Art. 77 DSGVO).',

      // Imprint page
      'imprint.heroBadge': 'Rechtliche Hinweise',
      'imprint.heroTitle': 'Impressum',
      'imprint.heroLead':
        'Anbieterkennzeichnung gemäß § 5 Digitale-Dienste-Gesetz (DDG) für diese Website sowie die Android-App <strong>Audio Timer</strong>.',
      'imprint.s1Title': 'Angaben gemäß § 5 DDG',
      'imprint.s1Address':
        '<strong>Michael Algermissen</strong><br>Weidenring 17<br>38518 Gifhorn<br>Deutschland',
      'imprint.s1ContactHeading': 'Kontakt',
      'imprint.s1ContactEmail':
        'E-Mail: <a class="legal-link" href="mailto:growthbloom.app@gmail.com">growthbloom.app@gmail.com</a>',
      'imprint.s2Title': 'Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV',
      'imprint.s2Text': 'Michael Algermissen, Weidenring 17, 38518 Gifhorn, Deutschland.',
      'imprint.s3Title': 'Verbraucherstreitbeilegung (§ 36 VSBG)',
      'imprint.s3Text':
        'Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.',
      'imprint.s4Title': 'Haftungs- und Urheberrechtshinweis',
      'imprint.s4P1':
        'Alle Inhalte dieser Website (Texte, Grafiken, App-Marken und Design) unterliegen dem deutschen Urheberrecht. Jede Vervielfältigung oder Verwendung außerhalb der gesetzlichen Grenzen bedarf der vorherigen schriftlichen Zustimmung des jeweiligen Rechteinhabers.',
      'imprint.s4P2':
        'Weitere Informationen zum Umgang mit Daten findest du in unserer <a class="legal-link" href="privacy.html">Datenschutzerklärung</a>.',
    },
  };

  function normalizeLang(value) {
    if (!value || typeof value !== 'string') {
      return null;
    }
    const normalized = value.trim().toLowerCase();
    return Object.prototype.hasOwnProperty.call(TRANSLATIONS, normalized) ? normalized : null;
  }

  function readUrlLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      return normalizeLang(params.get('lang'));
    } catch (_err) {
      return null;
    }
  }

  function readStoredLang() {
    try {
      return normalizeLang(window.localStorage.getItem(STORAGE_KEY));
    } catch (_err) {
      return null;
    }
  }

  function readBrowserLang() {
    try {
      const candidates = [];
      if (navigator.language) {
        candidates.push(navigator.language);
      }
      if (Array.isArray(navigator.languages)) {
        candidates.push(...navigator.languages);
      }
      for (const candidate of candidates) {
        if (typeof candidate !== 'string') {
          continue;
        }
        const primary = candidate.trim().toLowerCase().split(/[-_]/)[0];
        const normalized = normalizeLang(primary);
        if (normalized) {
          return normalized;
        }
      }
    } catch (_err) {
      // Ignore navigator access errors
    }
    return null;
  }

  function persistLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (_err) {
      // Ignore storage errors (e.g., private browsing restrictions)
    }
  }

  const initialUrlLang = readUrlLang();
  let currentLang = initialUrlLang || readStoredLang() || readBrowserLang() || DEFAULT_LANG;
  if (initialUrlLang) {
    persistLang(initialUrlLang);
  }

  function t(key, params) {
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS[DEFAULT_LANG];
    let text = Object.prototype.hasOwnProperty.call(dict, key)
      ? dict[key]
      : TRANSLATIONS[DEFAULT_LANG][key];

    if (typeof text !== 'string') {
      return '';
    }

    if (params && typeof params === 'object') {
      Object.keys(params).forEach((paramKey) => {
        text = text.replace(new RegExp(`\\{${paramKey}\\}`, 'g'), String(params[paramKey]));
      });
    }
    return text;
  }

  function applyPageMeta() {
    const page = (document.body && document.body.dataset.page) || 'home';
    const titleKey = `meta.${page}.title`;
    const descKey = `meta.${page}.description`;

    const titleText = t(titleKey);
    const descText = t(descKey);

    if (titleText) {
      document.title = titleText;
      const ogTitle = document.querySelector('meta[property="og:title"]');
      if (ogTitle) {
        ogTitle.setAttribute('content', titleText);
      }
    }

    if (descText) {
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', descText);
      }
      const ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc) {
        ogDesc.setAttribute('content', descText);
      }
    }
  }

  function applyTranslations() {
    document.documentElement.lang = currentLang;
    applyPageMeta();

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const val = t(el.dataset.i18n);
      if (val) {
        el.textContent = val;
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const val = t(el.dataset.i18nHtml);
      if (val) {
        el.innerHTML = val;
      }
    });

    document.querySelectorAll('[data-i18n-aria-label]').forEach((el) => {
      const val = t(el.dataset.i18nAriaLabel);
      if (val) {
        el.setAttribute('aria-label', val);
      }
    });

    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      const isActive = btn.dataset.langBtn === currentLang;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });
  }

  function setLang(lang, options = {}) {
    const next = normalizeLang(lang);
    if (!next) {
      return false;
    }

    const { save = true, syncUrl = true } = options;
    currentLang = next;

    if (save) {
      persistLang(next);
    }

    if (syncUrl) {
      try {
        const url = new URL(window.location.href);
        if (url.searchParams.has('lang')) {
          url.searchParams.set('lang', next);
          window.history.replaceState(null, '', url.toString());
        }
      } catch (_err) {
        // Ignore URL API failures
      }
    }

    applyTranslations();
    window.dispatchEvent(new CustomEvent('audiotimer:langchange', { detail: { lang: currentLang } }));
    return true;
  }

  function bindSwitcherButtons() {
    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setLang(btn.dataset.langBtn);
      });
    });
  }

  function init() {
    bindSwitcherButtons();
    applyTranslations();
    window.dispatchEvent(new CustomEvent('audiotimer:langchange', { detail: { lang: currentLang } }));
  }

  window.AudioTimerI18n = {
    DEFAULT_LANG,
    STORAGE_KEY,
    TRANSLATIONS,
    getSupportedLanguages: () => Object.keys(TRANSLATIONS),
    getLang: () => currentLang,
    t,
    setLang,
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
