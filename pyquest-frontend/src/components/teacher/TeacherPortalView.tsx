import React, { useState, useEffect } from "react";
import {
  GraduationCap,
  BookOpen,
  Code2,
  Play,
  Copy,
  Check,
  Volume2,
  Sparkles,
  AlertTriangle,
  CheckCircle2,
  RotateCcw,
  Unlock,
  Lock,
  ArrowRight,
  Monitor,
  Lightbulb,
  Layers,
  User,
  Zap,
  Users,
  Search,
  Clock,
  Award,
  HelpCircle,
  FileText,
  CheckCircle,
  XCircle,
  Printer,
  ChevronRight,
  Eye,
  X,
} from "lucide-react";
import { getAllLevels, getLevelById, getOfflineManual, getAllOfflineManualSummaries } from "../../content";
import { Level, Lesson } from "../../content/types";
import { runPythonCode } from "../../services/pyodideService";
import { speechService } from "../../services/speechService";
import { soundManager } from "../../services/audio";
import { api, getTeacherToken, setTeacherToken } from "../../services/api";

interface TeacherPortalViewProps {
  onSwitchToStudentView: (levelId?: number, lessonIndex?: number) => void;
  studentName: string;
  studentXp: number;
  studentStreak: number;
  levelProgressMap: Record<number, { status: "locked" | "unlocked" | "completed"; stars: number; best_score: number }>;
  onRefreshProgress: () => void;
  onLogout?: () => void;
}

