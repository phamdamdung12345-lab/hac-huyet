// Procedural Web Audio API synthesizer for Soulslike combat & 16th-century Đại Việt BGM

export type BgmTrackId =
  | 'none'
  | 'hub_menu'
  | 'act1_nam_thien'
  | 'act2_tan_vien'
  | 'act2_tram_thuy'
  | 'act2_bach_dang'
  | 'boss_act1'
  | 'boss_act1_p2'
  | 'boss_tran_hac_thuy'
  | 'boss_thuy_tinh'
  | 'boss_thuy_tinh_p2'
  | 'thach_cam_dong'
  | 'boss_mac_thanh_am'
  | 'boss_mac_thanh_am_p2'
  | 'act2_rung_thieng'
  | 'boss_chu_xich_viem'
  | 'boss_moc_vuong'
  | 'act2_mo_co'
  | 'boss_ly_thiet_y';

export type BgmMode = BgmTrackId | 'ambient' | 'boss' | 'boss_phase2' | 'boss_moc_vuong_p2';

interface TrackConfig {
  bpm: number;
  stepsPerBar: number;
  droneFreqs: number[];
  windGain: number;
  windFreq: number;
  targetGain: number;
  fadeSec: number;
}

const TRACK_CONFIGS: Record<Exclude<BgmTrackId, 'none'>, TrackConfig> = {
  // 1. Menu & Đền Tản Viên (Hub): serene, melancholic solo Đàn Tranh & echoing Sáo Trúc over temple bell chimes
  hub_menu: {
    bpm: 72,
    stepsPerBar: 16,
    droneFreqs: [73.42, 110.0, 146.83, 220.0], // D2, A2, D3, A3
    windGain: 0.032,
    windFreq: 260,
    targetGain: 0.82,
    fadeSec: 1.5,
  },
  // 2. Hồi 1 — Chân Cổng Nam Thiên Môn: solemn, determined Đàn Bầu melody backed by marching Trống Trận
  act1_nam_thien: {
    bpm: 92,
    stepsPerBar: 16,
    droneFreqs: [73.42, 110.0, 146.83, 174.61], // D minor solemn
    windGain: 0.048,
    windFreq: 205,
    targetGain: 0.84,
    fadeSec: 1.4,
  },
  // 3. Hồi 2 Khu Vực 1 — Bìa Rừng Tản Viên: mystical highland pentatonic flute & plucked zither with wind ambience
  act2_tan_vien: {
    bpm: 82,
    stepsPerBar: 16,
    droneFreqs: [82.41, 123.47, 164.81, 246.94], // E2, B2, E3, B3 misty highland
    windGain: 0.068,
    windFreq: 340,
    targetGain: 0.84,
    fadeSec: 1.5,
  },
  // 4. Hồi 2 Khu Vực 2 — Cánh Đồng Trầm Thủy: sorrowful submerged elegy in C minor pentatonic with resonant bronze gong
  act2_tram_thuy: {
    bpm: 68,
    stepsPerBar: 16,
    droneFreqs: [65.41, 98.0, 130.81, 155.56], // C2, G2, C3, Eb3 submerged elegy
    windGain: 0.056,
    windFreq: 175,
    targetGain: 0.85,
    fadeSec: 1.6,
  },
  // 5. Hồi 2 Khu Vực 3 — Đầm Lầy Bạch Đằng: tense river-battlefield Trống Bạch Đằng + haunting low Đàn Nguyệt riffs
  act2_bach_dang: {
    bpm: 106,
    stepsPerBar: 16,
    droneFreqs: [55.0, 82.41, 110.0, 130.81], // A1, E2, A2, C3 brooding battlefield
    windGain: 0.05,
    windFreq: 190,
    targetGain: 0.86,
    fadeSec: 1.35,
  },
  // 6. Nhạc Trùm Hồi 1: monumental bronze-gong & war-drum rhythm with dramatic brass swells
  boss_act1: {
    bpm: 126,
    stepsPerBar: 16,
    droneFreqs: [73.42, 110.0, 146.83, 174.61],
    windGain: 0.035,
    windFreq: 170,
    targetGain: 0.9,
    fadeSec: 0.95,
  },
  boss_act1_p2: {
    bpm: 140,
    stepsPerBar: 16,
    droneFreqs: [73.42, 110.0, 155.56, 174.61],
    windGain: 0.042,
    windFreq: 210,
    targetGain: 0.98,
    fadeSec: 0.75,
  },
  // 7. Nhạc Tiểu Trùm — Đô Đốc Sa Ngã Trần Hắc Thủy: fast tragic duelist duel theme
  boss_tran_hac_thuy: {
    bpm: 148,
    stepsPerBar: 16,
    droneFreqs: [82.41, 123.47, 164.81, 196.0], // E minor tragic duel
    windGain: 0.036,
    windFreq: 250,
    targetGain: 0.92,
    fadeSec: 0.85,
  },
  // 8. Nhạc Trùm Hồi 2 — Thủy Tinh – Long Vương Sa Đọa: epic tempestuous two-phase storm boss theme
  boss_thuy_tinh: {
    bpm: 138,
    stepsPerBar: 16,
    droneFreqs: [65.41, 98.0, 130.81, 174.61], // C/G tempestuous
    windGain: 0.064,
    windFreq: 310,
    targetGain: 0.94,
    fadeSec: 0.9,
  },
  boss_thuy_tinh_p2: {
    bpm: 154,
    stepsPerBar: 16,
    droneFreqs: [73.42, 110.0, 146.83, 220.0], // Rising stormy D minor Phase 2
    windGain: 0.082,
    windFreq: 390,
    targetGain: 1.0,
    fadeSec: 0.75,
  },
  // 9. Động Đàn Đá Đáy Đầm — Thạch Cầm Cổ Động: tranquil bioluminescent limestone cavern resonance & water droplets
  thach_cam_dong: {
    bpm: 70,
    stepsPerBar: 16,
    droneFreqs: [73.42, 110.0, 146.83, 220.0], // D2, A2, D3, A3 crystalline cavern
    windGain: 0.022,
    windFreq: 215,
    targetGain: 0.84,
    fadeSec: 1.6,
  },
  // 10. Khúc Bi Ca Thạch Cầm (Giai Đoạn I) — Thạch Cầm Sư Mạc Thanh Âm: flowing melodic Đàn Đá & mournful Sáo Trúc chamber duet
  boss_mac_thanh_am: {
    bpm: 98,
    stepsPerBar: 16,
    droneFreqs: [73.42, 110.0, 146.83, 261.63], // D2, A2, D3, C4 elegiac pentatonic
    windGain: 0.018,
    windFreq: 280,
    targetGain: 0.92,
    fadeSec: 1.1,
  },
  // 11. Khúc Bi Ca Thạch Cầm — Tuyệt Khúc Trấn Thủy (Giai Đoạn II): faster harmonic counterpoint with Đàn Đá, Sáo Trúc & Đàn Bầu
  boss_mac_thanh_am_p2: {
    bpm: 114,
    stepsPerBar: 16,
    droneFreqs: [82.41, 110.0, 164.81, 293.66], // Rising luminous counterpoint E/A/D
    windGain: 0.024,
    windFreq: 320,
    targetGain: 0.98,
    fadeSec: 0.85,
  },
  // 12. Hồi 2 Khu Vực 4 — Rừng Thiêng Cháy Rụi: haunting, tragic Đàn Bầu elegy & low smoldering Trống Trận
  act2_rung_thieng: {
    bpm: 78,
    stepsPerBar: 16,
    droneFreqs: [61.74, 92.5, 123.47, 146.83], // B1, F#2, B2, D3 scorched forest elegy
    windGain: 0.062,
    windFreq: 230,
    targetGain: 0.86,
    fadeSec: 1.5,
  },
  // 13. Tiểu Trùm — Hỏa Quỷ Tướng Quân Chu Xích Viêm: blazing Đại Việt war drums & fierce Đàn Nguyệt fire duel
  boss_chu_xich_viem: {
    bpm: 142,
    stepsPerBar: 16,
    droneFreqs: [73.42, 110.0, 146.83, 185.0], // D minor fiery martial
    windGain: 0.044,
    windFreq: 265,
    targetGain: 0.94,
    fadeSec: 0.85,
  },
  // 14. Trùm Khu Vực 4 — Cổ Thụ Thành Tinh Mộc Vương Thần Mộc: ancient rumbling wood-spirit drums, brass & tragic Đàn Bầu
  boss_moc_vuong: {
    bpm: 130,
    stepsPerBar: 16,
    droneFreqs: [55.0, 82.41, 110.0, 146.83], // A1, E2, A2, D3 colossal ancient timber fury
    windGain: 0.068,
    windFreq: 200,
    targetGain: 0.96,
    fadeSec: 0.9,
  },
  // 15. Hầm Mộ Bí Mật 4B — Mộ Cổ Tướng Quân – Hầm Tro Ngàn Năm: solemn subterranean Trống Đồng & Sáo Trúc
  act2_mo_co: {
    bpm: 74,
    stepsPerBar: 16,
    droneFreqs: [65.41, 98.0, 130.81, 196.0], // C2, G2, C3, G3 deep subterranean bronze tomb resonance
    windGain: 0.028,
    windFreq: 165,
    targetGain: 0.86,
    fadeSec: 1.5,
  },
  // 16. Tiểu Trùm Mộ Cổ — Hắc Giáp Cấm Vệ Lý Thiết Y: heavy molten-iron imperial drums & bronze gong duel
  boss_ly_thiet_y: {
    bpm: 136,
    stepsPerBar: 16,
    droneFreqs: [65.41, 98.0, 130.81, 155.56], // C minor iron vanguard majesty
    windGain: 0.038,
    windFreq: 215,
    targetGain: 0.95,
    fadeSec: 0.85,
  },
};

export class SoundEngine {
  private ctx: AudioContext | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  public muted = false;
  public bgmMuted = false;
  public bgmVolume = 0.7;

  // Master anti-clipping output chain (Compressor -> Lowpass 6500Hz -> 0.55 Master Gain)
  private masterCompressor: DynamicsCompressorNode | null = null;
  private masterFilter: BiquadFilterNode | null = null;
  private masterGain: GainNode | null = null;

  // Multi-track crossfading procedural Đại Việt BGM state
  private bgmInitialized = false;
  private bgmTrack: BgmTrackId = 'none';
  private bgmMasterGain: GainNode | null = null;
  private busA: GainNode | null = null;
  private busB: GainNode | null = null;
  private activeSlot: 0 | 1 = 0;
  private droneGain: GainNode | null = null;
  private droneOscs: OscillatorNode[] = [];
  private windGainNode: GainNode | null = null;
  private windFilterNode: BiquadFilterNode | null = null;
  private bgmNodes: AudioScheduledSourceNode[] = [];
  private stepTimer: number | null = null;
  private stepIndex = 0;

