import React, { useState, useEffect, useRef } from "react";
import confetti from "canvas-confetti";
import {
  BookOpen,
  Sparkles,
  HelpCircle,
  Eye,
  CheckCircle,
  XCircle,
  ArrowRight,
  ArrowLeft,
  KeyRound,
  Compass,
  Play,
  RotateCcw,
  Trophy,
  Save,
} from "lucide-react";
import { Lesson, RunResult } from "../../content/types";
import { PythonEditor } from "../editor/PythonEditor";
import { TerminalOutput } from "../editor/TerminalOutput";
import { ExecutionVisualizer } from "../visualizer/ExecutionVisualizer";
import { runPythonCode, initPythonRunner } from "../../services/pyodideService";
import { soundManager } from "../../services/audio";
import { evaluateChallengeSubmission, EvaluationResult } from "../../services/gradingEngine";
import { speechService } from "../../services/speechService";
import { TutorGuidance } from "../../services/tutorGuidance";
import { OptimusTutorWidget } from "../tutor/OptimusTutorWidget";
import { api, queuePendingSync } from "../../services/api";

interface LessonSplitViewProps {
  lesson: Lesson;
  levelTitle: string;
  levelId: number;
  lessonIndex: number;
  totalLessons: number;
  allLessonIdsInLevel: string[];
  completedLessonIds: string[];
  savedDraft?: { code_submitted?: string; hints_used?: number };
  onDraftSynced?: (lessonId: string, codeSubmitted: string, hintsUsed: number) => void;
  studentName: string;
  onNextLesson: () => void;
  onPrevLesson: () => void;
  hasPrev: boolean;
  hasNext: boolean;
  onCompleteLesson: (lessonId: string, hintsUsed: number, code: string) => void;
  onBackToMap: () => void;
  onStartTest: () => void;
}

