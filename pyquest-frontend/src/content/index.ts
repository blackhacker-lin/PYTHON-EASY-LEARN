import { Level, Question } from "./types";
import { level01 } from "./levels/level01";
import { level02 } from "./levels/level02";
import { level03 } from "./levels/level03";
import { level04 } from "./levels/level04";
import { level05 } from "./levels/level05";
import { level06 } from "./levels/level06";
import { level07 } from "./levels/level07";
import { level08 } from "./levels/level08";
import { level09 } from "./levels/level09";
import { level10 } from "./levels/level10";
import { level11 } from "./levels/level11";
import { level12 } from "./levels/level12";
import { level13 } from "./levels/level13";
import { level14 } from "./levels/level14";
import { level15 } from "./levels/level15";

// Map of all initialized levels
const levelMap: Record<number, Level> = {
  1: level01,
  2: level02,
  3: level03,
  4: level04,
  5: level05,
  6: level06,
  7: level07,
  8: level08,
  9: level09,
  10: level10,
  11: level11,
  12: level12,
  13: level13,
  14: level14,
  15: level15,
};

export function getAllLevels(): Level[] {
  return Object.values(levelMap);
}

export function getLevelById(id: number): Level | undefined {
  return levelMap[id];
}

/**
 * Selects a randomized, balanced test paper of 15 questions from the 40-question bank
 * Ensures each test retake gets a fresh randomized set!
 */
export function getRandomQuestionsForTest(levelId: number, count: number = 15): Question[] {
  const level = getLevelById(levelId);
  if (!level || !level.questionBank || level.questionBank.length === 0) {
    return [];
  }

  // Shuffle copy of the questions
  const shuffled = [...level.questionBank].sort(() => 0.5 - Math.random());

  // Group by question type to ensure a rich diverse mix
  const mcqs = shuffled.filter((q) => q.type === "mcq");
  const fillBlanks = shuffled.filter((q) => q.type === "fill_blank");
  const predicts = shuffled.filter((q) => q.type === "predict_output");
  const bugs = shuffled.filter((q) => q.type === "find_bug");
  const codeWrites = shuffled.filter((q) => q.type === "write_code");

  const selected: Question[] = [];

  // Pick a healthy balanced assortment (e.g. 4 MCQ, 3 Fill, 3 Predict, 2 Bug, 3 Write)
  selected.push(...mcqs.slice(0, 4));
  selected.push(...fillBlanks.slice(0, 3));
  selected.push(...predicts.slice(0, 3));
  selected.push(...bugs.slice(0, 2));
  selected.push(...codeWrites.slice(0, 3));

  // If needed to reach requested count, fill with remaining shuffled items
  if (selected.length < count) {
    const selectedIds = new Set(selected.map((q) => q.id));
    for (const q of shuffled) {
      if (!selectedIds.has(q.id)) {
        selected.push(q);
        if (selected.length >= count) break;
      }
    }
  }

  // Final shuffle of the test paper order
  return selected.slice(0, count).sort(() => 0.5 - Math.random());
}

import allManualsData from "./all_manuals.json";

export function getOfflineManual(lessonId: string): any {
  return (allManualsData as Record<string, any>)[lessonId] || null;
}

export function getAllOfflineManualSummaries(): any[] {
  return Object.values(allManualsData).map((m: any) => ({
    lesson_id: m.lesson_id,
    level_id: m.level_id,
    level_title: m.level_title,
    lesson_title: m.lesson_title,
    topic: m.topic,
    estimated_duration_minutes: m.estimated_duration_minutes || 15,
    is_complete: true,
  }));
}
