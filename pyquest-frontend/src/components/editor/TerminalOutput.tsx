import React from "react";
import { Terminal, AlertTriangle, Lightbulb, CheckCircle2 } from "lucide-react";
import { RunResult } from "../../content/types";

interface TerminalOutputProps {
  result: RunResult | null;
  isRunning: boolean;
  onJumpToLine?: (line: number) => void;
}

export const TerminalOutput: React.FC<TerminalOutputProps> = ({
  result,
  isRunning,
  onJumpToLine,
}) => {
  return (
    <div className="flex flex-col h-full bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden shadow-inner font-mono text-sm">
      {/* Terminal Title Bar */}
      <div className="flex items-center justify-between px-4 py-2 bg-slate-900 border-b border-slate-800 text-xs text-slate-400">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-emerald-400" />
          <span className="font-semibold text-slate-300">Terminal Output</span>
        </div>
        {result?.executionTimeMs !== undefined && (
          <span className="text-[11px] text-slate-500">
            {result.executionTimeMs}ms
          </span>
        )}
      </div>

      {/* Terminal Body */}
      <div className="flex-1 p-4 overflow-auto space-y-3">
        {isRunning && (
          <div className="flex items-center gap-2 text-indigo-400 text-xs animate-pulse">
            <span className="inline-block w-2 h-2 rounded-full bg-indigo-500 animate-ping" />
            <span>Python is thinking and running your instructions...</span>
          </div>
        )}

        {!isRunning && !result && (
          <div className="text-slate-500 italic text-xs">
            Hit <strong className="text-emerald-400">Run Code</strong> above to see your program's voice here!
          </div>
        )}

        {!isRunning && result && (
          <>
            {/* Standard Output */}
            {result.output && (
              <div className="text-emerald-400 whitespace-pre-wrap leading-relaxed select-text font-mono text-sm">
                {result.output}
              </div>
            )}

            {/* Kid-Friendly Error Card */}
            {result.friendlyError && (
              <div className="mt-3 p-3.5 rounded-xl bg-rose-950/60 border border-rose-600/40 text-rose-200 text-xs space-y-2 shadow-lg">
                <div className="flex items-center justify-between font-bold text-rose-300">
                  <div className="flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
                    <span>{result.friendlyError.title}</span>
                  </div>
                  {result.friendlyError.lineNumber && onJumpToLine && (
                    <button
                      onClick={() => onJumpToLine(result.friendlyError!.lineNumber!)}
                      className="px-2 py-0.5 rounded bg-rose-800/80 hover:bg-rose-700 text-white font-mono text-[10px] cursor-pointer transition-colors"
                    >
                      Line {result.friendlyError.lineNumber}
                    </button>
                  )}
                </div>

                <p className="leading-relaxed text-slate-200">
                  {result.friendlyError.friendlyMessage}
                </p>

                {result.friendlyError.tip && (
                  <div className="flex items-start gap-1.5 pt-1 border-t border-rose-800/40 text-amber-300">
                    <Lightbulb className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    <span className="font-sans font-medium">
                      <strong>Tip: </strong>
                      {result.friendlyError.tip}
                    </span>
                  </div>
                )}
              </div>
            )}

            {/* Success indicator if no error */}
            {result.success && (
              <div className="pt-2 flex items-center gap-1.5 text-xs text-emerald-400 font-sans font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Program finished successfully!</span>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
