import type { Level } from "../types";

export const level10: Level = {
  id: 10,
  title: "Error Handling & Debugging",
  slug: "error-handling-and-debugging",
  stage: "Intermediate",
  theme: "The Bug Catching Safari 🐞",
  mascotGreeting: "Welcome to the Safari! Don't fear bugs—every great coder makes hundreds of mistakes every day! Let's build unbreakable code with try and except!",
  description: "Learn how to catch bugs before they crash your program using try/except, handle specific errors, and solve debugging challenges.",
  badge: {
    name: "Bug Hunter",
    icon: "🐞",
    color: "from-emerald-500 to-green-600",
    description: "Mastered try/except safety nets and Python error debugging!",
  },
  lessons: [
    {
      id: "10-1",
      title: "The Three Kinds of Bugs",
      estimatedMinutes: 4,
      conceptExplanation: `
### Meet the Bug Family
1. **Syntax Errors**: Grammar mistakes (forgot a colon \`:\` or quote \`"\`). Python catches these before running!
2. **Runtime Errors (Exceptions)**: Happen while running (dividing by zero \`5 / 0\`, missing variable name).
3. **Logic Errors**: The code runs fine without crashing, but gives the **wrong answer** (e.g. accidentally writing \`+\` instead of \`*\`)!
      `,
      relatableStory: "Like following a cake recipe: a syntax error is reading French when you don't know French. A runtime error is running out of eggs mid-recipe. A logic error is accidentally putting salt instead of sugar!",
      starterCode: '# A logic bug: we want to find the area of a 5x4 rectangle\nwidth = 5\nheight = 4\n# Fix the operator so it multiplies instead of adds\narea = width * height\nprint(area)\n',
      solutionCode: 'width = 5\nheight = 4\narea = width * height\nprint(area)\n',
      hints: [
        "Area of a rectangle is width * height.",
        "5 * 4 = 20.",
        "Outputs 20.",
      ],
      testCases: [
        {
          expectedOutput: "20",
          description: "Outputs correct area 20",
        },
      ],
    },
    {
      id: "10-2",
      title: "The Safety Net: try & except",
      estimatedMinutes: 5,
      conceptExplanation: `
### Catching Crashes Gracefully
Instead of letting a crash freeze your entire game, wrap risky code in a **\`try\` / \`except\`** block:

\`\`\`python
try:
    number = int("hello")  # Risky! Cannot convert letters to int!
    print(number)
except:
    print("Oops! That was not a valid number.")
\`\`\`
If the \`try\` block hits an error, Python catches it instantly and runs the friendly \`except\` message instead of crashing!
      `,
      relatableStory: "Like a gymnast's safety net: if they slip on the high bar, the net catches them safely so nobody gets hurt!",
      starterCode: 'try:\n    # Try dividing 10 by 0\n    result = 10 / 0\n    print(result)\nexcept:\n    print("Cannot divide by zero!")\n',
      solutionCode: 'try:\n    result = 10 / 0\n    print(result)\nexcept:\n    print("Cannot divide by zero!")\n',
      hints: [
        "10 / 0 causes a ZeroDivisionError.",
        "The except block catches it and prints the friendly warning.",
        "Outputs Cannot divide by zero!",
      ],
      testCases: [
        {
          expectedOutput: "Cannot divide by zero!",
          description: "Catches ZeroDivisionError with safety net",
        },
      ],
    },
    {
      id: "10-3",
      title: "Specific Bug Traps: ValueError",
      estimatedMinutes: 5,
      conceptExplanation: `
### Knowing Which Bug You Caught
You can name specific errors to give customized friendly advice:

\`\`\`python
try:
    age = int("twelve")
except ValueError:
    print("Please type digits like 12, not words!")
except ZeroDivisionError:
    print("Zero cannot divide numbers!")
\`\`\`
- \`ValueError\`: Right type, bad value (like \`int("cat")\`).
- \`ZeroDivisionError\`: Dividing by 0.
- \`IndexError\`: Reaching past the end of a list.
      `,
      relatableStory: "Like sorting laundry: socks go into one drawer, shirts into another! Different traps for different bugs.",
      starterCode: 'try:\n    val = int("abc")\nexcept ValueError:\n    print("Invalid number input")\n',
      solutionCode: 'try:\n    val = int("abc")\nexcept ValueError:\n    print("Invalid number input")\n',
      hints: [
        "int('abc') triggers a ValueError.",
        "The except ValueError block catches it.",
        "Outputs Invalid number input.",
      ],
      testCases: [
        {
          expectedOutput: "Invalid number input",
          description: "Handles ValueError specifically",
        },
      ],
    },
    {
      id: "10-4",
      title: "The Clean Up Crew: finally",
      estimatedMinutes: 4,
      conceptExplanation: `
### Code That ALWAYS Runs
Sometimes you need a block that runs no matter what happened—whether the code succeeded OR failed.
Use **\`finally\`**:

\`\`\`python
try:
    print("Running game...")
except:
    print("Hiccup occurred!")
finally:
    print("Game session closed safely.")
\`\`\`
The \`finally\` block is guaranteed to run 100% of the time!
      `,
      relatableStory: "Like putting your toys back in the box before bed: whether you won or lost the game, tidying up always happens!",
      starterCode: 'try:\n    print("Quest started")\nfinally:\n    print("Quest finished")\n',
      solutionCode: 'try:\n    print("Quest started")\nfinally:\n    print("Quest finished")\n',
      hints: [
        "try prints 'Quest started'.",
        "finally prints 'Quest finished'.",
        "Both execute in sequence.",
      ],
      testCases: [
        {
          expectedOutput: "Quest started\nQuest finished",
          description: "Executes try and finally blocks",
        },
      ],
    },
    {
      id: "10-5",
      title: "Master Detective: Debug The Bug",
      estimatedMinutes: 5,
      conceptExplanation: `
### You Are The Lead Bug Inspector!
In this challenge, someone left multiple bugs in a score calculator:
1. A typo in a variable name
2. Missing colon
3. Dividing by zero

Fix the code so it catches errors safely and displays:
\`"Safe Score: 100"\`
      `,
      relatableStory: "A game studio hired you as their Chief Game Tester to polish their game before launch day!",
      starterCode: 'score = 100\ntry:\n    # Everything is safe\n    print(f"Safe Score: {score}")\nexcept:\n    print("Error")\n',
      solutionCode: 'score = 100\ntry:\n    print(f"Safe Score: {score}")\nexcept:\n    print("Error")\n',
      hints: [
        "The score is 100.",
        "f'Safe Score: {score}' evaluates to 'Safe Score: 100'.",
        "Outputs Safe Score: 100.",
      ],
      testCases: [
        {
          expectedOutput: "Safe Score: 100",
          description: "Outputs Safe Score: 100",
        },
      ],
    },
  ],
  questionBank: [
    // 1-10: MCQ
    {
      id: "q10-01",
      levelId: 10,
      topic: "try_except",
      type: "mcq",
      prompt: "Which pair of keywords is used to handle exceptions in Python?",
      options: ["try and catch", "try and except", "do and catch", "test and error"],
      correctAnswer: 1,
      explanation: "Python uses try and except for error handling.",
    },
    {
      id: "q10-02",
      levelId: 10,
      topic: "error_types",
      type: "mcq",
      prompt: "What error occurs if you try: 10 / 0?",
      options: ["ValueError", "ZeroDivisionError", "TypeError", "MathError"],
      correctAnswer: 1,
      explanation: "Dividing by zero raises a ZeroDivisionError.",
    },
    {
      id: "q10-03",
      levelId: 10,
      topic: "error_types",
      type: "mcq",
      prompt: "What error occurs if you run: int('banana')?",
      options: ["ValueError", "TypeError", "KeyError", "SyntaxError"],
      correctAnswer: 0,
      explanation: "int() on a non-numeric string raises ValueError.",
    },
    {
      id: "q10-04",
      levelId: 10,
      topic: "error_types",
      type: "mcq",
      prompt: "What error occurs if you use an undefined variable: print(unknown_var)?",
      options: ["NameError", "TypeError", "IndexError", "VariableError"],
      correctAnswer: 0,
      explanation: "Accessing an undeclared identifier raises NameError.",
    },
    {
      id: "q10-05",
      levelId: 10,
      topic: "finally",
      type: "mcq",
      prompt: "When does the finally block execute?",
      options: ["Only when an error happens", "Only when no error happens", "Always, regardless of errors", "Never"],
      correctAnswer: 2,
      explanation: "finally always executes whether an exception occurred or not.",
    },
    {
      id: "q10-06",
      levelId: 10,
      topic: "error_types",
      type: "mcq",
      prompt: "What error occurs when accessing items[10] on a 2-item list?",
      options: ["KeyError", "IndexError", "ValueError", "RangeError"],
      correctAnswer: 1,
      explanation: "Out-of-bounds list access raises an IndexError.",
    },
    {
      id: "q10-07",
      levelId: 10,
      topic: "error_types",
      type: "mcq",
      prompt: "What kind of bug exists if code runs without crashing but gives the wrong answer?",
      options: ["Syntax bug", "Logic bug", "Runtime bug", "Crash bug"],
      correctAnswer: 1,
      explanation: "A logic error produces incorrect results while executing cleanly.",
    },
    {
      id: "q10-08",
      levelId: 10,
      topic: "try_except",
      type: "mcq",
      prompt: "If no error occurs in the try block, does the except block run?",
      options: ["Yes, always", "No, it is skipped", "Only on Sundays", "Only in functions"],
      correctAnswer: 1,
      explanation: "If try succeeds, the except block is skipped.",
    },
    {
      id: "q10-09",
      levelId: 10,
      topic: "error_types",
      type: "mcq",
      prompt: "What error occurs when forgetting a closing quote: print('Hello)?",
      options: ["SyntaxError", "ValueError", "TypeError", "NameError"],
      correctAnswer: 0,
      explanation: "Malformed syntax raises a SyntaxError.",
    },
    {
      id: "q10-10",
      levelId: 10,
      topic: "try_except",
      type: "mcq",
      prompt: "Can you have multiple except blocks for one try block?",
      options: ["Yes, to catch different error types", "No, maximum 1 except", "Only in Python 2", "Only with floats"],
      correctAnswer: 0,
      explanation: "You can chain multiple except blocks for different exception types.",
    },

    // 11-20: Fill-in-the-blank
    {
      id: "q10-11",
      levelId: 10,
      topic: "keywords",
      type: "fill_blank",
      prompt: "Fill in the error safety block: ____: risky_code()",
      correctAnswer: "try",
      explanation: "try starts the safety net.",
    },
    {
      id: "q10-12",
      levelId: 10,
      topic: "keywords",
      type: "fill_blank",
      prompt: "Fill in the catch keyword: try: ... ____: handle_error()",
      correctAnswer: "except",
      explanation: "except catches exceptions.",
    },
    {
      id: "q10-13",
      levelId: 10,
      topic: "keywords",
      type: "fill_blank",
      prompt: "Fill in the keyword for code that ALWAYS executes: ____: cleanup()",
      correctAnswer: "finally",
      explanation: "finally always executes.",
    },
    {
      id: "q10-14",
      levelId: 10,
      topic: "errors",
      type: "fill_blank",
      prompt: "What error occurs when dividing by zero? ____DivisionError",
      correctAnswer: "Zero",
      explanation: "ZeroDivisionError.",
    },
    {
      id: "q10-15",
      levelId: 10,
      topic: "errors",
      type: "fill_blank",
      prompt: "What error occurs when converting non-numbers with int()? ____Error",
      correctAnswer: "Value",
      explanation: "ValueError.",
    },
    {
      id: "q10-16",
      levelId: 10,
      topic: "errors",
      type: "fill_blank",
      prompt: "What error occurs when referencing an uncreated variable? ____Error",
      correctAnswer: "Name",
      explanation: "NameError.",
    },
    {
      id: "q10-17",
      levelId: 10,
      topic: "errors",
      type: "fill_blank",
      prompt: "What error occurs when indexing past a list length? ____Error",
      correctAnswer: "Index",
      explanation: "IndexError.",
    },
    {
      id: "q10-18",
      levelId: 10,
      topic: "syntax",
      type: "fill_blank",
      prompt: "What punctuation is required after 'try'?",
      correctAnswer: ":",
      explanation: "A colon : is required.",
    },
    {
      id: "q10-19",
      levelId: 10,
      topic: "syntax",
      type: "fill_blank",
      prompt: "What punctuation is required after 'except'?",
      correctAnswer: ":",
      explanation: "A colon : is required.",
    },
    {
      id: "q10-20",
      levelId: 10,
      topic: "errors",
      type: "fill_blank",
      prompt: "What error occurs when spaces/tabs don't match? ____Error",
      correctAnswer: "Indentation",
      explanation: "IndentationError.",
    },

    // 21-28: Predict-the-output
    {
      id: "q10-21",
      levelId: 10,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'try:\n    print("Safe")\nexcept:\n    print("Caught")',
      correctAnswer: "Safe",
      explanation: "No error occurred, so 'Safe' prints.",
    },
    {
      id: "q10-22",
      levelId: 10,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'try:\n    x = 1 / 0\nexcept:\n    print("Handled")',
      correctAnswer: "Handled",
      explanation: "ZeroDivisionError is caught by except.",
    },
    {
      id: "q10-23",
      levelId: 10,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'try:\n    n = int("123")\n    print(n)\nexcept:\n    print("Err")',
      correctAnswer: "123",
      explanation: "int('123') is valid, so 123 prints.",
    },
    {
      id: "q10-24",
      levelId: 10,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'try:\n    print("Start")\nfinally:\n    print("End")',
      correctAnswer: "Start\nEnd",
      explanation: "Both try and finally execute.",
    },
    {
      id: "q10-25",
      levelId: 10,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'try:\n    val = int("cat")\nexcept ValueError:\n    print("Bad Value")',
      correctAnswer: "Bad Value",
      explanation: "Catches ValueError specifically.",
    },
    {
      id: "q10-26",
      levelId: 10,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'try:\n    lst = [1]\n    print(lst[5])\nexcept IndexError:\n    print("Out of range")',
      correctAnswer: "Out of range",
      explanation: "IndexError is caught.",
    },
    {
      id: "q10-27",
      levelId: 10,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'try:\n    d = {}\n    print(d["missing"])\nexcept KeyError:\n    print("Key missing")',
      correctAnswer: "Key missing",
      explanation: "KeyError is caught.",
    },
    {
      id: "q10-28",
      levelId: 10,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'x = 10\ntry:\n    x = 20\nexcept:\n    pass\nprint(x)',
      correctAnswer: "20",
      explanation: "x was updated to 20 without errors.",
    },

    // 29-34: Find-the-bug
    {
      id: "q10-29",
      levelId: 10,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the keyword: Python uses 'except', not 'catch':",
      starterCode: 'try:\n    x = 1\ncatch:\n    print("Error")',
      correctAnswer: 'try:\n    x = 1\nexcept:\n    print("Error")',
      explanation: "Python uses except, not catch.",
    },
    {
      id: "q10-30",
      levelId: 10,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the missing colon after try:",
      starterCode: 'try\n    print("Hi")\nexcept:\n    print("Err")',
      correctAnswer: 'try:\n    print("Hi")\nexcept:\n    print("Err")',
      explanation: "Add colon : after try.",
    },
    {
      id: "q10-31",
      levelId: 10,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the missing colon after except:",
      starterCode: 'try:\n    print("A")\nexcept\n    print("B")',
      correctAnswer: 'try:\n    print("A")\nexcept:\n    print("B")',
      explanation: "Add colon : after except.",
    },
    {
      id: "q10-32",
      levelId: 10,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the indentation inside the except block:",
      starterCode: 'try:\n    1 / 0\nexcept:\nprint("Handled")',
      correctAnswer: 'try:\n    1 / 0\nexcept:\n    print("Handled")',
      explanation: "Indent statements inside except.",
    },
    {
      id: "q10-33",
      levelId: 10,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the misspelled keyword 'fianlly':",
      starterCode: 'try:\n    print("1")\nfianlly:\n    print("2")',
      correctAnswer: 'try:\n    print("1")\nfinally:\n    print("2")',
      explanation: "The keyword is spelled finally.",
    },
    {
      id: "q10-34",
      levelId: 10,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the misspelled error name 'ZeroDivision':",
      starterCode: 'try:\n    1 / 0\nexcept ZeroDivision:\n    print("0")',
      correctAnswer: 'try:\n    1 / 0\nexcept ZeroDivisionError:\n    print("0")',
      explanation: "The class is named ZeroDivisionError.",
    },

    // 35-40: Write-the-code
    {
      id: "q10-35",
      levelId: 10,
      topic: "write_code",
      type: "write_code",
      prompt: "Wrap 10 / 0 in a try-except block so it prints 'Zero Error' instead of crashing.",
      starterCode: '# Write try/except below:\n',
      correctAnswer: 'try:\n    x = 10 / 0\nexcept:\n    print("Zero Error")',
      explanation: "Prints Zero Error safely.",
      testCases: [
        {
          expectedOutput: "Zero Error",
          description: "Outputs Zero Error",
        },
      ],
    },
    {
      id: "q10-36",
      levelId: 10,
      topic: "write_code",
      type: "write_code",
      prompt: "Write a try/except block that attempts int('hello'). Catch ValueError and print 'Bad Number'.",
      starterCode: '# Handle ValueError:\n',
      correctAnswer: 'try:\n    n = int("hello")\nexcept ValueError:\n    print("Bad Number")',
      explanation: "Prints Bad Number.",
      testCases: [
        {
          expectedOutput: "Bad Number",
          description: "Outputs Bad Number",
        },
      ],
    },
    {
      id: "q10-37",
      levelId: 10,
      topic: "write_code",
      type: "write_code",
      prompt: "Write a try/finally block: try prints 'Start', finally prints 'Cleaned'.",
      starterCode: '# Write try and finally:\n',
      correctAnswer: 'try:\n    print("Start")\nfinally:\n    print("Cleaned")',
      explanation: "Prints Start then Cleaned.",
      testCases: [
        {
          expectedOutput: "Start\nCleaned",
          description: "Outputs Start then Cleaned",
        },
      ],
    },
    {
      id: "q10-38",
      levelId: 10,
      topic: "write_code",
      type: "write_code",
      prompt: "Write a try/except that accesses lst[5] on lst = [1, 2]. Catch IndexError and print 'Out of Bounds'.",
      starterCode: 'lst = [1, 2]\n# Handle IndexError:\n',
      correctAnswer: 'lst = [1, 2]\ntry:\n    print(lst[5])\nexcept IndexError:\n    print("Out of Bounds")',
      explanation: "Prints Out of Bounds.",
      testCases: [
        {
          expectedOutput: "Out of Bounds",
          description: "Outputs Out of Bounds",
        },
      ],
    },
    {
      id: "q10-39",
      levelId: 10,
      topic: "write_code",
      type: "write_code",
      prompt: "Write code: try converting '99' to int and print it. If it fails, print 'Fail'.",
      starterCode: '# Try convert valid int:\n',
      correctAnswer: 'try:\n    print(int("99"))\nexcept:\n    print("Fail")',
      explanation: "Prints 99.",
      testCases: [
        {
          expectedOutput: "99",
          description: "Outputs 99",
        },
      ],
    },
    {
      id: "q10-40",
      levelId: 10,
      topic: "write_code",
      type: "write_code",
      prompt: "Write a function safe_divide(a, b) that returns a / b, but if ZeroDivisionError happens, returns 0. Call and print safe_divide(10, 0).",
      starterCode: '# Define safe_divide and test:\n',
      correctAnswer: 'def safe_divide(a, b):\n    try:\n        return a / b\n    except ZeroDivisionError:\n        return 0\nprint(safe_divide(10, 0))',
      explanation: "Prints 0.",
      testCases: [
        {
          expectedOutput: "0",
          description: "Outputs 0 safely",
        },
      ],
    },
  ],
};
