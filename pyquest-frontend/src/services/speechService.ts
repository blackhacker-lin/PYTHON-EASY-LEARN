// Centralized Speech Service for PyQuest & Optimus-Py AI Tutor
// Provides natural voice selection, speech synthesis lifecycle, queueing/cancellation,
// volume/speed controls, caption synchronization, and persistent preferences.

export interface SpeechVoiceOption {
  voiceURI: string;
  name: string;
  lang: string;
  isNatural: boolean;
  isDefault: boolean;
}

export interface SpeechState {
  isSpeaking: boolean;
  isPaused: boolean;
  currentText: string;
  narrationEnabled: boolean;
  rate: number;
  pitch: number;
  volume: number;
  captionsEnabled: boolean;
  selectedVoiceURI: string;
  availableVoices: SpeechVoiceOption[];
}

type SpeechListener = (state: SpeechState) => void;

class SpeechService {
  private narrationEnabled: boolean = true;
  private rate: number = 1.0;
  private pitch: number = 1.0;
  private volume: number = 1.0;
  private captionsEnabled: boolean = true;
  private selectedVoiceURI: string = "";
  
  private isSpeaking: boolean = false;
  private isPaused: boolean = false;
  private currentText: string = "";
  private lastSpokenText: string = "";
  private lastSpokenTime: number = 0;
  
  private voices: SpeechSynthesisVoice[] = [];
  private listeners: Set<SpeechListener> = new Set();
  private initialized: boolean = false;

