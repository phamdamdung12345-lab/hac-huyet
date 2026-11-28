// Procedural Web Audio API synthesizer for Soulslike combat & underworld ambience

export type BgmMode = 'none' | 'ambient' | 'boss' | 'boss_phase2';

export class SoundEngine {
  private ctx: AudioContext | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  public muted = false;
  public bgmMuted = false;
  public bgmVolume = 0.7;

  // Procedural BGM graph nodes & timers
  private bgmInitialized = false;
  private bgmMode: BgmMode = 'none';
  private bgmMasterGain: GainNode | null = null;
  private ambientGain: GainNode | null = null;
  private bossGain: GainNode | null = null;
  private bgmOscillators: AudioScheduledSourceNode[] = [];
  private ambientPluckTimer: number | null = null;
  private bossStepTimer: number | null = null;
  private bossStepIndex = 0;

  private ensureContext(allowWhenMuted = false): AudioContext | null {
    if (this.muted && !allowWhenMuted) return null;
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      try {
        this.ctx = new AudioCtx();
      } catch {
        return null;
      }
    }
    if (this.ctx.state === 'suspended') {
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

  public unlock() {
    const ctx = this.ensureContext(true);
    if (ctx && !this.bgmInitialized) {
      this.initBgmGraph(ctx);
      if (this.bgmMode !== 'none') {
        this.applyBgmTargetGains(0.8);
      }
    }
  }

  public setMuted(muted: boolean) {
    this.muted = muted;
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
    this.bgmMasterGain.gain.setValueAtTime(this.bgmMasterGain.gain.value, now);
    this.bgmMasterGain.gain.linearRampToValueAtTime(effective, now + 0.12);
  }

  private initBgmGraph(ctx: AudioContext) {
    if (this.bgmInitialized) return;
    this.bgmInitialized = true;

    const master = ctx.createGain();
    master.gain.value = this.muted || this.bgmMuted ? 0 : this.bgmVolume;
    master.connect(ctx.destination);
    this.bgmMasterGain = master;

    // 1. UNDERWORLD AMBIENT BUS (Haunting D-minor drone pads + cavern wind + sparse đàn tranh/guqin plucks)
    const ambGain = ctx.createGain();
    ambGain.gain.value = 0.0001;
    ambGain.connect(master);
    this.ambientGain = ambGain;

    const droneFilter = ctx.createBiquadFilter();
    droneFilter.type = 'lowpass';
    droneFilter.frequency.value = 340;
    droneFilter.Q.value = 1.8;
    droneFilter.connect(ambGain);

    // Slow LFO modulating drone warmth
    const lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = 0.09;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 140;
    lfo.connect(lfoGain);
    lfoGain.connect(droneFilter.frequency);
    lfo.start();
    this.bgmOscillators.push(lfo);

    // D-minor underworld chordal drone: D2 (73.42), A2 (110.0), D3 (146.83), F3 (174.61)
    const droneSpec: Array<{ freq: number; type: OscillatorType; gain: number; detune: number }> = [
      { freq: 73.42, type: 'sine', gain: 0.16, detune: -4 },
      { freq: 73.42, type: 'triangle', gain: 0.06, detune: 5 },
      { freq: 110.0, type: 'sine', gain: 0.085, detune: 3 },
      { freq: 146.83, type: 'triangle', gain: 0.045, detune: -6 },
      { freq: 174.61, type: 'sine', gain: 0.032, detune: 4 },
    ];
    for (const d of droneSpec) {
      const osc = ctx.createOscillator();
      osc.type = d.type;
      osc.frequency.value = d.freq;
      osc.detune.value = d.detune;
      const g = ctx.createGain();
      g.gain.value = d.gain;
      osc.connect(g);
      g.connect(droneFilter);
      osc.start();
      this.bgmOscillators.push(osc);
    }

    // Subtle Underworld Wind / Abyssal Rumble texture
    if (this.noiseBuffer) {
      const windSrc = ctx.createBufferSource();
      windSrc.buffer = this.noiseBuffer;
      windSrc.loop = true;
      const windBp = ctx.createBiquadFilter();
      windBp.type = 'bandpass';
      windBp.frequency.value = 210;
      windBp.Q.value = 2.6;
      const windLfo = ctx.createOscillator();
      windLfo.type = 'sine';
      windLfo.frequency.value = 0.065;
      const windLfoGain = ctx.createGain();
      windLfoGain.gain.value = 95;
      windLfo.connect(windLfoGain);
      windLfoGain.connect(windBp.frequency);
      windLfo.start();
      const windGain = ctx.createGain();
      windGain.gain.value = 0.055;
      windSrc.connect(windBp);
      windBp.connect(windGain);
      windGain.connect(ambGain);
      windSrc.start();
      this.bgmOscillators.push(windSrc, windLfo);
    }

    // 2. MẠNH BÀ BOSS THEME BUS (135 BPM war-drums + driving bass + dissonant string/flute stabs)
    const bossBus = ctx.createGain();
    bossBus.gain.value = 0.0001;
    bossBus.connect(master);
    this.bossGain = bossBus;

    this.startBgmSchedulers();
  }

  public setBgmMode(mode: BgmMode) {
    if (this.bgmMode === mode) return;
    this.bgmMode = mode;
    if (!this.bgmInitialized) {
      if (this.ctx) {
        this.initBgmGraph(this.ctx);
      } else {
        return;
      }
    }
    const fadeSec = mode === 'boss' || mode === 'boss_phase2' ? 1.1 : 1.6;
    this.applyBgmTargetGains(fadeSec);
  }

  private applyBgmTargetGains(fadeSec: number) {
    if (!this.ctx || !this.ambientGain || !this.bossGain) return;
    const now = this.ctx.currentTime;
    const ambTarget = this.bgmMode === 'ambient' ? 0.85 : 0.0001;
    const bossTarget =
      this.bgmMode === 'boss' ? 0.88 : this.bgmMode === 'boss_phase2' ? 1.0 : 0.0001;

    this.ambientGain.gain.cancelScheduledValues(now);
    this.ambientGain.gain.setValueAtTime(Math.max(0.0001, this.ambientGain.gain.value), now);
    this.ambientGain.gain.linearRampToValueAtTime(ambTarget, now + fadeSec);

    this.bossGain.gain.cancelScheduledValues(now);
    this.bossGain.gain.setValueAtTime(Math.max(0.0001, this.bossGain.gain.value), now);
    this.bossGain.gain.linearRampToValueAtTime(bossTarget, now + fadeSec);
  }

  private startBgmSchedulers() {
    if (typeof window === 'undefined') return;

    // Sparse eerie D-minor pentatonic Đàn Tranh / Guqin plucks (~every 1.65s)
    const pentatonicNotes = [293.66, 349.23, 392.0, 440.0, 466.16, 523.25, 587.33, 698.46];
    let pluckCounter = 0;
    if (this.ambientPluckTimer !== null) window.clearInterval(this.ambientPluckTimer);
    this.ambientPluckTimer = window.setInterval(() => {
      if (!this.ctx || !this.ambientGain || this.bgmMode !== 'ambient') return;
      if (this.muted || this.bgmMuted || this.ctx.state !== 'running') return;
      // Sparse haunting phrasing (~62% trigger chance)
      if (Math.random() > 0.62) return;
      const now = this.ctx.currentTime;
      const idx = (pluckCounter * 3 + Math.floor(Math.random() * 3)) % pentatonicNotes.length;
      pluckCounter++;
      const freq = pentatonicNotes[idx];
      this.triggerGuqinPluck(freq, now, 0.095);
      // Soft ghostly fifth/octave echo
      if (Math.random() < 0.48) {
        this.triggerGuqinPluck(freq * (Math.random() > 0.5 ? 0.5 : 1.0), now + 0.42, 0.042);
      }
    }, 1650);

    // 135 BPM Mạnh Bà Boss Sequencer (16th-note = 60 / 135 / 4 = 111.11ms)
    const bassLine = [
      73.42, 73.42, 0, 73.42, 87.31, 0, 82.41, 73.42,
      73.42, 0, 65.41, 73.42, 58.27, 0, 55.0, 65.41,
    ];
    const stringStabsP1 = [440.0, 0, 0, 466.16, 0, 0, 587.33, 0, 523.25, 0, 466.16, 0, 440.0, 0, 329.63, 0];
    const stringStabsP2 = [587.33, 622.25, 0, 587.33, 698.46, 0, 622.25, 587.33, 880.0, 0, 830.61, 698.46, 622.25, 587.33, 466.16, 440.0];

    if (this.bossStepTimer !== null) window.clearInterval(this.bossStepTimer);
    this.bossStepTimer = window.setInterval(() => {
      if (!this.ctx || !this.bossGain) return;
      if (this.bgmMode !== 'boss' && this.bgmMode !== 'boss_phase2') return;
      if (this.muted || this.bgmMuted || this.ctx.state !== 'running') return;

      const phase2 = this.bgmMode === 'boss_phase2';
      const step = this.bossStepIndex % 16;
      this.bossStepIndex++;
      const now = this.ctx.currentTime;

      // 1. War-drum percussion (Taiko kick on strong beats + urgent tom syncopation; frantic rolls in Phase 2)
      if (step === 0 || step === 4 || step === 8 || step === 10 || step === 12 || (phase2 && step % 2 === 0)) {
        this.triggerWarDrum(now, step === 0 || step === 8 ? 1.0 : 0.68, step === 0 ? 58 : 74);
      }
      if (step === 2 || step === 6 || step === 14 || (phase2 && (step === 3 || step === 11 || step === 15))) {
        this.triggerWarRim(now, phase2 ? 0.14 : 0.09);
      }

      // 2. Driving Boss Bassline (135 BPM ostinato)
      const bassFreq = bassLine[step];
      if (bassFreq > 0) {
        this.triggerBossBass(bassFreq * (phase2 && step >= 12 ? 1.059 : 1), now, phase2 ? 0.16 : 0.125);
      }

      // 3. Sharp Dissonant Traditional String / Flute Stabs (Đàn Nhị / Sáo Trúc)
      const stabFreq = (phase2 ? stringStabsP2 : stringStabsP1)[step];
      if (stabFreq > 0) {
        this.triggerDissonantStab(stabFreq, now, phase2 ? 0.11 : 0.08, phase2);
      }
    }, 111);
  }

  private triggerGuqinPluck(freq: number, startTime: number, peakGain: number) {
    if (!this.ctx || !this.ambientGain) return;
    const osc = this.ctx.createOscillator();
    osc.type = 'triangle';
    // Expressive traditional pitch slide up into the note
    osc.frequency.setValueAtTime(freq * 0.975, startTime);
    osc.frequency.exponentialRampToValueAtTime(freq, startTime + 0.06);

    const overtone = this.ctx.createOscillator();
    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(freq * 2, startTime);

    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(1950, startTime);
    lp.frequency.exponentialRampToValueAtTime(420, startTime + 1.45);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.0008, startTime);
    gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.014);
    gain.gain.exponentialRampToValueAtTime(0.0008, startTime + 1.75);

