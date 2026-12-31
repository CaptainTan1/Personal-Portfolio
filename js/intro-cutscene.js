// ============================================================================
// TAN'S PORTFOLIO — 3-ACT 60 FPS TRUE 16-BIT PIXEL-ART OPENING CUTSCENE
// Built strictly with our pokemon-2d-pixel-art Track A pipeline (zero smooth
// vector blobs!):
//   - ACT 1: Starry GBA twilight sky + 16-bit pixel clouds + CHOREOGRAPHED
//            RAYQUAZA vs CHARIZARD AERIAL BATTLE! Both dragons fly around the
//            sky, disappear off-screen w/ anime star-glints & afterimages,
//            unleash Charizard's neon emerald-cyan DRAGON CLAW 3-slash combo,
//            Rayquaza's charged emerald-gold DRAGON PULSE beam, and Rayquaza's
//            stratospheric DRAGON ASCENT meteor dive clash!
//   - ACT 2: True 16-bit FireRed Route Bridge Scene using real pret/pokefirered
//            4-frame animated grass/flowers/water metatiles, 16-bit pixel hills,
//            clouds, FireRed oak/pine trees, X-braced wooden trestle bridge,
//            articulated Teal & Gold Express Train + official Pikachu & Eevee!
//   - ACT 3: True 16-bit Quest Town Central Station using vintage wooden canopy
//            with clock/lanterns/bench/board, real pret/pokefirered PokéCenter,
//            Clock-Tower Academy, live spinning 16-bit Ferris Wheel, cobblestone
//            platform, braking Express Train, waving Tan & Pikachu, and classic
//            FireRed Welcome Dialogue + Adventure Choices!
// ============================================================================
window.IntroCutscene = (() => {
  const overlay = document.getElementById('intro-overlay');
  const canvas = document.getElementById('intro-canvas');
  const act1Ui = document.getElementById('intro-act1-ui');
  const act2Ui = document.getElementById('intro-act2-ui');
  const act3Ui = document.getElementById('intro-act3-ui');
  const pressStartBtn = document.getElementById('intro-press-start');
  const act2NextBtn = document.getElementById('intro-act2-next');
  const soundBtn = document.getElementById('intro-sound-btn');
  const soundIcon = document.getElementById('intro-sound-icon');
  const soundLabel = document.getElementById('intro-sound-label');
  const skipBtn = document.getElementById('intro-skip-btn');
  const replayBtn = document.getElementById('intro-replay-btn');
  const dialogueTextEl = document.getElementById('intro-dialogue-text');
  const choiceBtns = Array.from(document.querySelectorAll('#intro-choice-box .intro-choice-btn'));
  const custBtn = document.getElementById('intro-open-customize');
  const profileBtn = document.getElementById('intro-open-profile');

  if (!overlay || !canvas) {
    return { start() {}, stop() {}, isActive: () => false, handleKeyDown: () => false };
  }

  const ctx = canvas.getContext('2d');
  const audio = window.QuestAudio;

  function loadImg(src) {
    const im = new Image();
    im.decoding = 'async';
    im.src = src;
    return im;
  }

  const V = '?v=23';
  const SPR = {
    // Official Animated Pokémon & Custom Cutscene Character/Train Strips
    rayquaza: { img: loadImg(`assets/cutscene/rayquaza_sheet.png${V}`), frames: 74, fw: 110, fh: 98, fps: 20 },
    charizard: { img: loadImg(`assets/cutscene/charizard_sheet.png${V}`), frames: 36, fw: 87, fh: 89, fps: 16 },
    pikachu: { img: loadImg(`assets/cutscene/pikachu_sheet.png${V}`), frames: 58, fw: 50, fh: 46, fps: 18 },
    eevee: { img: loadImg(`assets/cutscene/eevee_sheet.png${V}`), frames: 34, fw: 46, fh: 47, fps: 16 },
    tan: { img: loadImg(`assets/cutscene/tan_cutscene_sheet.png${V}`), frames: 8, fw: 48, fh: 64, fps: 10 },
    loco: { img: loadImg(`assets/cutscene/train_loco_sheet.png${V}`), frames: 4, fw: 184, fh: 78, fps: 11 },
    coach: { img: loadImg(`assets/cutscene/train_coach.png${V}`), frames: 1, fw: 140, fh: 68 },
    // True 16-Bit Pixel-Art Scenery Sheets (compiled via pokemon-2d-pixel-art skill!)
    cloudsDay: loadImg(`assets/cutscene/scenery_clouds_day.png${V}`),
    cloudsNight: loadImg(`assets/cutscene/scenery_clouds_night.png${V}`),
    hills: loadImg(`assets/cutscene/scenery_hills.png${V}`),
    valleyBg: loadImg(`assets/cutscene/scenery_valley_bg.png${V}`),
    riverFrames: loadImg(`assets/cutscene/scenery_river_frames.png${V}`),
    viaduct: loadImg(`assets/cutscene/scenery_viaduct.png${V}`),
    shoreFg: loadImg(`assets/cutscene/scenery_shore_fg.png${V}`),
    steamPuffs: loadImg(`assets/cutscene/scenery_steam.png${V}`),
    trees: loadImg(`assets/cutscene/scenery_trees.png${V}`),
    bridge: loadImg(`assets/cutscene/scenery_bridge.png${V}`),
    track: loadImg(`assets/cutscene/scenery_track.png${V}`),
    platform: loadImg(`assets/cutscene/scenery_platform.png${V}`),
    stationCanopy: loadImg(`assets/cutscene/scenery_station_canopy.png${V}`),
    // Real Compiled pret/pokefirered 4-Frame Metatile Atlases + Custom 16-Bit Landmarks!
    qtAtlas: [0, 1, 2, 3].map(f => loadImg(`assets/firered/qt-atlas-${f}.png`)),
    ferrisBase: loadImg(`assets/custom2d/ferris_base.png?v=16`),
    ferrisWheel: loadImg(`assets/custom2d/ferris_wheel_frames.png?v=16`),
    ferrisGondolas: loadImg(`assets/custom2d/ferris_gondolas.png?v=16`),
    clockAcademy: loadImg(`assets/custom2d/clock_academy.png?v=16`)
  };

  // Official Game Freak FireRed 5x5 PokéCenter Metatile Matrix
  const POKECENTER_MAT = [
    [379, 380, 381, 382, 383],
    [72, 73, 74, 75, 391],
    [80, 81, 82, 83, 399],
    [88, 89, 90, 91, 407],
    [96, 97, 98, 390, 415]
  ];

  function ready(im) {
    return Boolean(im && im.complete && im.naturalWidth > 0);
  }

  // Build a cached transparent-sky PokéCenter offscreen canvas from official qt-atlas-0.png
  // (strips the top-row FireRed mint-grass backing so the curved red roof sits cleanly against sky!)
  let pokeCenterCutout = null;
  function getPokeCenterCutout(atlasImg) {
    if (pokeCenterCutout) return pokeCenterCutout;
    if (!ready(atlasImg)) return null;
    const off = document.createElement('canvas');
    off.width = 5 * 16;
    off.height = 5 * 16;
    const octx = off.getContext('2d', { willReadFrequently: true });
    for (let ry = 0; ry < 5; ry++) {
      for (let rx = 0; rx < 5; rx++) {
        const id = POKECENTER_MAT[ry][rx];
        const sx = (id % 16) * 16;
        const sy = Math.floor(id / 16) * 16;
        octx.drawImage(atlasImg, sx, sy, 16, 16, rx * 16, ry * 16, 16, 16);
      }
    }
    const imgData = octx.getImageData(0, 0, off.width, off.height);
    const d = imgData.data;
    // Strip FireRed grass greens (#70d098 / #50b078) in the upper roof sky row & outer corners!
    for (let y = 0; y < 22; y++) {
      for (let x = 0; x < off.width; x++) {
        const i = (y * off.width + x) * 4;
        const r = d[i], g = d[i + 1], b = d[i + 2];
        if (g > r + 24 && g > b + 12) d[i + 3] = 0;
      }
    }
    octx.putImageData(imgData, 0, 0);
    pokeCenterCutout = off;
    return off;
  }

  function drawMetatile(atlasImg, id, dx, dy, sz) {
    if (!ready(atlasImg) || id < 0) return;
    const sx = (id % 16) * 16;
    const sy = Math.floor(id / 16) * 16;
    ctx.drawImage(atlasImg, sx, sy, 16, 16, Math.round(dx), Math.round(dy), Math.round(sz), Math.round(sz));
  }

  function drawStripFrame(spec, frameIdx, dx, dy, dw, dh, flipX = false, alpha = 1) {
    if (!ready(spec.img) || alpha <= 0.01) return;
    const f = ((frameIdx % spec.frames) + spec.frames) % spec.frames;
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.globalAlpha = alpha;
    if (flipX) {
      ctx.translate(Math.round(dx + dw), Math.round(dy));
      ctx.scale(-1, 1);
      ctx.drawImage(spec.img, f * spec.fw, 0, spec.fw, spec.fh, 0, 0, Math.round(dw), Math.round(dh));
    } else {
      ctx.drawImage(spec.img, f * spec.fw, 0, spec.fw, spec.fh, Math.round(dx), Math.round(dy), Math.round(dw), Math.round(dh));
    }
    ctx.restore();
  }

  // ---- STATE ----
  let active = false;
  let rafId = 0;
  let lastTs = 0;
  let act = 1;
  let actTime = 0;
  let totalTime = 0;
  let flashAlpha = 0;
  let irisProgress = -1;
  let irisCallback = null;
  let soundOn = true;
  let choiceIndex = 0;
  let act2HornPlayed = false;
  let act2PikaPlayed = false;
  let act3DialogueStarted = false;
  let typingTimer = 0;
  let typingFull = "Welcome to Quest Town! I'm Tan — BSIT4-A Script Writer & Game Dev. Choose your adventure...";
  let typingDone = false;

  // Act 1 Dragon Fight VFX pools & trail history
  const rqTrail = [];
  const chTrail = [];
  const battleSparks = [];
  const steamPuffs = [];
  let lastFightCycle = -1;
  let cycleSfxFlags = {};

  let callbacks = {
    onEnterPokemon: () => {},
    onEnterTrain: () => {},
    onOpenCustomize: () => {},
    onOpenProfile: () => {},
    onSkipToWorldSelect: () => {}
  };

  const stars = Array.from({ length: 68 }, (_, i) => ({
    rx: ((i * 73.13 + 17) % 100) / 100,
    ry: ((i * 39.71 + 7) % 66) / 100,
    sz: i % 5 === 0 ? 3 : i % 2 === 0 ? 2 : 1,
    phase: i * 0.77,
    cross: i % 7 === 0
  }));
  let shootTimer = 0.9;
  let shootingStar = null;

  let vw = 1280;
  let vh = 720;
  let dpr = 1;

  function resize() {
    const rect = overlay.getBoundingClientRect();
    vw = Math.max(320, Math.floor(rect.width || window.innerWidth));
    vh = Math.max(320, Math.floor(rect.height || window.innerHeight));
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(vw * dpr);
    canvas.height = Math.floor(vh * dpr);
    canvas.style.width = `${vw}px`;
    canvas.style.height = `${vh}px`;
  }
  window.addEventListener('resize', () => { if (active) resize(); });

  function setSound(on) {
    soundOn = on;
    if (audio) audio.setSfxEnabled(on);
    if (soundBtn) soundBtn.setAttribute('aria-pressed', String(on));
    if (soundIcon) soundIcon.className = on ? 'ri-volume-up-fill' : 'ri-volume-mute-fill';
    if (soundLabel) soundLabel.textContent = on ? 'Sound On' : 'Muted';
  }

  function setChoiceIndex(idx, blip = false) {
    if (!choiceBtns.length) return;
    choiceIndex = ((idx % choiceBtns.length) + choiceBtns.length) % choiceBtns.length;
    choiceBtns.forEach((b, i) => b.classList.toggle('is-selected', i === choiceIndex));
    if (blip && soundOn && audio) audio.playSfx('select');
  }

  function startAct3Typewriter() {
    if (act3DialogueStarted) return;
    act3DialogueStarted = true;
    clearTimeout(typingTimer);
    typingDone = false;
    if (act3Ui) act3Ui.hidden = false;
    if (dialogueTextEl) dialogueTextEl.textContent = '';
    setChoiceIndex(0, false);

    let i = 0;
    const step = () => {
      if (!active || act !== 3) return;
      i++;
      if (dialogueTextEl) dialogueTextEl.textContent = typingFull.slice(0, i);
      const ch = typingFull[i - 1];
      if (ch && /[a-zA-Z0-9]/.test(ch) && i % 3 === 1 && soundOn && audio) {
        audio.playMumbleSyllable(ch, ch === '!' ? 0.55 : 0, 8);
      }
      if (i >= typingFull.length) { typingDone = true; return; }
      typingTimer = window.setTimeout(step, ch === '!' || ch === '.' ? 115 : ch === '—' ? 95 : 22);
    };
    step();
  }

  function enterAct(nextAct) {
    act = nextAct;
    actTime = 0;
    flashAlpha = 0.88;
    rqTrail.length = 0;
    chTrail.length = 0;
    battleSparks.length = 0;
    steamPuffs.length = 0;
    lastFightCycle = -1;
    cycleSfxFlags = {};
    clearTimeout(typingTimer);

    if (act1Ui) act1Ui.hidden = nextAct !== 1;
    if (act2Ui) act2Ui.hidden = nextAct !== 2;
    if (act3Ui) act3Ui.hidden = true;
    if (replayBtn) replayBtn.hidden = nextAct !== 3;

    if (nextAct === 2) {
      act2HornPlayed = false;
      act2PikaPlayed = false;
      if (soundOn && audio) {
        audio.playSfx('open');
        audio.playSfx('rayquaza');
      }
    } else if (nextAct === 3) {
      act3DialogueStarted = false;
      if (soundOn && audio) audio.playSfx('discover');
    }
  }

  function triggerIrisExit(doneFn) {
    if (irisProgress >= 0) return;
    if (soundOn && audio) audio.playSfx('open');
    irisProgress = 0;
    irisCallback = doneFn;
  }

  function activateChoice(action) {
    if (action === 'pokemon') {
      triggerIrisExit(() => { stop(); callbacks.onEnterPokemon(); });
    } else if (action === 'train') {
      triggerIrisExit(() => { stop(); callbacks.onEnterTrain(); });
    }
  }

  // ---- HELPER: SMOOTH EASING + SPARK BURST + ANIME STAR GLINT ----
  function clamp01(v) { return Math.max(0, Math.min(1, v)); }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function easeOutCubic(t) { return 1 - Math.pow(1 - clamp01(t), 3); }
  function easeInOutQuad(t) {
    t = clamp01(t);
    return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  }

  function spawnSparkBurst(cx, cy, count, palette, speedMult = 1) {
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = (55 + Math.random() * 195) * speedMult;
      battleSparks.push({
        x: cx,
        y: cy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        life: 0.35 + Math.random() * 0.45,
        maxLife: 0.75,
        sz: 3 + Math.floor(Math.random() * 5),
        col: palette[i % palette.length]
      });
    }
  }

  function drawStarGlint(x, y, size, colMain, colCore = '#ffffff') {
    ctx.save();
    ctx.translate(Math.round(x), Math.round(y));
    ctx.fillStyle = colMain;
    // Crisp 4-point anime diamond sparkle!
    ctx.beginPath();
    ctx.moveTo(0, -size);
    ctx.lineTo(size * 0.22, -size * 0.22);
    ctx.lineTo(size, 0);
    ctx.lineTo(size * 0.22, size * 0.22);
    ctx.lineTo(0, size);
    ctx.lineTo(-size * 0.22, size * 0.22);
    ctx.lineTo(-size, 0);
    ctx.lineTo(-size * 0.22, -size * 0.22);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = colCore;
    ctx.beginPath();
    ctx.arc(0, 0, size * 0.24, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Draw Charizard's iconic glowing neon emerald-cyan DRAGON CLAW 3-slash arcs!
  function drawDragonClawSlashes(cx, cy, progress, scale) {
    const p = clamp01(progress);
    const fade = p < 0.7 ? 1 : (1 - (p - 0.7) / 0.3);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.55); // Dramatic diagonal claw rake!
    ctx.globalCompositeOperation = 'lighter';

    [-26 * scale, 0, 26 * scale].forEach((offsetY, idx) => {
      const delay = idx * 0.08;
      const lp = clamp01((p - delay) / 0.55);
      if (lp <= 0) return;
      const len = 135 * scale * easeOutCubic(lp);
      const startX = -68 * scale;
      const endX = startX + len;

      // Outer vibrant neon emerald-green dragon aura
      ctx.strokeStyle = `rgba(42, 245, 152, ${(0.88 * fade).toFixed(2)})`;
      ctx.lineWidth = Math.max(4, 15 * scale * fade * (1 - Math.abs(idx - 1) * 0.14));
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(startX, offsetY + 12 * scale);
      ctx.quadraticCurveTo((startX + endX) * 0.5, offsetY - 18 * scale, endX, offsetY + 6 * scale);
      ctx.stroke();

      // Inner electric cyan-mint slash
      ctx.strokeStyle = `rgba(110, 255, 224, ${(0.95 * fade).toFixed(2)})`;
      ctx.lineWidth = Math.max(2, 7.5 * scale * fade);
      ctx.stroke();

      // Blinding white-hot razor core
      ctx.strokeStyle = `rgba(255, 255, 255, ${fade.toFixed(2)})`;
      ctx.lineWidth = Math.max(1.5, 3 * scale * fade);
      ctx.stroke();
    });

    // Impact shockwave ring at claw strike point
    if (p < 0.65) {
      const rp = p / 0.65;
      ctx.strokeStyle = `rgba(130, 255, 210, ${(0.75 * (1 - rp)).toFixed(2)})`;
      ctx.lineWidth = Math.max(2, 4 * scale * (1 - rp));
      ctx.beginPath();
      ctx.arc(0, 0, (18 + rp * 86) * scale, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Draw Rayquaza's iconic emerald-gold DRAGON PULSE energy beam!
  function drawDragonPulseBeam(x0, y0, x1, y1, progress, scale) {
    const p = clamp01(progress);
    const widthPulse = p < 0.14 ? easeOutCubic(p / 0.14) : p > 0.78 ? (1 - (p - 0.78) / 0.22) : 1;
    const beamLen = p < 0.18 ? easeOutCubic(p / 0.18) : 1;
    const ex = lerp(x0, x1, beamLen);
    const ey = lerp(y0, y1, beamLen);
    const ang = Math.atan2(y1 - y0, x1 - x0);
    const dist = Math.hypot(ex - x0, ey - y0);

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineCap = 'round';

    // Outer emerald-jade energy wave
    ctx.strokeStyle = `rgba(36, 226, 148, ${(0.65 * widthPulse).toFixed(2)})`;
    ctx.lineWidth = (36 + Math.sin(totalTime * 36) * 5) * scale * widthPulse;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(ex, ey);
    ctx.stroke();

    // Mid imperial gold-emerald pulse core
    ctx.strokeStyle = `rgba(255, 226, 98, ${(0.82 * widthPulse).toFixed(2)})`;
    ctx.lineWidth = 18 * scale * widthPulse;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(ex, ey);
    ctx.stroke();

    // Blinding white-hot beam spine
    ctx.strokeStyle = `rgba(255, 255, 245, ${(0.98 * widthPulse).toFixed(2)})`;
    ctx.lineWidth = 7.5 * scale * widthPulse;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(ex, ey);
    ctx.stroke();

    // Concentric emerald-gold Dragon Pulse shockwave rings racing along the beam!
    ctx.translate(x0, y0);
    ctx.rotate(ang);
    for (let i = 0; i < 6; i++) {
      const rp = ((totalTime * 3.4 + i / 6) % 1);
      const rx = rp * dist;
      const rad = (14 + Math.sin(rp * Math.PI) * 14) * scale * widthPulse;
      ctx.strokeStyle = i % 2 === 0
        ? `rgba(255, 232, 112, ${(0.85 * widthPulse).toFixed(2)})`
        : `rgba(72, 255, 186, ${(0.85 * widthPulse).toFixed(2)})`;
      ctx.lineWidth = Math.max(2, 3 * scale);
      ctx.beginPath();
      ctx.ellipse(rx, 0, rad * 0.38, rad, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    // Muzzle flash flare at Rayquaza's jaws
    const mg = ctx.createRadialGradient(0, 0, 2, 0, 0, 44 * scale * widthPulse);
    mg.addColorStop(0, 'rgba(255, 255, 240, 0.95)');
    mg.addColorStop(0.45, 'rgba(64, 245, 175, 0.65)');
    mg.addColorStop(1, 'rgba(64, 245, 175, 0)');
    ctx.fillStyle = mg;
    ctx.beginPath();
    ctx.arc(0, 0, 44 * scale * widthPulse, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Draw Rayquaza's signature DRAGON ASCENT emerald-gold stratospheric meteor dive aura!
  function drawDragonAscentAura(cx, cy, ang, scale) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(ang);
    ctx.globalCompositeOperation = 'lighter';

    // Blazing emerald-gold meteor cone streaming behind Rayquaza
    const cone = ctx.createLinearGradient(45 * scale, 0, -180 * scale, 0);
    cone.addColorStop(0, 'rgba(255, 255, 230, 0.95)');
    cone.addColorStop(0.28, 'rgba(72, 255, 178, 0.78)');
    cone.addColorStop(0.65, 'rgba(255, 214, 72, 0.42)');
    cone.addColorStop(1, 'rgba(32, 180, 128, 0)');
    ctx.fillStyle = cone;
    ctx.beginPath();
    ctx.moveTo(54 * scale, 0);
    ctx.lineTo(-175 * scale, -44 * scale);
    ctx.lineTo(-140 * scale, 0);
    ctx.lineTo(-175 * scale, 44 * scale);
    ctx.closePath();
    ctx.fill();

    // 3 aerodynamic gold/emerald Mach shock-rings wrapping the dive!
    for (let i = 0; i < 3; i++) {
      const rx = 20 * scale - i * 38 * scale;
      const rr = (22 + i * 11) * scale;
      ctx.strokeStyle = i === 0 ? 'rgba(255, 252, 210, 0.9)' : 'rgba(84, 255, 188, 0.7)';
      ctx.lineWidth = Math.max(2, 3.2 * scale);
      ctx.beginPath();
      ctx.ellipse(rx, 0, rr * 0.34, rr, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Draw crisp retro pixel skill callout badge in upper sky corner (never covers title!)
  function drawSkillCallout(text, x, y, bgCol, accentCol) {
    ctx.save();
    ctx.font = `700 ${Math.max(10, Math.round(Math.min(vw, vh) * 0.021))}px "Press Start 2P", Fredoka, monospace`;
    const tw = ctx.measureText(text).width + 24;
    const th = 28;
    const bx = Math.round(Math.max(12, Math.min(vw - tw - 12, x - tw / 2)));
    const by = Math.round(y);
    ctx.fillStyle = bgCol;
    ctx.strokeStyle = accentCol;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(bx, by, tw, th, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fffdf4';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, bx + tw / 2, by + th / 2 + 1);
    ctx.restore();
  }

  // Tile a horizontal pixel-art strip cleanly across the viewport with integer scaling!
  function tileStripX(img, y, scale, scrollX = 0) {
    if (!ready(img)) return;
    const dw = Math.round(img.naturalWidth * scale);
    const dh = Math.round(img.naturalHeight * scale);
    const off = ((scrollX % dw) + dw) % dw;
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    for (let x = -off; x < vw + dw; x += dw) {
      ctx.drawImage(img, Math.round(x), Math.round(y), dw, dh);
    }
    ctx.restore();
  }

  // ---- ACT 1 RENDER: EPIC RAYQUAZA vs CHARIZARD AERIAL BATTLE BEHIND TITLE! ----
  function renderAct1(dt) {
    const isPortrait = vh > vw;
    const sc = Math.max(0.85, Math.min(vw / 640, vh / 360));
    const dragScale = isPortrait ? Math.max(1.45, vw / 245) : Math.max(2.05, Math.min(3.0, vw / 475));
    const rqW = SPR.rayquaza.fw * dragScale, rqH = SPR.rayquaza.fh * dragScale;
    const chW = SPR.charizard.fw * dragScale * 1.04, chH = SPR.charizard.fh * dragScale * 1.04;

    // 12-Second Looping Anime Fight Timeline!
    const CYCLE = 12.0;
    const cycleNum = Math.floor(actTime / CYCLE);
    if (cycleNum !== lastFightCycle) {
      lastFightCycle = cycleNum;
      cycleSfxFlags = {};
    }
    const T = actTime % CYCLE;

    // Compute dynamic flight positions, facing, visibility, camera shake & move VFX!
    let rqX = vw * 0.14, rqY = vh * 0.22, rqFlip = true, rqVis = true, rqDash = false;
    let chX = vw * 0.86, chY = vh * 0.24, chFlip = false, chVis = true, chDash = false;
    let shakeMag = 0;
    let activeVfx = null;

    const homeRqX = isPortrait ? vw * 0.22 : vw * 0.16;
    const homeRqY = isPortrait ? vh * 0.19 : vh * 0.27;
    const homeChX = isPortrait ? vw * 0.78 : vw * 0.84;
    const homeChY = isPortrait ? vh * 0.20 : vh * 0.28;

    if (T < 1.8) {
      // Phase 1: Standoff -> High-speed swooping figure-8 aerial chase across sky!
      const p = T / 1.8;
      if (p < 0.45) {
        rqX = homeRqX + Math.sin(T * 4) * 14 * sc;
        rqY = homeRqY + Math.cos(T * 3) * 10 * sc;
        chX = homeChX + Math.cos(T * 4) * 14 * sc;
        chY = homeChY + Math.sin(T * 3.5) * 10 * sc;
      } else {
        // Swoop crossover chase — Charizard banks OFF right edge!
        const sp = easeInOutQuad((p - 0.45) / 0.55);
        rqX = lerp(homeRqX, vw * 0.28, sp);
        rqY = lerp(homeRqY, vh * 0.20, sp) - Math.sin(sp * Math.PI) * 38 * sc;
        chX = lerp(homeChX, vw + chW * 0.85, sp);
        chY = lerp(homeChY, vh * 0.12, sp);
        chFlip = true; // Faces right while rocketing off-screen!
        chDash = true;
      }
    } else if (T < 3.9) {
      // Phase 2: Charizard disappears off right -> Star Glint -> DRAGON CLAW 3-slash strike!
      const p = T - 1.8; // 0..2.1
      rqX = vw * 0.28 + Math.sin(T * 3.5) * 10 * sc;
      rqY = vh * 0.21 + Math.cos(T * 3) * 8 * sc;
      rqFlip = true;

      if (p < 0.55) {
        // Charizard OFF-SCREEN -> glint spark at upper-right sky edge!
        chVis = false;
        activeVfx = { type: 'glint', x: vw * 0.92, y: vh * 0.15, col: '#48ffbe', p: p / 0.55 };
      } else if (p < 1.15) {
        // SUPERSONIC DRAGON CLAW DASH right across Rayquaza!
        const dp = easeOutCubic((p - 0.55) / 0.6);
        chX = lerp(vw + chW * 0.5, vw * 0.14, dp);
        chY = lerp(vh * 0.14, vh * 0.30, dp);
        chFlip = false;
        chDash = true;
        if (p > 0.82) {
          const sp = (p - 0.82) / 0.85;
          shakeMag = 8 * (1 - clamp01(sp));
          rqX -= easeOutCubic(clamp01(sp * 1.4)) * 34 * sc;
          rqY -= Math.sin(clamp01(sp) * Math.PI) * 18 * sc;
          activeVfx = { type: 'dragonClaw', x: vw * 0.26, y: vh * 0.22, p: sp };
          if (!cycleSfxFlags.claw) {
            cycleSfxFlags.claw = true;
            spawnSparkBurst(vw * 0.26, vh * 0.22, 26, ['#48ffbe', '#a6ffea', '#ffe45e', '#ffffff'], 1.15);
            if (soundOn && audio) audio.playSfx('charizard');
          }
        }
      } else {
        // Charizard loops smoothly back right while Dragon Claw slashes finish glowing!
        const rp = easeInOutQuad((p - 1.15) / 0.95);
        chX = lerp(vw * 0.14, homeChX, rp);
        chY = lerp(vh * 0.30, homeChY, rp) - Math.sin(rp * Math.PI) * 42 * sc;
        chFlip = rp < 0.72;
        rqX = lerp(vw * 0.21, vw * 0.16, rp);
        rqY = lerp(vh * 0.21, vh * 0.20, rp);
        const sp = (p - 0.82) / 0.85;
        if (sp < 1) activeVfx = { type: 'dragonClaw', x: vw * 0.26, y: vh * 0.22, p: sp };
      }
    } else if (T < 6.8) {
      // Phase 3: Rayquaza charges emerald-gold DRAGON PULSE beam -> Charizard shoots UP off-screen to dodge!
      const p = T - 3.9; // 0..2.9
      rqX = vw * 0.16 + Math.sin(T * 18) * (p < 0.9 ? 2.5 : 1.5);
      rqY = vh * 0.20;
      rqFlip = true;

      if (p < 0.9) {
        // Charging glowing Dragon Pulse orb in Rayquaza's jaws!
        chX = homeChX;
        chY = homeChY + Math.sin(T * 6) * 6 * sc;
        chFlip = false;
        activeVfx = { type: 'pulseCharge', x: rqX + rqW * 0.32, y: rqY - rqH * 0.04, p: p / 0.9 };
      } else if (p < 2.2) {
        // UNLEASH COLOSSAL DRAGON PULSE BEAM across the sky!
        const bp = (p - 0.9) / 1.3;
        shakeMag = bp < 0.8 ? 7 : 3;
        activeVfx = {
          type: 'dragonPulse',
          x0: rqX + rqW * 0.32,
          y0: rqY - rqH * 0.04,
          x1: vw * 1.04,
          y1: homeChY + vh * 0.06,
          p: bp
        };
        if (!cycleSfxFlags.pulse) {
          cycleSfxFlags.pulse = true;
          spawnSparkBurst(rqX + rqW * 0.32, rqY, 22, ['#48ffbe', '#ffe264', '#ffffff'], 1.2);
          if (soundOn && audio) audio.playSfx('rayquaza');
        }
        // Charizard rockets STRAIGHT UP OFF TOP OF SCREEN to dodge!
        if (bp < 0.48) {
          const dp = easeOutCubic(bp / 0.48);
          chX = lerp(homeChX, vw * 0.88, dp);
          chY = lerp(homeChY, -chH * 0.9, dp);
          chFlip = false;
          chDash = true;
        } else {
          chVis = false;
        }
      } else {
        // Charizard disappears above -> tiny sky glint before Phase 4!
        chVis = false;
        rqX = lerp(vw * 0.16, vw * 0.22, (p - 2.2) / 0.7);
        rqY = lerp(vh * 0.20, vh * 0.26, (p - 2.2) / 0.7);
      }
    } else if (T < 10.2) {
      // Phase 4: Rayquaza rockets OFF TOP into stratosphere -> DRAGON ASCENT Meteor Dive vs Charizard Clash!
      const p = T - 6.8; // 0..3.4
      if (p < 0.72) {
        // Rayquaza blasts straight UP off screen leaving vertical emerald stratosphere pillar!
        const up = easeInOutQuad(p / 0.72);
        rqX = vw * 0.22;
        rqY = lerp(vh * 0.26, -rqH * 1.1, up);
        rqFlip = true;
        rqDash = true;
        chVis = false;
        activeVfx = { type: 'ascentLaunch', x: vw * 0.22, y0: vh * 0.26, y1: 0, p: up };
      } else if (p < 1.05) {
        // BOTH dragons vanished off-screen -> Twin sky glints (emerald left, flame right)!
        rqVis = false;
        chVis = false;
        activeVfx = { type: 'dualGlint', p: (p - 0.72) / 0.33 };
      } else if (p < 1.85) {
        // DRAGON ASCENT METEOR DIVE (Rayquaza upper-left) vs BLAZING DRAGON CLAW DIVE (Charizard upper-right)!
        const dp = easeInOutQuad((p - 1.05) / 0.80);
        const clashX = vw * 0.50;
        const clashY = isPortrait ? vh * 0.20 : vh * 0.21;
        rqX = lerp(-rqW * 0.4, clashX - rqW * 0.24, dp);
        rqY = lerp(-rqH * 0.4, clashY, dp);
        rqFlip = true;
        rqDash = true;
        chX = lerp(vw + chW * 0.4, clashX + chW * 0.24, dp);
        chY = lerp(-chH * 0.4, clashY, dp);
        chFlip = false;
        chDash = true;
        activeVfx = {
          type: 'ascentDive',
          rx: rqX, ry: rqY, rAng: Math.atan2(clashY + rqH * 0.4, clashX + rqW * 0.4),
          cx: chX, cy: chY, cAng: Math.atan2(clashY + chH * 0.4, clashX - (vw + chW * 0.4))
        };
      } else {
        // EPIC MID-AIR CLASH EXPLOSION -> Rebound apart across the sky!
        const cp = (p - 1.85) / 1.55;
        const clashX = vw * 0.50;
        const clashY = isPortrait ? vh * 0.20 : vh * 0.21;
        if (!cycleSfxFlags.clash) {
          cycleSfxFlags.clash = true;
          flashAlpha = Math.max(flashAlpha, 0.52);
          spawnSparkBurst(clashX, clashY, 44, ['#48ffbe', '#ffe264', '#ff7028', '#ffffff'], 1.65);
          if (soundOn && audio) audio.playSfx('charizard');
        }
        shakeMag = cp < 0.45 ? 12 * (1 - cp / 0.45) : 0;
        const reb = easeOutCubic(clamp01((cp - 0.14) / 0.86));
        rqX = lerp(clashX - rqW * 0.22, homeRqX, reb);
        rqY = lerp(clashY, homeRqY, reb) - Math.sin(reb * Math.PI) * 24 * sc;
        chX = lerp(clashX + chW * 0.22, homeChX, reb);
        chY = lerp(clashY, homeChY, reb) - Math.sin(reb * Math.PI) * 24 * sc;
        rqFlip = true;
        chFlip = false;
        if (cp < 0.78) {
          activeVfx = { type: 'clashExplosion', x: clashX, y: clashY, p: cp / 0.78 };
        }
      }
    } else {
      // Phase 5 (10.2s–12.0s): Heroic hovering recovery before next aerial duel!
      rqX = homeRqX + Math.sin(T * 2.5) * 14 * sc;
      rqY = homeRqY + Math.cos(T * 2.2) * 10 * sc;
      chX = homeChX + Math.cos(T * 2.5) * 14 * sc;
      chY = homeChY + Math.sin(T * 2.4) * 10 * sc;
    }

    // Apply subtle anime impact camera shake!
    ctx.save();
    if (shakeMag > 0.3) {
      ctx.translate(
        Math.round((Math.random() - 0.5) * shakeMag * 2),
        Math.round((Math.random() - 0.5) * shakeMag * 2)
      );
    }

    // 1. Stepped GBA Twilight Sky Bands
    const skyBands = ['#101234', '#181a4a', '#262564', '#39327c', '#534394', '#6d54a4'];
    const bandH = Math.ceil((vh * 0.80) / skyBands.length);
    skyBands.forEach((col, i) => {
      ctx.fillStyle = col;
      ctx.fillRect(-16, i * bandH - 16, vw + 32, bandH + 4);
    });
    ctx.fillStyle = '#6d54a4';
    ctx.fillRect(-16, vh * 0.72, vw + 32, vh * 0.32);

    // 2. Twinkling pixel stars & shooting stars
    stars.forEach(st => {
      const sx = Math.round(st.rx * vw);
      const sy = Math.round(st.ry * vh);
      const tw = 0.45 + 0.55 * Math.sin(totalTime * 3.1 + st.phase);
      ctx.fillStyle = `rgba(255, 248, 206, ${tw.toFixed(2)})`;
      if (st.cross) {
        ctx.fillRect(sx - st.sz, sy, st.sz * 2 + 1, 2);
        ctx.fillRect(sx, sy - st.sz, 2, st.sz * 2 + 1);
      } else {
        ctx.fillRect(sx, sy, st.sz * 1.5, st.sz * 1.5);
      }
    });

    shootTimer -= dt;
    if (shootTimer <= 0) {
      shootingStar = {
        x: vw * (0.28 + Math.random() * 0.65),
        y: vh * (0.05 + Math.random() * 0.22),
        vx: -vw * 0.55,
        vy: vh * 0.22,
        life: 0.72
      };
      shootTimer = 2.0 + Math.random() * 1.8;
    }
    if (shootingStar) {
      shootingStar.x += shootingStar.vx * dt;
      shootingStar.y += shootingStar.vy * dt;
      shootingStar.life -= dt;
      const a = clamp01(shootingStar.life / 0.72);
      ctx.strokeStyle = `rgba(255, 236, 150, ${a})`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(shootingStar.x, shootingStar.y);
      ctx.lineTo(shootingStar.x - shootingStar.vx * 0.14, shootingStar.y - shootingStar.vy * 0.14);
      ctx.stroke();
      if (shootingStar.life <= 0) shootingStar = null;
    }

    // 3. Back 16-Bit Pixel Twilight Cloud Bank (ZERO smooth vector circles!)
    const cloudSc = Math.max(2, Math.round(sc * 2.2));
    tileStripX(SPR.cloudsNight, vh - 64 * cloudSc * 1.25, cloudSc, totalTime * 22);

    // 4. Record & Render High-Speed Sprite Afterimages + Ambient Embers/Stardust
    const rqFrame = Math.floor(totalTime * SPR.rayquaza.fps);
    const chFrame = Math.floor(totalTime * SPR.charizard.fps);

    if (rqVis && rqDash) {
      rqTrail.unshift({ x: rqX, y: rqY, f: rqFrame, flip: rqFlip, life: 0.22 });
      if (rqTrail.length > 6) rqTrail.pop();
    }
    if (chVis && chDash) {
      chTrail.unshift({ x: chX, y: chY, f: chFrame, flip: chFlip, life: 0.22 });
      if (chTrail.length > 6) chTrail.pop();
    }
    for (let i = rqTrail.length - 1; i >= 0; i--) {
      rqTrail[i].life -= dt;
      if (rqTrail[i].life <= 0) { rqTrail.splice(i, 1); continue; }
      const tr = rqTrail[i];
      drawStripFrame(SPR.rayquaza, tr.f, tr.x - rqW / 2, tr.y - rqH / 2, rqW, rqH, tr.flip, tr.life * 2.2);
    }
    for (let i = chTrail.length - 1; i >= 0; i--) {
      chTrail[i].life -= dt;
      if (chTrail[i].life <= 0) { chTrail.splice(i, 1); continue; }
      const tr = chTrail[i];
      drawStripFrame(SPR.charizard, tr.f, tr.x - chW / 2, tr.y - chH / 2, chW, chH, tr.flip, tr.life * 2.2);
    }

    // Subtle ambient dragon sparks
    if (rqVis && Math.random() < 0.55) {
      battleSparks.push({
        x: rqX + (Math.random() - 0.5) * rqW * 0.55,
        y: rqY + (Math.random() - 0.5) * rqH * 0.5,
        vx: -30 - Math.random() * 25, vy: (Math.random() - 0.5) * 20,
        life: 0.55, maxLife: 0.55, sz: 3, col: Math.random() < 0.5 ? '#52f5b2' : '#ffe264'
      });
    }
    if (chVis && Math.random() < 0.65) {
      battleSparks.push({
        x: chX + (Math.random() - 0.5) * chW * 0.45,
        y: chY + (Math.random() - 0.5) * chH * 0.45,
        vx: (Math.random() - 0.5) * 35, vy: -38 - Math.random() * 34,
        life: 0.55, maxLife: 0.55, sz: 4, col: Math.random() < 0.5 ? '#ffe264' : '#ff6a28'
      });
    }

    // Under-sprite VFX (Ascent launch pillar & dive cone!)
    if (activeVfx && activeVfx.type === 'ascentLaunch') {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const wP = 42 * sc * (1 - activeVfx.p * 0.5);
      const grad = ctx.createLinearGradient(activeVfx.x - wP, 0, activeVfx.x + wP, 0);
      grad.addColorStop(0, 'rgba(64, 255, 178, 0)');
      grad.addColorStop(0.5, 'rgba(220, 255, 236, 0.9)');
      grad.addColorStop(1, 'rgba(64, 255, 178, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(activeVfx.x - wP, 0, wP * 2, activeVfx.y0 + 30);
      ctx.restore();
    } else if (activeVfx && activeVfx.type === 'ascentDive') {
      drawDragonAscentAura(activeVfx.rx, activeVfx.ry, activeVfx.rAng, sc);
      // Charizard's blazing orange-green Dragon Claw dive aura!
      ctx.save();
      ctx.translate(activeVfx.cx, activeVfx.cy);
      ctx.rotate(activeVfx.cAng);
      ctx.globalCompositeOperation = 'lighter';
      const fCone = ctx.createLinearGradient(42 * sc, 0, -150 * sc, 0);
      fCone.addColorStop(0, 'rgba(255, 255, 220, 0.92)');
      fCone.addColorStop(0.35, 'rgba(255, 128, 42, 0.72)');
      fCone.addColorStop(0.7, 'rgba(64, 255, 180, 0.42)');
      fCone.addColorStop(1, 'rgba(255, 80, 30, 0)');
      ctx.fillStyle = fCone;
      ctx.beginPath();
      ctx.moveTo(46 * sc, 0);
      ctx.lineTo(-148 * sc, -36 * sc);
      ctx.lineTo(-115 * sc, 0);
      ctx.lineTo(-148 * sc, 36 * sc);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // 5. Render RAYQUAZA & CHARIZARD with dynamic auras!
    if (rqVis) {
      const rg = ctx.createRadialGradient(rqX, rqY, 6, rqX, rqY, rqW * 0.62);
      rg.addColorStop(0, 'rgba(72, 245, 178, 0.34)');
      rg.addColorStop(1, 'rgba(72, 245, 178, 0)');
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.arc(rqX, rqY, rqW * 0.62, 0, Math.PI * 2);
      ctx.fill();
      drawStripFrame(SPR.rayquaza, rqFrame, rqX - rqW / 2, rqY - rqH / 2, rqW, rqH, rqFlip);
    }
    if (chVis) {
      const cg = ctx.createRadialGradient(chX, chY, 6, chX, chY, chW * 0.65);
      cg.addColorStop(0, 'rgba(255, 148, 44, 0.4)');
      cg.addColorStop(1, 'rgba(255, 92, 34, 0)');
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.arc(chX, chY, chW * 0.65, 0, Math.PI * 2);
      ctx.fill();
      drawStripFrame(SPR.charizard, chFrame, chX - chW / 2, chY - chH / 2, chW, chH, chFlip);
    }

    // 6. Render Over-Sprite Battle Move VFX & Retro Skill Callout!
    if (activeVfx) {
      if (activeVfx.type === 'glint') {
        const gSz = (10 + Math.sin(activeVfx.p * Math.PI) * 28) * sc;
        drawStarGlint(activeVfx.x, activeVfx.y, gSz, activeVfx.col);
      } else if (activeVfx.type === 'dragonClaw') {
        drawDragonClawSlashes(activeVfx.x, activeVfx.y, activeVfx.p, sc);
        drawSkillCallout('DRAGON CLAW!', vw * 0.26, Math.max(58, vh * 0.05), 'rgba(14, 52, 46, 0.9)', '#48ffbe');
      } else if (activeVfx.type === 'pulseCharge') {
        const rad = (10 + easeOutCubic(activeVfx.p) * 30) * sc;
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const og = ctx.createRadialGradient(activeVfx.x, activeVfx.y, 2, activeVfx.x, activeVfx.y, rad * 1.6);
        og.addColorStop(0, 'rgba(255, 255, 240, 0.96)');
        og.addColorStop(0.45, 'rgba(64, 248, 178, 0.8)');
        og.addColorStop(0.75, 'rgba(255, 224, 88, 0.45)');
        og.addColorStop(1, 'rgba(64, 248, 178, 0)');
        ctx.fillStyle = og;
        ctx.beginPath();
        ctx.arc(activeVfx.x, activeVfx.y, rad * 1.6, 0, Math.PI * 2);
        ctx.fill();
        // Swirling inward charge motes
        for (let i = 0; i < 6; i++) {
          const a = totalTime * 8 + (i * Math.PI) / 3;
          const dist = (1 - activeVfx.p) * 58 * sc + 8;
          ctx.fillStyle = i % 2 === 0 ? '#ffe264' : '#6effd0';
          ctx.fillRect(Math.round(activeVfx.x + Math.cos(a) * dist), Math.round(activeVfx.y + Math.sin(a) * dist), 4, 4);
        }
        ctx.restore();
      } else if (activeVfx.type === 'dragonPulse') {
        drawDragonPulseBeam(activeVfx.x0, activeVfx.y0, activeVfx.x1, activeVfx.y1, activeVfx.p, sc);
        drawSkillCallout('DRAGON PULSE!', vw * 0.24, Math.max(58, vh * 0.05), 'rgba(14, 48, 42, 0.9)', '#ffe264');
      } else if (activeVfx.type === 'dualGlint') {
        const gSz = (8 + Math.sin(activeVfx.p * Math.PI) * 30) * sc;
        drawStarGlint(vw * 0.16, vh * 0.10, gSz, '#52f5b2');
        drawStarGlint(vw * 0.84, vh * 0.10, gSz, '#ff9c38');
      } else if (activeVfx.type === 'ascentDive') {
        drawSkillCallout('DRAGON ASCENT!', vw * 0.50, Math.max(58, vh * 0.05), 'rgba(16, 56, 46, 0.92)', '#ffe264');
      } else if (activeVfx.type === 'clashExplosion') {
        const p = activeVfx.p;
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        // Twin expanding emerald & golden-orange shockwave rings!
        const r1 = (24 + easeOutCubic(p) * 145) * sc;
        const r2 = (14 + easeOutCubic(p) * 95) * sc;
        const a = 1 - p;
        ctx.strokeStyle = `rgba(72, 255, 184, ${(0.9 * a).toFixed(2)})`;
        ctx.lineWidth = Math.max(2, 7 * sc * a);
        ctx.beginPath();
        ctx.arc(activeVfx.x, activeVfx.y, r1, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = `rgba(255, 206, 72, ${(0.95 * a).toFixed(2)})`;
        ctx.lineWidth = Math.max(2, 5 * sc * a);
        ctx.beginPath();
        ctx.arc(activeVfx.x, activeVfx.y, r2, 0, Math.PI * 2);
        ctx.stroke();

        // Bright clash flash + crossing Dragon Claw streaks!
        if (p < 0.5) {
          drawStarGlint(activeVfx.x, activeVfx.y, 76 * sc * (1 - p * 1.4), '#ffe264');
          drawDragonClawSlashes(activeVfx.x, activeVfx.y, p * 2, sc * 0.85);
        }
        ctx.restore();
      }
    }

    // 7. Update & Render Battle Sparks
    for (let i = battleSparks.length - 1; i >= 0; i--) {
      const sp = battleSparks[i];
      sp.x += sp.vx * dt;
      sp.y += sp.vy * dt;
      sp.life -= dt;
      if (sp.life <= 0) { battleSparks.splice(i, 1); continue; }
      ctx.globalAlpha = clamp01(sp.life / sp.maxLife);
      ctx.fillStyle = sp.col;
      const s = Math.max(2, Math.round(sp.sz * (sp.life / sp.maxLife)));
      ctx.fillRect(Math.round(sp.x), Math.round(sp.y), s, s);
    }
    ctx.globalAlpha = 1;

    // 8. Foreground 16-Bit Pixel Twilight Cloud Bank
    tileStripX(SPR.cloudsNight, vh - 64 * cloudSc * 0.72, cloudSc, totalTime * 42 + 128);
    ctx.restore();
  }

  // ---- ACT 2 RENDER: COHESIVE 16-BIT EMERALD VALLEY, SPARKLING RIVER & VIADUCT ----
  function renderAct2(dt) {
    const isPortrait = vh > vw;
    const sc = Math.max(0.85, Math.min(vw / 560, vh / 315));
    const pxScale = isPortrait ? 2 : Math.max(3, Math.min(4, Math.round(vw / 380))); // Crisp integer GBA zoom!
    const tilePx = 16 * Math.max(2, Math.min(3, Math.round(vw / 460)));

    // Harmonized 3-Plane Vertical Composition (Sky -> Valley/Far Shore -> Sparkling River + Viaduct -> Meadow)
    const waterTopY = Math.round(vh * (isPortrait ? 0.38 : 0.41));
    const riverH = Math.round(72 * pxScale);
    const waterBotY = Math.min(Math.round(vh * 0.77), waterTopY + riverH);
    const actualRiverH = Math.max(120, waterBotY - waterTopY);
    const viaductY = Math.round(waterTopY + actualRiverH * 0.20); // Calm emerald-reflecting lake gleams ABOVE deck!
    const viaductScale = Math.max(2, Math.round((actualRiverH * 0.82) / 58));

    if (!act2HornPlayed && actTime > 0.65) {
      act2HornPlayed = true;
      if (soundOn && audio) audio.playTrainHorn();
    }
    if (!act2PikaPlayed && actTime > 1.85) {
      act2PikaPlayed = true;
      if (soundOn && audio) audio.playSfx('pikachu');
    }

    // 1. Stepped 16-Bit Sunlit Morning Azure Sky Bands (palette-matched to the river & mountains!)
    const skyBands = ['#44a4e8', '#64c2f6', '#8edbff', '#baf0ff', '#dff7ff'];
    const sbH = Math.ceil((waterTopY + 8) / skyBands.length);
    skyBands.forEach((c, i) => {
      ctx.fillStyle = c;
      ctx.fillRect(0, i * sbH, vw, sbH + 2);
    });

    // Crisp Pixel-Snapped Morning Sun Glowing Gently in Upper-Right Sky!
    const sunX = Math.round(vw * 0.80);
    const sunY = Math.round(waterTopY * 0.34);
    const sunU = Math.max(3, pxScale);
    const drawPxDisc = (cx, cy, r, col) => {
      ctx.fillStyle = col;
      for (let py = -r; py <= r; py += sunU) {
        const half = Math.floor(Math.sqrt(Math.max(0, r * r - py * py)) / sunU) * sunU;
        if (half > 0) ctx.fillRect(cx - half, cy + py, half * 2, sunU);
      }
    };
    drawPxDisc(sunX, sunY, Math.round(16 * sunU), 'rgba(232, 250, 255, 0.55)');
    drawPxDisc(sunX, sunY, Math.round(10 * sunU), '#fff6c2');
    drawPxDisc(sunX, sunY, Math.round(6 * sunU), '#fffef0');

    // Crisp 16-Bit Daytime Pixel Clouds drifting softly!
    if (ready(SPR.cloudsDay)) {
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      const cSc = Math.max(2, Math.min(3, pxScale));
      const cw = 64 * cSc, ch = 44 * cSc;
      for (let i = 0; i < 6; i++) {
        const speed = 10 + (i % 3) * 5;
        const cx = (((i * 235 * sc) - totalTime * speed) % (vw + cw * 2) + (vw + cw * 2)) % (vw + cw * 2) - cw;
        const cy = Math.round(vh * (0.04 + (i % 3) * 0.065));
        ctx.drawImage(SPR.cloudsDay, (i % 3) * 64, 0, 64, 44, Math.round(cx), cy, cw, ch);
      }
      ctx.restore();
    }

    // 2. Seamless 16-Bit Misty Cerulean Mountains + Rolling Emerald Hills + Far Forested Shoreline!
    const valSc = Math.max(2, Math.min(4, Math.round((waterTopY * 0.88) / 76)));
    tileStripX(SPR.valleyBg, waterTopY - 76 * valSc + 1, valSc, totalTime * 7);

    // 3. 4-FRAME ANIMATED HORIZONTAL-PERSPECTIVE SPARKLING CERULEAN-AQUA RIVER!
    const animF = ((Math.floor(totalTime * 3.5) % 4) + 4) % 4;
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    if (ready(SPR.riverFrames)) {
      const cellW = 256, cellH = 72;
      const drawW = Math.round(cellW * pxScale);
      const drawH = actualRiverH + Math.round(6 * pxScale);
      const scrollX = Math.round((totalTime * 14) % drawW);
      for (let x = -scrollX; x < vw + drawW; x += drawW) {
        ctx.drawImage(SPR.riverFrames, animF * cellW, 0, cellW, cellH, Math.round(x), waterTopY, drawW, drawH);
      }
    }

    // 4. Shimmering Moving Water Reflection of the Passing Express Train Under the Viaduct!
    const tScale = isPortrait ? Math.max(1.0, vw / 290) : Math.max(1.45, Math.min(2.25, vw / 585));
    const locoW = SPR.loco.fw * tScale, locoH = SPR.loco.fh * tScale;
    const coachW = SPR.coach.fw * tScale, coachH = SPR.coach.fh * tScale;
    const pTrain = Math.min(1.15, actTime / 4.35);
    const locoX = -locoW * 0.45 + pTrain * (vw + locoW * 1.45);
    const railFootY = viaductY + Math.round(10 * viaductScale);
    const locoY = railFootY - locoH;
    const coachY = railFootY - coachH;

    // Soft pixel-rippled teal & warm-window reflection dancing across the water surface!
    const reflTopY = viaductY + Math.round(18 * viaductScale);
    const reflH = Math.max(16, Math.round(actualRiverH * 0.42));
    const trainLeftX = locoX - coachW * 1.94;
    const trainSpanW = locoW + coachW * 1.94;
    const q = Math.max(3, pxScale);
    for (let ry = 0; ry < reflH; ry += q * 2) {
      const waveOff = Math.round(Math.sin(totalTime * 5 + ry * 0.28) * q * 1.5);
      const alpha = Math.max(0.06, 0.24 * (1 - ry / reflH));
      ctx.fillStyle = `rgba(18, 96, 108, ${alpha.toFixed(2)})`;
      ctx.fillRect(Math.round(trainLeftX + waveOff), Math.round(reflTopY + ry), Math.round(trainSpanW), q);
      // Warm golden window glints rippling on the water!
      ctx.fillStyle = `rgba(255, 232, 132, ${(alpha * 0.72).toFixed(2)})`;
      for (let gx = trainLeftX + 18 * tScale; gx < locoX + locoW * 0.55; gx += 34 * tScale) {
        ctx.fillRect(Math.round(gx + waveOff * 1.3), Math.round(reflTopY + ry), Math.round(14 * tScale), q);
      }
    }

    // 5. Seamless 16-Bit Arched Stone-Masonry & Timber-Deck Railway Viaduct!
    if (ready(SPR.viaduct)) {
      const vW = 96 * viaductScale;
      const vH = 58 * viaductScale;
      const startVx = -Math.round((vW * 0.25));
      for (let x = startVx; x < vw + vW; x += vW) {
        ctx.drawImage(SPR.viaduct, Math.round(x), viaductY, vW, vH);
      }
    }

    // 6. Crisp 16-Bit Pixel-Art Rounded Steam Puffs Rising From Smokestack (ZERO blurry squares!)
    if (Math.random() < 0.75) {
      steamPuffs.push({
        x: locoX + locoW * 0.80,
        y: locoY + locoH * 0.05,
        vx: -46 - Math.random() * 28,
        vy: -28 - Math.random() * 20,
        age: 0,
        maxLife: 1.05 + Math.random() * 0.25
      });
    }
    for (let i = steamPuffs.length - 1; i >= 0; i--) {
      const sp = steamPuffs[i];
      sp.x += sp.vx * dt;
      sp.y += sp.vy * dt;
      sp.age += dt;
      if (sp.age >= sp.maxLife) { steamPuffs.splice(i, 1); continue; }
      const prog = sp.age / sp.maxLife;
      const cell = Math.min(3, Math.floor(prog * 4));
      const sz = Math.round((16 + prog * 14) * tScale * 0.95);
      ctx.globalAlpha = prog < 0.72 ? 0.96 : Math.max(0, (1 - prog) / 0.28);
      if (ready(SPR.steamPuffs)) {
        ctx.drawImage(SPR.steamPuffs, cell * 16, 0, 16, 16, Math.round(sp.x - sz / 2), Math.round(sp.y - sz / 2), sz, sz);
      }
    }
    ctx.globalAlpha = 1;

    // 7. 4-Frame Articulated Teal & Gold Express Locomotive + Coaches!
    drawStripFrame(SPR.coach, 0, locoX - coachW * 1.94, coachY, coachW, coachH, false);
    drawStripFrame(SPR.coach, 0, locoX - coachW * 0.96, coachY, coachW, coachH, false);
    drawStripFrame(SPR.loco, Math.floor(actTime * SPR.loco.fps), locoX, locoY, locoW, locoH, false);

    // Subtle warm golden locomotive headlight cone
    const hlX = locoX + locoW * 0.90, hlY = locoY + locoH * 0.28;
    const hlG = ctx.createLinearGradient(hlX, hlY, hlX + 95 * tScale, hlY);
    hlG.addColorStop(0, 'rgba(255, 248, 168, 0.38)');
    hlG.addColorStop(1, 'rgba(255, 248, 168, 0)');
    ctx.fillStyle = hlG;
    ctx.beginPath();
    ctx.moveTo(hlX, hlY - 5 * tScale);
    ctx.lineTo(hlX + 95 * tScale, hlY - 20 * tScale);
    ctx.lineTo(hlX + 95 * tScale, hlY + 22 * tScale);
    ctx.lineTo(hlX, hlY + 5 * tScale);
    ctx.fill();

    // 8. FOREGROUND: Authentic Animated pret/pokefirered Meadow + Organic Grassy Riverbank Lip!
    const atlasImg = SPR.qtAtlas[animF] || SPR.qtAtlas[0];
    const shoreSc = Math.max(2, Math.min(3, pxScale));
    const shoreLipY = waterBotY - Math.round(11 * shoreSc);
    const meadowStartY = shoreLipY + Math.round(18 * shoreSc);
    const cols = Math.ceil(vw / tilePx) + 1;
    const rows = Math.ceil((vh - meadowStartY) / tilePx) + 2;
    for (let r = 0; r < rows; r++) {
      const dy = meadowStartY + r * tilePx;
      for (let c = 0; c < cols; c++) {
        const dx = c * tilePx;
        const h = ((c * 37 + r * 73) % 29);
        let id = 1;
        if (h === 2 || h === 11) id = 8;
        else if (h === 5 || h === 19) id = 9;
        else if (h === 8) id = 16;
        else if (h === 15) id = 17;
        else if (h === 23 || (r === 1 && c % 7 === 2)) id = 4; // Animated FireRed wildflowers!
        drawMetatile(atlasImg, id, dx, dy, tilePx);
      }
    }
    // Organic Grassy Riverbank Lip w/ Mossy Stones, Reeds & Cattails uniting River -> Meadow!
    tileStripX(SPR.shoreFg, shoreLipY, shoreSc, 0);

    // Framing Foreground FireRed Oak & Pine Trees tucked at far left & far right meadow edges!
    if (ready(SPR.trees)) {
      const trSc = Math.max(2, Math.min(3, Math.round(vw / 440)));
      const tw = 32 * trSc, th = 48 * trSc;
      const treeY = Math.round(meadowStartY - th * 0.45);
      // Left meadow grove
      ctx.drawImage(SPR.trees, 0, 0, 32, 48, Math.round(-tw * 0.25), treeY, tw, th);
      ctx.drawImage(SPR.trees, 32, 0, 32, 48, Math.round(tw * 0.58), treeY + Math.round(10 * trSc), tw, th);
      // Right meadow grove (framing behind Pikachu & Eevee cleanly without overlapping!)
      if (!isPortrait) {
        ctx.drawImage(SPR.trees, 32, 0, 32, 48, Math.round(vw - tw * 0.82), treeY, tw, th);
      }
    }
    ctx.restore();

    // 9. Official Animated 58-Frame PIKACHU & 34-Frame EEVEE Cheering on the Meadow Overlook!
    const pokeScale = isPortrait ? Math.max(1.45, vw / 225) : Math.max(1.9, Math.min(2.65, vw / 495));
    const pHop = Math.abs(Math.sin(actTime * 5.2)) * 11 * sc;
    const eHop = Math.abs(Math.sin(actTime * 4.8 + 1.1)) * 9 * sc;
    const pkW = SPR.pikachu.fw * pokeScale, pkH = SPR.pikachu.fh * pokeScale;
    const evW = SPR.eevee.fw * pokeScale, evH = SPR.eevee.fh * pokeScale;
    const groundY = Math.min(vh - Math.round(58 * sc), Math.round(meadowStartY + (vh - meadowStartY) * 0.45));
    const pkX = vw * (isPortrait ? 0.56 : 0.68), pkY = groundY - pkH * 0.62 - pHop;
    const evX = vw * (isPortrait ? 0.76 : 0.80), evY = groundY - evH * 0.60 - eHop;

    ctx.fillStyle = 'rgba(20, 56, 38, 0.28)';
    ctx.beginPath();
    ctx.ellipse(pkX + pkW * 0.5, groundY + pkH * 0.34, pkW * 0.32, 6 * sc, 0, 0, Math.PI * 2);
    ctx.ellipse(evX + evW * 0.5, groundY + evH * 0.34, evW * 0.32, 6 * sc, 0, 0, Math.PI * 2);
    ctx.fill();

    drawStripFrame(SPR.pikachu, Math.floor(totalTime * SPR.pikachu.fps), pkX, pkY, pkW, pkH, false);
    drawStripFrame(SPR.eevee, Math.floor(totalTime * SPR.eevee.fps), evX, evY, evW, evH, false);

    if (actTime > 1.2) {
      ctx.font = `900 ${Math.round(18 * sc)}px Fredoka, sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillStyle = '#fffdf4';
      ctx.fillText('♪', pkX + pkW * 0.5, pkY - 8 - Math.sin(actTime * 4) * 5);
      ctx.fillStyle = '#ffe048';
      ctx.fillText('✨', evX + evW * 0.5, evY - 8 - Math.cos(actTime * 4) * 5);
    }

    if (actTime >= 4.65) enterAct(3);
  }

  // ---- ACT 3 RENDER: TRUE 16-BIT QUEST TOWN CENTRAL STATION (ZERO VECTOR BLOBS!) ----
  function renderAct3(dt) {
    const isPortrait = vh > vw;
    const sc = Math.max(0.82, Math.min(vw / 560, vh / 315));
    const pxScale = isPortrait ? 2 : Math.max(2, Math.round(vw / 480));
    const tilePx = 16 * pxScale;
    const skylineY = Math.round(vh * (isPortrait ? 0.43 : 0.50));
    const trackY = Math.round(vh * (isPortrait ? 0.51 : 0.59));
    const platY = trackY + Math.round(20 * pxScale);

    // 1. Stepped 16-Bit Daytime Sky Bands + Crisp 16-Bit Pixel Clouds!
    const skyBands = ['#58b8f0', '#74caf8', '#96dcff', '#bcebff', '#dff6ff'];
    const sbH = Math.ceil((skylineY + 12) / skyBands.length);
    skyBands.forEach((c, i) => {
      ctx.fillStyle = c;
      ctx.fillRect(0, i * sbH, vw, sbH + 2);
    });

    if (ready(SPR.cloudsDay)) {
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      const cw = 64 * pxScale, ch = 44 * pxScale;
      for (let i = 0; i < 5; i++) {
        const cx = (((i * 260 * sc) + totalTime * 10) % (vw + cw * 2)) - cw;
        const cy = Math.round(vh * (0.04 + (i % 3) * 0.07));
        ctx.drawImage(SPR.cloudsDay, (i % 3) * 64, 0, 64, 44, Math.round(cx), cy, cw, ch);
      }
      ctx.restore();
    }

    // Distant 16-Bit Rolling Emerald Hills peeking cleanly behind Quest Town!
    tileStripX(SPR.hills, skylineY - 38 * pxScale, pxScale, 42);

    // 2. Real Animated pret/pokefirered Grass Strip Grounding EVERY Skyline Landmark!
    const animF = ((Math.floor(totalTime * 3.5) % 4) + 4) % 4;
    const atlasImg = SPR.qtAtlas[animF] || SPR.qtAtlas[0];
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    const grassRows = Math.ceil((trackY - skylineY) / tilePx) + 1;
    const cols = Math.ceil(vw / tilePx) + 1;
    for (let r = 0; r < grassRows; r++) {
      for (let c = 0; c < cols; c++) {
        const id = ((c * 17 + r * 31) % 11 === 0) ? 8 : ((c * 13 + r * 19) % 17 === 0) ? 4 : 1;
        drawMetatile(atlasImg, id, c * tilePx, skylineY + r * tilePx, tilePx);
      }
    }

    // Background FireRed Oak & Pine Trees framing the town skyline cleanly
    if (ready(SPR.trees)) {
      const tw = 32 * pxScale, th = 48 * pxScale;
      const treeSpots = isPortrait ? [0.46, 0.90] : [0.43, 0.50, 0.93];
      treeSpots.forEach((rx, idx) => {
        ctx.drawImage(SPR.trees, (idx % 2) * 32, 0, 32, 48, Math.round(vw * rx), Math.round(trackY - th + 6 * pxScale), tw, th);
      });
    }

    // 3. LIVE SPINNING 16-BIT FERRIS WHEEL + OFFICIAL pret/pokefirered POKECENTER + CLOCK ACADEMY!
    const fwTile = Math.round(14 * pxScale);
    const fwX = Math.round(vw * (isPortrait ? 0.44 : 0.49));
    const fwY = Math.round(trackY - fwTile * 5.2);
    if (ready(SPR.ferrisBase)) ctx.drawImage(SPR.ferrisBase, fwX, fwY, fwTile * 6, fwTile * 6);
    const hubX = fwX + fwTile * 3.0;
    const hubY = fwY + fwTile * 2.25;
    const wAng = totalTime * 0.45;
    const per = Math.PI / 4;
    const fIdx = Math.floor((((wAng % per) + per) % per) / per * 12) % 12;
    if (ready(SPR.ferrisWheel)) {
      const ws = fwTile * 5;
      ctx.drawImage(SPR.ferrisWheel, fIdx * 80, 0, 80, 80, Math.round(hubX - ws / 2), Math.round(hubY - ws / 2), ws, ws);
    }
    if (ready(SPR.ferrisGondolas)) {
      const rad = fwTile * 2.0;
      for (let i = 0; i < 8; i++) {
        const a = wAng + (i * Math.PI) / 4;
        const gx = Math.round(hubX + Math.cos(a) * rad - fwTile / 2);
        const gy = Math.round(hubY + Math.sin(a) * rad - fwTile * 0.08);
        ctx.drawImage(SPR.ferrisGondolas, (i % 4) * 16, 0, 16, 16, gx, gy, fwTile, fwTile);
      }
    }

    // OFFICIAL Game Freak FireRed 5x5 POKECENTER grounded flush on the grass (transparent sky cutout!)
    const pcTile = Math.round(13 * pxScale);
    const pcX = Math.round(vw * (isPortrait ? 0.72 : 0.67));
    const pcY = Math.round(trackY - pcTile * 4.85);
    const pcImg = getPokeCenterCutout(atlasImg);
    if (pcImg) {
      ctx.drawImage(pcImg, pcX, pcY, pcTile * 5, pcTile * 5);
    }

    // Crisp 16-Bit Brick Clock-Tower Academy on desktop right skyline (matching Panel 3 brick town!)
    if (!isPortrait && ready(SPR.clockAcademy)) {
      const acW = Math.round(112 * pxScale * 0.84);
      const acH = Math.round(96 * pxScale * 0.84);
      ctx.drawImage(SPR.clockAcademy, Math.round(vw * 0.81), Math.round(trackY - acH + 4 * pxScale), acW, acH);
    }

    // 4. TRUE 16-BIT VINTAGE WOODEN QUEST TOWN STATION CANOPY (Left Side!)
    if (ready(SPR.stationCanopy)) {
      const stSc = isPortrait ? pxScale * 0.82 : pxScale * 1.08;
      const stW = Math.round(224 * stSc);
      const stH = Math.round(104 * stSc);
      ctx.drawImage(SPR.stationCanopy, Math.round(vw * 0.01), Math.round(trackY - stH + 8 * stSc), stW, stH);
    }

    // 5. Seamless 16-Bit Ballasted Rail Track!
    if (ready(SPR.track)) {
      const tw = 32 * pxScale, th = 24 * pxScale;
      for (let x = 0; x < vw + tw; x += tw) {
        ctx.drawImage(SPR.track, Math.round(x), trackY, tw, th);
      }
    }
    ctx.restore();

    // 6. Braking 4-Frame Teal & Gold Express Locomotive + 2 Coaches!
    const tScale = isPortrait ? Math.max(1.0, vw / 310) : Math.max(1.45, Math.min(2.15, vw / 620));
    const locoW = SPR.loco.fw * tScale, locoH = SPR.loco.fh * tScale;
    const coachW = SPR.coach.fw * tScale, coachH = SPR.coach.fh * tScale;
    const brakeT = Math.min(1, actTime / 1.45);
    const easeOut = 1 - Math.pow(1 - brakeT, 3);
    const stopX = Math.round(vw * 0.05);
    const locoX = stopX + (1 - easeOut) * (vw * 0.65);
    const trainFootY = trackY + Math.round(14 * pxScale);
    const locoY = trainFootY - locoH;
    const coachY = trainFootY - coachH;

    // Gentle pixel steam wisps from parked engine!
    if (Math.random() < (brakeT < 1 ? 0.65 : 0.16)) {
      steamPuffs.push({
        x: locoX + locoW * 0.20,
        y: locoY + locoH * 0.06,
        vx: 14 + Math.random() * 14,
        vy: -24 - Math.random() * 18,
        r: (4 + Math.random() * 4) * tScale * 0.5,
        life: 1.05
      });
    }
    for (let i = steamPuffs.length - 1; i >= 0; i--) {
      const sp = steamPuffs[i];
      sp.x += sp.vx * dt;
      sp.y += sp.vy * dt;
      sp.r += 9 * dt;
      sp.life -= dt;
      if (sp.life <= 0) { steamPuffs.splice(i, 1); continue; }
      const a = Math.min(0.85, sp.life * 0.72);
      const q = Math.max(3, pxScale);
      const sz = Math.round((sp.r * 2) / q) * q;
      ctx.fillStyle = `rgba(255, 255, 255, ${a.toFixed(2)})`;
      ctx.fillRect(Math.round((sp.x - sz / 2) / q) * q, Math.round((sp.y - sz / 2) / q) * q, sz, sz);
    }

    const wheelFrame = brakeT < 1 ? Math.floor((1 - brakeT) * 16) : 0;
    drawStripFrame(SPR.coach, 0, locoX + locoW * 0.96 + coachW * 0.96, coachY, coachW, coachH, true);
    drawStripFrame(SPR.coach, 0, locoX + locoW * 0.96, coachY, coachW, coachH, true);
    drawStripFrame(SPR.loco, wheelFrame, locoX, locoY, locoW, locoH, true);

    // 7. True 16-Bit Tiled Cobblestone Station Platform (scenery_platform.png)!
    if (ready(SPR.platform)) {
      ctx.save();
      ctx.imageSmoothingEnabled = false;
      const pw = 32 * pxScale, ph = 48 * pxScale;
      // Top coping + stone slabs
      for (let x = 0; x < vw + pw; x += pw) {
        ctx.drawImage(SPR.platform, Math.round(x), platY, pw, ph);
      }
      // Tile stone slabs below if platform extends deeper (e.g., portrait phones!)
      const slabY0 = platY + ph;
      const slabSrcH = 38;
      const slabDstH = slabSrcH * pxScale;
      for (let y = slabY0; y < vh + slabDstH; y += slabDstH) {
        for (let x = 0; x < vw + pw; x += pw) {
          ctx.drawImage(SPR.platform, 0, 10, 32, slabSrcH, Math.round(x), Math.round(y), pw, slabDstH);
        }
      }
      ctx.restore();
    }

    // 8. 8-Frame Animated Cutscene Tan + Official 58-Frame Pikachu Walking & Waving!
    if (actTime > 0.85) {
      const walkT = Math.min(1, (actTime - 0.85) / 1.15);
      const tanSc = isPortrait ? Math.max(1.65, vw / 225) : Math.max(2.05, Math.min(2.75, vw / 505));
      const tanW = SPR.tan.fw * tanSc, tanH = SPR.tan.fh * tanSc;
      const startX = isPortrait ? vw * 0.14 : vw * 0.24;
      const destX = isPortrait ? vw * 0.24 : vw * 0.34;
      const tanX = startX + (destX - startX) * walkT;
      const footY = platY + Math.round((isPortrait ? 40 : 38) * sc);
      const tanY = footY - tanH;

      ctx.fillStyle = 'rgba(24, 38, 46, 0.28)';
      ctx.beginPath();
      ctx.ellipse(tanX + tanW * 0.5, footY - 3, tanW * 0.32, 6 * sc, 0, 0, Math.PI * 2);
      ctx.fill();

      const tanFrame = walkT < 1 ? Math.floor(actTime * 11) % 6 : 6 + (Math.floor(actTime * 4) % 2);
      drawStripFrame(SPR.tan, tanFrame, tanX, tanY, tanW, tanH, false);

      const pkSc = tanSc * 0.84;
      const pkW = SPR.pikachu.fw * pkSc, pkH = SPR.pikachu.fh * pkSc;
      const pkX = tanX + tanW * 0.92;
      const pkHop = walkT < 1 ? Math.abs(Math.sin(actTime * 8)) * 7 : 0;
      const pkY = footY - pkH * 0.92 - pkHop;
      ctx.fillStyle = 'rgba(24, 38, 46, 0.24)';
      ctx.beginPath();
      ctx.ellipse(pkX + pkW * 0.5, footY - 3, pkW * 0.30, 5 * sc, 0, 0, Math.PI * 2);
      ctx.fill();
      drawStripFrame(SPR.pikachu, Math.floor(totalTime * SPR.pikachu.fps), pkX, pkY, pkW, pkH, false);
    }

    if (actTime >= 1.35 && !act3DialogueStarted) startAct3Typewriter();
  }

  // ---- MAIN 60 FPS CUTSCENE LOOP ----
  function tick(ts) {
    if (!active) return;
    rafId = requestAnimationFrame(tick);
    const dt = lastTs ? Math.max(0, Math.min(0.05, (ts - lastTs) / 1000)) : 0.016;
    lastTs = ts;
    totalTime += dt;
    actTime += dt;

    ctx.save();
    ctx.scale(dpr, dpr);

    if (act === 1) renderAct1(dt);
    else if (act === 2) renderAct2(dt);
    else renderAct3(dt);

    if (flashAlpha > 0) {
      ctx.fillStyle = `rgba(255, 253, 240, ${flashAlpha.toFixed(3)})`;
      ctx.fillRect(0, 0, vw, vh);
      flashAlpha = Math.max(0, flashAlpha - dt * 2.4);
    }

    if (irisProgress >= 0) {
      irisProgress += dt * 2.3;
      const p = Math.min(1, irisProgress);
      const maxR = Math.hypot(vw, vh) * 0.65;
      const curR = Math.max(0, maxR * (1 - p));
      ctx.fillStyle = '#0d1b2a';
      ctx.beginPath();
      ctx.rect(0, 0, vw, vh);
      ctx.arc(vw / 2, vh / 2, curR, 0, Math.PI * 2, true);
      ctx.fill();
      if (irisProgress >= 1.05) {
        const fn = irisCallback;
        irisProgress = -1;
        irisCallback = null;
        ctx.restore();
        if (typeof fn === 'function') fn();
        return;
      }
    }

    ctx.restore();
  }

  function start(opts = {}) {
    callbacks = { ...callbacks, ...opts };
    active = true;
    totalTime = 0;
    lastTs = 0;
    irisProgress = -1;
    irisCallback = null;
    document.body.classList.add('is-intro-active');
    overlay.hidden = false;
    overlay.classList.remove('is-fading');
    resize();
    enterAct(1);
    flashAlpha = 0.35;
    cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(tick);
  }

  function stop() {
    active = false;
    clearTimeout(typingTimer);
    cancelAnimationFrame(rafId);
    document.body.classList.remove('is-intro-active');
    overlay.hidden = true;
    overlay.classList.remove('is-fading');
  }

  function handleKeyDown(e) {
    if (!active) return false;
    const k = e.key.toLowerCase();
    if (act === 1) {
      if (k === 'enter' || k === ' ' || k === 'e') { e.preventDefault(); enterAct(2); return true; }
    } else if (act === 2) {
      if (k === 'enter' || k === ' ' || k === 'e') { e.preventDefault(); enterAct(3); return true; }
    } else if (act === 3) {
      if (k === 'arrowup' || k === 'w') { e.preventDefault(); setChoiceIndex(choiceIndex - 1, true); return true; }
      if (k === 'arrowdown' || k === 's') { e.preventDefault(); setChoiceIndex(choiceIndex + 1, true); return true; }
      if (k === 'enter' || k === ' ' || k === 'e') {
        e.preventDefault();
        if (!typingDone && dialogueTextEl) {
          clearTimeout(typingTimer);
          typingDone = true;
          dialogueTextEl.textContent = typingFull;
        } else {
          const btn = choiceBtns[choiceIndex];
          if (btn) activateChoice(btn.dataset.introChoice);
        }
        return true;
      }
    }
    return false;
  }

  if (pressStartBtn) pressStartBtn.addEventListener('click', () => enterAct(2));
  if (act1Ui) act1Ui.addEventListener('click', e => { if (!e.target.closest('button')) enterAct(2); });
  if (act2NextBtn) act2NextBtn.addEventListener('click', () => enterAct(3));
  if (act2Ui) act2Ui.addEventListener('click', () => enterAct(3));
  canvas.addEventListener('click', () => {
    if (!active) return;
    if (act === 1) enterAct(2);
    else if (act === 2) enterAct(3);
  });

  choiceBtns.forEach((btn, idx) => {
    btn.addEventListener('mouseenter', () => setChoiceIndex(idx, false));
    btn.addEventListener('focus', () => setChoiceIndex(idx, false));
    btn.addEventListener('click', () => activateChoice(btn.dataset.introChoice));
  });

  if (soundBtn) soundBtn.addEventListener('click', () => setSound(!soundOn));
  if (replayBtn) replayBtn.addEventListener('click', () => enterAct(1));
  if (skipBtn) {
    skipBtn.addEventListener('click', () => {
      if (soundOn && audio) audio.playSfx('select');
      stop();
      callbacks.onSkipToWorldSelect();
    });
  }
  if (custBtn) custBtn.addEventListener('click', () => callbacks.onOpenCustomize());
  if (profileBtn) profileBtn.addEventListener('click', () => callbacks.onOpenProfile());

  return {
    start,
    stop,
    enterAct,
    isActive: () => active,
    getAct: () => act,
    handleKeyDown
  };
})();
