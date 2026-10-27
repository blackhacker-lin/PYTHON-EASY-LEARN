import React, { useState, useEffect } from "react";
import { SkipBack, SkipForward, Play, Pause, RotateCcw, Box, Eye } from "lucide-react";
import { ExecutionStep } from "../../content/types";
import { soundManager } from "../../services/audio";

interface ExecutionVisualizerProps {
  steps: ExecutionStep[];
  onLineChange: (line: number) => void;
  onClose: () => void;
}

export const ExecutionVisualizer: React.FC<ExecutionVisualizerProps> = ({
  steps,
  onLineChange,
  onClose,
}) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (steps.length > 0 && steps[currentStepIndex]) {
      onLineChange(steps[currentStepIndex].line);
    }
  }, [currentStepIndex, steps, onLineChange]);

  useEffect(() => {
    let timer: any;
    if (isPlaying) {
      timer = setInterval(() => {
        setCurrentStepIndex((prev) => {
          if (prev >= steps.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, 1200);
    }
    return () => clearInterval(timer);
  }, [isPlaying, steps.length]);

  if (!steps || steps.length === 0) {
    return (
      <div className="p-4 bg-slate-800 rounded-xl border border-slate-700 text-slate-300 text-sm">
        <p>No execution steps recorded. Run code to step through variables!</p>
      </div>
    );
  }

  const currentStep = steps[currentStepIndex] || steps[0];
  const locals = currentStep.locals || {};
  const varKeys = Object.keys(locals);

  const handleNext = () => {
    if (currentStepIndex < steps.length - 1) {
      soundManager.playClick();
      setCurrentStepIndex(currentStepIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentStepIndex > 0) {
      soundManager.playClick();
      setCurrentStepIndex(currentStepIndex - 1);
    }
  };

  const handleReset = () => {
    soundManager.playClick();
    setIsPlaying(false);
    setCurrentStepIndex(0);
  };

  return (
    <div className="flex flex-col bg-slate-900 border border-indigo-500/30 rounded-2xl p-4 shadow-xl text-slate-100">
      {/* Visualizer Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-3">
        <div className="flex items-center gap-2">
          <Eye className="w-5 h-5 text-indigo-400" />
          <h3 className="font-bold text-sm text-indigo-200">
            Step-by-Step Code Visualizer (Python Tutor Mode)
          </h3>
          <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-950 text-indigo-300 border border-indigo-800 font-semibold">
            Step {currentStepIndex + 1} of {steps.length}
          </span>
        </div>

        <button
          onClick={onClose}
          className="text-xs text-slate-400 hover:text-white px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 cursor-pointer"
        >
          Close Visualizer
        </button>
      </div>

      {/* Stepping Controls */}
      <div className="flex items-center justify-between gap-3 bg-slate-950 p-2.5 rounded-xl border border-slate-800 mb-4">
        <div className="flex items-center gap-1.5">
          <button
            onClick={handleReset}
            title="Reset to first step"
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            onClick={handlePrev}
            disabled={currentStepIndex === 0}
            title="Previous step"
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 disabled:opacity-40 cursor-pointer transition-colors"
          >
            <SkipBack className="w-4 h-4" />
          </button>
          <button
            onClick={() => {
              soundManager.playClick();
              setIsPlaying(!isPlaying);
            }}
            title={isPlaying ? "Pause auto-play" : "Auto-play steps"}
            className="flex items-center gap-1 px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs cursor-pointer transition-colors shadow-sm"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? "Pause" : "Play"}</span>
          </button>
          <button
            onClick={handleNext}
            disabled={currentStepIndex >= steps.length - 1}
            title="Next step"
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 disabled:opacity-40 cursor-pointer transition-colors"
          >
            <SkipForward className="w-4 h-4" />
          </button>
        </div>

        <div className="text-xs font-mono text-amber-300 font-bold bg-amber-950/60 border border-amber-800/50 px-2.5 py-1 rounded-md">
          Executing Line: {currentStep.line}
        </div>
      </div>

      {/* Variable Memory Boxes */}
      <div>
        <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400 mb-2 uppercase tracking-wider">
          <Box className="w-3.5 h-3.5 text-indigo-400" />
          <span>Computer Memory Boxes (Variables)</span>
        </div>

        {varKeys.length === 0 ? (
          <div className="p-4 rounded-xl bg-slate-950/50 border border-dashed border-slate-800 text-center text-slate-400 text-xs">
            No variables created yet on this step.
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {varKeys.map((k) => {
              const val = locals[k];
              const valType = typeof val;
              return (
                <div
                  key={k}
                  className="flex flex-col p-2.5 rounded-xl bg-slate-950 border border-indigo-500/20 shadow-xs"
                >
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-mono font-bold text-indigo-300">{k}</span>
                    <span className="text-[10px] text-slate-400 px-1 py-0.2 rounded bg-slate-800 uppercase font-mono">
                      {valType}
                    </span>
                  </div>
                  <div className="font-mono text-sm font-black text-amber-400 truncate">
                    {valType === "string" ? `"${val}"` : String(val)}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