    const otGain = this.ctx.createGain();
    otGain.gain.value = 0.22;

    osc.connect(lp);
    overtone.connect(otGain);
    otGain.connect(lp);
    lp.connect(gain);
    gain.connect(this.ambientGain);

    osc.start(startTime);
    overtone.start(startTime);
    osc.stop(startTime + 1.8);
    overtone.stop(startTime + 1.8);
  }

  private triggerWarDrum(startTime: number, accent: number, baseFreq: number) {
    if (!this.ctx || !this.bossGain) return;
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(baseFreq * 2.1, startTime);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.65, startTime + 0.14);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.28 * accent, startTime);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.19);

    osc.connect(gain);
    gain.connect(this.bossGain);
    osc.start(startTime);
    osc.stop(startTime + 0.21);
  }

  private triggerWarRim(startTime: number, peak: number) {
    if (!this.ctx || !this.bossGain || !this.noiseBuffer) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 1350;
    bp.Q.value = 2.8;
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(peak, startTime);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.065);
    src.connect(bp);
    bp.connect(gain);
    gain.connect(this.bossGain);
    src.start(startTime);
    src.stop(startTime + 0.08);
  }

  private triggerBossBass(freq: number, startTime: number, peak: number) {
    if (!this.ctx || !this.bossGain) return;
    const osc = this.ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, startTime);
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(420, startTime);
    lp.frequency.exponentialRampToValueAtTime(160, startTime + 0.1);
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(peak, startTime);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.105);
    osc.connect(lp);
    lp.connect(gain);
    gain.connect(this.bossGain);
    osc.start(startTime);
    osc.stop(startTime + 0.115);
  }

  private triggerDissonantStab(freq: number, startTime: number, peak: number, harsh: boolean) {
    if (!this.ctx || !this.bossGain) return;
    const osc = this.ctx.createOscillator();
    osc.type = harsh ? 'sawtooth' : 'triangle';
    osc.frequency.setValueAtTime(freq * 0.99, startTime);
    osc.frequency.linearRampToValueAtTime(freq, startTime + 0.03);

    // Slight dissonant semitone/detuned companion for eerie tension
    const osc2 = this.ctx.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * (harsh ? 1.05946 : 1.008), startTime);

    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = freq * 1.3;
    bp.Q.value = harsh ? 2.4 : 3.2;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.linearRampToValueAtTime(peak, startTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0008, startTime + (harsh ? 0.19 : 0.24));

    osc.connect(bp);
    osc2.connect(bp);
    bp.connect(gain);
    gain.connect(this.bossGain);

    osc.start(startTime);
    osc2.start(startTime);
    osc.stop(startTime + 0.26);
    osc2.stop(startTime + 0.26);
  }

  public destroy() {
    if (this.ambientPluckTimer !== null) {
      window.clearInterval(this.ambientPluckTimer);
      this.ambientPluckTimer = null;
    }
    if (this.bossStepTimer !== null) {
      window.clearInterval(this.bossStepTimer);
      this.bossStepTimer = null;
    }
    for (const node of this.bgmOscillators) {
      try {
        node.stop();
        node.disconnect();
      } catch {
        // ignore already stopped nodes
      }
    }
    this.bgmOscillators = [];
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
    gain.connect(ctx.destination);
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
      gain.gain.setValueAtTime(peak, now);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);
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
      ng.gain.setValueAtTime(perfect ? 0.22 : 0.12, now);
      ng.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      n.connect(hp);
      hp.connect(ng);
      ng.connect(ctx.destination);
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
    gain.gain.setValueAtTime(heavy ? 0.26 : 0.16, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + (heavy ? 0.2 : 0.11));

    osc.connect(gain);
    gain.connect(ctx.destination);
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
    gSub.gain.setValueAtTime(0.28, now);
    gSub.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
    sub.connect(gSub);
    gSub.connect(ctx.destination);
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
      ng.gain.setValueAtTime(0.28, now);
      ng.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      crack.connect(bp);
      bp.connect(ng);
      ng.connect(ctx.destination);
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
    gain.connect(ctx.destination);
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
    cg.connect(ctx.destination);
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
    gain.connect(ctx.destination);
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
    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

    sub.connect(gain);
    gain.connect(ctx.destination);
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
      ng.gain.setValueAtTime(0.26, now);
      ng.gain.exponentialRampToValueAtTime(0.001, now + 0.27);
      src.connect(lp);
      lp.connect(ng);
      ng.connect(ctx.destination);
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
    gain.connect(ctx.destination);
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
    gain.connect(ctx.destination);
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
    gain.connect(ctx.destination);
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
      ng.connect(ctx.destination);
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
    gain.connect(ctx.destination);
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
      gain.connect(ctx.destination);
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
      gain.connect(ctx.destination);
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
    gain.connect(ctx.destination);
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
      gain.connect(ctx.destination);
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
    gain.gain.setValueAtTime(0.24, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    osc.connect(gain);
    gain.connect(ctx.destination);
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
      gain.connect(ctx.destination);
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
      gain.connect(ctx.destination);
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
    gain.connect(ctx.destination);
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
    gain.connect(ctx.destination);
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
    gain.connect(ctx.destination);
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
      gain.connect(ctx.destination);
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
    gain.connect(ctx.destination);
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
    gain.connect(ctx.destination);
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
    gain.connect(ctx.destination);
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
      gain.connect(ctx.destination);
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
      gain.connect(ctx.destination);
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
      gain.connect(ctx.destination);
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
    subGain.connect(ctx.destination);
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
      gain.connect(ctx.destination);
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
      gain.connect(ctx.destination);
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
      g.connect(ctx.destination);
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
      g.connect(ctx.destination);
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
      g.connect(ctx.destination);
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
    sg.connect(ctx.destination);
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
      g.connect(ctx.destination);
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
      g.gain.setValueAtTime(isParry ? 0.42 : 0.32, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + (isParry ? 0.38 : 0.24));
      src.connect(bp);
      bp.connect(g);
      g.connect(ctx.destination);
      src.start(now);
      src.stop(now + 0.4);
    }

    // 2. Heavy musket barrel punch sub-boom
    const sub = ctx.createOscillator();
    sub.type = 'sawtooth';
    sub.frequency.setValueAtTime(isParry ? 210 : 175, now);
    sub.frequency.exponentialRampToValueAtTime(34, now + 0.22);
    const sg = ctx.createGain();
    sg.gain.setValueAtTime(isParry ? 0.34 : 0.24, now);
    sg.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
    sub.connect(sg);
    sg.connect(ctx.destination);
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
      ng.connect(ctx.destination);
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
      g.connect(ctx.destination);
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
    g.connect(ctx.destination);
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
    g.connect(ctx.destination);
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
    g.connect(ctx.destination);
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
      ng.connect(ctx.destination);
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
      g.connect(ctx.destination);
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
      g.connect(ctx.destination);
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
      g.connect(ctx.destination);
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
      g.connect(ctx.destination);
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
    sg.connect(ctx.destination);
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
      g.connect(ctx.destination);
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
      g.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 1.0);
    });
  }
}
