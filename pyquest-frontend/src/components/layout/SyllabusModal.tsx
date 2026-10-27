import React, { useState } from "react";
import { BookOpen, X, Sparkles, CheckCircle2 } from "lucide-react";
import { getAllLevels } from "../../content";

export type StudyTrack = "7day" | "30day" | "intensive" | "quick";

interface SyllabusModalProps {
  onClose: () => void;
  completedLevelIds: number[];
  currentTrack?: StudyTrack;
  onSelectTrack?: (track: StudyTrack) => void;
}

export const SyllabusModal: React.FC<SyllabusModalProps> = ({
  onClose,
  completedLevelIds,
  currentTrack = "7day",
  onSelectTrack,
}) => {
  const levels = getAllLevels();
  const [selectedTrack, setSelectedTrack] = useState<StudyTrack>(
    () => (localStorage.getItem("pyquest_study_track") as StudyTrack) || currentTrack
  );

  const handleTrackChange = (track: StudyTrack) => {
    setSelectedTrack(track);
    localStorage.setItem("pyquest_study_track", track);
    if (onSelectTrack) onSelectTrack(track);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-4xl w-full max-h-[90vh] flex flex-col border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between shrink-0 bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-950/50 dark:to-purple-950/50">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-indigo-600 text-white shadow-md text-2xl">
              🤖
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-black text-slate-800 dark:text-slate-100">
                  Dev Mitran's 1-Week Python Mastery Roadmap
                </h2>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-cyan-100 text-cyan-800 dark:bg-cyan-900 dark:text-cyan-200">
                  7-Day Fast Track
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                From basic syntax to building playable video games in 7 days! 5 bite-sized lessons per level.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Level List */}
        <div className="p-6 overflow-y-auto flex-1 space-y-4">
          {/* Multi-Track Study Selector */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-950/40 dark:to-purple-950/40 border border-indigo-200 dark:border-indigo-800 text-xs text-indigo-900 dark:text-indigo-200 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="font-extrabold flex items-center gap-2 text-sm text-indigo-700 dark:text-indigo-300">
                <span>📅 Select Study Pace & Learning Track:</span>
              </div>
              <div className="flex items-center gap-1.5 bg-slate-200 dark:bg-slate-800 p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => handleTrackChange("7day")}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    selectedTrack === "7day"
                      ? "bg-indigo-600 text-white shadow-xs"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900"
                  }`}
                >
                  ⚡ 7-Day Sprint (Dev Mitran)
                </button>
                <button
                  type="button"
                  onClick={() => handleTrackChange("30day")}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    selectedTrack === "30day"
                      ? "bg-indigo-600 text-white shadow-xs"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900"
                  }`}
                >
                  🌟 30-Day Master Path (Standard)
                </button>
                <button
                  type="button"
                  onClick={() => handleTrackChange("intensive")}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    selectedTrack === "intensive"
                      ? "bg-indigo-600 text-white shadow-xs"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900"
                  }`}
                >
                  🚀 Intensive (90-120m/day)
                </button>
                <button
                  type="button"
                  onClick={() => handleTrackChange("quick")}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    selectedTrack === "quick"
                      ? "bg-indigo-600 text-white shadow-xs"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900"
                  }`}
                >
                  ☕ Quick Start (20m/day)
                </button>
              </div>
            </div>

            {/* 7-DAY ACCELERATED TRACK */}
            {selectedTrack === "7day" && (
              <div className="space-y-2">
                <div className="text-[11px] text-indigo-600 dark:text-indigo-300 font-semibold">
                  Dev Mitran's 1-Week Intensive Path: ~60-90 minutes daily. 2 levels per day with interactive practice.
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-medium">
                  <div className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-indigo-100 dark:border-indigo-900">
                    <strong className="block text-indigo-600 dark:text-indigo-400">Day 1:</strong>
                    Levels 1 & 2 (Hello Python, Variables & Types)
                  </div>
                  <div className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-indigo-100 dark:border-indigo-900">
                    <strong className="block text-indigo-600 dark:text-indigo-400">Day 2:</strong>
                    Levels 3 & 4 (Math, Logic & If/Else Decisions)
                  </div>
                  <div className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-indigo-100 dark:border-indigo-900">
                    <strong className="block text-indigo-600 dark:text-indigo-400">Day 3:</strong>
                    Levels 5 & 6 (Loops, Patterns & String Powers)
                  </div>
                  <div className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-indigo-100 dark:border-indigo-900">
                    <strong className="block text-indigo-600 dark:text-indigo-400">Day 4:</strong>
                    Levels 7 & 8 (Lists, Tuples & Dictionaries)
                  </div>
                  <div className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-indigo-100 dark:border-indigo-900">
                    <strong className="block text-indigo-600 dark:text-indigo-400">Day 5:</strong>
                    Levels 9 & 10 (Functions & Bug Debugging)
                  </div>
                  <div className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-indigo-100 dark:border-indigo-900">
                    <strong className="block text-indigo-600 dark:text-indigo-400">Day 6:</strong>
                    Levels 11–13 (Files, OOP Classes & Toolkit)
                  </div>
                  <div className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-indigo-100 dark:border-indigo-900 col-span-2">
                    <strong className="block text-emerald-600 dark:text-emerald-400">Day 7:</strong>
                    Levels 14 & 15 (Real Arcade Game Dev + Grandmaster Capstone!)
                  </div>
                </div>
              </div>
            )}

            {/* 30-DAY MASTER PATH */}
            {selectedTrack === "30day" && (
              <div className="space-y-2">
                <div className="text-[11px] text-indigo-600 dark:text-indigo-300 font-semibold">
                  Standard 30-Day Foundational Roadmap: 45–60 minutes daily. 2–3 lessons every day with built-in review and project milestones.
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-[11px] font-medium">
                  <div className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-indigo-100 dark:border-indigo-900">
                    <strong className="block text-indigo-600 dark:text-indigo-400">Days 1–5: Foundations</strong>
                    Levels 1 & 2 • First programs, print, comments, types, and input.
                  </div>
                  <div className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-indigo-100 dark:border-indigo-900">
                    <strong className="block text-indigo-600 dark:text-indigo-400">Days 6–10: Logic & Decisions</strong>
                    Levels 3 & 4 • Operators, comparisons, if/elif/else branch logic.
                  </div>
                  <div className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-indigo-100 dark:border-indigo-900">
                    <strong className="block text-indigo-600 dark:text-indigo-400">Days 11–15: Loops & Text</strong>
                    Levels 5 & 6 • for, while, range, string methods, slicing & ciphers.
                  </div>
                  <div className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-indigo-100 dark:border-indigo-900">
                    <strong className="block text-indigo-600 dark:text-indigo-400">Days 16–20: Data Structures</strong>
                    Levels 7 & 8 • Lists, tuples, key-value dictionaries & unique sets.
                  </div>
                  <div className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-indigo-100 dark:border-indigo-900">
                    <strong className="block text-indigo-600 dark:text-indigo-400">Days 21–25: Functions & Errors</strong>
                    Levels 9, 10 & 11 • def, parameters, return, try/except, and standard modules.
                  </div>
                  <div className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-indigo-100 dark:border-indigo-900">
                    <strong className="block text-emerald-600 dark:text-emerald-400">Days 26–30: OOP & Capstone</strong>
                    Levels 12–15 • Classes, game loops, text RPG, and final capstone project.
                  </div>
                </div>
              </div>
            )}

            {/* INTENSIVE TRACK */}
            {selectedTrack === "intensive" && (
              <div className="space-y-2">
                <div className="text-[11px] text-indigo-600 dark:text-indigo-300 font-semibold">
                  Intensive Bootcamp Path: 90–120 minutes daily. Covers 1 entire level (5 lessons + level test) per day, followed by 15 days of deep mini-projects and debugging clinics. No skipped prerequisites.
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-[11px] font-medium">
                  <div className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-indigo-100 dark:border-indigo-900">
                    <strong className="block text-indigo-600 dark:text-indigo-400">Week 1: Foundations Sprint</strong>
                    Levels 1 to 7 • Core syntax, types, logic, loops, strings, and collections with daily coding drills.
                  </div>
                  <div className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-indigo-100 dark:border-indigo-900">
                    <strong className="block text-indigo-600 dark:text-indigo-400">Week 2: Advanced Logic & OOP</strong>
                    Levels 8 to 13 • Dictionaries, functions, error handling, files, and classes with architecture labs.
                  </div>
                  <div className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-indigo-100 dark:border-indigo-900">
                    <strong className="block text-emerald-600 dark:text-emerald-400">Weeks 3–4: Game Dev & Capstone</strong>
                    Levels 14 & 15 • Full arcade game engine, capstone project, code review, and Grand Knight certification.
                  </div>
                </div>
              </div>
            )}

            {/* QUICK START TRACK */}
            {selectedTrack === "quick" && (
              <div className="space-y-2">
                <div className="text-[11px] text-indigo-600 dark:text-indigo-300 font-semibold">
                  Quick Start Track: 20–30 minutes daily. Complete 1 bite-sized lesson every day. Perfect for busy schedules and gentle introduction.
                </div>
                <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-indigo-100 dark:border-indigo-900 text-[11px]">
                  📌 At 1 lesson per day, you will master Python in 15 weeks with zero pressure, guaranteed retention, and 600 verified practice challenges.
                </div>
              </div>
            )}
          </div>

          <div className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200 flex items-center gap-2.5">
            <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
            <span>
              <strong>Learning Directive:</strong> In each level, first <strong>Learn with Examples</strong>, then experiment in <strong>Try It</strong> without penalties, and finish the mission in <strong>Your Turn</strong>! Completing all 5 lessons unlocks the <strong>Level Test</strong>.
            </span>
          </div>

          <div className="space-y-3">
            {levels.map((lvl) => {
              const isDone = completedLevelIds.includes(lvl.id);
              return (
                <div
                  key={lvl.id}
                  className={`p-4 rounded-2xl border transition-all ${
                    isDone
                      ? "bg-emerald-50/40 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800"
                      : "bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-900/60 flex items-center justify-center text-xl shrink-0">
                        {lvl.badge.icon}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-black text-indigo-600 dark:text-indigo-400">
                            LEVEL {lvl.id} • {lvl.stage}
                          </span>
                          {isDone && (
                            <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>Mastered</span>
                            </span>
                          )}
                        </div>
                        <h3 className="font-extrabold text-sm text-slate-800 dark:text-slate-100">
                          {lvl.title} — <span className="font-medium text-slate-500 dark:text-slate-400">{lvl.theme}</span>
                        </h3>
                      </div>
                    </div>

                    <span className="text-xs px-2.5 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 font-semibold shrink-0">
                      5 Lessons • 40 Questions
                    </span>
                  </div>

                  {/* Lessons Breakdown */}
                  <div className="mt-3 pt-3 border-t border-slate-200/60 dark:border-slate-800/60 grid grid-cols-1 sm:grid-cols-5 gap-2 text-xs">
                    {lvl.lessons.map((lesson, idx) => (
                      <div
                        key={lesson.id}
                        className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800"
                      >
                        <span className="font-bold text-slate-400 block text-[10px]">
                          Lesson {idx + 1}
                        </span>
                        <span className="font-semibold text-slate-700 dark:text-slate-300 line-clamp-1">
                          {lesson.title}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