  constructor() {
    this.loadPreferences();
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      this.initVoices();
    }
  }

  private loadPreferences() {
    if (typeof window === "undefined") return;
    try {
      const savedNarration = localStorage.getItem("pyquest_narration_enabled");
      if (savedNarration !== null) {
        this.narrationEnabled = savedNarration === "true";
      }
      
      const savedRate = localStorage.getItem("pyquest_speech_rate");
      if (savedRate) {
        const parsedRate = parseFloat(savedRate);
        if (!isNaN(parsedRate) && parsedRate >= 0.5 && parsedRate <= 2.0) {
          this.rate = parsedRate;
        }
      }

      const savedPitch = localStorage.getItem("pyquest_speech_pitch");
      if (savedPitch) {
        const parsedPitch = parseFloat(savedPitch);
        if (!isNaN(parsedPitch) && parsedPitch >= 0.5 && parsedPitch <= 1.5) {
          this.pitch = parsedPitch;
        }
      }

      const savedVoice = localStorage.getItem("pyquest_speech_voice");
      if (savedVoice) {
        this.selectedVoiceURI = savedVoice;
      }

      const savedCaptions = localStorage.getItem("pyquest_captions_enabled");
      if (savedCaptions !== null) {
        this.captionsEnabled = savedCaptions === "true";
      }
    } catch {
      // localStorage may be disabled
    }
  }

  private initVoices() {
    const updateVoices = () => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
      const raw = window.speechSynthesis.getVoices();
      if (raw && raw.length > 0) {
        this.voices = raw;
        this.initialized = true;

        // Auto-select preferred natural voice if none selected or invalid
        if (!this.selectedVoiceURI || !this.voices.some(v => v.voiceURI === this.selectedVoiceURI)) {
          const best = this.findBestNaturalVoice();
          if (best) {
            this.selectedVoiceURI = best.voiceURI;
          }
        }
        this.notifyListeners();
      }
    };

    updateVoices();
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = updateVoices;
    }
    // Fallback polling for browser engines that delay voice loading
    setTimeout(updateVoices, 300);
    setTimeout(updateVoices, 1000);
  }

  /**
   * Identifies the best natural-sounding voice available in the client browser.
   * Prioritizes modern Neural/Natural voices (Edge/Chrome/Safari/OS) over legacy robotic voices.
   */
  public findBestNaturalVoice(): SpeechSynthesisVoice | undefined {
    if (this.voices.length === 0) return undefined;

    const enVoices = this.voices.filter(v => v.lang.toLowerCase().startsWith("en"));
    if (enVoices.length === 0) return this.voices[0];

    // Priority 1: High quality "Natural" or "Neural" online voices (e.g. Microsoft Jenny/Guy Natural, Google US English)
    const naturalVoice = enVoices.find(v => {
      const name = v.name.toLowerCase();
      return (
        name.includes("natural") ||
        name.includes("neural") ||
        name.includes("online (natural)") ||
        name.includes("multilingual")
      );
    });
    if (naturalVoice) return naturalVoice;

    // Priority 2: Google or Apple modern conversational English voices
    const friendlyVoice = enVoices.find(v => {
      const name = v.name.toLowerCase();
      return (
        name.includes("google us english") ||
        name.includes("samantha") ||
        name.includes("karen") ||
        name.includes("daniel") ||
        name.includes("jenny") ||
        name.includes("aria") ||
        name.includes("guy")
      );
    });
    if (friendlyVoice) return friendlyVoice;

    // Priority 3: Any English default voice
    const defaultEn = enVoices.find(v => v.default);
    if (defaultEn) return defaultEn;

    // Priority 4: First available English voice
    return enVoices[0];
  }

  public getAvailableVoices(): SpeechVoiceOption[] {
    return this.voices
      .filter(v => v.lang.toLowerCase().startsWith("en"))
      .map(v => ({
        voiceURI: v.voiceURI,
        name: v.name,
        lang: v.lang,
        isNatural: v.name.toLowerCase().includes("natural") || v.name.toLowerCase().includes("neural"),
        isDefault: v.default,
      }));
  }

  public getState(): SpeechState {
    return {
      isSpeaking: this.isSpeaking,
      isPaused: this.isPaused,
      currentText: this.currentText,
      narrationEnabled: this.narrationEnabled,
      rate: this.rate,
      pitch: this.pitch,
      volume: this.volume,
      captionsEnabled: this.captionsEnabled,
      selectedVoiceURI: this.selectedVoiceURI,
      availableVoices: this.getAvailableVoices(),
    };
  }

  public subscribe(listener: SpeechListener): () => void {
    this.listeners.add(listener);
    listener(this.getState());
    return () => this.listeners.delete(listener);
  }

  private notifyListeners() {
    const state = this.getState();
    this.listeners.forEach(fn => fn(state));
  }

  /**
   * Main instructional speech function.
   * Cancels prior speech cleanly, validates narration permission, sets natural rate & pitch,
   * updates captions, and handles asynchronous events safely.
   */
  public speak(
    text: string,
    options?: {
      priority?: "normal" | "high";
      onStart?: () => void;
      onEnd?: () => void;
      skipDeduplication?: boolean;
    }
  ) {
    if (!text || !text.trim()) return;
    const cleanText = text.trim();

    // Prevent identical repeated announcements triggered within 3 seconds by React rerenders
    const now = Date.now();
    if (
      !options?.skipDeduplication &&
      cleanText === this.lastSpokenText &&
      now - this.lastSpokenTime < 3000
    ) {
      return;
    }

    this.lastSpokenText = cleanText;
    this.lastSpokenTime = now;
    this.currentText = cleanText;

    // If narration is disabled, we still keep currentText for visible on-screen captions
    if (!this.narrationEnabled || typeof window === "undefined" || !("speechSynthesis" in window)) {
      this.isSpeaking = false;
      this.notifyListeners();
      return;
    }

    try {
      window.speechSynthesis.cancel();
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }

      const utterance = new SpeechSynthesisUtterance(cleanText);
      // Natural speech parameters suitable for educational tutoring:
      // Rate: 0.98 to 1.0 (clear, unhurried, understandable for Grade 8 and beginners)
      // Pitch: 1.0 (natural human timbre, never artificially lowered to 0.55 robotic gravel)
      utterance.rate = this.rate;
      utterance.pitch = this.pitch;
      utterance.volume = this.volume;
      utterance.lang = "en-US";

      // Select chosen voice or best natural fallback
      let voiceToUse = this.voices.find(v => v.voiceURI === this.selectedVoiceURI);
      if (!voiceToUse) {
        voiceToUse = this.findBestNaturalVoice();
      }
      if (voiceToUse) {
        utterance.voice = voiceToUse;
      }

      utterance.onstart = () => {
        this.isSpeaking = true;
        this.isPaused = false;
        this.notifyListeners();
        options?.onStart?.();
      };

      utterance.onend = () => {
        this.isSpeaking = false;
        this.isPaused = false;
        this.notifyListeners();
        options?.onEnd?.();
      };

      utterance.onerror = (e) => {
        // 'interrupted' is common when navigation cancels speech, treat gracefully
        this.isSpeaking = false;
        this.isPaused = false;
        this.notifyListeners();
        options?.onEnd?.();
      };

      // Slight timeout prevents speech synthesis race conditions in Chromium
      setTimeout(() => {
        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        }
        window.speechSynthesis.speak(utterance);
      }, 50);

    } catch (err) {
      console.warn("Speech synthesis error:", err);
      this.isSpeaking = false;
      this.notifyListeners();
    }
  }

  public stop() {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
    this.isSpeaking = false;
    this.isPaused = false;
    this.notifyListeners();
  }

  public replay() {
    if (this.currentText) {
      this.speak(this.currentText, { skipDeduplication: true, priority: "high" });
    }
  }

  public setNarrationEnabled(enabled: boolean) {
    this.narrationEnabled = enabled;
    localStorage.setItem("pyquest_narration_enabled", String(enabled));
    if (!enabled) {
      this.stop();
    } else if (this.currentText) {
      // When turning narration on, speak current instruction
      this.speak(this.currentText, { skipDeduplication: true });
    }
    this.notifyListeners();
  }

  public isNarrationEnabled(): boolean {
    return this.narrationEnabled;
  }

  public toggleNarration(): boolean {
    this.setNarrationEnabled(!this.narrationEnabled);
    return this.narrationEnabled;
  }

  public setRate(rate: number) {
    this.rate = Math.max(0.7, Math.min(1.5, rate));
    localStorage.setItem("pyquest_speech_rate", String(this.rate));
    this.notifyListeners();
  }

  public setPitch(pitch: number) {
    this.pitch = Math.max(0.8, Math.min(1.3, pitch));
    localStorage.setItem("pyquest_speech_pitch", String(this.pitch));
    this.notifyListeners();
  }

  public setVoiceURI(uri: string) {
    this.selectedVoiceURI = uri;
    localStorage.setItem("pyquest_speech_voice", uri);
    this.notifyListeners();
  }

  public setCaptionsEnabled(enabled: boolean) {
    this.captionsEnabled = enabled;
    localStorage.setItem("pyquest_captions_enabled", String(enabled));
    this.notifyListeners();
  }
}

export const speechService = new SpeechService();
