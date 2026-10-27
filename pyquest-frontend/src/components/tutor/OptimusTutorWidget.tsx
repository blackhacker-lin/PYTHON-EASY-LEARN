import React, { useState, useEffect } from "react";
import {
  Volume2,
  VolumeX,
  RotateCcw,
  Square,
  Settings,
  Sparkles,
  Sliders,
  Check,
  ChevronDown,
  Info,
} from "lucide-react";
import { speechService, SpeechState } from "../../services/speechService";
import { soundManager } from "../../services/audio";

interface OptimusTutorWidgetProps {
  studentName?: string;
  defaultMessage?: string;
  className?: string;
  compact?: boolean;
}

export const OptimusTutorWidget: React.FC<OptimusTutorWidgetProps> = ({
  studentName = "Dev Mitran",
  defaultMessage = "I am Optimus-Py, your personal Python tutor. Follow each lesson step by step, and I will guide you along the way!",
  className = "",
  compact = false,
}) => {
  const [speechState, setSpeechState] = useState<SpeechState>(() => speechService.getState());
  const [showSettings, setShowSettings] = useState(false);
  const [sfxMuted, setSfxMuted] = useState(soundManager.isMuted());

  useEffect(() => {
    const unsubscribe = speechService.subscribe((state) => {
      setSpeechState(state);
    });
    return unsubscribe;
  }, []);

  const activeMessage = speechState.currentText || defaultMessage;

  const handleToggleNarration = () => {
    soundManager.playClick();
    speechService.toggleNarration();
  };

  const handleReplay = () => {
    soundManager.playClick();
    speechService.replay();
  };

  const handleStop = () => {
    soundManager.playClick();
    speechService.stop();
  };

  const handleSpeakCurrent = () => {
    soundManager.playClick();
    speechService.speak(activeMessage, { skipDeduplication: true, priority: "high" });
  };

  const handleToggleSfx = () => {
    const muted = soundManager.toggleMute();
    setSfxMuted(muted);
  };

  const handleRateChange = (rate: number) => {
    soundManager.playClick();
    speechService.setRate(rate);
  };

  const handleVoiceChange = (voiceURI: string) => {
    soundManager.playClick();
    speechService.setVoiceURI(voiceURI);
  };

  if (compact) {
    return (
      <div className={`relative flex items-center gap-2 p-2 rounded-xl bg-slate-900/80 border border-cyan-500/30 text-white backdrop-blur-md shadow-md ${className}`}>
        <div className="relative shrink-0">
          <div className={`w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-lg ${speechState.isSpeaking ? "animate-pulse ring-2 ring-cyan-400" : ""}`}>
            🤖
          </div>
          {speechState.isSpeaking && (
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-cyan-500"></span>
            </span>
          )}
        </div>

        <div className="flex-1 min-w-0 pr-1">
          <p className="text-xs text-cyan-100 font-medium truncate">
            {activeMessage}
          </p>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          {speechState.isSpeaking ? (
            <button
              onClick={handleStop}
              title="Stop speaking"
              className="p-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/40 text-rose-300 transition-colors cursor-pointer"
            >
              <Square className="w-3.5 h-3.5 fill-rose-300" />
            </button>
          ) : (
            <button
              onClick={handleSpeakCurrent}
              title="Read instruction aloud"
              className="p-1.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/40 text-cyan-300 transition-colors cursor-pointer"
            >
              <Volume2 className="w-3.5 h-3.5" />
            </button>
          )}

          <button
            onClick={() => setShowSettings(!showSettings)}
            title="Tutor voice settings"
            className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <Settings className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative rounded-2xl bg-gradient-to-br from-slate-900/90 via-indigo-950/70 to-slate-900/90 border border-cyan-500/30 p-4 text-white shadow-xl backdrop-blur-md transition-all ${className}`}>
      {/* Top Header Row */}
      <div className="flex items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className={`w-11 h-11 rounded-2xl bg-gradient-to-tr from-cyan-500/30 to-indigo-500/30 border border-cyan-400/50 flex items-center justify-center text-2xl shadow-inner ${speechState.isSpeaking ? "ring-2 ring-cyan-400 ring-offset-2 ring-offset-slate-900 animate-pulse" : ""}`}>
              🤖
            </div>
            {speechState.isSpeaking && (
              <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-cyan-400 border-2 border-slate-900"></span>
              </span>
            )}
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-black tracking-wide bg-gradient-to-r from-cyan-300 to-indigo-300 bg-clip-text text-transparent uppercase">
                Optimus-Py
              </span>
              <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 font-semibold border border-cyan-500/30">
                AI Tutor
              </span>
              {speechState.isSpeaking && (
                <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1 animate-pulse">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  Speaking
                </span>
              )}
            </div>
            <p className="text-[11px] text-slate-400">
              Clear, patient guidance for Python learners
            </p>
          </div>
        </div>

        {/* Quick Voice Controls */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={handleToggleNarration}
            title={speechState.narrationEnabled ? "Mute Voice Narration" : "Unmute Voice Narration"}
            className={`p-2 rounded-xl border transition-all cursor-pointer ${
              speechState.narrationEnabled
                ? "bg-cyan-500/20 border-cyan-400/40 text-cyan-300 hover:bg-cyan-500/30"
                : "bg-slate-800 border-slate-700 text-slate-500 hover:bg-slate-700"
            }`}
          >
            {speechState.narrationEnabled ? (
              <Volume2 className="w-4 h-4" />
            ) : (
              <VolumeX className="w-4 h-4 text-rose-400" />
            )}
          </button>

          {speechState.isSpeaking ? (
            <button
              onClick={handleStop}
              title="Stop Speaking"
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-rose-300 text-xs font-bold transition-all cursor-pointer"
            >
              <Square className="w-3.5 h-3.5 fill-rose-300" />
              <span>Stop</span>
            </button>
          ) : (
            <button
              onClick={handleReplay}
              title="Replay Instruction"
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-indigo-500/20 hover:bg-indigo-500/30 border border-indigo-400/30 text-indigo-200 text-xs font-bold transition-all cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Replay</span>
            </button>
          )}

          <button
            onClick={() => setShowSettings(!showSettings)}
            title="Voice & Audio Settings"
            className={`p-2 rounded-xl border transition-all cursor-pointer ${
              showSettings
                ? "bg-slate-700 border-slate-600 text-white"
                : "bg-slate-800/80 border-slate-700/80 text-slate-400 hover:text-white hover:bg-slate-700"
            }`}
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Spoken Captions Box */}
      <div className="relative rounded-xl bg-slate-950/60 border border-slate-800 p-3 text-xs leading-relaxed text-cyan-50/90 shadow-inner">
        <div className="flex items-start gap-2">
          <span className="text-cyan-400 font-bold select-none shrink-0 mt-0.5">💬</span>
          <p className="flex-1 font-medium select-text">
            "{activeMessage}"
          </p>
        </div>
      </div>

      {/* Voice & Accessibility Settings Panel */}
      {showSettings && (
        <div className="mt-3 pt-3 border-t border-slate-800/80 space-y-3 animate-in fade-in slide-in-from-top-2 duration-150">
          <div className="flex items-center justify-between text-xs font-bold text-slate-300">
            <span className="flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5 text-cyan-400" />
              Tutor Voice Preferences
            </span>
            <button
              onClick={() => setShowSettings(false)}
              className="text-slate-400 hover:text-white text-[11px] cursor-pointer"
            >
              Close
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            {/* Speed Control */}
            <div className="space-y-1.5 bg-slate-950/40 p-2.5 rounded-xl border border-slate-800">
              <label className="text-[11px] font-semibold text-slate-400 block">
                Speaking Pace
              </label>
              <div className="flex gap-1.5">
                {[
                  { label: "Gentle", rate: 0.88 },
                  { label: "Normal", rate: 1.0 },
                  { label: "Brisk", rate: 1.15 },
                ].map((s) => (
                  <button
                    key={s.label}
                    onClick={() => handleRateChange(s.rate)}
                    className={`flex-1 py-1 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                      Math.abs(speechState.rate - s.rate) < 0.05
                        ? "bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-xs"
                        : "bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Sound FX Toggle */}
            <div className="space-y-1.5 bg-slate-950/40 p-2.5 rounded-xl border border-slate-800">
              <label className="text-[11px] font-semibold text-slate-400 block">
                Audio Channels
              </label>
              <div className="flex gap-2">
                <button
                  onClick={handleToggleNarration}
                  className={`flex-1 py-1 px-2 rounded-lg text-xs font-semibold border flex items-center justify-center gap-1 cursor-pointer ${
                    speechState.narrationEnabled
                      ? "bg-cyan-500/20 border-cyan-400 text-cyan-300"
                      : "bg-slate-900 border-slate-800 text-slate-400"
                  }`}
                >
                  {speechState.narrationEnabled ? <Check className="w-3 h-3 text-cyan-400" /> : null}
                  Voice
                </button>
                <button
                  onClick={handleToggleSfx}
                  className={`flex-1 py-1 px-2 rounded-lg text-xs font-semibold border flex items-center justify-center gap-1 cursor-pointer ${
                    !sfxMuted
                      ? "bg-indigo-500/20 border-indigo-400 text-indigo-300"
                      : "bg-slate-900 border-slate-800 text-slate-400"
                  }`}
                >
                  {!sfxMuted ? <Check className="w-3 h-3 text-indigo-400" /> : null}
                  Sound FX
                </button>
              </div>
            </div>
          </div>

          {/* Voice Selector Dropdown */}
          {speechState.availableVoices.length > 0 && (
            <div className="space-y-1.5 bg-slate-950/40 p-2.5 rounded-xl border border-slate-800">
              <label className="text-[11px] font-semibold text-slate-400 flex items-center justify-between">
                <span>Natural Voice Selection</span>
                <span className="text-[10px] text-cyan-400/80">
                  {speechState.availableVoices.filter(v => v.isNatural).length > 0 ? "✨ Natural Neural Voices Detected" : "Browser Standard Voices"}
                </span>
              </label>
              <select
                value={speechState.selectedVoiceURI}
                onChange={(e) => handleVoiceChange(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-cyan-400"
              >
                {speechState.availableVoices.map((v) => (
                  <option key={v.voiceURI} value={v.voiceURI}>
                    {v.name} {v.isNatural ? "(Natural)" : ""}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="flex items-center gap-1.5 text-[10px] text-slate-400">
            <Info className="w-3 h-3 text-cyan-400 shrink-0" />
            <span>Optimus-Py automatically runs offline and uses high-clarity natural speech without external network costs.</span>
          </div>
        </div>
      )}
    </div>
  );
};
