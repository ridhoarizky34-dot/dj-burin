export class MixAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private schedulerId: number | null = null;
  private step = 0;
  private mode: 'berlin' | 'ibiza' = 'berlin';
  private bpm = 134;
  private progressRatio = 0;
  private volume = 0.45;
  private isMuted = false;

  public start(
    mode: 'berlin' | 'ibiza',
    bpm: number,
    initialProgressRatio: number,
  ): void {
    this.stop();

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;

    if (!AudioCtx) return;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    this.mode = mode;
    this.bpm = bpm;
    this.progressRatio = initialProgressRatio;
    this.step = 0;

    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(
      this.isMuted ? 0 : this.volume,
      this.ctx.currentTime,
    );
    this.masterGain.connect(this.ctx.destination);

    const stepMs = ((60 / this.bpm) / 4) * 1000;
    this.triggerStep();
    this.schedulerId = window.setInterval(() => {
      this.triggerStep();
    }, stepMs);
  }

  public setProgressRatio(ratio: number): void {
    this.progressRatio = Math.max(0, Math.min(1, ratio));
  }

  public setMuted(muted: boolean): void {
    this.isMuted = muted;
    if (this.ctx && this.masterGain) {
      this.masterGain.gain.setTargetAtTime(
        muted ? 0 : this.volume,
        this.ctx.currentTime,
        0.04,
      );
    }
  }

  public stop(): void {
    if (this.schedulerId !== null) {
      window.clearInterval(this.schedulerId);
      this.schedulerId = null;
    }
    if (this.masterGain && this.ctx) {
      try {
        this.masterGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.03);
      } catch {
        // Ignore teardown race
      }
      this.masterGain = null;
    }
  }

  public dispose(): void {
    this.stop();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }

  private triggerStep(): void {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const step16 = this.step % 16;

    // 4-on-the-floor warehouse kick
    if (step16 % 4 === 0) {
      this.playKick(now);
    }

    // Off-beat crisp hi-hat
    if (step16 % 4 === 2) {
      this.playHat(now, 0.07);
    } else if (step16 % 2 === 1) {
      this.playHat(now, 0.025);
    }

    // Driving sub / modular arpeggio line modulated by timeline progress
    if (this.mode === 'berlin') {
      const berlinNotes = [55, 55, 65.41, 55, 73.42, 55, 61.74, 55];
      if (step16 % 2 === 1 || step16 === 0) {
        const freq = berlinNotes[step16 % berlinNotes.length];
        const cutoff = 320 + this.progressRatio * 1400;
        this.playSynthVoice(now, freq, 'sawtooth', cutoff, 0.14, 0.11);
      }
    } else {
      const ibizaNotes = [110, 130.81, 164.81, 196, 164.81, 146.83, 130.81, 164.81];
      const freq = ibizaNotes[step16 % ibizaNotes.length];
      const cutoff = 420 + this.progressRatio * 1600;
      this.playSynthVoice(now, freq, 'triangle', cutoff, 0.18, 0.1);
    }

    this.step += 1;
  }

  private playKick(time: number): void {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(this.mode === 'berlin' ? 115 : 98, time);
    osc.frequency.exponentialRampToValueAtTime(40, time + 0.11);

    gain.gain.setValueAtTime(0.55, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.22);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(time);
    osc.stop(time + 0.23);
  }

  private playHat(time: number, level: number): void {
    if (!this.ctx || !this.masterGain) return;
    const bufferSize = Math.floor(this.ctx.sampleRate * 0.045);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(7500, time);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(level, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.045);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    noise.start(time);
  }

  private playSynthVoice(
    time: number,
    freq: number,
    type: OscillatorType,
    cutoff: number,
    duration: number,
    level: number,
  ): void {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, time);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(cutoff, time);
    filter.Q.setValueAtTime(4.5, time);

    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(level, time + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, time + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    osc.start(time);
    osc.stop(time + duration + 0.02);
  }
}
