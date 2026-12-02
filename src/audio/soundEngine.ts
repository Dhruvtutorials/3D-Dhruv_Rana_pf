class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private padGain: GainNode | null = null;
  private engineOsc: OscillatorNode | null = null;
  private engineGain: GainNode | null = null;
  private windNoiseGain: GainNode | null = null;
  private isEnabled = false;
  private initialized = false;

  public init() {
    if (this.initialized) return;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0;
    this.masterGain.connect(this.ctx.destination);

    // Warm sunset chord pad (Fmaj7 / Am9 airy timbre)
    this.padGain = this.ctx.createGain();
    this.padGain.gain.value = 0.08;
    const padFilter = this.ctx.createBiquadFilter();
    padFilter.type = 'lowpass';
    padFilter.frequency.value = 620;
    this.padGain.connect(padFilter);
    padFilter.connect(this.masterGain);

    const freqs = [174.61, 220.0, 261.63, 329.63];
    freqs.forEach((f, idx) => {
      if (!this.ctx || !this.padGain) return;
      const osc = this.ctx.createOscillator();
      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.value = f;
      osc.detune.value = (idx - 1.5) * 4;
      const g = this.ctx.createGain();
      g.gain.value = 0.22;
      osc.connect(g);
      g.connect(this.padGain);
      osc.start();
    });

    // Subtle Vespa scooter purr oscillator
    this.engineOsc = this.ctx.createOscillator();
    this.engineOsc.type = 'sawtooth';
    this.engineOsc.frequency.value = 54;
    const engineFilter = this.ctx.createBiquadFilter();
    engineFilter.type = 'lowpass';
    engineFilter.frequency.value = 180;
    this.engineGain = this.ctx.createGain();
    this.engineGain.gain.value = 0;
    this.engineOsc.connect(engineFilter);
    engineFilter.connect(this.engineGain);
    this.engineGain.connect(this.masterGain);
    this.engineOsc.start();

    // Soft wind noise buffer for skydiving / cloud flight
    const bufferSize = this.ctx.sampleRate * 2;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const whiteNoise = this.ctx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    whiteNoise.loop = true;
    const windFilter = this.ctx.createBiquadFilter();
    windFilter.type = 'bandpass';
    windFilter.frequency.value = 480;
    windFilter.Q.value = 0.9;
    this.windNoiseGain = this.ctx.createGain();
    this.windNoiseGain.gain.value = 0;
    whiteNoise.connect(windFilter);
    windFilter.connect(this.windNoiseGain);
    this.windNoiseGain.connect(this.masterGain);
    whiteNoise.start();

    this.initialized = true;
  }

  public setEnabled(enabled: boolean) {
    this.isEnabled = enabled;
    if (enabled && !this.initialized) {
      this.init();
    }
    if (!this.ctx || !this.masterGain) return;
    if (enabled && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.linearRampToValueAtTime(enabled ? 0.45 : 0, now + 0.35);
  }

  public updateMotion(progress: number, velocity: number) {
    if (!this.isEnabled || !this.ctx || !this.engineGain || !this.engineOsc || !this.windNoiseGain) return;
    const now = this.ctx.currentTime;
    const speed = Math.min(1, Math.abs(velocity) * 140);

    // Scooter active between 0.28 and 0.57
    const onScooter = progress > 0.27 && progress < 0.58 ? 1 : 0;
    const targetEngineVol = onScooter * (0.015 + speed * 0.055);
    const targetEngineFreq = 52 + speed * 58;
    this.engineGain.gain.setTargetAtTime(targetEngineVol, now, 0.08);
    this.engineOsc.frequency.setTargetAtTime(targetEngineFreq, now, 0.08);

    // Skydiving / clouds wind between 0.62 and 0.89
    const inSky = progress > 0.6 && progress < 0.89 ? 1 : 0;
    const skydiveBoost = progress > 0.77 && progress < 0.88 ? 1.8 : 0.7;
    const targetWindVol = inSky * (0.012 + speed * 0.06) * skydiveBoost;
    this.windNoiseGain.gain.setTargetAtTime(targetWindVol, now, 0.1);
  }

  public playClick() {
    if (!this.isEnabled) return;
    if (!this.initialized) this.init();
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(620, now);
    osc.frequency.exponentialRampToValueAtTime(340, now + 0.07);
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.09);
  }
}

export const soundEngine = new SoundEngine();
