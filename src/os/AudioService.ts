class AudioService {
  private audioContext: AudioContext | null = null;
  private enabled: boolean = false;

  constructor() {
    // AudioContext will be initialized on first user interaction to comply with browser autoplay policies.
  }

  public init() {
    if (!this.audioContext) {
      try {
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        this.audioContext = new AudioContextClass();
        this.enabled = true;
      } catch (e) {
        console.warn('Web Audio API not supported', e);
      }
    }
  }

  public toggle(enable: boolean) {
    this.enabled = enable;
    if (enable && !this.audioContext) {
      this.init();
    }
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public playStartup() {
    if (!this.enabled || !this.audioContext) return;
    const ctx = this.audioContext;
    const t = ctx.currentTime;
    
    // Play a synthetic Windows 98-like startup chord (Tada)
    this.playTone(ctx, 523.25, 'sine', t, 0.4); // C5
    this.playTone(ctx, 659.25, 'sine', t, 0.4); // E5
    this.playTone(ctx, 783.99, 'sine', t, 0.4); // G5
    
    setTimeout(() => {
      this.playTone(ctx, 1046.50, 'sine', ctx.currentTime, 1.5); // C6
    }, 400);
  }

  public playClick() {
    if (!this.enabled || !this.audioContext) return;
    // Short high pitched click
    const ctx = this.audioContext;
    this.playTone(ctx, 1200, 'square', ctx.currentTime, 0.05, 0.1);
  }

  public playError() {
    if (!this.enabled || !this.audioContext) return;
    // Harsh dissonant beep
    const ctx = this.audioContext;
    this.playTone(ctx, 150, 'sawtooth', ctx.currentTime, 0.3, 0.5);
    this.playTone(ctx, 160, 'sawtooth', ctx.currentTime, 0.3, 0.5);
  }

  private playTone(ctx: AudioContext, freq: number, type: OscillatorType, time: number, duration: number, volume: number = 0.2) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = type;
    osc.frequency.setValueAtTime(freq, time);
    
    gain.gain.setValueAtTime(volume, time);
    gain.gain.exponentialRampToValueAtTime(0.01, time + duration);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start(time);
    osc.stop(time + duration);
  }
}

export const osAudio = new AudioService();
