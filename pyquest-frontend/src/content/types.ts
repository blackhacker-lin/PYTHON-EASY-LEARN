// PyQuest Core Content & State Types

export type QuestionType =
  | "mcq"
  | "fill_blank"
  | "predict_output"
  | "find_bug"
  | "write_code";

export type GradingStrategy =
  | "exact_output"
  | "normalized_output"
  | "function_return"
  | "behavioral_multi_input"
  | "regex_pattern";

export interface TestCase {
  input?: string;
  expectedOutput: string;
  description: string;
  hidden?: boolean;
  strategy?: GradingStrategy;
  functionName?: string;
  functionArgs?: any[];
  expectedReturn?: any;
}

export interface Question {
  id: string;
  levelId: number;
  topic: string;
  type: QuestionType;
  prompt: string;
  codeSnippet?: string;
  options?: string[]; // for mcq
  correctAnswer: string | number; // option index or exact string
  explanation: string;
  starterCode?: string; // for write_code & find_bug
  testCases?: TestCase[]; // for write_code
}

export interface PredictChallenge {
  codeSnippet: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface LessonRecap {
  keyRules: string[];
  commonMistakes: string[];
}

export interface WorkedExample {
  title: string;
  code: string;
  expectedOutput: string;
  explanation: string;
}

export interface MasteryCriteria {
  criteria: string[];
  minimumScorePercent?: number;
}

export interface Lesson {
  id: string;
  title: string;
  estimatedMinutes: number; // 3-5 mins
  prerequisites?: string[]; // Prior skills required
  learningObjectives?: string[]; // Part A: Clear, measurable goals
  relatableStory: string; // Part B: Real-world hook / analogy
  analogyBoundary?: string; // Part B: Real-world limit of the analogy
  conceptExplanation: string; // Part C: Clear breakdown of the idea
  workedExample?: WorkedExample; // Part D: Verified sample code + output
  predictChallenge?: PredictChallenge; // Part E: Interactive prediction challenge
  guidedSteps?: string[]; // Part G: Guided scaffolding steps
  starterCode: string; // Part F & H: Practice & Mission starter code
  solutionCode: string;
  hints: string[]; // progressive hints
  testCases: TestCase[]; // Part H: Behavioral automated tests
  recap?: LessonRecap; // Part J: Rules and pitfalls cheat sheet
  masteryCriteria?: MasteryCriteria; // Part K: Mastery decision criteria
}

export interface BadgeInfo {
  name: string;
  icon: string;
  color: string;
  description: string;
}

export interface Level {
  id: number;
  title: string;
  slug: string;
  stage: "Beginner" | "Intermediate" | "Advanced";
  theme: string;
  mascotGreeting: string;
  description: string;
  badge: BadgeInfo;
  lessons: Lesson[];
  questionBank: Question[]; // >= 40 questions per level
}

export interface ExecutionStep {
  line: number;
  locals: Record<string, string | number | boolean | object>;
  output: string;
}

export interface RunResult {
  success: boolean;
  output: string;
  error?: string;
  friendlyError?: {
    title: string;
    friendlyMessage: string;
    tip: string;
    lineNumber?: number;
  };
  traceSteps?: ExecutionStep[];
  executionTimeMs?: number;
}
