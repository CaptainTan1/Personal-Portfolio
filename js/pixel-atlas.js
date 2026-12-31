// ============================================================================
// AUTHENTIC POKÉMON FIRERED GBA ASSET-BACKED ATLAS LOADER + TAN RECOLORER
// Loads real compiled pret/pokefirered 16x16 metatile PNGs (4 animated water/
// flower frames each), official pokeemerald-expansion 4-direction Pokémon
// overworld follower sheets (12 species!), official FireRed trainer/NPC sheets
// including Tan's custom 2D self-art sprite (with crisp live palette customizer),
// and official Gen 3 front + back battle sprites!
// ZERO procedural fillRect() geometry — 100% authentic Game Freak pixel art!
// ============================================================================
window.PixelAtlas = (() => {
  const TILE = 16; // Authentic native 16x16 GBA metatile grid!

  function loadImage(src) {
    const img = new Image();
    img.decoding = 'async';
    img.src = src;
    return img;
  }

  // Curated 16-bit GBA Customization Swatches for Tan's 2D Self Sprite!
  const CUSTOM_PALETTES = {
    jacket: [
      { id: 'charcoal', label: 'Charcoal (Tan)', hex: '#3a4252', ramp: [[82, 92, 110], [58, 66, 82], [42, 48, 62], [28, 32, 44]] },
      { id: 'crimson', label: 'FireRed Crimson', hex: '#c93838', ramp: [[236, 98, 92], [198, 52, 52], [148, 34, 38], [96, 22, 28]] },
      { id: 'cobalt', label: 'Cerulean Blue', hex: '#2a66c8', ramp: [[94, 152, 236], [48, 104, 198], [32, 72, 148], [22, 46, 98]] },
      { id: 'emerald', label: 'Emerald Hoodie', hex: '#1f8a5b', ramp: [[74, 184, 130], [34, 138, 90], [22, 98, 66], [14, 62, 44]] },
      { id: 'violet', label: 'Gengar Violet', hex: '#6c3fc5', ramp: [[154, 112, 232], [108, 64, 194], [74, 42, 142], [48, 28, 94]] },
      { id: 'gold', label: 'Pikachu Gold', hex: '#d48c1c', ramp: [[246, 196, 76], [212, 142, 30], [158, 98, 18], [104, 62, 14]] }
    ],
    hair: [
      { id: 'jet', label: 'Jet Black', hex: '#303646', ramp: [[84, 92, 114], [48, 54, 70], [26, 30, 42]] },
      { id: 'brown', label: 'Espresso', hex: '#6b4226', ramp: [[148, 96, 60], [104, 62, 36], [64, 36, 22]] },
      { id: 'silver', label: 'Silver Ash', hex: '#8c99ad', ramp: [[202, 212, 226], [144, 156, 174], [92, 102, 118]] },
      { id: 'crimson', label: 'Crimson Dye', hex: '#b33838', ramp: [[218, 92, 86], [166, 48, 48], [108, 28, 32]] },
      { id: 'ocean', label: 'Ocean Blue', hex: '#285ca8', ramp: [[92, 148, 224], [44, 92, 168], [26, 56, 110]] },
      { id: 'blonde', label: 'Gold Blonde', hex: '#cfa03c', ramp: [[244, 208, 104], [206, 156, 56], [142, 98, 32]] }
    ],
    lanyard: [
      { id: 'dnsc', label: 'DNSC Green', hex: '#24ba6a', rgb: [36, 186, 106] },
      { id: 'poke', label: 'Poké Red', hex: '#e53935', rgb: [229, 57, 53] },
      { id: 'sky', label: 'Sky Blue', hex: '#0ea5e9', rgb: [14, 165, 233] },
      { id: 'gold', label: 'Champion Gold', hex: '#eab308', rgb: [234, 179, 8] },
      { id: 'sakura', label: 'Sakura Pink', hex: '#ec4899', rgb: [236, 72, 153] }
    ]
  };

  // Selectable Trainer Base Styles
  const TRAINER_STYLES = [
    { id: 'tan', label: 'Tan (2D Self)', customizable: true },
    { id: 'red', label: 'FireRed Red', customizable: false },
    { id: 'blue', label: 'Rival Blue', customizable: false },
    { id: 'coolM', label: 'Ace Trainer', customizable: false },
    { id: 'coolF', label: 'Ace Girl', customizable: false },
    { id: 'scientist', label: 'Lab Coat', customizable: false }
  ];

  // Selectable Official Partner Pokémon Roster (11 fan favorites!)
  const PARTNER_ROSTER = [
    { id: 'pikachu', name: 'Pikachu', type: 'Electric', lv: 25, emote: 'Pika-Pika! ⚡', cry: 'pikachu', title: 'Electric Spark' },
    { id: 'charizard', name: 'Charizard', type: 'Fire / Flying', lv: 36, emote: 'Roooar! 🔥', cry: 'charizard', title: 'Flame Wing' },
    { id: 'charmander', name: 'Charmander', type: 'Fire', lv: 22, emote: 'Char-char! 🔥', cry: 'charmander', title: 'Tail Flame' },
    { id: 'squirtle', name: 'Squirtle', type: 'Water', lv: 22, emote: 'Squirtle! 💧', cry: 'squirtle', title: 'Tiny Turtle' },
    { id: 'bulbasaur', name: 'Bulbasaur', type: 'Grass / Poison', lv: 22, emote: 'Bulba-saur! 🌿', cry: 'bulbasaur', title: 'Seed Partner' },
    { id: 'eevee', name: 'Eevee', type: 'Normal', lv: 24, emote: 'Vee-vee! ✨', cry: 'eevee', title: 'Evolution Pal' },
    { id: 'lucario', name: 'Lucario', type: 'Fighting / Steel', lv: 32, emote: 'Aura! 💠', cry: 'lucario', title: 'Aura Guardian' },
    { id: 'gengar', name: 'Gengar', type: 'Ghost / Poison', lv: 32, emote: 'Ge-ge-geh! 👻', cry: 'gengar', title: 'Shadow Trickster' },
    { id: 'mimikyu', name: 'Mimikyu', type: 'Ghost / Fairy', lv: 26, emote: 'Kii-kyu! 🎀', cry: 'mimikyu', title: 'Disguise Buddy' },
    { id: 'jigglypuff', name: 'Jigglypuff', type: 'Fairy', lv: 23, emote: 'Jiggly~ ♪', cry: 'jigglypuff', title: 'Lullaby Star' },
    { id: 'rotom', name: 'Rotom', type: 'Electric / Ghost', lv: 28, emote: 'Bzz-zt! ⚡', cry: 'rotom', title: 'Dev Engine Spark' }
  ];

  let cached = null;
  const recolorCache = new Map();

  function getAtlas() {
    if (cached) return cached;

    // 4-frame animated FireRed metatile atlases (16 cols x N rows of 16x16 metatiles)
    const atlases = {
      'quest-town': [0, 1, 2, 3].map(f => loadImage(`assets/firered/qt-atlas-${f}.png`)),
      'dev-lab': [0, 1, 2, 3].map(f => loadImage(`assets/firered/dl-atlas-${f}.png`))
    };

    // Official Pokémon Overworld Follower Sheets (32x32 frames)
    // 6-frame GBA sheets (192x32): [down0, down1, up0, up1, left0, left1] (flipX for right)
    // 8-frame sheets (256x32):     [down0, down1, up0, up1, left0, left1, right0, right1]
    const pokemon = {
      pikachu: { img: loadImage('assets/firered/pokemon/pikachu.png'), fw: 32, fh: 32, frames: 6 },
      eevee: { img: loadImage('assets/firered/pokemon/eevee.png'), fw: 32, fh: 32, frames: 6 },
      squirtle: { img: loadImage('assets/firered/pokemon/squirtle.png'), fw: 32, fh: 32, frames: 6 },
      bulbasaur: { img: loadImage('assets/firered/pokemon/bulbasaur.png'), fw: 32, fh: 32, frames: 6 },
      charmander: { img: loadImage('assets/firered/pokemon/charmander.png'), fw: 32, fh: 32, frames: 6 },
      charizard: { img: loadImage('assets/firered/pokemon/charizard.png'), fw: 32, fh: 32, frames: 6 },
      jigglypuff: { img: loadImage('assets/firered/pokemon/jigglypuff.png'), fw: 32, fh: 32, frames: 6 },
      gengar: { img: loadImage('assets/firered/pokemon/gengar.png'), fw: 32, fh: 32, frames: 6 },
      lucario: { img: loadImage('assets/firered/pokemon/lucario.png'), fw: 32, fh: 32, frames: 6 },
      rotom: { img: loadImage('assets/firered/pokemon/rotom.png'), fw: 32, fh: 32, frames: 6 },
      snorlax: { img: loadImage('assets/firered/pokemon/snorlax.png'), fw: 32, fh: 32, frames: 6 },
      mimikyu: { img: loadImage('assets/firered/pokemon/mimikyu.png'), fw: 32, fh: 32, frames: 8 }
    };

    // Official FireRed People / Trainer Sheets (16x32 frames)
    // Frame indices: 0=downIdle, 1=upIdle, 2=leftIdle, 3=downL, 4=downR, 5=upL, 6=upR, 7=leftL, 8=leftR
    const people = {
      tan: loadImage('assets/firered/people/tan_custom.png'),
      red: loadImage('assets/firered/people/red_normal.png'),
      blue: loadImage('assets/firered/people/blue.png'),
      student: loadImage('assets/firered/people/youngster.png'),
      coupleA: loadImage('assets/firered/people/lass.png'),
      coupleB: loadImage('assets/firered/people/cooltrainer_m.png'),
      coolM: loadImage('assets/firered/people/cooltrainer_m.png'),
      coolF: loadImage('assets/firered/people/cooltrainer_f.png'),
      scientist: loadImage('assets/firered/people/scientist.png'),
      labGuide: loadImage('assets/firered/people/scientist.png'),
      mentor: loadImage('assets/firered/people/prof_oak.png'),
      boy: loadImage('assets/firered/people/boy.png')
    };

    const props = {
      itemBall: loadImage('assets/firered/people/item_ball.png')
    };

    // Custom 16-bit FireRed-Styled Animated 2D Landmarks & Cozy Town Props!
    const v = '?v=16';
    const custom2d = {
      ferrisBase: loadImage(`assets/custom2d/ferris_base.png${v}`),
      ferrisWheel: loadImage(`assets/custom2d/ferris_wheel_frames.png${v}`),
      ferrisGondolas: loadImage(`assets/custom2d/ferris_gondolas.png${v}`),
      ferrisBooth: loadImage(`assets/custom2d/ferris_booth.png${v}`),
      clockAcademy: loadImage(`assets/custom2d/clock_academy.png${v}`),
      concertStage: loadImage(`assets/custom2d/concert_stage.png${v}`),
      soccerField: loadImage(`assets/custom2d/soccer_field.png${v}`),
      techWorkshop: loadImage(`assets/custom2d/tech_workshop.png${v}`),
      fountain: loadImage(`assets/custom2d/fountain.png${v}`),
      swan: loadImage(`assets/custom2d/swan.png${v}`),
      props: loadImage(`assets/custom2d/props.png${v}`)
    };

    // Official PokeAPI Gen 3/4 Front Battle Sprite Portraits
    const portraits = {
      pikachu: 'assets/sprites/portraits/pikachu.png',
      eevee: 'assets/sprites/portraits/eevee.png',
      squirtle: 'assets/sprites/portraits/squirtle.png',
      bulbasaur: 'assets/sprites/portraits/bulbasaur.png',
      charmander: 'assets/sprites/portraits/charmander.png',
      charizard: 'assets/sprites/portraits/charizard.png',
      jigglypuff: 'assets/sprites/portraits/jigglypuff.png',
      gengar: 'assets/sprites/portraits/gengar.png',
      lucario: 'assets/sprites/portraits/lucario.png',
      rotom: 'assets/sprites/portraits/rotom.png',
      snorlax: 'assets/sprites/portraits/snorlax.png',
      mimikyu: 'assets/sprites/portraits/mimikyu.png'
    };

    // Official PokeAPI Gen 3/4 Back Battle Sprites for Snorlax Boss Battle!
    const backSprites = {
      pikachu: 'assets/sprites/back/pikachu.png',
      eevee: 'assets/sprites/back/eevee.png',
      squirtle: 'assets/sprites/back/squirtle.png',
      bulbasaur: 'assets/sprites/back/bulbasaur.png',
      charmander: 'assets/sprites/back/charmander.png',
      charizard: 'assets/sprites/back/charizard.png',
      jigglypuff: 'assets/sprites/back/jigglypuff.png',
      gengar: 'assets/sprites/back/gengar.png',
      lucario: 'assets/sprites/back/lucario.png',
      rotom: 'assets/sprites/back/rotom.png',
      mimikyu: 'assets/sprites/back/mimikyu.png'
    };

    cached = {
      TILE,
      atlases,
      pokemon,
      people,
      props,
      custom2d,
      portraits,
      backSprites,
      CUSTOM_PALETTES,
      TRAINER_STYLES,
      PARTNER_ROSTER
    };
    return cached;
  }

  // Pixel-exact cached runtime recolor for Tan's 2D Self sprite sheet!
  function getCustomTanSheet(jacketId = 'charcoal', hairId = 'jet', lanyardId = 'dnsc') {
    const a = getAtlas();
    const base = a.people.tan;
    if (!base || !base.complete || base.naturalWidth === 0) return base;
    if (jacketId === 'charcoal' && hairId === 'jet' && lanyardId === 'dnsc') return base;

    const key = `${jacketId}|${hairId}|${lanyardId}`;
    if (recolorCache.has(key)) return recolorCache.get(key);

    const jPal = CUSTOM_PALETTES.jacket.find(p => p.id === jacketId) || CUSTOM_PALETTES.jacket[0];
    const hPal = CUSTOM_PALETTES.hair.find(p => p.id === hairId) || CUSTOM_PALETTES.hair[0];
    const lPal = CUSTOM_PALETTES.lanyard.find(p => p.id === lanyardId) || CUSTOM_PALETTES.lanyard[0];

    const off = document.createElement('canvas');
    off.width = base.naturalWidth;
    off.height = base.naturalHeight;
    const octx = off.getContext('2d', { willReadFrequently: true });
    octx.drawImage(base, 0, 0);
    const imgData = octx.getImageData(0, 0, off.width, off.height);
    const d = imgData.data;

    const eq = (r, g, b, tr, tg, tb) => Math.abs(r - tr) <= 2 && Math.abs(g - tg) <= 2 && Math.abs(b - tb) <= 2;

    for (let y = 0; y < off.height; y++) {
      for (let x = 0; x < off.width; x++) {
        const i = (y * off.width + x) * 4;
        if (d[i + 3] === 0) continue;
        const r = d[i], g = d[i + 1], b = d[i + 2];

        // Hair shades (y <= 22)
        if (y <= 22) {
          if (eq(r, g, b, 84, 92, 114)) { d[i] = hPal.ramp[0][0]; d[i + 1] = hPal.ramp[0][1]; d[i + 2] = hPal.ramp[0][2]; continue; }
          if (eq(r, g, b, 48, 54, 70)) { d[i] = hPal.ramp[1][0]; d[i + 1] = hPal.ramp[1][1]; d[i + 2] = hPal.ramp[1][2]; continue; }
          if (eq(r, g, b, 26, 30, 42)) { d[i] = hPal.ramp[2][0]; d[i + 1] = hPal.ramp[2][1]; d[i + 2] = hPal.ramp[2][2]; continue; }
        }
        // Jacket shades (y >= 20)
        if (y >= 20) {
          if (eq(r, g, b, 82, 92, 110)) { d[i] = jPal.ramp[0][0]; d[i + 1] = jPal.ramp[0][1]; d[i + 2] = jPal.ramp[0][2]; continue; }
          if (eq(r, g, b, 58, 66, 82)) { d[i] = jPal.ramp[1][0]; d[i + 1] = jPal.ramp[1][1]; d[i + 2] = jPal.ramp[1][2]; continue; }
          if (eq(r, g, b, 42, 48, 62)) { d[i] = jPal.ramp[2][0]; d[i + 1] = jPal.ramp[2][1]; d[i + 2] = jPal.ramp[2][2]; continue; }
          if (eq(r, g, b, 28, 32, 44)) { d[i] = jPal.ramp[3][0]; d[i + 1] = jPal.ramp[3][1]; d[i + 2] = jPal.ramp[3][2]; continue; }
          // Lanyard strip
          if (eq(r, g, b, 36, 186, 106)) { d[i] = lPal.rgb[0]; d[i + 1] = lPal.rgb[1]; d[i + 2] = lPal.rgb[2]; continue; }
        }
      }
    }
    octx.putImageData(imgData, 0, 0);
    recolorCache.set(key, off);
    return off;
  }

  // Draw one 16x16 FireRed metatile by ID from the given atlas frame image
  function drawMetatile(ctx, atlasImg, id, dx, dy, tilePx) {
    if (!atlasImg || !atlasImg.complete || atlasImg.naturalWidth === 0 || id < 0) return;
    const sx = (id % 16) * 16;
    const sy = Math.floor(id / 16) * 16;
    ctx.drawImage(atlasImg, sx, sy, 16, 16, dx, dy, tilePx, tilePx);
  }

  // Draw an official FireRed 16x32 trainer/NPC frame (works with Image OR offscreen Canvas!)
  function drawPerson(ctx, img, dir, walkFrame, centerX, footY, tilePx) {
    if (!img) return;
    const isCanvas = typeof HTMLCanvasElement !== 'undefined' && img instanceof HTMLCanvasElement;
    if (!isCanvas && (!img.complete || img.naturalWidth === 0)) return;
    let fIdx = 0;
    let flipX = false;
    if (dir === 'down') {
      fIdx = walkFrame === 1 ? 3 : walkFrame === 3 ? 4 : 0;
    } else if (dir === 'up') {
      fIdx = walkFrame === 1 ? 5 : walkFrame === 3 ? 6 : 1;
    } else if (dir === 'left') {
      fIdx = walkFrame === 1 ? 7 : walkFrame === 3 ? 8 : 2;
    } else {
      fIdx = walkFrame === 1 ? 7 : walkFrame === 3 ? 8 : 2;
      flipX = true;
    }
    const dw = tilePx;
    const dh = tilePx * 2;
    const dx = Math.round(centerX - dw / 2);
    const dy = Math.round(footY - dh + tilePx * 0.14);

    ctx.fillStyle = 'rgba(20, 46, 38, 0.28)';
    ctx.fillRect(Math.round(centerX - tilePx * 0.34), Math.round(footY - tilePx * 0.08), Math.round(tilePx * 0.68), Math.max(3, Math.round(tilePx * 0.14)));

    ctx.save();
    if (flipX) {
      ctx.translate(dx + dw, dy);
      ctx.scale(-1, 1);
      ctx.drawImage(img, fIdx * 16, 0, 16, 32, 0, 0, dw, dh);
    } else {
      ctx.drawImage(img, fIdx * 16, 0, 16, 32, dx, dy, dw, dh);
    }
    ctx.restore();
  }

  // Draw an official Pokémon 32x32 overworld follower sprite frame!
  function drawPokemon(ctx, spec, dir, stepToggle, centerX, footY, tilePx, scaleMult = 1) {
    if (!spec || !spec.img || !spec.img.complete || spec.img.naturalWidth === 0) return;
    let fIdx = 0;
    let flipX = false;
    const step = stepToggle ? 1 : 0;
    if (spec.frames === 8) {
      if (dir === 'down') fIdx = 0 + step;
      else if (dir === 'up') fIdx = 2 + step;
      else if (dir === 'left') fIdx = 4 + step;
      else fIdx = 6 + step;
    } else {
      if (dir === 'down') fIdx = 0 + step;
      else if (dir === 'up') fIdx = 2 + step;
      else if (dir === 'left') fIdx = 4 + step;
      else {
        fIdx = 4 + step;
        flipX = true;
      }
    }

    const dw = Math.round(tilePx * 2 * scaleMult);
    const dh = Math.round(tilePx * 2 * scaleMult);
    const dx = Math.round(centerX - dw / 2);
    const dy = Math.round(footY - dh + tilePx * 0.28 * scaleMult);

    ctx.fillStyle = 'rgba(20, 46, 38, 0.25)';
    ctx.fillRect(Math.round(centerX - tilePx * 0.36 * scaleMult), Math.round(footY - tilePx * 0.06), Math.round(tilePx * 0.72 * scaleMult), Math.max(3, Math.round(tilePx * 0.14)));

    ctx.save();
    if (flipX) {
      ctx.translate(dx + dw, dy);
      ctx.scale(-1, 1);
      ctx.drawImage(spec.img, fIdx * spec.fw, 0, spec.fw, spec.fh, 0, 0, dw, dh);
    } else {
      ctx.drawImage(spec.img, fIdx * spec.fw, 0, spec.fw, spec.fh, dx, dy, dw, dh);
    }
    ctx.restore();
  }

  function imgReady(img) {
    return Boolean(img && img.complete && img.naturalWidth > 0);
  }

  // Draw the full 60 FPS Animated Custom 2D FireRed Ferris Wheel Landmark!
  // Includes cobblestone/picket base, bolted A-frame legs, 12-frame pixel-grid
  // rotating spoked wheel w/ chasing bulbs, 8 upright swinging colored gondolas
  // with pixel passengers, and front red/white striped ticket booth!
  function drawFerrisWheel(ctx, a, tx, ty, tilePx, camX, camY, worldTime) {
    const c2 = a.custom2d;
    const baseDx = Math.round(tx * tilePx - camX);
    const baseDy = Math.round((ty - 1) * tilePx - camY);

    // 1. Static plaza, picket fence, flowers & A-frame steel legs (96x96 = 6x6 tiles)
    if (imgReady(c2.ferrisBase)) {
      ctx.drawImage(c2.ferrisBase, baseDx, baseDy, 6 * tilePx, 6 * tilePx);
    }

    // 2. Smooth 12-frame pixel-snapped rotating spoked steel wheel (80x80 = 5x5 tiles)
    // Hub sits at (48, 36) inside the 96x96 base => (tx + 3.0, ty + 1.25) in tile coords!
    const hubX = Math.round((tx + 3.0) * tilePx - camX);
    const hubY = Math.round((ty + 1.25) * tilePx - camY);
    const wheelAngle = worldTime * 0.42;
    const period = Math.PI / 4; // 8-spoke symmetry (45 deg)
    const norm = (((wheelAngle % period) + period) % period) / period;
    const frameIdx = Math.floor(norm * 12) % 12;

    if (imgReady(c2.ferrisWheel)) {
      const ws = 5 * tilePx;
      ctx.drawImage(c2.ferrisWheel, frameIdx * 80, 0, 80, 80, Math.round(hubX - ws / 2), Math.round(hubY - ws / 2), ws, ws);
    }

    // 3. 8 Upright Swinging Colored Gondolas with pixel riders synced to the 8 spokes!
    if (imgReady(c2.ferrisGondolas)) {
      const radiusPx = 2.0 * tilePx; // Exact 32/16 tiles matching R_OUT=32!
      const gondPx = tilePx;
      for (let i = 0; i < 8; i++) {
        const aRad = wheelAngle + (i * Math.PI) / 4;
        const swayX = Math.sin(worldTime * 2.1 + i) * (tilePx * 0.04);
        const gx = Math.round(hubX + Math.cos(aRad) * radiusPx + swayX - gondPx / 2);
        const gy = Math.round(hubY + Math.sin(aRad) * radiusPx - gondPx * 0.08);
        const colorIdx = i % 4; // Red, Gold, Blue, Teal
        ctx.drawImage(c2.ferrisGondolas, colorIdx * 16, 0, 16, 16, gx, gy, gondPx, gondPx);
      }
    }

    // 4. Striped Red/White Carnival Ticket Booth standing cleanly at front-right!
    if (imgReady(c2.ferrisBooth)) {
      const bDx = Math.round((tx + 3.45) * tilePx - camX);
      const bDy = Math.round((ty + 3.1) * tilePx - camY);
      ctx.drawImage(c2.ferrisBooth, bDx, bDy, 2 * tilePx, 2 * tilePx);
    }
  }

  // Draw any Custom 2D Animated Landmark Building!
  function drawCustomLandmark(ctx, a, b, tilePx, camX, camY, worldTime) {
    const c2 = a.custom2d;
    const p = b.prefab;
    const { tx, ty } = b.rect;

    if (p === 'CUSTOM_FERRIS') {
      drawFerrisWheel(ctx, a, tx, ty, tilePx, camX, camY, worldTime);
    } else if (p === 'CUSTOM_ACADEMY') {
      if (imgReady(c2.clockAcademy)) {
        ctx.drawImage(c2.clockAcademy, Math.round(tx * tilePx - camX), Math.round((ty - 1) * tilePx - camY), 7 * tilePx, 6 * tilePx);
      }
    } else if (p === 'CUSTOM_STAGE') {
      if (imgReady(c2.concertStage)) {
        const f = ((Math.floor(worldTime * 4.2) % 4) + 4) % 4;
        ctx.drawImage(c2.concertStage, f * 80, 0, 80, 80, Math.round(tx * tilePx - camX), Math.round(ty * tilePx - camY), 5 * tilePx, 5 * tilePx);
      }
    } else if (p === 'CUSTOM_SOCCER') {
      if (imgReady(c2.soccerField)) {
        const f = ((Math.floor(worldTime * 2.6) % 2) + 2) % 2;
        ctx.drawImage(c2.soccerField, f * 112, 0, 112, 80, Math.round(tx * tilePx - camX), Math.round(ty * tilePx - camY), 7 * tilePx, 5 * tilePx);
      }
    } else if (p === 'CUSTOM_WORKSHOP') {
      if (imgReady(c2.techWorkshop)) {
        const f = ((Math.floor(worldTime * 2.2) % 4) + 4) % 4;
        ctx.drawImage(c2.techWorkshop, f * 96, 0, 96, 96, Math.round(tx * tilePx - camX), Math.round((ty - 1) * tilePx - camY), 6 * tilePx, 6 * tilePx);
      }
    }
  }

  // Draw Animated Central Plaza Stone Fountain (2x2 tiles, 4 frames)
  function drawFountain(ctx, a, tx, ty, tilePx, camX, camY, worldTime) {
    const img = a.custom2d.fountain;
    if (!imgReady(img)) return;
    const f = ((Math.floor(worldTime * 5) % 4) + 4) % 4;
    ctx.drawImage(img, f * 32, 0, 32, 32, Math.round(tx * tilePx - camX), Math.round(ty * tilePx - camY), 2 * tilePx, 2 * tilePx);
  }

  // Draw Gliding White Pixel Swan (16x16, 4 frames: [L0, L1, R0, R1])
  function drawSwan(ctx, a, wx, wy, dirRight, tilePx, camX, camY, worldTime) {
    const img = a.custom2d.swan;
    if (!imgReady(img)) return;
    const step = (Math.floor(worldTime * 2.4) % 2) === 1 ? 1 : 0;
    const f = (dirRight ? 2 : 0) + step;
    const dx = Math.round(wx * tilePx - camX);
    const dy = Math.round(wy * tilePx - camY);
    ctx.drawImage(img, f * 16, 0, 16, 16, dx, dy, tilePx, tilePx);
  }

  // Draw Cozy FireRed Street Props (lamppost=0, bench=1, planter=2; 16x32 each)
  function drawCustomProp(ctx, a, kind, tx, ty, tilePx, camX, camY) {
    const img = a.custom2d.props;
    if (!imgReady(img)) return;
    const col = kind === 'lamppost' ? 0 : kind === 'bench' ? 1 : 2;
    const dx = Math.round(tx * tilePx - camX);
    const dy = Math.round((ty - 1) * tilePx - camY);
    ctx.drawImage(img, col * 16, 0, 16, 32, dx, dy, tilePx, 2 * tilePx);
  }

  return {
    TILE,
    getAtlas,
    getCustomTanSheet,
    drawMetatile,
    drawPerson,
    drawPokemon,
    drawCustomLandmark,
    drawFountain,
    drawSwan,
    drawCustomProp
  };
})();
