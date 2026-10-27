// Web Audio API Synthesizer for PyQuest
// 100% offline, zero external sound files required!
import { speechService } from "./speechService";

class SoundEffectsManager {
  private ctx: AudioContext | null = null;
  private muted: boolean = false;

  constructor() {
    // Read mute preference from localStorage
    const saved = localStorage.getItem("pyquest_sound_muted");
    this.muted = saved === "true";
  }

  private initCtx() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public toggleMute(): boolean {
    this.muted = !this.muted;
    localStorage.setItem("pyquest_sound_muted", String(this.muted));
    if (!this.muted) {
      this.playClick();
    }
    return this.muted;
  }

  // Soft bubble pop on button click
  public playClick() {
    if (this.muted) return;
    try {
      this.initCtx();
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(400, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(800, this.ctx.currentTime + 0.08);
      gain.gain.setValueAtTime(0.12, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.08);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.08);
    } catch {
      // Audio not permitted or supported
    }
  }

  // Cheerful chime on correct answer / passing code
  public playSuccess() {
    if (this.muted) return;
    try {
      this.initCtx();
      if (!this.ctx) return;
      const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
      notes.forEach((freq, idx) => {
        const osc = this.ctx!.createOscillator();
        const gain = this.ctx!.createGain();
        const start = this.ctx!.currentTime + idx * 0.09;
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.15, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.25);
        osc.connect(gain);
        gain.connect(this.ctx!.destination);
        osc.start(start);
        osc.stop(start + 0.25);
      });
    } catch {
      // ignore
    }
  }

  // Gentle bouncy boing on mistake (never discouraging)
  public playMistake() {
    if (this.muted) return;
    try {
      this.initCtx();
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(320, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(180, this.ctx.currentTime + 0.2);
      gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.22);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.22);
    } catch {
      // ignore
    }
  }

  // Sparkly chime for opening a hint
  public playHint() {
    if (this.muted) return;
    try {
      this.initCtx();
      if (!this.ctx) return;
      const notes = [659.25, 880.0, 1174.66]; // E5, A5, D6
      notes.forEach((freq, idx) => {
        const osc = this.ctx!.createOscillator();
        const gain = this.ctx!.createGain();
        const start = this.ctx!.currentTime + idx * 0.07;
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.12, start);
        gain.gain.exponentialRampToValueAtTime(0.005, start + 0.2);
        osc.connect(gain);
        gain.connect(this.ctx!.destination);
        osc.start(start);
        osc.stop(start + 0.2);
      });
    } catch {
      // ignore
    }
  }

  // Victorious fanfare for passing level or test
  public playFanfare() {
    if (this.muted) return;
    try {
      this.initCtx();
      if (!this.ctx) return;
      // C5, G5, C5, E5, G5, C6
      const melody = [
        { f: 523.25, d: 0.12 },
        { f: 659.25, d: 0.12 },
        { f: 783.99, d: 0.12 },
        { f: 1046.5, d: 0.45 },
      ];
      let offset = 0;
      melody.forEach((item) => {
        const osc = this.ctx!.createOscillator();
        const gain = this.ctx!.createGain();
        const start = this.ctx!.currentTime + offset;
        osc.type = "triangle";
        osc.frequency.setValueAtTime(item.f, start);
        gain.gain.setValueAtTime(0.2, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + item.d);
        osc.connect(gain);
        gain.connect(this.ctx!.destination);
        osc.start(start);
        osc.stop(start + item.d);
        offset += item.d * 0.85;
      });
    } catch {
      // ignore
    }
  }

  // Mechanical retro sci-fi transformer sound effect
  public playRobotBeep() {
    if (this.muted) return;
    try {
      this.initCtx();
      if (!this.ctx) return;
      const pitches = [160, 320, 240, 480];
      pitches.forEach((freq, idx) => {
        const osc = this.ctx!.createOscillator();
        const gain = this.ctx!.createGain();
        const start = this.ctx!.currentTime + idx * 0.05;
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.08, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.08);
        osc.connect(gain);
        gain.connect(this.ctx!.destination);
        osc.start(start);
        osc.stop(start + 0.08);
      });
    } catch {
      // ignore
    }
  }

  // High quality instructional speech - delegated to centralized speechService
  public speakInstruction(
    text: string,
    onStart?: () => void,
    onEnd?: () => void
  ) {
    speechService.speak(text, { onStart, onEnd });
  }

  // Backward compatibility alias for prior callers
  public speakTransformerVoice(
    text: string,
    onStart?: () => void,
    onEnd?: () => void
  ) {
    this.speakInstruction(text, onStart, onEnd);
  }

  // Cheer up student with encouraging, patient tutoring message
  public cheerUpDevMitran(studentName: string = "Dev Mitran"): string {
    const cheerLines = [
      `Keep pushing forward, ${studentName}! You are doing fantastic. Take it one line at a time!`,
      `Believe in yourself, ${studentName}! Coding is all about experimenting and learning from mistakes.`,
      `Great focus, ${studentName}! You have the ability to conquer this Python quest. Let's keep building!`,
      `You are making solid progress, ${studentName}! Every lesson makes your programming skills stronger!`,
    ];
    const picked = cheerLines[Math.floor(Math.random() * cheerLines.length)];
    this.speakInstruction(picked);
    return picked;
  }

  public stopSpeaking() {
    speechService.stop();
  }
}

export const soundManager = new SoundEffectsManager();
