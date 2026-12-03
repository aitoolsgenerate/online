export const LYRIA_TRACKS = {
  menu_theme: {
    id: "menu_theme",
    title: "Toybox Bounce",
    subtitle: "Title & Club Select Theme",
    loop: true,
    baseVolume: 0.44,
  },
  court_intro: {
    id: "court_intro",
    title: "Stadium Fanfare",
    subtitle: "Stadium Intro Fanfare",
    loop: false,
    baseVolume: 0.5,
  },
  match_rally: {
    id: "match_rally",
    title: "Arcade Rally",
    subtitle: "Active Match Atmosphere",
    loop: true,
    baseVolume: 0.38,
  },
  victory_fanfare: {
    id: "victory_fanfare",
    title: "Champion Star",
    subtitle: "Match Victory Celebration",
    loop: false,
    baseVolume: 0.52,
  },
};

const STATE_TO_TRACK = {
  title: "menu_theme",
  menu: "menu_theme",
  select: "menu_theme",
  intro: "court_intro",
  court_intro: "court_intro",
  flyover: "court_intro",
  start: "court_intro",
  serve: "match_rally",
  serve_wait: "match_rally",
  serve_toss: "match_rally",
  rally: "match_rally",
  playing: "match_rally",
  match: "match_rally",
  point: "match_rally",
  gamepoint: "match_rally",
  replay: "match_rally",
  victory: "victory_fanfare",
  win: "victory_fanfare",
  game_won: "victory_fanfare",
  match_over: "victory_fanfare",
  celebration: "victory_fanfare",
  menu_theme: "menu_theme",
  match_rally: "match_rally",
  victory_fanfare: "victory_fanfare",
};

export const GEMINI_TTS_CLIPS = {
  start: "https://www.gstatic.com/aistudio/starter-apps/tennis/audio/tts/match_start.mp3",
  match_start: "https://www.gstatic.com/aistudio/starter-apps/tennis/audio/tts/match_start.mp3",
  "game point": "https://www.gstatic.com/aistudio/starter-apps/tennis/audio/tts/game_point.mp3",
  game_point: "https://www.gstatic.com/aistudio/starter-apps/tennis/audio/tts/game_point.mp3",
  "break point": "https://www.gstatic.com/aistudio/starter-apps/tennis/audio/tts/break_point.mp3",
  break_point: "https://www.gstatic.com/aistudio/starter-apps/tennis/audio/tts/break_point.mp3",
  "match point": "https://www.gstatic.com/aistudio/starter-apps/tennis/audio/tts/match_point.mp3",
  match_point: "https://www.gstatic.com/aistudio/starter-apps/tennis/audio/tts/match_point.mp3",
  game: "https://www.gstatic.com/aistudio/starter-apps/tennis/audio/tts/game_won.mp3",
  "game!": "https://www.gstatic.com/aistudio/starter-apps/tennis/audio/tts/game_won.mp3",
  game_won: "https://www.gstatic.com/aistudio/starter-apps/tennis/audio/tts/game_won.mp3",
  "game set and match": "https://www.gstatic.com/aistudio/starter-apps/tennis/audio/tts/game_set_match.mp3",
  game_set_match: "https://www.gstatic.com/aistudio/starter-apps/tennis/audio/tts/game_set_match.mp3",
  out: "https://www.gstatic.com/aistudio/starter-apps/tennis/audio/tts/call_out.mp3",
  call_out: "https://www.gstatic.com/aistudio/starter-apps/tennis/audio/tts/call_out.mp3",
  net: "https://www.gstatic.com/aistudio/starter-apps/tennis/audio/tts/call_net.mp3",
  call_net: "https://www.gstatic.com/aistudio/starter-apps/tennis/audio/tts/call_net.mp3",
  "nice shot!": "https://www.gstatic.com/aistudio/starter-apps/tennis/audio/tts/call_nice_shot.mp3",
  "nice shot": "https://www.gstatic.com/aistudio/starter-apps/tennis/audio/tts/call_nice_shot.mp3",
  call_nice_shot: "https://www.gstatic.com/aistudio/starter-apps/tennis/audio/tts/call_nice_shot.mp3",
  "power serve": "https://www.gstatic.com/aistudio/starter-apps/tennis/audio/tts/call_power_serve.mp3",
  "power serve!": "https://www.gstatic.com/aistudio/starter-apps/tennis/audio/tts/call_power_serve.mp3",
  call_power_serve: "https://www.gstatic.com/aistudio/starter-apps/tennis/audio/tts/call_power_serve.mp3",
  smash: "https://www.gstatic.com/aistudio/starter-apps/tennis/audio/tts/call_power_smash.mp3",
  call_power_smash: "https://www.gstatic.com/aistudio/starter-apps/tennis/audio/tts/call_power_smash.mp3",
  replay: "https://www.gstatic.com/aistudio/starter-apps/tennis/audio/tts/call_replay.mp3",
  call_replay: "https://www.gstatic.com/aistudio/starter-apps/tennis/audio/tts/call_replay.mp3",
  "15 - 00": "https://www.gstatic.com/aistudio/starter-apps/tennis/audio/tts/score_15_00.mp3",
  "30 - 00": "https://www.gstatic.com/aistudio/starter-apps/tennis/audio/tts/score_30_00.mp3",
  "40 - 00": "https://www.gstatic.com/aistudio/starter-apps/tennis/audio/tts/score_40_00.mp3",
  "00 - 15": "https://www.gstatic.com/aistudio/starter-apps/tennis/audio/tts/score_00_15.mp3",
  "00 - 30": "https://www.gstatic.com/aistudio/starter-apps/tennis/audio/tts/score_00_30.mp3",
  "00 - 40": "https://www.gstatic.com/aistudio/starter-apps/tennis/audio/tts/score_00_40.mp3",
  "15 - 15": "https://www.gstatic.com/aistudio/starter-apps/tennis/audio/tts/score_15_15.mp3",
  "30 - 15": "https://www.gstatic.com/aistudio/starter-apps/tennis/audio/tts/score_30_15.mp3",
  "40 - 15": "https://www.gstatic.com/aistudio/starter-apps/tennis/audio/tts/score_40_15.mp3",
  "15 - 30": "https://www.gstatic.com/aistudio/starter-apps/tennis/audio/tts/score_15_30.mp3",
  "30 - 30": "https://www.gstatic.com/aistudio/starter-apps/tennis/audio/tts/score_30_30.mp3",
  "40 - 30": "https://www.gstatic.com/aistudio/starter-apps/tennis/audio/tts/score_40_30.mp3",
  "15 - 40": "https://www.gstatic.com/aistudio/starter-apps/tennis/audio/tts/score_15_40.mp3",
  "30 - 40": "https://www.gstatic.com/aistudio/starter-apps/tennis/audio/tts/score_30_40.mp3",
  deuce: "https://www.gstatic.com/aistudio/starter-apps/tennis/audio/tts/score_deuce.mp3",
  "ad in": "https://www.gstatic.com/aistudio/starter-apps/tennis/audio/tts/score_ad_in.mp3",
  "ad out": "https://www.gstatic.com/aistudio/starter-apps/tennis/audio/tts/score_ad_out.mp3",
};