export const TeacherPortalView: React.FC<TeacherPortalViewProps> = ({
  onSwitchToStudentView,
  studentName,
  studentXp,
  studentStreak,
  levelProgressMap,
  onRefreshProgress,
  onLogout,
}) => {
  const allLevels: Level[] = getAllLevels();

  // Top level navigation: "manuals" (Dedicated 75 Lesson Manuals) | "tracker" (Student Roster & Activity) | "sandbox"
  const [activeMainTab, setActiveMainTab] = useState<"manuals" | "tracker" | "sandbox">("manuals");

  // Roster & Student Selection state
  const [students, setStudents] = useState<any[]>([]);
  const [selectedStudentId, setSelectedStudentId] = useState<number>(1);
  const [studentSearch, setStudentSearch] = useState<string>("");
  const [studentHistory, setStudentHistory] = useState<any>(null);
  const [historyLevelFilter, setHistoryLevelFilter] = useState<number | "all">("all");
  const [isLoadingHistory, setIsLoadingHistory] = useState<boolean>(false);

  // Manuals state (75 lessons) - Immediate instant load from bundled repository
  const [selectedLevelId, setSelectedLevelId] = useState<number>(1);
  const [selectedLessonId, setSelectedLessonId] = useState<string>("1-1");
  const [currentManual, setCurrentManual] = useState<any>(() => getOfflineManual("1-1"));
  const [isLoadingManual, setIsLoadingManual] = useState<boolean>(false);
  const [coverageReport, setCoverageReport] = useState<any>({
    complete_manuals_count: 75,
    total_curriculum_lessons: 75,
    coverage_percentage: 100.0,
  });

  // Modal for inspecting student code
  const [inspectCodeModal, setInspectCodeModal] = useState<{ lessonTitle: string; code: string; studentName: string } | null>(null);

  // Sandbox state
  const [sandboxCode, setSandboxCode] = useState<string>(() => {
    const initManual = getOfflineManual("1-1");
    return initManual?.coding_assessment?.solution_code || "";
  });
  const [sandboxOutput, setSandboxOutput] = useState<string>("");
  const [isRunningSandbox, setIsRunningSandbox] = useState<boolean>(false);
  const [sandboxError, setSandboxError] = useState<string | null>(null);

  // Copy feedback states
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [isSpeakingPrompt, setIsSpeakingPrompt] = useState<boolean>(false);

  // 1. Initial data load: student roster and coverage report
  useEffect(() => {
    loadStudents();
    loadCoverage();
    loadManual(selectedLessonId);
  }, []);

  const loadStudents = async () => {
    try {
      const data = await api.getTeacherStudents(studentSearch);
      if (data?.students?.length > 0) {
        setStudents(data.students);
        if (!selectedStudentId) {
          setSelectedStudentId(data.students[0].id);
        }
      }
    } catch (err) {
      console.warn("Failed to load students list from backend:", err);
    }
  };

  const loadCoverage = async () => {
    try {
      const cov = await api.getTeacherManualCoverage();
      if (cov) {
        setCoverageReport(cov);
        return;
      }
    } catch (err) {
      console.warn("Failed to load coverage report from backend, using bundled 100% metrics:", err);
    }
    setCoverageReport({
      complete_manuals_count: 75,
      total_curriculum_lessons: 75,
      coverage_percentage: 100.0,
    });
  };

  // 2. Load student history when selected student or level filter changes
  useEffect(() => {
    if (selectedStudentId) {
      loadStudentHistory(selectedStudentId, historyLevelFilter === "all" ? undefined : historyLevelFilter);
    }
  }, [selectedStudentId, historyLevelFilter]);

  const loadStudentHistory = async (studentId: number, lvlFilter?: number) => {
    setIsLoadingHistory(true);
    try {
      const history = await api.getStudentLessonHistory(studentId, lvlFilter);
      if (history?.lessons_history) {
        setStudentHistory(history);
        return;
      }
    } catch (err) {
      console.warn("Could not load student history from backend, generating offline view:", err);
    } finally {
      setIsLoadingHistory(false);
    }

    // Fallback: build curriculum matrix from offline manuals
    const allSummaries = getAllOfflineManualSummaries();
    const filtered = lvlFilter !== undefined ? allSummaries.filter((s) => s.level_id === lvlFilter) : allSummaries;
    setStudentHistory({
      student: { id: studentId, name: studentName, xp: studentXp, streak_days: studentStreak },
      metrics: {
        total_lessons: filtered.length,
        completed_count: 0,
        attended_count: 0,
        completion_percentage: 0,
        attendance_percentage: 0,
      },
      lessons_history: filtered.map((s) => ({
        ...s,
        status: "not_started",
        completed: false,
        hints_used: 0,
        code_submitted: "",
        attendance_verified: false,
        mastery_status: "not_started",
        manual_available: true,
      })),
      incomplete_or_revision_needed: [],
    });
  };

  // 3. Load dedicated manual for a lesson - ALWAYS guarantees learning material is visible
  const loadManual = async (lessonId: string) => {
    // Immediate fallback so there is never a blank screen
    const offline = getOfflineManual(lessonId);
    if (offline) {
      setCurrentManual(offline);
      if (offline?.coding_assessment?.solution_code) {
        setSandboxCode(offline.coding_assessment.solution_code);
      }
    }

    setIsLoadingManual(true);
    try {
      const manual = await api.getTeacherManualDetail(lessonId);
      if (manual && manual.lesson_id === lessonId) {
        setCurrentManual(manual);
        if (manual?.coding_assessment?.solution_code) {
          setSandboxCode(manual.coding_assessment.solution_code);
        }
      }
    } catch (err) {
      console.warn(`Could not load manual for ${lessonId} from backend, using bundled manual:`, err);
    } finally {
      setIsLoadingManual(false);
    }
  };

  // Switch to exact manual from student activity record
  const handleOpenExactManual = (lessonId: string, levelId: number) => {
    setSelectedLevelId(levelId);
    setSelectedLessonId(lessonId);
    loadManual(lessonId);
    setActiveMainTab("manuals");
    soundManager.playClick();
  };

  // Toggle student attendance
  const handleToggleAttendance = async (studentId: number, levelId: number, lessonId: string, currentVal: boolean) => {
    soundManager.playClick();
    try {
      await api.updateStudentAttendance(studentId, levelId, lessonId, !currentVal);
      loadStudentHistory(studentId, historyLevelFilter === "all" ? undefined : historyLevelFilter);
    } catch (err) {
      console.error(err);
    }
  };

  // Reset student lesson
  const handleResetLesson = async (studentId: number, levelId: number, lessonId: string) => {
    soundManager.playClick();
    if (window.confirm(`Reset Lesson ${lessonId} for this student so they can try fresh?`)) {
      try {
        await api.resetStudentLesson(studentId, levelId, lessonId);
        loadStudentHistory(studentId, historyLevelFilter === "all" ? undefined : historyLevelFilter);
      } catch (err) {
        console.error(err);
      }
    }
  };

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    soundManager.playClick();
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleSpeak = (text: string) => {
    if (isSpeakingPrompt) {
      speechService.stop();
      setIsSpeakingPrompt(false);
    } else {
      setIsSpeakingPrompt(true);
      soundManager.playClick();
      speechService.speak(text, {
        priority: "high",
        onEnd: () => setIsSpeakingPrompt(false),
      });
    }
  };

  const handleRunSandbox = async () => {
    setIsRunningSandbox(true);
    setSandboxOutput("");
    setSandboxError(null);
    soundManager.playClick();

    try {
      const res = await runPythonCode(sandboxCode);
      if (res.success) {
        setSandboxOutput(res.output);
        soundManager.playSuccess();
      } else {
        setSandboxError(res.error || "Execution failed");
        soundManager.playMistake();
      }
    } catch (err: any) {
      setSandboxError(err.message || "An unexpected error occurred");
      soundManager.playMistake();
    } finally {
      setIsRunningSandbox(false);
    }
  };

  const currentLevel = getLevelById(selectedLevelId) || allLevels[0];
  const activeStudent = students.find((s) => s.id === selectedStudentId) || students[0] || { name: studentName, xp: studentXp };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-sans">
      {/* Top Instructor Header */}
      <header className="bg-slate-950/95 border-b border-indigo-500/30 sticky top-16 z-30 backdrop-blur-md px-4 sm:px-6 py-3 shadow-xl">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-500 via-orange-500 to-indigo-600 flex items-center justify-center text-xl shadow-lg shadow-indigo-500/30">
              👨‍🏫
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-black text-white tracking-wide">Instructor Command Center</h1>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-amber-400/20 text-amber-300 border border-amber-400/30">
                  Authenticated Teacher
                </span>
                {coverageReport && (
                  <span className="hidden sm:inline-flex text-[10px] font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                    {coverageReport.complete_manuals_count}/{coverageReport.total_curriculum_lessons} Manuals Complete (100%)
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-400">
                Student lesson activity tracking, attendance verification, and 75 dedicated lesson teaching manuals.
              </p>
            </div>
          </div>

          {/* Quick Actions & Navigation Controls */}
          <div className="flex items-center gap-2.5 flex-wrap">
            <button
              onClick={() => onSwitchToStudentView(selectedLevelId, 0)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700 text-xs font-bold transition-all cursor-pointer"
            >
              <Monitor className="w-3.5 h-3.5 text-cyan-400" />
              <span>Preview Student Screen</span>
            </button>

            {onLogout && (
              <button
                onClick={onLogout}
                className="px-3 py-1.5 rounded-xl bg-rose-950/60 hover:bg-rose-900/80 text-rose-300 border border-rose-500/40 text-xs font-bold transition-all cursor-pointer"
              >
                Sign Out
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Tab Bar */}
      <nav className="bg-slate-950/60 border-b border-slate-800 px-4 sm:px-6 py-2.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                soundManager.playClick();
                setActiveMainTab("tracker");
              }}
              className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer ${
                activeMainTab === "tracker"
                  ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md shadow-indigo-600/30"
                  : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Student Lesson Tracker</span>
              {studentHistory?.metrics && (
                <span className="px-1.5 py-0.5 rounded-md bg-black/40 text-[10px]">
                  {studentHistory.metrics.completed_count}/{studentHistory.metrics.total_lessons}
                </span>
              )}
            </button>

            <button
              onClick={() => {
                soundManager.playClick();
                setActiveMainTab("manuals");
              }}
              className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer ${
                activeMainTab === "manuals"
                  ? "bg-gradient-to-r from-amber-500 to-orange-600 text-slate-950 font-black shadow-md shadow-amber-500/20"
                  : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Teaching Manuals (75 Lessons)</span>
            </button>

            <button
              onClick={() => {
                soundManager.playClick();
                setActiveMainTab("sandbox");
              }}
              className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer ${
                activeMainTab === "sandbox"
                  ? "bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md shadow-cyan-600/30"
                  : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
              }`}
            >
              <Code2 className="w-4 h-4" />
              <span>Teacher Sandbox</span>
            </button>
          </div>

          <div className="text-xs text-slate-400 flex items-center gap-2">
            <span>Student Focus:</span>
            <strong className="text-white bg-slate-900 px-2.5 py-1 rounded-lg border border-slate-800">
              {activeStudent?.name || studentName}
            </strong>
          </div>
        </div>
      </nav>

      {/* Main Body */}
      <main className="max-w-7xl mx-auto w-full px-4 sm:px-6 py-6 flex-1 flex flex-col gap-6">
        {/* ==================== TAB 1: STUDENT LESSON TRACKER ==================== */}
        {activeMainTab === "tracker" && (
          <div className="space-y-6">
            {/* Student Selector Card */}
            <div className="bg-slate-800/60 border border-slate-700/60 rounded-3xl p-5 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center text-2xl shadow-lg">
                  {activeStudent?.avatar || "🤖"}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-xl font-black text-white">{activeStudent?.name || studentName}</h2>
                    <span className="text-xs text-slate-400">(@{activeStudent?.username || "student"})</span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-slate-300 mt-1">
                    <span className="text-amber-400 font-bold flex items-center gap-1">
                      <Zap className="w-3.5 h-3.5 fill-amber-400" /> {activeStudent?.xp || studentXp} XP
                    </span>
                    <span>•</span>
                    <span className="text-orange-400 font-bold">🔥 {activeStudent?.streak_days || studentStreak} day streak</span>
                    <span>•</span>
                    <span className="text-emerald-400 font-bold">
                      {studentHistory?.metrics?.completed_count || 0} Lessons Completed
                    </span>
                  </div>
                </div>
              </div>

              {/* Level Filter Bar */}
              <div className="flex items-center gap-2 flex-wrap">
                <label className="text-xs font-bold text-slate-400">Filter Level:</label>
                <select
                  value={historyLevelFilter}
                  onChange={(e) => setHistoryLevelFilter(e.target.value === "all" ? "all" : Number(e.target.value))}
                  className="bg-slate-950 border border-slate-700 text-xs font-bold text-white rounded-xl px-3 py-1.5 focus:outline-none focus:border-indigo-500"
                >
                  <option value="all">All 15 Levels (All 75 Lessons)</option>
                  {allLevels.map((lvl) => (
                    <option key={lvl.id} value={lvl.id}>
                      Level {lvl.id}: {lvl.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Incomplete Lessons / Revision Alert */}
            {studentHistory?.incomplete_or_revision_needed?.length > 0 && (
              <div className="bg-gradient-to-r from-amber-950/40 via-orange-950/30 to-slate-900 border border-amber-500/40 rounded-3xl p-5 space-y-3">
                <div className="flex items-center gap-2 text-amber-300 font-black text-xs uppercase tracking-wider">
                  <AlertTriangle className="w-4 h-4 text-amber-400" />
                  <span>Student Needs Attention / Revision ({studentHistory.incomplete_or_revision_needed.length} Lessons)</span>
                </div>
                <p className="text-xs text-slate-300">
                  These lessons were started or participated in but have not yet passed full automated verification, or required multiple hints.
                </p>
                <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin">
                  {studentHistory.incomplete_or_revision_needed.map((inc: any) => (
                    <div
                      key={inc.lesson_id}
                      className="bg-slate-950/90 border border-amber-500/30 rounded-2xl p-3 flex-shrink-0 min-w-[240px] space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-black text-white">Lesson {inc.lesson_id}</span>
                        <span className="text-[10px] font-bold text-amber-400 uppercase">{inc.status}</span>
                      </div>
                      <p className="text-xs text-slate-300 truncate">{inc.lesson_title}</p>
                      <button
                        onClick={() => handleOpenExactManual(inc.lesson_id, inc.level_id)}
                        className="w-full py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-1 cursor-pointer transition-colors"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Open Teaching Manual</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Full 75-Lesson Activity Table with Direct Manual Links */}
            <div className="bg-slate-800/60 border border-slate-700/60 rounded-3xl p-6 shadow-xl space-y-4">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <h3 className="text-base font-black text-white">Curriculum Activity & Teaching Manual Links</h3>
                  <p className="text-xs text-slate-400">
                    Click "Open Manual" on any lesson to immediately access its dedicated lesson plan and solution.
                  </p>
                </div>
                <div className="text-xs text-slate-400">
                  Showing: <strong className="text-white">{studentHistory?.lessons_history?.length || 0} Lessons</strong>
                </div>
              </div>

              {isLoadingHistory ? (
                <div className="py-12 text-center text-xs text-slate-400">Loading student curriculum history...</div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-slate-700 text-slate-400 uppercase text-[10px] font-black tracking-wider">
                        <th className="py-3 px-3">Lesson ID</th>
                        <th className="py-3 px-3">Lesson Title & Topic</th>
                        <th className="py-3 px-3">Status</th>
                        <th className="py-3 px-3">Attendance</th>
                        <th className="py-3 px-3">Mastery</th>
                        <th className="py-3 px-3">Student Code</th>
                        <th className="py-3 px-3 text-right">Dedicated Teaching Manual</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                      {studentHistory?.lessons_history?.map((lsn: any) => (
                        <tr key={lsn.lesson_id} className="hover:bg-slate-800/40 transition-colors">
                          <td className="py-3 px-3 font-mono font-bold text-indigo-300">
                            {lsn.lesson_id}
                          </td>
                          <td className="py-3 px-3">
                            <div className="font-bold text-white">{lsn.lesson_title}</div>
                            <div className="text-[11px] text-slate-400">{lsn.level_title} • {lsn.topic}</div>
                          </td>
                          <td className="py-3 px-3">
                            {lsn.status === "completed" ? (
                              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                                <CheckCircle2 className="w-3 h-3" /> Completed
                              </span>
                            ) : lsn.status === "participated" ? (
                              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-400 bg-amber-950/60 border border-amber-500/30 px-2 py-0.5 rounded-full">
                                <Clock className="w-3 h-3" /> Participated
                              </span>
                            ) : lsn.status === "started" ? (
                              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-cyan-400 bg-cyan-950/60 border border-cyan-500/30 px-2 py-0.5 rounded-full">
                                Started
                              </span>
                            ) : (
                              <span className="text-slate-500 text-[11px]">Not Started</span>
                            )}
                          </td>
                          <td className="py-3 px-3">
                            <button
                              onClick={() => handleToggleAttendance(activeStudent.id, lsn.level_id, lsn.lesson_id, lsn.attendance_verified)}
                              className={`px-2 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1 cursor-pointer transition-colors border ${
                                lsn.attendance_verified
                                  ? "bg-emerald-950/60 text-emerald-300 border-emerald-500/40"
                                  : "bg-slate-900 text-slate-400 border-slate-700 hover:text-white"
                              }`}
                            >
                              {lsn.attendance_verified ? <Check className="w-3 h-3 text-emerald-400" /> : null}
                              <span>{lsn.attendance_verified ? "Attended" : "Mark Present"}</span>
                            </button>
                          </td>
                          <td className="py-3 px-3">
                            <span className="text-[11px] font-bold capitalize text-slate-300">
                              {lsn.mastery_status || "—"}
                            </span>
                          </td>
                          <td className="py-3 px-3">
                            {lsn.code_submitted ? (
                              <button
                                onClick={() => setInspectCodeModal({
                                  lessonTitle: `${lsn.lesson_id} - ${lsn.lesson_title}`,
                                  code: lsn.code_submitted,
                                  studentName: activeStudent.name
                                })}
                                className="text-indigo-400 hover:text-indigo-300 underline text-xs font-semibold cursor-pointer"
                              >
                                View Code
                              </button>
                            ) : (
                              <span className="text-slate-600 italic">None</span>
                            )}
                          </td>
                          <td className="py-3 px-3 text-right">
                            <button
                              onClick={() => handleOpenExactManual(lsn.lesson_id, lsn.level_id)}
                              className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs inline-flex items-center gap-1.5 shadow-md shadow-indigo-600/20 cursor-pointer transition-all hover:scale-102"
                            >
                              <BookOpen className="w-3.5 h-3.5" />
                              <span>Open Manual</span>
                              <ChevronRight className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ==================== TAB 2: DEDICATED TEACHING MANUALS (ALL 75 LESSONS) ==================== */}
        {activeMainTab === "manuals" && (
          <div className="space-y-6">
            {/* Level Selector Bar (Levels 1 to 15) */}
            <div className="bg-slate-800/60 border border-slate-700/60 rounded-3xl p-5 shadow-xl space-y-4">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <span className="text-xs font-black uppercase tracking-wider text-slate-400">
                    Step 1: Select Curriculum Level (1 - 15)
                  </span>
                  <h2 className="text-xl font-black text-white mt-0.5">
                    Level {selectedLevelId}: {currentLevel.title}
                  </h2>
                </div>
                <div className="text-xs text-amber-300 font-bold bg-amber-950/60 border border-amber-500/30 px-3 py-1 rounded-xl">
                  📖 5 Dedicated Manuals in Level {selectedLevelId}
                </div>
              </div>

              {/* 15 Level Tabs */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin">
                {allLevels.map((lvl) => {
                  const isSel = lvl.id === selectedLevelId;
                  return (
                    <button
                      key={lvl.id}
                      onClick={() => {
                        setSelectedLevelId(lvl.id);
                        const firstLsnId = `${lvl.id}-1`;
                        setSelectedLessonId(firstLsnId);
                        loadManual(firstLsnId);
                        soundManager.playClick();
                      }}
                      className={`flex-shrink-0 px-3.5 py-2 rounded-xl text-left border transition-all cursor-pointer ${
                        isSel
                          ? "bg-gradient-to-r from-amber-500 to-orange-600 border-amber-400 text-slate-950 font-black shadow-lg shadow-amber-500/20"
                          : "bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800 hover:border-slate-700 font-medium"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-base">{lvl.theme.split(" ")[1] || "📘"}</span>
                        <div>
                          <div className="text-[11px] font-black">Level {lvl.id}</div>
                          <div className="text-[10px] max-w-[110px] truncate">{lvl.title}</div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Lesson Tabs for Selected Level (5 Lessons) */}
              <div className="pt-3 border-t border-slate-700/60 flex items-center gap-2 overflow-x-auto scrollbar-thin">
                {currentLevel.lessons.map((lsn, idx) => {
                  const isSel = lsn.id === selectedLessonId;
                  return (
                    <button
                      key={lsn.id}
                      onClick={() => {
                        setSelectedLessonId(lsn.id);
                        loadManual(lsn.id);
                        soundManager.playClick();
                      }}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 flex-shrink-0 cursor-pointer ${
                        isSel
                          ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
                          : "bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800"
                      }`}
                    >
                      <span className="w-5 h-5 rounded-md bg-black/40 flex items-center justify-center text-[10px] font-mono">
                        {lsn.id}
                      </span>
                      <span>{lsn.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Teaching Manual Body (All 18 Sections) */}
            {!currentManual && isLoadingManual ? (
              <div className="py-16 text-center text-xs text-slate-400">Loading dedicated teaching manual...</div>
            ) : currentManual ? (
              <div className="space-y-6">
                {isLoadingManual && (
                  <div className="text-[11px] text-amber-300 bg-amber-950/60 px-3 py-1 rounded-lg border border-amber-500/30 w-fit animate-pulse">
                    Updating manual from server...
                  </div>
                )}
                {/* Manual Header Card */}
                <div className="bg-slate-800/60 border border-slate-700/60 rounded-3xl p-6 shadow-xl space-y-4">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                          Lesson Manual {currentManual.lesson_id} • Level {currentManual.level_id}
                        </span>
                        <span className="text-xs text-slate-400 font-medium">Topic: {currentManual.topic}</span>
                        <span className="text-xs text-slate-400 font-medium">• Est. {currentManual.estimated_duration_minutes} mins</span>
                      </div>
                      <h2 className="text-2xl font-black text-white">{currentManual.lesson_title}</h2>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => window.print()}
                        className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                      >
                        <Printer className="w-3.5 h-3.5" />
                        <span>Print Manual</span>
                      </button>
                    </div>
                  </div>

                  {/* Prerequisites & Measurable Learning Objectives */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-slate-700/60">
                    <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 space-y-2">
                      <div className="text-xs font-black uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                        <Award className="w-3.5 h-3.5 text-amber-400" />
                        Prerequisites
                      </div>
                      <ul className="text-xs text-slate-300 list-disc list-inside space-y-1">
                        {currentManual.prerequisites?.map((p: string, i: number) => (
                          <li key={i}>{p}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 space-y-2">
                      <div className="text-xs font-black uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        Measurable Learning Objectives
                      </div>
                      <ul className="text-xs text-slate-300 list-disc list-inside space-y-1">
                        {currentManual.learning_objectives?.map((obj: string, i: number) => (
                          <li key={i}>{obj}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* SECTION: CLASSROOM TEACHING SCRIPT & VERBAL ANNOUNCEMENT */}
                <div className="bg-gradient-to-r from-amber-500/15 via-orange-500/10 to-indigo-500/15 border-2 border-amber-400/50 rounded-3xl p-6 shadow-2xl space-y-4">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">📢</span>
                      <div>
                        <h3 className="text-base font-black text-white">Classroom Teaching Script & Student Directive</h3>
                        <p className="text-xs text-amber-300 font-medium">Say this verbatim to students during class</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleSpeak(currentManual.teaching_script?.student_task_announcement || "")}
                        className="px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-md shadow-amber-500/20 cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                        <span>{isSpeakingPrompt ? "Stop Voice" : "Speak Announcement"}</span>
                      </button>

                      <button
                        onClick={() => handleCopy(currentManual.teaching_script?.student_task_announcement || "", "announcement")}
                        className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-bold flex items-center gap-1 cursor-pointer"
                      >
                        {copiedKey === "announcement" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedKey === "announcement" ? "Copied" : "Copy Directive"}</span>
                      </button>
                    </div>
                  </div>

                  <div className="bg-slate-950/90 border border-amber-500/30 rounded-2xl p-4 text-xs sm:text-sm text-amber-100 font-medium leading-relaxed italic">
                    "{currentManual.teaching_script?.student_task_announcement}"
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                    <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3">
                      <strong className="text-amber-400 block mb-1">1. The 30s Hook:</strong>
                      <p className="text-slate-300">{currentManual.teaching_script?.hook_30s}</p>
                    </div>
                    <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3">
                      <strong className="text-cyan-400 block mb-1">2. Direct Instruction:</strong>
                      <p className="text-slate-300">{currentManual.teaching_script?.direct_instruction_3m}</p>
                    </div>
                    <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3">
                      <strong className="text-purple-400 block mb-1">3. Guided Demonstration:</strong>
                      <p className="text-slate-300">{currentManual.teaching_script?.guided_demo_script}</p>
                    </div>
                  </div>
                </div>

                {/* TWO COLUMN GRID: Concept Explanation & Technical Terms */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Concept Deep Dive */}
                  <div className="bg-slate-800/50 border border-slate-700/60 rounded-3xl p-6 space-y-4">
                    <div className="flex items-center gap-2 pb-3 border-b border-slate-700/60">
                      <GraduationCap className="w-5 h-5 text-indigo-400" />
                      <h3 className="text-base font-black text-white">Complete Concept Explanation (For Instructors)</h3>
                    </div>
                    <div className="text-xs sm:text-sm text-slate-300 leading-relaxed whitespace-pre-line space-y-2">
                      {currentManual.concept_explanation}
                    </div>

                    {/* Syntax breakdown */}
                    <div className="pt-3 border-t border-slate-700/60 space-y-2">
                      <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Syntax Mechanics:
                      </div>
                      <div className="space-y-2">
                        {currentManual.syntax_breakdown?.map((syn: any, i: number) => (
                          <div key={i} className="bg-slate-900/90 border border-slate-800 rounded-xl p-3 text-xs space-y-1">
                            <div className="font-mono text-cyan-300 font-bold">{syn.part}</div>
                            <div className="text-slate-300">{syn.purpose}</div>
                            <div className="text-[11px] text-amber-400/90">Rule: {syn.rules}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Technical Terms & Analogies */}
                  <div className="bg-slate-800/50 border border-slate-700/60 rounded-3xl p-6 space-y-4">
                    <div className="flex items-center gap-2 pb-3 border-b border-slate-700/60">
                      <Lightbulb className="w-5 h-5 text-amber-400" />
                      <h3 className="text-base font-black text-white">Technical Terms & Real-World Analogies</h3>
                    </div>

                    <div className="space-y-3">
                      {currentManual.technical_terms?.map((t: any, i: number) => (
                        <div key={i} className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-1.5 text-xs">
                          <div className="font-bold text-amber-300 text-sm">{t.term}</div>
                          <p className="text-slate-300 leading-relaxed">{t.definition}</p>
                          <div className="text-[11px] text-cyan-300 italic bg-cyan-950/40 border border-cyan-500/20 rounded-xl p-2.5">
                            💡 Analogy: "{t.analogy}"
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* 3 PROGRESSIVELY CHALLENGING EXAMPLES */}
                <div className="bg-slate-800/50 border border-slate-700/60 rounded-3xl p-6 space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-700/60 flex-wrap gap-2">
                    <div className="flex items-center gap-2">
                      <Code2 className="w-5 h-5 text-cyan-400" />
                      <h3 className="text-base font-black text-white">3 Progressively Challenging Code Examples</h3>
                    </div>
                    <span className="text-xs text-slate-400">Foundation &rarr; Practical &rarr; Challenge</span>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                    {currentManual.progressive_examples?.map((ex: any, i: number) => (
                      <div key={i} className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-3 flex flex-col justify-between">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-black uppercase tracking-wider text-indigo-400 bg-indigo-950/60 px-2 py-0.5 rounded-full border border-indigo-500/30">
                              {ex.level}
                            </span>
                            <button
                              onClick={() => handleCopy(ex.code, `ex_${i}`)}
                              className="text-[11px] text-slate-400 hover:text-white cursor-pointer"
                            >
                              {copiedKey === `ex_${i}` ? "Copied" : "Copy"}
                            </button>
                          </div>
                          <h4 className="text-xs font-black text-white">{ex.title}</h4>
                          <div className="rounded-xl bg-slate-950 border border-slate-800 p-3 font-mono text-[11px] text-cyan-300 overflow-x-auto">
                            <pre>{ex.code}</pre>
                          </div>
                          <div className="rounded-xl bg-slate-950/80 border border-emerald-500/30 p-2 text-[10px] font-mono text-emerald-300">
                            <strong>Output:</strong>
                            <pre className="whitespace-pre-wrap">{ex.output}</pre>
                          </div>
                        </div>

                        <div className="space-y-1 text-[11px] text-slate-400 pt-2 border-t border-slate-800">
                          {ex.line_by_line?.map((lbl: any, j: number) => (
                            <div key={j}>• {lbl.explanation}</div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* COMMON STUDENT MISTAKES & SOCRATIC COACHING */}
                <div className="bg-slate-800/50 border border-slate-700/60 rounded-3xl p-6 space-y-4">
                  <div className="flex items-center gap-2 pb-3 border-b border-slate-700/60">
                    <AlertTriangle className="w-5 h-5 text-rose-400" />
                    <h3 className="text-base font-black text-white">Common Student Mistakes & Socratic Coaching</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {currentManual.common_mistakes?.map((m: any, i: number) => (
                      <div key={i} className="bg-slate-900/90 border border-rose-500/30 rounded-2xl p-4 space-y-2.5">
                        <div className="font-bold text-rose-300 text-xs flex items-center gap-2">
                          <span>⚠️ {m.mistake_name}</span>
                        </div>
                        <div className="font-mono text-[11px] bg-slate-950 p-2 rounded-xl text-rose-300 border border-rose-500/20">
                          {m.student_code}
                        </div>
                        <div className="text-[10px] text-rose-400 font-mono">
                          Error: {m.error_type}
                        </div>
                        <p className="text-xs text-slate-300">{m.explanation}</p>
                        <div className="bg-indigo-950/60 border border-indigo-500/30 rounded-xl p-3 text-xs text-indigo-200">
                          <strong className="text-amber-300 block mb-0.5">Socratic Question to Ask:</strong>
                          "{m.coaching_prompt}"
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CODING ASSESSMENT & 4-POINT SCORING RUBRIC */}
                <div className="bg-slate-800/50 border border-slate-700/60 rounded-3xl p-6 space-y-4">
                  <div className="flex items-center gap-2 pb-3 border-b border-slate-700/60">
                    <CheckCircle className="w-5 h-5 text-emerald-400" />
                    <h3 className="text-base font-black text-white">Coding Assessment & 4-Point Scoring Rubric</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                        Mission Prompt & Verified Solution:
                      </div>
                      <p className="text-xs text-slate-200 bg-slate-900 p-3 rounded-xl border border-slate-800">
                        {currentManual.coding_assessment?.mission_prompt}
                      </p>
                      <div className="rounded-2xl bg-slate-950 border border-amber-500/30 p-4 font-mono text-xs text-amber-300 overflow-x-auto">
                        <pre>{currentManual.coding_assessment?.solution_code}</pre>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                        Scoring Rubric (100 pts total):
                      </div>
                      <div className="space-y-2">
                        {currentManual.coding_assessment?.scoring_rubric?.map((rub: any, i: number) => (
                          <div key={i} className="bg-slate-900/90 border border-slate-800 rounded-xl p-2.5 text-xs flex items-center justify-between">
                            <div>
                              <div className="font-bold text-white">{rub.criteria}</div>
                              <div className="text-[11px] text-slate-400">{rub.description}</div>
                            </div>
                            <span className="font-mono font-bold text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded-lg border border-emerald-500/30">
                              {rub.points}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* EXTENSION & REMEDIAL SUPPORT */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Extension */}
                  <div className="bg-slate-800/50 border border-slate-700/60 rounded-3xl p-6 space-y-3">
                    <h3 className="text-base font-black text-white flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-purple-400" />
                      Extension for Fast Learners
                    </h3>
                    {currentManual.extension_activities?.map((ext: any, i: number) => (
                      <div key={i} className="bg-slate-900/90 border border-purple-500/30 rounded-2xl p-4 text-xs space-y-2">
                        <div className="font-bold text-purple-300">{ext.title}</div>
                        <p className="text-slate-300">{ext.task}</p>
                      </div>
                    ))}
                  </div>

                  {/* Remedial */}
                  <div className="bg-slate-800/50 border border-slate-700/60 rounded-3xl p-6 space-y-3">
                    <h3 className="text-base font-black text-white flex items-center gap-2">
                      <HelpCircle className="w-5 h-5 text-cyan-400" />
                      Remedial Support for Struggling Students
                    </h3>
                    <div className="bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-4 text-xs space-y-2">
                      <div className="font-bold text-cyan-300">Core Hurdle:</div>
                      <p className="text-slate-300">{currentManual.remedial_support?.core_hurdle}</p>
                      <div className="font-bold text-cyan-300 pt-1">Scaffolded Steps:</div>
                      <ul className="list-disc list-inside text-slate-300 space-y-1">
                        {currentManual.remedial_support?.scaffolded_steps?.map((st: string, i: number) => (
                          <li key={i}>{st}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-slate-800/60 border border-slate-700/60 rounded-3xl p-12 text-center space-y-4 shadow-xl">
                <BookOpen className="w-12 h-12 text-amber-400 mx-auto animate-bounce" />
                <h3 className="text-lg font-black text-white">Dedicated Teaching Manuals</h3>
                <p className="text-xs text-slate-400 max-w-md mx-auto">
                  Click the button below to load the complete teaching guide, analogies, code examples, and answer keys.
                </p>
                <button
                  onClick={() => loadManual("1-1")}
                  className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-xs shadow-lg shadow-amber-500/20 cursor-pointer"
                >
                  Load Lesson 1-1 Teaching Manual
                </button>
              </div>
            )}
          </div>
        )}

        {/* ==================== TAB 3: TEACHER SANDBOX ==================== */}
        {activeMainTab === "sandbox" && (
          <div className="bg-slate-800/50 border border-slate-700/60 rounded-3xl p-6 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-700/60 flex-wrap gap-2">
              <div className="flex items-center gap-2">
                <Code2 className="w-5 h-5 text-indigo-400" />
                <h3 className="text-base font-black text-white">Interactive Teacher Sandbox</h3>
                <span className="text-xs text-slate-400">Test Python code live before demonstrating on the projector</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleRunSandbox}
                  disabled={isRunningSandbox}
                  className="px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-emerald-600/30 cursor-pointer disabled:opacity-50"
                >
                  <Play className="w-3.5 h-3.5 fill-white" />
                  <span>{isRunningSandbox ? "Running..." : "Run Code"}</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Python Code Editor:
                </label>
                <textarea
                  value={sandboxCode}
                  onChange={(e) => setSandboxCode(e.target.value)}
                  rows={14}
                  className="w-full bg-slate-950 border border-slate-700 rounded-2xl p-4 font-mono text-xs sm:text-sm text-cyan-300 focus:outline-none focus:border-indigo-500 resize-none leading-relaxed"
                  placeholder="# Write or edit Python code here..."
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Execution Output:
                </label>
                <div className="w-full h-[calc(100%-1.75rem)] min-h-[280px] bg-slate-950 border border-slate-700 rounded-2xl p-4 font-mono text-xs overflow-y-auto">
                  {sandboxError ? (
                    <div className="text-rose-400 space-y-1">
                      <div className="font-bold flex items-center gap-1.5">
                        <AlertTriangle className="w-4 h-4" /> Error:
                      </div>
                      <pre className="whitespace-pre-wrap">{sandboxError}</pre>
                    </div>
                  ) : sandboxOutput ? (
                    <pre className="text-emerald-300 whitespace-pre-wrap">{sandboxOutput}</pre>
                  ) : (
                    <span className="text-slate-600 italic">
                      Click 'Run Code' above to execute this script in Pyodide...
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Code Inspection Modal */}
      {inspectCodeModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-2xl w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div>
                <h3 className="text-base font-black text-white">Student Submitted Code</h3>
                <p className="text-xs text-slate-400">
                  Student: <strong>{inspectCodeModal.studentName}</strong> • {inspectCodeModal.lessonTitle}
                </p>
              </div>
              <button
                onClick={() => setInspectCodeModal(null)}
                className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="rounded-2xl bg-slate-950 border border-slate-800 p-4 font-mono text-xs text-cyan-300 max-h-80 overflow-y-auto">
              <pre>{inspectCodeModal.code}</pre>
            </div>

            <div className="flex justify-end">
              <button
                onClick={() => setInspectCodeModal(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
