import { RunResult, ExecutionStep } from "../content/types";
import { translatePythonError } from "./errorTranslator";

// Fallback execution engine that parses and executes simple beginner Python scripts
// directly in JavaScript when offline or before Pyodide finishes loading.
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

      // Check simple print()
      const printMatch = trimmed.match(/^print\s*\((.*)\)$/);
      if (printMatch) {
        const inner = printMatch[1].trim();
        let val = "";
        
        // Handle f-string: f"..." or f'...'
        if (/^f["'].*["']$/.test(inner)) {
          let strContent = inner.slice(2, -1);
          strContent = strContent.replace(/\{([^}]+)\}/g, (_, varName) => {
            const v = varName.trim();
            if (v in locals) return String(locals[v]);
            try {
              // evaluate simple arithmetic inside expr
              const evalFn = new Function(...Object.keys(locals), `return ${v};`);
              return evalFn(...Object.values(locals));
            } catch {
              return String(locals[v] ?? v);
            }
          });
          val = strContent;
        } else if ((inner.startsWith('"') && inner.endsWith('"')) || (inner.startsWith("'") && inner.endsWith("'"))) {
          val = inner.slice(1, -1);
        } else if (inner in locals) {
          val = String(locals[inner]);
        } else {
          try {
            const evalFn = new Function(...Object.keys(locals), `return ${inner};`);
            val = String(evalFn(...Object.values(locals)));
          } catch {
            val = inner;
          }
        }
        output += val + "\n";
        traceSteps.push({
          line: lineNo,
          locals: { ...locals },
          output,
        });
        continue;
      }

      // Variable assignment: x = ...
      const assignMatch = trimmed.match(/^([a-zA-Z_]\w*)\s*=\s*(.*)$/);
      if (assignMatch) {
        const varName = assignMatch[1];
        const expr = assignMatch[2].trim();

        // Check input()
        if (expr.startsWith("input(") && expr.endsWith(")")) {
          const promptMatch = expr.match(/^input\((.*)\)$/);
          if (promptMatch && promptMatch[1]) {
            const promptText = promptMatch[1].trim().replace(/^['"]|['"]$/g, "");
            if (promptText) output += promptText;
          }
          const userVal = inputIdx < stdinInputs.length ? stdinInputs[inputIdx++] : "Python Cadet";
          locals[varName] = userVal;
        } else if (expr.startsWith("int(input(") || expr.startsWith("float(input(")) {
          const userVal = inputIdx < stdinInputs.length ? stdinInputs[inputIdx++] : "10";
          locals[varName] = expr.startsWith("int") ? parseInt(userVal, 10) || 0 : parseFloat(userVal) || 0;
        } else if ((expr.startsWith('"') && expr.endsWith('"')) || (expr.startsWith("'") && expr.endsWith("'"))) {
          locals[varName] = expr.slice(1, -1);
        } else if (expr === "True") {
          locals[varName] = true;
        } else if (expr === "False") {
          locals[varName] = false;
        } else if (!isNaN(Number(expr))) {
          locals[varName] = Number(expr);
        } else {
          try {
            const evalFn = new Function(...Object.keys(locals), `return ${expr};`);
            locals[varName] = evalFn(...Object.values(locals));
          } catch {
            locals[varName] = expr;
          }
        }

        traceSteps.push({
          line: lineNo,
          locals: { ...locals },
          output,
        });
        continue;
      }
    }

    const elapsed = performance.now() - startTime;
    return {
      success: true,
      output: output || "(Code executed with no output)",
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

// Global Pyodide worker instance
let pyodideWorker: Worker | null = null;
let isWorkerReady = false;

function getWorker(): Worker | null {
  if (typeof window === "undefined") return null;
  if (!pyodideWorker) {
    try {
      // Inline worker blob to avoid packaging/path issues with Vite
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

            let stdout = "";
            let stderr = "";
            let inputList = inputs ? [...inputs] : [];

            // Override stdout and stderr with safe max buffer limits (50KB max)
            const MAX_OUTPUT_CHARS = 50000;
            pyodide.setStdout({
              batched: (str) => {
                if (stdout.length < MAX_OUTPUT_CHARS) {
                  stdout += str + "\\n";
                  if (stdout.length >= MAX_OUTPUT_CHARS) {
                    stdout += "\\n[Output truncated: maximum display limit reached]\\n";
                  }
                }
              },
            });
            pyodide.setStderr({
              batched: (str) => {
                if (stderr.length < MAX_OUTPUT_CHARS) {
                  stderr += str + "\\n";
                }
              },
            });

            // Execution harness with tracer
            const runnerScript = \`
import sys
import json

_trace_steps = []
_stdout_buffer = []

def _tracer(frame, event, arg):
    if event == 'line':
        co_name = frame.f_code.co_name
        filename = frame.f_code.co_filename
        if '<string>' in filename or 'user_script' in filename:
            line_no = frame.f_lineno
            locs = {}
            for k, v in frame.f_locals.items():
                if not k.startswith('_'):
                    try:
                        json.dumps(v)
                        locs[k] = v
                    except Exception:
                        locs[k] = repr(v)
            _trace_steps.append({'line': line_no, 'locals': locs, 'output': ''})
    return _tracer

sys.settrace(_tracer)
try:
    exec(compile('''\${code.replace(/\\\\/g, '\\\\\\\\').replace(/'''/g, "\\\\'''")}''', '<string>', 'exec'), {})
finally:
    sys.settrace(None)
\`;

            await pyodide.runPythonAsync(runnerScript);
            
            // Get trace steps
            let steps = [];
            try {
              const stepsJson = pyodide.runPython("import json; json.dumps(_trace_steps[:50])");
              steps = JSON.parse(stepsJson);
            } catch (_) {}

            postMessage({
              id,
              type: "SUCCESS",
              output: stdout.trim(),
              steps
            });
          } catch (err) {
            postMessage({
              id,
              type: "ERROR",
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
          console.log("Pyodide WebAssembly Sandbox initialized!");
        }
      };
    } catch (e) {
      console.warn("Could not start Web Worker, falling back to local Python simulator", e);
    }
  }
  return pyodideWorker;
}

export async function runPythonCode(
  code: string,
  inputs: string[] = [],
  timeoutMs: number = 6000
): Promise<RunResult> {
  const worker = getWorker();

  // If worker is unavailable or Pyodide not ready yet, use fast local simulator
  if (!worker || !isWorkerReady) {
    return new Promise((resolve) => {
      // Simulate slight execution delay for realism
      setTimeout(() => {
        resolve(simulatePythonExecution(code, inputs));
      }, 100);
    });
  }

  return new Promise((resolve) => {
    const runId = Math.random().toString(36).substring(7);
    const startTime = performance.now();

    // 5-6s infinite loop watchdog timer
    const timer = setTimeout(() => {
      // Terminate runaway worker if infinite loop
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
            output: "",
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