function midiToFreq(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

// 16th-note patterns for the 4 tracks (0 = rest)
const TRACK_PATTERNS = {
  // Cheerful, bouncy toybox marimba + bass groove in C major (116 BPM, 64 steps)
  menu_theme: {
    bpm: 116,
    steps: 64,
    loop: true,
    leadType: "triangle",
    bassType: "triangle",
    lead: [
      76, 0, 79, 0, 84, 0, 79, 76, 72, 0, 74, 0, 76, 0, 0, 0,
      79, 0, 81, 0, 84, 0, 81, 79, 76, 0, 72, 0, 74, 0, 0, 0,
      77, 0, 81, 0, 84, 0, 86, 0, 84, 0, 81, 0, 79, 0, 76, 0,
      74, 0, 76, 0, 79, 0, 83, 0, 84, 0, 79, 0, 76, 0, 74, 0,
    ],
    bass: [
      48, 0, 0, 48, 55, 0, 48, 0, 48, 0, 0, 48, 55, 0, 52, 0,
      45, 0, 0, 45, 52, 0, 45, 0, 45, 0, 0, 45, 52, 0, 48, 0,
      41, 0, 0, 41, 48, 0, 41, 0, 41, 0, 0, 41, 48, 0, 45, 0,
      43, 0, 0, 43, 50, 0, 43, 0, 43, 0, 50, 0, 55, 0, 43, 0,
    ],
    chords: {
      0: [60, 64, 67, 71],
      8: [60, 64, 67],
      16: [57, 60, 64, 67],
      24: [57, 60, 64],
      32: [53, 57, 60, 64],
      40: [53, 57, 60],
      48: [55, 59, 62, 65],
      56: [55, 59, 62],
    },
    kickEvery: [1, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0],
    snareEvery: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1],
    hatEvery: [1, 0, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1, 0],
  },

  // Bright stadium intro fanfare (128 BPM, 32 steps, auto-transitions to rally)
  court_intro: {
    bpm: 128,
    steps: 32,
    loop: false,
    leadType: "sawtooth",
    bassType: "triangle",
    lead: [
      72, 0, 76, 0, 79, 0, 79, 0, 81, 0, 83, 0, 84, 0, 0, 0,
      86, 0, 84, 0, 83, 0, 79, 0, 84, 0, 0, 0, 88, 0, 0, 0,
    ],
    bass: [
      48, 0, 48, 0, 55, 0, 55, 0, 41, 0, 41, 0, 48, 0, 48, 0,
      43, 0, 43, 0, 50, 0, 55, 0, 48, 0, 0, 0, 48, 0, 0, 0,
    ],
    chords: {
      0: [60, 64, 67, 72],
      8: [65, 69, 72, 76],
      16: [67, 71, 74, 79],
      24: [60, 64, 67, 72],
    },
    kickEvery: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0],
    snareEvery: [0, 0, 1, 0, 0, 0, 1, 1, 0, 0, 1, 0, 1, 1, 1, 1],
    hatEvery: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  },

  // Energetic arcade rally groove (136 BPM, 64 steps, Fmaj7 - G7 - Em7 - Am7)
  match_rally: {
    bpm: 136,
    steps: 64,
    loop: true,
    leadType: "square",
    bassType: "sawtooth",
    lead: [
      81, 0, 84, 0, 88, 0, 84, 0, 81, 0, 79, 0, 76, 0, 79, 0,
      83, 0, 86, 0, 88, 0, 86, 0, 83, 0, 79, 0, 74, 0, 79, 0,
      79, 0, 83, 0, 86, 0, 83, 0, 79, 0, 76, 0, 72, 0, 76, 0,
      81, 0, 84, 0, 88, 0, 91, 0, 88, 0, 84, 0, 81, 0, 79, 0,
    ],
    bass: [
      41, 0, 53, 0, 41, 0, 53, 41, 41, 0, 53, 0, 41, 48, 53, 0,
      43, 0, 55, 0, 43, 0, 55, 43, 43, 0, 55, 0, 43, 50, 55, 0,
      40, 0, 52, 0, 40, 0, 52, 40, 40, 0, 52, 0, 40, 47, 52, 0,
      45, 0, 57, 0, 45, 0, 57, 45, 45, 0, 52, 0, 55, 0, 57, 0,
    ],
    chords: {
      0: [65, 69, 72, 76],
      6: [65, 69, 72, 76],
      16: [67, 71, 74, 77],
      22: [67, 71, 74, 77],
      32: [64, 67, 71, 74],
      38: [64, 67, 71, 74],
      48: [69, 72, 76, 79],
      54: [69, 72, 76, 79],
    },
    kickEvery: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0],
    snareEvery: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1],
    hatEvery: [0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1, 0],
  },

  // Triumphant victory fanfare (132 BPM, 32 steps)
  victory_fanfare: {
    bpm: 132,
    steps: 32,
    loop: false,
    leadType: "triangle",
    bassType: "triangle",
    lead: [
      72, 0, 76, 0, 79, 0, 84, 0, 83, 0, 84, 0, 86, 0, 0, 0,
      88, 0, 86, 0, 84, 0, 88, 0, 91, 0, 0, 0, 96, 0, 0, 0,
    ],
    bass: [
      48, 0, 55, 0, 48, 0, 55, 0, 41, 0, 48, 0, 43, 0, 50, 0,
      45, 0, 52, 0, 41, 0, 48, 0, 43, 0, 55, 0, 48, 0, 0, 0,
    ],
    chords: {
      0: [60, 64, 67, 72],
      8: [65, 69, 72, 77],
      16: [69, 72, 76, 81],
      24: [60, 64, 67, 74],
    },
    kickEvery: [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0, 1, 0, 0, 0],
    snareEvery: [0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0],
    hatEvery: [1, 0, 1, 0, 1, 0, 1, 0, 1, 1, 1, 1, 1, 0, 0, 0],
  },
};

