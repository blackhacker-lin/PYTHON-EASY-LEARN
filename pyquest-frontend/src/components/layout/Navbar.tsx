import React, { useState } from "react";
import { Flame, Star, Volume2, VolumeX, ShieldCheck, Sun, Moon, Sparkles, LogOut } from "lucide-react";
import { soundManager } from "../../services/audio";
import { speechService } from "../../services/speechService";
import { TutorGuidance } from "../../services/tutorGuidance";

interface NavbarProps {
  xp: number;
  streak: number;
  studentName: string;
  onOpenTeacherDashboard: () => void;
  onGoHome: () => void;
  onLogout?: () => void;
  isTeacherMode?: boolean;
  onOpenTeacherGuide?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  xp,
  streak,
  studentName,
  onOpenTeacherDashboard,
  onGoHome,
  onLogout,
  isTeacherMode,
  onOpenTeacherGuide,
}) => {
  const [isSfxMuted, setIsSfxMuted] = useState(soundManager.isMuted());
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [speechState, setSpeechState] = useState(() => speechService.getState());

  React.useEffect(() => {
    return speechService.subscribe((state) => {
      setSpeechState(state);
    });
  }, []);

  const toggleSfx = () => {
    const muted = soundManager.toggleMute();
    setIsSfxMuted(muted);
  };

  const toggleNarration = () => {
    soundManager.playClick();
    speechService.toggleNarration();
  };

  const handleTutorCheer = () => {
    soundManager.playClick();
    if (speechState.isSpeaking) {
      speechService.stop();
    } else {
      const msg = TutorGuidance.getCheerUpMessage(studentName);
      speechService.speak(msg, { priority: "high", skipDeduplication: true });
    }
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
    if (!isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    soundManager.playClick();
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 shadow-sm transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          onClick={onGoHome}
          className="flex items-center gap-3 text-left focus:outline-none group cursor-pointer"
        >
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-400 via-orange-500 to-indigo-600 flex items-center justify-center text-white text-2xl shadow-md group-hover:scale-105 transition-transform">
            🐍
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xl font-black bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">
                PyQuest
              </span>
              <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300 rounded-md">
                Fast Track
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
              Python Learning Quest
            </p>
          </div>
        </button>

        {/* Gamification Stats: Streak & XP */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Streak Flame */}
          <div
            title={`${streak} day study streak!`}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-orange-50 dark:bg-orange-950/60 border border-orange-200 dark:border-orange-800 text-orange-600 dark:text-orange-400 font-bold text-sm shadow-xs"
          >
            <Flame className="w-4 h-4 fill-orange-500 text-orange-500 animate-pulse" />
            <span>{streak} Days</span>
          </div>

          {/* XP Badge */}
          <div
            title={`${xp} Total XP earned`}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 text-amber-600 dark:text-amber-400 font-bold text-sm shadow-xs"
          >
            <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
            <span>{xp} XP</span>
          </div>

          {/* Student Profile Pill */}
          <div className="flex items-center gap-2 pl-2 pr-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold">
            <span className="text-lg">🤖</span>
            <span className="max-w-[120px] truncate">{studentName}</span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Optimus AI Tutor Button with Speaking Indicator */}
          <button
            onClick={handleTutorCheer}
            title={speechState.isSpeaking ? "Stop Optimus-Py speaking" : "Ask Optimus-Py for encouraging guidance"}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-black shadow-sm transition-all cursor-pointer ${
              speechState.isSpeaking
                ? "bg-rose-500 text-white animate-pulse"
                : "bg-gradient-to-r from-cyan-600 via-indigo-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 text-white hover:scale-105"
            }`}
          >
            <span className="text-sm">🤖</span>
            <span className="hidden md:inline">
              {speechState.isSpeaking ? "Stop Voice" : "Optimus Tutor"}
            </span>
          </button>

          {/* Narration Toggle (Independent from SFX) */}
          <button
            onClick={toggleNarration}
            title={speechState.narrationEnabled ? "Narration Voice: ON (Click to Mute Voice)" : "Narration Voice: MUTED (Click to Enable Voice)"}
            className={`p-2 rounded-xl transition-colors cursor-pointer border ${
              speechState.narrationEnabled
                ? "bg-cyan-50 dark:bg-cyan-950/40 border-cyan-200 dark:border-cyan-800 text-cyan-600 dark:text-cyan-400"
                : "bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-400"
            }`}
          >
            {speechState.narrationEnabled ? (
              <Volume2 className="w-4 h-4" />
            ) : (
              <VolumeX className="w-4 h-4 text-rose-500" />
            )}
          </button>

          {/* Sound FX Toggle */}
          <button
            onClick={toggleSfx}
            title={isSfxMuted ? "Sound Effects: MUTED (Click to Enable)" : "Sound Effects: ON (Click to Mute)"}
            className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer hidden sm:flex items-center justify-center"
          >
            <Sparkles className={`w-4 h-4 ${isSfxMuted ? "text-slate-400 opacity-50" : "text-amber-500"}`} />
          </button>

          {/* Dark / Light Toggle */}
          <button
            onClick={toggleTheme}
            title="Toggle Dark / Light Mode"
            className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Dedicated Teacher Guide Button */}
          {onOpenTeacherGuide && (
            <button
              onClick={() => {
                soundManager.playClick();
                onOpenTeacherGuide();
              }}
              title="Open Instructor Teaching Guide & 75 Lesson Manuals"
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-black text-xs shadow-sm transition-all cursor-pointer ${
                isTeacherMode
                  ? "bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 shadow-amber-500/20"
                  : "bg-amber-500/10 hover:bg-amber-500/20 text-amber-600 dark:text-amber-300 border border-amber-500/40"
              }`}
            >
              <span>📖</span>
              <span>Teaching Manuals</span>
            </button>
          )}

          {/* Parent & Teacher PIN Dashboard Button */}
          <button
            onClick={() => {
              soundManager.playClick();
              onOpenTeacherDashboard();
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs shadow-sm transition-all hover:shadow cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4" />
            <span className="hidden sm:inline">Settings</span>
          </button>

          {/* Logout / Switch Profile Button */}
          {onLogout && (
            <button
              onClick={() => {
                soundManager.playClick();
                onLogout();
              }}
              title="Switch Student Profile / Log Out"
              className="p-2 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-rose-950/30 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
