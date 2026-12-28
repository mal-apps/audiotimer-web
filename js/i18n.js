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
      'meta.home.title': 'Audio Timer — Train Without Looking at Your Screen',
      'meta.home.description':
        'Audio Timer is your minimalist Android workout timer with crisp TTS voice cues, precision beeps, haptics, and music ducking — 100% offline, no account, and no tracking.',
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
      'nav.privacy': 'Privacy',
      'nav.imprint': 'Imprint',
      'footer.meta': '© 2026 Michael Algermissen · Offline-First Workout Timer for Android',
      'footer.trademark': 'Google Play and the Google Play logo are trademarks of Google LLC.',

      // Hero section
      'hero.badge': 'Voice-Guided Precision',
      'hero.tagline': '“Train Without Looking at Your Screen”',
      'hero.subtitle':
        'Clear text-to-speech voice cues, crisp single beeps in two lengths, and tactile haptics guide you through every set and interval — complete with automatic music ducking and reliable locked-screen operation.',
      'hero.ctaPrimary': 'Coming Soon on Google Play',
      'store.comingSoon': 'Coming soon to Google Play',
      'hero.ctaSecondary': 'Explore Timer Modes',
      'hero.ctaToast':
        '<strong>Coming soon:</strong> Audio Timer will be available on the Google Play Store for Android shortly.',
      'hero.trustAria': 'Privacy and app highlights',
      'hero.trustOffline': '100% Offline',
      'hero.trustNoTracking': 'No Account · No Tracking',
      'hero.trustDucking': 'Music Ducking',

      // Interactive live timer widget
      'widget.aria': 'Interactive Audio Timer live preview',
      'widget.title': 'Tabata · Live Demo',
      'widget.subtitle': '20s Work · 10s Rest · 8 Rounds',
      'widget.phaseGroupAria': 'Switch workout phase',
      'widget.phaseWorkBtn': 'Work · NeonLime',
      'widget.phaseRestBtn': 'Rest · RestCyan',
      'widget.labelWork': 'WORK · Round {round} / {total}',
      'widget.labelRest': 'REST · Round {round} / {total}',
      'widget.labelPaused': 'PAUSED · Round {round} / {total}',
      'widget.totalLine': '{elapsed} / {total} total',
      'widget.btnPause': 'Pause',
      'widget.btnResume': 'Resume',
      'widget.btnSignal': 'Demo Cue',
      'widget.btnReset': 'Reset',
      'widget.btnResetAria': 'Reset current phase',
      'widget.hint':
        'Click <strong>Work / Rest</strong> or <strong>Demo Cue</strong> to preview sound &amp; color states.',
      'widget.cueVoiceFormat': 'Voice: “{phrase}”',
      'widget.soundOff': 'Audio OFF',
      'widget.soundOn': 'Audio ON',
      'widget.soundToggleAriaOff': 'Enable demo audio and voice cues',
      'widget.soundToggleAriaOn': 'Mute demo audio and voice cues',
      'widget.cueSoundOn': 'Audio enabled — beeps & voice cues active.',
      'widget.cueMuted': 'Audio muted.',
      'widget.cueRunning': 'Timer running — voice cues active.',
      'widget.cuePaused': 'Timer paused.',
      'widget.cueSignalShort': 'Tick · “{phrase}”',
      'widget.cueSignalLong': 'Signal · “{phrase}”',
      'widget.cueResetWork': 'WORK interval reset (20s).',
      'widget.cueResetRest': 'REST pause reset (10s).',
      'widget.coach.go': "Let's go! Full power!",
      'widget.coach.halfway': 'Halfway there! Keep pushing!',
      'widget.coach.finalRound': 'Final round! Give it everything!',
      'widget.coach.work1': "Round {round}! Let's go! Full power!",
      'widget.coach.work2': 'Round {round}! Stay explosive!',
      'widget.coach.work3': 'Round {round}! Keep the tempo high!',
      'widget.coach.work4': 'Round {round}! Max effort, no holding back!',
      'widget.coach.work5': "Round {round}! You've got this, push hard!",
      'widget.coach.rest1': 'Rest! Catch your breath, next round coming up.',
      'widget.coach.rest2': 'Rest! Shake it out and recover fast!',
      'widget.coach.rest3': 'Rest! Deep breaths, get ready to fire!',

      // Timer modes section
      'modes.kicker': 'Timer Modes',
      'modes.heading': 'Five precision modes for every workout',
      'modes.lead':
        'From classic set rest timers at the rack and 10ms stopwatch splits to EMOM, Tabata, and freely configurable Custom Intervals — every mode uses granular audio and haptic cues.',
      'modes.countdown.badge': 'Free',
      'modes.countdown.title': 'Countdown',
      'modes.countdown.desc':
        'Second-accurate durations up to 99 hours (HH:MM:SS), configurable start delay, zone intervals, and a per-channel milestone matrix for every minute and the final 10 seconds.',
      'modes.countdown.tag1': 'Strength & Rest Timers',
      'modes.countdown.tag2': 'Start Delay',
      'modes.countdown.tag3': 'Presets',
      'modes.stopwatch.badge': 'Free',
      'modes.stopwatch.title': 'Stopwatch',
      'modes.stopwatch.desc':
        '10ms precision with automatic Best and Slowest lap highlights, optional start delay, plus regular interval and full-minute audio cues while counting up.',
      'modes.stopwatch.tag1': 'Calisthenics & Holds',
      'modes.stopwatch.tag2': '10ms Lap Splits',
      'modes.stopwatch.tag3': 'Lap Cues',
      'modes.emom.badge': 'PRO',
      'modes.emom.title': 'EMOM',
      'modes.emom.desc':
        '“Every Minute on the Minute” with flexible round intervals, 10s spoken intro, halfway and final countdown alerts, plus optional automatic next-track music skip.',
      'modes.emom.tag1': 'Kettlebell Complexes',
      'modes.emom.tag2': 'Round Cues',
      'modes.emom.tag3': 'Music Skip',
      'modes.tabata.badge': 'PRO',
      'modes.tabata.title': 'Tabata',
      'modes.tabata.desc':
        'High-intensity Work &amp; Rest intervals including multi-Tabata sets with set breaks. Visually distinct in <strong>NeonLime</strong> (Work) and <strong>RestCyan</strong> (Rest).',
      'modes.tabata.tag1': 'HIIT & Conditioning',
      'modes.tabata.tag2': 'Multi-Tabata Sets',
      'modes.tabata.tag3': 'Work / Rest Cues',
      'modes.custom.badge': 'PRO',
      'modes.custom.title': 'Custom Intervals',
      'modes.custom.desc':
        'Combine custom phases, circuits, and flexible rest periods — with custom step labels, per-block voice prompts, and reusable workout templates.',
      'modes.custom.tag1': 'Custom Phases',
      'modes.custom.tag2': 'Circuits & Rest',
      'modes.custom.tag3': 'Templates',

      // Features section
      'features.kicker': 'Built for Focus',
      'features.heading': 'Engineered for Maximum Concentration',
      'features.lead':
        'No bloated fitness social feed, no distracting clutter — just exact cues delivered at the exact second.',
      'features.tts.title': 'TTS Voice Cues & Music Ducking',
      'features.tts.desc':
        'Crisp text-to-speech coaching cues (including Energetic Voice Mode) gently duck background music in Spotify, Amazon Music, or Deezer and restore volume seamlessly afterward.',
      'features.signals.title': 'Crisp Beep & Haptic Signals',
      'features.signals.desc':
        'Single precision beeps in two lengths — a short countdown tick for the final seconds and a longer signal beep for phase switches, start, and finish — freely combinable with voice prompts and tactile vibration per channel.',
      'features.background.title': 'Reliable Locked-Screen Operation',
      'features.background.desc':
        'Powered by a native Android Foreground Service, timers, live notifications, and audio cues stay rock-solid even when your phone is locked or in your pocket.',
      'features.privacy.title': '100% Offline & Privacy-First',
      'features.privacy.desc':
        'No account, no cloud lock-in, no tracking, and no third-party data sharing. Every preset and preference stays strictly local on your device.',

      // Bottom CTA banner
      'cta.title': 'Ready for focused workouts without watching the clock?',
      'cta.text':
        'Train with clean audio timing, zero distractions, and complete control over your data.',
      'cta.primary': 'Coming Soon on Google Play',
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
      'meta.home.title': 'Audio Timer — Trainieren ohne aufs Display zu schauen',
      'meta.home.description':
        'Audio Timer ist dein minimalistischer Workout-Timer für Android mit präzisen TTS-Sprachansagen, Beeps, Haptik und Musik-Ducking — 100 % offline, ohne Konto und ohne Tracking.',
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
      'nav.privacy': 'Datenschutz',
      'nav.imprint': 'Impressum',
      'footer.meta': '© 2026 Michael Algermissen · Offline-First Workout Timer für Android',
      'footer.trademark': 'Google Play und das Google Play-Logo sind Marken von Google LLC.',

      // Hero section
      'hero.badge': 'Sprachgeführte Präzision',
      'hero.tagline': '„Trainieren ohne aufs Display zu schauen“',
      'hero.subtitle':
        'Klare Text-to-Speech-Sprachansagen, präzise Einzel-Beeps in zwei Längen und gezielte Haptik führen dich punktgenau durch jedes Satz- und Intervalltraining — inklusive automatischem Musik-Ducking und zuverlässigem Betrieb bei gesperrtem Bildschirm.',
      'hero.ctaPrimary': 'Bald bei Google Play',
      'store.comingSoon': 'Bald im Google Play Store verfügbar',
      'hero.ctaSecondary': 'Timer-Modi entdecken',
      'hero.ctaToast':
        '<strong>Bald verfügbar:</strong> Audio Timer erscheint in Kürze im Google Play Store für Android.',
      'hero.trustAria': 'Datenschutz- und App-Highlights',
      'hero.trustOffline': '100 % Offline',
      'hero.trustNoTracking': 'Kein Konto · Kein Tracking',
      'hero.trustDucking': 'Musik-Ducking',

      // Interactive live timer widget
      'widget.aria': 'Interaktive Live-Vorschau des Audio Timer',
      'widget.title': 'Tabata · Live-Demo',
      'widget.subtitle': '20s Work · 10s Rest · 8 Runden',
      'widget.phaseGroupAria': 'Trainingsphase umschalten',
      'widget.phaseWorkBtn': 'Work · NeonLime',
      'widget.phaseRestBtn': 'Rest · RestCyan',
      'widget.labelWork': 'WORK · Runde {round} / {total}',
      'widget.labelRest': 'REST · Runde {round} / {total}',
      'widget.labelPaused': 'PAUSIERT · Runde {round} / {total}',
      'widget.totalLine': '{elapsed} / {total} gesamt',
      'widget.btnPause': 'Pause',
      'widget.btnResume': 'Fortsetzen',
      'widget.btnSignal': 'Signal-Demo',
      'widget.btnReset': 'Reset',
      'widget.btnResetAria': 'Aktuelle Phase zurücksetzen',
      'widget.hint':
        'Klicke auf <strong>Work / Rest</strong> oder <strong>Signal-Demo</strong> für Audio- &amp; Farbwechsel.',
      'widget.cueVoiceFormat': 'Ansage: „{phrase}“',
      'widget.soundOff': 'Audio OFF',
      'widget.soundOn': 'Audio ON',
      'widget.soundToggleAriaOff': 'Demo-Ton und Sprachansagen einschalten',
      'widget.soundToggleAriaOn': 'Demo-Ton und Sprachansagen stummschalten',
      'widget.cueSoundOn': 'Ton aktiviert — Beeps & Sprachansagen aktiv.',
      'widget.cueMuted': 'Ton stummgeschaltet.',
      'widget.cueRunning': 'Timer läuft — Sprachansagen aktiv.',
      'widget.cuePaused': 'Timer pausiert.',
      'widget.cueSignalShort': 'Tick · „{phrase}“',
      'widget.cueSignalLong': 'Signal · „{phrase}“',
      'widget.cueResetWork': 'WORK-Intervall zurückgesetzt (20s).',
      'widget.cueResetRest': 'REST-Pause zurückgesetzt (10s).',
      'widget.coach.go': "Los geht's! Volle Power!",
      'widget.coach.halfway': 'Halbzeit! Bleib dran, starkes Tempo!',
      'widget.coach.finalRound': 'Letzte Runde! Alles rausholen!',
      'widget.coach.work1': "Runde {round}! Los geht's! Volle Power!",
      'widget.coach.work2': 'Runde {round}! Bleib explosiv!',
      'widget.coach.work3': 'Runde {round}! Starkes Tempo, weiter so!',
      'widget.coach.work4': 'Runde {round}! Maximale Power, gib alles!',
      'widget.coach.work5': 'Runde {round}! Du schaffst das, bleib dran!',
      'widget.coach.rest1': "Pause! Kurz durchatmen, gleich geht's weiter.",
      'widget.coach.rest2': 'Pause! Kurz ausschütteln und schnell erholen!',
      'widget.coach.rest3': 'Pause! Tief durchatmen, gleich wieder Vollgas!',

      // Timer modes section
      'modes.kicker': 'Timer-Modi',
      'modes.heading': 'Fünf präzise Modi für jedes Training',
      'modes.lead':
        'Von klassischen Satzpausen am Rack über 10-ms-Stoppuhr-Splits bis hin zu EMOM, Tabata und frei konfigurierbaren Custom Intervals — jeder Modus nutzt granulare Audio- und Haptik-Signale.',
      'modes.countdown.badge': 'Free',
      'modes.countdown.title': 'Countdown',
      'modes.countdown.desc':
        'Sekundengenaue Dauer bis zu 99 Stunden (HH:MM:SS), konfigurierbares Start-Delay, Zonen-Intervalle und separate Meilenstein-Matrix für jede Minute und die letzten 10 Sekunden.',
      'modes.countdown.tag1': 'Krafttraining & Satzpausen',
      'modes.countdown.tag2': 'Start-Delay',
      'modes.countdown.tag3': 'Presets',
      'modes.stopwatch.badge': 'Free',
      'modes.stopwatch.title': 'Stopwatch',
      'modes.stopwatch.desc':
        '10-ms-Präzision mit automatischer Best- und Slowest-Lap-Markierung, optionalem Start-Delay sowie regulären Intervall- und Minutensignalen beim Vorwärtslaufen.',
      'modes.stopwatch.tag1': 'Calisthenics & Holds',
      'modes.stopwatch.tag2': '10 ms Rundenzeiten',
      'modes.stopwatch.tag3': 'Lap-Cues',
      'modes.emom.badge': 'PRO',
      'modes.emom.title': 'EMOM',
      'modes.emom.desc':
        '„Every Minute on the Minute“ mit flexiblem Rundenintervall, 10s-Intro-Ansage, Halbzeit- und Final-Countdown sowie optionalem Auto-Track-Skip pro neuer Runde.',
      'modes.emom.tag1': 'Kettlebell-Komplexe',
      'modes.emom.tag2': 'Runden-Ansagen',
      'modes.emom.tag3': 'Music Skip',
      'modes.tabata.badge': 'PRO',
      'modes.tabata.title': 'Tabata',
      'modes.tabata.desc':
        'Hochintensive Work- &amp; Rest-Intervalle inklusive Multi-Tabata-Sätzen mit Set-Pausen. Visuell klar getrennt in <strong>NeonLime</strong> (Work) und <strong>RestCyan</strong> (Rest).',
      'modes.tabata.tag1': 'HIIT & Conditioning',
      'modes.tabata.tag2': 'Multi-Tabata Sets',
      'modes.tabata.tag3': 'Work / Rest Cues',
      'modes.custom.badge': 'PRO',
      'modes.custom.title': 'Custom Intervals',
      'modes.custom.desc':
        'Eigene Phasen, Zirkel und flexible Pausen frei kombinieren — mit individuellen Namen, eigenen Sprachansagen pro Block und wiederverwendbaren Workout-Templates.',
      'modes.custom.tag1': 'Eigene Phasen',
      'modes.custom.tag2': 'Zirkel & Pausen',
      'modes.custom.tag3': 'Templates',

      // Features section
      'features.kicker': 'Built for Focus',
      'features.heading': 'Entwickelt für maximale Konzentration',
      'features.lead':
        'Kein überladenes Fitness-Social-Network, keine ablenkenden Animationen — nur präzise Signale genau im richtigen Moment.',
      'features.tts.title': 'TTS-Sprachansagen & Musik-Ducking',
      'features.tts.desc':
        'Präzise Text-to-Speech-Ansagen (inklusive Energetic Coaching Voice) senken laufende Musik in Spotify, Amazon Music oder Deezer automatisch kurz ab — und heben sie danach sauber wieder an.',
      'features.signals.title': 'Präzise Beep- & Haptik-Signale',
      'features.signals.desc':
        'Einzelne, präzise Beeps in zwei Längen — ein kurzer Countdown-Tick für die letzten Sekunden und ein längerer Signal-Beep für Phasenwechsel, Start und Ziel — pro Kanal frei kombinierbar mit Sprachansagen und fühlbarer Vibration.',
      'features.background.title': 'Hintergrundbetrieb bei gesperrtem Display',
      'features.background.desc':
        'Dank echtem Android Foreground Service laufen Timer, Benachrichtigung und Audio-Cues absolut zuverlässig weiter, auch wenn das Smartphone in der Tasche steckt oder gesperrt ist.',
      'features.privacy.title': '100 % Offline & Privatsphäre',
      'features.privacy.desc':
        'Kein Account, kein Cloud-Zwang, kein Tracking und keine Weitergabe personenbezogener Daten. Alle Timer-Einstellungen bleiben ausschließlich lokal auf deinem Gerät.',

      // Bottom CTA banner
      'cta.title': 'Bereit für fokussierte Workouts ohne Display-Blick?',
      'cta.text':
        'Starte dein Training mit sauberem Audio-Timing, null Ablenkung und voller Datenkontrolle.',
      'cta.primary': 'Bald bei Google Play',
      'cta.secondary': 'Datenschutz ansehen',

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