export class AudioEngine {
  constructor(opts = {}) {
    this.ctx = null;
    this.masterGain = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.reverbSend = null;
    this.muted = !!(opts.muted ?? false);
    this.musicVolume = Number(opts.musicVolume ?? 0.65);
    this.sfxVolume = Number(opts.sfxVolume ?? 0.85);
    this.audioElements = new Map();
    this.ttsAudioElements = new Map();
    this._activeVoiceAudio = null;
    this._voiceTimers = [];
    this.currentTrackId = null;
    this.desiredTrackId = "menu_theme";
    this.unlocked = false;
    this.onTrackChange = typeof opts.onTrackChange === "function" ? opts.onTrackChange : null;
    this._noiseBuffer = null;
    this._pinkNoiseBuffer = null;
    this._fadeTimers = new Map();

    // Web Audio music sequencer state
    this._seqTimer = null;
    this._seqTrackId = null;
    this._seqStep = 0;
    this._nextNoteTime = 0;
    this._seqFinished = false;

    this._preloadTtsClips();
    this._attachAutoplayUnlock();
  }

  _preloadTtsClips() {
    const urls = new Set(Object.values(GEMINI_TTS_CLIPS));
    for (const url of urls) {
      const audio = new Audio();
      audio.src = url;
      audio.preload = "auto";
      audio.volume = Math.min(1, this.sfxVolume);
      this.ttsAudioElements.set(url, audio);
    }
  }

  _attachAutoplayUnlock() {
    const unlockHandler = () => {
      this.unlock();
    };
    window.addEventListener("pointerdown", unlockHandler, { passive: true });
    window.addEventListener("keydown", unlockHandler, { passive: true });
    window.addEventListener("touchstart", unlockHandler, { passive: true });
  }

  _ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : 1;
      this.masterGain.connect(this.ctx.destination);

      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = this._targetMusicGain();
      this.musicGain.connect(this.masterGain);

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = this.sfxVolume;
      this.sfxGain.connect(this.masterGain);

