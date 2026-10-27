import React, { useState, useEffect } from "react";
import confetti from "canvas-confetti";
import {
  Timer,
  CheckCircle2,
  XCircle,
  HelpCircle,
  RotateCcw,
  Sparkles,
  Award,
  ChevronRight,
  ChevronLeft,
  ArrowRight,
  Compass,
} from "lucide-react";
import { Question, TestCase } from "../../content/types";
import { PythonEditor } from "../editor/PythonEditor";
import { runPythonCode } from "../../services/pyodideService";
import { soundManager } from "../../services/audio";
import { evaluateChallengeSubmission } from "../../services/gradingEngine";
import { speechService } from "../../services/speechService";

interface TestRunnerProps {
  levelId: number;
  levelTitle: string;
  questions: Question[];
  onCompleteTest: (
    scorePercentage: number,
    accuracy: number,
    hintsUsed: number,
    timeSeconds: number,
    weakTopics: string[],
    answers: Array<{ question_id: string; topic: string; given_answer: any; correct: boolean }>
  ) => void;
  onBackToMap: () => void;
  onRetake: () => void;
}

export const TestRunner: React.FC<TestRunnerProps> = ({
  levelId,
  levelTitle,
  questions,
  onCompleteTest,
  onBackToMap,
  onRetake,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, any>>({});
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [scoreResult, setScoreResult] = useState<{
    scorePercentage: number;
    passed: boolean;
    accuracy: number;
    stars: number;
    weakTopics: string[];
  } | null>(null);

  // Active code state for write_code / find_bug questions
  const currentQ = questions[currentIndex];
  const [activeCode, setActiveCode] = useState(
    currentQ?.starterCode || ""
  );

  useEffect(() => {
    if (currentQ?.starterCode) {
      setActiveCode(userAnswers[currentQ.id] || currentQ.starterCode);
    }
  }, [currentIndex, currentQ, userAnswers]);

  // Test start orientation announcement & cleanup
  useEffect(() => {
    speechService.speak(
      `Welcome to the Level ${levelId} Test! Answer each question carefully. For code questions, you can test your code before moving on. Good luck!`,
      { priority: "normal" }
    );
    return () => {
      speechService.stop();
    };
  }, [levelId]);

  // Timer interval
  useEffect(() => {
    if (isSubmitted) return;
    const interval = setInterval(() => {
      setTimerSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [isSubmitted]);

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${mins}:${rem < 10 ? "0" : ""}${rem}`;
  };

  const handleSelectOption = (optIndex: number) => {
    soundManager.playClick();
    setUserAnswers((prev) => ({ ...prev, [currentQ.id]: optIndex }));
  };

  const handleTextAnswerChange = (val: string) => {
    setUserAnswers((prev) => ({ ...prev, [currentQ.id]: val }));
  };

  const handleCodeChange = (val: string) => {
    setActiveCode(val);
    setUserAnswers((prev) => ({ ...prev, [currentQ.id]: val }));
  };

  // Grade test submissions
  const handleSubmitTest = async () => {
    soundManager.playClick();
    let correctCount = 0;
    const gradedAnswers: Array<{
      question_id: string;
      topic: string;
      given_answer: any;
      correct: boolean;
    }> = [];
    const weakTopicsMap: Record<string, number> = {};

    for (const q of questions) {
      const given = userAnswers[q.id];
      let isCorrect = false;

      if (q.type === "mcq") {
        isCorrect = Number(given) === Number(q.correctAnswer);
      } else if (q.type === "fill_blank" || q.type === "predict_output") {
        const cleanGiven = String(given || "").trim().toLowerCase();
        const cleanExpected = String(q.correctAnswer).trim().toLowerCase();
        isCorrect = cleanGiven === cleanExpected;
      } else if (q.type === "find_bug") {
        const cleanGiven = String(given || "").replace(/\s+/g, " ").trim();
        const cleanExpected = String(q.correctAnswer).replace(/\s+/g, " ").trim();
        isCorrect = cleanGiven === cleanExpected || cleanGiven.includes(cleanExpected);
      } else if (q.type === "write_code") {
        // Run code in browser runner
        if (given) {
          const runRes = await runPythonCode(given);
          if (runRes.success && q.testCases && q.testCases.length > 0) {
            const evalRes = evaluateChallengeSubmission(runRes, q.testCases);
            isCorrect = evalRes.passed;
          } else {
            isCorrect = false;
          }
        }
      }

      if (isCorrect) {
        correctCount++;
      } else {
        weakTopicsMap[q.topic] = (weakTopicsMap[q.topic] || 0) + 1;
      }

      gradedAnswers.push({
        question_id: q.id,
        topic: q.topic,
        given_answer: given !== undefined ? given : "",
        correct: isCorrect,
      });
    }

    const accuracy = Math.round((correctCount / questions.length) * 100);
    const penalty = Math.min(hintsUsed * 1.5, 10);
    const finalScore = Math.max(0, Math.round(accuracy - penalty));
    const passed = finalScore >= 70;

    let stars = 0;
    if (passed) {
      if (finalScore >= 90) stars = 3;
      else if (finalScore >= 80) stars = 2;
      else stars = 1;
    }

    const sortedWeak = Object.keys(weakTopicsMap).sort(
      (a, b) => weakTopicsMap[b] - weakTopicsMap[a]
    );

    setScoreResult({
      scorePercentage: finalScore,
      passed,
      accuracy,
      stars,
      weakTopics: sortedWeak,
    });

    setIsSubmitted(true);

    if (passed) {
      soundManager.playFanfare();
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.5 },
      });
      const passSpeech = `Congratulations! You passed the Level ${levelId} Test with a score of ${finalScore}% and earned ${stars} stars! Fantastic effort!`;
      speechService.speak(passSpeech, { priority: "high" });
    } else {
      soundManager.playMistake();
      const failSpeech = `You scored ${finalScore}%. That was a great attempt! Review your topics and try again when you are ready.`;
      speechService.speak(failSpeech, { priority: "high" });
    }

    onCompleteTest(
      finalScore,
      accuracy,
      hintsUsed,
      timerSeconds,
      sortedWeak,
      gradedAnswers
    );
  };

  // If Test is completed, show the Results Modal
  if (isSubmitted && scoreResult) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-10 border border-slate-200 dark:border-slate-800 shadow-xl text-center space-y-6">
          <div className="text-6xl animate-bounce-slow">
            {scoreResult.passed ? "🏆" : "💪"}
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-800 dark:text-slate-100">
              {scoreResult.passed ? "Level Test Passed!" : "Good Try! Keep Questing!"}
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Level {levelId}: {levelTitle}
            </p>
          </div>

          {/* Star Rating Display */}
          <div className="flex justify-center gap-3">
            {[1, 2, 3].map((starNum) => (
              <span
                key={starNum}
                className={`text-4xl transition-all ${
                  starNum <= scoreResult.stars
                    ? "opacity-100 scale-110 drop-shadow-md"
                    : "opacity-25 grayscale"
                }`}
              >
                ⭐
              </span>
            ))}
          </div>

          {/* Score breakdown metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <span className="text-[11px] text-slate-400 font-bold uppercase block">Final Score</span>
              <span className={`text-2xl font-black ${scoreResult.passed ? "text-emerald-500" : "text-amber-500"}`}>
                {scoreResult.scorePercentage}%
              </span>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <span className="text-[11px] text-slate-400 font-bold uppercase block">Accuracy</span>
              <span className="text-2xl font-black text-indigo-500">{scoreResult.accuracy}%</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <span className="text-[11px] text-slate-400 font-bold uppercase block">Time Taken</span>
              <span className="text-2xl font-black text-slate-700 dark:text-slate-200">
                {formatTime(timerSeconds)}
              </span>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <span className="text-[11px] text-slate-400 font-bold uppercase block">Pass Mark</span>
              <span className="text-2xl font-black text-slate-400">70%</span>
            </div>
          </div>

          {/* Weak Topics Analysis (if any) */}
          {scoreResult.weakTopics.length > 0 && (
            <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-left">
              <h4 className="text-xs font-bold text-amber-900 dark:text-amber-200 mb-2 flex items-center gap-1.5">
                <HelpCircle className="w-4 h-4 text-amber-600" />
                Topics to Review for 3 Stars:
              </h4>
              <div className="flex flex-wrap gap-2">
                {scoreResult.weakTopics.map((topic, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 rounded-lg bg-amber-100 dark:bg-amber-900/60 text-amber-800 dark:text-amber-200 text-xs font-semibold"
                  >
                    🔍 {topic}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
            <button
              onClick={() => {
                soundManager.playClick();
                onBackToMap();
              }}
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 text-sm cursor-pointer"
            >
              Back to Level Map
            </button>

            <button
              onClick={() => {
                soundManager.playClick();
                onRetake();
              }}
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-md cursor-pointer flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Retake Test (Fresh Questions)</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Active Test In Progress View
  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
      {/* Header bar: Timer, Progress, Level */}
      <div className="flex items-center justify-between bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex items-center gap-2">
          <button
            onClick={onBackToMap}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
          >
            <Compass className="w-5 h-5" />
          </button>
          <div>
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">
              Level {levelId} Test
            </h3>
            <span className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold">
              Question {currentIndex + 1} of {questions.length}
            </span>
          </div>
        </div>

        {/* Timer */}
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 font-mono text-xs font-bold text-slate-700 dark:text-slate-300">
          <Timer className="w-4 h-4 text-indigo-500" />
          <span>{formatTime(timerSeconds)}</span>
        </div>
      </div>

      {/* Progress Dots Bar */}
      <div className="flex gap-1.5 overflow-x-auto py-1">
        {questions.map((q, idx) => {
          const isAnswered = userAnswers[q.id] !== undefined;
          const isCurrent = idx === currentIndex;
          return (
            <button
              key={q.id}
              onClick={() => setCurrentIndex(idx)}
              className={`h-2.5 flex-1 min-w-[20px] rounded-full transition-all cursor-pointer ${
                isCurrent
                  ? "bg-indigo-600 scale-110"
                  : isAnswered
                  ? "bg-emerald-500"
                  : "bg-slate-200 dark:bg-slate-800"
              }`}
              title={`Question ${idx + 1}`}
            />
          );
        })}
      </div>

      {/* Question Card */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
        {/* Type Badge & Prompt */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
              {currentQ.type.replace("_", " ")}
            </span>
            <span className="text-xs text-slate-400">Topic: {currentQ.topic}</span>
          </div>

          <h3 className="text-base sm:text-lg font-bold text-slate-800 dark:text-slate-100">
            {currentQ.prompt}
          </h3>
        </div>

        {/* Code Snippet for Predict Output / Snippet questions */}
        {currentQ.codeSnippet && (
          <div className="bg-slate-950 text-emerald-400 p-4 rounded-xl font-mono text-sm border border-slate-800">
            <pre className="whitespace-pre-wrap">{currentQ.codeSnippet}</pre>
          </div>
        )}

        {/* Input Area based on Question Type */}
        {/* 1. Multiple Choice (MCQ) */}
        {currentQ.type === "mcq" && currentQ.options && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {currentQ.options.map((opt, idx) => {
              const isSelected = userAnswers[currentQ.id] === idx;
              return (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(idx)}
                  className={`p-4 rounded-2xl border text-left font-semibold text-sm transition-all cursor-pointer flex items-center justify-between ${
                    isSelected
                      ? "border-indigo-600 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-900 dark:text-indigo-200 shadow-sm"
                      : "border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700 text-slate-700 dark:text-slate-300"
                  }`}
                >
                  <span>{opt}</span>
                  <div
                    className={`w-5 h-5 rounded-full border flex items-center justify-center text-xs ${
                      isSelected
                        ? "border-indigo-600 bg-indigo-600 text-white font-bold"
                        : "border-slate-300 dark:border-slate-700"
                    }`}
                  >
                    {String.fromCharCode(65 + idx)}
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* 2. Fill-in-the-blank & Predict Output Text input */}
        {(currentQ.type === "fill_blank" || currentQ.type === "predict_output") && (
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-500 uppercase">
              Your Answer:
            </label>
            <input
              type="text"
              value={userAnswers[currentQ.id] || ""}
              onChange={(e) => handleTextAnswerChange(e.target.value)}
              placeholder="Type your answer here..."
              className="w-full p-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-mono text-sm focus:outline-none focus:border-indigo-500"
            />
          </div>
        )}

        {/* 3. Find-the-Bug & Write-the-Code with Editor */}
        {(currentQ.type === "find_bug" || currentQ.type === "write_code") && (
          <div className="space-y-3">
            <span className="text-xs font-bold text-slate-500 uppercase block">
              Code Editor:
            </span>
            <div className="h-52 rounded-xl overflow-hidden border border-slate-800">
              <PythonEditor
                code={activeCode}
                onChange={handleCodeChange}
                onRun={async () => {
                  soundManager.playClick();
                  await runPythonCode(activeCode);
                }}
              />
            </div>
          </div>
        )}

        {/* Navigation & Submit footer */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
          <button
            onClick={() => {
              if (currentIndex > 0) setCurrentIndex(currentIndex - 1);
            }}
            disabled={currentIndex === 0}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 disabled:opacity-30 text-xs font-semibold cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>

          {currentIndex < questions.length - 1 ? (
            <button
              onClick={() => {
                soundManager.playClick();
                setCurrentIndex(currentIndex + 1);
              }}
              className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs cursor-pointer shadow-xs transition-all"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleSubmitTest}
              className="flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs cursor-pointer shadow-md transition-all animate-pulse"
            >
              <span>Submit Level Test</span>
              <Sparkles className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
