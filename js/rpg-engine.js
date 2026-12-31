// ============================================================================
// TAN'S QUEST TOWN — 60 FPS AUTHENTIC POKÉMON FIRERED GBA OVERWORLD ENGINE
// Pure asset-backed 16x16 FireRed metatile renderer (integer-sharp pixel grid),
// 4-frame animated water & flowers, customizable Tan 2D self-art sprite +
// 11 official Partner Pokémon followers, roaming wild Pokémon & trainers with
// their own trailing partners, A* tap-to-walk, mobile joystick, silent map
// warps (BGM only!), and a playable Gen 3 SNORLAX BOSS BATTLE in Dev Lab!
// ============================================================================
(() => {
  const PA = window.PixelAtlas;
  const atlas = PA.getAtlas();
  const TILE = PA.TILE; // 16 native GBA pixels per metatile
  const maps = window.QuestMaps.getMaps();
  const quests = Array.isArray(window.QUEST_DATA) ? window.QUEST_DATA : [];
  const devProjects = Array.isArray(window.DEV_PROJECTS) ? window.DEV_PROJECTS : [];
  const audio = window.QuestAudio;

  // ---------------- DOM ELEMENTS ----------------
  const canvas = document.getElementById('rpg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d', { alpha: false });
  const stageEl = document.getElementById('world-stage');

  // Top Floating HUD & Classic FireRed Start Menu Drawer
  const exploredCountEl = document.getElementById('explored-count');
  const exploredBarEl = document.getElementById('explored-bar');
  const hudZoneLabel = document.getElementById('hud-zone-label');
  const gbaMenuBtn = document.getElementById('gba-menu-btn');
  const gbaMenuDrawer = document.getElementById('gba-menu-drawer');
  const gbaMenuItems = Array.from(document.querySelectorAll('#gba-menu-drawer .gba-menu-item'));
  const menuDexCountEl = document.getElementById('menu-dex-count');
  const menuZoneLabel = document.getElementById('menu-zone-label');
  const zoneBtns = Array.from(document.querySelectorAll('[data-zone-btn]'));
  const customizeTriggerBtn = document.getElementById('customize-trigger');
  const worldsTriggerBtn = document.getElementById('worlds-trigger');

  // RPG "Select World" Game Mode Picker Elements
  const wsOverlay = document.getElementById('world-select-overlay');
  const wsCardPokemon = document.getElementById('ws-card-pokemon');
  const wsCardTrain = document.getElementById('ws-card-train');
  const wsEnterPokemonBtn = document.getElementById('ws-enter-pokemon');
  const wsEnterTrainBtn = document.getElementById('ws-enter-train');
  const wsOpenProfileBtn = document.getElementById('ws-open-profile');
  const wsReplayIntroBtn = document.getElementById('ws-replay-intro');
  const wsCloseBtn = document.getElementById('ws-close-btn');
  const timeModeBtn = document.getElementById('time-mode-btn');
  const timeModeIcon = document.getElementById('time-mode-icon');
  const timeModeLabel = document.getElementById('time-mode-label');
  const audioPopBtn = document.getElementById('audio-pop-btn');
  const audioPopover = document.getElementById('audio-popover');
  const bgmToggleBtn = document.getElementById('bgm-toggle');
  const bgmSelect = document.getElementById('bgm-select');
  const bgmVolume = document.getElementById('bgm-volume');
  const sfxToggleBtn = document.getElementById('sfx-toggle');

  // Area Banner + Warp Fade + Controls Hint
  const areaBanner = document.getElementById('area-banner');
  const areaBannerTitle = document.getElementById('area-banner-title');
  const areaBannerSub = document.getElementById('area-banner-sub');
  const warpCurtain = document.getElementById('warp-curtain');
  const controlsHint = document.getElementById('controls-hint');

  // Mobile Joystick & Action Button
  const joyBase = document.getElementById('joy-base');
  const joyKnob = document.getElementById('joy-knob');
  const actionBtn = document.getElementById('rpg-action-btn');
  const actionLabel = document.getElementById('rpg-action-label');

  // GBA Dialogue Bar (keeps cozy storybook UI + official 64x64 Gen 3 Battle Sprite Portrait!)
  const dialogBar = document.getElementById('gba-dialog');
  const dialogPortrait = document.getElementById('gba-portrait');
  const dialogSpeaker = document.getElementById('gba-speaker');
  const dialogBadge = document.getElementById('gba-badge');
  const dialogText = document.getElementById('gba-text');
  const dialogInspectBtn = document.getElementById('gba-inspect-btn');
  const dialogCloseBtn = document.getElementById('gba-close-btn');

  // PokéNav Quick Bar
  const navProfileBtn = document.getElementById('nav-profile-btn');
  const navCustomizeBtn = document.getElementById('nav-customize-btn');
  const navDexBtn = document.getElementById('nav-dex-btn');
  const navDevBtn = document.getElementById('nav-dev-btn');
  const profileTriggerBtn = document.getElementById('profile-trigger');

  // Unified Project / Dev Detail Modal
  const detailModal = document.getElementById('project-modal');
  const pmClose = document.getElementById('pm-close');
  const pmBack = document.getElementById('pm-back');
  const pmKicker = document.getElementById('pm-kicker');
  const pmMeta = document.getElementById('pm-meta');
  const pmLandmark = document.getElementById('pm-landmark');
  const pmMedia = document.getElementById('pm-media');
  const pmCourse = document.getElementById('pm-course');
  const pmTitle = document.getElementById('pm-title');
  const pmProgressWrap = document.getElementById('pm-progress-wrap');
  const pmProgressLabel = document.getElementById('pm-progress-label');
  const pmProgressFill = document.getElementById('pm-progress-fill');
  const pmDesc = document.getElementById('pm-description');
  const pmTags = document.getElementById('pm-tags');
  const pmExternal = document.getElementById('pm-external-link');
  const pmExternalLabel = document.getElementById('pm-external-label');
  const pmRepo = document.getElementById('pm-repo-link');
  const pmRepoLabel = document.getElementById('pm-repo-label');
  const pmPrev = document.getElementById('pm-prev');
  const pmNext = document.getElementById('pm-next');
  const pmCounter = document.getElementById('pm-counter');

  // Quest Dex & Fast Travel Modal
  const dexModal = document.getElementById('dex-modal');
  const dexClose = document.getElementById('dex-close');
  const dexTabs = Array.from(document.querySelectorAll('[data-dex-tab]'));
  const dexGrid = document.getElementById('dex-grid');

  // Trainer Card (Character Profile Modal)
  const profileModal = document.getElementById('profile-modal');
  const profileCloseX = document.getElementById('profile-close-x');
  const profileBackBtn = document.getElementById('profile-back-btn');
  const profileStartBtn = document.getElementById('profile-start-btn');
  const profileReplayIntroBtn = document.getElementById('profile-replay-intro');
  const copyToast = document.getElementById('copy-toast');
  const modeButtons = Array.from(document.querySelectorAll('[data-mode-btn]'));
  const portraitViews = Array.from(document.querySelectorAll('[data-portrait]'));

  // Character & Partner Customizer Modal
  const custModal = document.getElementById('customizer-modal');
  const custClose = document.getElementById('cust-close');
  const custSaveBtn = document.getElementById('cust-save-btn');
  const custResetBtn = document.getElementById('cust-reset-btn');
  const custPreviewCanvas = document.getElementById('cust-preview-canvas');
  const custPreviewCtx = custPreviewCanvas ? custPreviewCanvas.getContext('2d') : null;
  const custPreviewName = document.getElementById('cust-preview-name');
  const custPreviewSub = document.getElementById('cust-preview-sub');
  const custStyleRow = document.getElementById('cust-style-row');
  const custTanColors = document.getElementById('cust-tan-colors');
  const custJacketRow = document.getElementById('cust-jacket-row');
  const custHairRow = document.getElementById('cust-hair-row');
  const custLanyardRow = document.getElementById('cust-lanyard-row');
  const custPartnerGrid = document.getElementById('cust-partner-grid');

  // Playable Gen 3 Snorlax Boss Battle Modal
  const battleModal = document.getElementById('battle-modal');
  const battleCloseX = document.getElementById('battle-close-x');
  const battleArena = document.getElementById('battle-arena');
  const battleEnemySprite = document.getElementById('battle-enemy-sprite');
  const battlePlayerSprite = document.getElementById('battle-player-sprite');
  const battlePokeball = document.getElementById('battle-pokeball');
  const battleEnemyStatus = document.getElementById('battle-enemy-status');
  const battleEnemyHpFill = document.getElementById('battle-enemy-hp-fill');
  const battleEnemyHpText = document.getElementById('battle-enemy-hp-text');
  const battlePlayerName = document.getElementById('battle-player-name');
  const battlePlayerLv = document.getElementById('battle-player-lv');
  const battlePlayerHpFill = document.getElementById('battle-player-hp-fill');
  const battlePlayerHpText = document.getElementById('battle-player-hp-text');
  const battleLogText = document.getElementById('battle-log-text');
  const battleControls = document.getElementById('battle-controls');
  const battleMovesGrid = document.getElementById('battle-moves-grid');
  const battleCatchBtn = document.getElementById('battle-catch-btn');
  const battleCatchLabel = document.getElementById('battle-catch-label');
  const battleRunBtn = document.getElementById('battle-run-btn');
  const battleEndActions = document.getElementById('battle-end-actions');
  const battleRematchBtn = document.getElementById('battle-rematch-btn');
  const battleReturnBtn = document.getElementById('battle-return-btn');

  // Intro Cutscene Overlay (managed by js/intro-cutscene.js)
  const introOverlay = document.getElementById('intro-overlay');
  const introOpenCustomizeBtn = document.getElementById('intro-open-customize');

  // ---------------- CUSTOMIZER & PERSISTED PLAYER STATE ----------------
  const STORAGE_KEY = 'tan_rpg_profile_v2';
  const DEFAULT_CUSTOM = {
    trainerStyle: 'tan', // Tan's custom 2D FireRed self-art by default!
    jacketId: 'charcoal',
    hairId: 'jet',
    lanyardId: 'dnsc',
    partnerId: 'pikachu',
    snorlaxBeaten: false,
    snorlaxCaught: false
  };

  const userProfile = { ...DEFAULT_CUSTOM };
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (saved && typeof saved === 'object') Object.assign(userProfile, saved);
  } catch {
    // ignore storage errors
  }

  function saveUserProfile() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userProfile));
    } catch {
      // ignore storage errors
    }
  }

  function getPartnerInfo() {
    return atlas.PARTNER_ROSTER.find(p => p.id === userProfile.partnerId) || atlas.PARTNER_ROSTER[0];
  }

  function getPlayerSheet() {
    if (userProfile.trainerStyle === 'tan') {
      return PA.getCustomTanSheet(userProfile.jacketId, userProfile.hairId, userProfile.lanyardId);
    }
    return atlas.people[userProfile.trainerStyle] || atlas.people.tan;
  }

  // ---------------- ENGINE STATE ----------------
  let currentMap = maps['quest-town'];
  const exploredQuests = new Set();
  let timeMode = 'day';
  const TIME_MODES = ['day', 'sunset', 'night'];
  let isWarping = false;
  let activeDexTab = 'all';
  let activeModalList = quests;
  let activeModalKind = 'quest';
  let activeModalIndex = 0;
  let bannerTimer = 0;

  // Player (Tan) & Customizable Partner Pokémon Follower
  const initSpawn = currentMap.defaultSpawn;
  const player = {
    x: initSpawn.tx + 0.5,
    y: initSpawn.ty + 0.5,
    dir: initSpawn.dir || 'down',
    stepDist: 0,
    frame: 0,
    moving: false,
    sprinting: false,
    path: [],
    onPathArrive: null
  };

  const partner = {
    x: initSpawn.tx + 0.5,
    y: initSpawn.ty - 0.55,
    dir: initSpawn.dir || 'down',
    stepDist: 0,
    moving: false,
    emoteText: '',
    emoteTimer: 0
  };

  const trail = [];
  function resetTrail(px, py, dir) {
    trail.length = 0;
    const dx = dir === 'right' ? -1 : dir === 'left' ? 1 : 0;
    const dy = dir === 'down' ? -1 : dir === 'up' ? 1 : 0;
    for (let i = 0; i < 30; i++) {
      const f = i / 29;
      trail.push({ x: px + dx * f * 1.05, y: py + dy * f * 1.05, dir });
    }
    partner.x = px + dx * 1.05;
    partner.y = py + dy * 1.05;
    partner.dir = dir;
  }
  resetTrail(player.x, player.y, player.dir);

  const cam = { x: 0, y: 0, scale: 3, viewW: 800, viewH: 600, dpr: 1 };
  let worldTime = 0;
  let lastTapMarker = null;
  let activePromptTarget = null;
  let activeDialog = null;
  let dialogTypeTimer = 0;
  let dialogTyping = false;
  let dialogFullText = '';
  const floatingEmotes = [];

  const keys = new Set();
  const joy = { active: false, pointerId: -1, dx: 0, dy: 0, mag: 0 };

  // ---------------- ROAMING NPCs (+ THEIR PARTNER POKÉMON!) & WILD POKÉMON ----------------
  const entityStates = new Map();
  function initMapEntities(map) {
    map.npcs.forEach((n, idx) => {
      if (!entityStates.has(n.id)) {
        const dir = n.dir || 'down';
        const dx = dir === 'right' ? -1 : dir === 'left' ? 1 : 0;
        const dy = dir === 'down' ? -1 : dir === 'up' ? 1 : 0;
        const pTrail = [];
        for (let i = 0; i < 20; i++) {
          const f = i / 19;
          pTrail.push({ x: n.tx + dx * f * 0.95, y: n.ty + dy * f * 0.95, dir });
        }
        entityStates.set(n.id, {
          x: n.tx,
          y: n.ty,
          dir,
          stepDist: 0,
          moving: false,
          pauseTimer: 0.4 + (idx % 4) * 0.45,
          targetX: n.tx,
          targetY: n.ty,
          trail: pTrail,
          partnerPos: n.partner ? { x: n.tx + dx * 0.95, y: n.ty + dy * 0.95, dir, stepDist: 0, moving: false } : null
        });
      }
    });
    map.creatures.forEach((c, idx) => {
      if (!entityStates.has(c.id)) {
        entityStates.set(c.id, {
          x: c.tx,
          y: c.ty,
          dir: c.dir || 'down',
          stepDist: 0,
          moving: false,
          pauseTimer: 0.5 + (idx % 5) * 0.4,
          targetX: c.tx,
          targetY: c.ty
        });
      }
    });
  }
  Object.values(maps).forEach(initMapEntities);

  // ---------------- STRICT INTEGER PIXEL-ART VIEWPORT SIZING ----------------
  function resizeCanvas() {
    const rect = stageEl.getBoundingClientRect();
    const w = Math.max(320, Math.floor(rect.width));
    const h = Math.max(280, Math.floor(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;

    cam.viewW = w;
    cam.viewH = h;
    cam.dpr = dpr;
    cam.scale = w >= 860 ? 3 : 2;
  }

  window.addEventListener('resize', resizeCanvas);
  if (typeof ResizeObserver !== 'undefined') new ResizeObserver(resizeCanvas).observe(stageEl);
  resizeCanvas();

  // ---------------- COLLISION & A* PATHFINDING ----------------
  function isTileBlocked(tx, ty, map = currentMap) {
    if (tx < 0 || ty < 0 || tx >= map.width || ty >= map.height) return true;
    return Boolean(map.solid[ty][tx]);
  }

  function canStandAt(wx, wy, map = currentMap) {
    const halfW = 0.28;
    const halfH = 0.26;
    const corners = [
      [wx - halfW, wy - halfH],
      [wx + halfW, wy - halfH],
      [wx - halfW, wy + halfH],
      [wx + halfW, wy + halfH]
    ];
    for (const [cx, cy] of corners) {
      if (isTileBlocked(Math.floor(cx), Math.floor(cy), map)) return false;
    }
    return true;
  }

  function findPathAStar(startTx, startTy, goalTx, goalTy, map = currentMap) {
    if (startTx === goalTx && startTy === goalTy) return [];
    if (isTileBlocked(goalTx, goalTy, map)) return [];
    const key = (x, y) => `${x},${y}`;
    const open = [{ x: startTx, y: startTy, g: 0, f: Math.abs(goalTx - startTx) + Math.abs(goalTy - startTy) }];
    const cameFrom = new Map();
    const gScore = new Map([[key(startTx, startTy), 0]]);
    const closed = new Set();
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    let guard = 0;
    while (open.length > 0 && guard++ < 1200) {
      open.sort((a, b) => a.f - b.f);
      const cur = open.shift();
      const ck = key(cur.x, cur.y);
      if (cur.x === goalTx && cur.y === goalTy) {
        const path = [];
        let k = ck, cx = cur.x, cy = cur.y;
        while (cameFrom.has(k)) {
          path.push({ tx: cx, ty: cy });
          const prev = cameFrom.get(k);
          cx = prev.x; cy = prev.y; k = key(cx, cy);
        }
        return path.reverse();
      }
      closed.add(ck);
      for (const [dx, dy] of dirs) {
        const nx = cur.x + dx, ny = cur.y + dy, nk = key(nx, ny);
        if (closed.has(nk) || isTileBlocked(nx, ny, map)) continue;
        const ng = cur.g + 1;
        if (ng < (gScore.get(nk) ?? Infinity)) {
          cameFrom.set(nk, { x: cur.x, y: cur.y });
          gScore.set(nk, ng);
          const h = Math.abs(goalTx - nx) + Math.abs(goalTy - ny);
          const ex = open.find(o => o.x === nx && o.y === ny);
          if (ex) { ex.g = ng; ex.f = ng + h; }
          else open.push({ x: nx, y: ny, g: ng, f: ng + h });
        }
      }
    }
    return [];
  }

  function findNearestWalkableAdjacent(tx, ty) {
    const candidates = [[tx, ty + 1], [tx, ty - 1], [tx - 1, ty], [tx + 1, ty]].filter(([cx, cy]) => !isTileBlocked(cx, cy));
    if (!candidates.length) return null;
    candidates.sort((a, b) => Math.hypot(a[0] + 0.5 - player.x, a[1] + 0.5 - player.y) - Math.hypot(b[0] + 0.5 - player.x, b[1] + 0.5 - player.y));
    return { tx: candidates[0][0], ty: candidates[0][1] };
  }

  // ---------------- ZONE WARPING (SILENT — BGM ONLY, NO DOOR.MP3!) ----------------
  function showAreaBanner(title, subtitle) {
    if (!areaBanner) return;
    areaBannerTitle.textContent = title;
    areaBannerSub.textContent = subtitle;
    areaBanner.classList.add('is-visible');
    if (stageEl) stageEl.classList.add('has-area-banner');
    clearTimeout(bannerTimer);
    bannerTimer = window.setTimeout(() => {
      areaBanner.classList.remove('is-visible');
      if (stageEl) stageEl.classList.remove('has-area-banner');
    }, 2600);
  }

  function syncZoneButtons() {
    const inDev = currentMap.id === 'dev-lab';
    if (hudZoneLabel) hudZoneLabel.textContent = inDev ? 'Dev Lab' : 'Quest Town';
    if (menuZoneLabel) menuZoneLabel.textContent = inDev ? 'QUEST TOWN' : 'DEV LAB DISTRICT';
    zoneBtns.forEach(btn => {
      const active = btn.dataset.zoneBtn === currentMap.id;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    if (navDevBtn) {
      navDevBtn.classList.toggle('is-active', inDev);
      navDevBtn.querySelector('span').textContent = inDev ? 'Quest Town' : 'Dev Lab';
    }
  }

  function warpToMap(mapId, tx, ty, dir, onAfterWarp) {
    if (isWarping || !maps[mapId]) return;
    isWarping = true;
    closeDialog();
    player.path = [];
    player.onPathArrive = null;

    if (warpCurtain) warpCurtain.classList.add('is-active');
    window.setTimeout(() => {
      currentMap = maps[mapId];
      const spawn = currentMap.defaultSpawn;
      const destTx = typeof tx === 'number' ? tx : spawn.tx;
      const destTy = typeof ty === 'number' ? ty : spawn.ty;
      const destDir = dir || spawn.dir || 'down';
      player.x = destTx + 0.5;
      player.y = destTy + 0.5;
      player.dir = destDir;
      resetTrail(player.x, player.y, destDir);
      syncZoneButtons();
      showAreaBanner(currentMap.name, currentMap.subtitle);

      const curTrack = audio.getState().activeTrack;
      const townTrack = 'bgm/Pokemon Emerald - Littleroot Town.mp3';
      const labTrack = 'bgm/Pokemon Emerald - Birch Pokemon Lab.mp3';
      if (curTrack === townTrack || curTrack === labTrack) {
        const nextTrack = mapId === 'dev-lab' ? labTrack : townTrack;
        if (bgmSelect) bgmSelect.value = nextTrack;
        audio.setTrack(nextTrack);
      }

      window.setTimeout(() => {
        if (warpCurtain) warpCurtain.classList.remove('is-active');
        isWarping = false;
        if (typeof onAfterWarp === 'function') onAfterWarp();
      }, 170);
    }, 200);
  }

  // ---------------- EXPLORED PROGRESS ----------------
  function markQuestExplored(questId) {
    if (!exploredQuests.has(questId)) {
      exploredQuests.add(questId);
      audio.playSfx('discover');
    }
    const count = exploredQuests.size;
    if (exploredCountEl) exploredCountEl.textContent = `${count}/${quests.length}`;
    if (menuDexCountEl) menuDexCountEl.textContent = `(${count}/${quests.length})`;
    if (exploredBarEl) exploredBarEl.style.width = `${Math.round((count / Math.max(1, quests.length)) * 100)}%`;
  }

  // ---------------- DIALOGUE BOX WITH OFFICIAL 64x64 BATTLE PORTRAITS ----------------
  function openDialog({ speaker, badge, text, inspectAction, inspectLabel = 'Inspect Project', inspectIcon = 'ri-folder-open-fill', isBattleBtn = false, portraitKey = null, pitchShift = 0 }) {
    activeDialog = { speaker, badge, text, inspectAction };
    dialogSpeaker.textContent = speaker;
    if (dialogPortrait) {
      const pUrl = portraitKey && atlas.portraits ? atlas.portraits[portraitKey] : null;
      if (pUrl) {
        dialogPortrait.src = pUrl;
        dialogPortrait.alt = `${speaker} official GBA sprite`;
        dialogPortrait.hidden = false;
      } else {
        dialogPortrait.hidden = true;
      }
    }
    if (badge) {
      dialogBadge.textContent = badge;
      dialogBadge.hidden = false;
    } else {
      dialogBadge.hidden = true;
    }
    if (inspectAction) {
      dialogInspectBtn.hidden = false;
      dialogInspectBtn.innerHTML = `<i class="${inspectIcon}" aria-hidden="true"></i> ${inspectLabel}`;
      dialogInspectBtn.style.background = isBattleBtn ? '#dc2626' : '';
    } else {
      dialogInspectBtn.hidden = true;
    }
    dialogBar.hidden = false;
    dialogFullText = text;
    dialogText.textContent = '';
    dialogTyping = true;
    clearTimeout(dialogTypeTimer);

    let idx = 0;
    const typeNext = () => {
      if (!dialogTyping) return;
      idx++;
      dialogText.textContent = dialogFullText.slice(0, idx);
      const ch = dialogFullText[idx - 1];
      if (ch && /[a-zA-Z0-9]/.test(ch) && idx % 3 === 1) {
        audio.playMumbleSyllable(ch, ch === '!' || ch === '?' ? 0.6 : 0, pitchShift);
      }
      if (idx >= dialogFullText.length) {
        dialogTyping = false;
        return;
      }
      const pause = ch === '.' || ch === '!' || ch === '?' ? 115 : ch === ',' ? 65 : 20;
      dialogTypeTimer = window.setTimeout(typeNext, pause);
    };
    typeNext();
  }

  function finishOrAdvanceDialog() {
    if (!activeDialog) return;
    if (dialogTyping) {
      clearTimeout(dialogTypeTimer);
      dialogTyping = false;
      dialogText.textContent = dialogFullText;
      return;
    }
    if (activeDialog.inspectAction) {
      const fn = activeDialog.inspectAction;
      closeDialog();
      fn();
    } else {
      closeDialog();
    }
  }

  function closeDialog() {
    clearTimeout(dialogTypeTimer);
    dialogTyping = false;
    activeDialog = null;
    if (dialogBar) dialogBar.hidden = true;
  }

  dialogInspectBtn.addEventListener('click', () => {
    if (activeDialog && activeDialog.inspectAction) {
      const fn = activeDialog.inspectAction;
      closeDialog();
      fn();
    }
  });
  dialogCloseBtn.addEventListener('click', () => {
    audio.playSfx('close');
    closeDialog();
  });
  dialogBar.addEventListener('click', e => {
    if (e.target.closest('button')) return;
    finishOrAdvanceDialog();
  });

  // ---------------- INTERACTABLE DETECTION ----------------
  function findNearbyInteractable() {
    const dirVec = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }[player.dir];
    const ftx = Math.floor(player.x + dirVec[0] * 0.85);
    const fty = Math.floor(player.y + dirVec[1] * 0.85);

    for (const b of currentMap.buildings) {
      const dist = Math.hypot(player.x - (b.door.tx + 0.5), player.y - (b.door.ty + 0.5));
      if (dist <= 1.05 || (ftx >= b.rect.tx && ftx < b.rect.tx + b.rect.w && fty >= b.rect.ty && fty < b.rect.ty + b.rect.h && dist <= 1.6)) {
        return { type: 'building', label: b.kind === 'quest' ? `OPEN #${b.data.stop}` : `OPEN ${b.label}`, target: b };
      }
    }
    for (const s of currentMap.signs) {
      const dist = Math.hypot(player.x - (s.tx + 0.5), player.y - (s.ty + 0.5));
      if (dist <= 1.45 || (ftx === s.tx && fty === s.ty)) {
        return { type: 'sign', label: s.isItemBall ? 'TAKE' : 'READ', target: s };
      }
    }
    for (const c of currentMap.creatures) {
      const st = entityStates.get(c.id);
      if (Math.hypot(player.x - (st.x + 0.5), player.y - (st.y + 0.5)) <= (c.isBossBattle ? 1.85 : 1.55)) {
        return { type: 'creature', label: c.isBossBattle ? 'BATTLE!' : c.name.toUpperCase(), target: c };
      }
    }
    for (const n of currentMap.npcs) {
      const st = entityStates.get(n.id);
      if (Math.hypot(player.x - (st.x + 0.5), player.y - (st.y + 0.5)) <= 1.55) {
        return { type: 'npc', label: 'TALK', target: n };
      }
    }
    return null;
  }

  function triggerInteraction(entry) {
    if (!entry) return;
    if (entry.type === 'building') {
      const b = entry.target;
      audio.playSfx('select');
      if (b.kind === 'quest') {
        markQuestExplored(b.data.id);
        openDialog({
          speaker: b.data.landmarkName,
          badge: `STOP #${b.data.stop} • ${b.data.courseCode}`,
          text: b.data.dialogue,
          inspectAction: () => openProjectModal('quest', quests.indexOf(b.data))
        });
      } else {
        openDialog({
          speaker: b.data.landmarkName,
          badge: `${b.data.slot} • ${b.data.statusLabel.toUpperCase()}`,
          text: b.data.dialogue,
          inspectAction: () => openProjectModal('dev', devProjects.indexOf(b.data))
        });
      }
    } else if (entry.type === 'sign') {
      audio.playSfx(entry.target.sfx || 'select');
      openDialog({ speaker: entry.target.speaker, badge: currentMap.name, text: entry.target.text });
    } else if (entry.type === 'npc') {
      audio.playSfx('exclaim');
      const st = entityStates.get(entry.target.id);
      const dx = player.x - (st.x + 0.5);
      const dy = player.y - (st.y + 0.5);
      st.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : dy > 0 ? 'down' : 'up';
      openDialog({
        speaker: entry.target.name,
        badge: entry.target.partner ? `TRAINER & ${entry.target.partner.toUpperCase()}` : 'TRAINER',
        portraitKey: entry.target.partner || null,
        text: entry.target.text,
        pitchShift: 26
      });
    } else if (entry.type === 'creature') {
      const c = entry.target;
      audio.playSfx(c.sfx || 'poke');
      const st = entityStates.get(c.id);
      floatingEmotes.push({ x: st.x + 0.5, y: st.y - 0.3, text: c.emote || '✨', ttl: 1.4 });
      if (c.isBossBattle) {
        const pInfo = getPartnerInfo();
        const statusMsg = userProfile.snorlaxCaught
          ? `Snorlax grins happily! (Caught!) Want a friendly Dev Lab sparring match with ${pInfo.name}?`
          : userProfile.snorlaxBeaten
          ? `Snorlax woke up for a rematch! Challenge LV.30 Snorlax again with ${pInfo.name}?`
          : c.text;
        openDialog({
          speaker: 'Wild Snorlax',
          badge: userProfile.snorlaxCaught ? 'CAUGHT • LV.30 BOSS' : 'LV.30 BOSS ENCOUNTER',
          portraitKey: 'snorlax',
          text: statusMsg,
          inspectAction: () => openSnorlaxBattle(),
          inspectLabel: userProfile.snorlaxBeaten ? 'Rematch Snorlax!' : 'BATTLE SNORLAX!',
          inspectIcon: 'ri-sword-fill',
          isBattleBtn: true,
          pitchShift: -36
        });
      } else {
        openDialog({
          speaker: c.name,
          badge: 'WILD POKÉMON',
          portraitKey: c.portrait || null,
          text: c.text,
          pitchShift: 65
        });
      }
    }
  }

  function petPartner() {
    const pInfo = getPartnerInfo();
    audio.playSfx(pInfo.cry || 'pikachu');
    partner.emoteText = pInfo.emote;
    partner.emoteTimer = 1.6;
    openDialog({
      speaker: pInfo.name,
      badge: `PARTNER • LV.${pInfo.lv}`,
      portraitKey: pInfo.id,
      text: `${pInfo.emote} ${pInfo.name} (${pInfo.type}) is happily exploring beside you! Open Customize anytime to change Tan's style or swap partners!`,
      inspectAction: openCustomizerModal,
      inspectLabel: 'Customize Trainer & Partner',
      inspectIcon: 'ri-t-shirt-2-fill',
      pitchShift: 72
    });
  }

  function handleActionPress() {
    if (isAnyModalOpen()) return;
    if (activeDialog) {
      finishOrAdvanceDialog();
      return;
    }
    const target = findNearbyInteractable();
    if (target) triggerInteraction(target);
    else petPartner();
  }

  actionBtn.addEventListener('click', handleActionPress);

  // ---------------- CHARACTER & PARTNER CUSTOMIZER MODAL ----------------
  function renderCustomizerUI() {
    if (!custStyleRow || !custPartnerGrid) return;
    const pInfo = getPartnerInfo();
    const tInfo = atlas.TRAINER_STYLES.find(s => s.id === userProfile.trainerStyle) || atlas.TRAINER_STYLES[0];
    if (custPreviewName) custPreviewName.textContent = `${tInfo.label} & ${pInfo.name}`;
    if (custPreviewSub) custPreviewSub.textContent = `${pInfo.type} Partner • LV.${pInfo.lv}`;
    if (custTanColors) custTanColors.classList.toggle('is-disabled', !tInfo.customizable);

    // Trainer Style buttons
    custStyleRow.replaceChildren();
    atlas.TRAINER_STYLES.forEach(st => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `cust-style-btn ${userProfile.trainerStyle === st.id ? 'is-active' : ''}`;
      btn.textContent = st.label;
      btn.addEventListener('click', () => {
        userProfile.trainerStyle = st.id;
        audio.playSfx('select');
        saveUserProfile();
        renderCustomizerUI();
      });
      custStyleRow.appendChild(btn);
    });

    // Swatch builder
    const buildSwatches = (container, list, currentKey, propName) => {
      container.replaceChildren();
      list.forEach(sw => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `cust-swatch ${userProfile[propName] === sw.id ? 'is-active' : ''}`;
        btn.style.background = sw.hex;
        btn.title = sw.label;
        btn.setAttribute('aria-label', sw.label);
        btn.addEventListener('click', () => {
          userProfile[propName] = sw.id;
          audio.playSfx('select');
          saveUserProfile();
          renderCustomizerUI();
        });
        container.appendChild(btn);
      });
    };
    buildSwatches(custJacketRow, atlas.CUSTOM_PALETTES.jacket, userProfile.jacketId, 'jacketId');
    buildSwatches(custHairRow, atlas.CUSTOM_PALETTES.hair, userProfile.hairId, 'hairId');
    buildSwatches(custLanyardRow, atlas.CUSTOM_PALETTES.lanyard, userProfile.lanyardId, 'lanyardId');

    // 11 Official Partner Pokémon Cards
    custPartnerGrid.replaceChildren();
    atlas.PARTNER_ROSTER.forEach(pk => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `cust-partner-card ${userProfile.partnerId === pk.id ? 'is-active' : ''}`;
      card.innerHTML = `
        <img src="${atlas.portraits[pk.id]}" alt="${pk.name}" />
        <strong>${pk.name}</strong>
        <span class="cust-partner-type">${pk.type}</span>
      `;
      card.addEventListener('click', () => {
        userProfile.partnerId = pk.id;
        audio.playSfx(pk.cry || 'select');
        partner.emoteText = pk.emote;
        partner.emoteTimer = 1.6;
        saveUserProfile();
        renderCustomizerUI();
      });
      custPartnerGrid.appendChild(card);
    });
  }

  function drawCustomizerPreview() {
    if (!custPreviewCtx || !custModal || custModal.hidden) return;
    const w = custPreviewCanvas.width;
    const h = custPreviewCanvas.height;
    custPreviewCtx.clearRect(0, 0, w, h);
    custPreviewCtx.imageSmoothingEnabled = false;

    // Mini FireRed meadow ground strip
    custPreviewCtx.fillStyle = '#5eb870';
    custPreviewCtx.fillRect(0, h - 42, w, 42);
    custPreviewCtx.fillStyle = '#ebd798';
    custPreviewCtx.fillRect(18, h - 34, w - 36, 22);
    custPreviewCtx.strokeStyle = '#9ac983';
    custPreviewCtx.lineWidth = 3;
    custPreviewCtx.strokeRect(18, h - 34, w - 36, 22);

    const previewTile = 44; // Crisp ~2.75x display size inside 224x136 box
    const walkFrame = Math.floor(worldTime * 4) % 4;
    const toggle = (Math.floor(worldTime * 4) % 2) === 1;
    const pSpec = atlas.pokemon[userProfile.partnerId] || atlas.pokemon.pikachu;

    PA.drawPerson(custPreviewCtx, getPlayerSheet(), 'down', walkFrame, 76, h - 18, previewTile);
    PA.drawPokemon(custPreviewCtx, pSpec, 'down', toggle, 152, h - 16, previewTile, 1.05);
  }

  function openCustomizerModal() {
    audio.playSfx('open');
    renderCustomizerUI();
    custModal.hidden = false;
  }
  function closeCustomizerModal() {
    custModal.hidden = true;
    audio.playSfx('close');
  }

  [customizeTriggerBtn, navCustomizeBtn, introOpenCustomizeBtn].forEach(b => b && b.addEventListener('click', openCustomizerModal));
  [custClose, custSaveBtn].forEach(b => b && b.addEventListener('click', closeCustomizerModal));
  if (custModal) custModal.addEventListener('click', e => { if (e.target === custModal) closeCustomizerModal(); });
  if (custResetBtn) {
    custResetBtn.addEventListener('click', () => {
      userProfile.trainerStyle = 'tan';
      userProfile.jacketId = 'charcoal';
      userProfile.hairId = 'jet';
      userProfile.lanyardId = 'dnsc';
      userProfile.partnerId = 'pikachu';
      audio.playSfx('pikachu');
      saveUserProfile();
      renderCustomizerUI();
    });
  }

  // ---------------- PLAYABLE GEN 3 SNORLAX BOSS BATTLE SYSTEM ----------------
  const PARTNER_MOVES = {
    pikachu: [
      { name: 'Thunderbolt', type: 'Electric', power: 44, meta: 'Electric • 44 PWR' },
      { name: 'Iron Tail', type: 'Steel', power: 40, meta: 'Steel • 40 PWR' },
      { name: 'Quick Attack', type: 'Normal', power: 30, meta: 'Priority • 30 PWR' },
      { name: 'Volt Charge', type: 'Boost', power: 0, heal: 30, boost: 1.35, meta: 'Heal +30 & Boost' }
    ],
    charizard: [
      { name: 'Flamethrower', type: 'Fire', power: 48, meta: 'Fire • 48 PWR' },
      { name: 'Dragon Claw', type: 'Dragon', power: 44, meta: 'Dragon • 44 PWR' },
      { name: 'Slash', type: 'Normal', power: 36, meta: 'High Crit • 36 PWR' },
      { name: 'Roost', type: 'Heal', power: 0, heal: 42, boost: 1.25, meta: 'Heal +42 & Boost' }
    ],
    charmander: [
      { name: 'Ember Burst', type: 'Fire', power: 40, meta: 'Fire • 40 PWR' },
      { name: 'Fire Fang', type: 'Fire', power: 44, meta: 'Fire • 44 PWR' },
      { name: 'Scratch', type: 'Normal', power: 32, meta: 'Normal • 32 PWR' },
      { name: 'Sunny Spirit', type: 'Boost', power: 0, heal: 32, boost: 1.4, meta: 'Heal +32 & Boost' }
    ],
    squirtle: [
      { name: 'Hydro Pulse', type: 'Water', power: 44, meta: 'Water • 44 PWR' },
      { name: 'Aqua Tail', type: 'Water', power: 42, meta: 'Water • 42 PWR' },
      { name: 'Bite', type: 'Dark', power: 34, meta: 'Dark • 34 PWR' },
      { name: 'Shell Rest', type: 'Heal', power: 0, heal: 38, boost: 1.3, meta: 'Heal +38 & Boost' }
    ],
    bulbasaur: [
      { name: 'Razor Leaf', type: 'Grass', power: 42, meta: 'Grass • 42 PWR' },
      { name: 'Vine Whip', type: 'Grass', power: 38, meta: 'Grass • 38 PWR' },
      { name: 'Giga Drain', type: 'Grass', power: 34, drain: 18, meta: 'Drain +18 HP' },
      { name: 'Synthesis', type: 'Heal', power: 0, heal: 44, boost: 1.25, meta: 'Heal +44 & Boost' }
    ],
    eevee: [
      { name: 'Swift Stars', type: 'Normal', power: 40, meta: 'Never Miss • 40' },
      { name: 'Double-Edge', type: 'Normal', power: 48, meta: 'Heavy • 48 PWR' },
      { name: 'Shadow Ball', type: 'Ghost', power: 38, meta: 'Ghost • 38 PWR' },
      { name: 'Helping Cheer', type: 'Boost', power: 0, heal: 36, boost: 1.35, meta: 'Heal +36 & Boost' }
    ],
    lucario: [
      { name: 'Aura Sphere', type: 'Fighting', power: 58, superEff: true, meta: 'SUPER EFF • 58' },
      { name: 'Force Palm', type: 'Fighting', power: 50, superEff: true, meta: 'SUPER EFF • 50' },
      { name: 'Metal Claw', type: 'Steel', power: 40, meta: 'Steel • 40 PWR' },
      { name: 'Calm Aura', type: 'Boost', power: 0, heal: 36, boost: 1.35, meta: 'Heal +36 & Boost' }
    ],
    gengar: [
      { name: 'Dark Pulse', type: 'Dark', power: 46, meta: 'Dark • 46 PWR' },
      { name: 'Sludge Bomb', type: 'Poison', power: 44, meta: 'Poison • 44 PWR' },
      { name: 'Dream Eater', type: 'Psychic', power: 42, drain: 20, meta: 'Drain +20 HP' },
      { name: 'Hex Focus', type: 'Boost', power: 0, heal: 32, boost: 1.4, meta: 'Heal +32 & Boost' }
    ],
    mimikyu: [
      { name: 'Play Rough', type: 'Fairy', power: 48, meta: 'Fairy • 48 PWR' },
      { name: 'Wood Hammer', type: 'Grass', power: 44, meta: 'Grass • 44 PWR' },
      { name: 'Shadow Sneak', type: 'Ghost', power: 36, meta: 'Ghost • 36 PWR' },
      { name: 'Cozy Patch', type: 'Heal', power: 0, heal: 38, boost: 1.3, meta: 'Heal +38 & Boost' }
    ],
    jigglypuff: [
      { name: 'Dazzling Gleam', type: 'Fairy', power: 46, meta: 'Fairy • 46 PWR' },
      { name: 'Hyper Voice', type: 'Normal', power: 42, meta: 'Sound • 42 PWR' },
      { name: 'Draining Kiss', type: 'Fairy', power: 34, drain: 22, meta: 'Drain +22 HP' },
      { name: 'Encore Rest', type: 'Heal', power: 0, heal: 42, boost: 1.3, meta: 'Heal +42 & Boost' }
    ],
    rotom: [
      { name: 'Discharge', type: 'Electric', power: 46, meta: 'Electric • 46 PWR' },
      { name: 'Overheat App', type: 'Fire', power: 48, meta: 'Fire • 48 PWR' },
      { name: 'Air Slash', type: 'Flying', power: 38, meta: 'Flying • 38 PWR' },
      { name: 'Code Reboot', type: 'Boost', power: 0, heal: 38, boost: 1.35, meta: 'Heal +38 & Boost' }
    ]
  };

  let battleState = null;

  function setHpBar(fillEl, textEl, hp, maxHp) {
    const pct = Math.max(0, Math.min(100, Math.round((hp / maxHp) * 100)));
    fillEl.style.width = `${pct}%`;
    fillEl.classList.toggle('is-warn', pct <= 50 && pct > 22);
    fillEl.classList.toggle('is-low', pct <= 22);
    textEl.textContent = `${Math.max(0, hp)} / ${maxHp}`;
  }

  function calcCatchPct() {
    if (!battleState) return 20;
    const missingRatio = 1 - battleState.enemyHp / battleState.enemyMaxHp;
    return Math.min(95, Math.round(18 + missingRatio * 74 + (battleState.enemySleep > 0 ? 14 : 0)));
  }

  function setBattleLocked(locked) {
    if (!battleState) return;
    battleState.busy = locked;
    battleMovesGrid.querySelectorAll('button').forEach(b => (b.disabled = locked));
    battleCatchBtn.disabled = locked;
    battleRunBtn.disabled = locked;
  }

  function updateBattleHud() {
    if (!battleState) return;
    setHpBar(battleEnemyHpFill, battleEnemyHpText, battleState.enemyHp, battleState.enemyMaxHp);
    setHpBar(battlePlayerHpFill, battlePlayerHpText, battleState.playerHp, battleState.playerMaxHp);
    battleEnemyStatus.hidden = battleState.enemySleep <= 0;
    battleCatchLabel.textContent = `Poké Ball (${calcCatchPct()}%)`;
  }

  function endBattle(outcome, msg) {
    if (!battleState) return;
    battleState.ended = true;
    battleState.busy = true;
    battleLogText.textContent = msg;
    battleControls.hidden = true;
    battleEndActions.hidden = false;
    if (outcome === 'won') {
      userProfile.snorlaxBeaten = true;
      saveUserProfile();
      audio.playSfx('badge');
    } else if (outcome === 'caught') {
      userProfile.snorlaxBeaten = true;
      userProfile.snorlaxCaught = true;
      saveUserProfile();
      audio.playSfx('levelup');
    }
  }

  function runSnorlaxTurn() {
    if (!battleState || battleState.ended) return;

    // Sleeping turn after Rest
    if (battleState.enemySleep > 0) {
      battleState.enemySleep--;
      battleLogText.textContent = 'SNORLAX is snoozing loudly... Zzz... (Free turn!)';
      updateBattleHud();
      window.setTimeout(() => setBattleLocked(false), 780);
      return;
    }

    // Use Rest once when below 42% HP
    if (!battleState.usedRest && battleState.enemyHp < battleState.enemyMaxHp * 0.42 && Math.random() < 0.65) {
      battleState.usedRest = true;
      battleState.enemySleep = 1;
      battleState.enemyHp = Math.min(battleState.enemyMaxHp, battleState.enemyHp + 36);
      audio.playSfx('heal');
      battleLogText.textContent = 'SNORLAX used REST! It fell asleep and recovered +36 HP!';
      updateBattleHud();
      window.setTimeout(() => setBattleLocked(false), 900);
      return;
    }

    const attacks = [
      { name: 'BODY SLAM', min: 18, max: 26 },
      { name: 'HEAVY CRUNCH', min: 16, max: 24 },
      { name: 'ROLLOUT', min: 14, max: 22 }
    ];
    const atk = attacks[Math.floor(Math.random() * attacks.length)];
    const dmg = Math.floor(atk.min + Math.random() * (atk.max - atk.min + 1));

    battleEnemySprite.classList.add('is-attack-enemy');
    audio.playSfx('snorlax');
    window.setTimeout(() => {
      battleEnemySprite.classList.remove('is-attack-enemy');
      battlePlayerSprite.classList.add('is-hit');
      battleArena.classList.add('is-shaking');
      audio.playSfx('bump');
      battleState.playerHp = Math.max(0, battleState.playerHp - dmg);
      battleLogText.textContent = `Wild SNORLAX used ${atk.name}! ${battleState.partner.name.toUpperCase()} took ${dmg} damage!`;
      updateBattleHud();

      window.setTimeout(() => {
        battlePlayerSprite.classList.remove('is-hit');
        battleArena.classList.remove('is-shaking');
        if (battleState.playerHp <= 0) {
          battlePlayerSprite.classList.add('is-fainted');
          endBattle('lost', `${battleState.partner.name.toUpperCase()} fainted! Tan healed up at the Dev Lab — ready for a rematch?`);
        } else {
          setBattleLocked(false);
        }
      }, 600);
    }, 340);
  }

  function executePlayerMove(move) {
    if (!battleState || battleState.busy || battleState.ended) return;
    setBattleLocked(true);

    if (move.power <= 0) {
      // Heal / Boost move
      const healed = move.heal || 32;
      battleState.playerHp = Math.min(battleState.playerMaxHp, battleState.playerHp + healed);
      battleState.atkBoost = Math.max(battleState.atkBoost, move.boost || 1.3);
      audio.playSfx('heal');
      battleLogText.textContent = `${battleState.partner.name.toUpperCase()} used ${move.name.toUpperCase()}! Recovered +${healed} HP and powered up!`;
      updateBattleHud();
      window.setTimeout(runSnorlaxTurn, 950);
      return;
    }

    const variance = 0.9 + Math.random() * 0.22;
    const crit = Math.random() < 0.14 ? 1.35 : 1;
    const dmg = Math.max(12, Math.round(move.power * battleState.atkBoost * variance * crit));
    battleState.atkBoost = 1;

    battlePlayerSprite.classList.add('is-attack-player');
    audio.playSfx(battleState.partner.cry || 'select');

    window.setTimeout(() => {
      battlePlayerSprite.classList.remove('is-attack-player');
      battleEnemySprite.classList.add('is-hit');
      battleArena.classList.add('is-shaking');
      audio.playSfx('exclaim');

      battleState.enemyHp = Math.max(0, battleState.enemyHp - dmg);
      let extra = '';
      if (move.superEff) extra = " It's SUPER EFFECTIVE!";
      else if (crit > 1) extra = ' A critical hit!';

      if (move.drain) {
        battleState.playerHp = Math.min(battleState.playerMaxHp, battleState.playerHp + move.drain);
        extra += ` Drained +${move.drain} HP!`;
      }

      battleLogText.textContent = `${battleState.partner.name.toUpperCase()} used ${move.name.toUpperCase()}! Dealt ${dmg} damage!${extra}`;
      updateBattleHud();

      window.setTimeout(() => {
        battleEnemySprite.classList.remove('is-hit');
        battleArena.classList.remove('is-shaking');
        if (battleState.enemyHp <= 0) {
          battleEnemySprite.classList.add('is-fainted');
          endBattle('won', `VICTORY!! Wild SNORLAX fainted! ${battleState.partner.name.toUpperCase()} earned the Dev Lab Boss Trophy! 🏆`);
        } else {
          runSnorlaxTurn();
        }
      }, 650);
    }, 340);
  }

  function handleThrowPokeball() {
    if (!battleState || battleState.busy || battleState.ended) return;
    setBattleLocked(true);
    const chance = calcCatchPct();
    audio.playSfx('select');
    battleEnemySprite.style.opacity = '0.15';
    battlePokeball.hidden = false;
    battleLogText.textContent = `Tan threw a POKÉ BALL at Wild SNORLAX! (${chance}% odds...)`;

    window.setTimeout(() => {
      const roll = Math.random() * 100;
      if (roll <= chance) {
        battleEnemySprite.style.opacity = '0';
        endBattle('caught', `GOTCHA!! Wild SNORLAX was caught! It happily joined Tan's Dev Lab squad! 🎉`);
      } else {
        battlePokeball.hidden = true;
        battleEnemySprite.style.opacity = '1';
        audio.playSfx('snorlax');
        battleLogText.textContent = 'Oh no! SNORLAX broke free! Weaken its HP more for higher catch odds!';
        window.setTimeout(runSnorlaxTurn, 900);
      }
    }, 1150);
  }

  function openSnorlaxBattle() {
    const pInfo = getPartnerInfo();
    const moves = PARTNER_MOVES[pInfo.id] || PARTNER_MOVES.pikachu;
    battleState = {
      partner: pInfo,
      enemyMaxHp: 160,
      enemyHp: 160,
      playerMaxHp: 120,
      playerHp: 120,
      atkBoost: 1,
      enemySleep: 0,
      usedRest: false,
      busy: false,
      ended: false
    };

    battlePlayerName.textContent = pInfo.name.toUpperCase();
    battlePlayerLv.textContent = `Lv.${pInfo.lv}`;
    battlePlayerSprite.src = atlas.backSprites[pInfo.id] || atlas.portraits[pInfo.id];
    battlePlayerSprite.alt = pInfo.name;
    battlePlayerSprite.className = 'battle-sprite battle-sprite-player';
    battleEnemySprite.src = atlas.portraits.snorlax;
    battleEnemySprite.className = 'battle-sprite battle-sprite-enemy';
    battleEnemySprite.style.opacity = '1';
    battlePokeball.hidden = true;

    battleControls.hidden = false;
    battleEndActions.hidden = true;
    battleLogText.textContent = `A wild LV.30 SNORLAX woke up in the Dev Lab Arena! Go, ${pInfo.name.toUpperCase()}!`;

    battleMovesGrid.replaceChildren();
    moves.forEach(m => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'battle-move-btn';
      btn.innerHTML = `<span class="battle-move-name">${m.name}</span><span class="battle-move-meta">${m.meta}</span>`;
      btn.addEventListener('click', () => executePlayerMove(m));
      battleMovesGrid.appendChild(btn);
    });

    updateBattleHud();
    setBattleLocked(false);
    battleModal.hidden = false;
    audio.enterBattleBgm();
    audio.playSfx('snorlax');
  }

  function closeSnorlaxBattle() {
    battleModal.hidden = true;
    battleState = null;
    audio.exitBattleBgm();
    audio.playSfx('close');
  }

  if (battleCatchBtn) battleCatchBtn.addEventListener('click', handleThrowPokeball);
  if (battleRunBtn) battleRunBtn.addEventListener('click', closeSnorlaxBattle);
  if (battleCloseX) battleCloseX.addEventListener('click', closeSnorlaxBattle);
  if (battleReturnBtn) battleReturnBtn.addEventListener('click', closeSnorlaxBattle);
  if (battleRematchBtn) battleRematchBtn.addEventListener('click', openSnorlaxBattle);

  // ---------------- UNIFIED PROJECT & DEV LAB DETAIL MODAL ----------------
  function renderProjectModal() {
    const item = activeModalList[activeModalIndex];
    if (!item) return;
    pmMedia.replaceChildren();

    if (activeModalKind === 'quest') {
      pmKicker.textContent = `STOP #${item.stop} • QUEST TOWN`;
      pmKicker.className = 'pm-kicker is-quest';
      pmMeta.textContent = `${item.courseCode} • Semester ${item.semester}`;
      pmLandmark.textContent = item.landmarkName;
      pmCourse.textContent = `${item.courseCode} — ${item.courseName}`;
      pmTitle.textContent = item.title;
      pmProgressWrap.hidden = true;
      pmDesc.textContent = item.description;

      if (item.mediaType === 'video') {
        const video = document.createElement('video');
        video.src = item.mediaSrc;
        video.controls = true;
        video.playsInline = true;
        video.preload = 'metadata';
        audio.bindVideoAudioSync(video);
        pmMedia.appendChild(video);
      } else {
        const img = document.createElement('img');
        img.src = item.mediaSrc;
        img.alt = `${item.title} showcase`;
        pmMedia.appendChild(img);
      }

      pmTags.replaceChildren();
      (item.tags || []).forEach(t => {
        const s = document.createElement('span');
        s.className = 'pm-tag';
        s.textContent = t;
        pmTags.appendChild(s);
      });

      if (item.externalUrl) {
        pmExternal.href = item.externalUrl;
        pmExternalLabel.textContent = item.externalLabel || 'Open External Link';
        pmExternal.hidden = false;
      } else {
        pmExternal.hidden = true;
      }
      if (pmRepo) pmRepo.hidden = true;
      pmCounter.textContent = `Quest ${activeModalIndex + 1} of ${activeModalList.length}`;
    } else {
      const isWip = item.status === 'in-development';
      pmKicker.textContent = `${item.slot} • ${isWip ? '🚧 IN DEVELOPMENT' : '🚀 DEVELOPED'}`;
      pmKicker.className = `pm-kicker ${isWip ? 'is-wip' : 'is-rel'}`;
      pmMeta.textContent = `${item.category} • Dev Lab District`;
      pmLandmark.textContent = item.landmarkName;
      pmCourse.textContent = isWip ? 'Active Development Bay' : 'Shipped & Released Showcase';
      pmTitle.textContent = item.title;
      pmProgressWrap.hidden = false;
      pmProgressLabel.textContent = isWip ? `Build Progress: ${item.progress}%` : 'Build Status: 100% Developed';
      pmProgressFill.style.width = `${item.progress}%`;
      pmProgressFill.className = `pm-progress-fill ${isWip ? 'is-wip' : 'is-rel'}`;
      pmDesc.textContent = item.description;

      if (item.mediaType === 'video' && item.mediaSrc) {
        const video = document.createElement('video');
        video.src = item.mediaSrc;
        if (item.posterSrc) video.poster = item.posterSrc;
        video.controls = true;
        video.playsInline = true;
        video.preload = 'metadata';
        audio.bindVideoAudioSync(video);
        pmMedia.appendChild(video);
      } else if (item.mediaType === 'image' && item.mediaSrc) {
        const img = document.createElement('img');
        img.src = item.mediaSrc;
        img.alt = `${item.title} preview`;
        pmMedia.appendChild(img);
      } else {
        const box = document.createElement('div');
        box.className = `dev-blueprint-card ${isWip ? 'is-wip' : 'is-rel'}`;
        box.innerHTML = `
          <div class="bp-grid-bg"></div>
          <span class="bp-slot-badge">${item.slot}</span>
          <i class="${isWip ? 'ri-tools-fill' : 'ri-rocket-2-fill'} bp-icon" aria-hidden="true"></i>
          <strong>${item.title}</strong>
          <p>${isWip ? 'Active Dev Bay — Drop screenshots into data/dev-projects.js' : 'Released Showcase — Ready for live build media'}</p>
        `;
        pmMedia.appendChild(box);
      }

      pmTags.replaceChildren();
      (item.stack || []).forEach(t => {
        const s = document.createElement('span');
        s.className = 'pm-tag';
        s.textContent = t;
        pmTags.appendChild(s);
      });

      if (item.demoUrl) {
        pmExternal.href = item.demoUrl;
        pmExternalLabel.textContent = item.demoLabel || 'Open Live System';
        pmExternal.hidden = false;
      } else {
        pmExternal.hidden = true;
      }
      if (pmRepo) {
        if (item.repoUrl) {
          pmRepo.href = item.repoUrl;
          if (pmRepoLabel) pmRepoLabel.textContent = item.repoLabel || 'GitHub Repo';
          pmRepo.hidden = false;
        } else {
          pmRepo.hidden = true;
        }
      }
      pmCounter.textContent = `Dev Project ${activeModalIndex + 1} of ${activeModalList.length}`;
    }
  }

  function openProjectModal(kind, index) {
    activeModalKind = kind;
    activeModalList = kind === 'quest' ? quests : devProjects;
    activeModalIndex = Math.max(0, Math.min(activeModalList.length - 1, index));
    if (kind === 'quest' && quests[activeModalIndex]) markQuestExplored(quests[activeModalIndex].id);
    audio.playSfx('open');
    renderProjectModal();
    detailModal.hidden = false;
  }

  function closeProjectModal() {
    const vid = pmMedia.querySelector('video');
    if (vid && !vid.paused) vid.pause();
    detailModal.hidden = true;
    audio.playSfx('close');
  }

  pmClose.addEventListener('click', closeProjectModal);
  pmBack.addEventListener('click', closeProjectModal);
  detailModal.addEventListener('click', e => { if (e.target === detailModal) closeProjectModal(); });
  pmPrev.addEventListener('click', () => {
    const vid = pmMedia.querySelector('video'); if (vid && !vid.paused) vid.pause();
    activeModalIndex = (activeModalIndex - 1 + activeModalList.length) % activeModalList.length;
    if (activeModalKind === 'quest') markQuestExplored(quests[activeModalIndex].id);
    audio.playSfx('select'); renderProjectModal();
  });
  pmNext.addEventListener('click', () => {
    const vid = pmMedia.querySelector('video'); if (vid && !vid.paused) vid.pause();
    activeModalIndex = (activeModalIndex + 1) % activeModalList.length;
    if (activeModalKind === 'quest') markQuestExplored(quests[activeModalIndex].id);
    audio.playSfx('select'); renderProjectModal();
  });

  // ---------------- QUEST DEX & FAST TRAVEL MODAL ----------------
  function renderDexGrid() {
    dexGrid.replaceChildren();
    let items = [];
    if (activeDexTab === 'all') items = quests.map((q, idx) => ({ kind: 'quest', idx, data: q }));
    else if (activeDexTab === 'sem1') items = quests.map((q, idx) => ({ kind: 'quest', idx, data: q })).filter(x => x.data.semester === 1);
    else if (activeDexTab === 'sem2') items = quests.map((q, idx) => ({ kind: 'quest', idx, data: q })).filter(x => x.data.semester === 2);
    else items = devProjects.map((p, idx) => ({ kind: 'dev', idx, data: p }));

    items.forEach(({ kind, idx, data }) => {
      const card = document.createElement('article');
      const isQuest = kind === 'quest';
      const isWip = !isQuest && data.status === 'in-development';
      const explored = isQuest && exploredQuests.has(data.id);

      card.className = `dex-card ${explored ? 'is-explored' : ''} ${!isQuest ? (isWip ? 'is-wip' : 'is-rel') : ''}`;
      const badgeTxt = isQuest ? `Stop #${data.stop} • ${data.courseCode}` : `${data.slot} • ${data.statusLabel}`;
      card.innerHTML = `
        <div class="dex-card-top">
          <span class="dex-chip">${badgeTxt}</span>
          ${explored ? '<span class="dex-done"><i class="ri-checkbox-circle-fill"></i></span>' : ''}
        </div>
        <h3 class="dex-card-title">${data.title}</h3>
        <p class="dex-card-loc"><i class="ri-map-pin-2-fill"></i> ${data.landmarkName}</p>
        <p class="dex-card-sum">${data.shortSummary}</p>
        <div class="dex-card-actions">
          <button type="button" class="dex-btn-inspect"><i class="ri-eye-line"></i> Inspect</button>
          <button type="button" class="dex-btn-fly"><i class="ri-send-plane-fill"></i> Fly Here</button>
        </div>
      `;

      card.querySelector('.dex-btn-inspect').addEventListener('click', () => {
        dexModal.hidden = true;
        openProjectModal(kind, idx);
      });

      card.querySelector('.dex-btn-fly').addEventListener('click', () => {
        dexModal.hidden = true;
        const targetMap = isQuest ? 'quest-town' : 'dev-lab';
        const door = data.door;
        const arrive = () => {
          const b = currentMap.buildings.find(x => x.id === data.id);
          if (b) triggerInteraction({ type: 'building', target: b });
        };
        if (currentMap.id !== targetMap) {
          warpToMap(targetMap, door.tx, door.ty, 'up', arrive);
        } else {
          player.x = door.tx + 0.5;
          player.y = door.ty + 0.5;
          player.dir = 'up';
          player.path = [];
          resetTrail(player.x, player.y, 'up');
          arrive();
        }
      });

      dexGrid.appendChild(card);
    });
  }

  function openDexModal(tab = 'all') {
    activeDexTab = tab;
    dexTabs.forEach(t => {
      const match = t.dataset.dexTab === tab;
      t.classList.toggle('is-active', match);
      t.setAttribute('aria-selected', String(match));
    });
    renderDexGrid();
    audio.playSfx('open');
    dexModal.hidden = false;
  }

  dexTabs.forEach(t => {
    t.addEventListener('click', () => {
      audio.playSfx('select');
      activeDexTab = t.dataset.dexTab;
      dexTabs.forEach(x => { x.classList.toggle('is-active', x === t); x.setAttribute('aria-selected', String(x === t)); });
      renderDexGrid();
    });
  });
  dexClose.addEventListener('click', () => { dexModal.hidden = true; audio.playSfx('close'); });
  dexModal.addEventListener('click', e => { if (e.target === dexModal) { dexModal.hidden = true; audio.playSfx('close'); } });

  // ---------------- TRAINER CARD (CHARACTER PROFILE) ----------------
  function openProfileModal() {
    audio.playSfx('open');
    profileModal.hidden = false;
    profileModal.classList.remove('is-animated');
    requestAnimationFrame(() => requestAnimationFrame(() => profileModal.classList.add('is-animated')));
  }
  function closeProfileModal() { profileModal.hidden = true; audio.playSfx('close'); }
  [profileTriggerBtn, navProfileBtn].forEach(b => b && b.addEventListener('click', openProfileModal));
  [profileCloseX, profileBackBtn, profileStartBtn].forEach(b => b && b.addEventListener('click', closeProfileModal));
  profileModal.addEventListener('click', e => { if (e.target === profileModal) closeProfileModal(); });

  modeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.modeBtn;
      audio.playSfx('select');
      modeButtons.forEach(b => { b.classList.toggle('is-active', b === btn); b.setAttribute('aria-selected', String(b === btn)); });
      portraitViews.forEach(v => v.classList.toggle('is-active', v.dataset.portrait === mode));
    });
  });

  document.querySelectorAll('[data-copy]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const val = btn.dataset.copy;
      audio.playSfx('select');
      try { await navigator.clipboard.writeText(val); copyToast.textContent = `Copied: ${val}`; }
      catch { copyToast.textContent = val; }
      window.setTimeout(() => { if (copyToast.textContent.includes(val)) copyToast.textContent = ''; }, 2200);
    });
  });

  // ---------------- FLOATING HUD & CLASSIC POKÉMON FIRERED MENU DRAWER ----------------
  let gbaMenuOpen = false;
  let gbaMenuIndex = 0;

  function setGbaMenuSelection(idx, playBlip = false) {
    if (!gbaMenuItems.length) return;
    gbaMenuIndex = ((idx % gbaMenuItems.length) + gbaMenuItems.length) % gbaMenuItems.length;
    gbaMenuItems.forEach((btn, i) => btn.classList.toggle('is-selected', i === gbaMenuIndex));
    if (playBlip) audio.playSfx('select');
  }

  function openGbaMenu() {
    if (!gbaMenuDrawer || gbaMenuOpen) return;
    if (audioPopover && !audioPopover.hidden) {
      audioPopover.hidden = true;
      audioPopBtn.setAttribute('aria-expanded', 'false');
    }
    closeDialog();
    gbaMenuOpen = true;
    gbaMenuDrawer.hidden = false;
    if (gbaMenuBtn) {
      gbaMenuBtn.classList.add('is-open');
      gbaMenuBtn.setAttribute('aria-expanded', 'true');
    }
    setGbaMenuSelection(0, false);
    audio.playSfx('open');
  }

  function closeGbaMenu(silent = false) {
    if (!gbaMenuDrawer || !gbaMenuOpen) return;
    gbaMenuOpen = false;
    gbaMenuDrawer.hidden = true;
    if (gbaMenuBtn) {
      gbaMenuBtn.classList.remove('is-open');
      gbaMenuBtn.setAttribute('aria-expanded', 'false');
    }
    if (!silent) audio.playSfx('close');
  }

  function triggerGbaMenuAction(action) {
    closeGbaMenu(true);
    if (action === 'dex') openDexModal(currentMap.id === 'dev-lab' ? 'dev' : 'all');
    else if (action === 'zone') warpToMap(currentMap.id === 'dev-lab' ? 'quest-town' : 'dev-lab');
    else if (action === 'customize') openCustomizerModal();
    else if (action === 'profile') openProfileModal();
    else if (action === 'worlds') openWorldSelect({ fromGame: true });
    else audio.playSfx('close');
  }

  if (gbaMenuBtn) {
    gbaMenuBtn.addEventListener('click', e => {
      e.stopPropagation();
      if (gbaMenuOpen) closeGbaMenu();
      else openGbaMenu();
    });
  }

  gbaMenuItems.forEach((btn, idx) => {
    btn.addEventListener('mouseenter', () => setGbaMenuSelection(idx, false));
    btn.addEventListener('focus', () => setGbaMenuSelection(idx, false));
    btn.addEventListener('click', e => {
      e.stopPropagation();
      triggerGbaMenuAction(btn.dataset.menuAction);
    });
  });

  document.addEventListener('click', e => {
    if (gbaMenuOpen && gbaMenuDrawer && !gbaMenuDrawer.contains(e.target) && e.target !== gbaMenuBtn && !gbaMenuBtn.contains(e.target)) {
      closeGbaMenu(true);
    }
  });

  zoneBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.zoneBtn;
      if (target !== currentMap.id) warpToMap(target);
    });
  });

  if (navDexBtn) navDexBtn.addEventListener('click', () => openDexModal(currentMap.id === 'dev-lab' ? 'dev' : 'all'));
  if (navDevBtn) navDevBtn.addEventListener('click', () => warpToMap(currentMap.id === 'dev-lab' ? 'quest-town' : 'dev-lab'));

  function applyTimeMode(mode) {
    timeMode = mode;
    document.body.dataset.time = mode;
    const label = mode === 'day' ? 'Day' : mode === 'sunset' ? 'Sunset' : 'Night';
    if (timeModeIcon) timeModeIcon.className = mode === 'day' ? 'ri-sun-fill' : mode === 'sunset' ? 'ri-sun-foggy-fill' : 'ri-moon-clear-fill';
    if (timeModeLabel) timeModeLabel.textContent = label;
    if (timeModeBtn) timeModeBtn.title = `Time of Day: ${label} (click to switch)`;
  }
  timeModeBtn.addEventListener('click', () => {
    audio.playSfx('select');
    applyTimeMode(TIME_MODES[(TIME_MODES.indexOf(timeMode) + 1) % TIME_MODES.length]);
  });

  audioPopBtn.addEventListener('click', e => {
    e.stopPropagation();
    if (gbaMenuOpen) closeGbaMenu(true);
    const isHidden = audioPopover.hidden;
    audioPopover.hidden = !isHidden;
    audioPopBtn.setAttribute('aria-expanded', String(isHidden));
  });
  document.addEventListener('click', e => {
    if (!audioPopover.hidden && !audioPopover.contains(e.target) && e.target !== audioPopBtn && !audioPopBtn.contains(e.target)) {
      audioPopover.hidden = true;
      audioPopBtn.setAttribute('aria-expanded', 'false');
    }
  });

  bgmToggleBtn.addEventListener('click', () => audio.toggleBgm());
  bgmSelect.addEventListener('change', e => audio.setTrack(e.target.value));
  bgmVolume.addEventListener('input', e => audio.setVolume(e.target.value));
  sfxToggleBtn.addEventListener('click', () => audio.setSfxEnabled(!audio.getState().sfxEnabled));

  audio.onChange(st => {
    bgmToggleBtn.setAttribute('aria-pressed', String(st.bgmEnabled));
    bgmToggleBtn.querySelector('span').textContent = st.bgmEnabled ? 'Pause Music' : 'Play Music';
    audioPopBtn.classList.toggle('is-playing', st.bgmEnabled);
    sfxToggleBtn.setAttribute('aria-pressed', String(st.sfxEnabled));
    sfxToggleBtn.querySelector('span').textContent = st.sfxEnabled ? 'RPG Voice & SFX: ON' : 'RPG Voice & SFX: OFF';
  });

  // ---------------- OPENING 3-ACT PIXEL-ART CUTSCENE (CONCEPT 1) ----------------
  let introActive = false;

  // ---------------- RPG "SELECT WORLD" GAME PICKER ----------------
  let worldSelectActive = false;
  let hasEnteredPokemonWorld = false;
  let wsSelected = 'pokemon';

  function setWsSelection(choice) {
    wsSelected = choice === 'train' ? 'train' : 'pokemon';
    if (wsCardPokemon) {
      wsCardPokemon.classList.toggle('is-selected', wsSelected === 'pokemon');
      wsCardPokemon.setAttribute('aria-checked', String(wsSelected === 'pokemon'));
    }
    if (wsCardTrain) {
      wsCardTrain.classList.toggle('is-selected', wsSelected === 'train');
      wsCardTrain.setAttribute('aria-checked', String(wsSelected === 'train'));
    }
  }

  function openWorldSelect({ fromGame = false } = {}) {
    if (!wsOverlay) return;
    worldSelectActive = true;
    wsOverlay.hidden = false;
    if (wsCloseBtn) wsCloseBtn.hidden = !fromGame && !hasEnteredPokemonWorld;
    setWsSelection('pokemon');
    audio.playSfx('select');
  }

  function enterPokemonWorld() {
    worldSelectActive = false;
    hasEnteredPokemonWorld = true;
    if (wsOverlay) wsOverlay.hidden = true;
    document.body.classList.remove('is-intro-active');
    if (audio.getState().sfxEnabled) audio.playBgm().catch(() => {});
    audio.playSfx('open');
    showAreaBanner(currentMap.name, currentMap.subtitle);
  }

  function enterTrainStation() {
    audio.playSfx('open');
    window.location.href = 'train-station.html';
  }

  if (wsCardPokemon) {
    wsCardPokemon.addEventListener('mouseenter', () => setWsSelection('pokemon'));
    wsCardPokemon.addEventListener('click', e => {
      if (e.target.closest('button')) return;
      enterPokemonWorld();
    });
  }
  if (wsCardTrain) {
    wsCardTrain.addEventListener('mouseenter', () => setWsSelection('train'));
    wsCardTrain.addEventListener('click', e => {
      if (e.target.closest('button')) return;
      enterTrainStation();
    });
  }
  if (wsEnterPokemonBtn) wsEnterPokemonBtn.addEventListener('click', enterPokemonWorld);
  if (wsEnterTrainBtn) wsEnterTrainBtn.addEventListener('click', enterTrainStation);
  if (wsOpenProfileBtn) wsOpenProfileBtn.addEventListener('click', openProfileModal);
  if (wsReplayIntroBtn) {
    wsReplayIntroBtn.addEventListener('click', () => {
      worldSelectActive = false;
      if (wsOverlay) wsOverlay.hidden = true;
      startIntro();
    });
  }
  if (wsCloseBtn) {
    wsCloseBtn.addEventListener('click', () => {
      if (hasEnteredPokemonWorld) {
        worldSelectActive = false;
        wsOverlay.hidden = true;
        audio.playSfx('close');
      }
    });
  }
  if (worldsTriggerBtn) {
    worldsTriggerBtn.addEventListener('click', () => openWorldSelect({ fromGame: true }));
  }

  function startIntro() {
    introActive = true;
    if (window.IntroCutscene) {
      window.IntroCutscene.start({
        onEnterPokemon: () => {
          introActive = false;
          enterPokemonWorld();
        },
        onEnterTrain: () => {
          introActive = false;
          enterTrainStation();
        },
        onOpenCustomize: () => openCustomizerModal(),
        onOpenProfile: () => openProfileModal(),
        onSkipToWorldSelect: () => {
          introActive = false;
          openWorldSelect({ fromGame: false });
        }
      });
    } else {
      introActive = false;
      openWorldSelect({ fromGame: false });
    }
  }

  profileReplayIntroBtn.addEventListener('click', () => { closeProfileModal(); startIntro(); });

  // ---------------- INPUT HANDLING ----------------
  function isAnyModalOpen() {
    return (
      !detailModal.hidden ||
      !dexModal.hidden ||
      !profileModal.hidden ||
      (custModal && !custModal.hidden) ||
      (battleModal && !battleModal.hidden) ||
      worldSelectActive ||
      introActive
    );
  }

  window.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (battleModal && !battleModal.hidden) closeSnorlaxBattle();
      else if (custModal && !custModal.hidden) closeCustomizerModal();
      else if (!detailModal.hidden) closeProjectModal();
      else if (!dexModal.hidden) { dexModal.hidden = true; audio.playSfx('close'); }
      else if (!profileModal.hidden) closeProfileModal();
      else if (worldSelectActive && hasEnteredPokemonWorld) {
        worldSelectActive = false;
        wsOverlay.hidden = true;
        audio.playSfx('close');
      }
      else if (gbaMenuOpen) closeGbaMenu();
      else if (activeDialog) closeDialog();
      return;
    }
    if (worldSelectActive && profileModal.hidden) {
      const k = e.key.toLowerCase();
      if (k === '1' || k === 'arrowleft' || k === 'a') { e.preventDefault(); setWsSelection('pokemon'); audio.playSfx('select'); }
      else if (k === '2' || k === 'arrowright' || k === 'd') { e.preventDefault(); setWsSelection('train'); audio.playSfx('select'); }
      else if (k === 'e' || k === 'enter' || k === ' ') {
        e.preventDefault();
        if (wsSelected === 'train') enterTrainStation();
        else enterPokemonWorld();
      }
      return;
    }
    if (introActive) {
      if ((custModal && !custModal.hidden) || !profileModal.hidden) return;
      if (window.IntroCutscene && window.IntroCutscene.handleKeyDown(e)) return;
      return;
    }
    if (isAnyModalOpen()) return;
    const k = e.key.toLowerCase();
    if (gbaMenuOpen) {
      if (k === 'm') { e.preventDefault(); closeGbaMenu(); return; }
      if (k === 'arrowup' || k === 'w') { e.preventDefault(); setGbaMenuSelection(gbaMenuIndex - 1, true); return; }
      if (k === 'arrowdown' || k === 's') { e.preventDefault(); setGbaMenuSelection(gbaMenuIndex + 1, true); return; }
      if (k === 'enter' || k === 'e' || k === ' ') {
        e.preventDefault();
        const activeBtn = gbaMenuItems[gbaMenuIndex];
        if (activeBtn) triggerGbaMenuAction(activeBtn.dataset.menuAction);
        return;
      }
      return;
    }
    if (k === 'm') { e.preventDefault(); openGbaMenu(); return; }
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'w', 'a', 's', 'd', ' '].includes(k)) e.preventDefault();
    if (k === 'e' || k === ' ' || k === 'enter') { handleActionPress(); return; }
    keys.add(k);
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'w', 'a', 's', 'd'].includes(k)) {
      player.path = [];
      player.onPathArrive = null;
      if (controlsHint) controlsHint.classList.add('is-hidden');
    }
  });
  window.addEventListener('keyup', e => keys.delete(e.key.toLowerCase()));

  function updateJoy(clientX, clientY) {
    const rect = joyBase.getBoundingClientRect();
    const cx = rect.left + rect.width / 2, cy = rect.top + rect.height / 2, maxR = rect.width * 0.36;
    const rawX = clientX - cx, rawY = clientY - cy;
    const dist = Math.hypot(rawX, rawY), clamped = Math.min(dist, maxR), ang = Math.atan2(rawY, rawX);
    joyKnob.style.transform = `translate(${Math.cos(ang) * clamped}px, ${Math.sin(ang) * clamped}px)`;
    joy.mag = clamped / maxR;
    if (joy.mag > 0.18) {
      joy.dx = Math.cos(ang); joy.dy = Math.sin(ang);
      player.path = []; player.onPathArrive = null;
      if (controlsHint) controlsHint.classList.add('is-hidden');
    } else { joy.dx = 0; joy.dy = 0; }
  }
  function resetJoy() { joy.active = false; joy.pointerId = -1; joy.dx = 0; joy.dy = 0; joy.mag = 0; joyKnob.style.transform = 'translate(0px, 0px)'; }
  joyBase.addEventListener('pointerdown', e => { e.preventDefault(); joy.active = true; joy.pointerId = e.pointerId; joyBase.setPointerCapture(e.pointerId); updateJoy(e.clientX, e.clientY); });
  joyBase.addEventListener('pointermove', e => { if (joy.active && e.pointerId === joy.pointerId) updateJoy(e.clientX, e.clientY); });
  joyBase.addEventListener('pointerup', e => { if (e.pointerId === joy.pointerId) resetJoy(); });
  joyBase.addEventListener('pointercancel', resetJoy);

  canvas.addEventListener('pointerdown', e => {
    if (gbaMenuOpen) { closeGbaMenu(true); return; }
    if (isAnyModalOpen() || isWarping || (e.button && e.button !== 0)) return;
    const rect = canvas.getBoundingClientRect();
    const tilePx = TILE * cam.scale;
    const worldX = (e.clientX - rect.left + cam.x) / tilePx;
    const worldY = (e.clientY - rect.top + cam.y) / tilePx;
    const tx = Math.floor(worldX), ty = Math.floor(worldY);
    if (controlsHint) controlsHint.classList.add('is-hidden');

    if (Math.hypot(worldX - partner.x, worldY - partner.y) < 0.9) {
      petPartner();
      return;
    }

    for (const b of currentMap.buildings) {
      const hit = (tx >= b.rect.tx && tx < b.rect.tx + b.rect.w && ty >= b.rect.ty && ty < b.rect.ty + b.rect.h) || (tx === b.door.tx && ty === b.door.ty);
      if (hit) {
        closeDialog();
        const path = findPathAStar(Math.floor(player.x), Math.floor(player.y), b.door.tx, b.door.ty);
        if (path.length === 0 && Math.hypot(player.x - (b.door.tx + 0.5), player.y - (b.door.ty + 0.5)) <= 1.2) {
          player.dir = 'up';
          triggerInteraction({ type: 'building', target: b });
        } else if (path.length > 0) {
          player.path = path;
          player.onPathArrive = () => { player.dir = 'up'; triggerInteraction({ type: 'building', target: b }); };
          lastTapMarker = { tx: b.door.tx, ty: b.door.ty, ttl: 1.1 };
          audio.playSfx('select');
        }
        return;
      }
    }

    const pts = [
      ...currentMap.creatures.map(c => { const st = entityStates.get(c.id); return { type: 'creature', x: st.x + 0.5, y: st.y + 0.5, tx: Math.round(st.x), ty: Math.round(st.y), target: c, reach: c.isBossBattle ? 1.85 : 1.55 }; }),
      ...currentMap.signs.map(s => ({ type: 'sign', x: s.tx + 0.5, y: s.ty + 0.5, tx: s.tx, ty: s.ty, target: s, reach: 1.55 })),
      ...currentMap.npcs.map(n => { const st = entityStates.get(n.id); return { type: 'npc', x: st.x + 0.5, y: st.y + 0.5, tx: Math.round(st.x), ty: Math.round(st.y), target: n, reach: 1.55 }; })
    ];
    for (const pt of pts) {
      if (Math.hypot(worldX - pt.x, worldY - pt.y) < 1.1) {
        closeDialog();
        const adj = findNearestWalkableAdjacent(pt.tx, pt.ty);
        if (Math.hypot(player.x - pt.x, player.y - pt.y) <= pt.reach) {
          triggerInteraction(pt);
        } else if (adj) {
          const path = findPathAStar(Math.floor(player.x), Math.floor(player.y), adj.tx, adj.ty);
          if (path.length > 0) {
            player.path = path;
            player.onPathArrive = () => triggerInteraction(pt);
            lastTapMarker = { tx: adj.tx, ty: adj.ty, ttl: 1.1 };
            audio.playSfx('select');
          }
        }
        return;
      }
    }

    if (!isTileBlocked(tx, ty)) {
      closeDialog();
      const path = findPathAStar(Math.floor(player.x), Math.floor(player.y), tx, ty);
      if (path.length > 0) {
        player.path = path;
        player.onPathArrive = null;
        lastTapMarker = { tx, ty, ttl: 0.9 };
      }
    }
  });

  // Stable cardinal direction chooser with 1.35x axis hysteresis so diagonal/corner
  // movement NEVER causes 60Hz left/down direction flickering or sprite shaking!
  function chooseStableDir(dx, dy, prevDir) {
    const ax = Math.abs(dx);
    const ay = Math.abs(dy);
    if (ax < 0.015 && ay < 0.015) return prevDir || 'down';
    const wasHoriz = prevDir === 'left' || prevDir === 'right';
    if (wasHoriz ? ax * 1.35 >= ay : ax > ay * 1.35) {
      return dx >= 0 ? 'right' : 'left';
    }
    return dy >= 0 ? 'down' : 'up';
  }

  // ---------------- ROAMING AI FOR TRAINERS (+ PARTNERS) & WILD POKÉMON ----------------
  // Uses authentic 4-way FireRed axis-locked movement (finish X then Y, or Y then X)
  // so NPCs & Pokémon NEVER zig-zag or shake on diagonal/adjacent tile walks!
  function stepRoamer(spec, st, dt) {
    if (!spec.roam) return;
    const r = spec.roam;
    const distToPlayer = Math.hypot(player.x - (st.x + 0.5), player.y - (st.y + 0.5));
    if (distToPlayer < 1.65) {
      st.moving = false;
      return;
    }

    if (st.pauseTimer > 0) {
      st.moving = false;
      st.pauseTimer -= dt;
      if (st.pauseTimer <= 0) {
        // Pick a fresh random walkable destination inside its home zone!
        for (let tries = 0; tries < 8; tries++) {
          const rx = r.minX + Math.floor(Math.random() * (r.maxX - r.minX + 1));
          const ry = r.minY + Math.floor(Math.random() * (r.maxY - r.minY + 1));
          if (spec.canSwim || !isTileBlocked(rx, ry)) {
            st.targetX = rx;
            st.targetY = ry;
            st.axisFirst = Math.random() < 0.5 ? 'x' : 'y';
            break;
          }
        }
      }
      return;
    }

    const dx = st.targetX - st.x;
    const dy = st.targetY - st.y;
    const ax = Math.abs(dx);
    const ay = Math.abs(dy);
    if (ax < 0.04 && ay < 0.04) {
      st.x = st.targetX;
      st.y = st.targetY;
      st.moving = false;
      st.pauseTimer = 1.1 + Math.random() * 1.9;
      return;
    }

    if (!st.axisFirst) st.axisFirst = ax >= ay ? 'x' : 'y';
    const speed = r.speed || 1.1;
    const step = speed * dt;

    // Pick ONE locked cardinal axis until aligned (ZERO diagonal staircase shaking!)
    let moveAxis = st.axisFirst;
    if (moveAxis === 'x' && ax < 0.04) moveAxis = 'y';
    else if (moveAxis === 'y' && ay < 0.04) moveAxis = 'x';

    const tryAxis = axis => {
      let mx = 0, my = 0;
      let nextDir = st.dir;
      if (axis === 'x') {
        mx = Math.sign(dx) * Math.min(ax, step);
        nextDir = dx > 0 ? 'right' : 'left';
      } else {
        my = Math.sign(dy) * Math.min(ay, step);
        nextDir = dy > 0 ? 'down' : 'up';
      }
      const nx = st.x + mx;
      const ny = st.y + my;
      const checkTx = Math.floor(nx + 0.5);
      const checkTy = Math.floor(ny + 0.5);
      if (spec.canSwim || !isTileBlocked(checkTx, checkTy)) {
        st.x = nx;
        st.y = ny;
        st.dir = nextDir;
        st.stepDist += Math.hypot(mx, my);
        st.moving = true;
        if (st.trail) {
          const head = st.trail[0];
          if (!head || Math.hypot(st.x - head.x, st.y - head.y) > 0.06) {
            st.trail.unshift({ x: st.x, y: st.y, dir: st.dir });
            if (st.trail.length > 28) st.trail.pop();
          }
        }
        return true;
      }
      return false;
    };

    if (!tryAxis(moveAxis)) {
      // Primary axis hit a static tile: try the secondary axis if needed, otherwise pause cleanly!
      const altAxis = moveAxis === 'x' ? 'y' : 'x';
      const altDelta = altAxis === 'x' ? ax : ay;
      if (altDelta >= 0.04 && tryAxis(altAxis)) {
        st.axisFirst = altAxis;
      } else {
        st.targetX = Math.floor(st.x + 0.5);
        st.targetY = Math.floor(st.y + 0.5);
        st.moving = false;
        st.pauseTimer = 0.9 + Math.random() * 0.8;
      }
    }
  }

  function stepNpcPartner(st, dt) {
    if (!st.partnerPos || !st.trail) return;
    let accum = 0;
    let targetPt = st.trail[st.trail.length - 1] || { x: st.x, y: st.y, dir: st.dir };
    for (let i = 1; i < st.trail.length; i++) {
      accum += Math.hypot(st.trail[i].x - st.trail[i - 1].x, st.trail[i].y - st.trail[i - 1].y);
      if (accum >= 0.95) {
        targetPt = st.trail[i];
        break;
      }
    }
    const p = st.partnerPos;
    const pdx = targetPt.x - p.x;
    const pdy = targetPt.y - p.y;
    const pDist = Math.hypot(pdx, pdy);
    if (pDist > 0.04) {
      const rate = Math.min(1, dt * 8);
      p.x += pdx * rate;
      p.y += pdy * rate;
      p.stepDist += pDist * rate;
      p.moving = true;
      p.dir = chooseStableDir(pdx, pdy, p.dir);
    } else {
      p.moving = false;
      const tdx = st.x - p.x, tdy = st.y - p.y;
      if (Math.hypot(tdx, tdy) > 0.25) {
        p.dir = chooseStableDir(tdx, tdy, p.dir);
      }
    }
  }

  // ---------------- SIMULATION UPDATE ----------------
  function updateSimulation(dt) {
    worldTime += dt;

    if (custModal && !custModal.hidden) {
      drawCustomizerPreview();
    }

    for (let i = floatingEmotes.length - 1; i >= 0; i--) {
      floatingEmotes[i].ttl -= dt;
      floatingEmotes[i].y -= dt * 0.45;
      if (floatingEmotes[i].ttl <= 0) floatingEmotes.splice(i, 1);
    }
    if (partner.emoteTimer > 0) partner.emoteTimer = Math.max(0, partner.emoteTimer - dt);
    if (lastTapMarker) { lastTapMarker.ttl -= dt; if (lastTapMarker.ttl <= 0) lastTapMarker = null; }

    // Update Gliding White Pixel Swans!
    if (Array.isArray(currentMap.swans)) {
      currentMap.swans.forEach(sw => {
        sw.x += (sw.dirRight ? 1 : -1) * sw.speed * dt;
        if (sw.x >= sw.maxX) { sw.x = sw.maxX; sw.dirRight = false; }
        else if (sw.x <= sw.minX) { sw.x = sw.minX; sw.dirRight = true; }
      });
    }

    // Update ALL roaming NPCs (+ their trailing Partner Pokémon!) & ALL roaming wild Pokémon!
    currentMap.npcs.forEach(n => {
      const st = entityStates.get(n.id);
      if (!st) return;
      stepRoamer(n, st, dt);
      stepNpcPartner(st, dt);
    });
    currentMap.creatures.forEach(c => {
      const st = entityStates.get(c.id);
      if (!st) return;
      stepRoamer(c, st, dt);
    });

    if (isAnyModalOpen() || isWarping || gbaMenuOpen) {
      player.moving = false;
      partner.moving = false;
      return;
    }

    let mvX = 0, mvY = 0, sprinting = keys.has('shift');
    if (keys.has('arrowleft') || keys.has('a')) mvX -= 1;
    if (keys.has('arrowright') || keys.has('d')) mvX += 1;
    if (keys.has('arrowup') || keys.has('w')) mvY -= 1;
    if (keys.has('arrowdown') || keys.has('s')) mvY += 1;
    if (mvX === 0 && mvY === 0 && joy.active && joy.mag > 0.18) {
      mvX = joy.dx; mvY = joy.dy;
      if (joy.mag > 0.85) sprinting = true;
    }

    const baseSpeed = sprinting ? 6.8 : 4.5;
    let movedDist = 0;

    if (mvX !== 0 || mvY !== 0) {
      closeDialog();
      const len = Math.hypot(mvX, mvY), nx = mvX / len, ny = mvY / len;
      const stepX = nx * baseSpeed * dt, stepY = ny * baseSpeed * dt;
      player.dir = chooseStableDir(nx, ny, player.dir);

      const oldX = player.x, oldY = player.y;
      if (canStandAt(player.x + stepX, player.y)) player.x += stepX;
      else if (Math.abs(ny) < 0.2) {
        const fy = player.y - Math.floor(player.y);
        if (fy < 0.35 && canStandAt(player.x + stepX, player.y - 0.18)) player.y -= baseSpeed * dt * 0.55;
        else if (fy > 0.65 && canStandAt(player.x + stepX, player.y + 0.18)) player.y += baseSpeed * dt * 0.55;
      }
      if (canStandAt(player.x, player.y + stepY)) player.y += stepY;
      else if (Math.abs(nx) < 0.2) {
        const fx = player.x - Math.floor(player.x);
        if (fx < 0.35 && canStandAt(player.x - 0.18, player.y + stepY)) player.x -= baseSpeed * dt * 0.55;
        else if (fx > 0.65 && canStandAt(player.x + 0.18, player.y + stepY)) player.x += baseSpeed * dt * 0.55;
      }
      movedDist = Math.hypot(player.x - oldX, player.y - oldY);
      if (movedDist < 0.001) audio.playSfx('bump');
    } else if (player.path.length > 0) {
      const next = player.path[0], tx = next.tx + 0.5, ty = next.ty + 0.5;
      const dx = tx - player.x, dy = ty - player.y, dist = Math.hypot(dx, dy), autoSpeed = 5.4;
      if (Math.abs(dx) > Math.abs(dy)) player.dir = dx > 0 ? 'right' : 'left';
      else if (dist > 0.01) player.dir = dy > 0 ? 'down' : 'up';
      if (dist <= autoSpeed * dt + 0.04) {
        player.x = tx; player.y = ty; movedDist = dist; player.path.shift();
        if (player.path.length === 0 && player.onPathArrive) { const cb = player.onPathArrive; player.onPathArrive = null; cb(); }
      } else {
        player.x += (dx / dist) * autoSpeed * dt;
        player.y += (dy / dist) * autoSpeed * dt;
        movedDist = autoSpeed * dt;
      }
    }

    player.x = Math.max(0.4, Math.min(currentMap.width - 0.4, player.x));
    player.y = Math.max(0.4, Math.min(currentMap.height - 0.4, player.y));
    player.moving = movedDist > 0.002;
    player.sprinting = sprinting;

    if (player.moving) {
      player.stepDist += movedDist;
      player.frame = Math.floor(player.stepDist * 3.1) % 4;
      const head = trail[0];
      if (!head || Math.hypot(player.x - head.x, player.y - head.y) > 0.045) {
        trail.unshift({ x: player.x, y: player.y, dir: player.dir });
        if (trail.length > 48) trail.pop();
      }
    } else {
      player.frame = 0;
    }

    // Player's chosen Partner Pokémon smooth breadcrumb follower
    let accum = 0;
    let targetPt = trail[trail.length - 1] || { x: player.x, y: player.y, dir: player.dir };
    for (let i = 1; i < trail.length; i++) {
      accum += Math.hypot(trail[i].x - trail[i - 1].x, trail[i].y - trail[i - 1].y);
      if (accum >= 1.05) { targetPt = trail[i]; break; }
    }
    const pdx = targetPt.x - partner.x, pdy = targetPt.y - partner.y, pDist = Math.hypot(pdx, pdy);
    if (pDist > 0.04) {
      const rate = Math.min(1, dt * 11);
      partner.x += pdx * rate; partner.y += pdy * rate;
      partner.stepDist += pDist * rate; partner.moving = true;
      partner.dir = chooseStableDir(pdx, pdy, partner.dir);
    } else {
      partner.moving = false;
      const tdx = player.x - partner.x, tdy = player.y - partner.y;
      if (Math.hypot(tdx, tdy) > 0.25) partner.dir = chooseStableDir(tdx, tdy, partner.dir);
    }

    const curTx = Math.floor(player.x), curTy = Math.floor(player.y);
    for (const w of currentMap.warps) {
      if (w.tx === curTx && w.ty === curTy) {
        warpToMap(w.targetMap, w.targetTx, w.targetTy, w.targetDir);
        return;
      }
    }

    activePromptTarget = findNearbyInteractable();
    if (actionBtn) {
      actionBtn.classList.toggle('is-ready', Boolean(activePromptTarget));
      const pInfo = getPartnerInfo();
      if (actionLabel) actionLabel.textContent = activePromptTarget ? activePromptTarget.label : `${pInfo.name.slice(0, 4).toUpperCase()}!`;
    }
  }

  // ---------------- 60 FPS AUTHENTIC FIRERED METATILE RENDERER ----------------
  function renderFrame() {
    const tilePx = TILE * cam.scale;
    const mapPxW = currentMap.width * tilePx;
    const mapPxH = currentMap.height * tilePx;

    let targetCamX = player.x * tilePx - cam.viewW / 2;
    let targetCamY = player.y * tilePx - cam.viewH / 2;
    targetCamX = mapPxW <= cam.viewW ? -(cam.viewW - mapPxW) / 2 : Math.max(0, Math.min(mapPxW - cam.viewW, targetCamX));
    targetCamY = mapPxH <= cam.viewH ? -(cam.viewH - mapPxH) / 2 : Math.max(0, Math.min(mapPxH - cam.viewH, targetCamY));
    cam.x = Math.round(targetCamX);
    cam.y = Math.round(targetCamY);

    ctx.save();
    ctx.scale(cam.dpr, cam.dpr);
    ctx.imageSmoothingEnabled = false;

    ctx.fillStyle = currentMap.id === 'dev-lab' ? '#243c30' : '#28603c';
    ctx.fillRect(0, 0, cam.viewW, cam.viewH);

    const startCol = Math.max(0, Math.floor(cam.x / tilePx) - 1);
    const endCol = Math.min(currentMap.width - 1, Math.ceil((cam.x + cam.viewW) / tilePx) + 1);
    const startRow = Math.max(0, Math.floor(cam.y / tilePx) - 1);
    const endRow = Math.min(currentMap.height - 1, Math.ceil((cam.y + cam.viewH) / tilePx) + 1);

    const animFrame4 = ((Math.floor(worldTime * 3.5) % 4) + 4) % 4;
    const framesArr = atlas.atlases[currentMap.id] || atlas.atlases['quest-town'];
    const atlasImg = framesArr[animFrame4] || framesArr[0];

    // ---- LAYER 1 & 2: AUTHENTIC FIRERED BASE TERRAIN + BUILDINGS / CLIFFS / FENCES ----
    for (let ty = startRow; ty <= endRow; ty++) {
      for (let tx = startCol; tx <= endCol; tx++) {
        const dx = tx * tilePx - cam.x;
        const dy = ty * tilePx - cam.y;
        PA.drawMetatile(ctx, atlasImg, currentMap.base[ty][tx], dx, dy, tilePx);
        const ov = currentMap.overlay[ty][tx];
        if (ov >= 0) PA.drawMetatile(ctx, atlasImg, ov, dx, dy, tilePx);
      }
    }

    // ---- LAYER 2B: CUSTOM 2D ANIMATED LANDMARKS, FOUNTAINS & GLIDING SWAN ----
    currentMap.buildings.forEach(b => {
      if (b.isCustom) {
        PA.drawCustomLandmark(ctx, atlas, b, tilePx, cam.x, cam.y, worldTime);
      }
    });
    if (Array.isArray(currentMap.fountains)) {
      currentMap.fountains.forEach(fn => {
        PA.drawFountain(ctx, atlas, fn.tx, fn.ty, tilePx, cam.x, cam.y, worldTime);
      });
    }
    if (Array.isArray(currentMap.swans)) {
      currentMap.swans.forEach(sw => {
        PA.drawSwan(ctx, atlas, sw.x, sw.y, sw.dirRight, tilePx, cam.x, cam.y, worldTime);
      });
    }

    if (lastTapMarker) {
      const mx = lastTapMarker.tx * tilePx - cam.x;
      const my = lastTapMarker.ty * tilePx - cam.y;
      ctx.strokeStyle = 'rgba(255, 240, 120, 0.9)';
      ctx.lineWidth = Math.max(2, cam.scale);
      ctx.strokeRect(mx + 3, my + 3, tilePx - 6, tilePx - 6);
    }

    // ---- LAYER 3: Y-SORTED OFFICIAL SPRITES & COZY TOWN PROPS ----
    const drawList = [];

    if (Array.isArray(currentMap.customProps)) {
      currentMap.customProps.forEach(pr => {
        drawList.push({
          sortY: (pr.ty + 0.92) * tilePx,
          draw: () => PA.drawCustomProp(ctx, atlas, pr.kind, pr.tx, pr.ty, tilePx, cam.x, cam.y)
        });
      });
    }

    currentMap.signs.forEach(s => {
      if (!s.isItemBall) return;
      drawList.push({
        sortY: (s.ty + 0.9) * tilePx,
        draw: () => {
          const img = atlas.props.itemBall;
          if (img && img.complete && img.naturalWidth > 0) {
            ctx.drawImage(img, s.tx * tilePx - cam.x, s.ty * tilePx - cam.y, tilePx, tilePx);
          }
        }
      });
    });

    // Official FireRed Roaming NPCs + Their Trailing Partner Pokémon!
    currentMap.npcs.forEach(n => {
      const st = entityStates.get(n.id);
      const img = atlas.people[n.sheet] || atlas.people.student;
      const wFrame = st.moving ? Math.floor(st.stepDist * 3.1) % 4 : 0;
      drawList.push({
        sortY: (st.y + 0.9) * tilePx,
        draw: () => {
          const cx = Math.round((st.x + 0.5) * tilePx - cam.x);
          const fy = Math.round((st.y + 0.92) * tilePx - cam.y);
          PA.drawPerson(ctx, img, st.dir || 'down', wFrame, cx, fy, tilePx);
          if (n.heartEmote) {
            const bob = Math.round(Math.sin(worldTime * 4) * 3);
            ctx.font = `bold ${Math.round(tilePx * 0.42)}px Nunito, sans-serif`;
            ctx.textAlign = 'center';
            ctx.fillStyle = '#ff4d88';
            ctx.fillText('♥', cx + Math.round(tilePx * 0.5), fy - tilePx * 1.65 + bob);
          }
        }
      });

      // Trainer's following Partner Pokémon!
      if (n.partner && st.partnerPos) {
        const pp = st.partnerPos;
        const pSpec = atlas.pokemon[n.partner];
        if (pSpec) {
          drawList.push({
            sortY: (pp.y + 0.88) * tilePx,
            draw: () => {
              const cx = Math.round((pp.x + 0.5) * tilePx - cam.x);
              const fy = Math.round((pp.y + 0.9) * tilePx - cam.y);
              const toggle = pp.moving ? (Math.floor(pp.stepDist * 3.6) % 2) === 1 : (Math.floor(worldTime * 2.2 + n.tx) % 2) === 1;
              PA.drawPokemon(ctx, pSpec, pp.dir || 'down', toggle, cx, fy, tilePx, 0.92);
            }
          });
        }
      }
    });

    // Official Roaming Wild Pokémon (including Ground-Walking Charizard & Dev Lab Snorlax Boss!)
    currentMap.creatures.forEach(c => {
      const st = entityStates.get(c.id);
      const spec = atlas.pokemon[c.sprite];
      const toggle = st.moving ? (Math.floor(st.stepDist * 3.4) % 2) === 1 : (Math.floor(worldTime * 2.1 + c.tx) % 2) === 1;
      drawList.push({
        sortY: (st.y + 0.92) * tilePx,
        draw: () => {
          const cx = Math.round((st.x + 0.5) * tilePx - cam.x);
          const fy = Math.round((st.y + 0.92) * tilePx - cam.y);
          PA.drawPokemon(ctx, spec, st.dir || 'down', toggle, cx, fy, tilePx, c.scale || 1);

          // Highlight Boss Badge above Sleeping Snorlax in Dev Lab!
          if (c.isBossBattle) {
            const bob = Math.round(Math.sin(worldTime * 3.2) * 3);
            const tag = userProfile.snorlaxCaught ? '🏆 CAUGHT • REMATCH' : '⚔️ BATTLE LV.30 BOSS!';
            ctx.font = `900 ${Math.max(10, Math.round(tilePx * 0.25))}px Nunito, sans-serif`;
            ctx.textAlign = 'center';
            const tw = ctx.measureText(tag).width + 14;
            const by = fy - tilePx * 2.15 + bob;
            ctx.fillStyle = userProfile.snorlaxCaught ? '#059669' : '#dc2626';
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.roundRect(cx - tw / 2, by - 14, tw, 19, 6);
            ctx.fill();
            ctx.stroke();
            ctx.fillStyle = '#ffffff';
            ctx.fillText(tag, cx, by - 1);
          }
        }
      });
    });

    // Player's Customizable Partner Pokémon Follower!
    const playerPartnerSpec = atlas.pokemon[userProfile.partnerId] || atlas.pokemon.pikachu;
    drawList.push({
      sortY: (partner.y + 0.35) * tilePx,
      draw: () => {
        const cx = Math.round(partner.x * tilePx - cam.x);
        const fy = Math.round((partner.y + 0.36) * tilePx - cam.y);
        const toggle = partner.moving ? (Math.floor(partner.stepDist * 3.8) % 2) === 1 : (Math.floor(worldTime * 2.2) % 2) === 1;
        const scaleMult = userProfile.partnerId === 'charizard' ? 1.08 : 0.96;
        PA.drawPokemon(ctx, playerPartnerSpec, partner.dir, toggle, cx, fy, tilePx, scaleMult);
        if (partner.emoteTimer > 0) {
          ctx.font = `800 ${Math.max(11, Math.round(tilePx * 0.28))}px Nunito, sans-serif`;
          ctx.textAlign = 'center';
          const tw = ctx.measureText(partner.emoteText).width + 14;
          const by = fy - tilePx * 1.5;
          ctx.fillStyle = '#fffdf4';
          ctx.strokeStyle = '#18333a';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.roundRect(cx - tw / 2, by - 16, tw, 20, 7);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#b45309';
          ctx.fillText(partner.emoteText, cx, by - 2);
        }
      }
    });

    // Player (Customized 2D Self-Art Tan or Selected Trainer Preset!)
    drawList.push({
      sortY: (player.y + 0.38) * tilePx,
      draw: () => {
        const cx = Math.round(player.x * tilePx - cam.x);
        const fy = Math.round((player.y + 0.38) * tilePx - cam.y);
        PA.drawPerson(ctx, getPlayerSheet(), player.dir, player.frame, cx, fy, tilePx);
      }
    });

    drawList.sort((a, b) => a.sortY - b.sortY);
    for (let i = 0; i < drawList.length; i++) drawList[i].draw();

    // ---- LAYER 4: CRISP BUILDING LABELS, WING BANNERS & CLEAN WARP BADGES ----
    ctx.textAlign = 'center';
    const badgeFont = `800 ${Math.max(10, Math.round(tilePx * 0.27))}px Nunito, sans-serif`;
    const subFont = `800 ${Math.max(10, Math.round(tilePx * 0.25))}px Nunito, sans-serif`;
    currentMap.buildings.forEach(b => {
      const cx = Math.round((b.rect.tx + b.rect.w / 2) * tilePx - cam.x);
      // Tall custom landmarks (Ferris Wheel, Clock Academy, Silph Workshop) rise cleanly above rect.ty!
      const extraLift =
        b.prefab === 'CUSTOM_FERRIS' ? -0.95 :
        b.prefab === 'CUSTOM_ACADEMY' ? -0.82 :
        b.prefab === 'CUSTOM_WORKSHOP' ? -0.78 :
        b.prefab === 'SILPH_TOWER' ? 7.1 :
        0.42;
      const cy = Math.round((b.rect.ty + extraLift) * tilePx - cam.y);
      const bob = Math.round(Math.sin(worldTime * 3 + b.rect.tx) * 1.5);
      const explored = b.kind === 'quest' && exploredQuests.has(b.id);
      const isWip = b.kind === 'dev' && b.status === 'in-development';
      const isRel = b.kind === 'dev' && b.status === 'developed';

      const pillText =
        b.kind === 'quest'
          ? `${explored ? '✓ ' : ''}${b.label} ${b.title}`
          : (b.data && b.data.mapLabel) || `${b.label} • ${isWip ? 'WIP' : 'DONE'}`;
      ctx.font = badgeFont;
      const maxPillW = Math.round(b.rect.w * tilePx * (b.kind === 'dev' ? 1.48 : 1.15));
      const pw = Math.min(maxPillW, ctx.measureText(pillText).width + 16);
      const ph = Math.max(18, Math.round(tilePx * 0.44));
      const rawPillY = cy - ph + bob;
      // Only draw label pills for buildings whose pill is actually near/inside the viewport
      if (rawPillY + ph >= -tilePx * 0.5 && rawPillY <= cam.viewH + tilePx) {
        const pillY = (b.rect.ty <= 2 && cam.y <= 8) ? Math.max(6, rawPillY) : rawPillY;

        ctx.fillStyle = explored ? '#14857c' : isWip ? '#d97706' : isRel ? '#059669' : '#fffdf4';
        ctx.strokeStyle = '#18333a';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(cx - pw / 2, pillY, pw, ph, 6);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = explored || isWip || isRel ? '#ffffff' : '#18333a';
        ctx.fillText(pillText, cx, pillY + ph * 0.72, pw - 8);
      }

      const dx = Math.round((b.door.tx + 0.5) * tilePx - cam.x);
      const dy = Math.round((b.door.ty + 0.32) * tilePx - cam.y) + Math.round(Math.sin(worldTime * 5 + b.door.tx) * 2);
      ctx.font = `900 ${Math.max(11, Math.round(tilePx * 0.34))}px Nunito, sans-serif`;
      ctx.fillStyle = '#18333a';
      ctx.fillText('▲', dx, dy + 1);
      ctx.fillStyle = isWip ? '#fbbf24' : isRel ? '#34d399' : '#ffe458';
      ctx.fillText('▲', dx, dy);
    });

    if (currentMap.extras && currentMap.extras.wingBanners) {
      currentMap.extras.wingBanners.forEach(wb => {
        const cx = Math.round(wb.tx * tilePx - cam.x);
        const cy = Math.round(wb.ty * tilePx - cam.y);
        ctx.font = `900 ${Math.max(11, Math.round(tilePx * 0.3))}px Fredoka, Nunito, sans-serif`;
        const pw = ctx.measureText(wb.text).width + 20;
        ctx.fillStyle = '#0f172a';
        ctx.strokeStyle = wb.color;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect(cx - pw / 2, cy - 15, pw, 24, 8);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.fillText(wb.text, cx, cy + 2);
      });
    }

    if (currentMap.warps.length > 0) {
      const w0 = currentMap.warps[0];
      const pos = (currentMap.extras && currentMap.extras.warpBadgePos) || { tx: w0.tx, ty: w0.ty };
      const gx = Math.round(pos.tx * tilePx - cam.x);
      const gy = Math.round(pos.ty * tilePx - cam.y) + Math.round(Math.sin(worldTime * 4) * 3);
      ctx.font = subFont;
      const gw = ctx.measureText(w0.label).width + 16;
      ctx.fillStyle = '#0284c7';
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(gx - gw / 2, gy - 14, gw, 20, 7);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.fillText(w0.label, gx, gy);
    }

    floatingEmotes.forEach(em => {
      ctx.font = `bold ${Math.round(tilePx * 0.48)}px Nunito, sans-serif`;
      ctx.globalAlpha = Math.min(1, em.ttl);
      ctx.fillText(em.text, em.x * tilePx - cam.x, em.y * tilePx - cam.y);
      ctx.globalAlpha = 1;
    });

    // ---- LAYER 5: DAY / SUNSET / NIGHT ATMOSPHERIC LIGHTING ----
    if (timeMode === 'sunset') {
      ctx.fillStyle = 'rgba(255, 130, 62, 0.2)';
      ctx.fillRect(0, 0, cam.viewW, cam.viewH);
    } else if (timeMode === 'night') {
      ctx.fillStyle = 'rgba(12, 22, 54, 0.54)';
      ctx.fillRect(0, 0, cam.viewW, cam.viewH);
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const drawGlow = (wx, wy, rad, r, g, b, alpha) => {
        const sx = wx * tilePx - cam.x, sy = wy * tilePx - cam.y;
        if (sx < -rad || sx > cam.viewW + rad || sy < -rad || sy > cam.viewH + rad) return;
        const grad = ctx.createRadialGradient(sx, sy, 2, sx, sy, rad);
        grad.addColorStop(0, `rgba(${r},${g},${b},${alpha})`);
        grad.addColorStop(0.55, `rgba(${r},${g},${b},${alpha * 0.35})`);
        grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(sx, sy, rad, 0, Math.PI * 2);
        ctx.fill();
      };
      currentMap.buildings.forEach(b => {
        if (b.prefab === 'CUSTOM_FERRIS') {
          drawGlow(b.rect.tx + 3.0, b.rect.ty + 1.25, tilePx * 3.8, 255, 224, 128, 0.42);
        } else if (b.prefab === 'CUSTOM_STAGE') {
          drawGlow(b.rect.tx + 2.0, b.rect.ty + 2.2, tilePx * 2.8, 255, 100, 210, 0.45);
          drawGlow(b.rect.tx + 3.2, b.rect.ty + 2.2, tilePx * 2.8, 70, 232, 255, 0.45);
        } else if (b.prefab === 'CUSTOM_WORKSHOP') {
          drawGlow(b.rect.tx + 1.8, b.rect.ty + 2.2, tilePx * 2.4, 70, 245, 165, 0.38);
        }
        const col = b.status === 'in-development' ? [255, 185, 70] : b.status === 'developed' ? [80, 240, 195] : [255, 225, 135];
        drawGlow(b.door.tx + 0.5, b.door.ty - 0.6, tilePx * 2.1, col[0], col[1], col[2], 0.44);
      });
      if (Array.isArray(currentMap.customProps)) {
        currentMap.customProps.forEach(pr => {
          if (pr.kind === 'lamppost') {
            drawGlow(pr.tx + 0.5, pr.ty - 0.4, tilePx * 2.4, 255, 228, 130, 0.46);
          }
        });
      }
      drawGlow(player.x, player.y, tilePx * 2.1, 255, 235, 170, 0.28);
      ctx.restore();
    }

    ctx.restore();
  }

  // ---------------- MAIN 60 FPS GAME LOOP ----------------
  let lastTs = 0;
  function gameLoop(ts) {
    requestAnimationFrame(gameLoop);
    const dt = lastTs ? Math.max(0, Math.min(0.05, (ts - lastTs) / 1000)) : 0.016;
    lastTs = ts;
    updateSimulation(dt);
    renderFrame();
  }

  syncZoneButtons();
  applyTimeMode('day');
  const urlParams = new URLSearchParams(window.location.search);
  const bootMode = urlParams.get('mode');
  if (bootMode === 'pokemon') {
    if (introOverlay) introOverlay.hidden = true;
    document.body.classList.remove('is-intro-active');
    hasEnteredPokemonWorld = true;
    showAreaBanner(currentMap.name, currentMap.subtitle);
  } else if (urlParams.get('select') === '1') {
    if (introOverlay) introOverlay.hidden = true;
    document.body.classList.remove('is-intro-active');
    openWorldSelect({ fromGame: false });
  } else {
    startIntro();
  }
  requestAnimationFrame(gameLoop);
})();