  private ensureContext(allowWhenMuted = false): AudioContext | null {
    if (this.muted && !allowWhenMuted) return null;
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      try {
        this.ctx = new AudioCtx({ latencyHint: 'interactive' });
      } catch {
        try {
          this.ctx = new AudioCtx();
        } catch {
          return null;
        }
      }
    }
    if (this.isContextSuspendedOrInterrupted(this.ctx)) {
      this.ctx.resume().catch(() => {});
    }
    if (!this.noiseBuffer && this.ctx) {
      const length = this.ctx.sampleRate * 2.0;
      const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      this.noiseBuffer = buffer;
    }
    return this.ctx;
  }

  private getMasterOut(ctx: AudioContext): AudioNode {
    if (!this.masterCompressor || !this.masterFilter || !this.masterGain) {
      const now = ctx.currentTime;
      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-18, now);
      compressor.knee.setValueAtTime(12, now);
      compressor.ratio.setValueAtTime(8, now);
      compressor.attack.setValueAtTime(0.003, now);
      compressor.release.setValueAtTime(0.15, now);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(6500, now);
      filter.Q.setValueAtTime(0.707, now);

      const mGain = ctx.createGain();
      mGain.gain.setValueAtTime(this.muted ? 0 : 0.55, now);

      compressor.connect(filter);
      filter.connect(mGain);
      mGain.connect(ctx.destination);

      this.masterCompressor = compressor;
      this.masterFilter = filter;
      this.masterGain = mGain;
    }
    return this.masterCompressor;
  }

  private mobileUnlockBound = false;
  private mobileUnlockHandler: (() => void) | null = null;
  private visibilityRecoveryHandler: (() => void) | null = null;
  private focusRecoveryHandler: (() => void) | null = null;

  constructor() {
    this.bindMobileAudioUnlock();
  }

  private isContextSuspendedOrInterrupted(ctx: AudioContext | null): boolean {
    if (!ctx) return false;
    const state = ctx.state as string;
    return state === 'suspended' || state === 'interrupted';
  }

  private primeSilentBuffer(ctx: AudioContext) {
    try {
      const masterOut = this.getMasterOut(ctx);
      // Silent 1-sample buffer primes iOS Safari Web Audio reliably after unlock or interruption
      const silent = ctx.createBuffer(1, 1, 22050);
      const src = ctx.createBufferSource();
      src.buffer = silent;
      src.connect(masterOut);
      src.start(0);
    } catch {
      // Ignore if browser rejects early playback
    }
  }

  private bindMobileAudioUnlock() {
    if (this.mobileUnlockBound || typeof window === 'undefined') return;
    this.mobileUnlockBound = true;

    // Keep lightweight guarded touch/pointer listener alive permanently so iOS/Android
    // can always re-resume after screen lock, incoming calls, or PWA app switching.
    const onUserTouch = () => {
      if (this.ctx && this.ctx.state === 'running' && this.bgmInitialized) {
        return;
      }
      this.unlock();
    };
    this.mobileUnlockHandler = onUserTouch;
    window.addEventListener('touchstart', onUserTouch, { passive: true });
    window.addEventListener('touchend', onUserTouch, { passive: true });
    window.addEventListener('pointerdown', onUserTouch, { passive: true });

    const onVisibilityRecover = () => {
      if (typeof document !== 'undefined' && document.visibilityState !== 'visible') {
        return;
      }
      this.recoverAudio();
    };
    this.visibilityRecoveryHandler = onVisibilityRecover;
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', onVisibilityRecover);
    }

    const onFocusRecover = () => {
      this.recoverAudio();
    };
    this.focusRecoveryHandler = onFocusRecover;
    window.addEventListener('pageshow', onFocusRecover);
    window.addEventListener('focus', onFocusRecover);
  }

  private recoverAudio() {
    if (!this.ctx) return;
    if (this.ctx.state !== 'running') {
      this.primeSilentBuffer(this.ctx);
      this.ctx.resume().catch(() => {});
    }
    this.unlock();
  }

  public unlock() {
    const ctx = this.ensureContext(true);
    if (!ctx) return;
    this.getMasterOut(ctx);
    if (this.isContextSuspendedOrInterrupted(ctx) || ctx.state !== 'running') {
      this.primeSilentBuffer(ctx);
      ctx.resume().catch(() => {});
    }
    if (!this.bgmInitialized) {
      this.initBgmGraph(ctx);
      if (this.bgmTrack !== 'none') {
        this.applyTrackTransition(this.bgmTrack, 0.9);
      }
    }
  }

  public setMuted(muted: boolean) {
    this.muted = muted;
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.55, now, 0.02);
    }
    this.updateBgmMasterGain();
  }

  public toggleBgmMute() {
    this.bgmMuted = !this.bgmMuted;
    if (!this.bgmMuted && this.bgmVolume <= 0) {
      this.bgmVolume = 0.7;
    }
    this.updateBgmMasterGain();
  }

  public cycleBgmVolume() {
    if (this.bgmMuted || this.bgmVolume <= 0.05) {
      this.bgmMuted = false;
      this.bgmVolume = 0.7;
    } else if (this.bgmVolume > 0.55) {
      this.bgmVolume = 0.35;
    } else {
      this.bgmMuted = true;
      this.bgmVolume = 0;
    }
    this.updateBgmMasterGain();
  }

  private updateBgmMasterGain() {
    if (!this.ctx || !this.bgmMasterGain) return;
    const now = this.ctx.currentTime;
    const effective = this.muted || this.bgmMuted ? 0 : this.bgmVolume;
    this.bgmMasterGain.gain.cancelScheduledValues(now);
    this.bgmMasterGain.gain.setTargetAtTime(effective, now, 0.04);
  }

  private normalizeTrack(mode: BgmMode): BgmTrackId {
    if (mode === 'ambient') return 'act1_nam_thien';
    if (mode === 'boss') return 'boss_act1';
    if (mode === 'boss_phase2') return 'boss_act1_p2';
    if (mode === 'boss_moc_vuong_p2') return 'boss_moc_vuong';
    return mode;
  }

  private initBgmGraph(ctx: AudioContext) {
    if (this.bgmInitialized) return;
    this.bgmInitialized = true;

    const master = ctx.createGain();
    master.gain.setValueAtTime(this.muted || this.bgmMuted ? 0 : this.bgmVolume, ctx.currentTime);
    master.connect(this.getMasterOut(ctx));
    this.bgmMasterGain = master;

    // Dual crossfade buses for seamless zone & boss transitions
    const busA = ctx.createGain();
    busA.gain.value = 0.0001;
    busA.connect(master);
    this.busA = busA;

    const busB = ctx.createGain();
    busB.gain.value = 0.0001;
    busB.connect(master);
    this.busB = busB;

    // Retunable harmonic drone & wind bed
    const droneBus = ctx.createGain();
    droneBus.gain.value = 0.0001;
    droneBus.connect(master);
    this.droneGain = droneBus;

    const droneFilter = ctx.createBiquadFilter();
    droneFilter.type = 'lowpass';
    droneFilter.frequency.value = 310;
    droneFilter.Q.value = 1.4;
    droneFilter.connect(droneBus);

    const lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = 0.085;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 115;
    lfo.connect(lfoGain);
    lfoGain.connect(droneFilter.frequency);
    lfo.start();
    this.bgmNodes.push(lfo);

    const baseDroneSpec: Array<{ freq: number; type: OscillatorType; gain: number; detune: number }> = [
      { freq: 73.42, type: 'sine', gain: 0.145, detune: -3 },
      { freq: 110.0, type: 'triangle', gain: 0.055, detune: 4 },
      { freq: 146.83, type: 'sine', gain: 0.048, detune: -5 },
      { freq: 174.61, type: 'triangle', gain: 0.024, detune: 5 },
    ];
    this.droneOscs = [];
    for (const d of baseDroneSpec) {
      const osc = ctx.createOscillator();
      osc.type = d.type;
      osc.frequency.value = d.freq;
      osc.detune.value = d.detune;
      const g = ctx.createGain();
      g.gain.value = d.gain;
      osc.connect(g);
      g.connect(droneFilter);
      osc.start();
      this.droneOscs.push(osc);
      this.bgmNodes.push(osc);
    }

    if (this.noiseBuffer) {
      const windSrc = ctx.createBufferSource();
      windSrc.buffer = this.noiseBuffer;
      windSrc.loop = true;
      const windBp = ctx.createBiquadFilter();
      windBp.type = 'bandpass';
      windBp.frequency.value = 230;
      windBp.Q.value = 2.4;
      this.windFilterNode = windBp;

      const windLfo = ctx.createOscillator();
      windLfo.type = 'sine';
      windLfo.frequency.value = 0.065;
      const windLfoGain = ctx.createGain();
      windLfoGain.gain.value = 85;
      windLfo.connect(windLfoGain);
      windLfoGain.connect(windBp.frequency);
      windLfo.start();

      const wGain = ctx.createGain();
      wGain.gain.value = 0.0001;
      this.windGainNode = wGain;

      windSrc.connect(windBp);
      windBp.connect(wGain);
      wGain.connect(master);
      windSrc.start();
      this.bgmNodes.push(windSrc, windLfo);
    }
  }

  public getCurrentTrack(): BgmTrackId {
    return this.bgmTrack;
  }

  public setBgmMode(mode: BgmMode) {
    const nextTrack = this.normalizeTrack(mode);
    if (this.bgmTrack === nextTrack) return;
    this.bgmTrack = nextTrack;
    if (!this.bgmInitialized) {
      if (this.ctx) {
        this.initBgmGraph(this.ctx);
      } else {
        return;
      }
    }
    const cfg = nextTrack === 'none' ? null : TRACK_CONFIGS[nextTrack];
    this.applyTrackTransition(nextTrack, cfg ? cfg.fadeSec : 1.1);
  }

  private getActiveBus(): GainNode | null {
    return this.activeSlot === 0 ? this.busA : this.busB;
  }

  private applyTrackTransition(track: BgmTrackId, fadeSec: number) {
    if (!this.ctx || !this.busA || !this.busB || !this.droneGain) return;
    const now = this.ctx.currentTime;

    if (this.stepTimer !== null) {
      window.clearTimeout(this.stepTimer);
      this.stepTimer = null;
    }

    const oldBus = this.getActiveBus();
    if (track === 'none') {
      for (const bus of [this.busA, this.busB, this.droneGain]) {
        bus.gain.cancelScheduledValues(now);
        bus.gain.setValueAtTime(Math.max(0.0001, bus.gain.value), now);
        bus.gain.linearRampToValueAtTime(0.0001, now + fadeSec);
      }
      if (this.windGainNode) {
        this.windGainNode.gain.cancelScheduledValues(now);
        this.windGainNode.gain.setValueAtTime(Math.max(0.0001, this.windGainNode.gain.value), now);
        this.windGainNode.gain.linearRampToValueAtTime(0.0001, now + fadeSec);
      }
      return;
    }

    const cfg = TRACK_CONFIGS[track];
    // Crossfade: fade out old bus, flip slot, fade in new bus
    this.activeSlot = this.activeSlot === 0 ? 1 : 0;
    const newBus = this.getActiveBus()!;

    if (oldBus) {
      oldBus.gain.cancelScheduledValues(now);
      oldBus.gain.setValueAtTime(Math.max(0.0001, oldBus.gain.value), now);
      oldBus.gain.linearRampToValueAtTime(0.0001, now + fadeSec);
    }

    newBus.gain.cancelScheduledValues(now);
    newBus.gain.setValueAtTime(0.0001, now);
    newBus.gain.linearRampToValueAtTime(cfg.targetGain, now + fadeSec);

    // Smoothly glide drone bed to match track tonality & mood
    this.droneGain.gain.cancelScheduledValues(now);
    this.droneGain.gain.setValueAtTime(Math.max(0.0001, this.droneGain.gain.value), now);
    const droneLevel = track.startsWith('boss_') ? 0.52 : 0.78;
    this.droneGain.gain.linearRampToValueAtTime(droneLevel, now + fadeSec);
    for (let i = 0; i < this.droneOscs.length; i++) {
      const targetFreq = cfg.droneFreqs[i] ?? cfg.droneFreqs[0];
      this.droneOscs[i].frequency.cancelScheduledValues(now);
      this.droneOscs[i].frequency.setValueAtTime(Math.max(30, this.droneOscs[i].frequency.value), now);
      this.droneOscs[i].frequency.exponentialRampToValueAtTime(targetFreq, now + Math.min(1.2, fadeSec));
    }

    if (this.windGainNode && this.windFilterNode) {
      this.windGainNode.gain.cancelScheduledValues(now);
      this.windGainNode.gain.setValueAtTime(Math.max(0.0001, this.windGainNode.gain.value), now);
      this.windGainNode.gain.linearRampToValueAtTime(cfg.windGain, now + fadeSec);
      this.windFilterNode.frequency.cancelScheduledValues(now);
      this.windFilterNode.frequency.setValueAtTime(this.windFilterNode.frequency.value, now);
      this.windFilterNode.frequency.linearRampToValueAtTime(cfg.windFreq, now + fadeSec);
    }

    this.stepIndex = 0;
    this.scheduleNextStep();
  }

  private scheduleNextStep() {
    if (typeof window === 'undefined' || this.bgmTrack === 'none') return;
    const cfg = TRACK_CONFIGS[this.bgmTrack];
    // 16th-note step duration in ms
    const stepMs = Math.max(70, Math.round((60 / cfg.bpm / 4) * 1000));
    this.tickTrackStep(this.bgmTrack, this.stepIndex);
    this.stepIndex++;
    this.stepTimer = window.setTimeout(() => {
      this.scheduleNextStep();
    }, stepMs);
  }

  private tickTrackStep(track: Exclude<BgmTrackId, 'none'>, globalStep: number) {
    if (!this.ctx || this.muted || this.bgmMuted || this.ctx.state !== 'running') return;
    const bus = this.getActiveBus();
    if (!bus) return;
    const now = this.ctx.currentTime + 0.015;
    const step = globalStep % 32; // 2-bar phrasing (32 sixteenth notes)
    const bar = Math.floor(globalStep / 16) % 4;

    if (track === 'hub_menu') {
      // 1. Menu & Đền Tản Viên: serene, melancholic solo Đàn Tranh & echoing Sáo Trúc over temple bell chimes
      // D minor pentatonic: D4=293.66, F4=349.23, G4=392.00, A4=440.00, C5=523.25, D5=587.33, F5=698.46
      const zitherPhrase = [
        293.66, 0, 0, 440.0, 0, 0, 392.0, 0, 349.23, 0, 0, 0, 293.66, 0, 220.0, 0,
        349.23, 0, 0, 523.25, 0, 0, 440.0, 0, 392.0, 0, 349.23, 0, 293.66, 0, 0, 0,
      ];
      const flutePhrase = [
        0, 0, 0, 0, 587.33, 0, 0, 0, 0, 0, 523.25, 0, 440.0, 0, 0, 0,
        0, 0, 0, 0, 698.46, 0, 0, 0, 587.33, 0, 0, 0, 440.0, 0, 0, 0,
      ];
      const zNote = zitherPhrase[step];
      if (zNote > 0) {
        this.triggerDanTranh(bus, zNote, now, 0.09, 1.9);
        if (step % 8 === 0) {
          this.triggerDanTranh(bus, zNote * 0.5, now + 0.05, 0.055, 2.2);
        }
      }
      if (bar % 2 === 1 && flutePhrase[step] > 0) {
        this.triggerSaoTruc(bus, flutePhrase[step], now, 0.068, 1.35);
      }
      if (step === 0 && bar % 2 === 0) {
        this.triggerChiengDong(bus, 146.83, now, 0.085, 3.8);
      }
      return;
    }

    if (track === 'act1_nam_thien') {
      // 2. Hồi 1 — Chân Cổng Nam Thiên Môn: solemn, determined Đàn Bầu melody + marching Trống Trận
      const danBauMelody = [
        293.66, 0, 0, 0, 349.23, 0, 392.0, 0, 440.0, 0, 0, 0, 392.0, 0, 349.23, 0,
        293.66, 0, 261.63, 0, 293.66, 0, 0, 0, 220.0, 0, 0, 0, 0, 0, 261.63, 0,
      ];
      const zitherHarmony = [
        146.83, 0, 220.0, 0, 174.61, 0, 220.0, 0, 146.83, 0, 220.0, 0, 130.81, 0, 196.0, 0,
      ];
      // Steady marching Trống Trận
      if (step % 16 === 0 || step % 16 === 8) {
        this.triggerTrongTran(bus, now, step % 16 === 0 ? 0.72 : 0.55, 62);
      } else if (step % 16 === 12 || step % 16 === 14) {
        this.triggerTrongTran(bus, now, 0.36, 78);
      }
      if (step % 16 === 4 || step % 16 === 12) {
        this.triggerSongLoan(bus, now, 0.055);
      }
      const bau = danBauMelody[step];
      if (bau > 0) {
        this.triggerDanBau(bus, bau, now, 0.11, 0.95, step % 8 === 0 ? 0.93 : 1.03);
      }
      const zh = zitherHarmony[step % 16];
      if (zh > 0 && bar >= 1) {
        this.triggerDanTranh(bus, zh, now, 0.055, 1.1);
      }
      if (step === 0 && bar === 0) {
        this.triggerChiengDong(bus, 110.0, now, 0.08, 3.2);
      }
      return;
    }

    if (track === 'act2_tan_vien') {
      // 3. Hồi 2 Khu Vực 1 — Bìa Rừng Tản Viên: mystical highland E-pentatonic flute & plucked zither
      // E4=329.63, G4=392.00, A4=440.00, B4=493.88, D5=587.33, E5=659.25
      const highlandZither = [
        329.63, 0, 392.0, 0, 493.88, 0, 440.0, 0, 392.0, 0, 329.63, 0, 293.66, 0, 329.63, 0,
        329.63, 0, 440.0, 0, 493.88, 0, 587.33, 0, 493.88, 0, 440.0, 0, 392.0, 0, 0, 0,
      ];
      const highlandFlute = [
        0, 0, 659.25, 0, 0, 0, 587.33, 0, 493.88, 0, 0, 0, 440.0, 0, 0, 0,
        0, 0, 587.33, 0, 0, 0, 659.25, 0, 783.99, 0, 0, 0, 659.25, 0, 0, 0,
      ];
      if (highlandZither[step] > 0) {
        this.triggerDanTranh(bus, highlandZither[step], now, 0.085, 1.55);
      }
      if (highlandFlute[step] > 0 && (bar === 1 || bar === 3)) {
        this.triggerSaoTruc(bus, highlandFlute[step], now, 0.075, 1.45);
      }
      if (step % 16 === 0) {
        this.triggerTrongTran(bus, now, 0.34, 72);
      }
      if (step === 0 && bar === 2) {
        this.triggerChiengDong(bus, 164.81, now, 0.065, 3.0);
      }
      return;
    }

    if (track === 'act2_tram_thuy') {
      // 4. Hồi 2 Khu Vực 2 — Cánh Đồng Trầm Thủy: sorrowful submerged elegy in C-minor pentatonic + slow bronze gong
      // C4=261.63, Eb4=311.13, F4=349.23, G4=392.00, Bb4=466.16, C5=523.25
      const elegyDanBau = [
        311.13, 0, 0, 0, 261.63, 0, 0, 0, 233.08, 0, 0, 0, 196.0, 0, 0, 0,
        261.63, 0, 0, 0, 349.23, 0, 311.13, 0, 261.63, 0, 0, 0, 0, 0, 0, 0,
      ];
      const waterDrops = [
        523.25, 0, 0, 466.16, 0, 0, 392.0, 0, 0, 311.13, 0, 0, 392.0, 0, 0, 0,
      ];
      if (step === 0 || step === 16) {
        this.triggerChiengDong(bus, step === 0 ? 130.81 : 98.0, now, 0.125, 4.4);
      }
      if (elegyDanBau[step] > 0) {
        this.triggerDanBau(bus, elegyDanBau[step], now, 0.115, 1.55, 0.91);
      }
      if (waterDrops[step % 16] > 0 && bar % 2 === 1) {
        this.triggerDanTranh(bus, waterDrops[step % 16], now, 0.065, 1.8);
      }
      if (step === 8 && bar === 3) {
        this.triggerSaoTruc(bus, 392.0, now, 0.062, 1.7);
      }
      return;
    }

    if (track === 'act2_bach_dang') {
      // 5. Hồi 2 Khu Vực 3 — Đầm Lầy Bạch Đằng: tense Trống Bạch Đằng war drums + haunting low Đàn Nguyệt riffs
      // A minor pentatonic: A2=110, C3=130.81, D3=146.83, E3=164.81, G3=196, A3=220
      const nguyetRiff = [
        110.0, 0, 110.0, 130.81, 146.83, 0, 130.81, 0, 110.0, 0, 98.0, 0, 82.41, 0, 98.0, 110.0,
        110.0, 0, 164.81, 0, 146.83, 130.81, 110.0, 0, 130.81, 0, 98.0, 0, 82.41, 0, 0, 0,
      ];
      const hauntingFlute = [
        0, 0, 0, 0, 440.0, 0, 0, 0, 392.0, 0, 329.63, 0, 0, 0, 0, 0,
        0, 0, 0, 0, 523.25, 0, 493.88, 0, 440.0, 0, 0, 0, 329.63, 0, 0, 0,
      ];
      // Iconic Trống Bạch Đằng river war cadence
      const s16 = step % 16;
      if (s16 === 0 || s16 === 3 || s16 === 6 || s16 === 10 || s16 === 12) {
        this.triggerTrongTran(bus, now, s16 === 0 ? 0.85 : s16 === 6 || s16 === 12 ? 0.65 : 0.48, s16 === 0 ? 54 : 68);
      }
      if (s16 === 4 || s16 === 14) {
        this.triggerSongLoan(bus, now, 0.085);
      }
      if (nguyetRiff[step] > 0) {
        this.triggerDanNguyet(bus, nguyetRiff[step], now, 0.135, 0.42);
      }
      if (hauntingFlute[step] > 0 && bar >= 2) {
        this.triggerSaoTruc(bus, hauntingFlute[step], now, 0.068, 1.05);
      }
      if (step === 0 && bar % 2 === 0) {
        this.triggerChiengDong(bus, 110.0, now, 0.1, 2.8);
      }
      return;
    }

    if (track === 'boss_act1' || track === 'boss_act1_p2') {
      // 6. Nhạc Trùm Hồi 1: monumental bronze-gong & war-drum rhythm + dramatic brass swells
      const p2 = track === 'boss_act1_p2';
      const s16 = step % 16;
      const bassOstinato = [
        73.42, 73.42, 0, 73.42, 87.31, 0, 82.41, 73.42,
        73.42, 0, 65.41, 73.42, 58.27, 0, 55.0, 65.41,
      ];
      const leadP1 = [
        440.0, 0, 0, 466.16, 0, 0, 587.33, 0, 523.25, 0, 466.16, 0, 440.0, 0, 329.63, 0,
      ];
      const leadP2 = [
        587.33, 622.25, 0, 587.33, 698.46, 0, 622.25, 587.33, 880.0, 0, 830.61, 698.46, 622.25, 587.33, 466.16, 440.0,
      ];
      if (s16 === 0 || s16 === 4 || s16 === 8 || s16 === 10 || s16 === 12 || (p2 && s16 % 2 === 0)) {
        this.triggerTrongTran(bus, now, s16 === 0 || s16 === 8 ? 1.0 : 0.72, s16 === 0 ? 52 : 70);
      }
      if (s16 === 2 || s16 === 6 || s16 === 14 || (p2 && (s16 === 3 || s16 === 11 || s16 === 15))) {
        this.triggerSongLoan(bus, now, p2 ? 0.12 : 0.085);
      }
      if (step === 0 || (p2 && step === 16)) {
        this.triggerChiengDong(bus, 110.0, now, p2 ? 0.16 : 0.13, 2.6);
      }
      if (step === 0 || step === 16) {
        this.triggerBrassSwell(bus, step === 0 ? 146.83 : 174.61, now, p2 ? 0.135 : 0.1, 1.35);
      }
      const bFreq = bassOstinato[s16];
      if (bFreq > 0) {
        this.triggerDanNguyet(bus, bFreq * (p2 && s16 >= 12 ? 1.059 : 1), now, p2 ? 0.16 : 0.13, 0.24);
      }
      const stab = (p2 ? leadP2 : leadP1)[s16];
      if (stab > 0) {
        this.triggerDanTranh(bus, stab, now, p2 ? 0.11 : 0.085, 0.45);
      }
      return;
    }

    if (track === 'boss_tran_hac_thuy') {
      // 7. Nhạc Tiểu Trùm — Đô Đốc Sa Ngã Trần Hắc Thủy: fast tragic duelist theme with urgent Đàn Tranh arps & crisp woodblock/snare
      const s16 = step % 16;
      const duelArp = [
        329.63, 392.0, 493.88, 659.25, 493.88, 392.0, 329.63, 493.88,
        293.66, 392.0, 440.0, 587.33, 440.0, 392.0, 329.63, 493.88,
        261.63, 329.63, 392.0, 523.25, 392.0, 329.63, 293.66, 392.0,
        246.94, 329.63, 392.0, 493.88, 440.0, 392.0, 329.63, 246.94,
      ];
      const duelFlute = [
        659.25, 0, 0, 0, 587.33, 0, 493.88, 0, 587.33, 0, 0, 0, 493.88, 0, 392.0, 0,
        523.25, 0, 0, 0, 493.88, 0, 440.0, 0, 392.0, 0, 329.63, 0, 493.88, 0, 0, 0,
      ];
      // Urgent crisp woodblock & duelist snare
      if (s16 === 0 || s16 === 6 || s16 === 10 || s16 === 12) {
        this.triggerTrongTran(bus, now, s16 === 0 ? 0.82 : 0.56, 68);
      }
      if (s16 === 2 || s16 === 4 || s16 === 8 || s16 === 14 || s16 === 15) {
        this.triggerSongLoan(bus, now, s16 === 4 || s16 === 14 ? 0.135 : 0.085);
      }
      // Rapid plucked Đàn Tranh duel arpeggios
      this.triggerDanTranh(bus, duelArp[step], now, 0.092, 0.34);
      if (s16 === 0 || s16 === 8) {
        this.triggerDanNguyet(bus, step < 16 ? 82.41 : 65.41, now, 0.13, 0.4);
      }
      if (duelFlute[step] > 0 && bar >= 1) {
        this.triggerSaoTruc(bus, duelFlute[step], now, 0.085, 0.72);
      }
      return;
    }

    if (track === 'boss_thuy_tinh' || track === 'boss_thuy_tinh_p2') {
      // 8. Nhạc Trùm Hồi 2 — Thủy Tinh – Long Vương Sa Đọa: epic tempestuous two-phase boss theme
      const p2 = track === 'boss_thuy_tinh_p2';
      const s16 = step % 16;
      const octave = p2 ? 2.0 : 1.0;
      // Surging storm-wave arpeggios
      const stormArp = [
        130.81, 155.56, 196.0, 261.63, 311.13, 261.63, 196.0, 155.56,
        146.83, 174.61, 220.0, 293.66, 349.23, 293.66, 220.0, 174.61,
        116.54, 146.83, 174.61, 233.08, 293.66, 233.08, 174.61, 146.83,
        130.81, 196.0, 261.63, 311.13, 392.0, 311.13, 261.63, 196.0,
      ];
      // Soaring heroic-tragic pentatonic lead
      const epicLead = [
        392.0, 0, 0, 466.16, 523.25, 0, 466.16, 0, 392.0, 0, 349.23, 0, 311.13, 0, 261.63, 0,
        349.23, 0, 392.0, 0, 523.25, 0, 587.33, 0, 523.25, 0, 466.16, 0, 392.0, 0, 0, 0,
      ];
      // Thundering war drums
      if (s16 === 0 || s16 === 3 || s16 === 6 || s16 === 8 || s16 === 11 || s16 === 14 || (p2 && s16 % 2 === 0)) {
        this.triggerTrongTran(bus, now, s16 === 0 || s16 === 8 ? 1.05 : 0.72, s16 === 0 ? 48 : 66);
      }
      if (s16 === 4 || s16 === 12 || (p2 && (s16 === 2 || s16 === 10))) {
        this.triggerSongLoan(bus, now, p2 ? 0.13 : 0.095);
      }
      // Surging storm wave arpeggio every 16th note
      this.triggerStormArp(bus, stormArp[step] * (p2 ? 1.122 : 1.0), now, p2 ? 0.095 : 0.075);
      // Monumental bronze gong & brass swells on bar downbeats
      if (step === 0 || step === 16) {
        this.triggerChiengDong(bus, p2 ? 146.83 : 130.81, now, p2 ? 0.165 : 0.135, 3.0);
        this.triggerBrassSwell(bus, step === 0 ? (p2 ? 146.83 : 130.81) : (p2 ? 174.61 : 155.56), now, p2 ? 0.145 : 0.115, 1.5);
      }
      // Soaring heroic-tragic pentatonic Đàn Bầu + Sáo Trúc lead
      const lead = epicLead[step];
      if (lead > 0) {
        this.triggerDanBau(bus, lead * (p2 ? 1.122 : 1.0), now, p2 ? 0.12 : 0.1, 0.78, 0.96);
        if (p2 || bar % 2 === 1) {
          this.triggerSaoTruc(bus, lead * octave * (p2 ? 0.561 : 1.0), now, p2 ? 0.085 : 0.068, 0.85);
        }
      }
      return;
    }

    if (track === 'thach_cam_dong') {
      // 9. Thạch Cầm Cổ Động: serene cavern water droplets & distant jade lithophone echoes
      const cavernStone = [
        293.66, 0, 0, 0, 440.0, 0, 0, 0, 392.0, 0, 0, 0, 329.63, 0, 0, 0,
        293.66, 0, 0, 523.25, 0, 0, 440.0, 0, 0, 0, 349.23, 0, 293.66, 0, 0, 0,
      ];
      const dropletSteps = [
        0, 0, 1174.66, 0, 0, 0, 0, 880.0, 0, 0, 0, 1046.5, 0, 0, 0, 0,
      ];
      if (cavernStone[step] > 0) {
        this.triggerDanDa(bus, cavernStone[step], now, 0.088, 2.35);
      }
      const dropFreq = dropletSteps[step % 16];
      if (dropFreq > 0 && (bar === 0 || bar === 2)) {
        this.triggerWaterDroplet(bus, dropFreq, now, 0.045);
      }
      if (step === 12 && bar === 3) {
        this.triggerSaoTruc(bus, 587.33, now, 0.056, 2.1);
      }
      return;
    }

    if (track === 'boss_mac_thanh_am' || track === 'boss_mac_thanh_am_p2') {
      // 10-11. "Khúc Bi Ca Thạch Cầm" — Melodic, flowing, melancholic classical Vietnamese chamber duet
      // ZERO harsh war drums! Crystal-clear Đàn Đá pentatonic arpeggios + mournful Sáo Trúc lead + cavern water droplets
      const p2 = track === 'boss_mac_thanh_am_p2';
      // D minor pentatonic: D4=293.66, F4=349.23, G4=392.00, A4=440.00, C5=523.25, D5=587.33, F5=698.46, G5=783.99, A5=880.00
      const danDaArpP1 = [
        293.66, 0, 440.0, 523.25, 587.33, 0, 523.25, 440.0,
        349.23, 0, 440.0, 587.33, 523.25, 0, 440.0, 392.0,
        261.63, 0, 392.0, 440.0, 523.25, 0, 440.0, 392.0,
        293.66, 0, 349.23, 440.0, 392.0, 0, 349.23, 293.66,
      ];
      const danDaArpP2 = [
        293.66, 440.0, 587.33, 523.25, 698.46, 587.33, 523.25, 440.0,
        349.23, 523.25, 698.46, 587.33, 783.99, 698.46, 587.33, 440.0,
        261.63, 392.0, 523.25, 440.0, 659.25, 523.25, 440.0, 392.0,
        293.66, 440.0, 523.25, 587.33, 440.0, 392.0, 349.23, 293.66,
      ];
      // Soaring, deeply melancholic Sáo Trúc bamboo flute melody (da diết, bi tráng)
      const saoTrucLeadP1 = [
        587.33, 0, 0, 0, 0, 0, 523.25, 0, 440.0, 0, 0, 0, 392.0, 0, 440.0, 0,
        523.25, 0, 0, 0, 698.46, 0, 587.33, 0, 523.25, 0, 0, 0, 440.0, 0, 0, 0,
      ];
      const saoTrucLeadP2 = [
        880.0, 0, 0, 783.99, 698.46, 0, 587.33, 0, 698.46, 0, 587.33, 0, 523.25, 0, 587.33, 0,
        783.99, 0, 0, 698.46, 880.0, 0, 783.99, 0, 698.46, 0, 587.33, 0, 440.0, 0, 0, 0,
      ];
      // Gentle bass lithophone stone slabs providing noble chamber pulse
      if (step === 0 || step === 8 || step === 16 || step === 24) {
        const bassNotes = [146.83, 174.61, 130.81, 146.83];
        const bIdx = Math.floor(step / 8);
        this.triggerDanDa(bus, bassNotes[bIdx], now, p2 ? 0.135 : 0.115, 2.4);
      }
      // Crystal-clear flowing Đàn Đá pentatonic arpeggio
      const arpNote = (p2 ? danDaArpP2 : danDaArpP1)[step];
      if (arpNote > 0) {
        this.triggerDanDa(bus, arpNote, now, p2 ? 0.095 : 0.088, p2 ? 1.35 : 1.65);
      }
      // Mournful Sáo Trúc bamboo flute lead
      const fluteNote = (p2 ? saoTrucLeadP2 : saoTrucLeadP1)[step];
      if (fluteNote > 0 && (p2 || bar >= 1 || step < 16)) {
        this.triggerSaoTruc(bus, fluteNote, now, p2 ? 0.092 : 0.082, p2 ? 1.15 : 1.48);
      }
      // Gentle cavern water-droplet chimes shimmering on off-beats
      if (step === 6 || step === 14 || step === 22 || step === 30) {
        const dropPitch = step === 6 ? 1174.66 : step === 14 ? 1046.5 : step === 22 ? 880.0 : 1318.51;
        this.triggerWaterDroplet(bus, dropPitch, now, p2 ? 0.048 : 0.038);
      }
      // Phase 2 harmonic counterpoint: resonant Đàn Bầu & silk Đàn Tranh echoes
      if (p2) {
        if (step === 0 || step === 12 || step === 16 || step === 28) {
          const counterNote = step === 0 ? 440.0 : step === 12 ? 392.0 : step === 16 ? 523.25 : 349.23;
          this.triggerDanBau(bus, counterNote, now, 0.082, 1.15, 0.94);
        }
        if (step % 4 === 2 && arpNote > 0) {
          this.triggerDanTranh(bus, arpNote * 0.5, now + 0.02, 0.055, 1.1);
        }
      }
      // Soft temple jade-bell shimmer at phrase start
      if (step === 0 && bar % 2 === 0) {
        this.triggerChiengDong(bus, 293.66, now, p2 ? 0.058 : 0.045, 3.6);
      }
      return;
    }

    if (track === 'act2_rung_thieng') {
      // 12. Rừng Thiêng Cháy Rụi: haunting, tragic solo Đàn Bầu & low echoing Trống Trận over charred wind
      // B minor pentatonic: B3=246.94, D4=293.66, E4=329.63, F#4=369.99, A4=440.00, B4=493.88
      const danBauElegy = [
        246.94, 0, 0, 0, 293.66, 0, 0, 369.99, 0, 0, 329.63, 0, 293.66, 0, 0, 0,
        246.94, 0, 0, 0, 440.0, 0, 0, 369.99, 0, 0, 329.63, 0, 246.94, 0, 0, 0,
      ];
      const zitherEmbers = [
        0, 0, 493.88, 0, 0, 0, 440.0, 0, 0, 369.99, 0, 0, 0, 293.66, 0, 0,
      ];
      // Low distant war-drum heartbeat (Trống Trận trầm hùng)
      if (step === 0 || step === 10 || step === 16 || step === 26) {
        this.triggerTrongTran(bus, now, step === 0 || step === 16 ? 0.62 : 0.42, 56);
      }
      if (step === 28 && bar % 2 === 1) {
        this.triggerTrongTran(bus, now, 0.36, 74);
      }
      // Haunting tragic Đàn Bầu melody with bending sigh
      const bauNote = danBauElegy[step];
      if (bauNote > 0) {
        this.triggerDanBau(bus, bauNote, now, 0.112, 1.55, 0.93);
      }
      // Sparse ember-like Đàn Tranh plucks
      const zNote = zitherEmbers[step % 16];
      if (zNote > 0 && (bar === 1 || bar === 3)) {
        this.triggerDanTranh(bus, zNote, now, 0.056, 1.25);
      }
      // Somber bronze temple gong at phrase opening
      if (step === 0 && bar % 2 === 0) {
        this.triggerChiengDong(bus, 123.47, now, 0.088, 3.8);
      }
      return;
    }

    if (track === 'boss_chu_xich_viem') {
      // 13. Hỏa Quỷ Tướng Quân Chu Xích Viêm: intense blazing vanguard drums, rapid Đàn Nguyệt & brass blasts
      const fireRiff = [
        293.66, 0, 349.23, 293.66, 440.0, 0, 392.0, 349.23,
        293.66, 0, 523.25, 440.0, 392.0, 349.23, 329.63, 0,
        293.66, 0, 349.23, 440.0, 587.33, 0, 523.25, 440.0,
        392.0, 0, 349.23, 329.63, 293.66, 0, 261.63, 0,
      ];
      if (step % 4 === 0 || step % 8 === 6) {
        this.triggerTrongTran(bus, now, step % 8 === 0 ? 0.92 : 0.64, step % 4 === 2 ? 72 : 54);
      }
      if (step % 2 === 1 && step % 8 >= 4) {
        this.triggerTrongTran(bus, now, 0.42, 80);
      }
      const note = fireRiff[step];
      if (note > 0) {
        this.triggerDanNguyet(bus, note, now, 0.105, 0.42);
      }
      if (step === 0 || step === 16) {
        this.triggerChiengDong(bus, 146.83, now, 0.145, 2.4);
        this.triggerBrassSwell(bus, step === 0 ? 146.83 : 174.61, now, 0.125, 1.25);
      }
      if ((step === 4 || step === 20) && bar % 2 === 1) {
        this.triggerDanBau(bus, step === 4 ? 587.33 : 523.25, now, 0.1, 0.95, 0.95);
      }
      return;
    }

    if (track === 'boss_moc_vuong') {
      // 14. Cổ Thụ Thành Tinh Mộc Vương: colossal creaking earth-drums, mournful forest Đàn Bầu & ancient gong swells
      const ancientLead = [
        220.0, 0, 0, 261.63, 293.66, 0, 329.63, 0,
        293.66, 0, 261.63, 0, 220.0, 0, 196.0, 0,
        220.0, 0, 329.63, 0, 392.0, 0, 329.63, 293.66,
        261.63, 0, 220.0, 0, 196.0, 0, 164.81, 0,
      ];
      // Heavy seismic timber war-drums
      if (step === 0 || step === 6 || step === 8 || step === 14 || step === 16 || step === 22 || step === 24 || step === 30) {
        this.triggerTrongTran(bus, now, step % 8 === 0 ? 0.98 : 0.66, step % 8 === 6 ? 68 : 48);
      }
      if (step === 0 || step === 16) {
        this.triggerChiengDong(bus, step === 0 ? 110.0 : 130.81, now, 0.175, 3.2);
        this.triggerBrassSwell(bus, step === 0 ? 110.0 : 146.83, now, 0.145, 1.55);
      }
      const lead = ancientLead[step];
      if (lead > 0) {
        this.triggerDanBau(bus, lead, now, 0.12, 0.95, 0.92);
        if (step % 4 === 0) {
          this.triggerDanNguyet(bus, lead * 2, now, 0.075, 0.45);
        }
      }
      if ((step === 8 || step === 24) && bar % 2 === 1) {
        this.triggerSaoTruc(bus, step === 8 ? 587.33 : 523.25, now, 0.088, 1.15);
      }
      return;
    }

    if (track === 'act2_mo_co') {
      // 15. Mộ Cổ Tướng Quân — Hầm Tro Ngàn Năm: solemn subterranean Trống Đồng & echoing Sáo Trúc
      // C minor pentatonic: C4=261.63, Eb4=311.13, F4=349.23, G4=392.00, Bb4=466.16, C5=523.25
      const tombFlute = [
        392.0, 0, 0, 0, 0, 0, 349.23, 0, 311.13, 0, 0, 0, 261.63, 0, 0, 0,
        392.0, 0, 0, 0, 466.16, 0, 523.25, 0, 466.16, 0, 392.0, 0, 349.23, 0, 0, 0,
      ];
      // Solemn ritual Trống Đồng (ancient bronze drum) low resonant beats
      if (step === 0 || step === 8 || step === 16 || step === 24) {
        this.triggerTrongTran(bus, now, step % 16 === 0 ? 0.72 : 0.46, step % 16 === 0 ? 52 : 64);
      }
      if (step === 0 || step === 16) {
        this.triggerChiengDong(bus, step === 0 ? 130.81 : 155.56, now, 0.11, 3.6);
      }
      // Subterranean Sáo Trúc flute echoing through stone corridors
      const fluteNote = tombFlute[step];
      if (fluteNote > 0 && (bar % 2 === 0 || step < 16)) {
        this.triggerSaoTruc(bus, fluteNote, now, 0.086, 1.55);
      }
      // Sparse deep Đàn Tranh bronze-string accent
      if ((step === 6 || step === 22) && bar % 2 === 1) {
        this.triggerDanTranh(bus, step === 6 ? 261.63 : 311.13, now, 0.052, 1.4);
      }
      return;
    }

    if (track === 'boss_ly_thiet_y') {
      // 16. Hắc Giáp Cấm Vệ Lý Thiết Y: heavy iron-shield vanguard drums, bronze gong & fierce flute/lute
      const guardRiff = [
        261.63, 0, 311.13, 0, 392.0, 349.23, 311.13, 0,
        261.63, 0, 466.16, 0, 392.0, 349.23, 311.13, 261.63,
        311.13, 0, 392.0, 0, 523.25, 466.16, 392.0, 0,
        349.23, 0, 311.13, 0, 261.63, 0, 196.0, 0,
      ];
      if (step % 4 === 0 || step === 14 || step === 30) {
        this.triggerTrongTran(bus, now, step % 8 === 0 ? 0.96 : 0.68, step % 8 === 0 ? 48 : 66);
      }
      if (step === 0 || step === 16) {
        this.triggerChiengDong(bus, step === 0 ? 130.81 : 146.83, now, 0.165, 2.8);
        this.triggerBrassSwell(bus, step === 0 ? 130.81 : 155.56, now, 0.135, 1.4);
      }
      const rNote = guardRiff[step];
      if (rNote > 0) {
        this.triggerDanNguyet(bus, rNote, now, 0.095, 0.44);
      }
      if ((step === 0 || step === 12 || step === 20) && bar % 2 === 1) {
        this.triggerSaoTruc(bus, step === 0 ? 523.25 : step === 12 ? 466.16 : 392.0, now, 0.088, 1.0);
      }
    }
  }

  // --- TRADITIONAL 16TH-CENTURY ĐẠI VIỆT INSTRUMENT VOICES ---

  private triggerDanTranh(bus: GainNode, freq: number, startTime: number, peakGain: number, dur: number) {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    osc.type = 'triangle';
    // Characteristic upward nhấn dây micro-glide
    osc.frequency.setValueAtTime(freq * 0.982, startTime);
    osc.frequency.exponentialRampToValueAtTime(freq, startTime + 0.045);

    const overtone = this.ctx.createOscillator();
    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(freq * 2.0, startTime);

    const shimmer = this.ctx.createOscillator();
    shimmer.type = 'sine';
    shimmer.frequency.setValueAtTime(freq * 3.0, startTime);

    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(Math.min(4200, freq * 6.5), startTime);
    lp.frequency.exponentialRampToValueAtTime(Math.max(360, freq * 1.4), startTime + dur * 0.85);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0008, startTime);
    gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.009);
    gain.gain.exponentialRampToValueAtTime(0.0008, startTime + dur);

    const otGain = this.ctx.createGain();
    otGain.gain.value = 0.28;
    const shGain = this.ctx.createGain();
    shGain.gain.value = 0.09;

    osc.connect(lp);
    overtone.connect(otGain);
    otGain.connect(lp);
    shimmer.connect(shGain);
    shGain.connect(lp);
    lp.connect(gain);
    gain.connect(bus);

    osc.start(startTime);
    overtone.start(startTime);
    shimmer.start(startTime);
    osc.stop(startTime + dur + 0.04);
    overtone.stop(startTime + dur + 0.04);
    shimmer.stop(startTime + dur + 0.04);
  }

  private triggerDanBau(
    bus: GainNode,
    freq: number,
    startTime: number,
    peakGain: number,
    dur: number,
    bendRatio = 0.94,
  ) {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq * bendRatio, startTime);
    osc.frequency.exponentialRampToValueAtTime(freq, startTime + 0.14);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.992, startTime + dur);

    const harm = this.ctx.createOscillator();
    harm.type = 'triangle';
    harm.frequency.setValueAtTime(freq * 2 * bendRatio, startTime);
    harm.frequency.exponentialRampToValueAtTime(freq * 2, startTime + 0.14);

    // Expressive monochord vibrato
    const vib = this.ctx.createOscillator();
    vib.type = 'sine';
    vib.frequency.value = 5.4;
    const vibGain = this.ctx.createGain();
    vibGain.gain.value = freq * 0.011;
    vib.connect(vibGain);
    vibGain.connect(osc.frequency);

    const harmGain = this.ctx.createGain();
    harmGain.gain.value = 0.16;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0008, startTime);
    gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.035);
    gain.gain.exponentialRampToValueAtTime(0.0008, startTime + dur);

    osc.connect(gain);
    harm.connect(harmGain);
    harmGain.connect(gain);
    gain.connect(bus);

    osc.start(startTime);
    harm.start(startTime);
    vib.start(startTime);
    osc.stop(startTime + dur + 0.05);
    harm.stop(startTime + dur + 0.05);
    vib.stop(startTime + dur + 0.05);
  }

  private triggerSaoTruc(bus: GainNode, freq: number, startTime: number, peakGain: number, dur: number) {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq * 0.985, startTime);
    osc.frequency.linearRampToValueAtTime(freq, startTime + 0.08);

    const vib = this.ctx.createOscillator();
    vib.type = 'sine';
    vib.frequency.value = 5.0;
    const vibGain = this.ctx.createGain();
    vibGain.gain.value = freq * 0.008;
    vib.connect(vibGain);
    vibGain.connect(osc.frequency);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0008, startTime);
    gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.11);
    gain.gain.setValueAtTime(peakGain * 0.85, startTime + Math.max(0.14, dur * 0.65));
    gain.gain.exponentialRampToValueAtTime(0.0008, startTime + dur);

    osc.connect(gain);
    gain.connect(bus);

    // Subtle bamboo breath chiff
    if (this.noiseBuffer) {
      const breath = this.ctx.createBufferSource();
      breath.buffer = this.noiseBuffer;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = freq * 2.1;
      bp.Q.value = 5.5;
      const bGain = this.ctx.createGain();
      bGain.gain.setValueAtTime(0.0005, startTime);
      bGain.gain.linearRampToValueAtTime(peakGain * 0.24, startTime + 0.06);
      bGain.gain.exponentialRampToValueAtTime(0.0005, startTime + Math.min(0.45, dur * 0.7));
      breath.connect(bp);
      bp.connect(bGain);
      bGain.connect(bus);
      breath.start(startTime);
      breath.stop(startTime + Math.min(0.5, dur));
    }

    osc.start(startTime);
    vib.start(startTime);
    osc.stop(startTime + dur + 0.05);
    vib.stop(startTime + dur + 0.05);
  }

  private triggerDanNguyet(bus: GainNode, freq: number, startTime: number, peakGain: number, dur: number) {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, startTime);

    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(Math.max(420, freq * 4.5), startTime);
    lp.frequency.exponentialRampToValueAtTime(Math.max(150, freq * 1.3), startTime + dur);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + dur);

    osc.connect(lp);
    lp.connect(gain);
    gain.connect(bus);

    osc.start(startTime);
    osc.stop(startTime + dur + 0.03);
  }

  private triggerTrongTran(bus: GainNode, startTime: number, accent: number, baseFreq: number) {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(baseFreq * 2.15, startTime);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.62, startTime + 0.16);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0005, startTime);
    gain.gain.linearRampToValueAtTime(0.24 * accent, startTime + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0005, startTime + 0.24);

    osc.connect(gain);
    gain.connect(bus);
    osc.start(startTime);
    osc.stop(startTime + 0.26);

    // Subtle leather drumhead attack
    if (this.noiseBuffer) {
      const slap = this.ctx.createBufferSource();
      slap.buffer = this.noiseBuffer;
      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 640;
      const sGain = this.ctx.createGain();
      sGain.gain.setValueAtTime(0.0005, startTime);
      sGain.gain.linearRampToValueAtTime(0.075 * accent, startTime + 0.003);
      sGain.gain.exponentialRampToValueAtTime(0.0005, startTime + 0.045);
      slap.connect(lp);
      lp.connect(sGain);
      sGain.connect(bus);
      slap.start(startTime);
      slap.stop(startTime + 0.055);
    }
  }

  private triggerChiengDong(bus: GainNode, baseFreq: number, startTime: number, peakGain: number, dur: number) {
    if (!this.ctx) return;
    // Inharmonic bronze gong partials (Chiêng Đồng / Chuông Chùa)
    const ratios = [1.0, 1.414, 2.03, 2.78];
    const weights = [0.55, 0.26, 0.14, 0.08];
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(2200, startTime);
    lp.frequency.exponentialRampToValueAtTime(380, startTime + dur);

    const gMaster = this.ctx.createGain();
    gMaster.gain.setValueAtTime(0.001, startTime);
    gMaster.gain.linearRampToValueAtTime(peakGain, startTime + 0.04);
    gMaster.gain.exponentialRampToValueAtTime(0.0008, startTime + dur);

    lp.connect(gMaster);
    gMaster.connect(bus);

    for (let i = 0; i < ratios.length; i++) {
      const osc = this.ctx.createOscillator();
      osc.type = i === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(baseFreq * ratios[i], startTime);
      const pg = this.ctx.createGain();
      pg.gain.value = weights[i];
      osc.connect(pg);
      pg.connect(lp);
      osc.start(startTime);
      osc.stop(startTime + dur + 0.05);
    }
  }

  private triggerSongLoan(bus: GainNode, startTime: number, peakGain: number) {
    if (!this.ctx) return;
    // Crisp woodblock / clapper / snare transient
    const osc = this.ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(920, startTime);
    osc.frequency.exponentialRampToValueAtTime(520, startTime + 0.032);
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(peakGain, startTime);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.05);
    osc.connect(gain);
    gain.connect(bus);
    osc.start(startTime);
    osc.stop(startTime + 0.06);

    if (this.noiseBuffer) {
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 1650;
      bp.Q.value = 3.0;
      const nGain = this.ctx.createGain();
      nGain.gain.setValueAtTime(peakGain * 0.72, startTime);
      nGain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.055);
      src.connect(bp);
      bp.connect(nGain);
      nGain.connect(bus);
      src.start(startTime);
      src.stop(startTime + 0.065);
    }
  }

  private triggerBrassSwell(bus: GainNode, freq: number, startTime: number, peakGain: number, dur: number) {
    if (!this.ctx) return;
    const osc1 = this.ctx.createOscillator();
    osc1.type = 'sawtooth';
    osc1.frequency.setValueAtTime(freq, startTime);
    const osc2 = this.ctx.createOscillator();
    osc2.type = 'sawtooth';
    osc2.frequency.setValueAtTime(freq * 1.004, startTime);

    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(220, startTime);
    lp.frequency.linearRampToValueAtTime(920, startTime + dur * 0.45);
    lp.frequency.exponentialRampToValueAtTime(260, startTime + dur);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.linearRampToValueAtTime(peakGain, startTime + dur * 0.35);
    gain.gain.exponentialRampToValueAtTime(0.0008, startTime + dur);

    osc1.connect(lp);
    osc2.connect(lp);
    lp.connect(gain);
    gain.connect(bus);

    osc1.start(startTime);
    osc2.start(startTime);
    osc1.stop(startTime + dur + 0.04);
    osc2.stop(startTime + dur + 0.04);
  }

  private triggerStormArp(bus: GainNode, freq: number, startTime: number, peakGain: number) {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, startTime);

    const bp = this.ctx.createBiquadFilter();
    bp.type = 'lowpass';
    bp.frequency.setValueAtTime(Math.min(2800, freq * 4.5), startTime);
    bp.frequency.exponentialRampToValueAtTime(Math.max(240, freq * 1.2), startTime + 0.16);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.18);

    osc.connect(bp);
    bp.connect(gain);
    gain.connect(bus);
    osc.start(startTime);
    osc.stop(startTime + 0.2);
  }

  private triggerDanDa(bus: GainNode, freq: number, startTime: number, peakGain: number, dur: number) {
    if (!this.ctx) return;
    // Authentic ancient Vietnamese Đàn Đá (stone lithophone bar): crystal-clear fundamental + mineral bar partials (2.756x, 5.4x)
    const f1 = this.ctx.createOscillator();
    f1.type = 'sine';
    f1.frequency.setValueAtTime(freq, startTime);

    const f2 = this.ctx.createOscillator();
    f2.type = 'sine';
    f2.frequency.setValueAtTime(freq * 2.756, startTime);

    const f3 = this.ctx.createOscillator();
    f3.type = 'triangle';
    f3.frequency.setValueAtTime(freq * 5.4, startTime);

    const g1 = this.ctx.createGain();
    g1.gain.setValueAtTime(0.0008, startTime);
    g1.gain.linearRampToValueAtTime(peakGain, startTime + 0.005);
    g1.gain.exponentialRampToValueAtTime(0.0006, startTime + dur);

    const g2 = this.ctx.createGain();
    g2.gain.setValueAtTime(0.0006, startTime);
    g2.gain.linearRampToValueAtTime(peakGain * 0.24, startTime + 0.004);
    g2.gain.exponentialRampToValueAtTime(0.0005, startTime + Math.min(dur * 0.45, 0.65));

    const g3 = this.ctx.createGain();
    g3.gain.setValueAtTime(0.0005, startTime);
    g3.gain.linearRampToValueAtTime(peakGain * 0.08, startTime + 0.003);
    g3.gain.exponentialRampToValueAtTime(0.0004, startTime + 0.14);

    f1.connect(g1);
    f2.connect(g2);
    f3.connect(g3);
    g1.connect(bus);
    g2.connect(bus);
    g3.connect(bus);

    f1.start(startTime);
    f2.start(startTime);
    f3.start(startTime);
    f1.stop(startTime + dur + 0.05);
    f2.stop(startTime + Math.min(dur * 0.5, 0.72));
    f3.stop(startTime + 0.18);
  }

  private triggerWaterDroplet(bus: GainNode, freq: number, startTime: number, peakGain: number) {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq * 0.72, startTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.18, startTime + 0.085);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0006, startTime);
    g.gain.linearRampToValueAtTime(peakGain, startTime + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0005, startTime + 0.34);
    osc.connect(g);
    g.connect(bus);
    osc.start(startTime);
    osc.stop(startTime + 0.38);
  }

  public destroy() {
    if (this.mobileUnlockHandler && typeof window !== 'undefined') {
      window.removeEventListener('touchstart', this.mobileUnlockHandler);
      window.removeEventListener('touchend', this.mobileUnlockHandler);
      window.removeEventListener('pointerdown', this.mobileUnlockHandler);
      this.mobileUnlockHandler = null;
    }
    if (this.visibilityRecoveryHandler && typeof document !== 'undefined') {
      document.removeEventListener('visibilitychange', this.visibilityRecoveryHandler);
      this.visibilityRecoveryHandler = null;
    }
    if (this.focusRecoveryHandler && typeof window !== 'undefined') {
      window.removeEventListener('pageshow', this.focusRecoveryHandler);
      window.removeEventListener('focus', this.focusRecoveryHandler);
      this.focusRecoveryHandler = null;
    }
    this.mobileUnlockBound = false;
    if (this.stepTimer !== null) {
      window.clearTimeout(this.stepTimer);
      this.stepTimer = null;
    }
    for (const node of this.bgmNodes) {
      try {
        node.stop();
        node.disconnect();
      } catch {
        // ignore already stopped nodes
      }
    }
    this.bgmNodes = [];
    this.droneOscs = [];
    this.masterCompressor = null;
    this.masterFilter = null;
    this.masterGain = null;
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
    this.bgmInitialized = false;
  }

  public playSlash(comboStep: 1 | 2 | 3) {
    const ctx = this.ensureContext();
    if (!ctx || !this.noiseBuffer) return;
    const now = ctx.currentTime;

    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    const baseFreq = comboStep === 3 ? 520 : comboStep === 2 ? 780 : 660;
    const pitchJitter = 0.94 + Math.random() * 0.12;
    filter.frequency.setValueAtTime(baseFreq * 1.7 * pitchJitter, now);
    filter.frequency.exponentialRampToValueAtTime(baseFreq * 0.35, now + 0.14);
    filter.Q.value = 2.6;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(comboStep === 3 ? 0.24 : 0.17, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + (comboStep === 3 ? 0.19 : 0.13));

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.getMasterOut(ctx));
    src.start(now);
    src.stop(now + 0.21);
  }

  public playDeflectClang(perfect: boolean) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // Sekiro-inspired metallic ring: layered inharmonic partials
    const freqs = perfect ? [920, 1480, 2340, 3190] : [420, 680, 1090];
    const duration = perfect ? 0.42 : 0.18;

    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx % 2 === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(f * (0.98 + Math.random() * 0.04), now);
      osc.frequency.exponentialRampToValueAtTime(f * 0.92, now + duration);

      const gain = ctx.createGain();
      const peak = (perfect ? 0.16 : 0.1) / (idx + 1);
      gain.gain.setValueAtTime(0.0005, now);
      gain.gain.linearRampToValueAtTime(peak, now + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0005, now + duration);

      osc.connect(gain);
      gain.connect(this.getMasterOut(ctx));
      osc.start(now);
      osc.stop(now + duration + 0.02);
    });

    // Crisp transient spark crack
    if (this.noiseBuffer) {
      const n = ctx.createBufferSource();
      n.buffer = this.noiseBuffer;
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = perfect ? 2200 : 900;
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.0005, now);
      ng.gain.linearRampToValueAtTime(perfect ? 0.22 : 0.12, now + 0.003);
      ng.gain.exponentialRampToValueAtTime(0.0005, now + 0.06);
      n.connect(hp);
      hp.connect(ng);
      ng.connect(this.getMasterOut(ctx));
      n.start(now);
      n.stop(now + 0.07);
    }
  }

  public playFleshHit(heavy = false) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(heavy ? 150 : 210, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + (heavy ? 0.18 : 0.1));

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0005, now);
    gain.gain.linearRampToValueAtTime(heavy ? 0.24 : 0.16, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0005, now + (heavy ? 0.2 : 0.11));

    osc.connect(gain);
    gain.connect(this.getMasterOut(ctx));
    osc.start(now);
    osc.stop(now + 0.22);
  }

  public playArmorBreak() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // Shattering posture/armor crack + deep resonant thud
    const sub = ctx.createOscillator();
    sub.type = 'sawtooth';
    sub.frequency.setValueAtTime(165, now);
    sub.frequency.exponentialRampToValueAtTime(36, now + 0.42);

    const gSub = ctx.createGain();
    gSub.gain.setValueAtTime(0.0005, now);
    gSub.gain.linearRampToValueAtTime(0.26, now + 0.005);
    gSub.gain.exponentialRampToValueAtTime(0.0005, now + 0.45);
    sub.connect(gSub);
    gSub.connect(this.getMasterOut(ctx));
    sub.start(now);
    sub.stop(now + 0.46);

    if (this.noiseBuffer) {
      const crack = ctx.createBufferSource();
      crack.buffer = this.noiseBuffer;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(1850, now);
      bp.frequency.exponentialRampToValueAtTime(420, now + 0.22);
      bp.Q.value = 1.6;
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.0005, now);
      ng.gain.linearRampToValueAtTime(0.26, now + 0.003);
      ng.gain.exponentialRampToValueAtTime(0.0005, now + 0.24);
      crack.connect(bp);
      bp.connect(ng);
      ng.connect(this.getMasterOut(ctx));
      crack.start(now);
      crack.stop(now + 0.25);
    }

    this.playDeflectClang(true);
  }

  public playPerfectDodge() {
    const ctx = this.ensureContext();
    if (!ctx || !this.noiseBuffer) return;
    const now = ctx.currentTime;

    // Sharp whistling silver wind-slice whoosh!
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(2400, now);
    bp.frequency.exponentialRampToValueAtTime(520, now + 0.2);
    bp.Q.value = 4.2;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.26, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

    src.connect(bp);
    bp.connect(gain);
    gain.connect(this.getMasterOut(ctx));
    src.start(now);
    src.stop(now + 0.24);

    // Subtle crystalline shimmer chime
    const chime = ctx.createOscillator();
    chime.type = 'sine';
    chime.frequency.setValueAtTime(1180, now);
    chime.frequency.exponentialRampToValueAtTime(1760, now + 0.14);
    const cg = ctx.createGain();
    cg.gain.setValueAtTime(0.09, now);
    cg.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    chime.connect(cg);
    cg.connect(this.getMasterOut(ctx));
    chime.start(now);
    chime.stop(now + 0.19);
  }

  public playHeavyCharge() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // Deep resonant crimson blade charge hum
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(92, now);
    osc.frequency.exponentialRampToValueAtTime(196, now + 0.55);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.14, now + 0.12);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);

    osc.connect(gain);
    gain.connect(this.getMasterOut(ctx));
    osc.start(now);
    osc.stop(now + 0.62);
  }

  public playHeavySlam() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // Visceral heavy downward cleave + stone-splitting low thud
    const sub = ctx.createOscillator();
    sub.type = 'sawtooth';
    sub.frequency.setValueAtTime(150, now);
    sub.frequency.exponentialRampToValueAtTime(32, now + 0.32);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0005, now);
    gain.gain.linearRampToValueAtTime(0.28, now + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0005, now + 0.35);

    sub.connect(gain);
    gain.connect(this.getMasterOut(ctx));
    sub.start(now);
    sub.stop(now + 0.36);

    if (this.noiseBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(1400, now);
      lp.frequency.exponentialRampToValueAtTime(180, now + 0.25);
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.0005, now);
      ng.gain.linearRampToValueAtTime(0.24, now + 0.004);
      ng.gain.exponentialRampToValueAtTime(0.0005, now + 0.27);
      src.connect(lp);
      lp.connect(ng);
      ng.connect(this.getMasterOut(ctx));
      src.start(now);
      src.stop(now + 0.28);
    }
  }

  public playTelegraphGlint() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(640, now);
    osc.frequency.exponentialRampToValueAtTime(1320, now + 0.14);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.11, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

    osc.connect(gain);
    gain.connect(this.getMasterOut(ctx));
    osc.start(now);
    osc.stop(now + 0.2);
  }

  public playDash() {
    const ctx = this.ensureContext();
    if (!ctx || !this.noiseBuffer) return;
    const now = ctx.currentTime;

    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(1100, now);
    lp.frequency.exponentialRampToValueAtTime(240, now + 0.14);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

    src.connect(lp);
    lp.connect(gain);
    gain.connect(this.getMasterOut(ctx));
    src.start(now);
    src.stop(now + 0.16);
  }

  public playJump() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(260, now + 0.08);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    osc.connect(gain);
    gain.connect(this.getMasterOut(ctx));
    osc.start(now);
    osc.stop(now + 0.1);
  }

  public playDoubleJumpWhoosh() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // Airy spinning wind-ring whoosh (bandpass noise sweep)
    if (this.noiseBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(520, now);
      bp.frequency.exponentialRampToValueAtTime(1650, now + 0.14);
      bp.frequency.exponentialRampToValueAtTime(640, now + 0.24);
      bp.Q.value = 2.4;

      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.001, now);
      ng.gain.linearRampToValueAtTime(0.18, now + 0.04);
      ng.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

      src.connect(bp);
      bp.connect(ng);
      ng.connect(this.getMasterOut(ctx));
      src.start(now);
      src.stop(now + 0.27);
    }

    // Crisp upward acrobatic lift tone
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(480, now + 0.15);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.075, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
    osc.connect(gain);
    gain.connect(this.getMasterOut(ctx));
    osc.start(now);
    osc.stop(now + 0.18);
  }

  public playPickup() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [520, 780].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.07);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.11, now + i * 0.07);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.07 + 0.25);
      osc.connect(gain);
      gain.connect(this.getMasterOut(ctx));
      osc.start(now + i * 0.07);
      osc.stop(now + i * 0.07 + 0.26);
    });
  }

  public playDrink() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [330, 440, 660].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + i * 0.08);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.1, now + i * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.3);
      osc.connect(gain);
      gain.connect(this.getMasterOut(ctx));
      osc.start(now + i * 0.08);
      osc.stop(now + i * 0.08 + 0.32);
    });
  }

  public playGateOpen() {
    const ctx = this.ensureContext();
    if (!ctx || !this.noiseBuffer) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(75, now);
    osc.frequency.linearRampToValueAtTime(52, now + 0.7);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.75);
    osc.connect(gain);
    gain.connect(this.getMasterOut(ctx));
    osc.start(now);
    osc.stop(now + 0.76);
  }

  public playShrineKindle() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    // Resonant bronze temple bell
    [220, 330, 550].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.14 / (idx + 1), now);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 1.1);
      osc.connect(gain);
      gain.connect(this.getMasterOut(ctx));
      osc.start(now);
      osc.stop(now + 1.15);
    });
  }

  public playPlayerHurt() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(125, now);
    osc.frequency.exponentialRampToValueAtTime(48, now + 0.22);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0005, now);
    gain.gain.linearRampToValueAtTime(0.22, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0005, now + 0.24);
    osc.connect(gain);
    gain.connect(this.getMasterOut(ctx));
    osc.start(now);
    osc.stop(now + 0.25);
  }

  public playLockedRattle() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    // Heavy iron chain padlock rattle (two muted clinks)
    [0, 0.065].forEach((offset, i) => {
      const osc = ctx.createOscillator();
      osc.type = 'square';
      osc.frequency.setValueAtTime(i === 0 ? 195 : 152, now + offset);
      osc.frequency.exponentialRampToValueAtTime(98, now + offset + 0.055);
      const lp = ctx.createBiquadFilter();
      lp.type = 'bandpass';
      lp.frequency.value = 520;
      lp.Q.value = 3.5;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.12, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.06);
      osc.connect(lp);
      lp.connect(gain);
      gain.connect(this.getMasterOut(ctx));
      osc.start(now + offset);
      osc.stop(now + offset + 0.07);
    });
  }

  public playForgeHammer() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    // Resonant blacksmith anvil strike for Đúc Binh Khí & Đúc Giáp Trụ
    [540, 1180, 1920, 2680].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx % 2 === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.94, now + 0.55);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.16 / (idx + 1), now);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.58);
      osc.connect(gain);
      gain.connect(this.getMasterOut(ctx));
      osc.start(now);
      osc.stop(now + 0.6);
    });
  }

  public playBladeDraw() {
    const ctx = this.ensureContext();
    if (!ctx || !this.noiseBuffer) return;
    const now = ctx.currentTime;
    // Crisp steel shimmer when pulling Huyết Linh Đao from the stone floor
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(1200, now);
    bp.frequency.exponentialRampToValueAtTime(3400, now + 0.24);
    bp.Q.value = 5;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.14, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
    src.connect(bp);
    bp.connect(gain);
    gain.connect(this.getMasterOut(ctx));
    src.start(now);
    src.stop(now + 0.28);
  }

  public playGrappleHook() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    // Spectral chain zip + metallic latch onto Spirit Lantern
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(980, now + 0.16);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 1100;
    bp.Q.value = 2.4;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.16, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
    osc.connect(bp);
    bp.connect(gain);
    gain.connect(this.getMasterOut(ctx));
    osc.start(now);
    osc.stop(now + 0.24);
  }

  public playBowShot() {
    const ctx = this.ensureContext();
    if (!ctx || !this.noiseBuffer) return;
    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(1600, now);
    bp.frequency.exponentialRampToValueAtTime(520, now + 0.12);
    bp.Q.value = 3.2;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
    src.connect(bp);
    bp.connect(gain);
    gain.connect(this.getMasterOut(ctx));
    src.start(now);
    src.stop(now + 0.15);
  }

  public playPerilousWarning() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    // Sekiro-inspired piercing Red Kanji danger chime!
    [740, 1110, 1480].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      osc.type = i === 0 ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.86, now + 0.45);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.18 / (i + 1), now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.48);
      osc.connect(gain);
      gain.connect(this.getMasterOut(ctx));
      osc.start(now);
      osc.stop(now + 0.5);
    });
  }

  public playSoupSplash() {
    const ctx = this.ensureContext();
    if (!ctx || !this.noiseBuffer) return;
    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const lp = ctx.createBiquadFilter();
    lp.type = 'bandpass';
    lp.frequency.setValueAtTime(420, now);
    lp.frequency.exponentialRampToValueAtTime(1250, now + 0.25);
    lp.Q.value = 2.0;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
    src.connect(lp);
    lp.connect(gain);
    gain.connect(this.getMasterOut(ctx));
    src.start(now);
    src.stop(now + 0.32);
  }

  public playSoulChime(index = 0) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    // Soft ascending pentatonic spirit chime as each Hồn Phách orb hits the waist pouch
    const scale = [587.3, 659.3, 784.0, 880.0, 1046.5, 1174.7, 1318.5, 1568.0];
    const freq = scale[Math.abs(index) % scale.length];
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.06, now + 0.16);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.075, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.22);
    osc.connect(gain);
    gain.connect(this.getMasterOut(ctx));
    osc.start(now);
    osc.stop(now + 0.24);
  }

  public playDoorTransition() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(165, now);
    osc.frequency.exponentialRampToValueAtTime(72, now + 0.28);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
    osc.connect(gain);
    gain.connect(this.getMasterOut(ctx));
    osc.start(now);
    osc.stop(now + 0.32);
  }

  public playBossEnrage() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [98, 147, 294].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 0 ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(f, now);
      osc.frequency.exponentialRampToValueAtTime(f * 1.45, now + 0.65);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.2 / (idx + 1), now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.72);
      osc.connect(gain);
      gain.connect(this.getMasterOut(ctx));
      osc.start(now);
      osc.stop(now + 0.75);
    });
  }

  public playLeverPull() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [220, 145].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      osc.type = 'square';
      osc.frequency.setValueAtTime(freq, now + i * 0.09);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.65, now + i * 0.09 + 0.14);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.12, now + i * 0.09);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.09 + 0.16);
      osc.connect(gain);
      gain.connect(this.getMasterOut(ctx));
      osc.start(now + i * 0.09);
      osc.stop(now + i * 0.09 + 0.18);
    });
  }

  public playCutsceneBladeDraw() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // 1. Long resonant metallic ring as Huyết Linh Đao pulls free from stone pedestal
    const partials = [440, 880, 1480, 2240, 3360];
    partials.forEach((f, i) => {
      const osc = ctx.createOscillator();
      osc.type = i % 2 === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(f * 0.92, now);
      osc.frequency.exponentialRampToValueAtTime(f * 1.04, now + 0.18);
      osc.frequency.exponentialRampToValueAtTime(f * 0.97, now + 1.15);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.16 / (i + 1), now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 1.25);

      osc.connect(gain);
      gain.connect(this.getMasterOut(ctx));
      osc.start(now);
      osc.stop(now + 1.28);
    });

    // 2. Crimson shockwave bass boom
    const sub = ctx.createOscillator();
    sub.type = 'sawtooth';
    sub.frequency.setValueAtTime(140, now);
    sub.frequency.exponentialRampToValueAtTime(34, now + 0.65);
    const subGain = ctx.createGain();
    subGain.gain.setValueAtTime(0.24, now);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.72);
    sub.connect(subGain);
    subGain.connect(this.getMasterOut(ctx));
    sub.start(now);
    sub.stop(now + 0.75);

    // 3. Steel unsheathing scrape
    this.playBladeDraw();
  }

  public playLevelUpChime() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [293.66, 440.0, 587.33, 880.0].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + i * 0.055);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now + i * 0.055);
      gain.gain.linearRampToValueAtTime(0.11 / (1 + i * 0.3), now + i * 0.055 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + i * 0.055 + 0.55);
      osc.connect(gain);
      gain.connect(this.getMasterOut(ctx));
      osc.start(now + i * 0.055);
      osc.stop(now + i * 0.055 + 0.58);
    });
  }

  public playDeathGong() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // Deep resonant underworld temple bronze gong (inharmonic low partials)
    const gongFreqs = [64, 98, 138, 196, 274, 382];
    gongFreqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx < 2 ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(f * 1.03, now);
      osc.frequency.exponentialRampToValueAtTime(f * 0.96, now + 2.4);

      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(idx < 2 ? 420 : 1200, now);
      lp.frequency.exponentialRampToValueAtTime(180, now + 2.5);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.24 / (1 + idx * 0.55), now + 0.045);
      gain.gain.exponentialRampToValueAtTime(0.0007, now + 2.65);

      osc.connect(lp);
      lp.connect(gain);
      gain.connect(this.getMasterOut(ctx));
      osc.start(now);
      osc.stop(now + 2.7);
    });

    // Noise mallet strike shimmer
    if (this.noiseBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 620;
      bp.Q.value = 1.6;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.18, now);
      g.gain.exponentialRampToValueAtTime(0.0008, now + 0.85);
      src.connect(bp);
      bp.connect(g);
      g.connect(this.getMasterOut(ctx));
      src.start(now);
      src.stop(now + 0.9);
    }
  }

  public playBellToll() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const partials = [210, 422, 638, 945, 1340];
    partials.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(f, now);
      osc.frequency.exponentialRampToValueAtTime(f * 0.992, now + 1.35);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.14 / (1 + idx * 0.6), now);
      g.gain.exponentialRampToValueAtTime(0.0008, now + 1.4);
      osc.connect(g);
      g.connect(this.getMasterOut(ctx));
      osc.start(now);
      osc.stop(now + 1.45);
    });
  }

  public playThunderStrike() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    if (this.noiseBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(1400, now);
      bp.frequency.exponentialRampToValueAtTime(160, now + 0.45);
      bp.Q.value = 0.8;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.24, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.52);
      src.connect(bp);
      bp.connect(g);
      g.connect(this.getMasterOut(ctx));
      src.start(now);
      src.stop(now + 0.55);
    }
    const sub = ctx.createOscillator();
    sub.type = 'sawtooth';
    sub.frequency.setValueAtTime(115, now);
    sub.frequency.exponentialRampToValueAtTime(34, now + 0.4);
    const sg = ctx.createGain();
    sg.gain.setValueAtTime(0.18, now);
    sg.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
    sub.connect(sg);
    sg.connect(this.getMasterOut(ctx));
    sub.start(now);
    sub.stop(now + 0.45);
  }

  public playLightningReversal() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    // Blazing metallic sword catch + crackling thunder discharge
    [680, 1120, 1760, 2680].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx % 2 === 0 ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(f, now);
      osc.frequency.exponentialRampToValueAtTime(f * 1.42, now + 0.14);
      osc.frequency.exponentialRampToValueAtTime(f * 0.72, now + 0.5);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.15 / (1 + idx * 0.35), now);
      g.gain.exponentialRampToValueAtTime(0.0008, now + 0.55);
      osc.connect(g);
      g.connect(this.getMasterOut(ctx));
      osc.start(now);
      osc.stop(now + 0.58);
    });
    this.playThunderStrike();
  }

  public playGunshot(isParry = false) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // 1. Deafening flintlock gunpowder crack
    if (this.noiseBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(isParry ? 2600 : 1900, now);
      bp.frequency.exponentialRampToValueAtTime(240, now + (isParry ? 0.34 : 0.22));
      bp.Q.value = 0.7;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0005, now);
      g.gain.linearRampToValueAtTime(isParry ? 0.36 : 0.28, now + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0005, now + (isParry ? 0.38 : 0.24));
      src.connect(bp);
      bp.connect(g);
      g.connect(this.getMasterOut(ctx));
      src.start(now);
      src.stop(now + 0.4);
    }

    // 2. Heavy musket barrel punch sub-boom
    const sub = ctx.createOscillator();
    sub.type = 'sawtooth';
    sub.frequency.setValueAtTime(isParry ? 210 : 175, now);
    sub.frequency.exponentialRampToValueAtTime(34, now + 0.22);
    const sg = ctx.createGain();
    sg.gain.setValueAtTime(0.0005, now);
    sg.gain.linearRampToValueAtTime(isParry ? 0.3 : 0.22, now + 0.004);
    sg.gain.exponentialRampToValueAtTime(0.0005, now + 0.25);
    sub.connect(sg);
    sg.connect(this.getMasterOut(ctx));
    sub.start(now);
    sub.stop(now + 0.26);

    // 3. Bloodborne-style resonant Gun Parry shatter chime
    if (isParry) {
      this.playArmorBreak();
    }
  }

  public playSpellCast() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // Mystic talisman flare + roaring fire launch
    if (this.noiseBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(900, now);
      bp.frequency.exponentialRampToValueAtTime(2400, now + 0.14);
      bp.frequency.exponentialRampToValueAtTime(380, now + 0.38);
      bp.Q.value = 1.6;
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.001, now);
      ng.gain.linearRampToValueAtTime(0.24, now + 0.03);
      ng.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
      src.connect(bp);
      bp.connect(ng);
      ng.connect(this.getMasterOut(ctx));
      src.start(now);
      src.stop(now + 0.42);
    }

    [523.25, 783.99, 1046.5].forEach((f, i) => {
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, now + i * 0.03);
      osc.frequency.exponentialRampToValueAtTime(f * 1.18, now + i * 0.03 + 0.22);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.11 / (i + 1), now + i * 0.03);
      g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.03 + 0.26);
      osc.connect(g);
      g.connect(this.getMasterOut(ctx));
      osc.start(now + i * 0.03);
      osc.stop(now + i * 0.03 + 0.28);
    });
  }

  public playHorseRoar() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    // Demonic warhorse shriek-snort
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(640, now + 0.12);
    osc.frequency.exponentialRampToValueAtTime(165, now + 0.48);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 680;
    bp.Q.value = 2.2;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.22, now + 0.05);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.5);
    osc.connect(bp);
    bp.connect(g);
    g.connect(this.getMasterOut(ctx));
    osc.start(now);
    osc.stop(now + 0.52);
  }

  public playFireBreath() {
    const ctx = this.ensureContext();
    if (!ctx || !this.noiseBuffer) return;
    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const lp = ctx.createBiquadFilter();
    lp.type = 'bandpass';
    lp.frequency.setValueAtTime(360, now);
    lp.frequency.exponentialRampToValueAtTime(1350, now + 0.22);
    lp.frequency.exponentialRampToValueAtTime(280, now + 0.55);
    lp.Q.value = 1.1;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.26, now + 0.06);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.58);
    src.connect(lp);
    lp.connect(g);
    g.connect(this.getMasterOut(ctx));
    src.start(now);
    src.stop(now + 0.6);
  }

  public playLavaBurn() {
    const ctx = this.ensureContext();
    if (!ctx || !this.noiseBuffer) return;
    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 1600;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.22, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
    src.connect(hp);
    hp.connect(g);
    g.connect(this.getMasterOut(ctx));
    src.start(now);
    src.stop(now + 0.28);
    this.playPlayerHurt();
  }

  /**
   * Dark Souls-style Area Title Banner SFX:
   * Sharp resonant steel-draw ring fused with a deep bronze temple gong ("đanh thép").
   */
  public playAreaBannerSting() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // 1. Sharp metallic steel-draw shimmer (bandpass sweep + inharmonic bright steel partials)
    if (this.noiseBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(1600, now);
      bp.frequency.exponentialRampToValueAtTime(5200, now + 0.24);
      bp.frequency.exponentialRampToValueAtTime(2400, now + 0.72);
      bp.Q.value = 5.2;
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.001, now);
      ng.gain.linearRampToValueAtTime(0.22, now + 0.035);
      ng.gain.exponentialRampToValueAtTime(0.0008, now + 0.78);
      src.connect(bp);
      bp.connect(ng);
      ng.connect(this.getMasterOut(ctx));
      src.start(now);
      src.stop(now + 0.8);
    }

    [1180, 2110, 3190].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(f * 0.96, now);
      osc.frequency.exponentialRampToValueAtTime(f * 1.02, now + 0.14);
      osc.frequency.exponentialRampToValueAtTime(f * 0.99, now + 1.45);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.11 / (1 + idx * 0.65), now + 0.025);
      g.gain.exponentialRampToValueAtTime(0.0006, now + 1.5);
      osc.connect(g);
      g.connect(this.getMasterOut(ctx));
      osc.start(now);
      osc.stop(now + 1.55);
    });

    // 2. Deep resonant bronze temple gong impact underneath
    [78, 118, 174, 262].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 0 ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(f * 1.02, now + 0.03);
      osc.frequency.exponentialRampToValueAtTime(f * 0.97, now + 2.35);
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(idx === 0 ? 360 : 950, now + 0.03);
      lp.frequency.exponentialRampToValueAtTime(160, now + 2.4);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.001, now + 0.03);
      g.gain.linearRampToValueAtTime(0.24 / (1 + idx * 0.55), now + 0.07);
      g.gain.exponentialRampToValueAtTime(0.0007, now + 2.55);
      osc.connect(lp);
      lp.connect(g);
      g.connect(this.getMasterOut(ctx));
      osc.start(now + 0.03);
      osc.stop(now + 2.6);
    });
  }

  public playSkyRiftTear() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    if (this.noiseBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(340, now);
      bp.frequency.exponentialRampToValueAtTime(2900, now + 0.35);
      bp.frequency.exponentialRampToValueAtTime(420, now + 0.95);
      bp.Q.value = 1.8;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.26, now + 0.12);
      g.gain.exponentialRampToValueAtTime(0.001, now + 1.0);
      src.connect(bp);
      bp.connect(g);
      g.connect(this.getMasterOut(ctx));
      src.start(now);
      src.stop(now + 1.05);
    }
    [165, 330, 622].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 0 ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(f, now);
      osc.frequency.exponentialRampToValueAtTime(f * 1.38, now + 0.4);
      osc.frequency.exponentialRampToValueAtTime(f * 0.72, now + 0.95);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.14 / (1 + idx * 0.4), now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.98);
      osc.connect(g);
      g.connect(this.getMasterOut(ctx));
      osc.start(now);
      osc.stop(now + 1.0);
    });
  }

  public playHeavyLandingImpact() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const sub = ctx.createOscillator();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(138, now);
    sub.frequency.exponentialRampToValueAtTime(32, now + 0.42);
    const sg = ctx.createGain();
    sg.gain.setValueAtTime(0.36, now);
    sg.gain.exponentialRampToValueAtTime(0.001, now + 0.46);
    sub.connect(sg);
    sg.connect(this.getMasterOut(ctx));
    sub.start(now);
    sub.stop(now + 0.5);

    if (this.noiseBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(1100, now);
      lp.frequency.exponentialRampToValueAtTime(160, now + 0.36);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.28, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
      src.connect(lp);
      lp.connect(g);
      g.connect(this.getMasterOut(ctx));
      src.start(now);
      src.stop(now + 0.4);
    }
  }

  public playAnvilForge() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    // Resonant blacksmith hammer-on-anvil ring
    [760, 1525, 2410, 3680].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(f, now);
      osc.frequency.exponentialRampToValueAtTime(f * 0.992, now + 0.9);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.18 / (1 + idx * 0.55), now);
      g.gain.exponentialRampToValueAtTime(0.0008, now + 0.95);
      osc.connect(g);
      g.connect(this.getMasterOut(ctx));
      osc.start(now);
      osc.stop(now + 1.0);
    });
  }

  public playBossMockingLaugh() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    // Cold, echoing baritone mocking laugh ("Ha... ha... ha...") with dark cavern resonance
    const syllables = [
      { t: 0.0, f0: 158, f1: 122, dur: 0.24, vol: 0.19 },
      { t: 0.34, f0: 146, f1: 110, dur: 0.26, vol: 0.17 },
      { t: 0.72, f0: 134, f1: 96, dur: 0.34, vol: 0.16 },
      { t: 1.15, f0: 120, f1: 84, dur: 0.44, vol: 0.13 },
    ];
    for (const s of syllables) {
      const t0 = now + s.t;
      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(s.f0, t0);
      osc.frequency.exponentialRampToValueAtTime(s.f1, t0 + s.dur);
      const formant = ctx.createBiquadFilter();
      formant.type = 'bandpass';
      formant.frequency.setValueAtTime(620, t0);
      formant.frequency.linearRampToValueAtTime(420, t0 + s.dur);
      formant.Q.value = 3.2;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.001, t0);
      g.gain.linearRampToValueAtTime(s.vol, t0 + 0.045);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + s.dur + 0.18);
      osc.connect(formant);
      formant.connect(g);
      g.connect(this.getMasterOut(ctx));
      osc.start(t0);
      osc.stop(t0 + s.dur + 0.22);
    }
  }

  public playTsunamiRoar() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const sub = ctx.createOscillator();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(92, now);
    sub.frequency.exponentialRampToValueAtTime(36, now + 0.85);
    const sg = ctx.createGain();
    sg.gain.setValueAtTime(0.001, now);
    sg.gain.linearRampToValueAtTime(0.28, now + 0.12);
    sg.gain.exponentialRampToValueAtTime(0.001, now + 0.9);
    sub.connect(sg);
    sg.connect(this.getMasterOut(ctx));
    sub.start(now);
    sub.stop(now + 0.95);

    if (this.noiseBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(340, now);
      bp.frequency.exponentialRampToValueAtTime(1150, now + 0.35);
      bp.frequency.exponentialRampToValueAtTime(240, now + 0.95);
      bp.Q.value = 1.1;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.24, now + 0.16);
      g.gain.exponentialRampToValueAtTime(0.001, now + 1.0);
      src.connect(bp);
      bp.connect(g);
      g.connect(this.getMasterOut(ctx));
      src.start(now);
      src.stop(now + 1.05);
    }
  }

  public playLithophoneNote(noteIndex: number, gainScale = 1.0) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    // 10-bar ancient Vietnamese stone lithophone pentatonic scale (D3 -> A5)
    const scale = [146.83, 196.0, 220.0, 293.66, 349.23, 392.0, 440.0, 523.25, 587.33, 880.0];
    const freq = scale[Math.max(0, Math.min(scale.length - 1, Math.floor(noteIndex)))];
    const g = ctx.createGain();
    g.gain.value = 1.0;
    g.connect(this.getMasterOut(ctx));
    this.triggerDanDa(g, freq, now, 0.22 * gainScale, noteIndex <= 1 ? 1.9 : 1.25);
  }

  public playLithophoneUnseal() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const g = ctx.createGain();
    g.gain.value = 1.0;
    g.connect(this.getMasterOut(ctx));
    const chord = [293.66, 349.23, 440.0, 523.25, 587.33, 880.0];
    chord.forEach((f, idx) => {
      this.triggerDanDa(g, f, now + idx * 0.11, 0.17, 2.2);
    });
    this.triggerChiengDong(g, 146.83, now + 0.22, 0.14, 3.2);
  }

  public playAcousticCounterChime() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const g = ctx.createGain();
    g.gain.value = 1.0;
    g.connect(this.getMasterOut(ctx));
    this.triggerDanDa(g, 587.33, now, 0.24, 1.4);
    this.triggerDanDa(g, 880.0, now + 0.04, 0.2, 1.5);
    this.triggerChiengDong(g, 293.66, now, 0.16, 1.8);
  }

  public playBronzeBellChime() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const master = this.getMasterOut(ctx);

    // Deep cracked bronze temple bell: fundamental + slightly detuned inharmonic partials
    const partials: Array<{ freq: number; gain: number; decay: number }> = [
      { freq: 146.83, gain: 0.28, decay: 3.4 },
      { freq: 293.66, gain: 0.17, decay: 2.6 },
      { freq: 418.2, gain: 0.12, decay: 1.9 },
      { freq: 651.5, gain: 0.08, decay: 1.3 },
      { freq: 988.4, gain: 0.05, decay: 0.75 },
    ];
    for (const p of partials) {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(p.freq, now);
      osc.frequency.exponentialRampToValueAtTime(p.freq * 0.992, now + p.decay);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(p.gain, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + p.decay);
      osc.connect(gain);
      gain.connect(master);
      osc.start(now);
      osc.stop(now + p.decay + 0.05);
    }

    // Metallic strike transient
    const g = ctx.createGain();
    g.gain.value = 1.0;
    g.connect(master);
    this.triggerChiengDong(g, 196.0, now, 0.22, 3.0);
  }
}
