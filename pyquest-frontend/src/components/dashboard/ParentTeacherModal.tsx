import React, { useState, useEffect } from "react";
import jsPDF from "jspdf";
import {
  ShieldCheck,
  Lock,
  Unlock,
  RotateCcw,
  PlusCircle,
  FileDown,
  X,
  Clock,
  TrendingUp,
  BarChart2,
  CheckCircle,
} from "lucide-react";
import { api } from "../../services/api";
import { soundManager } from "../../services/audio";

interface ParentTeacherModalProps {
  onClose: () => void;
  onRefreshProgress: () => void;
  onOpenTeacherGuide?: () => void;
}

export const ParentTeacherModal: React.FC<ParentTeacherModalProps> = ({
  onClose,
  onRefreshProgress,
  onOpenTeacherGuide,
}) => {
  const [pin, setPin] = useState("");
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [activeTab, setActiveTab] = useState<"overview" | "levels" | "add_question">("overview");

  // Dashboard stats data from backend
  const [dashboardData, setDashboardData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  // New Custom Question form state
  const [qLevel, setQLevel] = useState(1);
  const [qTopic, setQTopic] = useState("");
  const [qType, setQType] = useState("mcq");
  const [qPrompt, setQPrompt] = useState("");
  const [qCorrect, setQCorrect] = useState("");
  const [qExplanation, setQExplanation] = useState("");
  const [qSuccessMsg, setQSuccessMsg] = useState("");

  const handleVerifyPin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    try {
      await api.verifyParentPin(pin);
      soundManager.playSuccess();
      setIsUnlocked(true);
      fetchDashboardData();
    } catch {
      setErrorMsg("Incorrect PIN. Default Parent PIN is 1234");
      soundManager.playMistake();
    }
  };

  const fetchDashboardData = async () => {
    setIsLoading(true);
    try {
      const data = await api.getTeacherDashboardData();
      setDashboardData(data);
    } catch (err: any) {
      console.warn("Could not fetch server dashboard data, using offline fallback", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggleLevelLock = async (levelId: number, currentlyLocked: boolean) => {
    soundManager.playClick();
    try {
      await api.toggleLevelLock(levelId, currentlyLocked);
      await fetchDashboardData();
      onRefreshProgress();
    } catch (err) {
      console.error(err);
    }
  };

  const handleResetLevelTest = async (levelId: number) => {
    soundManager.playClick();
    if (window.confirm(`Reset Level ${levelId} test so Aarav can retake it from scratch?`)) {
      try {
        await api.resetTest(dashboardData?.student?.id || 1, levelId);
        await fetchDashboardData();
        onRefreshProgress();
        alert(`Level ${levelId} test has been reset!`);
      } catch (err) {
        console.error(err);
      }
    }
  };

  const handleAddQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    soundManager.playClick();
    try {
      await api.createCustomQuestion({
        level_id: qLevel,
        topic: qTopic || "General",
        question_type: qType,
        prompt: qPrompt,
        correct_answer: qCorrect,
        explanation: qExplanation,
        options: qType === "mcq" ? [qCorrect, "Option B", "Option C", "Option D"] : [],
      });
      setQSuccessMsg("Custom question successfully added to the level question bank!");
      setQPrompt("");
      setQCorrect("");
      setQExplanation("");
      setTimeout(() => setQSuccessMsg(""), 3000);
      fetchDashboardData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleExportPdfReport = () => {
    soundManager.playClick();
    const doc = new jsPDF();
    const student = dashboardData?.student || { name: "Aarav", xp: 85 };

    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.text("PyQuest: Student Progress Report", 20, 25);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(12);
    doc.text(`Student: ${student.name} (Grade 6)`, 20, 38);
    doc.text(`Date: ${new Date().toLocaleDateString()}`, 20, 46);
    doc.text(`Total XP Earned: ${student.xp} XP`, 20, 54);
    doc.text(`Study Streak: ${student.streak_days || 3} days`, 20, 62);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text("Level-by-Level Status:", 20, 78);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    let y = 88;
    const levels = dashboardData?.levels_summary || [];
    levels.forEach((l: any) => {
      if (y > 270) {
        doc.addPage();
        y = 20;
      }
      doc.text(
        `• Level ${l.level_id}: Status: ${l.status.toUpperCase()} | Stars: ${l.stars}/3 | Best Score: ${l.best_score}%`,
        24,
        y
      );
      y += 8;
    });

    doc.save(`PyQuest_Report_${student.name.replace(/\s+/g, "_")}.pdf`);
  };

  // PIN Lock Screen
  if (!isUnlocked) {
    return (
      <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 max-w-sm w-full border border-slate-200 dark:border-slate-800 shadow-2xl relative text-center">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="w-14 h-14 rounded-2xl bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mx-auto mb-4 text-2xl shadow-inner">
            <ShieldCheck className="w-8 h-8" />
          </div>

          <h3 className="text-xl font-black text-slate-800 dark:text-slate-100">
            Parent / Teacher Area
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 mb-6">
            Enter your 4-digit PIN to view detailed learning diagnostics, manage levels, and export reports.
          </p>

          <form onSubmit={handleVerifyPin} className="space-y-4">
            <input
              type="password"
              maxLength={4}
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              placeholder="Enter PIN (Default: 1234)"
              autoFocus
              className="w-full text-center tracking-widest text-2xl font-mono p-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-indigo-500"
            />

            {errorMsg && <p className="text-xs text-rose-500 font-medium">{errorMsg}</p>}

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-md cursor-pointer transition-all"
            >
              Verify PIN
            </button>

            <span className="text-[11px] text-slate-400 block">
              Default Teacher PIN: <strong>1234</strong>
            </span>
          </form>
        </div>
      </div>
    );
  }

  // Unlocked Dashboard Screen
  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-4xl w-full max-h-[90vh] flex flex-col border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
        {/* Top Header */}
        <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between shrink-0 bg-slate-50 dark:bg-slate-950">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-indigo-600 text-white">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-black text-slate-800 dark:text-slate-100">
                Parent & Teacher Dashboard
              </h2>
              <p className="text-xs text-slate-400">
                Student: <strong>{dashboardData?.student?.name || "Aarav (Grade 6)"}</strong>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {onOpenTeacherGuide && (
              <button
                onClick={() => {
                  soundManager.playClick();
                  onClose();
                  onOpenTeacherGuide();
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 text-xs font-black cursor-pointer shadow-md shadow-amber-500/20"
              >
                <span>📖</span>
                <span>Open 75 Teaching Manuals</span>
              </button>
            )}

            <button
              onClick={handleExportPdfReport}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold cursor-pointer shadow-xs"
            >
              <FileDown className="w-4 h-4" />
              <span>Export PDF Report</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-200 dark:border-slate-800 px-5 bg-white dark:bg-slate-900 shrink-0 gap-6">
          <button
            onClick={() => setActiveTab("overview")}
            className={`py-3 text-xs font-bold border-b-2 cursor-pointer transition-colors ${
              activeTab === "overview"
                ? "border-indigo-600 text-indigo-600 dark:text-indigo-400"
                : "border-transparent text-slate-400 hover:text-slate-600"
            }`}
          >
            Overview & Weak Topics
          </button>
          <button
            onClick={() => setActiveTab("levels")}
            className={`py-3 text-xs font-bold border-b-2 cursor-pointer transition-colors ${
              activeTab === "levels"
                ? "border-indigo-600 text-indigo-600 dark:text-indigo-400"
                : "border-transparent text-slate-400 hover:text-slate-600"
            }`}
          >
            Manage Levels & Reset Tests
          </button>
          <button
            onClick={() => setActiveTab("add_question")}
            className={`py-3 text-xs font-bold border-b-2 cursor-pointer transition-colors ${
              activeTab === "add_question"
                ? "border-indigo-600 text-indigo-600 dark:text-indigo-400"
                : "border-transparent text-slate-400 hover:text-slate-600"
            }`}
          >
            + Add Custom Question
          </button>
        </div>

        {/* Tab Contents */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {/* TAB 1: OVERVIEW */}
          {activeTab === "overview" && (
            <>
              {/* Stat Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 font-semibold mb-1">
                    <TrendingUp className="w-4 h-4 text-emerald-500" />
                    <span>Total XP</span>
                  </div>
                  <span className="text-2xl font-black text-indigo-600 dark:text-indigo-400">
                    {dashboardData?.student?.xp || 85}
                  </span>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 font-semibold mb-1">
                    <Clock className="w-4 h-4 text-amber-500" />
                    <span>Time Practicing</span>
                  </div>
                  <span className="text-2xl font-black text-slate-800 dark:text-slate-100">
                    {dashboardData?.total_time_spent_minutes || 14.5}m
                  </span>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 font-semibold mb-1">
                    <CheckCircle className="w-4 h-4 text-emerald-500" />
                    <span>Completed Levels</span>
                  </div>
                  <span className="text-2xl font-black text-emerald-500">
                    {dashboardData?.levels_summary?.filter((l: any) => l.status === "completed")
                      ?.length || 1}
                    /15
                  </span>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 font-semibold mb-1">
                    <BarChart2 className="w-4 h-4 text-purple-500" />
                    <span>Pass Threshold</span>
                  </div>
                  <span className="text-2xl font-black text-slate-800 dark:text-slate-100">
                    70%
                  </span>
                </div>
              </div>

              {/* Weak Topics Frequency Breakdown */}
              <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 mb-2">
                  Weak Topics Analysis (Where extra practice helps)
                </h3>
                {dashboardData?.weak_topics_frequency &&
                Object.keys(dashboardData.weak_topics_frequency).length > 0 ? (
                  <div className="space-y-2">
                    {Object.entries(dashboardData.weak_topics_frequency).map(
                      ([topic, count]: any) => (
                        <div key={topic} className="flex items-center justify-between text-xs">
                          <span className="font-semibold text-slate-700 dark:text-slate-300">
                            {topic}
                          </span>
                          <span className="px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 font-bold">
                            {count} miss{count > 1 ? "es" : ""}
                          </span>
                        </div>
                      )
                    )}
                  </div>
                ) : (
                  <p className="text-xs text-slate-400 italic">
                    No critical weak spots detected so far! Aarav is performing with flying colors! 🌟
                  </p>
                )}
              </div>
            </>
          )}

          {/* TAB 2: MANAGE LEVELS & RESET TESTS */}
          {activeTab === "levels" && (
            <div className="space-y-3">
              <p className="text-xs text-slate-500">
                Toggle lock/unlock on any level or reset a test so the student can retake it freshly.
              </p>
              <div className="divide-y divide-slate-100 dark:divide-slate-800">
                {(dashboardData?.levels_summary || []).slice(0, 15).map((l: any) => {
                  const isLocked = l.status === "locked";
                  return (
                    <div
                      key={l.level_id}
                      className="py-3 flex items-center justify-between text-xs"
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-bold text-slate-800 dark:text-slate-100">
                          Level {l.level_id}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-full font-bold uppercase text-[10px] ${
                            l.status === "completed"
                              ? "bg-emerald-100 text-emerald-700"
                              : l.status === "unlocked"
                              ? "bg-indigo-100 text-indigo-700"
                              : "bg-slate-200 text-slate-600"
                          }`}
                        >
                          {l.status}
                        </span>
                        {l.stars > 0 && <span>{"⭐".repeat(l.stars)}</span>}
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleToggleLevelLock(l.level_id, isLocked)}
                          className={`flex items-center gap-1 px-2.5 py-1 rounded-lg border font-semibold text-xs cursor-pointer ${
                            isLocked
                              ? "border-emerald-300 text-emerald-600 hover:bg-emerald-50"
                              : "border-slate-300 text-slate-600 hover:bg-slate-100"
                          }`}
                        >
                          {isLocked ? (
                            <>
                              <Unlock className="w-3.5 h-3.5" />
                              <span>Unlock</span>
                            </>
                          ) : (
                            <>
                              <Lock className="w-3.5 h-3.5" />
                              <span>Lock</span>
                            </>
                          )}
                        </button>

                        <button
                          onClick={() => handleResetLevelTest(l.level_id)}
                          className="flex items-center gap-1 px-2.5 py-1 rounded-lg border border-amber-300 text-amber-700 hover:bg-amber-50 font-semibold text-xs cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>Reset Test</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 3: ADD CUSTOM QUESTION */}
          {activeTab === "add_question" && (
            <form onSubmit={handleAddQuestion} className="space-y-4 text-xs">
              {qSuccessMsg && (
                <div className="p-3 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold">
                  {qSuccessMsg}
                </div>
              )}

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-600 mb-1">Target Level</label>
                  <select
                    value={qLevel}
                    onChange={(e) => setQLevel(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-semibold"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].map((lvl) => (
                      <option key={lvl} value={lvl}>
                        Level {lvl}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-600 mb-1">Question Type</label>
                  <select
                    value={qType}
                    onChange={(e) => setQType(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 font-semibold"
                  >
                    <option value="mcq">Multiple Choice (MCQ)</option>
                    <option value="fill_blank">Fill in the Blank</option>
                    <option value="predict_output">Predict Output</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-600 mb-1">Topic Tag</label>
                <input
                  type="text"
                  value={qTopic}
                  onChange={(e) => setQTopic(e.target.value)}
                  placeholder="e.g. print, variables, loops"
                  className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-600 mb-1">Question Prompt</label>
                <textarea
                  value={qPrompt}
                  onChange={(e) => setQPrompt(e.target.value)}
                  placeholder="What is the question for the student?"
                  rows={2}
                  className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-600 mb-1">Correct Answer</label>
                <input
                  type="text"
                  value={qCorrect}
                  onChange={(e) => setQCorrect(e.target.value)}
                  placeholder="The exact correct answer or option text"
                  className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
                  required
                />
              </div>

              <div>
                <label className="block font-bold text-slate-600 mb-1">Explanation</label>
                <input
                  type="text"
                  value={qExplanation}
                  onChange={(e) => setQExplanation(e.target.value)}
                  placeholder="Why is this answer correct?"
                  className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold cursor-pointer transition-all shadow-md flex items-center justify-center gap-1.5"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Save Question to Bank</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