      const delay = this.ctx.createDelay(0.5);
      delay.delayTime.value = 0.095;
      const feedback = this.ctx.createGain();
      feedback.gain.value = 0.24;
      const filter = this.ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 3200;

      this.reverbSend = this.ctx.createGain();
      this.reverbSend.gain.value = 0.22;
      this.reverbSend.connect(delay);
      delay.connect(filter);
      filter.connect(feedback);
      feedback.connect(delay);
      filter.connect(this.masterGain);

      this._buildNoiseBuffers();
    }

    if (this.ctx.state === "suspended") {
      this.ctx.resume().then(() => {
        if (!this.muted && this.desiredTrackId && !this._seqTimer) {
          this._startSequencer(this.currentTrackId || this.desiredTrackId);
        }
      }).catch(() => {});
    }
    return this.ctx;
  }

  _targetMusicGain() {
    if (this.muted) return 0;
    const track = LYRIA_TRACKS[this.currentTrackId || this.desiredTrackId || "menu_theme"];
    const base = track ? track.baseVolume : 0.42;
    return Math.max(0, Math.min(1, base * this.musicVolume * 1.15));
  }

  _buildNoiseBuffers() {
    if (!this.ctx) return;
    const sr = this.ctx.sampleRate;
    const len = sr * 2;
    this._noiseBuffer = this.ctx.createBuffer(1, len, sr);
    const white = this._noiseBuffer.getChannelData(0);
    for (let i = 0; i < len; i++) {
      white[i] = Math.random() * 2 - 1;
    }

    this._pinkNoiseBuffer = this.ctx.createBuffer(1, len, sr);
    const pink = this._pinkNoiseBuffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + w * 0.0555179;
      b1 = 0.99332 * b1 + w * 0.0750759;
      b2 = 0.969 * b2 + w * 0.153852;
      b3 = 0.8665 * b3 + w * 0.3104856;
      b4 = 0.55 * b4 + w * 0.5329522;
      b5 = -0.7616 * b5 - w * 0.016898;
      pink[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.045;
      b6 = w * 0.115926;
    }
  }

  unlock() {
    const ctx = this._ensureContext();
    this.unlocked = true;
    if (ctx && this.desiredTrackId && !this.muted) {
      if (!this._seqTimer || this._seqTrackId !== (this.currentTrackId || this.desiredTrackId)) {
        this._crossfadeToTrack(this.desiredTrackId);
      }
    }
  }

  playMusicForState(state) {
    const key = String(state || "rally").toLowerCase().trim();
    const trackId = STATE_TO_TRACK[key] || "match_rally";
    this.desiredTrackId = trackId;

    if (this.currentTrackId === trackId) {
      if (!this.muted && this.ctx && this.ctx.state === "running" && !this._seqTimer) {
        this._startSequencer(trackId);
      }
      return this.getCurrentTrackInfo();
    }

    this._crossfadeToTrack(trackId);
    return this.getCurrentTrackInfo();
  }

  _crossfadeToTrack(trackId) {
    this.currentTrackId = trackId;
    const ctx = this._ensureContext();
    if (ctx && this.musicGain && !this.muted) {
      const now = ctx.currentTime;
      this.musicGain.gain.cancelScheduledValues(now);
      this.musicGain.gain.setValueAtTime(this.musicGain.gain.value, now);
      this.musicGain.gain.linearRampToValueAtTime(this._targetMusicGain(), now + 0.25);
      this._startSequencer(trackId);
    }
    const info = this.getCurrentTrackInfo();
    this._updateHudMusicBadge(info);
    if (typeof this.onTrackChange === "function") {
      this.onTrackChange(info);
    }
  }

  _stopSequencer() {
    if (this._seqTimer) {
      clearInterval(this._seqTimer);
      this._seqTimer = null;
    }
  }

  _startSequencer(trackId) {
    this._stopSequencer();
    if (!this.ctx || !TRACK_PATTERNS[trackId]) return;
    if (this.ctx.state !== "running") return;

    this._seqTrackId = trackId;
    this._seqStep = 0;
    this._seqFinished = false;
    this._nextNoteTime = this.ctx.currentTime + 0.04;

    const scheduleAheadTime = 0.14;
    const lookaheadMs = 25;

    this._seqTimer = setInterval(() => {
      if (!this.ctx || this.ctx.state !== "running" || this.muted) return;
      const pattern = TRACK_PATTERNS[this._seqTrackId];
      if (!pattern || this._seqFinished) return;

      const stepDur = 60 / pattern.bpm / 4; // 16th note duration
      while (this._nextNoteTime < this.ctx.currentTime + scheduleAheadTime) {
        this._scheduleStep(this._seqTrackId, pattern, this._seqStep, this._nextNoteTime, stepDur);
        this._nextNoteTime += stepDur;
        this._seqStep++;

        if (this._seqStep >= pattern.steps) {
          if (pattern.loop) {
            this._seqStep = 0;
          } else {
            this._seqFinished = true;
            this._stopSequencer();
            if (this._seqTrackId === "court_intro") {
              setTimeout(() => {
                if (this.currentTrackId === "court_intro") {
                  this.playMusicForState("rally");
                }
              }, 220);
            }
            break;
          }
        }
      }
    }, lookaheadMs);
  }

  _scheduleStep(trackId, pattern, step, time, stepDur) {
    if (!this.ctx || !this.musicGain) return;

    const leadNote = pattern.lead[step];
    if (leadNote) {
      this._triggerLeadVoice(leadNote, time, stepDur * 1.45, pattern.leadType);
    }

    const bassNote = pattern.bass[step];
    if (bassNote) {
      this._triggerBassVoice(bassNote, time, stepDur * 1.25, pattern.bassType);
    }

    const chordNotes = pattern.chords[step];
    if (chordNotes) {
      this._triggerChordPad(chordNotes, time, stepDur * (trackId === "match_rally" ? 3.2 : 5.5));
    }

    const barStep = step % 16;
    if (pattern.kickEvery[barStep]) {
      this._triggerKick(time);
    }
    if (pattern.snareEvery[barStep]) {
      this._triggerSnare(time);
    }
    if (pattern.hatEvery[barStep]) {
      this._triggerHat(time);
    }
  }

  _triggerLeadVoice(midi, time, dur, waveType = "triangle") {
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const subOsc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const env = ctx.createGain();

    const freq = midiToFreq(midi);
    osc.type = waveType;
    osc.frequency.setValueAtTime(freq, time);
    subOsc.type = "sine";
    subOsc.frequency.setValueAtTime(freq * 2, time);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(waveType === "square" ? 2400 : 3400, time);
    filter.frequency.exponentialRampToValueAtTime(1100, time + dur);

    const peak = waveType === "square" ? 0.14 : 0.22;
    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(peak, time + 0.012);
    env.gain.exponentialRampToValueAtTime(0.0008, time + dur);

    const subGain = ctx.createGain();
    subGain.gain.value = 0.22;

    osc.connect(filter);
    subOsc.connect(subGain);
    subGain.connect(filter);
    filter.connect(env);
    env.connect(this.musicGain);
    if (this.reverbSend) {
      const revTap = ctx.createGain();
      revTap.gain.value = 0.25;
      env.connect(revTap);
      revTap.connect(this.reverbSend);
    }

    osc.start(time);
    subOsc.start(time);
    osc.stop(time + dur + 0.02);
    subOsc.stop(time + dur + 0.02);
  }

  _triggerBassVoice(midi, time, dur, waveType = "triangle") {
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const env = ctx.createGain();

    osc.type = waveType;
    osc.frequency.setValueAtTime(midiToFreq(midi), time);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(waveType === "sawtooth" ? 680 : 900, time);
    filter.frequency.exponentialRampToValueAtTime(220, time + dur);

    const peak = waveType === "sawtooth" ? 0.24 : 0.34;
    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(peak, time + 0.01);
    env.gain.exponentialRampToValueAtTime(0.001, time + dur);

    osc.connect(filter);
    filter.connect(env);
    env.connect(this.musicGain);

    osc.start(time);
    osc.stop(time + dur + 0.02);
  }

  _triggerChordPad(notes, time, dur) {
    const ctx = this.ctx;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1900, time);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(0.09, time + 0.025);
    env.gain.exponentialRampToValueAtTime(0.001, time + dur);

    filter.connect(env);
    env.connect(this.musicGain);

    for (const midi of notes) {
      const osc = ctx.createOscillator();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(midiToFreq(midi), time);
      osc.connect(filter);
      osc.start(time);
      osc.stop(time + dur + 0.02);
    }
  }

  _triggerKick(time) {
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(132, time);
    osc.frequency.exponentialRampToValueAtTime(46, time + 0.095);

    env.gain.setValueAtTime(0.001, time);
    env.gain.linearRampToValueAtTime(0.38, time + 0.004);
    env.gain.exponentialRampToValueAtTime(0.001, time + 0.13);

    osc.connect(env);
    env.connect(this.musicGain);
    osc.start(time);
    osc.stop(time + 0.14);
  }

  _triggerSnare(time) {
    if (!this._noiseBuffer) return;
    const ctx = this.ctx;
    const noise = ctx.createBufferSource();
    noise.buffer = this._noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1850, time);
    filter.Q.setValueAtTime(1.2, time);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.001, time);
    env.gain.linearRampToValueAtTime(0.14, time + 0.004);
    env.gain.exponentialRampToValueAtTime(0.001, time + 0.095);

    noise.connect(filter);
    filter.connect(env);
    env.connect(this.musicGain);
    noise.start(time, Math.random() * 0.4, 0.11);
  }

  _triggerHat(time) {
    if (!this._noiseBuffer) return;
    const ctx = this.ctx;
    const noise = ctx.createBufferSource();
    noise.buffer = this._noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "highpass";
    filter.frequency.setValueAtTime(6800, time);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.001, time);
    env.gain.linearRampToValueAtTime(0.06, time + 0.002);
    env.gain.exponentialRampToValueAtTime(0.001, time + 0.038);

    noise.connect(filter);
    filter.connect(env);
    env.connect(this.musicGain);
    noise.start(time, Math.random() * 0.4, 0.045);
  }

  getCurrentTrackInfo() {
    const id = this.currentTrackId || this.desiredTrackId || "menu_theme";
    return {
      ...(LYRIA_TRACKS[id] || LYRIA_TRACKS.menu_theme),
      muted: this.muted,
      musicVolume: this.musicVolume,
    };
  }

  setMuted(muted) {
    this.muted = !!muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(this.muted ? 0 : 1, this.ctx.currentTime);
    }
    if (this.musicGain && this.ctx) {
      this.musicGain.gain.setValueAtTime(this._targetMusicGain(), this.ctx.currentTime);
    }
    if (this.muted) {
      this._stopSequencer();
    } else if (this.ctx && this.ctx.state === "running") {
      this._startSequencer(this.currentTrackId || this.desiredTrackId || "menu_theme");
    }
    const info = this.getCurrentTrackInfo();
    this._updateHudMusicBadge(info);
    return this.muted;
  }

  toggleMute() {
    return this.setMuted(!this.muted);
  }

  setMusicVolume(vol) {
    this.musicVolume = Math.max(0, Math.min(1, Number(vol)));
    if (this.musicGain && this.ctx && !this.muted) {
      this.musicGain.gain.setValueAtTime(this._targetMusicGain(), this.ctx.currentTime);
    }
  }

  setSfxVolume(vol) {
    this.sfxVolume = Math.max(0, Math.min(1, Number(vol)));
    if (this.sfxGain && this.ctx) {
      this.sfxGain.gain.setValueAtTime(this.sfxVolume, this.ctx.currentTime);
    }
  }

  _updateHudMusicBadge(info) {
    const el = document.getElementById("hud-music-title") || document.getElementById("music-track-label");
    if (el && info) {
      el.textContent = info.muted ? `\u{1F507} ${info.title}` : `\u266A ${info.title}`;
    }
  }

  playSwingWhoosh(power = 1) {
    if (this.muted) return;
    const ctx = this._ensureContext();
    if (!ctx || !this._pinkNoiseBuffer) return;

    const now = ctx.currentTime;
    const p = Math.max(0.6, Math.min(1.8, Number(power || 1)));
    const dur = 0.16;

    const src = ctx.createBufferSource();
    src.buffer = this._pinkNoiseBuffer;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.Q.setValueAtTime(1.6, now);
    bp.frequency.setValueAtTime(320 * p, now);
    bp.frequency.exponentialRampToValueAtTime(1380 * p, now + dur * 0.55);
    bp.frequency.exponentialRampToValueAtTime(420, now + dur);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.11 * Math.min(1.2, p), now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

    src.connect(bp).connect(gain).connect(this.sfxGain);
    src.start(now, Math.random() * 0.5, dur + 0.02);

    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(175 * p, now);
    osc.frequency.exponentialRampToValueAtTime(92, now + dur);
    oscGain.gain.setValueAtTime(0.001, now);
    oscGain.gain.linearRampToValueAtTime(0.055, now + 0.02);
    oscGain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(oscGain).connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + dur + 0.01);
  }

  playRacketHit(shotType = "topspin", timing = "good") {
    if (this.muted) return;
    const ctx = this._ensureContext();
    if (!ctx || !this._noiseBuffer) return;

    const now = ctx.currentTime;
    const type = String(shotType || "topspin").toLowerCase();
    const isSmash = type === "smash" || type === "power_smash";
    const isSweet = timing === "perfect" || timing === "sweet_spot" || isSmash;

    const snap = ctx.createBufferSource();
    snap.buffer = this._noiseBuffer;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(type === "slice" ? 3600 : 2450, now);
    bp.Q.setValueAtTime(1.75, now);

    const snapGain = ctx.createGain();
    snapGain.gain.setValueAtTime(0.001, now);
    snapGain.gain.linearRampToValueAtTime(isSmash ? 0.14 : 0.1, now + 0.004);
    snapGain.gain.exponentialRampToValueAtTime(0.001, now + 0.028);
    snap.connect(bp).connect(snapGain).connect(this.sfxGain);
    snap.start(now, Math.random() * 0.5, 0.035);

    let fStart = 320;
    let fEnd = 132;
    let dur = 0.14;
    if (type === "slice") {
      fStart = 460;
      fEnd = 185;
      dur = 0.16;
    } else if (type === "lob") {
      fStart = 250;
      fEnd = 165;
      dur = 0.19;
    } else if (isSmash) {
      fStart = 395;
      fEnd = 98;
      dur = 0.21;
    }

    const body1 = ctx.createOscillator();
    const body2 = ctx.createOscillator();
    body1.type = "triangle";
    body2.type = "sine";
    body2.detune.setValueAtTime(12, now);
    body1.frequency.setValueAtTime(fStart, now);
    body1.frequency.exponentialRampToValueAtTime(fEnd, now + dur);
    body2.frequency.setValueAtTime(fStart * 1.5, now);
    body2.frequency.exponentialRampToValueAtTime(fEnd, now + dur * 0.85);

    const bodyGain = ctx.createGain();
    bodyGain.gain.setValueAtTime(0.001, now);
    bodyGain.gain.linearRampToValueAtTime(isSmash ? 0.13 : 0.095, now + 0.006);
    bodyGain.gain.exponentialRampToValueAtTime(0.001, now + dur);

    body1.connect(bodyGain);
    body2.connect(bodyGain);
    bodyGain.connect(this.sfxGain);
    if (this.reverbSend) bodyGain.connect(this.reverbSend);
    body1.start(now);
    body2.start(now);
    body1.stop(now + dur + 0.01);
    body2.stop(now + dur + 0.01);

    if (isSweet) {
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
        const t = now + idx * 0.026;
        const o1 = ctx.createOscillator();
        const o2 = ctx.createOscillator();
        o1.type = "sine";
        o2.type = "triangle";
        o2.detune.setValueAtTime(10, t);
        o1.frequency.setValueAtTime(freq, t);
        o2.frequency.setValueAtTime(freq, t);

        const g = ctx.createGain();
        g.gain.setValueAtTime(0.001, t);
        g.gain.linearRampToValueAtTime(0.048, t + 0.006);
        g.gain.exponentialRampToValueAtTime(0.0008, t + 0.24);
        o1.connect(g);
        o2.connect(g);
        g.connect(this.sfxGain);
        if (this.reverbSend) g.connect(this.reverbSend);
        o1.start(t);
        o2.start(t);
        o1.stop(t + 0.25);
        o2.stop(t + 0.25);
      });
    }
  }

  playBallBounce(intensity = 1) {
    if (this.muted) return;
    const ctx = this._ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const k = Math.max(0.4, Math.min(1.2, Number(intensity || 1)));
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(55, now + 0.095);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.11 * k, now + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    osc.connect(gain).connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.11);

    if (this._pinkNoiseBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = this._pinkNoiseBuffer;
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.setValueAtTime(950, now);
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.001, now);
      ng.gain.linearRampToValueAtTime(0.045 * k, now + 0.004);
      ng.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
      src.connect(lp).connect(ng).connect(this.sfxGain);
      src.start(now, Math.random() * 0.4, 0.05);
    }
  }

  playNetCord() {
    if (this.muted) return;
    const ctx = this._ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(98, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.13);
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(360, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
    osc.connect(lp).connect(gain).connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.15);

    if (this._noiseBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = this._noiseBuffer;
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.setValueAtTime(620, now);
      bp.Q.setValueAtTime(2.2, now);
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.001, now);
      ng.gain.linearRampToValueAtTime(0.065, now + 0.005);
      ng.gain.exponentialRampToValueAtTime(0.001, now + 0.075);
      src.connect(bp).connect(ng).connect(this.sfxGain);
      src.start(now, 0.1, 0.085);
    }
  }

  playServeToss() {
    if (this.muted) return;
    const ctx = this._ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const dur = 0.22;
    const o1 = ctx.createOscillator();
    const o2 = ctx.createOscillator();
    o1.type = "sine";
    o2.type = "sine";
    o2.detune.setValueAtTime(9, now);
    o1.frequency.setValueAtTime(290, now);
    o1.frequency.exponentialRampToValueAtTime(680, now + dur);
    o2.frequency.setValueAtTime(290, now);
    o2.frequency.exponentialRampToValueAtTime(680, now + dur);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.075, now + 0.025);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);
    o1.connect(g);
    o2.connect(g);
    g.connect(this.sfxGain);
    o1.start(now);
    o2.start(now);
    o1.stop(now + dur + 0.01);
    o2.stop(now + dur + 0.01);
  }

  playCrowdReaction(kind = "cheer") {
    if (this.muted) return;
    const ctx = this._ensureContext();
    if (!ctx || !this._pinkNoiseBuffer) return;

    const now = ctx.currentTime;
    const type = String(kind || "cheer").toLowerCase();

    if (type === "gasp" || type === "ooh") {
      const src = ctx.createBufferSource();
      src.buffer = this._pinkNoiseBuffer;
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.Q.setValueAtTime(2.4, now);
      bp.frequency.setValueAtTime(720, now);
      bp.frequency.exponentialRampToValueAtTime(410, now + 0.55);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.09, now + 0.08);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
      src.connect(bp).connect(g).connect(this.sfxGain);
      if (this.reverbSend) g.connect(this.reverbSend);
      src.start(now, 0, 0.6);
      return;
    }

    const dur = type === "polite_clap" ? 0.85 : 1.35;
    const src = ctx.createBufferSource();
    src.buffer = this._pinkNoiseBuffer;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.Q.setValueAtTime(1.1, now);
    bp.frequency.setValueAtTime(650, now);
    bp.frequency.exponentialRampToValueAtTime(1250, now + dur * 0.35);
    bp.frequency.exponentialRampToValueAtTime(780, now + dur);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(type === "polite_clap" ? 0.075 : 0.115, now + 0.14);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);
    src.connect(bp).connect(g).connect(this.sfxGain);
    if (this.reverbSend) g.connect(this.reverbSend);
    src.start(now, 0, dur + 0.05);

    const claps = type === "polite_clap" ? 10 : 18;
    for (let i = 0; i < claps; i++) {
      const t = now + 0.03 + (i / claps) * (dur * 0.78) + Math.random() * 0.035;
      const cSrc = ctx.createBufferSource();
      cSrc.buffer = this._noiseBuffer;
      const cBp = ctx.createBiquadFilter();
      cBp.type = "bandpass";
      cBp.frequency.setValueAtTime(1400 + Math.random() * 900, t);
      cBp.Q.setValueAtTime(1.9, t);
      const cg = ctx.createGain();
      cg.gain.setValueAtTime(0.001, t);
      cg.gain.linearRampToValueAtTime(0.038, t + 0.003);
      cg.gain.exponentialRampToValueAtTime(0.001, t + 0.026);
      cSrc.connect(cBp).connect(cg).connect(this.sfxGain);
      cSrc.start(t, Math.random() * 0.8, 0.03);
    }

    if (type === "cheer") {
      [261.63, 329.63, 392].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        osc.type = "triangle";
        osc.detune.setValueAtTime((idx - 1) * 11, now);
        osc.frequency.setValueAtTime(freq, now);
        const cg = ctx.createGain();
        cg.gain.setValueAtTime(0.001, now);
        cg.gain.linearRampToValueAtTime(0.025, now + 0.12);
        cg.gain.exponentialRampToValueAtTime(0.0008, now + 0.75);
        osc.connect(cg).connect(this.sfxGain);
        if (this.reverbSend) cg.connect(this.reverbSend);
        osc.start(now);
        osc.stop(now + 0.78);
      });
    }
  }

  announceScore(text, { delayMs = 0, playChime = true } = {}) {
    if (this.muted || !text) return;
    const clean = String(text).trim();
    const ctx = this._ensureContext();

    if (ctx && playChime) {
      const base = ctx.currentTime + delayMs / 1000;
      const notes = /game|match|deuce|win|nice|power|smash/i.test(clean)
        ? [587.33, 739.99, 880]
        : [523.25, 659.25];
      notes.forEach((freq, idx) => {
        const t = base + idx * 0.065;
        const o1 = ctx.createOscillator();
        const o2 = ctx.createOscillator();
        o1.type = "sine";
        o2.type = "triangle";
        o2.detune.setValueAtTime(10, t);
        o1.frequency.setValueAtTime(freq, t);
        o2.frequency.setValueAtTime(freq, t);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.001, t);
        g.gain.linearRampToValueAtTime(0.055, t + 0.008);
        g.gain.exponentialRampToValueAtTime(0.0008, t + 0.24);
        o1.connect(g);
        o2.connect(g);
        g.connect(this.sfxGain);
        if (this.reverbSend) g.connect(this.reverbSend);
        o1.start(t);
        o2.start(t);
        o1.stop(t + 0.26);
        o2.stop(t + 0.26);
      });
    }

    this.playVoiceCallout(clean, { delayMs, clearQueue: delayMs === 0 });
  }

  playVoiceCallout(text, { delayMs = 0, clearQueue = false } = {}) {
    if (this.muted || !text) return;
    const key = String(text).trim().toLowerCase();
    const clipUrl = GEMINI_TTS_CLIPS[key];

    if (clearQueue && this._voiceTimers.length > 0) {
      this._voiceTimers.forEach((id) => clearTimeout(id));
      this._voiceTimers = [];
    }

    const trigger = () => {
      if (this.muted) return;
      if (clipUrl) {
        try {
          if (this._activeVoiceAudio && !this._activeVoiceAudio.paused) {
            this._activeVoiceAudio.pause();
            this._activeVoiceAudio.currentTime = 0;
          }
          let el = this.ttsAudioElements.get(clipUrl);
          if (!el) {
            el = new Audio(clipUrl);
            this.ttsAudioElements.set(clipUrl, el);
          }
          el.currentTime = 0;
          el.volume = Math.min(1, this.sfxVolume * 0.98);
          this._activeVoiceAudio = el;
          el.play().catch(() => {});
          return;
        } catch {}
      }

      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        try {
          window.speechSynthesis.cancel();
          const spoken = String(text)
            .replace(/\b00\b/g, "Love")
            .replace(/\s*-\s*/g, " ")
            .replace(/!/g, "");
          const utter = new SpeechSynthesisUtterance(spoken);
          utter.rate = 1.06;
          utter.pitch = 1.04;
          utter.volume = Math.min(1, this.sfxVolume * 0.9);
          window.speechSynthesis.speak(utter);
        } catch {}
      }
    };

    if (delayMs > 0) {
      const timer = setTimeout(trigger, delayMs);
      this._voiceTimers.push(timer);
    } else {
      trigger();
    }
  }

  playUiClick() {
    if (this.muted) return;
    const ctx = this._ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(660, now);
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.045);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.05, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    osc.connect(gain).connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.055);
  }
}

export default AudioEngine;
