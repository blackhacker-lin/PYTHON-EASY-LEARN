import React, { useState, useEffect } from "react";
import { Navbar } from "./components/layout/Navbar";
import { LevelMapPage } from "./pages/LevelMapPage";
import { LessonSplitView } from "./components/lesson/LessonSplitView";
import { TestRunner } from "./components/test/TestRunner";
import { ParentTeacherModal } from "./components/dashboard/ParentTeacherModal";
import { CertificateModal } from "./pages/CertificateModal";
import { SyllabusModal } from "./components/layout/SyllabusModal";
import { LoginPage } from "./components/auth/LoginPage";
import { TeacherPortalView } from "./components/teacher/TeacherPortalView";
import { getAllLevels, getLevelById, getRandomQuestionsForTest } from "./content";
import { api, setToken, clearToken, queuePendingSync, flushPendingSync } from "./services/api";
import { Question } from "./content/types";
import { ArrowRight } from "lucide-react";

export function App() {
  const [isTeacherMode, setIsTeacherMode] = useState<boolean>(() => {
    return localStorage.getItem("pyquest_role") === "teacher";
  });
  const [currentView, setCurrentView] = useState<"map" | "lesson" | "test" | "teacher_portal">(() => {
    return localStorage.getItem("pyquest_role") === "teacher" ? "teacher_portal" : "map";
  });
  const [activeLevelId, setActiveLevelId] = useState<number>(1);
  const [activeLessonIndex, setActiveLessonIndex] = useState<number>(0);
  const [testQuestions, setTestQuestions] = useState<Question[]>([]);

  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return Boolean(localStorage.getItem("pyquest_token"));
  });

  // Modals
  const [showTeacherModal, setShowTeacherModal] = useState(false);
  const [showCertModal, setShowCertModal] = useState(false);
  const [showSyllabusModal, setShowSyllabusModal] = useState(false);

  // Student Stats & Progress (Initialized from persistent local cache)
  const [studentName, setStudentName] = useState(() => {
    return localStorage.getItem("pyquest_student_name") || "Dev Mitran";
  });
  const [studyTrack, setStudyTrack] = useState<"7day" | "30day" | "intensive" | "quick">(
    () => (localStorage.getItem("pyquest_study_track") as any) || "7day"
  );
  const [xp, setXp] = useState<number>(() => {
    const saved = localStorage.getItem("pyquest_xp");
    return saved ? Number(saved) : 0;
  });
  const [streak, setStreak] = useState<number>(() => {
    const saved = localStorage.getItem("pyquest_streak");
    return saved ? Number(saved) : 1;
  });
  const [completedLessonIds, setCompletedLessonIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem("pyquest_completed_lessons");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [levelProgressMap, setLevelProgressMap] = useState<
    Record<number, { status: "locked" | "unlocked" | "completed"; stars: number; best_score: number }>
  >(() => {
    try {
      const saved = localStorage.getItem("pyquest_level_progress");
      return saved ? JSON.parse(saved) : { 1: { status: "unlocked", stars: 0, best_score: 0 } };
    } catch {
      return { 1: { status: "unlocked", stars: 0, best_score: 0 } };
    }
  });
  const [savedLessonDrafts, setSavedLessonDrafts] = useState<
    Record<string, { code_submitted?: string; hints_used?: number }>
  >({});

  const allLevels = getAllLevels();

  // Load backend progress on mount / auth / reconnect
  useEffect(() => {
    if (isAuthenticated) {
      fetchInitialProgress();
    }
  }, [isAuthenticated]);

  useEffect(() => {
    const handleOnline = async () => {
      if (isAuthenticated) {
        const synced = await flushPendingSync();
        if (synced > 0) {
          fetchInitialProgress();
        }
      }
    };
    window.addEventListener("online", handleOnline);
    return () => window.removeEventListener("online", handleOnline);
  }, [isAuthenticated]);

  const fetchInitialProgress = async () => {
    try {
      await flushPendingSync();
      const progressData = await api.getProgress();
      if (progressData?.student) {
        const cleanName = progressData.student.name?.replace(/\s*\(Grade\s*\d+\)/i, "") || "Dev Mitran";
        setStudentName(cleanName);
        localStorage.setItem("pyquest_student_name", cleanName);

        const currentXp = progressData.student.xp || 0;
        setXp(currentXp);
        localStorage.setItem("pyquest_xp", String(currentXp));

        const currentStreak = progressData.student.streak_days || 1;
        setStreak(currentStreak);
        localStorage.setItem("pyquest_streak", String(currentStreak));
      }

      if (progressData?.completed_lessons) {
        const ids = progressData.completed_lessons.map((cl: any) => cl.lesson_id);
        setCompletedLessonIds(ids);
        localStorage.setItem("pyquest_completed_lessons", JSON.stringify(ids));
      }

      if (progressData?.all_lessons) {
        const drafts: Record<string, { code_submitted?: string; hints_used?: number }> = {};
        progressData.all_lessons.forEach((lsn: any) => {
          if (lsn.lesson_id) {
            drafts[lsn.lesson_id] = {
              code_submitted: lsn.code_submitted || "",
              hints_used: lsn.hints_used || 0,
            };
          }
        });
        setSavedLessonDrafts(drafts);
      }

      if (progressData?.levels) {
        const map: Record<number, any> = {};
        progressData.levels.forEach((lvl: any) => {
          map[lvl.level_id] = {
            status: lvl.status,
            stars: lvl.stars || 0,
            best_score: lvl.best_score || 0,
          };
        });
        localStorage.setItem("pyquest_level_progress", JSON.stringify(map));
        setLevelProgressMap(map);
      }
    } catch {
      console.log("Using cached offline progress state");
    }
  };

  const handleLoginSuccess = (name: string) => {
    const cleanName = name.replace(/\s*\(Grade\s*\d+\)/i, "") || "Dev Mitran";
    setIsAuthenticated(true);
    setIsTeacherMode(false);
    localStorage.setItem("pyquest_role", "student");
    setStudentName(cleanName);
    localStorage.setItem("pyquest_student_name", cleanName);
    setCurrentView("map");
    fetchInitialProgress();
  };

  const handleTeacherLoginSuccess = () => {
    setIsAuthenticated(true);
    setIsTeacherMode(true);
    localStorage.setItem("pyquest_role", "teacher");
    if (!localStorage.getItem("pyquest_token")) {
      setToken("teacher_access_token");
    }
    setCurrentView("teacher_portal");
    fetchInitialProgress();
  };

  const handleLogout = () => {
    clearToken();
    localStorage.removeItem("pyquest_role");
    localStorage.removeItem("pyquest_completed_lessons");
    localStorage.removeItem("pyquest_level_progress");
    localStorage.removeItem("pyquest_xp");
    localStorage.removeItem("pyquest_student_name");
    setCompletedLessonIds([]);
    setSavedLessonDrafts({});
    setLevelProgressMap({ 1: { status: "unlocked", stars: 0, best_score: 0 } });
    setXp(0);
    setIsTeacherMode(false);
    setIsAuthenticated(false);
  };

  const handleStartLesson = (levelId: number, lessonIndex: number) => {
    setActiveLevelId(levelId);
    setActiveLessonIndex(lessonIndex);
    setCurrentView("lesson");
  };

  const handleStartTest = (levelId: number, forceFresh = false) => {
    setActiveLevelId(levelId);
    const draftKey = `pyquest_test_draft_${levelId}`;
    if (forceFresh) {
      localStorage.removeItem(draftKey);
    } else {
      try {
        const raw = localStorage.getItem(draftKey);
        if (raw) {
          const parsed = JSON.parse(raw);
          const lvl = getLevelById(levelId);
          if (lvl && Array.isArray(parsed.questionIds) && parsed.questionIds.length > 0 && !parsed.isSubmitted) {
            const qMap = new Map(lvl.questionBank.map((q) => [q.id, q]));
            const restored = parsed.questionIds
              .map((id: string) => qMap.get(id))
              .filter(Boolean) as Question[];
            if (restored.length === parsed.questionIds.length) {
              setTestQuestions(restored);
              setCurrentView("test");
              return;
            }
          }
        }
      } catch {
        // Ignore corrupt draft
      }
    }

    const questions = getRandomQuestionsForTest(levelId, 15);
    setTestQuestions(questions);
    setCurrentView("test");
  };

  const handleCompleteLesson = async (
    lessonId: string,
    hintsUsed: number,
    codeSubmitted: string
  ) => {
    const isAlreadyCompleted = completedLessonIds.includes(lessonId);
    if (!isAlreadyCompleted) {
      setXp((prev) => {
        const nextXp = prev + Math.max(10, 25 - Math.min(hintsUsed * 5, 15));
        localStorage.setItem("pyquest_xp", String(nextXp));
        return nextXp;
      });
    }

    setCompletedLessonIds((prev) => {
      const updated = prev.includes(lessonId) ? prev : [...prev, lessonId];
      localStorage.setItem("pyquest_completed_lessons", JSON.stringify(updated));
      return updated;
    });

    setSavedLessonDrafts((prev) => ({
      ...prev,
      [lessonId]: { code_submitted: codeSubmitted, hints_used: hintsUsed },
    }));

    try {
      const res = await api.updateLessonProgress(activeLevelId, lessonId, hintsUsed, codeSubmitted);
      if (res?.total_xp !== undefined) {
        setXp(res.total_xp);
        localStorage.setItem("pyquest_xp", String(res.total_xp));
      }
    } catch {
      queuePendingSync("complete_lesson", {
        levelId: activeLevelId,
        lessonId,
        hintsUsed,
        codeSubmitted,
      });
    }
  };

  const handleCompleteTest = async (
    scorePercentage: number,
    _accuracy: number,
    hintsUsed: number,
    timeSeconds: number,
    _weakTopics: string[],
    answers: Array<{ question_id: string; topic: string; given_answer: any; correct: boolean }>
  ) => {
    const passed = scorePercentage >= 70;
    const stars = scorePercentage >= 90 ? 3 : scorePercentage >= 80 ? 2 : scorePercentage >= 70 ? 1 : 0;

    // Update local state immediately
    setLevelProgressMap((prev) => {
      const current = prev[activeLevelId] || { status: "unlocked", stars: 0, best_score: 0 };
      const updated = {
        ...prev,
        [activeLevelId]: {
          status: passed ? ("completed" as const) : current.status,
          stars: Math.max(current.stars, stars),
          best_score: Math.max(current.best_score, scorePercentage),
        },
      };
      if (passed && activeLevelId < 15) {
        const next = updated[activeLevelId + 1] || { status: "locked", stars: 0, best_score: 0 };
        updated[activeLevelId + 1] = {
          ...next,
          status: next.status === "completed" ? "completed" : "unlocked",
        };
      }
      localStorage.setItem("pyquest_level_progress", JSON.stringify(updated));
      return updated;
    });

    if (passed) {
      setXp((prev) => {
        const nextXp = prev + 100 + Math.round(scorePercentage) + stars * 20;
        localStorage.setItem("pyquest_xp", String(nextXp));
        return nextXp;
      });
    }

    // Post to backend (with offline sync queue fallback)
    try {
      const res = await api.submitTest(activeLevelId, timeSeconds, hintsUsed, answers);
      if (res?.total_xp !== undefined) {
        setXp(res.total_xp);
        localStorage.setItem("pyquest_xp", String(res.total_xp));
      }
    } catch {
      queuePendingSync("submit_test", {
        levelId: activeLevelId,
        timeSeconds,
        hintsUsed,
        answers,
      });
    }
  };

  const activeLevel = getLevelById(activeLevelId) || allLevels[0];
  const activeLesson = activeLevel.lessons[activeLessonIndex] || activeLevel.lessons[0];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors flex flex-col font-sans">
      <Navbar
        xp={xp}
        streak={streak}
        studentName={studentName}
        onOpenTeacherDashboard={() => setShowTeacherModal(true)}
        onGoHome={() => setCurrentView(isTeacherMode ? "teacher_portal" : "map")}
        onLogout={isAuthenticated ? handleLogout : undefined}
        isTeacherMode={isTeacherMode}
        onOpenTeacherGuide={() => setCurrentView("teacher_portal")}
      />

      <main className="flex-1">
        {!isAuthenticated ? (
          <LoginPage
            onLoginSuccess={handleLoginSuccess}
            onTeacherLoginSuccess={handleTeacherLoginSuccess}
          />
        ) : currentView === "teacher_portal" ? (
          <TeacherPortalView
            onSwitchToStudentView={(lvlId, lsnIdx) => {
              if (lvlId !== undefined) setActiveLevelId(lvlId);
              if (lsnIdx !== undefined) {
                setActiveLessonIndex(lsnIdx);
                setCurrentView("lesson");
              } else {
                setCurrentView("map");
              }
            }}
            studentName={studentName}
            studentXp={xp}
            studentStreak={streak}
            levelProgressMap={levelProgressMap}
            onRefreshProgress={fetchInitialProgress}
          />
        ) : (
          <>
            {isTeacherMode && (
              <div className="bg-gradient-to-r from-amber-500/20 via-orange-500/15 to-indigo-500/20 border-b border-amber-500/40 px-4 py-2 flex items-center justify-between text-xs text-amber-200">
                <div className="flex items-center gap-2">
                  <span className="font-black text-amber-300">👨‍🏫 Instructor Mode Preview:</span>
                  <span className="text-slate-300">
                    Viewing Student Experience as <strong className="text-white">{studentName}</strong>
                  </span>
                </div>
                <button
                  onClick={() => setCurrentView("teacher_portal")}
                  className="px-3 py-1 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs flex items-center gap-1 cursor-pointer transition-all shadow-sm"
                >
                  <span>Back to Teacher Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {currentView === "map" && (
              <LevelMapPage
                levels={allLevels}
                levelProgressMap={levelProgressMap}
                completedLessonIds={completedLessonIds}
                studentName={studentName}
                onSelectLevelLesson={handleStartLesson}
                onSelectLevelTest={handleStartTest}
                onOpenCertificates={() => setShowCertModal(true)}
                onOpenSyllabus={() => setShowSyllabusModal(true)}
              />
            )}

            {currentView === "lesson" && (
              <LessonSplitView
                lesson={activeLesson}
                levelTitle={activeLevel.title}
                levelId={activeLevel.id}
                lessonIndex={activeLessonIndex}
                totalLessons={activeLevel.lessons.length}
                allLessonIdsInLevel={activeLevel.lessons.map((l) => l.id)}
                completedLessonIds={completedLessonIds}
                savedDraft={savedLessonDrafts[activeLesson.id]}
                onDraftSynced={(lessonId, codeSubmitted, hintsUsed) => {
                  setSavedLessonDrafts((prev) => ({
                    ...prev,
                    [lessonId]: { code_submitted: codeSubmitted, hints_used: hintsUsed },
                  }));
                }}
                studentName={studentName}
                hasPrev={activeLessonIndex > 0}
                hasNext={activeLessonIndex < activeLevel.lessons.length - 1}
                onPrevLesson={() => setActiveLessonIndex((prev) => prev - 1)}
                onNextLesson={() => setActiveLessonIndex((prev) => prev + 1)}
                onCompleteLesson={handleCompleteLesson}
                onBackToMap={() => setCurrentView("map")}
                onStartTest={() => handleStartTest(activeLevelId)}
              />
            )}

            {currentView === "test" && (
              <TestRunner
                levelId={activeLevelId}
                levelTitle={activeLevel.title}
                questions={testQuestions}
                onCompleteTest={handleCompleteTest}
                onBackToMap={() => setCurrentView("map")}
                onRetake={() => handleStartTest(activeLevelId, true)}
              />
            )}
          </>
        )}
      </main>

      {/* Parent / Teacher PIN Modal */}
      {showTeacherModal && (
        <ParentTeacherModal
          onClose={() => setShowTeacherModal(false)}
          onRefreshProgress={fetchInitialProgress}
          onOpenTeacherGuide={() => {
            setShowTeacherModal(false);
            setIsTeacherMode(true);
            setCurrentView("teacher_portal");
          }}
        />
      )}

      {/* Stage Certificate Modal */}
      {showCertModal && (
        <CertificateModal
          studentName={studentName}
          onClose={() => setShowCertModal(false)}
        />
      )}

      {/* Skills & Syllabus Roadmap Modal */}
      {showSyllabusModal && (
        <SyllabusModal
          onClose={() => setShowSyllabusModal(false)}
          completedLevelIds={Object.entries(levelProgressMap)
            .filter(([_, data]) => data.status === "completed")
            .map(([id]) => Number(id))}
          currentTrack={studyTrack}
          onSelectTrack={(track) => setStudyTrack(track)}
        />
      )}
    </div>
  );
}

export default App;
