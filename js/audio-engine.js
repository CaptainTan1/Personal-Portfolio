// ============================================================================
// AUTHENTIC POKÉMON AUDIO ENGINE — Real Downloaded Gen 3 GBA SFX & Cries!
// Zero Mario / Sonic assets. Includes:
// - Official PokeAPI Pokémon cries (Pikachu, Eevee, Squirtle, Jigglypuff,
//   Snorlax, Mimikyu, Rotom, Charizard)
// - Authentic Pokémon UI SFX (a-button, confirm, door, bump, exclaim,
//   item-get, level-up, badge-get, heal)
// - Pokémon Emerald Littleroot Town & Birch Lab BGM + Lo-Fi Chill + user MP3s
// - Dual-formant mumbling RPG speech voice + Video auto-pause BGM hook
// ============================================================================
window.QuestAudio = (() => {
  const bgmAudio = document.getElementById('bgm-audio');
  let bgmEnabled = false;
  let sfxEnabled = true;
  let activeTrack = 'bgm/Pokemon Emerald - Littleroot Town.mp3';
  let currentVolume = 0.22;
  let bgmPausedForVideo = false;
  let lastBumpAt = 0;
  const stateListeners = [];

  // Shared Web Audio Context for subtle mumbling voice & fallback
  let fxCtx = null;

  function ensureFxCtx() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!fxCtx) fxCtx = new AudioCtx();
    if (fxCtx.state === 'suspended') fxCtx.resume().catch(() => {});
    return fxCtx;
  }

  ['pointerdown', 'keydown'].forEach(evtName => {
    window.addEventListener(
      evtName,
      () => {
        if (fxCtx && fxCtx.state === 'suspended') fxCtx.resume().catch(() => {});
      },
      { passive: true }
    );
  });

  // --------------------------------------------------------------------------
  // 1. BUILT-IN COZY LO-FI CHILL SYNTH (Selectable alongside Emerald & MP3s)
  // --------------------------------------------------------------------------
  function createLofiBgmEngine() {
    let ctx = null;
    let masterGain = null;
    let timerId = 0;
    let running = false;
    let stepIdx = 0;
    let noiseBuf = null;
    let targetVol = currentVolume;

    const chords = [
      [174.61, 220.0, 261.63, 329.63],
      [164.81, 196.0, 246.94, 293.66],
      [146.83, 174.61, 220.0, 261.63, 329.63],
      [130.81, 196.0, 246.94, 293.66, 329.63],
      [174.61, 220.0, 261.63, 329.63],
      [196.0, 246.94, 293.66, 349.23],
      [164.81, 196.0, 246.94, 329.63],
      [220.0, 261.63, 329.63, 392.0]
    ];
    const bassRoots = [87.31, 82.41, 73.42, 65.41, 87.31, 98.0, 82.41, 110.0];
    const melody = [
      523.25, 0, 659.25, 0, 587.33, 523.25, 0, 440.0,
      493.88, 0, 587.33, 0, 659.25, 0, 587.33, 0,
      523.25, 0, 440.0, 523.25, 587.33, 0, 659.25, 0,
      659.25, 0, 587.33, 523.25, 493.88, 0, 0, 0,
      659.25, 0, 783.99, 0, 659.25, 587.33, 0, 523.25,
      587.33, 0, 659.25, 0, 587.33, 0, 493.88, 0,
      523.25, 0, 587.33, 659.25, 493.88, 0, 440.0, 0,
      440.0, 0, 523.25, 0, 392.0, 0, 0, 0
    ];

    function initCtx() {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      if (!ctx) {
        ctx = new AudioCtx();
        masterGain = ctx.createGain();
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
        const t = time + i * 0.022;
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

    function tickStep() {
      if (!running || !ctx) return;
      const now = ctx.currentTime + 0.02;
      const bar = Math.floor(stepIdx / 8) % chords.length;
      const beatInBar = stepIdx % 8;
      const t = now + (beatInBar % 2 === 1 ? 0.022 : 0);
      if (beatInBar === 0) {
        playRhodesChord(chords[bar], t, 2.6);
        playBass(bassRoots[bar], t, 1.45);
        playSoftKick(t);
      } else if (beatInBar === 2 || beatInBar === 6) {
        playSoftRim(t);
      } else if (beatInBar === 3 || beatInBar === 5) {
        playSoftKick(t);
      } else if (beatInBar === 4) {
        playRhodesChord(chords[bar], t, 1.35);
        playBass(bassRoots[bar] * 1.5, t, 0.9);
      }
      const melFreq = melody[stepIdx % melody.length];
      if (melFreq > 0) playKalimba(melFreq, t);
      stepIdx = (stepIdx + 1) % melody.length;
    }

    return {
      async start() {
        if (!initCtx()) return false;
        if (ctx.state === 'suspended') await ctx.resume();
        if (running) return true;
        running = true;
        tickStep();
        timerId = window.setInterval(tickStep, 357);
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

  const lofiEngine = createLofiBgmEngine();

  function notify() {
    stateListeners.forEach(fn => fn({ bgmEnabled, sfxEnabled, activeTrack, currentVolume }));
  }

  async function playBgm() {
    try {
      if (activeTrack === '__lofi__') {
        if (bgmAudio) bgmAudio.pause();
        await lofiEngine.start();
      } else if (bgmAudio) {
        lofiEngine.pause();
        if (bgmAudio.getAttribute('src') !== activeTrack) {
          bgmAudio.src = activeTrack;
        }
        bgmAudio.volume = currentVolume;
        await bgmAudio.play();
      }
      bgmEnabled = true;
      notify();
      return true;
    } catch {
      bgmEnabled = false;
      notify();
      return false;
    }
  }

  function pauseBgm() {
    lofiEngine.pause();
    if (bgmAudio) bgmAudio.pause();
    bgmEnabled = false;
    notify();
  }

  async function toggleBgm() {
    if (bgmEnabled) {
      pauseBgm();
      return false;
    }
    return playBgm();
  }

  async function setTrack(trackVal) {
    activeTrack = trackVal || 'bgm/Pokemon Emerald - Littleroot Town.mp3';
    if (bgmEnabled) await playBgm();
    else notify();
  }

  function setVolume(vol) {
    currentVolume = Math.max(0, Math.min(1, Number(vol) || 0));
    if (bgmAudio) bgmAudio.volume = currentVolume;
    lofiEngine.setVolume(currentVolume);
    notify();
  }

  function setSfxEnabled(val) {
    sfxEnabled = Boolean(val);
    notify();
  }

  const BATTLE_TRACK = 'bgm/Pokemon Emerald - Wild Battle.mp3';
  let battleOverride = null; // { prevTrack, wasPlaying }

  async function enterBattleBgm() {
    if (battleOverride) return;
    battleOverride = { prevTrack: activeTrack, wasPlaying: bgmEnabled };
    if (!sfxEnabled && !bgmEnabled) return;
    try {
      lofiEngine.pause();
      if (bgmAudio) {
        bgmAudio.src = BATTLE_TRACK;
        bgmAudio.volume = Math.max(0.24, currentVolume);
        await bgmAudio.play();
      }
    } catch {
      // ignore autoplay block
    }
  }

  function exitBattleBgm() {
    if (!battleOverride) return;
    const { prevTrack, wasPlaying } = battleOverride;
    battleOverride = null;
    activeTrack = prevTrack;
    if (bgmAudio) bgmAudio.pause();
    if (wasPlaying) {
      playBgm().catch(() => {});
    }
  }

  function bindVideoAudioSync(videoEl) {
    if (!videoEl) return;
    videoEl.addEventListener('play', () => {
      if (bgmEnabled) {
        bgmPausedForVideo = true;
        lofiEngine.pause();
        if (bgmAudio) bgmAudio.pause();
      }
    });
    const resumeIfPaused = () => {
      if (bgmPausedForVideo && bgmEnabled) {
        bgmPausedForVideo = false;
        playBgm().catch(() => {});
      }
    };
    videoEl.addEventListener('pause', resumeIfPaused);
    videoEl.addEventListener('ended', resumeIfPaused);
  }

  // --------------------------------------------------------------------------
  // 2. DUAL-FORMANT MUMBLING RPG SPEECH SYNTHESIZER
  // --------------------------------------------------------------------------
  const VOWEL_FORMANTS = {
    a: [760, 1280],
    e: [540, 1920],
    i: [340, 2320],
    o: [490, 910],
    u: [360, 820],
    default: [520, 1420]
  };

  function playMumbleSyllable(char, inflection = 0, pitchShift = 0) {
    if (!sfxEnabled) return;
    const ctx = ensureFxCtx();
    if (!ctx || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    const [f1, f2] = VOWEL_FORMANTS[(char || 'a').toLowerCase()] || VOWEL_FORMANTS.default;
    const basePitch = 192 + pitchShift + (Math.random() - 0.5) * 38 + inflection * 32;
    const dur = 0.06 + Math.random() * 0.018;

    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(basePitch * 0.88, now);
    osc.frequency.exponentialRampToValueAtTime(basePitch * 1.12, now + dur * 0.42);
    osc.frequency.exponentialRampToValueAtTime(basePitch * 0.96, now + dur);

    const filter1 = ctx.createBiquadFilter();
    filter1.type = 'bandpass';
    filter1.frequency.setValueAtTime(f1, now);
    filter1.Q.setValueAtTime(3.6, now);

    const filter2 = ctx.createBiquadFilter();
    filter2.type = 'bandpass';
    filter2.frequency.setValueAtTime(f2, now);
    filter2.Q.setValueAtTime(4.8, now);

    const softener = ctx.createBiquadFilter();
    softener.type = 'lowpass';
    softener.frequency.setValueAtTime(2400, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    osc.connect(filter1);
    osc.connect(filter2);
    filter1.connect(softener);
    filter2.connect(softener);
    softener.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.015);
  }

  // --------------------------------------------------------------------------
  // 3. AUTHENTIC DOWNLOADED POKÉMON SFX & OFFICIAL CRIES (ZERO MARIO!)
  // --------------------------------------------------------------------------
  const POKEMON_SFX = {
    select: { src: 'sfx/pokemon/a-button.mp3', vol: 0.34 },
    open: { src: 'sfx/pokemon/confirm.mp3', vol: 0.36 },
    close: { src: 'sfx/pokemon/confirm.mp3', vol: 0.24 },
    warp: null, // Silent map transition — BGM continues cleanly
    bump: { src: 'sfx/pokemon/bump.mp3', vol: 0.26 },
    exclaim: { src: 'sfx/pokemon/exclaim.mp3', vol: 0.32 },
    discover: { src: 'sfx/pokemon/item-get.mp3', vol: 0.34 },
    levelup: { src: 'sfx/pokemon/level-up.mp3', vol: 0.34 },
    badge: { src: 'sfx/pokemon/badge-get.mp3', vol: 0.34 },
    heal: { src: 'sfx/pokemon/heal.mp3', vol: 0.32 },
    // Official Pokémon Cries (All 12 species!)
    pikachu: { src: 'sfx/pokemon/cry-pikachu.ogg', vol: 0.34 },
    squirtle: { src: 'sfx/pokemon/cry-squirtle.ogg', vol: 0.34 },
    bulbasaur: { src: 'sfx/pokemon/cry-bulbasaur.ogg', vol: 0.34 },
    charmander: { src: 'sfx/pokemon/cry-charmander.ogg', vol: 0.34 },
    jigglypuff: { src: 'sfx/pokemon/cry-jigglypuff.ogg', vol: 0.34 },
    eevee: { src: 'sfx/pokemon/cry-eevee.ogg', vol: 0.34 },
    snorlax: { src: 'sfx/pokemon/cry-snorlax.ogg', vol: 0.34 },
    charizard: { src: 'sfx/pokemon/cry-charizard.ogg', vol: 0.32 },
    rayquaza: { src: 'sfx/pokemon/cry-rayquaza.ogg', vol: 0.32 },
    gengar: { src: 'sfx/pokemon/cry-gengar.ogg', vol: 0.34 },
    lucario: { src: 'sfx/pokemon/cry-lucario.ogg', vol: 0.34 },
    rotom: { src: 'sfx/pokemon/cry-rotom.ogg', vol: 0.34 },
    mimikyu: { src: 'sfx/pokemon/cry-mimikyu.ogg', vol: 0.34 },
    poke: { src: 'sfx/pokemon/cry-eevee.ogg', vol: 0.3 }
  };

  // Pre-warm audio pool so Pokémon clicks/cries trigger with zero lag
  const audioPool = new Map();

  function playSfx(name) {
    if (!sfxEnabled) return;
    if (name === 'bump') {
      const now = performance.now();
      if (now - lastBumpAt < 380) return;
      lastBumpAt = now;
    }
    if (!(name in POKEMON_SFX)) return;
    const spec = POKEMON_SFX[name];
    if (!spec) return;
    try {
      let el = audioPool.get(spec.src);
      if (!el) {
        el = new Audio(spec.src);
        el.preload = 'auto';
        audioPool.set(spec.src, el);
      }
      // Clone if currently playing so rapid A-button presses overlap crisply
      const playerNode = el.paused ? el : el.cloneNode(true);
      playerNode.currentTime = 0;
      playerNode.volume = Math.min(0.65, spec.vol * Math.max(0.55, currentVolume * 2.2));
      playerNode.play().catch(() => {});
    } catch {
      // ignore browser autoplay lock before gesture
    }
  }

  // Warm vintage 2-tone brass steam-train whistle horn + soft steam hiss for Opening Cutscene!
  function playTrainHorn() {
    if (!sfxEnabled) return;
    const ctx = ensureFxCtx();
    if (!ctx || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    const playBlast = (start, dur, gainPeak) => {
      // Classic harmonious steam-whistle triad (F4 + A4 + C5 slightly detuned)
      [349.23, 440.0, 523.25].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const filt = ctx.createBiquadFilter();
        const g = ctx.createGain();
        osc.type = i === 0 ? 'triangle' : 'sawtooth';
        osc.frequency.setValueAtTime(freq * 0.985, start);
        osc.frequency.exponentialRampToValueAtTime(freq, start + 0.06);
        osc.frequency.setValueAtTime(freq, start + dur - 0.08);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.97, start + dur);
        filt.type = 'lowpass';
        filt.frequency.value = 1150;
        g.gain.setValueAtTime(0.0001, start);
        g.gain.linearRampToValueAtTime(gainPeak * (i === 0 ? 1 : 0.45), start + 0.06);
        g.gain.setValueAtTime(gainPeak * (i === 0 ? 0.92 : 0.4), start + dur - 0.1);
        g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
        osc.connect(filt);
        filt.connect(g);
        g.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + dur + 0.04);
      });
    };
    const vol = Math.min(0.16, 0.095 * Math.max(0.6, currentVolume * 2.2));
    playBlast(now, 0.42, vol);
    playBlast(now + 0.5, 0.68, vol * 0.92);
  }

  return {
    playBgm,
    pauseBgm,
    toggleBgm,
    setTrack,
    setVolume,
    setSfxEnabled,
    enterBattleBgm,
    exitBattleBgm,
    bindVideoAudioSync,
    playMumbleSyllable,
    playTrainHorn,
    playSfx,
    getState: () => ({ bgmEnabled, sfxEnabled, activeTrack, currentVolume }),
    onChange(fn) {
      stateListeners.push(fn);
    }
  };
})();
