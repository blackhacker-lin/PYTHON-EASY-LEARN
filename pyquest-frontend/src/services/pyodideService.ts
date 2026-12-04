import { RunResult, ExecutionStep } from "../content/types";
import { translatePythonError } from "./errorTranslator";

/**
 * Formats JS runtime values in Python print style (e.g., true -> True, false -> False, null -> None).
 */
function formatPythonValue(val: any): string {
  if (val === true) return "True";
  if (val === false) return "False";
  if (val === null || val === undefined) return "None";
  if (Array.isArray(val)) return "[" + val.map((v) => (typeof v === "string" ? `'${v}'` : formatPythonValue(v))).join(", ") + "]";
  return String(val);
}

/**
 * Splits comma-separated arguments in a Python expression respecting quotes and parentheses.
 */
function splitTopLevelArgs(expr: string): string[] {
  const args: string[] = [];
  let current = "";
  let inSingle = false;
  let inDouble = false;
  let parenDepth = 0;
  let bracketDepth = 0;

  for (let i = 0; i < expr.length; i++) {
    const ch = expr[i];
    const prev = i > 0 ? expr[i - 1] : "";

    if (ch === "'" && !inDouble && prev !== "\\") {
      inSingle = !inSingle;
    } else if (ch === '"' && !inSingle && prev !== "\\") {
      inDouble = !inDouble;
    } else if (!inSingle && !inDouble) {
      if (ch === "(") parenDepth++;
      else if (ch === ")" && parenDepth > 0) parenDepth--;
      else if (ch === "[") bracketDepth++;
      else if (ch === "]" && bracketDepth > 0) bracketDepth--;
      else if (ch === "," && parenDepth === 0 && bracketDepth === 0) {
        args.push(current.trim());
        current = "";
        continue;
      }
    }
    current += ch;
  }
  if (current.trim() !== "") {
    args.push(current.trim());
  }
  return args;
}

/**
 * Evaluates a single Python-like expression in the local fallback simulator.
 */
