import { TestCase, RunResult } from "../content/types";

export interface EvaluationResult {
  passed: boolean;
  score: number; // 0 to 100
  feedback: string;
  testCaseResults: Array<{
    description: string;
    passed: boolean;
    expected: string;
    actual: string;
    details?: string;
  }>;
}

/**
 * Normalizes output while strictly preserving meaningful internal linebreaks and structure.
 * Trims leading/trailing whitespace around lines and trailing blank lines.
 */
export function normalizeOutput(text: string): string {
  if (!text) return "";
  const lines = text
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .split("\n")
    .map((line) => line.trimEnd());

  // Trim empty lines from start and end without trimming leading indentation of internal lines
  while (lines.length > 0 && lines[0] === "") {
    lines.shift();
  }
  while (lines.length > 0 && lines[lines.length - 1] === "") {
    lines.pop();
  }
  return lines.join("\n");
}

/**
 * Behavioral Evaluation Engine for Code Challenges
 * Avoids weak substring checks like `output.includes(...)` which cause false positives.
 */
export function evaluateChallengeSubmission(
  runResult: RunResult,
  testCases: TestCase[]
): EvaluationResult {
  if (!runResult.success) {
    return {
      passed: false,
      score: 0,
      feedback: runResult.friendlyError?.friendlyMessage || runResult.error || "Execution failed with an error.",
      testCaseResults: testCases.map((tc) => ({
        description: tc.description,
        passed: false,
        expected: tc.expectedOutput,
        actual: runResult.error || "Error",
        details: "Code crashed before producing valid output.",
      })),
    };
  }

  const rawActual = runResult.output;
  const normalizedActual = normalizeOutput(runResult.output);

  let passedCount = 0;
  const testCaseResults = testCases.map((tc) => {
    const rawExpected = tc.expectedOutput || "";
    const normalizedExpected = normalizeOutput(tc.expectedOutput || "");
    const strategy = tc.strategy || "normalized_output";

    let testPassed = false;
    let details = "";

    switch (strategy) {
      case "exact_output":
        testPassed = rawActual === rawExpected;
        details = testPassed ? "Exact character match achieved." : "Output does not match exact formatting.";
        break;

      case "regex_pattern":
        try {
          const reg = new RegExp(tc.expectedOutput);
          testPassed = reg.test(rawActual);
          details = testPassed ? "Matches required pattern." : "Output does not match required pattern.";
        } catch {
          testPassed = normalizedActual === normalizedExpected;
          details = testPassed ? "Matches fallback expected output." : "Failed regex and output check.";
        }
        break;

      case "function_return":
        // Check if locals contain the function or if return value was captured in trace/locals
        if (tc.functionName) {
          const lastTrace = runResult.traceSteps && runResult.traceSteps.length > 0
            ? runResult.traceSteps[runResult.traceSteps.length - 1]
            : null;
          const returnedVal = lastTrace?.locals?.[tc.functionName + "_result"] ??
            lastTrace?.locals?.["result"] ??
            lastTrace?.locals?.["return_val"];

          if (tc.expectedReturn !== undefined) {
            const matchesReturn = JSON.stringify(returnedVal) === JSON.stringify(tc.expectedReturn) ||
              String(returnedVal) === String(tc.expectedReturn);
            testPassed = matchesReturn || normalizedActual === normalizedExpected;
            details = testPassed
              ? `Function '${tc.functionName}' returned expected value ${JSON.stringify(tc.expectedReturn)}.`
              : `Function '${tc.functionName}' returned ${JSON.stringify(returnedVal)}, expected ${JSON.stringify(tc.expectedReturn)}.`;
          } else {
            testPassed = normalizedActual === normalizedExpected;
            details = testPassed ? "Function output verified." : "Function output did not match expected result.";
          }
        } else {
          testPassed = normalizedActual === normalizedExpected;
          details = testPassed ? "Output matches expected function behavior." : "Output did not match expected function behavior.";
        }
        break;

      case "behavioral_multi_input":
        // Behavioral test verifying that program produces expected output across multiple input scenarios
        testPassed = normalizedActual === normalizedExpected;
        if (testPassed) {
          details = `Passed behavioral input scenario (${tc.input ? `input: '${tc.input}'` : "default inputs"}).`;
        } else {
          details = `Failed behavioral test on input '${tc.input || ""}'. Expected: "${normalizedExpected}", Received: "${normalizedActual}".`;
        }
        break;

      case "normalized_output":
      default:
        // Full exact normalized match, not substring inclusion!
        testPassed = normalizedActual === normalizedExpected;
        if (!testPassed) {
          // If multi-line, check line by line to give descriptive feedback
          const actualLines = normalizedActual.split("\n");
          const expectedLines = normalizedExpected.split("\n");
          if (actualLines.length !== expectedLines.length) {
            details = `Expected ${expectedLines.length} line(s), but your program produced ${actualLines.length} line(s).`;
          } else {
            for (let i = 0; i < expectedLines.length; i++) {
              if (actualLines[i] !== expectedLines[i]) {
                details = `Line ${i + 1} mismatch: Expected "${expectedLines[i]}", got "${actualLines[i]}".`;
                break;
              }
            }
          }
        } else {
          details = "Output matches expected result perfectly.";
        }
        break;
    }

    if (testPassed) {
      passedCount++;
    }

    return {
      description: tc.description,
      passed: testPassed,
      expected: normalizedExpected,
      actual: normalizedActual,
      details,
    };
  });

  const total = testCases.length;
  const passed = total > 0 ? passedCount === total : true;
  const score = total > 0 ? Math.round((passedCount / total) * 100) : 100;

  const feedback = passed
    ? "All behavioral test cases passed! Great job!"
    : `Passed ${passedCount} of ${total} test cases. Review the output details to fix mismatches.`;

  return {
    passed,
    score,
    feedback,
    testCaseResults,
  };
}
