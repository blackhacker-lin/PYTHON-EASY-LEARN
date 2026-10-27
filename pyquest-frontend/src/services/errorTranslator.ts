// Kid-Friendly Python Error Translator for PyQuest

export interface TranslatedError {
  title: string;
  friendlyMessage: string;
  tip: string;
  lineNumber?: number;
}

export function translatePythonError(rawError: string): TranslatedError {
  if (!rawError || rawError.trim() === "") {
    return {
      title: "Something was a little confused",
      friendlyMessage: "Python ran into an unexpected hiccup.",
      tip: "Check your code line by line to see where things might have stopped.",
    };
  }

  // Extract line number if present
  let lineNumber: number | undefined;
  const lineMatch = rawError.match(/line (\d+)/i);
  if (lineMatch && lineMatch[1]) {
    lineNumber = parseInt(lineMatch[1], 10);
  }

  // 1. Timeout / Infinite Loop
  if (rawError.includes("TimeoutError") || rawError.includes("infinite loop") || rawError.includes("Execution timed out")) {
    return {
      title: "Whoa, Endless Rollercoaster! 🎢",
      friendlyMessage: "Your code ran for too long without stopping. This usually happens when a `while` loop keeps running forever!",
      tip: "Make sure something inside your `while` loop changes (like `count += 1`) so the condition eventually turns False.",
      lineNumber,
    };
  }

  // 2. SyntaxError: missing colon
  if (rawError.includes("SyntaxError") && (rawError.includes("expected ':'") || rawError.includes("invalid syntax"))) {
    if (rawError.includes("expected ':'") || rawError.includes(":")) {
      return {
        title: "Missing Magic Colon `:` 🪄",
        friendlyMessage: `Python was expecting a colon ':' at the end of the line${lineNumber ? ` (Line ${lineNumber})` : ""}.`,
        tip: "In Python, header lines like `if`, `elif`, `else`, `for`, `while`, and `def` always end with a colon `:`!",
        lineNumber,
      };
    }
    // Missing quotes or brackets
    if (rawError.includes("unexpected EOF while parsing") || rawError.includes("unterminated string literal")) {
      return {
        title: "Unclosed Quotes or Brackets! 📦",
        friendlyMessage: `It looks like you opened a quotation mark (" or ') or parenthesis ( ) that never got closed${lineNumber ? ` near line ${lineNumber}` : ""}.`,
        tip: "Every open `\"` or `(` needs a matching partner at the end, like: `print(\"Hello!\")`",
        lineNumber,
      };
    }
    return {
      title: "Spelling or Grammar Hiccup! 📝",
      friendlyMessage: `Python couldn't understand this line's grammar${lineNumber ? ` (Line ${lineNumber})` : ""}.`,
      tip: "Double check your spelling, brackets, and quotes. Computers are very picky about matching symbols!",
      lineNumber,
    };
  }

  // 3. IndentationError
  if (rawError.includes("IndentationError")) {
    if (rawError.includes("expected an indented block")) {
      return {
        title: "Python Needs Some Space! 🐾",
        friendlyMessage: `Python was expecting an indented line (4 spaces or a Tab)${lineNumber ? ` at Line ${lineNumber}` : ""}.`,
        tip: "Code that belongs inside an `if`, `for`, `while`, or function must be indented to the right!",
        lineNumber,
      };
    }
    return {
      title: "Tangled Indentation! 📏",
      friendlyMessage: `The spaces at the start of this line don't line up neatly with the lines above it${lineNumber ? ` (Line ${lineNumber})` : ""}.`,
      tip: "Use the Tab key or keep 4 neat spaces for each indented block.",
      lineNumber,
    };
  }

  // 4. NameError
  if (rawError.includes("NameError")) {
    const nameMatch = rawError.match(/name '(\w+)' is not defined/);
    const varName = nameMatch ? nameMatch[1] : "this name";
    return {
      title: "Mystery Variable! 🕵️‍♂️",
      friendlyMessage: `Python doesn't know what '${varName}' is yet!`,
      tip: `Did you forget to create it first (like \`${varName} = 5\`), or did you misspell it? Remember: Python cares about UPPERCASE and lowercase!`,
      lineNumber,
    };
  }

  // 5. TypeError
  if (rawError.includes("TypeError")) {
    if (rawError.includes("can only concatenate str") || rawError.includes("unsupported operand type")) {
      return {
        title: "Apples & Oranges Mix-up! 🍎🍊",
        friendlyMessage: "You tried to combine text (strings) and numbers together directly using `+`.",
        tip: "Convert the number with `str(my_number)` or use an f-string: `f'My score is {score}'`!",
        lineNumber,
      };
    }
    return {
      title: "Type Mismatch! 🧩",
      friendlyMessage: "The action you tried doesn't work with this type of data.",
      tip: "Check whether you're using a number, word, or list where something else was expected.",
      lineNumber,
    };
  }

  // 6. ZeroDivisionError
  if (rawError.includes("ZeroDivisionError")) {
    return {
      title: "Divide by Zero Black Hole! 🕳️",
      friendlyMessage: "You told Python to divide a number by 0!",
      tip: "In mathematics and Python, dividing by 0 creates an impossible number. Make sure your divisor is at least 1.",
      lineNumber,
    };
  }

  // 7. IndexError
  if (rawError.includes("IndexError")) {
    return {
      title: "Out of Bounds! ⚽",
      friendlyMessage: "You reached for an item in a list that doesn't exist!",
      tip: "Remember that Python lists start counting at 0! If a list has 3 items, their index numbers are 0, 1, and 2.",
      lineNumber,
    };
  }

  // 8. KeyError
  if (rawError.includes("KeyError")) {
    const keyMatch = rawError.match(/KeyError:\s*'([^']+)'/);
    const keyName = keyMatch ? keyMatch[1] : "that key";
    return {
      title: "Missing Key in Dictionary! 🗝️",
      friendlyMessage: `The dictionary doesn't contain a key named '${keyName}'.`,
      tip: "Check your dictionary keys or use `.get('key', 'default')` to safely fetch values without crashing.",
      lineNumber,
    };
  }

  // 9. ValueError
  if (rawError.includes("ValueError")) {
    return {
      title: "Unexpected Value! 🛑",
      friendlyMessage: "A function received the right type of data, but with an inappropriate value (e.g. converting 'hello' into an int).",
      tip: "`int('hello')` doesn't work because 'hello' isn't made of digits! Make sure your text contains numbers before converting.",
      lineNumber,
    };
  }

  // Default fallback
  return {
    title: "Python Needs A Hand! 🤝",
    friendlyMessage: rawError.split("\n").filter(l => l.trim().length > 0).pop() || "An error occurred while running your code.",
    tip: "Look at the line number shown above, verify brackets and names, and give it another go!",
    lineNumber,
  };
}
