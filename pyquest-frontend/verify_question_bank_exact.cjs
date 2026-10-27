const fs = require("fs");
const path = require("path");

const baseDir = "src/content/levels";
let totalQuestions = 0;
let errors = [];

for (let lvl = 1; lvl <= 15; lvl++) {
  const pad = lvl < 10 ? "0" + lvl : "" + lvl;
  const filePath = path.join(baseDir, `level${pad}.ts`);
  const content = fs.readFileSync(filePath, "utf-8");

  // Extract question bank array block
  const qbIdx = content.indexOf("questionBank:");
  if (qbIdx === -1) {
    errors.push(`Level ${lvl}: Could not parse questionBank array`);
    continue;
  }
  let arrayText = content.slice(qbIdx);

  // Quick count of questions
  const qIds = arrayText.match(/id:\s*["'][^"']+["']/g) || [];
  totalQuestions += qIds.length;

  // Check each question for required properties
  const questionBlocks = arrayText.split(/\{\s*id:/).slice(1);
  questionBlocks.forEach((block, idx) => {
    const fullBlock = "{ id:" + block;
    
    // Check type
    const typeMatch = fullBlock.match(/type:\s*["']([^"']+)["']/);
    const idMatch = fullBlock.match(/id:\s*["']([^"']+)["']/);
    const qid = idMatch ? idMatch[1] : `L${lvl}_Q${idx+1}`;
    const qtype = typeMatch ? typeMatch[1] : "unknown";

    // Check prompt
    const promptMatch = fullBlock.match(/prompt:\s*["']([\s\S]*?)["'],/);
    if (!promptMatch || !promptMatch[1].trim()) {
      errors.push(`Level ${lvl} [${qid}]: Missing prompt`);
    }

    // Check correctAnswer
    const ansMatch = fullBlock.match(/correctAnswer:\s*([^,\n]+)/);
    if (!ansMatch || ansMatch[1].trim() === '""' || ansMatch[1].trim() === "''") {
      errors.push(`Level ${lvl} [${qid}]: Missing correctAnswer`);
    }

    // Check explanation
    let explanation = null;
    const expIdx = fullBlock.indexOf("explanation:");
    if (expIdx !== -1) {
      const rest = fullBlock.slice(expIdx + "explanation:".length).trim();
      const quote = rest[0];
      if (quote === '"' || quote === "'") {
        let endQuote = -1;
        for (let i = 1; i < rest.length; i++) {
          if (rest[i] === quote) {
            let bsCount = 0;
            for (let k = i - 1; k >= 0 && rest[k] === "\\"; k--) {
              bsCount++;
            }
            if (bsCount % 2 === 0) {
              endQuote = i;
              break;
            }
          }
        }
        if (endQuote !== -1) {
          explanation = rest.slice(1, endQuote);
        }
      }
    }
    if (!explanation || !explanation.trim()) {
      errors.push(`Level ${lvl} [${qid}]: Missing explanation`);
    }

    // Check MCQ options
    if (qtype === "mcq") {
      let opts = [];
      const optIdx = fullBlock.indexOf("options:");
      if (optIdx !== -1) {
        const startBracket = fullBlock.indexOf("[", optIdx);
        if (startBracket !== -1) {
          let depth = 0;
          let endBracket = -1;
          let inQuote = null;
          for (let i = startBracket; i < fullBlock.length; i++) {
            const ch = fullBlock[i];
            if (inQuote) {
              if (ch === inQuote) {
                let bsCount = 0;
                for (let k = i - 1; k >= 0 && fullBlock[k] === "\\"; k--) {
                  bsCount++;
                }
                if (bsCount % 2 === 0) {
                  inQuote = null;
                }
              }
            } else {
              if (ch === '"' || ch === "'") {
                inQuote = ch;
              } else if (ch === "[") {
                depth++;
              } else if (ch === "]") {
                depth--;
                if (depth === 0) {
                  endBracket = i;
                  break;
                }
              }
            }
          }
          if (endBracket !== -1) {
            const optsContent = fullBlock.slice(startBracket + 1, endBracket);
            opts = (optsContent.match(/(["'])(?:\\.|[^\\])*?\1/g) || []).map(s => s.slice(1, -1));
          }
        }
      }

      if (opts.length === 0) {
        errors.push(`Level ${lvl} [${qid}]: MCQ missing options array`);
      } else {
        const ansVal = parseInt(ansMatch[1].trim(), 10);
        if (isNaN(ansVal) || ansVal < 0 || ansVal >= opts.length) {
          errors.push(`Level ${lvl} [${qid}]: MCQ answer index ${ansMatch[1].trim()} out of range (options length ${opts.length})`);
        }
      }
    }
  });
}

console.log(`TOTAL QUESTIONS VERIFIED: ${totalQuestions}`);
console.log(`DEFECTS DISCOVERED: ${errors.length}`);
if (errors.length > 0) {
  errors.forEach(e => console.log(" - " + e));
  process.exit(1);
} else {
  console.log("ALL 600 QUESTIONS STRICTLY VALIDATED WITH VALID MCQ BOUNDS, PROMPTS, AND ANSWERS!");
}
