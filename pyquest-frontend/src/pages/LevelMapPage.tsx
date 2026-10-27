import React, { useEffect } from "react";
import { Lock, Play, Award, CheckCircle2, Star, Sparkles, BookOpen, Compass, ArrowRight, ShieldCheck } from "lucide-react";
import { Level } from "../content/types";
import { soundManager } from "../services/audio";
import { speechService } from "../services/speechService";
import { TutorGuidance } from "../services/tutorGuidance";
import { OptimusTutorWidget } from "../components/tutor/OptimusTutorWidget";

interface LevelMapPageProps {
  levels: Level[];
  levelProgressMap: Record<number, { status: "locked" | "unlocked" | "completed"; stars: number; best_score: number }>;
  completedLessonIds: string[];
  studentName: string;
  onSelectLevelLesson: (levelId: number, lessonIndex: number) => void;
  onSelectLevelTest: (levelId: number) => void;
  onOpenCertificates: () => void;
  onOpenSyllabus: () => void;
}

export const LevelMapPage: React.FC<LevelMapPageProps> = ({
  levels,
  levelProgressMap,
  completedLessonIds,
  studentName,
  onSelectLevelLesson,
  onSelectLevelTest,
  onOpenCertificates,
  onOpenSyllabus,
}) => {
  // Find currently active level (first unlocked level that isn't completed yet, or Level 1)
  const activeLevel =
    levels.find((lvl) => {
      const p = levelProgressMap[lvl.id];
      return p?.status === "unlocked";
    }) || levels[0];

  const activeLevelLessons = activeLevel?.lessons || [];
  const completedInActive = activeLevelLessons.filter((l) => completedLessonIds.includes(l.id)).length;
  const nextLessonIndex = Math.max(
    0,
    activeLevelLessons.findIndex((l) => !completedLessonIds.includes(l.id))
  );
  const activeLevelAllDone = completedInActive >= activeLevelLessons.length && activeLevelLessons.length > 0;

  const defaultTutorGreeting = TutorGuidance.getHomeMapWelcome(
    studentName,
    activeLevel.id,
    completedInActive,
    activeLevelLessons.length
  );

  // Announce welcome message once when student enters the map (if narration is on)
  useEffect(() => {
    speechService.speak(defaultTutorGreeting, { priority: "normal" });
    return () => {
      speechService.stop();
    };
  }, [activeLevel.id, completedInActive]);

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 sm:py-8 space-y-8 sm:space-y-10">
      {/* Hero Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-800 via-purple-800 to-cyan-700 p-6 sm:p-8 text-white shadow-xl border border-indigo-400/20">
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-400/20 backdrop-blur-xs text-xs font-bold uppercase tracking-wider text-cyan-200 border border-cyan-400/30">
              <Sparkles className="w-3.5 h-3.5 fill-cyan-300" />
              <span>{studentName} • Python Learning Path</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight">
              Welcome back, {studentName.split(" ")[0]}! 🚀
            </h1>

            <p className="text-xs sm:text-sm text-indigo-100/90 leading-relaxed">
              Your next goal: <strong className="text-cyan-200">Level {activeLevel.id}: {activeLevel.title}</strong>. Complete all 5 interactive lessons to unlock the Level Test.
            </p>

            {/* Primary Action Button (Clear next step for beginners) */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              {activeLevelAllDone ? (
                <button
                  onClick={() => {
                    soundManager.playClick();
                    onSelectLevelTest(activeLevel.id);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-slate-950 font-black text-xs sm:text-sm shadow-lg hover:scale-105 transition-all cursor-pointer animate-pulse"
                >
                  <Play className="w-4 h-4 fill-slate-950" />
                  <span>Take Level {activeLevel.id} Test!</span>
                </button>
              ) : (
                <button
                  onClick={() => {
                    soundManager.playClick();
                    onSelectLevelLesson(activeLevel.id, nextLessonIndex);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-white text-indigo-900 hover:bg-cyan-50 font-black text-xs sm:text-sm shadow-lg hover:scale-105 transition-all cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-indigo-900" />
                  <span>
                    Resume: Lesson {nextLessonIndex + 1} of {activeLevelLessons.length}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}

              <button
                onClick={() => {
                  soundManager.playClick();
                  onOpenSyllabus();
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-white/10 hover:bg-white/20 backdrop-blur-md text-white text-xs font-bold border border-white/20 transition-all cursor-pointer"
              >
                <Compass className="w-3.5 h-3.5 text-cyan-300" />
                <span>Skills Syllabus</span>
              </button>

              <button
                onClick={() => {
                  soundManager.playClick();
                  onOpenCertificates();
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-white/10 hover:bg-white/20 backdrop-blur-md text-white text-xs font-bold border border-white/20 transition-all cursor-pointer"
              >
                <Award className="w-3.5 h-3.5 text-amber-300" />
                <span>Certificates</span>
              </button>
            </div>
          </div>

          {/* Quick Stats Pill */}
          <div className="flex md:flex-col gap-2 shrink-0 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 text-center">
            <div>
              <span className="text-[11px] uppercase tracking-wider text-cyan-200 font-bold block">
                Lessons Completed
              </span>
              <span className="text-xl sm:text-2xl font-black text-white">
                {completedLessonIds.length} <span className="text-xs text-indigo-200 font-normal">/ 75</span>
              </span>
            </div>
            <div className="pt-1 md:border-t md:border-white/10">
              <span className="text-[11px] uppercase tracking-wider text-amber-200 font-bold block">
                Current Level
              </span>
              <span className="text-sm font-black text-amber-300">
                Level {activeLevel.id} of 15
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Optimus-Py Interactive Tutor Voice Widget */}
      <OptimusTutorWidget
        studentName={studentName}
        defaultMessage={defaultTutorGreeting}
      />

      {/* Level Path Trail */}
      <div className="space-y-6">
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
          <h2 className="text-lg sm:text-xl font-black text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <span>🗺️ The 15-Level Python Quest</span>
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400 font-semibold">
            Complete all 5 lessons → Unlock Level Test
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {levels.map((level) => {
            const progress = levelProgressMap[level.id] || {
              status: level.id === 1 ? "unlocked" : "locked",
              stars: 0,
              best_score: 0,
            };
            const isLocked = progress.status === "locked";
            const isCompleted = progress.status === "completed";
            const isCurrentActive = level.id === activeLevel.id && !isCompleted;

            // Count completed lessons in this level
            const completedCount = level.lessons.filter((l) =>
              completedLessonIds.includes(l.id)
            ).length;
            const allLessonsDone = completedCount >= level.lessons.length && level.lessons.length > 0;

            return (
              <div
                key={level.id}
                className={`flex flex-col rounded-3xl p-5 border transition-all ${
                  isLocked
                    ? "bg-slate-100/60 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800/80 opacity-70"
                    : isCompleted
                    ? "bg-white dark:bg-slate-900 border-emerald-300 dark:border-emerald-800 shadow-md hover:shadow-xl hover:-translate-y-1"
                    : isCurrentActive
                    ? "bg-white dark:bg-slate-900 border-indigo-500 dark:border-indigo-500 shadow-xl ring-2 ring-indigo-500/30 hover:-translate-y-1"
                    : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-md hover:shadow-lg hover:-translate-y-1"
                }`}
              >
                {/* Level Header Badge */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-sm ${
                        isLocked
                          ? "bg-slate-200 dark:bg-slate-800 text-slate-400"
                          : `bg-gradient-to-tr ${level.badge.color} text-white`
                      }`}
                    >
                      {isLocked ? <Lock className="w-5 h-5" /> : level.badge.icon}
                    </div>

                    <div>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-xs font-black text-indigo-600 dark:text-indigo-400">
                          LEVEL {level.id}
                        </span>
                        {isCompleted && (
                          <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-1.5 py-0.5 rounded-full">
                            <CheckCircle2 className="w-3 h-3" />
                            Completed
                          </span>
                        )}
                        {isCurrentActive && (
                          <span className="inline-flex items-center gap-0.5 text-[10px] font-extrabold text-indigo-600 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/60 px-1.5 py-0.5 rounded-full border border-indigo-200 dark:border-indigo-800">
                            Current Goal
                          </span>
                        )}
                      </div>
                      <h3 className="font-extrabold text-sm text-slate-800 dark:text-slate-100 leading-tight">
                        {level.title}
                      </h3>
                    </div>
                  </div>

                  {/* Stars earned */}
                  {!isLocked && (
                    <div className="flex gap-0.5 text-xs">
                      {[1, 2, 3].map((s) => (
                        <span
                          key={s}
                          className={s <= progress.stars ? "opacity-100" : "opacity-25 grayscale"}
                        >
                          ⭐
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Theme & Story prompt */}
                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mb-2 leading-relaxed">
                  {level.theme} — {level.description}
                </p>

                {/* Lesson Progress Indicator */}
                {!isLocked && (
                  <div className="mb-4 space-y-1">
                    <div className="flex justify-between text-[11px] font-bold text-slate-500 dark:text-slate-400">
                      <span>Lessons Completed:</span>
                      <span className={allLessonsDone ? "text-emerald-500 font-extrabold" : "text-indigo-500"}>
                        {Math.min(completedCount, level.lessons.length)} / {level.lessons.length}
                      </span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          allLessonsDone ? "bg-emerald-500" : "bg-indigo-600"
                        }`}
                        style={{
                          width: `${Math.min((completedCount / level.lessons.length) * 100, 100)}%`,
                        }}
                      />
                    </div>
                  </div>
                )}

                {/* Level Action Buttons */}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center gap-2 mt-auto">
                  {isLocked ? (
                    <div className="w-full py-2 text-center text-xs font-semibold text-slate-400 flex items-center justify-center gap-1.5 bg-slate-200/50 dark:bg-slate-800/50 rounded-xl">
                      <Lock className="w-3.5 h-3.5" />
                      <span>Pass Level {level.id - 1} test to unlock</span>
                    </div>
                  ) : (
                    <>
                      {/* 1. Lessons Button */}
                      <button
                        onClick={() => {
                          soundManager.playClick();
                          const firstUnfinished = level.lessons.findIndex(
                            (l) => !completedLessonIds.includes(l.id)
                          );
                          onSelectLevelLesson(
                            level.id,
                            firstUnfinished >= 0 ? firstUnfinished : 0
                          );
                        }}
                        className={`flex-1 py-2 px-3 rounded-xl border font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                          isCurrentActive && !allLessonsDone
                            ? "bg-indigo-600 text-white hover:bg-indigo-700 border-indigo-600 shadow-sm"
                            : "bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-900 border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300"
                        }`}
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>
                          {allLessonsDone ? "Review Lessons" : `Learn (${completedCount}/${level.lessons.length})`}
                        </span>
                      </button>

                      {/* 2. Take Test Button (Locked until all 5 lessons finished!) */}
                      {allLessonsDone ? (
                        <button
                          onClick={() => {
                            soundManager.playClick();
                            onSelectLevelTest(level.id);
                          }}
                          className="flex-1 py-2 px-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-white font-black text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-md transition-all animate-pulse"
                        >
                          <Play className="w-3.5 h-3.5 fill-white" />
                          <span>Take Test!</span>
                        </button>
                      ) : (
                        <div
                          title="Complete all 5 lessons to unlock the Level Test!"
                          className="flex-1 py-2 px-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/70 text-slate-400 dark:text-slate-500 font-bold text-[11px] flex items-center justify-center gap-1 cursor-not-allowed select-none"
                        >
                          <Lock className="w-3 h-3" />
                          <span>Test Locked</span>
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
