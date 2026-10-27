// Optimus-Py AI Tutor Guidance Engine
// Generates contextual, patient, friendly pedagogical speech for Python learners (Grade 8+ and beginners).
// Uses short sentences, clear instructions, positive reinforcement, and actionable feedback.

import { Lesson } from "../content/types";

export class TutorGuidance {
  /**
   * Spoken orientation when a student opens a lesson.
   */
  public static getLessonIntroduction(lesson: Lesson, lessonIndex: number, totalLessons: number, studentName: string): string {
    const firstName = studentName.split(" ")[0] || "there";
    return `Welcome, ${firstName}, to Lesson ${lessonIndex + 1}: ${lesson.title}! Read the simple explanation, check the worked example, then try running it in the editor.`;
  }

  /**
   * Spoken instruction when student clicks on a lesson tab (Learn, Try It, Your Turn).
   */
  public static getTabGuidance(tab: "learn" | "try_it" | "your_turn", lesson: Lesson): string {
    switch (tab) {
      case "learn":
        return `Take your time to understand this concept. When you are ready, test the code in Try It.`;
      case "try_it":
        return `Welcome to the sandbox! Feel free to experiment and click Run Code to see what happens. Mistakes here do not affect your score.`;
      case "your_turn":
        return `Your turn! Write the code to solve this mission. When you are ready, click Run and Check Mission.`;
    }
  }

  /**
   * Spoken guidance when a student unlocks a progressive hint.
   */
  public static getHintGuidance(hintLevel: number, totalHints: number, hintText?: string): string {
    if (hintText && hintText.length < 120) {
      return `Here is Hint ${hintLevel}: ${hintText}`;
    }
    return `Here is Hint ${hintLevel} of ${totalHints}. Take it step by step, and try it in the editor.`;
  }

  /**
   * Spoken feedback when a mission or test submission is evaluated.
   * Only called AFTER grading completes!
   */
  public static getSubmissionFeedback(
    passed: boolean,
    details?: {
      studentName?: string;
      hasNextLesson?: boolean;
      errorType?: string;
    }
  ): string {
    const firstName = details?.studentName?.split(" ")[0] || "there";
    if (passed) {
      if (details?.hasNextLesson) {
        return `Excellent work, ${firstName}! Your code produced the expected result. You are ready for the next challenge!`;
      } else {
        return `Fantastic job, ${firstName}! You have completed all lessons in this level. The Main Level Test is now unlocked!`;
      }
    } else {
      if (details?.errorType === "syntax") {
        return `Not quite yet. Check for matching brackets and quotation marks, then try again. You can do this!`;
      }
      return `Not quite yet. That is completely okay! Check your spelling and output, then run it again.`;
    }
  }

  /**
   * Spoken orientation when student views the Level Map (Home).
   */
  public static getHomeMapWelcome(
    studentName: string,
    unlockedLevelId: number,
    completedCount: number,
    totalLessons: number
  ): string {
    const firstName = studentName.split(" ")[0] || "Friend";
    if (completedCount === 0) {
      return `Welcome, ${firstName}! You are starting Level ${unlockedLevelId}. Complete all five lessons to unlock the Level Test. Let's begin!`;
    } else if (completedCount >= totalLessons) {
      return `Welcome back, ${firstName}! All lessons in Level ${unlockedLevelId} are complete. You are ready to take the Main Level Test!`;
    } else {
      return `Welcome back, ${firstName}! You have completed ${completedCount} of ${totalLessons} lessons in Level ${unlockedLevelId}. Let's continue where you left off.`;
    }
  }

  /**
   * Spoken cheer-up encouragement.
   */
  public static getCheerUpMessage(studentName: string): string {
    const firstName = studentName.split(" ")[0] || "friend";
    const messages = [
      `Keep going, ${firstName}! Every great programmer started by learning one step at a time. I believe in you!`,
      `You are doing wonderful, ${firstName}! Coding takes patience and practice. Take a deep breath and keep building!`,
      `Great effort, ${firstName}! Making mistakes is how our brain learns to code. You are getting sharper with every lesson!`,
      `Believe in yourself, ${firstName}! You have what it takes to master Python. Let's solve the next challenge together!`,
    ];
    return messages[Math.floor(Math.random() * messages.length)];
  }

  /**
   * Spoken explanation of course rules.
   */
  public static getCourseRules(studentName: string): string {
    const firstName = studentName.split(" ")[0] || "student";
    return `Here is how PyQuest works, ${firstName}: Each level has five interactive lessons. In Try It mode, you can freely experiment without any penalties. In Your Turn mode, you complete the coding mission. Once you finish all five lessons, the Level Test unlocks!`;
  }
}
