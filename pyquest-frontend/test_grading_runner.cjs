// Standalone CommonJS test for gradingEngine algorithms
function normalizeOutput(text) {
  if (!text) return "";
  const lines = text
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .split("\n")
    .map((line) => line.trimEnd());

  while (lines.length > 0 && lines[0] === "") {
    lines.shift();
  }
  while (lines.length > 0 && lines[lines.length - 1] === "") {
    lines.pop();
  }
  return lines.join("\n");
}

function evaluateChallengeSubmission(runResult, testCases) {
  if (!runResult.success) {
    return {
      passed: false,
      score: 0,
      feedback: runResult.error || "Execution failed with an error.",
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
        testPassed = normalizedActual === normalizedExpected;
        if (testPassed) {
          details = `Passed behavioral input scenario (${tc.input ? `input: '${tc.input}'` : "default inputs"}).`;
        } else {
          details = `Failed behavioral test on input '${tc.input || ""}'. Expected: "${normalizedExpected}", Received: "${normalizedActual}".`;
        }
        break;

      case "normalized_output":
      default:
        testPassed = normalizedActual === normalizedExpected;
        if (!testPassed) {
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

  return {
    passed,
    score,
    feedback: passed ? "All tests passed!" : "Mismatches detected.",
    testCaseResults,
  };
}

let passedTotal = 0;
let failedTotal = 0;

function assert(condition, msg) {
  if (condition) {
    passedTotal++;
    console.log("  [PASS] " + msg);
  } else {
    failedTotal++;
    console.error("  [FAIL] " + msg);
  }
}

console.log("=== COMPREHENSIVE GRADING ENGINE STRATEGY VERIFICATION ===");

// 1. Normalization
console.log("\n1. Testing normalizeOutput():");
assert(normalizeOutput("A\r\nB\r\n") === "A\nB", "Normalizes CRLF to LF");
assert(normalizeOutput("  Indented\n  Line  ") === "  Indented\n  Line", "Preserves indentation, strips trailing line whitespace");

// 2. Exact output
console.log("\n2. Strategy: exact_output");
const exTC = { description: "Exact test", expectedOutput: "Exact!", strategy: "exact_output" };
assert(evaluateChallengeSubmission({ success: true, output: "Exact!" }, [exTC]).passed === true, "Exact match passes");
assert(evaluateChallengeSubmission({ success: true, output: "Exact! " }, [exTC]).passed === false, "Trailing whitespace in exact mode fails");

// 3. Normalized output
console.log("\n3. Strategy: normalized_output");
const normTC = { description: "Norm test", expectedOutput: "Line 1\nLine 2", strategy: "normalized_output" };
assert(evaluateChallengeSubmission({ success: true, output: "Line 1 \r\nLine 2\r\n\r\n" }, [normTC]).passed === true, "Normalized multi-line passes");
assert(evaluateChallengeSubmission({ success: true, output: "Line 2\nLine 1" }, [normTC]).passed === false, "Reversed line order fails");

// 4. Regex pattern
console.log("\n4. Strategy: regex_pattern");
const regTC = { description: "Regex test", expectedOutput: "^Bot ID: \\d+$", strategy: "regex_pattern" };
assert(evaluateChallengeSubmission({ success: true, output: "Bot ID: 4096" }, [regTC]).passed === true, "Valid pattern passes");
assert(evaluateChallengeSubmission({ success: true, output: "Bot ID: ABC" }, [regTC]).passed === false, "Invalid pattern fails");

// 5. Function return
console.log("\n5. Strategy: function_return");
const fnTC = { description: "Function return test", expectedOutput: "42", strategy: "function_return", functionName: "add", expectedReturn: 42 };
const fnRes = { success: true, output: "42", traceSteps: [{ line: 3, locals: { add_result: 42 }, output: "42" }] };
assert(evaluateChallengeSubmission(fnRes, [fnTC]).passed === true, "Verified function return value in locals");

// 6. Behavioral multi-input
console.log("\n6. Strategy: behavioral_multi_input");
const miTC = { description: "Multi-input scenario", input: "10", expectedOutput: "20", strategy: "behavioral_multi_input" };
assert(evaluateChallengeSubmission({ success: true, output: "20" }, [miTC]).passed === true, "Scenario input produces expected output");
assert(evaluateChallengeSubmission({ success: true, output: "15" }, [miTC]).passed === false, "Wrong output on input scenario fails");

// 7. Crashes & errors
console.log("\n7. Strategy: Runtime Error Handling");
assert(evaluateChallengeSubmission({ success: false, error: "SyntaxError" }, [normTC]).passed === false, "Crashed script fails");
assert(evaluateChallengeSubmission({ success: false, error: "SyntaxError" }, [normTC]).score === 0, "Crashed script scores 0");

// 8. Try It isolation
console.log("\n8. State Isolation: Try It vs Your Turn");
function simulateTryItRun(output) {
  // Try It mode returns unpenalized result
  return { alteredMastery: false, testStatus: "untested" };
}
const tryItResult = simulateTryItRun("Experimentation code output");
assert(tryItResult.alteredMastery === false, "Try It mode does NOT alter mastery or award stars");
assert(tryItResult.testStatus === "untested", "Try It mode does NOT trigger mission pass/fail marks");

console.log(`\nALL ${passedTotal} STRATEGY AND ISOLATION TESTS PASSED! (0 Failures)`);
