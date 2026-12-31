(() => {
  const quests = Array.isArray(window.QUEST_DATA) ? window.QUEST_DATA : [];
  if (!quests.length) return;

  // Featured Development Systems & WIP Games shared from data/dev-projects.js
  // Order cleanly: Developed Systems (CIVIX, ClinicDesk) first, then In-Development Games (Ashbourne Manor, Dig for Animals)
  const rawDevProjects = Array.isArray(window.DEV_PROJECTS) ? window.DEV_PROJECTS : [];
  const devBuilds = [
    ...rawDevProjects.filter(p => p.featuredInTrain && p.status === 'developed'),
    ...rawDevProjects.filter(p => p.featuredInTrain && p.status !== 'developed')
  ];

  const svg = document.getElementById('rail-map');
  const route = document.getElementById('rail-route');
  const landmarkLayer = document.getElementById('landmark-layer');
  const trainSprite = document.getElementById('train-sprite');
  const trainLoco = document.getElementById('train-loco');
  const trainLocoFlip = document.getElementById('train-loco-flip');
  const trainCar1 = document.getElementById('train-car-1');
  const trainCar1Flip = document.getElementById('train-car-1-flip');
  const trainCar2 = document.getElementById('train-car-2');
  const trainCar2Flip = document.getElementById('train-car-2-flip');
  const trainCoupler1 = document.getElementById('train-coupler-1');
  const trainCoupler2 = document.getElementById('train-coupler-2');
  const arrivalBurst = document.getElementById('arrival-burst');
  const mapStage = document.querySelector('.map-stage');
  const expressBanner = document.getElementById('express-banner');
  const expressRouteText = document.getElementById('express-route-text');
  const expressProgressFill = document.getElementById('express-progress-fill');
  const expressSkipBtn = document.getElementById('express-skip-btn');
  const chapterStamp = document.getElementById('chapter-stamp');
  const chapterStampKicker = document.getElementById('chapter-stamp-kicker');
  const chapterStampTitle = document.getElementById('chapter-stamp-title');
  const workspace = document.getElementById('rail-workspace');

  // Header & Map HUD Elements
  const exploredCountEl = document.getElementById('explored-count');
  const exploredBarEl = document.getElementById('explored-bar');
  const mapStatusText = document.getElementById('map-status-text');
  const semTabs = Array.from(document.querySelectorAll('.sem-tab'));
  const toggleLabelsBtn = document.getElementById('toggle-labels');
  const randomQuestBtn = document.getElementById('random-quest-btn');
  const brandResetBtn = document.getElementById('brand-reset');

  // Slide-in Quest Preview Elements
  const previewPanel = document.getElementById('activity-preview');
  const previewCloseBtn = document.getElementById('preview-close');
  const previewMedia = document.getElementById('preview-media');
  const previewStopChip = document.getElementById('preview-stop-chip');
  const previewBadgeRibbon = document.getElementById('preview-badge-ribbon');
  const previewTitle = document.getElementById('preview-title');
  const previewMeta = document.getElementById('preview-meta');
  const previewLandmark = document.getElementById('preview-landmark');
  const previewSummary = document.getElementById('preview-summary');
  const previewCounter = document.getElementById('preview-counter');
  const viewQuestBtn = document.getElementById('view-quest-btn');
  const prevStopBtn = document.getElementById('previous-stop');
  const nextStopBtn = document.getElementById('next-stop');

  // Full Quest Detail Modal Elements
  const questModal = document.getElementById('quest-modal');
  const qmCloseBtn = document.getElementById('qm-close');
  const qmBackMapBtn = document.getElementById('qm-back-map');
  const qmStop = document.getElementById('qm-stop');
  const qmMeta = document.getElementById('qm-meta');
  const qmLandmark = document.getElementById('qm-landmark');
  const qmMedia = document.getElementById('qm-media');
  const qmCourse = document.getElementById('qm-course');
  const qmTitle = document.getElementById('qm-title');
  const qmProgressWrap = document.getElementById('qm-progress-wrap');
  const qmProgressLabel = document.getElementById('qm-progress-label');
  const qmProgressFill = document.getElementById('qm-progress-fill');
  const qmDescription = document.getElementById('qm-description');
  const qmTags = document.getElementById('qm-tags');
  const qmExternalLink = document.getElementById('qm-external-link');
  const qmExternalLabel = document.getElementById('qm-external-label');
  const qmRepoLink = document.getElementById('qm-repo-link');
  const qmRepoLabel = document.getElementById('qm-repo-label');
  const qmBackLabel = document.getElementById('qm-back-label');
  const qmCounter = document.getElementById('qm-counter');
  const qmPrevBtn = document.getElementById('qm-prev');
  const qmNextBtn = document.getElementById('qm-next');
  const qmPrevLabel = document.getElementById('qm-prev-label');
  const qmNextLabel = document.getElementById('qm-next-label');

  // Dev Lab Express Depot Modal Elements
  const openDevlabBtn = document.getElementById('open-devlab-btn');
  const hudDevlabBtn = document.getElementById('hud-devlab-btn');
  const devlabModal = document.getElementById('devlab-modal');
  const devlabCloseBtn = document.getElementById('devlab-close');
  const devlabSections = document.getElementById('devlab-sections');

  // Character Select Profile Modal Elements
  const profileTrigger = document.getElementById('profile-trigger');
  const profileModal = document.getElementById('profile-modal');
  const profileCloseX = document.getElementById('profile-close-x');
  const profileBackBtn = document.getElementById('profile-back-btn');
  const profileStartBtn = document.getElementById('profile-start-btn');
  const profileReplayIntroBtn = document.getElementById('profile-replay-intro');
  const copyToast = document.getElementById('copy-toast');
  const modeButtons = Array.from(document.querySelectorAll('[data-mode-btn]'));
  const portraitViews = Array.from(document.querySelectorAll('[data-portrait]'));

  // 4-Act Opening Cutscene Elements
  const introOverlay = document.getElementById('intro-overlay');
  const introStageLoad = document.getElementById('intro-stage-load');
  const introStageDialogue = document.getElementById('intro-stage-dialogue');
  const introStageDepart = document.getElementById('intro-stage-depart');
  const introRailFill = document.getElementById('intro-rail-fill');
  const introMiniTrain = document.getElementById('intro-mini-train');
  const introLoadCaption = document.getElementById('intro-load-caption');
  const introDialogueBox = document.getElementById('intro-dialogue-box');
  const introDialogueText = document.getElementById('intro-dialogue-text');
  const introDialogueCaret = document.getElementById('intro-dialogue-caret');
  const introStepDots = Array.from(document.querySelectorAll('#intro-step-dots span'));
  const introNextLineBtn = document.getElementById('intro-next-line');
  const introBoardBtn = document.getElementById('intro-board-btn');
  const introOpenProfileBtn = document.getElementById('intro-open-profile');
  const introSkipBtn = document.getElementById('intro-skip-btn');
  const introSoundBtn = document.getElementById('intro-sound-btn');
  const introSoundIcon = document.getElementById('intro-sound-icon');
  const introSoundLabel = document.getElementById('intro-sound-label');
  const introRushTrain = document.getElementById('intro-rush-train');

  const svgNS = 'http://www.w3.org/2000/svg';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const routeLength = route.getTotalLength();

  // State
  const MAP_W = 1500;
  const MAP_H = 1000;
  let selectedIndex = -1;
  let modalMode = 'quest'; // 'quest' | 'dev'
  let selectedDevIndex = 0;
  let returnToDevLab = false;
  let activeFilter = 'all';
  let currentDistance = 0;
  let trainAnimFrame = 0;
  let idleCruiseFrame = 0;
  let isTrainTraveling = false;
  let isCutsceneActive = false;
  let activeArrivalCallback = null;
  let burstTimer = 0;
  const exploredSet = new Set();
  const landmarkNodes = [];

  // ========================================================================
  // 1. AUDIO / BGM CONTROLLER (Cozy Built-In Lo-Fi Main Theme + All 6 MP3s!)
  // ========================================================================
  const bgmAudio = document.getElementById('bgm-audio');
  const bgmToggle = document.getElementById('bgm-toggle');
  const bgmSelect = document.getElementById('bgm-select');
  const bgmVolume = document.getElementById('bgm-volume');
  let bgmEnabled = false;
  let lofiEngine = null;

  // Built-in Cozy Lo-Fi / Animal Crossing-inspired Rhodes + Kalimba + Soft Beat Engine
  function createLofiBgmEngine() {
    let ctx = null;
    let masterGain = null;
    let timerId = 0;
    let running = false;
    let stepIdx = 0;
    let noiseBuf = null;
    let targetVol = bgmVolume ? Number(bgmVolume.value) : 0.25;

    // Warm 4-bar -> 8-bar Chill City-Pop / Cozy Town Chord Progression (Fmaj7 -> Em7 -> Dm9 -> Cmaj9)
    // Frequencies in Hz
    const chords = [
      [174.61, 220.0, 261.63, 329.63], // Bar 0: Fmaj7 (F3 A3 C4 E4)
      [164.81, 196.0, 246.94, 293.66], // Bar 1: Em7   (E3 G3 B3 D4)
      [146.83, 174.61, 220.0, 261.63, 329.63], // Bar 2: Dm9 (D3 F3 A3 C4 E4)
      [130.81, 196.0, 246.94, 293.66, 329.63], // Bar 3: Cmaj9 (C3 G3 B3 D4 E4)
      [174.61, 220.0, 261.63, 329.63], // Bar 4: Fmaj7
      [196.0, 246.94, 293.66, 349.23], // Bar 5: G7sus/G7 (G3 B3 D4 F4)
      [164.81, 196.0, 246.94, 329.63], // Bar 6: Em7
      [220.0, 261.63, 329.63, 392.0]   // Bar 7: Am7   (A3 C4 E4 G4)
    ];

    const bassRoots = [87.31, 82.41, 73.42, 65.41, 87.31, 98.0, 82.41, 110.0];

    // Gentle airy kalimba/music-box melody (16th-note grid per bar, 8 steps/bar = 64 steps total)
    const melody = [
      // Bar 0 (Fmaj7)
      523.25, 0, 659.25, 0, 587.33, 523.25, 0, 440.0,
      // Bar 1 (Em7)
      493.88, 0, 587.33, 0, 659.25, 0, 587.33, 0,
      // Bar 2 (Dm9)
      523.25, 0, 440.0, 523.25, 587.33, 0, 659.25, 0,
      // Bar 3 (Cmaj9)
      659.25, 0, 587.33, 523.25, 493.88, 0, 0, 0,
      // Bar 4 (Fmaj7)
      659.25, 0, 783.99, 0, 659.25, 587.33, 0, 523.25,
      // Bar 5 (G7)
      587.33, 0, 659.25, 0, 587.33, 0, 493.88, 0,
      // Bar 6 (Em7)
      523.25, 0, 587.33, 659.25, 493.88, 0, 440.0, 0,
      // Bar 7 (Am7)
      440.0, 0, 523.25, 0, 392.0, 0, 0, 0
    ];

    function initCtx() {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      if (!ctx) {
        ctx = new AudioCtx();
        masterGain = ctx.createGain();
        // Warm overall lo-fi lowpass filter for cozy analog vibe
        const warmFilter = ctx.createBiquadFilter();
        warmFilter.type = 'lowpass';
        warmFilter.frequency.value = 2600;
        masterGain.gain.value = Math.min(0.65, targetVol * 1.45);
        masterGain.connect(warmFilter);
        warmFilter.connect(ctx.destination);

        const bufLen = Math.floor(ctx.sampleRate * 0.12);
        noiseBuf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
        const ch = noiseBuf.getChannelData(0);
        for (let i = 0; i < bufLen; i++) ch[i] = Math.random() * 2 - 1;
      }
      return true;
    }

    function playRhodesChord(notes, time, dur) {
      notes.forEach((freq, i) => {
        const strum = i * 0.022; // Gentle human-played chord roll
        const t = time + strum;
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        osc1.type = 'sine';
        osc2.type = 'triangle';
        osc1.frequency.setValueAtTime(freq, t);
        osc2.frequency.setValueAtTime(freq * 2, t);

        const g1 = ctx.createGain();
        const g2 = ctx.createGain();
        g1.gain.setValueAtTime(0.0001, t);
        g1.gain.linearRampToValueAtTime(0.095, t + 0.035);
        g1.gain.exponentialRampToValueAtTime(0.0001, t + dur);

        g2.gain.setValueAtTime(0.0001, t);
        g2.gain.linearRampToValueAtTime(0.022, t + 0.02);
        g2.gain.exponentialRampToValueAtTime(0.0001, t + Math.min(0.55, dur * 0.45));

        osc1.connect(g1);
        osc2.connect(g2);
        g1.connect(masterGain);
        g2.connect(masterGain);

        osc1.start(t);
        osc2.start(t);
        osc1.stop(t + dur + 0.05);
        osc2.stop(t + dur + 0.05);
      });
    }

    function playBass(freq, time, dur) {
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, time);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, time);
      g.gain.linearRampToValueAtTime(0.16, time + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, time + dur);
      osc.connect(g);
      g.connect(masterGain);
      osc.start(time);
      osc.stop(time + dur + 0.04);
    }

    function playKalimba(freq, time) {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, time);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, time);
      g.gain.linearRampToValueAtTime(0.068, time + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, time + 0.52);
      osc.connect(g);
      g.connect(masterGain);
      osc.start(time);
      osc.stop(time + 0.56);
    }

    function playSoftKick(time) {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(118, time);
      osc.frequency.exponentialRampToValueAtTime(44, time + 0.11);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.22, time);
      g.gain.exponentialRampToValueAtTime(0.0001, time + 0.14);
      osc.connect(g);
      g.connect(masterGain);
      osc.start(time);
      osc.stop(time + 0.16);
    }

    function playSoftRim(time) {
      if (!noiseBuf) return;
      const src = ctx.createBufferSource();
      src.buffer = noiseBuf;
      const filt = ctx.createBiquadFilter();
      filt.type = 'bandpass';
      filt.frequency.value = 1750;
      filt.Q.value = 1.6;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.065, time);
      g.gain.exponentialRampToValueAtTime(0.0001, time + 0.055);
      src.connect(filt);
      filt.connect(g);
      g.connect(masterGain);
      src.start(time);
      src.stop(time + 0.065);
    }

    function playShaker(time, accent = false) {
      if (!noiseBuf) return;
      const src = ctx.createBufferSource();
      src.buffer = noiseBuf;
      const filt = ctx.createBiquadFilter();
      filt.type = 'highpass';
      filt.frequency.value = 4800;
      const g = ctx.createGain();
      g.gain.setValueAtTime(accent ? 0.032 : 0.016, time);
      g.gain.exponentialRampToValueAtTime(0.0001, time + 0.04);
      src.connect(filt);
      filt.connect(g);
      g.connect(masterGain);
      src.start(time);
      src.stop(time + 0.05);
    }

    function tickStep() {
      if (!running || !ctx) return;
      const now = ctx.currentTime + 0.02;
      const bar = Math.floor(stepIdx / 8) % chords.length;
      const beatInBar = stepIdx % 8; // 8th-note steps per bar at ~84 BPM (~357ms/step)
      const isSwungOffbeat = beatInBar % 2 === 1;
      const t = now + (isSwungOffbeat ? 0.022 : 0);

      // Bar downbeat: lush Rhodes chord + deep bass
      if (beatInBar === 0) {
        playRhodesChord(chords[bar], t, 2.6);
        playBass(bassRoots[bar], t, 1.45);
        playSoftKick(t);
      } else if (beatInBar === 2) {
        playSoftRim(t);
      } else if (beatInBar === 3) {
        playSoftKick(t);
      } else if (beatInBar === 4) {
        // Gentle mid-bar chord re-touch & fifth bass bounce
        playRhodesChord(chords[bar], t, 1.35);
        playBass(bassRoots[bar] * 1.5, t, 0.9);
      } else if (beatInBar === 5) {
        playSoftKick(t);
      } else if (beatInBar === 6) {
        playSoftRim(t);
      }

      // Soft chill shaker groove on every 8th note
      playShaker(t, isSwungOffbeat);

      // Delicate kalimba melody note
      const melFreq = melody[stepIdx % melody.length];
      if (melFreq > 0) {
        playKalimba(melFreq, t);
      }

      stepIdx = (stepIdx + 1) % melody.length;
    }

    return {
      async start() {
        if (!initCtx()) return false;
        if (ctx.state === 'suspended') {
          await ctx.resume();
        }
        if (running) return true;
        running = true;
        tickStep();
        timerId = window.setInterval(tickStep, 357); // Cozy 84 BPM chill groove
        return true;
      },
      pause() {
        running = false;
        if (timerId) {
          clearInterval(timerId);
          timerId = 0;
        }
      },
      setVolume(v) {
        targetVol = v;
        if (masterGain && ctx) {
          masterGain.gain.setTargetAtTime(Math.min(0.65, v * 1.45), ctx.currentTime, 0.04);
        }
      }
    };
  }

  lofiEngine = createLofiBgmEngine();

  function isLofiSelected() {
    return bgmSelect && bgmSelect.value === '__lofi__';
  }

  async function playActiveBgm() {
    if (isLofiSelected()) {
      bgmAudio.pause();
      return lofiEngine.start();
    }
    lofiEngine.pause();
    if (bgmAudio.getAttribute('src') !== bgmSelect.value) {
      bgmAudio.src = bgmSelect.value;
    }
    await bgmAudio.play();
    return true;
  }

  function pauseActiveBgm() {
    lofiEngine.pause();
    if (bgmAudio) bgmAudio.pause();
  }

  if (bgmAudio && bgmToggle && bgmSelect && bgmVolume) {
    bgmAudio.volume = Number(bgmVolume.value);
    lofiEngine.setVolume(Number(bgmVolume.value));

    bgmToggle.addEventListener('click', async () => {
      if (bgmEnabled) {
        pauseActiveBgm();
        bgmEnabled = false;
      } else {
        try {
          await playActiveBgm();
          bgmEnabled = true;
        } catch {
          bgmEnabled = false;
        }
      }
      bgmToggle.setAttribute('aria-pressed', String(bgmEnabled));
      bgmToggle.setAttribute('aria-label', bgmEnabled ? 'Pause background music' : 'Play background music');
    });

    bgmVolume.addEventListener('input', event => {
      const vol = Number(event.target.value);
      bgmAudio.volume = vol;
      lofiEngine.setVolume(vol);
    });

    bgmSelect.addEventListener('change', async () => {
      const wasPlaying = bgmEnabled;
      pauseActiveBgm();
      if (!isLofiSelected()) {
        bgmAudio.src = bgmSelect.value;
      }
      if (wasPlaying) {
        try {
          await playActiveBgm();
        } catch {
          bgmEnabled = false;
          bgmToggle.setAttribute('aria-pressed', 'false');
        }
      }
    });
  }

  function bindVideoAudioSync(videoEl) {
    if (!videoEl) return;
    videoEl.addEventListener('play', () => {
      if (bgmEnabled) pauseActiveBgm();
    });
    const resumeIfReady = () => {
      if (bgmEnabled) playActiveBgm().catch(() => {});
    };
    videoEl.addEventListener('pause', resumeIfReady);
    videoEl.addEventListener('ended', resumeIfReady);
  }

  // ========================================================================
  // 2. RAILWAY GEOMETRY (O(1) Pre-Sampled Lookup Table!) & ARTICULATED TRAIN
  // ========================================================================
  const TRACK_SAMPLES = 720;
  const trackX = new Float32Array(TRACK_SAMPLES);
  const trackY = new Float32Array(TRACK_SAMPLES);

  // Sample the SVG path ONCE on startup so every animation frame is O(1) pure math!
  for (let i = 0; i < TRACK_SAMPLES; i++) {
    const pt = route.getPointAtLength((routeLength * i) / TRACK_SAMPLES);
    trackX[i] = pt.x;
    trackY[i] = pt.y;
  }

  function wrapDistance(d) {
    return ((d % routeLength) + routeLength) % routeLength;
  }

  function pointAt(d) {
    const wrapped = wrapDistance(d);
    const f = (wrapped / routeLength) * TRACK_SAMPLES;
    const i0 = Math.floor(f) % TRACK_SAMPLES;
    const i1 = (i0 + 1) % TRACK_SAMPLES;
    const frac = f - Math.floor(f);
    return {
      x: trackX[i0] + (trackX[i1] - trackX[i0]) * frac,
      y: trackY[i0] + (trackY[i1] - trackY[i0]) * frac
    };
  }

  // Find the exact arc-length along #rail-route closest to a given (x, y) using our LUT
  function findNearestTrackDistance(targetX, targetY) {
    let bestIdx = 0;
    let bestDistSq = Infinity;
    for (let i = 0; i < TRACK_SAMPLES; i++) {
      const dx = trackX[i] - targetX;
      const dy = trackY[i] - targetY;
      const distSq = dx * dx + dy * dy;
      if (distSq < bestDistSq) {
        bestDistSq = distSq;
        bestIdx = i;
      }
    }
    return (routeLength * bestIdx) / TRACK_SAMPLES;
  }

  // Compute nearest track distance for each quest landmark
  quests.forEach(q => {
    q.trackDistance = findNearestTrackDistance(q.map.trackX, q.map.trackY);
  });

  function positionTrainCar(carGroup, flipGroup, distance, direction) {
    const pt = pointAt(distance);
    // Compute forward tangent along the train's travel direction
    const ahead = pointAt(distance + direction * 7);
    const behind = pointAt(distance - direction * 7);
    const dx = ahead.x - behind.x;
    const dy = ahead.y - behind.y;
    const angle = (Math.atan2(dy, dx) * 180) / Math.PI;

    // Keep each car upright when traveling right-to-left along the bottom track
    const goingLeft = Math.abs(angle) > 90;
    carGroup.setAttribute('transform', `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)}) rotate(${angle.toFixed(1)})`);
    flipGroup.setAttribute('transform', goingLeft ? 'scale(1 -1)' : 'scale(1 1)');
    return pt;
  }

  function placeTrain(distance, direction = 1) {
    // Articulated spacing along the spline: each carriage follows its own exact tangent on the rails!
    const carSpacing = 54;
    const ptLoco = positionTrainCar(trainLoco, trainLocoFlip, distance, direction);
    const ptCar1 = positionTrainCar(trainCar1, trainCar1Flip, distance - direction * carSpacing, direction);
    const ptCar2 = positionTrainCar(trainCar2, trainCar2Flip, distance - direction * carSpacing * 2, direction);

    if (trainCoupler1) {
      trainCoupler1.setAttribute('x1', ptLoco.x.toFixed(1));
      trainCoupler1.setAttribute('y1', ptLoco.y.toFixed(1));
      trainCoupler1.setAttribute('x2', ptCar1.x.toFixed(1));
      trainCoupler1.setAttribute('y2', ptCar1.y.toFixed(1));
    }
    if (trainCoupler2) {
      trainCoupler2.setAttribute('x1', ptCar1.x.toFixed(1));
      trainCoupler2.setAttribute('y1', ptCar1.y.toFixed(1));
      trainCoupler2.setAttribute('x2', ptCar2.x.toFixed(1));
      trainCoupler2.setAttribute('y2', ptCar2.y.toFixed(1));
    }
  }

  function stopIdleCruise() {
    if (idleCruiseFrame) {
      cancelAnimationFrame(idleCruiseFrame);
      idleCruiseFrame = 0;
    }
  }

  // Gentle scenic idle patrol when no preview is open (feels alive like Reference 2!)
  function startIdleCruise() {
    stopIdleCruise();
    if (reducedMotion.matches) return;
    let lastTime = performance.now();
    const speedPxPerSec = 58;

    function tick(now) {
      if (isTrainTraveling || !previewPanel.hidden) {
        idleCruiseFrame = 0;
        return;
      }
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      currentDistance = wrapDistance(currentDistance + speedPxPerSec * dt);
      placeTrain(currentDistance, 1);
      idleCruiseFrame = requestAnimationFrame(tick);
    }

    idleCruiseFrame = requestAnimationFrame(tick);
  }

  // ========================================================================
  // 2B. GPU-ACCELERATED CSS CAMERA & EXPRESS CUTSCENE ENGINE (Locked 60 FPS!)
  // ========================================================================
  // Never mutate SVG viewBox per frame (causes full CPU re-rasterization!).
  // Use GPU-composited translate3d + scale on #rail-map instead!
  function setCameraView(cx, cy, zoom) {
    const z = Math.max(1, zoom);
    if (z <= 1.001) {
      svg.style.transform = '';
      return;
    }
    const svgW = svg.clientWidth || MAP_W;
    const svgH = svg.clientHeight || MAP_H;
    const u = cx / MAP_W;
    const v = cy / MAP_H;
    const minTx = svgW * (1 - z);
    const minTy = svgH * (1 - z);
    const tx = Math.max(minTx, Math.min(0, svgW * 0.5 - u * svgW * z));
    const ty = Math.max(minTy, Math.min(0, svgH * 0.5 - v * svgH * z));
    svg.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${z.toFixed(4)})`;
  }

  function resetCamera() {
    svg.style.transform = '';
  }

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function triggerArrivalBurst(x, y) {
    if (!arrivalBurst || reducedMotion.matches) return;
    arrivalBurst.replaceChildren();
    clearTimeout(burstTimer);

    const g = createEl('g', { transform: `translate(${x} ${y})` });
    g.appendChild(createEl('circle', { class: 'burst-ring', cx: 0, cy: 0, r: 28 }));

    const colors = ['#ffe156', '#fff9c4', '#ff9f43', '#56e0c2'];
    const count = 8;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + 0.25;
      const dist = 54 + (i % 2) * 18;
      const tx = Math.cos(angle) * dist;
      const ty = Math.sin(angle) * dist;
      const star = createEl('path', {
        class: 'burst-spark',
        d: 'M0 -11 L3 -3 L11 0 L3 3 L0 11 L-3 3 L-11 0 L-3 -3 Z',
        fill: colors[i % colors.length],
        stroke: '#8a5614',
        'stroke-width': 1.5
      });
      star.style.setProperty('--tx', `${tx.toFixed(1)}px`);
      star.style.setProperty('--ty', `${ty.toFixed(1)}px`);
      g.appendChild(star);
    }

    arrivalBurst.appendChild(g);
    burstTimer = window.setTimeout(() => {
      arrivalBurst.replaceChildren();
    }, 760);
  }

  function clearCutsceneUI() {
    isCutsceneActive = false;
    if (mapStage) mapStage.classList.remove('is-cutscene-active');
    if (trainSprite) trainSprite.classList.remove('is-express');
    if (expressBanner) expressBanner.hidden = true;
    if (chapterStamp) chapterStamp.hidden = true;
    if (expressProgressFill) expressProgressFill.style.width = '0%';
    resetCamera();
  }

  function cancelActiveJourney() {
    if (trainAnimFrame) {
      cancelAnimationFrame(trainAnimFrame);
      trainAnimFrame = 0;
    }
    isTrainTraveling = false;
    activeArrivalCallback = null;
    clearCutsceneUI();
  }

  function skipActiveCutscene() {
    if (!activeArrivalCallback) return;
    const finish = activeArrivalCallback;
    activeArrivalCallback = null;
    if (trainAnimFrame) {
      cancelAnimationFrame(trainAnimFrame);
      trainAnimFrame = 0;
    }
    isTrainTraveling = false;
    clearCutsceneUI();
    finish();
  }

  function driveTrainJourney({
    targetDistance,
    fromQuest,
    toQuest,
    instant = false,
    onArrive
  }) {
    stopIdleCruise();
    cancelActiveJourney();

    let delta = targetDistance - currentDistance;
    if (delta > routeLength / 2) delta -= routeLength;
    if (delta < -routeLength / 2) delta += routeLength;

    const absDelta = Math.abs(delta);
    const dir = delta < 0 ? -1 : 1;
    const crossedSemester = Boolean(fromQuest && fromQuest.semester !== toQuest.semester);

    const finalize = () => {
      currentDistance = wrapDistance(targetDistance);
      placeTrain(currentDistance, dir);
      isTrainTraveling = false;
      clearCutsceneUI();
      if (onArrive) onArrive();
    };

    if (instant || reducedMotion.matches || absDelta < 10) {
      finalize();
      return;
    }

    // Smart Distance-Based Cutscene Decision:
    // Far jumps (>=20% of track loop) OR crossing Sem 1 <-> Sem 2 (>=11% loop) trigger Express Camera-Follow Cutscene!
    const useExpressCutscene =
      absDelta >= routeLength * 0.2 || (crossedSemester && absDelta >= routeLength * 0.11);

    isTrainTraveling = true;
    activeArrivalCallback = finalize;

    const startDist = currentDistance;
    const startTime = performance.now();
    const duration = useExpressCutscene
      ? Math.max(1950, Math.min(2850, (absDelta / routeLength) * 4600))
      : Math.max(460, Math.min(920, (absDelta / routeLength) * 2600));

    let camX = pointAt(startDist).x;
    let camY = pointAt(startDist).y;
    let midHornPlayed = false;

    // Blow the train horn when departing for the clicked quest!
    playTrainHorn(useExpressCutscene ? 'express' : 'depart');

    if (useExpressCutscene) {
      isCutsceneActive = true;
      // Temporarily close side preview so the Express Cutscene plays widescreen!
      previewPanel.hidden = true;
      workspace.classList.remove('is-preview-open');

      if (mapStage) mapStage.classList.add('is-cutscene-active');
      if (trainSprite) trainSprite.classList.add('is-express');

      const fromLabel = fromQuest ? fromQuest.title : 'Quest Line';
      if (expressRouteText) {
        expressRouteText.textContent = `${fromLabel} ➔ ${toQuest.title}`;
      }
      if (expressBanner) expressBanner.hidden = false;
      if (chapterStamp) {
        chapterStamp.hidden = true;
        chapterStamp.classList.toggle('is-sem-2', toQuest.semester === 2);
        if (chapterStampKicker) {
          chapterStampKicker.textContent = `ENTERING CHAPTER ${toQuest.semester}`;
        }
        if (chapterStampTitle) {
          chapterStampTitle.textContent = toQuest.semester === 2 ? 'SECOND SEMESTER' : 'FIRST SEMESTER';
        }
      }
    }

    function step(now) {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = easeInOutCubic(t);
      currentDistance = wrapDistance(startDist + delta * eased);
      placeTrain(currentDistance, dir);

      if (useExpressCutscene) {
        const locoPt = pointAt(currentDistance);
        // Smooth camera dolly follow
        camX += (locoPt.x - camX) * 0.16;
        camY += (locoPt.y - camY) * 0.16;

        const maxZoom = 1.56;
        let zoom = maxZoom;
        if (t < 0.22) {
          zoom = 1 + (maxZoom - 1) * easeInOutCubic(t / 0.22);
        } else if (t > 0.78) {
          zoom = 1 + (maxZoom - 1) * (1 - easeInOutCubic((t - 0.78) / 0.22));
        }
        setCameraView(camX, camY, zoom);

        if (expressProgressFill) {
          expressProgressFill.style.width = `${(t * 100).toFixed(1)}%`;
        }

        // Show Chapter Crossing Stamp during middle of cross-semester journeys
        if (crossedSemester && chapterStamp) {
          chapterStamp.hidden = !(t >= 0.32 && t <= 0.76);
        }

        // Play a cheerful mid-journey passing horn as the train races along the curve!
        if (!midHornPlayed && t >= 0.52) {
          midHornPlayed = true;
          playTrainHorn('passing');
        }
      }

      if (t < 1) {
        trainAnimFrame = requestAnimationFrame(step);
      } else {
        trainAnimFrame = 0;
        activeArrivalCallback = null;
        finalize();
      }
    }

    trainAnimFrame = requestAnimationFrame(step);
  }

  // ========================================================================
  // 3. BUILD 12 INTERACTIVE LANDMARK HOTSPOTS ON THE CUSTOM MAP
  // ========================================================================
  function createEl(tag, attrs = {}) {
    const el = document.createElementNS(svgNS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      el.setAttribute(k, String(v));
    }
    return el;
  }

  function buildLandmarks() {
    quests.forEach((quest, index) => {
      const { cx, cy, rx, ry, pinX, pinY } = quest.map;
      const g = createEl('g', {
        class: 'landmark-node',
        'data-index': index,
        'data-semester': quest.semester,
        role: 'button',
        tabindex: '0',
        'aria-pressed': 'false',
        'aria-label': `Stop ${quest.stop}: ${quest.title} (${quest.courseCode}, Semester ${quest.semester}) — ${quest.landmarkName}`
      });

      // Soft warm glow ellipse behind the landmark
      const aura = createEl('ellipse', {
        class: 'landmark-aura',
        cx,
        cy,
        rx: rx + 18,
        ry: ry + 16
      });

      // Generous invisible clickable hit area covering the full illustrated building
      const hit = createEl('ellipse', {
        class: 'landmark-hit',
        cx,
        cy,
        rx,
        ry
      });

      // Compact pulsing beacon marker anchored cleanly near the building peak
      const beacon = createEl('g', {
        class: 'landmark-beacon',
        transform: `translate(${pinX} ${pinY})`
      });

      const pulse = createEl('circle', { class: 'beacon-pulse', cx: 0, cy: 0, r: 17 });
      const badge = createEl('circle', { class: 'beacon-badge', cx: 0, cy: 0, r: 17 });
      const num = createEl('text', { class: 'beacon-num', x: 0, y: 0.5 });
      num.textContent = String(quest.stop);

      // Tiny golden star shown after quest has been explored
      const star = createEl('path', {
        class: 'explored-star',
        d: 'M13 -16 L15 -11 L20 -11 L16 -8 L17.5 -3 L13 -6 L8.5 -3 L10 -8 L6 -11 L11 -11 Z'
      });

      beacon.append(pulse, badge, num, star);

      // Glossy Red Teardrop Map Pin + Sunburst Sparks (Reference 2 selected state!)
      const selectedPinAnchor = createEl('g', {
        class: 'selected-pin-anchor',
        transform: `translate(${pinX} ${pinY + 12})`
      });

      const selectedPin = createEl('g', { class: 'selected-pin-group' });

      const pinBob = createEl('g', { class: 'selected-pin-bob', filter: 'url(#pin-shadow)' });

      // Yellow sunburst rays flanking the top of the red pin
      const rays = createEl('g', { stroke: '#ffd63a', 'stroke-width': 5, 'stroke-linecap': 'round' });
      rays.append(
        createEl('line', { x1: 30, y1: -56, x2: 45, y2: -68 }),
        createEl('line', { x1: 36, y1: -40, x2: 53, y2: -43 }),
        createEl('line', { x1: 28, y1: -24, x2: 42, y2: -18 }),
        createEl('line', { x1: -30, y1: -56, x2: -45, y2: -68 }),
        createEl('line', { x1: -36, y1: -40, x2: -53, y2: -43 })
      );

      const pinBody = createEl('path', {
        d: 'M0 0 C-10 -16 -28 -32 -28 -50 A28 28 0 1 1 28 -50 C28 -32 10 -16 0 0 Z',
        fill: 'url(#pin-red-grad)',
        stroke: '#fff9e6',
        'stroke-width': 5,
        'stroke-linejoin': 'round'
      });

      const pinHole = createEl('circle', {
        cx: 0,
        cy: -50,
        r: 11,
        fill: '#fffef4'
      });

      pinBob.append(rays, pinBody, pinHole);
      selectedPin.append(pinBob);
      selectedPinAnchor.append(selectedPin);

      // Floating Label Pill (hover / focus / "Names" mode / selected)
      const labelWidth = Math.max(122, quest.title.length * 9.5 + 26);
      const labelY = cy + ry - 8;
      const labelAnchor = createEl('g', {
        class: 'landmark-label-anchor',
        transform: `translate(${cx} ${Math.min(955, labelY)})`
      });

      const labelGroup = createEl('g', { class: 'landmark-label-group' });

      const labelBg = createEl('rect', {
        class: 'label-pill-bg',
        x: -labelWidth / 2,
        y: -15,
        width: labelWidth,
        height: 30,
        rx: 15,
        filter: 'url(#sign-shadow)'
      });

      const labelText = createEl('text', { class: 'label-pill-text', x: 0, y: 0.5 });
      labelText.textContent = quest.title;

      labelGroup.append(labelBg, labelText);
      labelAnchor.append(labelGroup);

      g.append(aura, hit, beacon, selectedPinAnchor, labelAnchor);

      g.addEventListener('click', () => selectQuest(index));
      g.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          selectQuest(index);
        }
      });

      landmarkLayer.appendChild(g);
      landmarkNodes.push(g);
    });
  }

  // ========================================================================
  // 4. QUEST SELECTION, PREVIEW DRAWER & EXPLORATION PROGRESS
  // ========================================================================
  function updateProgress() {
    const count = exploredSet.size;
    exploredCountEl.textContent = `${count} / ${quests.length}`;
    exploredBarEl.style.width = `${(count / quests.length) * 100}%`;
    if (typeof syncMobileProgress === "function") syncMobileProgress();
  }

  function renderPreviewPanel(quest) {
    previewMedia.replaceChildren();

    if (quest.mediaType === 'video') {
      const video = document.createElement('video');
      video.src = quest.mediaSrc;
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      video.autoplay = true;
      video.preload = 'metadata';
      video.setAttribute('aria-label', `${quest.title} video preview`);
      previewMedia.appendChild(video);

      const badge = document.createElement('span');
      badge.className = 'preview-video-pill';
      badge.innerHTML = '<i class="ri-play-circle-fill" aria-hidden="true"></i> VIDEO';
      previewMedia.appendChild(badge);
    } else {
      const img = document.createElement('img');
      img.src = quest.mediaSrc;
      img.alt = `${quest.title} project preview`;
      previewMedia.appendChild(img);
    }

    previewStopChip.textContent = `STOP ${String(quest.stop).padStart(2, '0')}`;
    if (quest.badge) {
      previewBadgeRibbon.textContent = quest.badge;
      previewBadgeRibbon.hidden = false;
    } else {
      previewBadgeRibbon.hidden = true;
    }

    previewTitle.textContent = quest.title;
    previewMeta.textContent = `${quest.courseCode} • SEM ${quest.semester}`;
    previewLandmark.textContent = `Landmark: ${quest.landmarkName}`;
    previewSummary.textContent = quest.shortSummary;
    previewCounter.textContent = `${quest.stop} / ${quests.length}`;
  }

  function selectQuest(index, { instant = false } = {}) {
    const quest = quests[index];
    if (!quest) return;

    const previousQuest = selectedIndex >= 0 ? quests[selectedIndex] : null;

    // Clear previous selection
    if (selectedIndex >= 0 && landmarkNodes[selectedIndex]) {
      landmarkNodes[selectedIndex].classList.remove('is-selected');
      landmarkNodes[selectedIndex].setAttribute('aria-pressed', 'false');
    }

    selectedIndex = index;
    const node = landmarkNodes[index];

    // Show destination feedback immediately while train heads over
    mapStatusText.textContent = `Riding to Stop ${String(quest.stop).padStart(2, '0')} · ${quest.title}…`;

    const onTrainArrived = () => {
      node.classList.add('is-selected', 'is-explored');
      node.setAttribute('aria-pressed', 'true');
      // Bring selected node to top of SVG layer so pin/label never clip behind neighbors
      landmarkLayer.appendChild(node);

      exploredSet.add(quest.id);
      updateProgress();

      mapStatusText.textContent = `Stop ${String(quest.stop).padStart(2, '0')} · ${quest.title} (${quest.courseCode}, Sem ${quest.semester})`;

      // Trigger golden sparkle burst right at the landmark pin!
      if (!instant) {
        triggerArrivalBurst(quest.map.pinX, quest.map.pinY);
      }

      // Render and slide in the QUEST PREVIEW panel
      renderPreviewPanel(quest);
      previewPanel.hidden = false;
      workspace.classList.add('is-preview-open');

      if (window.matchMedia('(max-width: 960px)').matches) {
        window.setTimeout(() => {
          previewPanel.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth', block: 'nearest' });
        }, 180);
      }
    };

    driveTrainJourney({
      targetDistance: quest.trackDistance,
      fromQuest: previousQuest,
      toQuest: quest,
      instant,
      onArrive: onTrainArrived
    });
  }

  function closePreview() {
    cancelActiveJourney();
    if (selectedIndex >= 0 && landmarkNodes[selectedIndex]) {
      landmarkNodes[selectedIndex].classList.remove('is-selected');
      landmarkNodes[selectedIndex].setAttribute('aria-pressed', 'false');
    }
    selectedIndex = -1;
    previewPanel.hidden = true;
    workspace.classList.remove('is-preview-open');
    mapStatusText.textContent = 'Click any landmark on the map to preview a quest';
    // Resume peaceful scenic train cruise
    startIdleCruise();
  }

  // ========================================================================
  // 5. FULL QUEST & DEV LAB DETAIL MODAL (Opened by "VIEW QUEST" or Dev Lab)
  // ========================================================================
  function renderQuestModal(index) {
    const quest = quests[index];
    if (!quest) return;
    modalMode = 'quest';
    returnToDevLab = false;

    qmStop.textContent = `STOP ${String(quest.stop).padStart(2, '0')}`;
    qmStop.className = 'qm-stop-pill';
    qmMeta.textContent = `${quest.courseCode} • SEM ${quest.semester}`;
    qmLandmark.textContent = quest.landmarkName;
    qmCourse.textContent = `${quest.courseCode} — ${quest.courseName}`;
    qmTitle.textContent = quest.title;
    if (qmProgressWrap) qmProgressWrap.hidden = true;
    qmDescription.textContent = quest.description;
    qmCounter.textContent = `Quest ${quest.stop} of ${quests.length}`;
    if (qmBackLabel) qmBackLabel.textContent = 'Back to Map';
    if (qmPrevLabel) qmPrevLabel.textContent = 'Previous Quest';
    if (qmNextLabel) qmNextLabel.textContent = 'Next Quest';

    // Media
    qmMedia.replaceChildren();
    if (quest.mediaType === 'video') {
      const video = document.createElement('video');
      video.src = quest.mediaSrc;
      video.controls = true;
      video.playsInline = true;
      video.preload = 'metadata';
      video.setAttribute('aria-label', `${quest.title} project video`);
      bindVideoAudioSync(video);
      qmMedia.appendChild(video);
    } else {
      const img = document.createElement('img');
      img.src = quest.mediaSrc;
      img.alt = `${quest.title} full showcase`;
      qmMedia.appendChild(img);
    }

    // Tags
    qmTags.replaceChildren();
    (quest.tags || []).forEach(tag => {
      const chip = document.createElement('span');
      chip.className = 'qm-tag';
      chip.textContent = tag;
      qmTags.appendChild(chip);
    });

    // External URL CTA
    if (quest.externalUrl) {
      qmExternalLink.href = quest.externalUrl;
      qmExternalLabel.textContent = quest.externalLabel || 'Open External Quest';
      qmExternalLink.hidden = false;
    } else {
      qmExternalLink.hidden = true;
    }
    if (qmRepoLink) qmRepoLink.hidden = true;
  }

  function renderDevModal(index) {
    const item = devBuilds[index];
    if (!item) return;
    modalMode = 'dev';
    selectedDevIndex = index;
    const isWip = item.status === 'in-development';

    qmStop.textContent = isWip ? '🚧 IN DEVELOPMENT' : '🚀 DEVELOPED';
    qmStop.className = `qm-stop-pill ${isWip ? 'is-wip' : 'is-rel'}`;
    qmMeta.textContent = `${item.category}`;
    qmLandmark.textContent = item.landmarkName;
    qmCourse.textContent = isWip ? 'Under Active Development' : 'Developed & Shipped System';
    qmTitle.textContent = item.title;

    if (qmProgressWrap && qmProgressLabel && qmProgressFill) {
      qmProgressWrap.hidden = false;
      qmProgressLabel.textContent = isWip
        ? `Development Progress: ${item.progress}%`
        : 'Build Status: 100% Developed';
      qmProgressFill.style.width = `${item.progress}%`;
      qmProgressFill.className = `qm-progress-fill ${isWip ? 'is-wip' : 'is-rel'}`;
    }

    qmDescription.textContent = item.description;
    qmCounter.textContent = `Dev Build ${index + 1} of ${devBuilds.length}`;
    if (qmBackLabel) qmBackLabel.textContent = returnToDevLab ? 'Back to Dev Lab' : 'Back to Station';
    if (qmPrevLabel) qmPrevLabel.textContent = 'Previous Build';
    if (qmNextLabel) qmNextLabel.textContent = 'Next Build';

    // Media
    qmMedia.replaceChildren();
    if (item.mediaType === 'video' && item.mediaSrc) {
      const video = document.createElement('video');
      video.src = item.mediaSrc;
      if (item.posterSrc) video.poster = item.posterSrc;
      video.controls = true;
      video.playsInline = true;
      video.preload = 'metadata';
      video.setAttribute('aria-label', `${item.title} gameplay trailer`);
      bindVideoAudioSync(video);
      qmMedia.appendChild(video);
    } else if (item.mediaSrc) {
      const img = document.createElement('img');
      img.src = item.mediaSrc;
      img.alt = `${item.title} showcase`;
      qmMedia.appendChild(img);
    }

    // Stack / Feature Tags
    qmTags.replaceChildren();
    (item.stack || []).forEach(tag => {
      const chip = document.createElement('span');
      chip.className = 'qm-tag';
      chip.textContent = tag;
      qmTags.appendChild(chip);
    });

    // Live System URL + GitHub Repo CTA
    if (item.demoUrl) {
      qmExternalLink.href = item.demoUrl;
      qmExternalLabel.textContent = item.demoLabel || 'Open Live System';
      qmExternalLink.hidden = false;
    } else {
      qmExternalLink.hidden = true;
    }
    if (qmRepoLink) {
      if (item.repoUrl) {
        qmRepoLink.href = item.repoUrl;
        if (qmRepoLabel) qmRepoLabel.textContent = item.repoLabel || 'GitHub Repo';
        qmRepoLink.hidden = false;
      } else {
        qmRepoLink.hidden = true;
      }
    }
  }

  function openDevDetailModal(index, { fromDepot = false } = {}) {
    if (!devBuilds[index]) return;
    returnToDevLab = fromDepot;
    if (fromDepot && devlabModal) devlabModal.hidden = true;
    renderDevModal(index);
    questModal.hidden = false;
    qmCloseBtn.focus();
  }

  function openDevLabModal() {
    if (!devlabModal) return;
    playTrainHorn('depart');
    devlabModal.hidden = false;
    if (devlabCloseBtn) devlabCloseBtn.focus();
  }

  function closeDevLabModal() {
    if (!devlabModal) return;
    devlabModal.hidden = true;
  }

  function renderDesktopDevLabModal() {
    if (!devlabSections || !devBuilds.length) return;
    devlabSections.replaceChildren();
    const groups = [
      {
        title: '🚀 DEVELOPED SYSTEMS',
        cls: 'is-rel',
        items: devBuilds.map((item, idx) => ({ item, idx })).filter(x => x.item.status === 'developed')
      },
      {
        title: '🚧 GAMES IN DEVELOPMENT',
        cls: 'is-wip',
        items: devBuilds.map((item, idx) => ({ item, idx })).filter(x => x.item.status !== 'developed')
      }
    ];

    groups.forEach(group => {
      if (!group.items.length) return;
      const sec = document.createElement('section');
      const head = document.createElement('div');
      head.className = `devlab-section-head ${group.cls}`;
      head.innerHTML = `<span>${group.title}</span><span>${group.items.length} ${group.items.length === 1 ? 'Build' : 'Builds'}</span>`;
      const grid = document.createElement('div');
      grid.className = 'devlab-grid';

      group.items.forEach(({ item, idx }) => {
        const isWip = item.status === 'in-development';
        const thumbSrc = item.posterSrc || item.mediaSrc;
        const card = document.createElement('article');
        card.className = 'devlab-card';
        card.tabIndex = 0;
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', `Inspect ${item.title} (${item.statusLabel})`);
        card.innerHTML = `
          <div class="devlab-card-media">
            <img src="${thumbSrc}" alt="${item.title} preview" decoding="sync" loading="eager" />
            <span class="devlab-pill ${isWip ? 'is-wip' : 'is-rel'}">${isWip ? '🚧 In Development' : '🚀 Developed'}</span>
            ${item.mediaType === 'video' ? '<span class="devlab-vid-tag"><i class="ri-play-circle-fill"></i> PLAY TRAILER</span>' : ''}
          </div>
          <div class="devlab-card-body">
            <span class="devlab-card-cat">${item.category}</span>
            <h3 class="devlab-card-title">${item.title}</h3>
            <p class="devlab-card-sum">${item.shortSummary}</p>
            <div class="devlab-card-tags">
              ${(item.stack || []).slice(0, 4).map(t => `<span class="qm-tag">${t}</span>`).join('')}
            </div>
            <div class="devlab-card-actions">
              <button type="button" class="devlab-act-btn" data-inspect-dev="${idx}">
                <i class="${item.mediaType === 'video' ? 'ri-play-fill' : 'ri-eye-line'}"></i>
                ${item.mediaType === 'video' ? 'Watch Trailer' : 'Inspect Build'}
              </button>
              ${item.demoUrl ? `<a class="devlab-act-btn is-live" href="${item.demoUrl}" target="_blank" rel="noopener noreferrer"><i class="ri-external-link-line"></i> Live App</a>` : ''}
              ${item.repoUrl ? `<a class="devlab-act-btn is-repo" href="${item.repoUrl}" target="_blank" rel="noopener noreferrer"><i class="ri-github-fill"></i> GitHub</a>` : ''}
            </div>
          </div>
        `;
        card.addEventListener('click', e => {
          if (e.target.closest('a')) return;
          openDevDetailModal(idx, { fromDepot: true });
        });
        card.addEventListener('keydown', e => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openDevDetailModal(idx, { fromDepot: true });
          }
        });
        grid.appendChild(card);
      });

      sec.append(head, grid);
      devlabSections.appendChild(sec);
    });
  }

  function openQuestModal() {
    if (selectedIndex < 0) return;
    renderQuestModal(selectedIndex);
    questModal.hidden = false;
    qmCloseBtn.focus();
  }

  function closeQuestModal() {
    // Pause any playing video in modal
    const activeVideo = qmMedia.querySelector('video');
    if (activeVideo && !activeVideo.paused) {
      activeVideo.pause();
    }
    questModal.hidden = true;
    if (modalMode === 'dev' && returnToDevLab && devlabModal) {
      returnToDevLab = false;
      devlabModal.hidden = false;
      if (devlabCloseBtn) devlabCloseBtn.focus();
      return;
    }
    if (!previewPanel.hidden) {
      viewQuestBtn.focus();
    }
  }

  // ========================================================================
  // 6. CHARACTER SELECT PROFILE MODAL (Reference 4 Game HUD)
  // ========================================================================
  function openProfileModal() {
    profileModal.hidden = false;
    profileModal.classList.remove('is-animated');
    // Trigger CSS stat bar & level bar fill animations on next frame
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        profileModal.classList.add('is-animated');
      });
    });
    profileStartBtn.focus();
  }

  let introActive = false;
  let introMusicOn = true;
  let introPausedForProfile = false;
  let introLoadRaf = 0;
  let introTypeTimer = 0;
  let introTimers = [];
  let introLineIndex = 0;
  let introIsTyping = false;
  let voiceCtx = null;
  let introNextCharTimeout = 0;

  // ========================================================================
  // COZY RPG FORMANT MUMBLING SPEECH SYNTHESIZER ("mweah-bwa-mweh!")
  // Vowel-aware dual-formant Web Audio voice synced live to the typewriter!
  // ========================================================================
  const VOWEL_FORMANTS = {
    a: [760, 1280],
    e: [540, 1920],
    i: [340, 2320],
    o: [490, 910],
    u: [360, 820],
    default: [520, 1420]
  };

  function ensureVoiceContext() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!voiceCtx) {
      voiceCtx = new AudioCtx();
    }
    if (voiceCtx.state === 'suspended') {
      voiceCtx.resume().catch(() => {});
    }
    return voiceCtx;
  }

  // Unlock Web Audio cleanly on first user interaction anywhere
  ['pointerdown', 'keydown'].forEach(evtName => {
    window.addEventListener(
      evtName,
      () => {
        if (voiceCtx && voiceCtx.state === 'suspended') {
          voiceCtx.resume().catch(() => {});
        }
      },
      { passive: true }
    );
  });

  function playMumbleSyllable(char, inflection = 0) {
    if (!introMusicOn) return;
    const ctx = ensureVoiceContext();
    if (!ctx || ctx.state !== 'running') return;

    const now = ctx.currentTime;
    const lower = char.toLowerCase();
    const [f1, f2] = VOWEL_FORMANTS[lower] || VOWEL_FORMANTS.default;

    // Friendly cartoon-RPG pitch with tiny expressive variation & subtle "mweah" upward bend
    const basePitch = 192 + (Math.random() - 0.5) * 44 + inflection * 36;
    const dur = 0.068 + Math.random() * 0.022;

    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(basePitch * 0.88, now);
    osc.frequency.exponentialRampToValueAtTime(basePitch * 1.12, now + dur * 0.42);
    osc.frequency.exponentialRampToValueAtTime(basePitch * 0.96, now + dur);

    // Subtle secondary sub-triangle for warm nasal "mwah" body
    const subOsc = ctx.createOscillator();
    subOsc.type = 'triangle';
    subOsc.frequency.setValueAtTime(basePitch * 0.5, now);

    // Dual parallel vowel formant bandpass filters (vocal tract resonance)
    const filter1 = ctx.createBiquadFilter();
    filter1.type = 'bandpass';
    filter1.frequency.setValueAtTime(f1, now);
    filter1.Q.setValueAtTime(3.6, now);

    const filter2 = ctx.createBiquadFilter();
    filter2.type = 'bandpass';
    filter2.frequency.setValueAtTime(f2, now);
    filter2.Q.setValueAtTime(4.8, now);

    // Gentle low-pass to keep it super cozy and never harsh
    const softener = ctx.createBiquadFilter();
    softener.type = 'lowpass';
    softener.frequency.setValueAtTime(2600, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.16, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    const subGain = ctx.createGain();
    subGain.gain.setValueAtTime(0.05, now);

    osc.connect(filter1);
    osc.connect(filter2);
    subOsc.connect(subGain);
    subGain.connect(softener);
    filter1.connect(softener);
    filter2.connect(softener);
    softener.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    subOsc.start(now);
    osc.stop(now + dur + 0.015);
    subOsc.stop(now + dur + 0.015);
  }

  function setConductorSpeaking(speaking) {
    if (introStageDialogue) {
      introStageDialogue.classList.toggle('is-speaking', speaking);
    }
  }

  // ========================================================================
  // COZY STEAM-TRAIN WHISTLE / HORN SYNTHESIZER ("TOOOOT-TOOT!")
  // Warm major-triad steam chime + soft filtered steam breath!
  // ========================================================================
  let steamNoiseBuffer = null;

  function getSteamNoiseBuffer(ctx) {
    if (steamNoiseBuffer) return steamNoiseBuffer;
    const sampleRate = ctx.sampleRate;
    const len = Math.floor(sampleRate * 0.6);
    const buffer = ctx.createBuffer(1, len, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    steamNoiseBuffer = buffer;
    return buffer;
  }

  function playWhistleBlast(ctx, startOffset, duration, volume = 0.14, pitchMult = 1) {
    const now = ctx.currentTime + startOffset;
    // Warm F-major steam whistle chord (F4, A4, C5)
    const freqs = [349.23 * pitchMult, 440.0 * pitchMult, 523.25 * pitchMult];

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, now);
    masterGain.gain.linearRampToValueAtTime(volume, now + 0.035);
    masterGain.gain.setValueAtTime(volume * 0.92, now + Math.max(0.05, duration - 0.07));
    masterGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    const toneFilter = ctx.createBiquadFilter();
    toneFilter.type = 'lowpass';
    toneFilter.frequency.setValueAtTime(1650, now);
    toneFilter.connect(masterGain);
    masterGain.connect(ctx.destination);

    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 0 ? 'triangle' : 'sine';
      // Slight gentle upward steam-valve pitch scoop at start
      osc.frequency.setValueAtTime(freq * 0.955, now);
      osc.frequency.exponentialRampToValueAtTime(freq, now + 0.045);
      osc.frequency.setValueAtTime(freq, now + Math.max(0.05, duration - 0.05));
      osc.frequency.exponentialRampToValueAtTime(freq * 0.985, now + duration);

      const oscGain = ctx.createGain();
      oscGain.gain.setValueAtTime(idx === 0 ? 0.5 : 0.32, now);
      osc.connect(oscGain);
      oscGain.connect(toneFilter);

      osc.start(now);
      osc.stop(now + duration + 0.02);
    });

    // Soft breathy steam hiss layer
    const noise = ctx.createBufferSource();
    noise.buffer = getSteamNoiseBuffer(ctx);
    const band = ctx.createBiquadFilter();
    band.type = 'bandpass';
    band.frequency.setValueAtTime(1250, now);
    band.Q.setValueAtTime(2.2, now);

    const hissGain = ctx.createGain();
    hissGain.gain.setValueAtTime(0.0001, now);
    hissGain.gain.linearRampToValueAtTime(volume * 0.24, now + 0.03);
    hissGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    noise.connect(band);
    band.connect(hissGain);
    hissGain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + duration + 0.02);
  }

  function playTrainHorn(variant = 'depart') {
    if (!introMusicOn) return;
    const ctx = ensureVoiceContext();
    if (!ctx) return;

    const fire = () => {
      if (variant === 'boarding') {
        // Classic celebratory "TOOOOT — TOOT!" when boarding the train!
        playWhistleBlast(ctx, 0, 0.42, 0.16, 1.0);
        playWhistleBlast(ctx, 0.5, 0.28, 0.15, 1.06);
      } else if (variant === 'express') {
        // Energetic "CHOO-CHOO!" when launching a far Express Cutscene!
        playWhistleBlast(ctx, 0, 0.28, 0.14, 1.02);
        playWhistleBlast(ctx, 0.34, 0.22, 0.13, 1.08);
      } else if (variant === 'passing') {
        // Gentle mid-animation passing "toot!" during the Express Cutscene!
        playWhistleBlast(ctx, 0, 0.26, 0.11, 1.05);
      } else {
        // Friendly quick single "TOOT!" for nearby quest hops
        playWhistleBlast(ctx, 0, 0.21, 0.12, 1.04);
      }
    };

    if (ctx.state === 'running') {
      fire();
    } else {
      ctx.resume().then(fire).catch(() => {});
    }
  }

  const introLines = [
    {
      html: 'Hey there! I\'m <strong>Christian Misal</strong> — most people call me <strong>Tan</strong>.',
      plain: 'Hey there! I\'m Christian Misal — most people call me Tan.'
    },
    {
      html: 'Welcome aboard my <strong>BSIT4-A Quest Line</strong>! Two semesters, <strong>12 college projects</strong>, films, GUIs, and team builds all connected on one living railway.',
      plain: 'Welcome aboard my BSIT4-A Quest Line! Two semesters, 12 college projects, films, GUIs, and team builds all connected on one living railway.'
    },
    {
      html: 'Your ticket is stamped and the express train is waiting — ready to explore the valley?',
      plain: 'Your ticket is stamped and the express train is waiting — ready to explore the valley?'
    }
  ];

  function scheduleIntro(fn, ms) {
    const id = window.setTimeout(fn, ms);
    introTimers.push(id);
    return id;
  }

  function clearIntroTimers() {
    if (introLoadRaf) {
      cancelAnimationFrame(introLoadRaf);
      introLoadRaf = 0;
    }
    if (introTypeTimer) {
      clearInterval(introTypeTimer);
      introTypeTimer = 0;
    }
    if (introNextCharTimeout) {
      clearTimeout(introNextCharTimeout);
      introNextCharTimeout = 0;
    }
    setConductorSpeaking(false);
    introTimers.forEach(id => clearTimeout(id));
    introTimers = [];
  }

  async function startBgmIfWanted() {
    if (!introMusicOn || !bgmToggle || bgmEnabled) return;
    try {
      await playActiveBgm();
      bgmEnabled = true;
      bgmToggle.setAttribute('aria-pressed', 'true');
      bgmToggle.setAttribute('aria-label', 'Pause background music');
    } catch {
      bgmEnabled = false;
    }
  }

  function showIntroDialogueLine(idx) {
    introLineIndex = idx;
    const entry = introLines[idx];
    if (!entry || !introDialogueText) return;

    if (introTypeTimer) {
      clearInterval(introTypeTimer);
      introTypeTimer = 0;
    }
    if (introNextCharTimeout) {
      clearTimeout(introNextCharTimeout);
      introNextCharTimeout = 0;
    }

    introStepDots.forEach((dot, i) => dot.classList.toggle('is-active', i === idx));

    const isLast = idx === introLines.length - 1;
    if (introNextLineBtn) introNextLineBtn.hidden = isLast;
    if (introBoardBtn) introBoardBtn.hidden = !isLast;
    if (introDialogueCaret) introDialogueCaret.style.opacity = isLast ? '0' : '1';

    if (reducedMotion.matches) {
      introDialogueText.innerHTML = entry.html;
      introIsTyping = false;
      setConductorSpeaking(false);
      return;
    }

    introIsTyping = true;
    setConductorSpeaking(true);
    introDialogueText.textContent = '';
    let charPos = 0;
    let letterCounter = 0;

    function typeNextChar() {
      if (!introIsTyping) return;
      charPos += 1;
      const ch = entry.plain[charPos - 1] || '';
      introDialogueText.textContent = entry.plain.slice(0, charPos);

      // Speak a cozy mumbling syllable every ~2 letters (or immediately on vowels!)
      if (/[a-zA-Z]/.test(ch)) {
        letterCounter += 1;
        const isVowel = /[aeiouAEIOU]/.test(ch);
        if (isVowel || letterCounter % 3 === 1) {
          const isQuestionEnd = entry.plain.endsWith('?') && charPos > entry.plain.length - 10;
          const isExclaim = entry.plain[charPos] === '!';
          playMumbleSyllable(ch, isQuestionEnd ? 1 : isExclaim ? 0.65 : 0);
        }
      }

      if (charPos >= entry.plain.length) {
        introNextCharTimeout = 0;
        introDialogueText.innerHTML = entry.html;
        introIsTyping = false;
        setConductorSpeaking(false);
        return;
      }

      // Natural comedic/storytelling pauses on punctuation
      let delay = 32;
      if (ch === ',' || ch === '—') delay = 145;
      else if (ch === '.' || ch === '!' || ch === '?') delay = 210;
      else if (ch === ' ') delay = 22;

      introNextCharTimeout = window.setTimeout(typeNextChar, delay);
    }

    typeNextChar();
  }

  function advanceIntroDialogue() {
    if (!introActive || !introStageDialogue || introStageDialogue.hidden) return;
    ensureVoiceContext();
    if (introIsTyping) {
      if (introNextCharTimeout) {
        clearTimeout(introNextCharTimeout);
        introNextCharTimeout = 0;
      }
      introDialogueText.innerHTML = introLines[introLineIndex].html;
      introIsTyping = false;
      setConductorSpeaking(false);
      return;
    }
    if (introLineIndex < introLines.length - 1) {
      showIntroDialogueLine(introLineIndex + 1);
    } else {
      triggerDepartureCutscene();
    }
  }

  // ACT III -> ACT IV: All Aboard Train Rush -> Cloud Curtain Wipe -> Live Map Camera Pull-Back Arrival!
  function triggerDepartureCutscene() {
    if (!introOverlay) return;
    clearIntroTimers();
    introPausedForProfile = false;

    // Start Main Theme BGM gently & blow the celebratory boarding steam horn!
    startBgmIfWanted();
    playTrainHorn('boarding');

    if (reducedMotion.matches) {
      finishIntroImmediately();
      return;
    }

    introStageLoad.hidden = true;
    introStageDialogue.hidden = true;
    introStageDepart.hidden = false;

    if (introRushTrain) {
      introRushTrain.classList.remove('is-rushing');
      void introRushTrain.getBoundingClientRect();
      introRushTrain.classList.add('is-rushing');
    }

    // Bring billowy clouds together as the train sweeps across
    scheduleIntro(() => {
      introOverlay.classList.add('is-cloud-wipe');
    }, 620);

    // Part the clouds & launch Act IV: Train rides onto the live map with camera pull-back!
    scheduleIntro(() => {
      introStageDepart.hidden = true;
      document.body.classList.remove('is-intro-active');
      introOverlay.classList.remove('is-cloud-wipe');
      introOverlay.classList.add('is-revealing');
      runMapArrivalCamera();
    }, 1250);

    // Cleanly hide intro overlay once clouds finish parting
    scheduleIntro(() => {
      introOverlay.hidden = true;
      introOverlay.classList.remove('is-revealing');
      introActive = false;
    }, 2350);
  }

  function runMapArrivalCamera() {
    stopIdleCruise();
    cancelActiveJourney();

    // Start train on the bottom-left bend and roll proudly onto the bottom center meadow!
    const arrivalStart = findNearestTrackDistance(150, 885);
    const arrivalEnd = findNearestTrackDistance(620, 929);
    let delta = arrivalEnd - arrivalStart;
    if (delta < -routeLength / 2) delta += routeLength;
    if (delta > routeLength / 2) delta -= routeLength;
    const dir = delta < 0 ? -1 : 1;

    currentDistance = arrivalStart;
    placeTrain(currentDistance, dir);
    if (trainSprite) trainSprite.classList.add('is-express');

    const startTime = performance.now();
    const duration = 1750;
    const startZoom = 1.52;
    let arrivalHornPlayed = false;
    mapStatusText.textContent = "Welcome to Tan's Quest Line — Click any landmark to ride!";

    function step(now) {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = easeInOutCubic(t);
      currentDistance = wrapDistance(arrivalStart + delta * eased);
      placeTrain(currentDistance, dir);

      if (!arrivalHornPlayed && t >= 0.42) {
        arrivalHornPlayed = true;
        playTrainHorn('passing');
      }

      const locoPt = pointAt(currentDistance);
      const zoom = startZoom - (startZoom - 1) * eased;
      setCameraView(locoPt.x, locoPt.y - 60 * (1 - eased), zoom);

      if (t < 1) {
        trainAnimFrame = requestAnimationFrame(step);
      } else {
        trainAnimFrame = 0;
        resetCamera();
        if (trainSprite) trainSprite.classList.remove('is-express');
        startIdleCruise();
      }
    }

    trainAnimFrame = requestAnimationFrame(step);
  }

  function finishIntroImmediately() {
    clearIntroTimers();
    introPausedForProfile = false;
    introActive = false;
    document.body.classList.remove('is-intro-active');
    if (introOverlay) {
      introOverlay.hidden = true;
      introOverlay.classList.remove('is-cloud-wipe', 'is-revealing');
    }
    resetCamera();
    currentDistance = findNearestTrackDistance(580, 929);
    placeTrain(currentDistance, 1);
    startIdleCruise();
  }

  function startOpeningCutscene() {
    if (!introOverlay) return;
    clearIntroTimers();
    cancelActiveJourney();
    closePreview();
    stopIdleCruise();
    if (!questModal.hidden) closeQuestModal();
    if (!profileModal.hidden) {
      profileModal.hidden = true;
      profileModal.classList.remove('is-animated');
    }

    introActive = true;
    introPausedForProfile = false;
    document.body.classList.add('is-intro-active');
    introOverlay.hidden = false;
    introOverlay.classList.remove('is-cloud-wipe', 'is-revealing');

    introStageLoad.hidden = false;
    introStageDialogue.hidden = true;
    introStageDepart.hidden = true;

    if (reducedMotion.matches) {
      introStageLoad.hidden = true;
      introStageDialogue.hidden = false;
      showIntroDialogueLine(0);
      return;
    }

    // ACT I: Smooth 1.7s railway loading animation
    const captions = [
      'Polishing the railway tracks…',
      'Waking up Pikachu & Charizard…',
      'Loading 12 college quests…'
    ];
    const startTime = performance.now();
    const loadDuration = 1700;

    function animateLoad(now) {
      const t = Math.min(1, (now - startTime) / loadDuration);
      const eased = easeInOutCubic(t);
      if (introRailFill) introRailFill.style.width = `${(eased * 100).toFixed(1)}%`;
      if (introMiniTrain) {
        const trackW = introMiniTrain.parentElement ? introMiniTrain.parentElement.clientWidth - 132 : 340;
        introMiniTrain.style.transform = `translateX(${(Math.max(0, trackW) * eased).toFixed(1)}px)`;
      }
      if (introLoadCaption) {
        const capIdx = Math.min(captions.length - 1, Math.floor(t * captions.length));
        introLoadCaption.textContent = captions[capIdx];
      }

      if (t < 1) {
        introLoadRaf = requestAnimationFrame(animateLoad);
      } else {
        introLoadRaf = 0;
        // Transition smoothly to ACT II: Meet the Conductor RPG Dialogue!
        scheduleIntro(() => {
          introStageLoad.hidden = true;
          introStageDialogue.hidden = false;
          showIntroDialogueLine(0);
        }, 160);
      }
    }

    introLoadRaf = requestAnimationFrame(animateLoad);
  }

  // Wire Intro Controls
  if (introSoundBtn) {
    introSoundBtn.addEventListener('click', () => {
      introMusicOn = !introMusicOn;
      introSoundBtn.setAttribute('aria-pressed', String(introMusicOn));
      if (introSoundIcon) introSoundIcon.className = introMusicOn ? 'ri-volume-up-fill' : 'ri-volume-mute-fill';
      if (introSoundLabel) introSoundLabel.textContent = introMusicOn ? 'Music On' : 'Music Off';
    });
  }

  if (introSkipBtn) introSkipBtn.addEventListener('click', finishIntroImmediately);
  if (introDialogueBox) introDialogueBox.addEventListener('click', advanceIntroDialogue);
  if (introNextLineBtn) introNextLineBtn.addEventListener('click', advanceIntroDialogue);
  if (introBoardBtn) introBoardBtn.addEventListener('click', triggerDepartureCutscene);

  if (introOpenProfileBtn) {
    introOpenProfileBtn.addEventListener('click', () => {
      introPausedForProfile = true;
      openProfileModal();
    });
  }

  if (profileReplayIntroBtn) {
    profileReplayIntroBtn.addEventListener('click', () => {
      startOpeningCutscene();
    });
  }

  function closeProfileModal() {
    profileModal.hidden = true;
    profileModal.classList.remove('is-animated');
    if (introPausedForProfile && introActive) {
      introPausedForProfile = false;
      return;
    }
    profileTrigger.focus();
  }

  // Portrait Switcher (Studio Photo / Campus Shot / Stylized RPG Avatar)
  modeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.modeBtn;
      modeButtons.forEach(b => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      portraitViews.forEach(view => {
        view.classList.toggle('is-active', view.dataset.portrait === mode);
      });
    });
  });

  // Click-to-copy Comm Link / Email plates inside Character Profile
  let copyTimer = 0;
  document.querySelectorAll('.hud-plate-copy').forEach(plate => {
    plate.addEventListener('click', async () => {
      const value = plate.dataset.copy;
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        copyToast.textContent = `Copied: ${value}`;
      } catch {
        copyToast.textContent = value;
      }
      clearTimeout(copyTimer);
      copyTimer = window.setTimeout(() => {
        copyToast.textContent = '';
      }, 2200);
    });
  });

  // ========================================================================
  // 7. SEMESTER FILTERING & HEADER CONTROLS
  // ========================================================================
  function applyFilter(filter) {
    activeFilter = filter;
    semTabs.forEach(tab => {
      const isMatch = tab.dataset.filter === filter;
      tab.classList.toggle('is-active', isMatch);
      tab.setAttribute('aria-selected', String(isMatch));
    });

    landmarkNodes.forEach((node, idx) => {
      const sem = String(quests[idx].semester);
      const dimmed = filter !== 'all' && sem !== filter;
      node.classList.toggle('is-dimmed', dimmed);
    });
  }

  semTabs.forEach(tab => {
    tab.addEventListener('click', () => applyFilter(tab.dataset.filter));
  });

  toggleLabelsBtn.addEventListener('click', () => {
    const next = toggleLabelsBtn.getAttribute('aria-pressed') !== 'true';
    toggleLabelsBtn.setAttribute('aria-pressed', String(next));
    svg.classList.toggle('show-labels', next);
  });

  randomQuestBtn.addEventListener('click', () => {
    const pool = quests
      .map((q, idx) => ({ q, idx }))
      .filter(({ q, idx }) => (activeFilter === 'all' || String(q.semester) === activeFilter) && idx !== selectedIndex);
    if (!pool.length) return;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    selectQuest(pick.idx);
  });

  brandResetBtn.addEventListener('click', () => {
    applyFilter('all');
    closePreview();
  });

  // ========================================================================
  // 8. EVENT WIRING & KEYBOARD ACCESSIBILITY
  // ========================================================================
  previewCloseBtn.addEventListener('click', closePreview);
  viewQuestBtn.addEventListener('click', openQuestModal);

  prevStopBtn.addEventListener('click', () => {
    const target = selectedIndex >= 0 ? (selectedIndex - 1 + quests.length) % quests.length : 0;
    selectQuest(target);
  });

  nextStopBtn.addEventListener('click', () => {
    const target = selectedIndex >= 0 ? (selectedIndex + 1) % quests.length : 0;
    selectQuest(target);
  });

  qmCloseBtn.addEventListener('click', closeQuestModal);
  qmBackMapBtn.addEventListener('click', closeQuestModal);
  questModal.addEventListener('click', event => {
    if (event.target === questModal) closeQuestModal();
  });

  if (expressSkipBtn) {
    expressSkipBtn.addEventListener('click', skipActiveCutscene);
  }

  if (openDevlabBtn) openDevlabBtn.addEventListener('click', openDevLabModal);
  if (hudDevlabBtn) hudDevlabBtn.addEventListener('click', openDevLabModal);
  if (devlabCloseBtn) devlabCloseBtn.addEventListener('click', closeDevLabModal);
  if (devlabModal) {
    devlabModal.addEventListener('click', event => {
      if (event.target === devlabModal) closeDevLabModal();
    });
  }

  qmPrevBtn.addEventListener('click', () => {
    const activeVideo = qmMedia.querySelector('video');
    if (activeVideo && !activeVideo.paused) activeVideo.pause();
    if (modalMode === 'dev') {
      const target = (selectedDevIndex - 1 + devBuilds.length) % devBuilds.length;
      renderDevModal(target);
      return;
    }
    const target = (selectedIndex - 1 + quests.length) % quests.length;
    selectQuest(target, { instant: true });
    renderQuestModal(target);
  });

  qmNextBtn.addEventListener('click', () => {
    const activeVideo = qmMedia.querySelector('video');
    if (activeVideo && !activeVideo.paused) activeVideo.pause();
    if (modalMode === 'dev') {
      const target = (selectedDevIndex + 1) % devBuilds.length;
      renderDevModal(target);
      return;
    }
    const target = (selectedIndex + 1) % quests.length;
    selectQuest(target, { instant: true });
    renderQuestModal(target);
  });

  profileTrigger.addEventListener('click', openProfileModal);
  profileCloseX.addEventListener('click', closeProfileModal);
  profileBackBtn.addEventListener('click', closeProfileModal);
  profileStartBtn.addEventListener('click', () => {
    const wasIntroProfile = introPausedForProfile && introActive;
    closeProfileModal();
    if (wasIntroProfile) {
      triggerDepartureCutscene();
    }
  });
  profileModal.addEventListener('click', event => {
    if (event.target === profileModal) closeProfileModal();
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      if (!profileModal.hidden) {
        closeProfileModal();
      } else if (introActive) {
        finishIntroImmediately();
      } else if (isCutsceneActive) {
        skipActiveCutscene();
      } else if (!questModal.hidden) {
        closeQuestModal();
      } else if (devlabModal && !devlabModal.hidden) {
        closeDevLabModal();
      } else if (!previewPanel.hidden) {
        closePreview();
      }
    } else if ((event.key === ' ' || event.key === 'Enter') && introActive && profileModal.hidden && !introStageDialogue.hidden) {
      event.preventDefault();
      advanceIntroDialogue();
    } else if (event.key === ' ' && isCutsceneActive) {
      event.preventDefault();
      skipActiveCutscene();
    } else if (event.key === 'ArrowRight' && !questModal.hidden && modalMode === 'dev' && profileModal.hidden) {
      const activeVideo = qmMedia.querySelector('video');
      if (activeVideo && !activeVideo.paused) activeVideo.pause();
      renderDevModal((selectedDevIndex + 1) % devBuilds.length);
    } else if (event.key === 'ArrowLeft' && !questModal.hidden && modalMode === 'dev' && profileModal.hidden) {
      const activeVideo = qmMedia.querySelector('video');
      if (activeVideo && !activeVideo.paused) activeVideo.pause();
      renderDevModal((selectedDevIndex - 1 + devBuilds.length) % devBuilds.length);
    } else if (event.key === 'ArrowRight' && !previewPanel.hidden && profileModal.hidden) {
      const target = (selectedIndex + 1) % quests.length;
      selectQuest(target, { instant: !questModal.hidden });
      if (!questModal.hidden) renderQuestModal(target);
    } else if (event.key === 'ArrowLeft' && !previewPanel.hidden && profileModal.hidden) {
      const target = (selectedIndex - 1 + quests.length) % quests.length;
      selectQuest(target, { instant: !questModal.hidden });
      if (!questModal.hidden) renderQuestModal(target);
    }
  });

  // Day / Sunset / Night Cycle Controller (manual click + optional Auto cycle!)
  const timeModeBtn = document.getElementById('time-mode-btn');
  const timeModeIcon = document.getElementById('time-mode-icon');
  const timeModeLabel = document.getElementById('time-mode-label');
  const timeAutoBtn = document.getElementById('time-auto-btn');
  const timeModes = [
    { key: 'day', label: 'Day', icon: 'ri-sun-fill' },
    { key: 'sunset', label: 'Sunset', icon: 'ri-sun-foggy-fill' },
    { key: 'night', label: 'Night', icon: 'ri-moon-clear-fill' }
  ];
  let timeIndex = 0;
  let timeAutoInterval = 0;

  function applyTimeMode(idx) {
    timeIndex = ((idx % timeModes.length) + timeModes.length) % timeModes.length;
    const mode = timeModes[timeIndex];
    svg.dataset.time = mode.key;
    if (mapStage) mapStage.dataset.time = mode.key;
    if (timeModeBtn) timeModeBtn.dataset.timeMode = mode.key;
    if (timeModeIcon) timeModeIcon.className = mode.icon;
    if (timeModeLabel) timeModeLabel.textContent = mode.label;
  }

  if (timeModeBtn) {
    applyTimeMode(0);
    timeModeBtn.addEventListener('click', () => {
      applyTimeMode(timeIndex + 1);
    });
  }

  if (timeAutoBtn) {
    timeAutoBtn.addEventListener('click', () => {
      const enabled = timeAutoBtn.getAttribute('aria-pressed') !== 'true';
      timeAutoBtn.setAttribute('aria-pressed', String(enabled));
      if (timeAutoInterval) {
        clearInterval(timeAutoInterval);
        timeAutoInterval = 0;
      }
      if (enabled) {
        applyTimeMode(timeIndex + 1);
        timeAutoInterval = window.setInterval(() => {
          applyTimeMode(timeIndex + 1);
        }, 9000);
      }
    });
  }

  // Playful Hot Air Balloon burner boost Easter egg
  const hotAirBalloon = document.getElementById('hot-air-balloon');
  if (hotAirBalloon) {
    let balloonTimer = 0;
    const boostBalloon = () => {
      hotAirBalloon.classList.remove('is-boosted');
      void hotAirBalloon.getBoundingClientRect();
      hotAirBalloon.classList.add('is-boosted');
      clearTimeout(balloonTimer);
      balloonTimer = window.setTimeout(() => {
        hotAirBalloon.classList.remove('is-boosted');
      }, 1450);
    };
    hotAirBalloon.addEventListener('click', boostBalloon);
    hotAirBalloon.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        boostBalloon();
      }
    });
  }

  // Interactive Pokémon click-to-react speech bubbles!
  const pokeBubbleLayer = document.getElementById('poke-bubble-layer');
  document.querySelectorAll('.pokemon-sprite').forEach(pokeEl => {
    const reactPokemon = event => {
      event.stopPropagation();
      const msg = pokeEl.dataset.pokeMsg || '✨';
      pokeEl.classList.remove('is-reacting');
      void pokeEl.getBoundingClientRect();
      pokeEl.classList.add('is-reacting');
      window.setTimeout(() => pokeEl.classList.remove('is-reacting'), 850);

      if (!pokeBubbleLayer) return;
      // Compute live SVG coordinates right above the clicked Pokémon (even while Charizard flies!)
      const box = pokeEl.getBBox();
      const ctm = pokeEl.getCTM();
      const rootCtm = svg.getCTM();
      let bx = box.x + box.width / 2;
      let by = box.y - 10;
      if (ctm && rootCtm) {
        const pt = svg.createSVGPoint();
        pt.x = bx;
        pt.y = by;
        const screenPt = pt.matrixTransform(ctm);
        const svgPt = screenPt.matrixTransform(rootCtm.inverse());
        bx = svgPt.x;
        by = svgPt.y;
      }

      const anchor = createEl('g', { transform: `translate(${bx.toFixed(1)} ${Math.max(40, by).toFixed(1)})` });
      const pop = createEl('g', { class: 'poke-bubble-pop' });
      const pillW = Math.max(82, msg.length * 9 + 24);
      pop.append(
        createEl('rect', {
          x: -pillW / 2,
          y: -26,
          width: pillW,
          height: 28,
          rx: 14,
          fill: '#fffef5',
          stroke: '#167a73',
          'stroke-width': 2.5,
          filter: 'url(#sign-shadow)'
        }),
        createEl('polygon', {
          points: '-5,1 5,1 0,8',
          fill: '#fffef5',
          stroke: '#167a73',
          'stroke-width': 2
        })
      );
      const txt = createEl('text', {
        x: 0,
        y: -11,
        'text-anchor': 'middle',
        'dominant-baseline': 'central',
        fill: '#103e4b',
        'font-family': "'Fredoka', sans-serif",
        'font-size': 13.5,
        'font-weight': 700
      });
      txt.textContent = msg;
      pop.appendChild(txt);
      anchor.appendChild(pop);
      pokeBubbleLayer.appendChild(anchor);

      window.setTimeout(() => anchor.remove(), 1700);
    };

    pokeEl.addEventListener('click', reactPokemon);
    pokeEl.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        reactPokemon(event);
      }
    });
  });

  // ========================================================================
  // 10. MOBILE RESPONSIVE TRAIN STATION CONTROLLER (VERTICAL TRACK + QUEST GRID)
  // ========================================================================
  const mobApp = document.getElementById('mobile-station-app');
  const mobFilterBar = document.querySelector('.mob-filter-bar');
  const mobTrackView = document.getElementById('mob-track-view');
  const mobGridView = document.getElementById('mob-grid-view');
  const mobDevView = document.getElementById('mob-dev-view');
  const mobDevWrap = document.getElementById('mob-dev-wrap');
  const mobTrackSvg = document.getElementById('mob-track-svg');
  const mobTrackDecor = document.getElementById('mob-track-decor');
  const mobRailBed = document.getElementById('mob-rail-bed');
  const mobRailTies = document.getElementById('mob-rail-ties');
  const mobRailOuter = document.getElementById('mob-rail-outer');
  const mobRailInner = document.getElementById('mob-rail-inner');
  const mobTrainGroup = document.getElementById('mob-train-group');
  const mobTrainFlip = document.getElementById('mob-train-flip');
  const mobTrackNodes = document.getElementById('mob-track-nodes');
  const mobQuestGrid = document.getElementById('mob-quest-grid');
  const mobExploredCount = document.getElementById('mob-explored-count');
  const mobExploredBar = document.getElementById('mob-explored-bar');
  const mobSemBtns = Array.from(document.querySelectorAll('[data-mob-filter]'));
  const mobModeBtns = Array.from(document.querySelectorAll('[data-mob-view]'));
  const mobTimeBtn = document.getElementById('mob-time-btn');
  const mobTimeIcon = document.getElementById('mob-time-icon');
  const mobBgmBtn = document.getElementById('mob-bgm-btn');
  const mobProfileBtn = document.getElementById('mob-profile-btn');

  let mobActiveView = 'map';
  let mobTrainDist = 0;
  let mobTrainRaf = 0;
  let mobStopDists = [];

  function syncMobileProgress() {
    if (mobExploredCount) mobExploredCount.textContent = `${exploredSet.size} / ${quests.length}`;
    if (mobExploredBar) mobExploredBar.style.width = `${Math.round((exploredSet.size / quests.length) * 100)}%`;
    document.querySelectorAll('.mob-stop-node').forEach(el => {
      const idx = Number(el.dataset.idx);
      const q = quests[idx];
      if (!q) return;
      el.classList.toggle('is-explored', exploredSet.has(q.id));
      el.classList.toggle('is-active', idx === selectedIndex);
    });
    document.querySelectorAll('.mob-card').forEach(el => {
      const idx = Number(el.dataset.idx);
      const q = quests[idx];
      if (!q) return;
      el.classList.toggle('is-explored', exploredSet.has(q.id));
      const star = el.querySelector('.mob-card-star');
      if (star) star.className = exploredSet.has(q.id) ? 'ri-star-fill mob-card-star' : 'ri-star-line mob-card-star';
    });
  }

  function placeMobTrain(dist, dir = 1) {
    if (!mobRailOuter || !mobTrainGroup) return;
    const total = mobRailOuter.getTotalLength();
    if (!total) return;
    const d = Math.max(0, Math.min(total, dist));
    const pt = mobRailOuter.getPointAtLength(d);
    const ahead = mobRailOuter.getPointAtLength(Math.min(total, d + dir * 6));
    const behind = mobRailOuter.getPointAtLength(Math.max(0, d - dir * 6));
    const angle = (Math.atan2(ahead.y - behind.y, ahead.x - behind.x) * 180) / Math.PI;
    mobTrainGroup.setAttribute('transform', `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)}) rotate(${angle.toFixed(1)})`);
    if (mobTrainFlip) {
      mobTrainFlip.setAttribute('transform', Math.abs(angle) > 90 ? 'scale(1 -1)' : 'scale(1 1)');
    }
  }

  function animateMobTrainTo(targetDist, onDone) {
    if (mobTrainRaf) cancelAnimationFrame(mobTrainRaf);
    const startDist = mobTrainDist;
    const delta = targetDist - startDist;
    if (Math.abs(delta) < 8 || reducedMotion.matches) {
      mobTrainDist = targetDist;
      placeMobTrain(targetDist, delta < 0 ? -1 : 1);
      if (onDone) onDone();
      return;
    }
    const dir = delta < 0 ? -1 : 1;
    const start = performance.now();
    const dur = Math.max(420, Math.min(920, Math.abs(delta) * 0.85));
    playTrainHorn('depart');
    function tick(now) {
      const t = Math.min(1, (now - start) / dur);
      mobTrainDist = startDist + delta * easeInOutCubic(t);
      placeMobTrain(mobTrainDist, dir);
      if (t < 1) mobTrainRaf = requestAnimationFrame(tick);
      else {
        mobTrainRaf = 0;
        if (onDone) onDone();
      }
    }
    mobTrainRaf = requestAnimationFrame(tick);
  }

  function renderMobileViews() {
    if (!mobTrackSvg || !mobTrackNodes || !mobQuestGrid) return;
    const filtered = quests
      .map((q, idx) => ({ q, idx }))
      .filter(({ q }) => activeFilter === 'all' || String(q.semester) === activeFilter);

    // ---- BUILD VIEW 1: VERTICAL WINDING ADVENTURE TRACK ----
    const W = 380;
    const rowStep = 154;
    const topPad = 128;
    const chapterGap = 64;
    const waypoints = [];
    let curY = topPad;
    let prevSem = null;
    const chapterBanners = [];

    filtered.forEach(({ q, idx }, i) => {
      if (q.semester !== prevSem) {
        if (prevSem !== null) curY += chapterGap;
        chapterBanners.push({
          y: curY - 98,
          text: q.semester === 1 ? '★ CHAPTER 1 • SEM 1 ★' : '★ CHAPTER 2 • SEM 2 ★'
        });
        prevSem = q.semester;
      }
      const trackX = i % 2 === 0 ? 190 + 54 : 190 - 54;
      waypoints.push({ x: trackX, y: curY + 26, q, idx, i });
      curY += rowStep;
    });

    const totalH = Math.max(420, curY + 46);
    mobTrackSvg.setAttribute('viewBox', `0 0 ${W} ${totalH}`);
    mobTrackNodes.replaceChildren();
    mobTrackDecor.replaceChildren();

    let pathD = `M 190 18 `;
    if (waypoints.length > 0) {
      pathD += `C 190 64, ${waypoints[0].x} ${waypoints[0].y - 54}, ${waypoints[0].x} ${waypoints[0].y} `;
      for (let i = 1; i < waypoints.length; i++) {
        const p0 = waypoints[i - 1], p1 = waypoints[i];
        const midY = (p0.y + p1.y) / 2;
        pathD += `C ${p0.x} ${midY}, ${p1.x} ${midY}, ${p1.x} ${p1.y} `;
      }
      const last = waypoints[waypoints.length - 1];
      pathD += `C ${last.x} ${last.y + 44}, 190 ${totalH - 28}, 190 ${totalH - 12}`;
    }

    [mobRailBed, mobRailTies, mobRailOuter, mobRailInner].forEach(el => el && el.setAttribute('d', pathD));

    // Add cute storybook pines along the vertical track margins
    for (let i = 0; i < filtered.length + 1; i++) {
      const ty = 78 + i * rowStep;
      const tx = i % 2 === 0 ? 32 : W - 32;
      const tree = createEl('g', { transform: `translate(${tx} ${ty})` });
      tree.append(
        createEl('rect', { x: -4, y: 10, width: 8, height: 12, rx: 2, fill: '#7c4c24' }),
        createEl('polygon', { points: '0,-20 -18,12 18,12', fill: '#3f9d45', stroke: '#1c4d24', 'stroke-width': 2.2 }),
        createEl('polygon', { points: '0,-26 -14,-2 14,-2', fill: '#57ba56', stroke: '#1c4d24', 'stroke-width': 2 })
      );
      mobTrackDecor.appendChild(tree);
    }

    // Precompute track distances for each visible stop
    const totalLen = mobRailOuter.getTotalLength();
    mobStopDists = waypoints.map((wp, i) => {
      let bestD = (totalLen * (i + 0.5)) / Math.max(1, waypoints.length);
      let bestDistSq = Infinity;
      for (let s = 0; s <= 240; s++) {
        const d = (totalLen * s) / 240;
        const p = mobRailOuter.getPointAtLength(d);
        const dsq = (p.x - wp.x) ** 2 + (p.y - wp.y) ** 2;
        if (dsq < bestDistSq) { bestDistSq = dsq; bestD = d; }
      }
      return bestD;
    });

    // Place cleanly spaced Chapter Banners (zero card overlap!)
    chapterBanners.forEach(cb => {
      const ban = document.createElement('div');
      ban.className = 'mob-chapter-banner';
      ban.style.top = `${(cb.y / totalH) * 100}%`;
      ban.textContent = cb.text;
      mobTrackNodes.appendChild(ban);
    });

    // Place Alternating Station Cards
    waypoints.forEach(({ q, idx, y }, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `mob-stop-node ${exploredSet.has(q.id) ? 'is-explored' : ''} ${idx === selectedIndex ? 'is-active' : ''}`;
      btn.dataset.idx = String(idx);
      const cardLeftPct = i % 2 === 0 ? 27 : 73;
      btn.style.left = `${cardLeftPct}%`;
      btn.style.top = `${(y / totalH) * 100}%`;

      const mediaHtml =
        q.mediaType === 'video'
          ? `<div class="mob-vid-poster ${q.stop === 6 ? 'is-film' : q.stop === 8 ? 'is-dance' : ''}"><i class="${q.stop === 6 ? 'ri-movie-2-fill' : q.stop === 8 ? 'ri-music-2-fill' : 'ri-play-circle-fill'}" aria-hidden="true"></i><span>${q.landmarkName}</span></div><span class="mob-vid-pill">▶ VIDEO</span>`
          : `<img src="${q.mediaSrc}" alt="${q.title}" decoding="async" />`;

      btn.innerHTML = `
        <span class="mob-stop-num">${q.stop}</span>
        <div class="mob-stop-thumb">${mediaHtml}</div>
        <span class="mob-stop-title">${q.title}</span>
        <span class="mob-stop-sub">${q.courseCode} • ${q.badge || 'Quest'}</span>
      `;

      btn.addEventListener('click', () => {
        selectedIndex = idx;
        exploredSet.add(q.id);
        updateProgress();
        animateMobTrainTo(mobStopDists[i], () => {
          renderQuestModal(idx);
          questModal.hidden = false;
        });
      });

      mobTrackNodes.appendChild(btn);
    });

    mobTrainDist = mobStopDists[0] || 24;
    placeMobTrain(mobTrainDist, 1);

    // ---- BUILD VIEW 2: INSTANT 2-COLUMN QUEST CARD GRID ----
    mobQuestGrid.replaceChildren();
    filtered.forEach(({ q, idx }) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `mob-card ${exploredSet.has(q.id) ? 'is-explored' : ''}`;
      card.dataset.idx = String(idx);

      const mediaHtml =
        q.mediaType === 'video'
          ? `<div class="mob-vid-poster ${q.stop === 6 ? 'is-film' : q.stop === 8 ? 'is-dance' : ''}"><i class="${q.stop === 6 ? 'ri-movie-2-fill' : q.stop === 8 ? 'ri-music-2-fill' : 'ri-play-circle-fill'}" aria-hidden="true"></i><span>${q.landmarkName}</span></div><span class="mob-vid-pill">▶ VIDEO</span>`
          : `<img src="${q.mediaSrc}" alt="${q.title}" decoding="async" />`;

      card.innerHTML = `
        <div class="mob-card-media">
          ${mediaHtml}
          <span class="mob-card-stop">STOP ${String(q.stop).padStart(2, '0')}</span>
          ${q.badge ? `<span class="mob-card-ribbon">${q.badge}</span>` : ''}
        </div>
        <div class="mob-card-body">
          <h3 class="mob-card-title">${q.title}</h3>
          <div class="mob-card-foot">
            <span class="mob-card-course">${q.courseCode}</span>
            <i class="${exploredSet.has(q.id) ? 'ri-star-fill' : 'ri-star-line'} mob-card-star" aria-hidden="true"></i>
          </div>
        </div>
      `;

      card.addEventListener('click', () => {
        selectedIndex = idx;
        exploredSet.add(q.id);
        updateProgress();
        renderQuestModal(idx);
        questModal.hidden = false;
      });

      mobQuestGrid.appendChild(card);
    });

    syncMobileProgress();
  }

  function renderMobileDevView() {
    if (!mobDevWrap || !devBuilds.length) return;
    mobDevWrap.replaceChildren();
    const groups = [
      {
        title: '🚀 DEVELOPED SYSTEMS',
        cls: 'is-rel',
        items: devBuilds.map((item, idx) => ({ item, idx })).filter(x => x.item.status === 'developed')
      },
      {
        title: '🚧 GAMES IN DEVELOPMENT',
        cls: 'is-wip',
        items: devBuilds.map((item, idx) => ({ item, idx })).filter(x => x.item.status !== 'developed')
      }
    ];

    groups.forEach(group => {
      if (!group.items.length) return;
      const sec = document.createElement('div');
      const head = document.createElement('div');
      head.className = `mob-dev-group-title ${group.cls}`;
      head.innerHTML = `<span>${group.title}</span><span>${group.items.length}</span>`;
      const list = document.createElement('div');
      list.className = 'mob-dev-list';

      group.items.forEach(({ item, idx }) => {
        const isWip = item.status === 'in-development';
        const thumbSrc = item.posterSrc || item.mediaSrc;
        const card = document.createElement('article');
        card.className = 'mob-dev-card';
        card.innerHTML = `
          <div class="mob-dev-media">
            <img src="${thumbSrc}" alt="${item.title} preview" decoding="sync" loading="eager" />
            <span class="mob-dev-status ${isWip ? 'is-wip' : 'is-rel'}">${isWip ? '🚧 In Dev' : '🚀 Done'}</span>
            ${item.mediaType === 'video' ? '<span class="mob-vid-pill">▶ TRAILER</span>' : ''}
          </div>
          <div class="mob-dev-body">
            <span class="mob-dev-cat">${item.category}</span>
            <h3 class="mob-dev-title">${item.title}</h3>
            <p class="mob-dev-sum">${item.shortSummary}</p>
            <div class="mob-dev-tags">
              ${(item.stack || []).slice(0, 4).map(t => `<span class="mob-dev-tag">${t}</span>`).join('')}
            </div>
            <div class="mob-dev-foot">
              <button type="button" class="mob-dev-btn" data-mob-dev="${idx}">
                <i class="${item.mediaType === 'video' ? 'ri-play-fill' : 'ri-eye-line'}"></i>
                ${item.mediaType === 'video' ? 'Watch Trailer' : 'Inspect'}
              </button>
              ${item.demoUrl ? `<a class="mob-dev-btn is-live" href="${item.demoUrl}" target="_blank" rel="noopener noreferrer"><i class="ri-external-link-line"></i> Live</a>` : ''}
              ${item.repoUrl ? `<a class="mob-dev-btn is-repo" href="${item.repoUrl}" target="_blank" rel="noopener noreferrer"><i class="ri-github-fill"></i> GitHub</a>` : ''}
            </div>
          </div>
        `;
        card.addEventListener('click', e => {
          if (e.target.closest('a')) return;
          openDevDetailModal(idx, { fromDepot: false });
        });
        list.appendChild(card);
      });

      sec.append(head, list);
      mobDevWrap.appendChild(sec);
    });
  }

  // Mobile Filter Tabs
  mobSemBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const f = btn.dataset.mobFilter;
      mobSemBtns.forEach(b => {
        b.classList.toggle('is-active', b === btn);
        b.setAttribute('aria-selected', String(b === btn));
      });
      applyFilter(f);
      renderMobileViews();
    });
  });

  // Mobile Bottom View Switcher (Map | Quests | Dev Lab)
  mobModeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      mobActiveView = btn.dataset.mobView;
      mobModeBtns.forEach(b => {
        b.classList.toggle('is-active', b === btn);
        b.setAttribute('aria-pressed', String(b === btn));
      });
      if (mobFilterBar) mobFilterBar.hidden = mobActiveView === 'dev';
      if (mobTrackView) mobTrackView.hidden = mobActiveView !== 'map';
      if (mobGridView) mobGridView.hidden = mobActiveView !== 'quests';
      if (mobDevView) mobDevView.hidden = mobActiveView !== 'dev';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  // Sync Mobile Time / BGM / Profile buttons with Desktop controllers
  if (mobTimeBtn) {
    mobTimeBtn.addEventListener('click', () => {
      applyTimeMode(timeIndex + 1);
      const mode = timeModes[timeIndex];
      if (mobApp) mobApp.dataset.time = mode.key;
      if (mobTimeIcon) mobTimeIcon.className = mode.icon;
    });
  }
  if (mobBgmBtn && bgmToggle) {
    mobBgmBtn.addEventListener('click', () => {
      bgmToggle.click();
      window.setTimeout(() => {
        mobBgmBtn.setAttribute('aria-pressed', String(bgmEnabled));
      }, 60);
    });
  }
  if (mobProfileBtn) {
    mobProfileBtn.addEventListener('click', openProfileModal);
  }

  // ========================================================================
  // 9. INITIALIZE DESKTOP & MOBILE MAPS (after all refs & handlers are ready!)
  // ========================================================================
  buildLandmarks();
  updateProgress();
  currentDistance = findNearestTrackDistance(580, 929);
  placeTrain(currentDistance, 1);

  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get('intro') === '1') {
    startOpeningCutscene();
  } else {
    finishIntroImmediately();
  }

  renderDesktopDevLabModal();
  // Pre-warm the 4 Dev Lab thumbnails so the Desktop Depot modal renders with zero blank decode delay
  devBuilds.forEach(item => {
    const src = item.posterSrc || item.mediaSrc;
    if (src) {
      const pre = new Image();
      pre.src = src;
    }
  });
  renderMobileViews();
  renderMobileDevView();
  let wasMobileLayout = window.innerWidth <= 860;
  window.addEventListener('resize', () => {
    const nowMobile = window.innerWidth <= 860;
    if (nowMobile && !wasMobileLayout) renderMobileViews();
    wasMobileLayout = nowMobile;
  });
})();