function evalPythonExpr(expr: string, locals: Record<string, any>): any {
  const trimmed = expr.trim();

  if (trimmed === "True") return true;
  if (trimmed === "False") return false;
  if (trimmed === "None") return null;

  // f-string: f"..." or f'...'
  if ((trimmed.startsWith('f"') && trimmed.endsWith('"')) || (trimmed.startsWith("f'") && trimmed.endsWith("'"))) {
    const inner = trimmed.slice(2, -1);
    return inner.replace(/\{([^}]+)\}/g, (_, subExpr) => {
      return formatPythonValue(evalPythonExpr(subExpr.trim(), locals));
    });
  }

  // Regular quoted string
  if ((trimmed.startsWith('"') && trimmed.endsWith('"') && trimmed.indexOf('"', 1) === trimmed.length - 1) ||
      (trimmed.startsWith("'") && trimmed.endsWith("'") && trimmed.indexOf("'", 1) === trimmed.length - 1)) {
    return trimmed.slice(1, -1);
  }

  // Direct variable lookup
  if (trimmed in locals) {
    return locals[trimmed];
  }

  // Number literal
  if (trimmed !== "" && !isNaN(Number(trimmed))) {
    return Number(trimmed);
  }

  // Convert Python-specific helpers and floor division // cleanly
  const jsSafeExpr = trimmed
    .replace(/\bTrue\b/g, "true")
    .replace(/\bFalse\b/g, "false")
    .replace(/\bNone\b/g, "null")
    .replace(/\band\b/g, "&&")
    .replace(/\bor\b/g, "||")
    .replace(/\bnot\s+/g, "!")
    .replace(/([^/"']+)\s*\/\/\s*([^/"']+)/g, "Math.floor(($1)/($2))");

  const helpers = {
    int: (v: any) => {
      const n = parseInt(String(v), 10);
      if (isNaN(n)) throw new Error(`ValueError: invalid literal for int(): ${v}`);
      return n;
    },
    float: (v: any) => {
      const n = parseFloat(String(v));
      if (isNaN(n)) throw new Error(`ValueError: could not convert string to float: ${v}`);
      return n;
    },
    str: (v: any) => formatPythonValue(v),
    bool: (v: any) => Boolean(v),
    len: (v: any) => (v?.length !== undefined ? v.length : Object.keys(v || {}).length),
    abs: (v: number) => Math.abs(v),
    round: (v: number, d = 0) => Number(v.toFixed(d)),
    max: (...args: number[]) => Math.max(...args),
    min: (...args: number[]) => Math.min(...args),
  };

  const keys = [...Object.keys(helpers), ...Object.keys(locals)];
  const vals = [...Object.values(helpers), ...Object.values(locals)];
  const evalFn = new Function(...keys, `return (${jsSafeExpr});`);
  return evalFn(...vals);
}

// Fallback execution engine that parses and executes beginner Python scripts
// when completely offline or if the Pyodide CDN cannot be reached.
function simulatePythonExecution(code: string, stdinInputs: string[] = []): RunResult {
  const startTime = performance.now();
  let output = "";
  const lines = code.split("\n");
  const locals: Record<string, any> = {};
  const traceSteps: ExecutionStep[] = [];
  let inputIdx = 0;

  try {
    for (let i = 0; i < lines.length; i++) {
      const lineNo = i + 1;
      const rawLine = lines[i];
      const trimmed = rawLine.trim();

      if (!trimmed || trimmed.startsWith("#")) {
        continue;
      }

      // Catch common C-style comment mistake so find_bug questions behave accurately
      if (trimmed.startsWith("//")) {
        throw new Error(`SyntaxError: invalid syntax at line ${lineNo}`);
      }

      // Check print(...)
      const printMatch = trimmed.match(/^print\s*\((.*)\)$/);
      if (printMatch) {
        const inner = printMatch[1].trim();
        if (inner === "") {
          output += "\n";
        } else {
          const rawArgs = splitTopLevelArgs(inner);
          let sep = " ";
          let end = "\n";
          const positional: string[] = [];

          for (const arg of rawArgs) {
            if (/^sep\s*=/.test(arg)) {
              sep = String(evalPythonExpr(arg.replace(/^sep\s*=/, ""), locals));
            } else if (/^end\s*=/.test(arg)) {
              end = String(evalPythonExpr(arg.replace(/^end\s*=/, ""), locals));
            } else {
              positional.push(formatPythonValue(evalPythonExpr(arg, locals)));
            }
          }
          output += positional.join(sep) + end;
        }
        traceSteps.push({
          line: lineNo,
          locals: { ...locals },
          output,
        });
        continue;
      }

      // Compound assignment (+=, -=, *=, /=)
      const compMatch = trimmed.match(/^([a-zA-Z_]\w*)\s*(\+=|-=|\*=|\/=)\s*(.*)$/);
      if (compMatch) {
        const [, varName, op, rhs] = compMatch;
        const rhsVal = evalPythonExpr(rhs, locals);
        const cur = locals[varName] ?? 0;
        if (op === "+=") locals[varName] = cur + rhsVal;
        else if (op === "-=") locals[varName] = cur - rhsVal;
        else if (op === "*=") locals[varName] = cur * rhsVal;
        else if (op === "/=") locals[varName] = cur / rhsVal;

        traceSteps.push({ line: lineNo, locals: { ...locals }, output });
        continue;
      }

      // Variable assignment: x = ...
      const assignMatch = trimmed.match(/^([a-zA-Z_]\w*)\s*=\s*(.*)$/);
      if (assignMatch) {
        const varName = assignMatch[1];
        const expr = assignMatch[2].trim();

        if (expr.startsWith("input(") && expr.endsWith(")")) {
          const promptMatch = expr.match(/^input\((.*)\)$/);
          if (promptMatch && promptMatch[1].trim()) {
            const promptText = String(evalPythonExpr(promptMatch[1].trim(), locals));
            if (promptText) output += promptText;
          }
          const userVal = inputIdx < stdinInputs.length ? stdinInputs[inputIdx++] : "Python Cadet";
          locals[varName] = userVal;
        } else if ((expr.startsWith("int(input(") || expr.startsWith("float(input(")) && expr.endsWith("))")) {
          const userVal = inputIdx < stdinInputs.length ? stdinInputs[inputIdx++] : "10";
          locals[varName] = expr.startsWith("int") ? parseInt(userVal, 10) || 0 : parseFloat(userVal) || 0;
        } else {
          locals[varName] = evalPythonExpr(expr, locals);
        }

        traceSteps.push({
          line: lineNo,
          locals: { ...locals },
          output,
        });
        continue;
      }

      // Attempt standalone expression / syntax check
      evalPythonExpr(trimmed, locals);
    }

    const elapsed = performance.now() - startTime;
    return {
      success: true,
      output: output.trimEnd() || "(Code executed with no output)",
      traceSteps,
      executionTimeMs: Math.round(elapsed),
    };
  } catch (err: any) {
    const rawError = String(err.message || err);
    return {
      success: false,
      output,
      error: rawError,
      friendlyError: translatePythonError(rawError),
    };
  }
}

// Global Pyodide worker instance and readiness promise
let pyodideWorker: Worker | null = null;
let isWorkerReady = false;
let workerLoadFailed = false;
let readyResolvers: Array<(ready: boolean) => void> = [];

function notifyReady(ready: boolean) {
  const pending = readyResolvers;
  readyResolvers = [];
  pending.forEach((resolve) => resolve(ready));
}

function getWorker(): Worker | null {
  if (typeof window === "undefined") return null;
  if (!pyodideWorker && !workerLoadFailed) {
    try {
      const workerCode = `
        let pyodide = null;
        let isPyodideLoading = false;

        async function initPyodide() {
          if (pyodide) return pyodide;
          if (isPyodideLoading) return null;
          isPyodideLoading = true;
          try {
            importScripts("https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js");
            pyodide = await loadPyodide({
              indexURL: "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/"
            });
            postMessage({ type: "READY" });
            return pyodide;
          } catch (e) {
            postMessage({ type: "LOAD_ERROR", error: e.toString() });
            isPyodideLoading = false;
            return null;
          }
        }

        self.onmessage = async (e) => {
          const { id, code, inputs } = e.data;
          try {
            if (!pyodide) {
              await initPyodide();
            }
            if (!pyodide) {
              postMessage({ id, type: "FALLBACK" });
              return;
            }

            pyodide.globals.set("__user_code__", code || "");
            pyodide.globals.set("__user_inputs__", pyodide.toPy(inputs || []));

            const runnerScript = \`
import sys
import io
import json
import builtins

_capture_out = io.StringIO()
_capture_err = io.StringIO()
_trace_steps = []
_orig_stdout = sys.stdout
_orig_stderr = sys.stderr
_orig_input = builtins.input
_input_cursor = [0]

def _sandbox_input(prompt=""):
    if prompt:
        _capture_out.write(str(prompt))
    if _input_cursor[0] < len(__user_inputs__):
        val = str(__user_inputs__[_input_cursor[0]])
        _input_cursor[0] += 1
        return val
    return "Python Cadet"

def _tracer(frame, event, arg):
    if event == "line":
        filename = frame.f_code.co_filename
        if filename == "<user_code>":
            line_no = frame.f_lineno
            locs = {}
            for k, v in frame.f_locals.items():
                if not k.startswith("_"):
                    try:
                        json.dumps(v)
                        locs[k] = v
                    except Exception:
                        locs[k] = repr(v)
            _trace_steps.append({"line": line_no, "locals": locs, "output": _capture_out.getvalue()})
    return _tracer

_run_error = None
try:
    sys.stdout = _capture_out
    sys.stderr = _capture_err
    builtins.input = _sandbox_input
    compiled = compile(__user_code__, "<user_code>", "exec")
    sys.settrace(_tracer)
    exec(compiled, {})
except Exception as exc:
    import traceback
    _run_error = traceback.format_exc()
finally:
    sys.settrace(None)
    sys.stdout = _orig_stdout
    sys.stderr = _orig_stderr
    builtins.input = _orig_input

_final_output = _capture_out.getvalue()
if len(_final_output) > 50000:
    _final_output = _final_output[:50000] + "\\n[Output truncated: maximum display limit reached]"
\`;

            await pyodide.runPythonAsync(runnerScript);

            const runError = pyodide.globals.get("_run_error");
            const finalOutput = String(pyodide.globals.get("_final_output") || "");
            let steps = [];
            try {
              const stepsJson = pyodide.runPython("import json; json.dumps(_trace_steps[:50])");
              steps = JSON.parse(stepsJson);
            } catch (_) {}

            if (runError) {
              postMessage({
                id,
                type: "ERROR",
                output: finalOutput,
                error: String(runError)
              });
            } else {
              postMessage({
                id,
                type: "SUCCESS",
                output: finalOutput.trimEnd(),
                steps
              });
            }
          } catch (err) {
            postMessage({
              id,
              type: "ERROR",
              output: "",
              error: err.toString()
            });
          }
        };

        initPyodide();
      `;

      const blob = new Blob([workerCode], { type: "application/javascript" });
      pyodideWorker = new Worker(URL.createObjectURL(blob));

      pyodideWorker.onmessage = (event) => {
        if (event.data?.type === "READY") {
          isWorkerReady = true;
          workerLoadFailed = false;
          notifyReady(true);
        } else if (event.data?.type === "LOAD_ERROR") {
          isWorkerReady = false;
          workerLoadFailed = true;
          notifyReady(false);
        }
      };
    } catch (e) {
      console.warn("Could not start Web Worker, falling back to local Python simulator", e);
      workerLoadFailed = true;
    }
  }
  return pyodideWorker;
}

/**
 * Starts preloading the Pyodide WebAssembly Python runtime in the background.
 */
export function initPythonRunner(): void {
  getWorker();
}

async function waitForWorkerReady(maxWaitMs = 5000): Promise<boolean> {
  if (isWorkerReady) return true;
  if (workerLoadFailed) return false;
  getWorker();
  if (!pyodideWorker) return false;

  return new Promise((resolve) => {
    const timer = setTimeout(() => resolve(isWorkerReady), maxWaitMs);
    readyResolvers.push((ready) => {
      clearTimeout(timer);
      resolve(ready);
    });
  });
}

export async function runPythonCode(
  code: string,
  inputs: string[] = [],
  timeoutMs: number = 6000
): Promise<RunResult> {
  const worker = getWorker();

  // Give Pyodide a short window to finish initializing on the first run so real Python runs cleanly
  if (worker && !isWorkerReady && !workerLoadFailed) {
    await waitForWorkerReady(4500);
  }

  // If worker is still unavailable (offline / slow network), use improved local simulator
  if (!worker || !isWorkerReady) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(simulatePythonExecution(code, inputs));
      }, 60);
    });
  }

  return new Promise((resolve) => {
    const runId = Math.random().toString(36).substring(7);
    const startTime = performance.now();

    // Infinite loop watchdog timer
    const timer = setTimeout(() => {
      if (pyodideWorker) {
        pyodideWorker.terminate();
        pyodideWorker = null;
        isWorkerReady = false;
      }
      resolve({
        success: false,
        output: "",
        error: "Execution timed out! (Possible infinite loop detected)",
        friendlyError: translatePythonError("TimeoutError: Execution timed out"),
      });
    }, timeoutMs);

    const messageHandler = (e: MessageEvent) => {
      if (e.data?.id === runId) {
        clearTimeout(timer);
        worker.removeEventListener("message", messageHandler);
        const elapsed = Math.round(performance.now() - startTime);

        if (e.data.type === "SUCCESS") {
          resolve({
            success: true,
            output: e.data.output || "(Code ran successfully with no print output)",
            traceSteps: e.data.steps || [],
            executionTimeMs: elapsed,
          });
        } else if (e.data.type === "FALLBACK") {
          resolve(simulatePythonExecution(code, inputs));
        } else {
          const rawErr = e.data.error || "Unknown error";
          resolve({
            success: false,
            output: e.data.output || "",
            error: rawErr,
            friendlyError: translatePythonError(rawErr),
            executionTimeMs: elapsed,
          });
        }
      }
    };

    worker.addEventListener("message", messageHandler);
    worker.postMessage({ id: runId, code, inputs });
  });
}