export const LessonSplitView: React.FC<LessonSplitViewProps> = ({
  lesson,
  levelTitle,
  levelId,
  lessonIndex,
  totalLessons,
  allLessonIdsInLevel,
  completedLessonIds,
  savedDraft,
  onDraftSynced,
  studentName,
  onNextLesson,
  onPrevLesson,
  hasPrev,
  hasNext,
  onCompleteLesson,
  onBackToMap,
  onStartTest,
}) => {
  // Extract first code block for "Try It" editable example
  const extractExampleCode = (targetLesson: Lesson = lesson): string => {
    const match = targetLesson.conceptExplanation.match(/```python([\s\S]*?)```/);
    if (match && match[1]?.trim()) {
      return match[1].trim() + "\n";
    }
    return targetLesson.starterCode;
  };

  const [code, setCode] = useState(lesson.starterCode);
  const [tryItCode, setTryItCode] = useState(() => extractExampleCode(lesson));
  const [yourTurnCode, setYourTurnCode] = useState(lesson.starterCode);
  const [isRunning, setIsRunning] = useState(false);
  const [runResult, setRunResult] = useState<RunResult | null>(null);
  const [highlightedLine, setHighlightedLine] = useState<number | undefined>();
  const [showVisualizer, setShowVisualizer] = useState(false);

  // Lesson tabs: 1. Learn 📖 -> 2. Try It 🧪 -> 3. Your Turn 🎯
  const [activeTab, setActiveTab] = useState<"learn" | "try_it" | "your_turn">("learn");

  // Progressive Hints (up to 3)
  const [hintLevel, setHintLevel] = useState(0);
  const [revealedSolution, setRevealedSolution] = useState(false);

  // Auto-check status
  const [testStatus, setTestStatus] = useState<"untested" | "passed" | "failed">("untested");
  const [evaluationResult, setEvaluationResult] = useState<EvaluationResult | null>(null);
  const [showLevelCompletePrompt, setShowLevelCompletePrompt] = useState(false);

  // Predict Challenge (Part E)
  const [selectedPredictOption, setSelectedPredictOption] = useState<number | null>(null);
  const [predictFeedback, setPredictFeedback] = useState<string | null>(null);

  // Autosave state
  const [saveState, setSaveState] = useState<"saved" | "saving" | "local">("saved");
  const lastBackendSyncRef = useRef<number>(Date.now());
  const isHydratingRef = useRef<boolean>(true);
  const latestStateRef = useRef({
    yourTurnCode: lesson.starterCode,
    hintLevel: 0,
    levelId,
    lessonId: lesson.id,
  });

  // Preload Python WebAssembly runtime when entering Lesson view
  useEffect(() => {
    initPythonRunner();
  }, []);

  const getDraftKey = (lsnId: string) => `pyquest_lesson_draft_${lsnId}`;

  const saveLocalDraft = (
    lsnId: string,
    patch: Partial<{
      yourTurnCode: string;
      tryItCode: string;
      activeTab: "learn" | "try_it" | "your_turn";
      hintLevel: number;
      revealedSolution: boolean;
      selectedPredictOption: number | null;
      predictFeedback: string | null;
    }>
  ) => {
    try {
      const key = getDraftKey(lsnId);
      const existingRaw = localStorage.getItem(key);
      const existing = existingRaw ? JSON.parse(existingRaw) : {};
      const next = { ...existing, ...patch, updatedAt: Date.now() };
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  };

  const syncToBackendNow = async (
    targetLevelId: number,
    targetLessonId: string,
    targetCode: string,
    targetHints: number
  ) => {
    const nowMs = Date.now();
    const deltaSecs = Math.max(0, Math.round((nowMs - lastBackendSyncRef.current) / 1000));
    lastBackendSyncRef.current = nowMs;
    setSaveState("saving");
    try {
      await api.autosaveLesson(targetLevelId, targetLessonId, targetCode, targetHints, deltaSecs);
      onDraftSynced?.(targetLessonId, targetCode, targetHints);
      setSaveState("saved");
    } catch {
      queuePendingSync("autosave_lesson", {
        levelId: targetLevelId,
        lessonId: targetLessonId,
        codeSubmitted: targetCode,
        hintsUsed: targetHints,
        timeSpentDelta: deltaSecs,
      });
      setSaveState("local");
    }
  };

  // Reset/hydrate editor state and announce lesson orientation when switching lessons
  useEffect(() => {
    isHydratingRef.current = true;
    lastBackendSyncRef.current = Date.now();

    let localDraft: any = null;
    try {
      const raw = localStorage.getItem(getDraftKey(lesson.id));
      if (raw) localDraft = JSON.parse(raw);
    } catch {
      localDraft = null;
    }

    const initialYourTurn =
      (localDraft?.yourTurnCode && localDraft.yourTurnCode.trim() ? localDraft.yourTurnCode : null) ||
      (savedDraft?.code_submitted && savedDraft.code_submitted.trim() ? savedDraft.code_submitted : null) ||
      lesson.starterCode;

    const initialTryIt =
      (localDraft?.tryItCode && localDraft.tryItCode.trim() ? localDraft.tryItCode : null) ||
      extractExampleCode(lesson);

    const initialTab: "learn" | "try_it" | "your_turn" =
      localDraft?.activeTab === "try_it" || localDraft?.activeTab === "your_turn"
        ? localDraft.activeTab
        : "learn";

    const initialHints = Math.max(localDraft?.hintLevel || 0, savedDraft?.hints_used || 0);
    const alreadyCompleted = completedLessonIds.includes(lesson.id);

    setYourTurnCode(initialYourTurn);
    setTryItCode(initialTryIt);
    setCode(initialTab === "try_it" ? initialTryIt : initialYourTurn);
    setRunResult(null);
    setEvaluationResult(null);
    setHighlightedLine(undefined);
    setShowVisualizer(false);
    setHintLevel(initialHints);
    setRevealedSolution(Boolean(localDraft?.revealedSolution));
    setTestStatus(alreadyCompleted ? "passed" : "untested");
    setActiveTab(initialTab);
    setShowLevelCompletePrompt(false);
    setSelectedPredictOption(
      typeof localDraft?.selectedPredictOption === "number" ? localDraft.selectedPredictOption : null
    );
    setPredictFeedback(localDraft?.predictFeedback || null);
    setSaveState("saved");

    latestStateRef.current = {
      yourTurnCode: initialYourTurn,
      hintLevel: initialHints,
      levelId,
      lessonId: lesson.id,
    };

    const timerId = setTimeout(() => {
      isHydratingRef.current = false;
    }, 50);

    // Announce lesson orientation patiently
    const introMsg = TutorGuidance.getLessonIntroduction(lesson, lessonIndex, totalLessons, studentName);
    speechService.speak(introMsg, { priority: "normal" });

    // Track student attendance and start on backend
    api.startLesson(levelId, lesson.id).catch(() => {});

    // Cancel speech and flush any unsaved code when leaving or switching lessons
    return () => {
      clearTimeout(timerId);
      speechService.stop();
      const snap = latestStateRef.current;
      syncToBackendNow(snap.levelId, snap.lessonId, snap.yourTurnCode, snap.hintLevel);
    };
  }, [lesson.id]);

  // Keep latest snapshot updated and autosave debounced to backend
  useEffect(() => {
    if (isHydratingRef.current) return;

    latestStateRef.current = {
      yourTurnCode,
      hintLevel,
      levelId,
      lessonId: lesson.id,
    };

    saveLocalDraft(lesson.id, {
      yourTurnCode,
      tryItCode,
      activeTab,
      hintLevel,
      revealedSolution,
      selectedPredictOption,
      predictFeedback,
    });

    setSaveState("saving");
    const debounce = setTimeout(() => {
      syncToBackendNow(levelId, lesson.id, yourTurnCode, hintLevel);
    }, 1200);

    return () => clearTimeout(debounce);
  }, [yourTurnCode, tryItCode, activeTab, hintLevel, revealedSolution, selectedPredictOption, predictFeedback, lesson.id, levelId]);

  const handleCodeChange = (newCode: string) => {
    setCode(newCode);
    if (activeTab === "try_it") {
      setTryItCode(newCode);
    } else {
      setYourTurnCode(newCode);
    }
  };

  // Tab change with spoken orientation and preserved per-tab code
  const handleTabChange = (tab: "learn" | "try_it" | "your_turn") => {
    soundManager.playClick();
    setActiveTab(tab);
    if (tab === "try_it") {
      setCode(tryItCode);
    } else if (tab === "your_turn") {
      setCode(yourTurnCode);
    }
    const tabMsg = TutorGuidance.getTabGuidance(tab, lesson);
    speechService.speak(tabMsg);
  };

  const handleRunCode = async () => {
    setIsRunning(true);
    const stdinInputs = (lesson.testCases || [])
      .map((tc) => tc.input)
      .filter((inp): inp is string => Boolean(inp));
    const result = await runPythonCode(code, stdinInputs);
    setRunResult(result);
    setIsRunning(false);

    // Immediately autosave on run
    const currentMissionCode = activeTab === "try_it" ? yourTurnCode : code;
    syncToBackendNow(levelId, lesson.id, currentMissionCode, hintLevel);
    api.interactLesson(levelId, lesson.id, "code_run", "Executed code in editor").catch(() => {});

    // If student is in Try It mode or Learn mode: DO NOT auto-grade against mission test cases!
    // Try It is for experimentation without mission penalties or red failure marks!
    if (activeTab === "try_it" || activeTab === "learn") {
      if (result.success) {
        soundManager.playSuccess();
      } else {
        soundManager.playMistake();
      }
      setTestStatus(completedLessonIds.includes(lesson.id) ? "passed" : "untested");
      setEvaluationResult(null);
      return;
    }

    // ONLY in "your_turn" mode: auto-grade using robust Behavioral Evaluation Engine
    if (lesson.testCases.length > 0) {
      const evalRes = evaluateChallengeSubmission(result, lesson.testCases);
      setEvaluationResult(evalRes);

      if (evalRes.passed) {
        setTestStatus("passed");
        soundManager.playSuccess();
        confetti({
          particleCount: 70,
          spread: 60,
          origin: { y: 0.6 },
        });
        onCompleteLesson(lesson.id, hintLevel, code);

        // Strict calculation: did the student finish ALL lessons in this level?
        const currentCompleted = new Set([...completedLessonIds, lesson.id]);
        const countDone = allLessonIdsInLevel.filter((id) => currentCompleted.has(id)).length;
        const areAllDone = countDone >= allLessonIdsInLevel.length;

        if (areAllDone) {
          setShowLevelCompletePrompt(true);
          const feedback = TutorGuidance.getSubmissionFeedback(true, {
            studentName,
            hasNextLesson: false,
          });
          speechService.speak(feedback, { priority: "high" });
        } else {
          setShowLevelCompletePrompt(false);
          const feedback = TutorGuidance.getSubmissionFeedback(true, {
            studentName,
            hasNextLesson: true,
          });
          speechService.speak(feedback, { priority: "high" });
        }
      } else {
        setTestStatus("failed");
        soundManager.playMistake();
        const feedback = TutorGuidance.getSubmissionFeedback(false, {
          studentName,
          errorType: result.error ? "syntax" : "output",
        });
        speechService.speak(feedback, { priority: "high" });
      }
    } else if (result.success) {
      setTestStatus("passed");
      soundManager.playSuccess();
      onCompleteLesson(lesson.id, hintLevel, code);
    } else {
      setTestStatus("failed");
      soundManager.playMistake();
      const feedback = TutorGuidance.getSubmissionFeedback(false, {
        studentName,
        errorType: "syntax",
      });
      speechService.speak(feedback, { priority: "high" });
    }
  };

  const handleNextHint = () => {
    if (hintLevel < lesson.hints.length) {
      soundManager.playHint();
      const currentHintText = lesson.hints[hintLevel];
      const newLevel = hintLevel + 1;
      setHintLevel(newLevel);
      const hintMsg = TutorGuidance.getHintGuidance(newLevel, lesson.hints.length, currentHintText);
      speechService.speak(hintMsg);
    }
  };

  const handleRevealSolution = () => {
    soundManager.playClick();
    setRevealedSolution(true);
    setActiveTab("your_turn");
    setYourTurnCode(lesson.solutionCode);
    setCode(lesson.solutionCode);
  };

  const handleResetCode = () => {
    if (activeTab === "try_it") {
      const example = extractExampleCode(lesson);
      setTryItCode(example);
      setCode(example);
    } else {
      setYourTurnCode(lesson.starterCode);
      setCode(lesson.starterCode);
    }
    setRunResult(null);
    setEvaluationResult(null);
    setTestStatus(completedLessonIds.includes(lesson.id) ? "passed" : "untested");
    setRevealedSolution(false);
  };

  const handleLoadExampleCode = () => {
    soundManager.playClick();
    const example = extractExampleCode(lesson);
    setTryItCode(example);
    setCode(example);
    setActiveTab("try_it");
    speechService.speak(TutorGuidance.getTabGuidance("try_it", lesson));
  };

  const handleLoadChallengeCode = () => {
    soundManager.playClick();
    setCode(yourTurnCode);
    setActiveTab("your_turn");
    speechService.speak(TutorGuidance.getTabGuidance("your_turn", lesson));
  };

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] bg-slate-50 dark:bg-slate-950 overflow-hidden">
      {/* Lesson Sub-Navbar */}
      <div className="flex items-center justify-between px-6 py-2.5 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shrink-0">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToMap}
            className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 cursor-pointer transition-colors"
          >
            <Compass className="w-4 h-4" />
            <span>Map</span>
          </button>
          <span className="text-slate-300 dark:text-slate-700">|</span>
          <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
            Level {levelId}: {levelTitle}
          </span>
          <span className="text-slate-300 dark:text-slate-700">/</span>
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 truncate max-w-[200px] sm:max-w-none">
            Lesson {lessonIndex + 1} of {totalLessons}: {lesson.title}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Autosave Status Pill */}
          <span
            title={
              saveState === "saved"
                ? "Your progress and code are auto-saved to your account"
                : saveState === "saving"
                ? "Auto-saving your task..."
                : "Saved locally (will auto-sync when online)"
            }
            className={`hidden md:inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${
              saveState === "saved"
                ? "bg-emerald-50 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300"
                : saveState === "saving"
                ? "bg-amber-50 dark:bg-amber-950/50 border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-300"
                : "bg-sky-50 dark:bg-sky-950/50 border-sky-200 dark:border-sky-800 text-sky-700 dark:text-sky-300"
            }`}
          >
            <Save className="w-3.5 h-3.5" />
            <span>
              {saveState === "saved"
                ? "Auto-saved"
                : saveState === "saving"
                ? "Saving..."
                : "Saved offline"}
            </span>
          </span>

          {/* Compact Optimus Tutor Widget with Captions & Voice Control */}
          <OptimusTutorWidget compact={true} className="hidden lg:flex max-w-sm" />

          <button
            onClick={() => {
              soundManager.playClick();
              const msg = TutorGuidance.getCheerUpMessage(studentName);
              speechService.speak(msg, { priority: "high", skipDeduplication: true });
            }}
            title="Ask Optimus-Py for encouraging guidance"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-cyan-600 via-indigo-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 text-white text-xs font-extrabold shadow-xs cursor-pointer transition-transform hover:scale-105"
          >
            <span>🤖 Cheer Up!</span>
          </button>

          <button
            onClick={onPrevLesson}
            disabled={!hasPrev}
            className="flex items-center gap-1 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 disabled:opacity-30 text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Previous</span>
          </button>

          <button
            onClick={onNextLesson}
            disabled={!hasNext}
            className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white disabled:opacity-40 text-xs font-semibold cursor-pointer shadow-xs transition-all"
          >
            <span className="hidden sm:inline">Next Lesson</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Split Body: Left Explanation, Right Code & Terminal */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-4 p-4 overflow-hidden">
        {/* LEFT COLUMN: Learn -> Try It -> Your Turn Pedagogy */}
        <div className="lg:col-span-5 flex flex-col bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
          {/* Header with 3 Pedagogy Tabs */}
          <div className="p-3 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 flex items-center justify-between gap-2">
            <div className="grid grid-cols-3 gap-1.5 w-full bg-slate-200/60 dark:bg-slate-800/60 p-1 rounded-xl">
              <button
                onClick={() => handleTabChange("learn")}
                className={`py-1.5 px-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1 cursor-pointer ${
                  activeTab === "learn"
                    ? "bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900"
                }`}
              >
                <span>1. Learn</span>
                <span>📖</span>
              </button>

              <button
                onClick={() => handleTabChange("try_it")}
                className={`py-1.5 px-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1 cursor-pointer ${
                  activeTab === "try_it"
                    ? "bg-white dark:bg-slate-900 text-purple-600 dark:text-purple-400 shadow-xs"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900"
                }`}
              >
                <span>2. Try It</span>
                <span>🧪</span>
              </button>

              <button
                onClick={() => handleTabChange("your_turn")}
                className={`py-1.5 px-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1 cursor-pointer ${
                  activeTab === "your_turn"
                    ? "bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-xs"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900"
                }`}
              >
                <span>3. Your Turn</span>
                <span>🎯</span>
              </button>
            </div>
          </div>

          {/* Scrollable Content Based on Active Tab */}
          <div className="flex-1 p-5 overflow-auto space-y-4 text-slate-700 dark:text-slate-300 leading-relaxed text-sm">
            {/* STEP 1: LEARN 📖 */}
            {activeTab === "learn" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-base font-extrabold text-slate-800 dark:text-slate-100">
                      {lesson.title}
                    </h2>
                    <span className="text-[11px] text-slate-400 font-medium">
                      ⏱️ {lesson.estimatedMinutes} mins bite-sized learning
                    </span>
                  </div>
                  <span className="text-2xl">🤖</span>
                </div>

                {/* Learning Objectives (Part A) */}
                {lesson.learningObjectives && lesson.learningObjectives.length > 0 && (
                  <div className="p-3.5 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 text-indigo-900 dark:text-indigo-200 text-xs space-y-1.5 shadow-xs">
                    <strong className="block font-bold text-indigo-800 dark:text-indigo-300">
                      🎯 Learning Objectives:
                    </strong>
                    <ul className="list-disc list-inside space-y-0.5 text-[11px] text-indigo-700 dark:text-indigo-300">
                      {lesson.learningObjectives.map((obj, i) => (
                        <li key={i}>{obj}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Relatable Story Card (Part B) */}
                {lesson.relatableStory && (
                  <div className="p-3.5 rounded-2xl bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/40 dark:to-orange-950/40 border border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200 text-xs flex items-start gap-2.5 shadow-xs">
                    <span className="text-xl">🌟</span>
                    <div>
                      <strong className="block font-bold text-amber-800 dark:text-amber-300 mb-0.5">
                        Real-World Connection:
                      </strong>
                      <p>{lesson.relatableStory}</p>
                      {lesson.analogyBoundary && (
                        <p className="mt-1.5 text-[11px] text-amber-800/80 dark:text-amber-300/80 italic border-t border-amber-200/60 dark:border-amber-800/60 pt-1">
                          ⚠️ <strong>Analogy boundary:</strong> {lesson.analogyBoundary}
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {/* Prerequisites */}
                {lesson.prerequisites && lesson.prerequisites.length > 0 && (
                  <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 text-[11px] text-slate-600 dark:text-slate-300">
                    <strong className="text-slate-800 dark:text-slate-200">Prerequisites:</strong>{" "}
                    {lesson.prerequisites.join(" • ")}
                  </div>
                )}

                {/* Concept Explanation with Code Blocks (Part C) */}
                <div className="prose dark:prose-invert prose-sm max-w-none">
                  {lesson.conceptExplanation.split("\n\n").map((chunk, idx) => {
                    if (chunk.startsWith("```")) {
                      const cleaned = chunk.replace(/```python|```/g, "").trim();
                      return (
                        <pre
                          key={idx}
                          className="bg-slate-900 text-indigo-300 font-mono text-xs p-3.5 rounded-xl overflow-x-auto border border-slate-800 my-2"
                        >
                          <code>{cleaned}</code>
                        </pre>
                      );
                    }
                    if (chunk.startsWith("###")) {
                      return (
                        <h3 key={idx} className="text-sm font-bold text-indigo-600 dark:text-indigo-400 mt-3 mb-1">
                          {chunk.replace("###", "").trim()}
                        </h3>
                      );
                    }
                    return <p key={idx} className="text-xs sm:text-sm my-1.5">{chunk}</p>;
                  })}
                </div>

                {/* Verified Worked Example (Part D) */}
                {lesson.workedExample && (
                  <div className="p-3.5 rounded-2xl bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-950/40 dark:to-teal-950/40 border border-emerald-200 dark:border-emerald-800 text-xs space-y-2">
                    <div className="flex items-center gap-1.5 font-bold text-emerald-800 dark:text-emerald-300">
                      <span>💡 Verified Example:</span>
                      <span>{lesson.workedExample.title}</span>
                    </div>
                    <pre className="bg-slate-900 text-emerald-300 font-mono text-xs p-3 rounded-xl overflow-x-auto border border-slate-800">
                      <code>{lesson.workedExample.code}</code>
                    </pre>
                    <div className="text-[11px] text-slate-600 dark:text-slate-400 bg-white/70 dark:bg-slate-900/60 p-2 rounded-lg border border-emerald-100 dark:border-emerald-900/50">
                      <strong>Expected Output:</strong>
                      <pre className="text-slate-800 dark:text-slate-200 mt-0.5 font-mono text-[10px]">
                        {lesson.workedExample.expectedOutput}
                      </pre>
                    </div>
                    <p className="text-[11px] text-emerald-900 dark:text-emerald-200 italic">
                      {lesson.workedExample.explanation}
                    </p>
                  </div>
                )}

                {/* Recap & Pitfalls (Part J) */}
                {lesson.recap && (
                  <div className="p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-xs space-y-2">
                    <div>
                      <span className="font-bold text-slate-800 dark:text-slate-200 block mb-1">
                        📌 Golden Rules:
                      </span>
                      <ul className="list-disc list-inside space-y-0.5 text-[11px] text-slate-600 dark:text-slate-300">
                        {lesson.recap.keyRules.map((rule, idx) => (
                          <li key={idx}>{rule}</li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <span className="font-bold text-rose-700 dark:text-rose-400 block mb-1">
                        ⚠️ Watch Out For Bugs:
                      </span>
                      <ul className="list-disc list-inside space-y-0.5 text-[11px] text-rose-600 dark:text-rose-300">
                        {lesson.recap.commonMistakes.map((mistake, idx) => (
                          <li key={idx}>{mistake}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {/* Mastery Criteria (Part K) */}
                {lesson.masteryCriteria && (
                  <div className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs space-y-1.5 shadow-xs">
                    <span className="font-bold text-amber-800 dark:text-amber-300 block">
                      🏆 Mastery Decision Criteria:
                    </span>
                    <ul className="list-disc list-inside space-y-0.5 text-[11px] text-amber-900/90 dark:text-amber-200/90">
                      {lesson.masteryCriteria.criteria.map((c, i) => (
                        <li key={i}>{c}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Bottom Step Guide */}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
                  <button
                    onClick={() => {
                      soundManager.playClick();
                      setActiveTab("try_it");
                    }}
                    className="w-full py-2.5 px-4 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
                  >
                    <span>Next: Step 2 — Try the Example Code</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: TRY IT 🧪 */}
            {activeTab === "try_it" && (
              <div className="space-y-4">
                <div className="p-3.5 rounded-2xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 text-purple-900 dark:text-purple-200 text-xs">
                  <div className="flex items-center gap-2 font-bold mb-1">
                    <span className="text-base">🧪</span>
                    <span>Experiment with the live example:</span>
                  </div>
                  <p className="text-[11px] text-purple-700 dark:text-purple-300">
                    Click the button below to paste the example code directly into the editor on your right. Hit <strong>Run Code ▶</strong> or open the <strong>Step Visualizer 👁️</strong> to watch line-by-line!
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      Sample Code to Inspect:
                    </span>
                    <button
                      onClick={handleLoadExampleCode}
                      className="px-3 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-all cursor-pointer"
                    >
                      <span>Load into Editor</span>
                      <span>🤖</span>
                    </button>
                  </div>

                  <pre className="bg-slate-900 text-purple-300 font-mono text-xs p-3.5 rounded-xl overflow-x-auto border border-slate-800">
                    <code>{extractExampleCode()}</code>
                  </pre>
                </div>

                {/* Predict the Output Challenge (Part E) */}
                {lesson.predictChallenge && (
                  <div className="p-4 rounded-2xl bg-gradient-to-r from-violet-50 to-purple-50 dark:from-violet-950/40 dark:to-purple-950/40 border border-violet-200 dark:border-violet-800 text-xs space-y-3">
                    <div className="flex items-center gap-2 text-violet-800 dark:text-violet-300 font-bold">
                      <span className="text-base">🔮</span>
                      <span>Part E: Predict The Output Before Running!</span>
                    </div>
                    <pre className="bg-slate-900 text-cyan-300 font-mono text-xs p-3 rounded-xl overflow-x-auto border border-slate-800">
                      <code>{lesson.predictChallenge.codeSnippet}</code>
                    </pre>

                    <span className="font-semibold text-slate-700 dark:text-slate-300 block">
                      What will appear on the screen when this code runs?
                    </span>

                    <div className="space-y-1.5">
                      {lesson.predictChallenge.options.map((opt, optIdx) => {
                        const isSelected = selectedPredictOption === optIdx;
                        const isCorrect = optIdx === lesson.predictChallenge!.correctAnswer;
                        return (
                          <button
                            key={optIdx}
                            type="button"
                            onClick={() => {
                              setSelectedPredictOption(optIdx);
                              if (isCorrect) {
                                soundManager.playSuccess();
                                setPredictFeedback(`🎉 Correct! ${lesson.predictChallenge!.explanation}`);
                              } else {
                                soundManager.playMistake();
                                setPredictFeedback(`💡 Not quite. Tip: ${lesson.predictChallenge!.explanation}`);
                              }
                            }}
                            className={`w-full text-left p-2.5 rounded-xl border text-xs font-medium transition-all cursor-pointer ${
                              isSelected
                                ? isCorrect
                                  ? "bg-emerald-50 dark:bg-emerald-950/60 border-emerald-400 text-emerald-800 dark:text-emerald-200"
                                  : "bg-rose-50 dark:bg-rose-950/60 border-rose-400 text-rose-800 dark:text-rose-200"
                                : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-violet-300"
                            }`}
                          >
                            <span className="font-bold mr-1.5">{String.fromCharCode(65 + optIdx)}.</span>
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {predictFeedback && (
                      <div className="p-2.5 rounded-xl bg-slate-900 text-indigo-200 text-[11px] font-medium border border-indigo-900/50">
                        {predictFeedback}
                      </div>
                    )}
                  </div>
                )}

                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 space-y-1">
                  <div className="font-bold text-slate-800 dark:text-slate-200">💡 Things to try:</div>
                  <ul className="list-disc list-inside space-y-1 text-[11px]">
                    <li>Change names or numbers inside the quotes or variables.</li>
                    <li>Hit "Run Code" to see what prints on the black screen below!</li>
                    <li>Open the Step Visualizer to see how the computer remembers variables.</li>
                  </ul>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
                  <button
                    onClick={() => {
                      soundManager.playClick();
                      handleLoadChallengeCode();
                    }}
                    className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
                  >
                    <span>Ready for the Mission: Step 3 — Your Turn!</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: YOUR TURN 🎯 */}
            {activeTab === "your_turn" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-extrabold text-slate-800 dark:text-slate-100">
                        Your Mission Challenge
                      </h3>
                      <span className="text-[11px] text-slate-400">
                        Solve this to complete the lesson!
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={handleResetCode}
                    className="flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-800 text-[11px] font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                    title="Reset to starter mission code"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Reset Starter</span>
                  </button>
                </div>

                {/* Guided Scaffolding Steps (Part G) */}
                {lesson.guidedSteps && lesson.guidedSteps.length > 0 && (
                  <div className="p-3.5 rounded-2xl bg-cyan-50 dark:bg-cyan-950/40 border border-cyan-200 dark:border-cyan-800 text-xs text-cyan-900 dark:text-cyan-200 space-y-1.5 shadow-xs">
                    <span className="font-bold text-cyan-800 dark:text-cyan-300 block">
                      🛠️ Step-by-Step Guided Recipe:
                    </span>
                    <ol className="list-decimal list-inside space-y-1 text-[11px] text-cyan-700 dark:text-cyan-300">
                      {lesson.guidedSteps.map((step, idx) => (
                        <li key={idx}>{step}</li>
                      ))}
                    </ol>
                  </div>
                )}

                {/* Test Case Criteria & Behavioral Results Card */}
                <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1.5">
                      <span>🎯 Mission Verification:</span>
                    </span>
                    {evaluationResult && (
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        evaluationResult.passed
                          ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                          : "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300"
                      }`}>
                        Score: {evaluationResult.score}%
                      </span>
                    )}
                  </div>

                  {evaluationResult ? (
                    <div className="space-y-2 pt-1">
                      {evaluationResult.testCaseResults.map((tcr, i) => (
                        <div
                          key={i}
                          className={`p-2.5 rounded-xl border text-xs ${
                            tcr.passed
                              ? "bg-emerald-50/60 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/50"
                              : "bg-rose-50/60 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800/50"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-semibold text-slate-800 dark:text-slate-200">
                              {tcr.passed ? "✅ Passed: " : "❌ Mismatch: "}
                              {tcr.description}
                            </span>
                          </div>
                          {tcr.details && (
                            <p className="text-[11px] mt-1 text-slate-600 dark:text-slate-400">
                              {tcr.details}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    lesson.testCases.map((tc, i) => (
                      <div key={i} className="flex items-start gap-2 text-slate-600 dark:text-slate-400">
                        <span className="text-amber-500 font-bold">•</span>
                        <div>
                          <div className="font-semibold text-slate-700 dark:text-slate-300">{tc.description}</div>
                          <div className="text-[11px] text-slate-500 font-mono">Expected Output: {tc.expectedOutput}</div>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* Status indicator */}
                {testStatus === "passed" && (
                  <>
                    {/* CASE 1: All 5 Lessons Finished -> Main Level Test Unlocked! */}
                    {showLevelCompletePrompt ? (
                      <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg space-y-3 animate-bounce-slow">
                        <div className="flex items-center gap-2">
                          <Trophy className="w-6 h-6 text-amber-200" />
                          <div>
                            <h4 className="font-black text-sm">All {totalLessons} Lessons in Level {levelId} Completed! 🏆</h4>
                            <p className="text-xs text-amber-100">
                              Awesome, {studentName}! You've mastered all {totalLessons} lessons. You are now authorized to take the Main Level Test!
                            </p>
                          </div>
                        </div>
                        <button
                          onClick={() => {
                            soundManager.playClick();
                            onStartTest();
                          }}
                          className="w-full py-2.5 px-4 rounded-xl bg-white text-orange-700 hover:bg-orange-50 font-black text-xs flex items-center justify-center gap-2 shadow-md cursor-pointer transition-transform hover:scale-102"
                        >
                          <Play className="w-4 h-4 fill-orange-700" />
                          <span>Take Main Level {levelId} Test Now!</span>
                        </button>
                      </div>
                    ) : (
                      /* CASE 2: Single lesson passed, level test remains strictly LOCKED until all 5 done */
                      <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 space-y-2.5">
                        <div className="flex items-center gap-2.5">
                          <span className="text-2xl">🤖</span>
                          <div>
                            <h4 className="font-black text-xs text-indigo-900 dark:text-indigo-200">
                              Lesson {lessonIndex + 1} of {totalLessons} Complete! (+25 XP)
                            </h4>
                            <p className="text-[11px] text-indigo-700 dark:text-indigo-300">
                              Well done {studentName}! You must complete all {totalLessons} lessons to unlock the Main Level Test.
                            </p>
                          </div>
                        </div>

                        {hasNext ? (
                          <button
                            onClick={() => {
                              soundManager.playClick();
                              onNextLesson();
                            }}
                            className="w-full py-2.5 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm cursor-pointer transition-transform hover:scale-102"
                          >
                            <span>Proceed to Lesson {lessonIndex + 2}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        ) : (
                          <button
                            onClick={() => {
                              soundManager.playClick();
                              onBackToMap();
                            }}
                            className="w-full py-2.5 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm cursor-pointer"
                          >
                            <span>Return to Map to Finish Remaining Lessons</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    )}
                  </>
                )}

                {/* Progressive 3-Hint Drawer */}
                <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1">
                      <HelpCircle className="w-3.5 h-3.5 text-indigo-500" />
                      Hints ({hintLevel}/{lesson.hints.length})
                    </span>
                    {hintLevel < lesson.hints.length && (
                      <button
                        onClick={handleNextHint}
                        className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                      >
                        Need a hint? Click here (+1 hint)
                      </button>
                    )}
                  </div>

                  {hintLevel > 0 && (
                    <div className="space-y-1.5">
                      {lesson.hints.slice(0, hintLevel).map((hint, idx) => (
                        <div
                          key={idx}
                          className="p-2.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-100 dark:border-indigo-900 text-xs text-indigo-900 dark:text-indigo-200 flex items-start gap-2"
                        >
                          <span className="font-bold text-indigo-500">Hint {idx + 1}:</span>
                          <span>{hint}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Reveal Solution Option */}
                  {hintLevel >= 2 && !revealedSolution && (
                    <button
                      onClick={handleRevealSolution}
                      className="mt-2 w-full py-1.5 px-3 rounded-lg border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950 text-amber-800 dark:text-amber-200 text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer hover:bg-amber-100"
                    >
                      <KeyRound className="w-3.5 h-3.5 text-amber-600" />
                      <span>Stuck? Reveal Solution Code</span>
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: Code Editor + Step Visualizer + Terminal */}
        <div className="lg:col-span-7 flex flex-col gap-3 overflow-hidden">
          {/* Top Half: Code Editor */}
          <div className="flex-1 min-h-[280px] overflow-hidden">
            <PythonEditor
              code={code}
              onChange={handleCodeChange}
              onRun={handleRunCode}
              isRunning={isRunning}
              onReset={handleResetCode}
              highlightedLine={highlightedLine}
            />
          </div>

          {/* Execution Visualizer Drawer (if activated) */}
          {showVisualizer && runResult?.traceSteps && (
            <ExecutionVisualizer
              steps={runResult.traceSteps}
              onLineChange={(line) => setHighlightedLine(line)}
              onClose={() => {
                setShowVisualizer(false);
                setHighlightedLine(undefined);
              }}
            />
          )}

          {/* Bottom Controls Bar + Terminal */}
          <div className="h-44 flex flex-col">
            <div className="flex items-center justify-between pb-1.5">
              <div className="flex items-center gap-2">
                {runResult?.traceSteps && runResult.traceSteps.length > 0 && !showVisualizer && (
                  <button
                    onClick={() => {
                      soundManager.playClick();
                      setShowVisualizer(true);
                    }}
                    className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 text-xs font-semibold hover:bg-indigo-100 cursor-pointer shadow-xs"
                  >
                    <Eye className="w-3.5 h-3.5 text-indigo-500" />
                    <span>Open Step Visualizer (Python Tutor)</span>
                  </button>
                )}
              </div>

              {activeTab === "try_it" && runResult?.success && (
                <div className="flex items-center gap-1.5 text-xs text-purple-600 dark:text-purple-400 font-bold">
                  <span>🧪 Try It Experiment: Code ran cleanly! Ready for Step 3: Your Turn!</span>
                </div>
              )}
              {activeTab === "try_it" && runResult && !runResult.success && (
                <div className="flex items-center gap-1.5 text-xs text-amber-600 dark:text-amber-400 font-medium">
                  <span>⚠️ Experiment note: Look at Python error line below to debug!</span>
                </div>
              )}
              {activeTab === "your_turn" && testStatus === "passed" && (
                <div className="flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400 font-bold animate-bounce">
                  <span>Mission Accomplished! +25 XP</span>
                </div>
              )}
              {activeTab === "your_turn" && testStatus === "failed" && (
                <div className="flex items-center gap-1.5 text-xs text-rose-500 font-medium">
                  <XCircle className="w-3.5 h-3.5" />
                  <span>Output did not match mission goal. Check requirements on left!</span>
                </div>
              )}
            </div>

            <div className="flex-1 overflow-hidden">
              <TerminalOutput
                result={runResult}
                isRunning={isRunning}
                onJumpToLine={(line) => setHighlightedLine(line)}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
