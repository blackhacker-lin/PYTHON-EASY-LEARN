import type { Level } from "../types";

export const level11: Level = {
  id: 11,
  title: "Files & Magic Modules",
  slug: "files-and-magic-modules",
  stage: "Advanced",
  theme: "The Secret Diary Vault 🗝️",
  mascotGreeting: "Welcome to the Magic Vault! Python comes with huge treasure chests of pre-built superpowers called Modules. Let's roll lucky dice, calculate square roots, and save files!",
  description: "Learn how to read and write files safely, generate random rolls with random, do advanced math with math, and inspect time with datetime.",
  badge: {
    name: "Module Mage",
    icon: "🗝️",
    color: "from-teal-400 to-cyan-600",
    description: "Mastered Python modules: random, math, datetime, and file handling!",
  },
  lessons: [
    {
      id: "11-1",
      title: "Opening the Vault: Writing Files",
      estimatedMinutes: 5,
      conceptExplanation: `
### Saving Data To Disk
Variables disappear when your program stops, but **Files** stay saved forever!

Use \`with open(filename, mode) as f:\`:
- Mode \`"w"\`: **Write** (creates or replaces file)
- Mode \`"a"\`: **Append** (adds to the end)
- Mode \`"r"\`: **Read** (reads contents)

\`\`\`python
with open("diary.txt", "w") as f:
    f.write("Dear Diary, Today I coded in Python!")

with open("diary.txt", "r") as f:
    content = f.read()
    print(content)
\`\`\`
The \`with\` keyword automatically closes the file safely when you're done!
      `,
      relatableStory: "Like saving your video game progress to a memory card so you can turn off the console and continue tomorrow!",
      starterCode: '# Write to a file and read it back\nwith open("score.txt", "w") as f:\n    f.write("100")\n\nwith open("score.txt", "r") as f:\n    print(f.read())\n',
      solutionCode: 'with open("score.txt", "w") as f:\n    f.write("100")\n\nwith open("score.txt", "r") as f:\n    print(f.read())\n',
      hints: [
        "Mode 'w' writes 100 into score.txt.",
        "Mode 'r' reads it back.",
        "Outputs 100.",
      ],
      testCases: [
        {
          expectedOutput: "100",
          description: "Writes and reads from score.txt",
        },
      ],
    },
    {
      id: "11-2",
      title: "The Lucky Dice: import random",
      estimatedMinutes: 4,
      conceptExplanation: `
### Randomness in Games!
To bring luck and surprises into your games, import the **\`random\`** module:

\`\`\`python
import random

# Roll a 6-sided die (random integer from 1 to 6 inclusive):
dice = random.randint(1, 6)

# Pick a random item from a list:
cards = ["Dragon", "Wizard", "Knight"]
chosen = random.choice(cards)
\`\`\`
Every time you run the code, you get a fresh exciting surprise!
      `,
      relatableStory: "Rolling dice in a board game like Monopoly, or spinning the wheel of fortune for bonus coins!",
      starterCode: 'import random\n# Seed for consistent testing\nrandom.seed(42)\nroll = random.randint(1, 6)\nprint(roll)\n',
      solutionCode: 'import random\nrandom.seed(42)\nroll = random.randint(1, 6)\nprint(roll)\n',
      hints: [
        "random.randint(1, 6) picks a random integer.",
        "With seed(42), the roll is deterministic.",
        "Outputs 6.",
      ],
      testCases: [
        {
          expectedOutput: "6",
          description: "Generates dice roll with random",
        },
      ],
    },
    {
      id: "11-3",
      title: "Math Supercharges: import math",
      estimatedMinutes: 4,
      conceptExplanation: `
### Advanced Math Spells
The **\`math\`** module gives you scientific superpowers:
- \`math.sqrt(16)\`: Square root -> \`4.0\`
- \`math.ceil(4.1)\`: Rounds UP to next whole number -> \`5\`
- \`math.floor(4.9)\`: Rounds DOWN -> \`4\`
- \`math.pi\`: Value of $\\pi$ (3.14159...)

\`\`\`python
import math
print(math.sqrt(64))  # 8.0!
\`\`\`
      `,
      relatableStory: "Calculating jump physics in a platformer game, or computing distance between your spaceship and an asteroid!",
      starterCode: 'import math\n# Find the square root of 49\nroot = math.sqrt(49)\nprint(int(root))\n',
      solutionCode: 'import math\nroot = math.sqrt(49)\nprint(int(root))\n',
      hints: [
        "math.sqrt(49) is 7.0.",
        "int(root) gives 7.",
        "Outputs 7.",
      ],
      testCases: [
        {
          expectedOutput: "7",
          description: "Calculates square root of 49 as 7",
        },
      ],
    },
    {
      id: "11-4",
      title: "Time Travel Clock: import datetime",
      estimatedMinutes: 4,
      conceptExplanation: `
### Checking Dates and Time
Games need to know the current date, time elapsed, and player birthdays:

\`\`\`python
import datetime

# Get current date and time:
now = datetime.datetime.now()
print(f"Current Year: {now.year}")
\`\`\`
You can also format it neatly like \`"2026-10-11"\`!
      `,
      relatableStory: "Like an in-game day/night cycle, or giving players a daily reward when they log in each morning!",
      starterCode: 'import datetime\n# Create a specific date: Year 2026, Month 10, Day 11\nd = datetime.date(2026, 10, 11)\nprint(d.year)\n',
      solutionCode: 'import datetime\nd = datetime.date(2026, 10, 11)\nprint(d.year)\n',
      hints: [
        "d.year retrieves the year 2026.",
        "Outputs 2026.",
      ],
      testCases: [
        {
          expectedOutput: "2026",
          description: "Outputs year 2026",
        },
      ],
    },
    {
      id: "11-5",
      title: "Secret Diary Vault Project",
      estimatedMinutes: 5,
      conceptExplanation: `
### Capstone: Time-stamped Diary Entry
Combine files, strings, and modules!
Write an automated logger that saves a player's achievement to a file and displays a confirmation message:

\`\`\`python
entry = "Achievement Unlocked: Dragon Slayer!"
with open("achievements.txt", "w") as f:
    f.write(entry)

print("Saved to vault successfully!")
\`\`\`
      `,
      relatableStory: "Your game's autosave feature: every time you defeat a boss, the game saves your triumph automatically!",
      starterCode: 'entry = "Boss Defeated"\nwith open("save.txt", "w") as f:\n    f.write(entry)\nprint("Game Saved!")\n',
      solutionCode: 'entry = "Boss Defeated"\nwith open("save.txt", "w") as f:\n    f.write(entry)\nprint("Game Saved!")\n',
      hints: [
        "Writes to save.txt.",
        "Prints 'Game Saved!'.",
        "Outputs Game Saved!",
      ],
      testCases: [
        {
          expectedOutput: "Game Saved!",
          description: "Outputs Game Saved!",
        },
      ],
    },
  ],
  questionBank: [
    // 1-10: MCQ
    {
      id: "q11-01",
      levelId: 11,
      topic: "modules",
      type: "mcq",
      prompt: "Which keyword brings an external Python module into your script?",
      options: ["include", "import", "using", "require"],
      correctAnswer: 1,
      explanation: "import is the Python keyword for loading modules.",
    },
    {
      id: "q11-02",
      levelId: 11,
      topic: "random",
      type: "mcq",
      prompt: "What does random.randint(1, 10) return?",
      options: ["A float between 0 and 1", "A random integer between 1 and 10 inclusive", "Always 10", "A random list"],
      correctAnswer: 1,
      explanation: "random.randint(a, b) returns a random integer between a and b inclusive.",
    },
    {
      id: "q11-03",
      levelId: 11,
      topic: "random",
      type: "mcq",
      prompt: "Which function picks a random element from a list?",
      options: ["random.pick()", "random.choice()", "random.sample_one()", "random.select()"],
      correctAnswer: 1,
      explanation: "random.choice(sequence) picks a random element.",
    },
    {
      id: "q11-04",
      levelId: 11,
      topic: "math",
      type: "mcq",
      prompt: "What does math.sqrt(25) calculate?",
      options: ["Square root (5.0)", "25 squared (625)", "25 / 2 (12.5)", "Absolute value"],
      correctAnswer: 0,
      explanation: "math.sqrt calculates the square root: 5.0.",
    },
    {
      id: "q11-05",
      levelId: 11,
      topic: "files",
      type: "mcq",
      prompt: "Which file mode opens a file for writing (overwriting existing content)?",
      options: ["'r'", "'w'", "'a'", "'x'"],
      correctAnswer: 1,
      explanation: "'w' is write mode.",
    },
    {
      id: "q11-06",
      levelId: 11,
      topic: "files",
      type: "mcq",
      prompt: "Which file mode appends new content to the end of an existing file?",
      options: ["'w'", "'a'", "'r'", "'end'"],
      correctAnswer: 1,
      explanation: "'a' is append mode.",
    },
    {
      id: "q11-07",
      levelId: 11,
      topic: "files",
      type: "mcq",
      prompt: "Why is using 'with open(...) as f:' recommended?",
      options: ["It runs 10x faster", "It automatically closes the file when done", "It encrypts files", "It prevents deleting files"],
      correctAnswer: 1,
      explanation: "The with statement ensures the file is cleanly closed automatically.",
    },
    {
      id: "q11-08",
      levelId: 11,
      topic: "math",
      type: "mcq",
      prompt: "What does math.ceil(3.2) return?",
      options: ["3", "4", "3.2", "Error"],
      correctAnswer: 1,
      explanation: "math.ceil rounds up to the next ceiling integer: 4.",
    },
    {
      id: "q11-09",
      levelId: 11,
      topic: "math",
      type: "mcq",
      prompt: "What does math.floor(3.9) return?",
      options: ["4", "3", "3.9", "Error"],
      correctAnswer: 1,
      explanation: "math.floor rounds down to the floor integer: 3.",
    },
    {
      id: "q11-10",
      levelId: 11,
      topic: "datetime",
      type: "mcq",
      prompt: "Which built-in module deals with dates, time, and timestamps?",
      options: ["timekeeper", "clock", "datetime", "calendar_only"],
      correctAnswer: 2,
      explanation: "datetime is the standard module for date and time handling.",
    },

    // 11-20: Fill-in-the-blank
    {
      id: "q11-11",
      levelId: 11,
      topic: "keywords",
      type: "fill_blank",
      prompt: "Fill in the keyword: ____ random",
      correctAnswer: "import",
      explanation: "import brings in modules.",
    },
    {
      id: "q11-12",
      levelId: 11,
      topic: "files",
      type: "fill_blank",
      prompt: "Fill in the context manager keyword: ____ open(\"file.txt\") as f:",
      correctAnswer: "with",
      explanation: "with manages file contexts.",
    },
    {
      id: "q11-13",
      levelId: 11,
      topic: "files",
      type: "fill_blank",
      prompt: "What mode reads a file: open(\"data.txt\", \"____\")",
      correctAnswer: "r",
      explanation: "'r' mode reads.",
    },
    {
      id: "q11-14",
      levelId: 11,
      topic: "math",
      type: "fill_blank",
      prompt: "Fill in the square root function: math.____(81)",
      correctAnswer: "sqrt",
      explanation: "math.sqrt.",
    },
    {
      id: "q11-15",
      levelId: 11,
      topic: "math",
      type: "fill_blank",
      prompt: "What is math.sqrt(100)?",
      correctAnswer: "10.0",
      explanation: "Square root of 100 is 10.0.",
    },
    {
      id: "q11-16",
      levelId: 11,
      topic: "random",
      type: "fill_blank",
      prompt: "Fill in the function for random integer: random.____(1, 6)",
      correctAnswer: "randint",
      explanation: "random.randint.",
    },
    {
      id: "q11-17",
      levelId: 11,
      topic: "random",
      type: "fill_blank",
      prompt: "Fill in function to choose from list: random.____([\"A\", \"B\"])",
      correctAnswer: "choice",
      explanation: "random.choice.",
    },
    {
      id: "q11-18",
      levelId: 11,
      topic: "files",
      type: "fill_blank",
      prompt: "What method writes text to a file: f.____(\"Hello\")",
      correctAnswer: "write",
      explanation: "f.write.",
    },
    {
      id: "q11-19",
      levelId: 11,
      topic: "files",
      type: "fill_blank",
      prompt: "What method reads text from a file: f.____()",
      correctAnswer: "read",
      explanation: "f.read.",
    },
    {
      id: "q11-20",
      levelId: 11,
      topic: "math",
      type: "fill_blank",
      prompt: "What constant in math holds 3.14159... ? math.____",
      correctAnswer: "pi",
      explanation: "math.pi.",
    },

    // 21-28: Predict-the-output
    {
      id: "q11-21",
      levelId: 11,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'import math\nprint(int(math.sqrt(36)))',
      correctAnswer: "6",
      explanation: "math.sqrt(36) is 6.0, int is 6.",
    },
    {
      id: "q11-22",
      levelId: 11,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'import math\nprint(math.floor(5.8))',
      correctAnswer: "5",
      explanation: "floor rounds down to 5.",
    },
    {
      id: "q11-23",
      levelId: 11,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'import math\nprint(math.ceil(5.2))',
      correctAnswer: "6",
      explanation: "ceil rounds up to 6.",
    },
    {
      id: "q11-24",
      levelId: 11,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'import random\nrandom.seed(1)\nprint(random.randint(10, 10))',
      correctAnswer: "10",
      explanation: "Range between 10 and 10 can only be 10.",
    },
    {
      id: "q11-25",
      levelId: 11,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'import datetime\nd = datetime.date(2026, 5, 20)\nprint(d.month)',
      correctAnswer: "5",
      explanation: "Month is 5.",
    },
    {
      id: "q11-26",
      levelId: 11,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'import datetime\nd = datetime.date(2026, 5, 20)\nprint(d.day)',
      correctAnswer: "20",
      explanation: "Day is 20.",
    },
    {
      id: "q11-27",
      levelId: 11,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'with open("msg.txt", "w") as f:\n    f.write("Hi")\nwith open("msg.txt", "r") as f:\n    print(f.read())',
      correctAnswer: "Hi",
      explanation: "Reads back Hi.",
    },
    {
      id: "q11-28",
      levelId: 11,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'import random\nitems = ["Sword"]\nprint(random.choice(items))',
      correctAnswer: "Sword",
      explanation: "Only Sword exists to pick.",
    },

    // 29-34: Find-the-bug
    {
      id: "q11-29",
      levelId: 11,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the misspelled import keyword:",
      starterCode: 'improt math\nprint(math.pi)',
      correctAnswer: 'import math\nprint(math.pi)',
      explanation: "The keyword is spelled import.",
    },
    {
      id: "q11-30",
      levelId: 11,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the misspelled function 'math.sqr':",
      starterCode: 'import math\nprint(math.sqr(9))',
      correctAnswer: 'import math\nprint(math.sqrt(9))',
      explanation: "The function is math.sqrt().",
    },
    {
      id: "q11-31",
      levelId: 11,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the missing 'as' in the with statement:",
      starterCode: 'with open("a.txt", "r") f:\n    print(f.read())',
      correctAnswer: 'with open("a.txt", "r") as f:\n    print(f.read())',
      explanation: "The syntax requires 'as f:'.",
    },
    {
      id: "q11-32",
      levelId: 11,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the function name: random uses 'randint', not 'rand_int':",
      starterCode: 'import random\nprint(random.rand_int(1, 6))',
      correctAnswer: 'import random\nprint(random.randint(1, 6))',
      explanation: "The function is random.randint().",
    },
    {
      id: "q11-33",
      levelId: 11,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the module name 'dates' to 'datetime':",
      starterCode: 'import dates',
      correctAnswer: 'import datetime',
      explanation: "The standard module is datetime.",
    },
    {
      id: "q11-34",
      levelId: 11,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the missing colon after with open:",
      starterCode: 'with open("f.txt", "w") as f\n    f.write("ok")',
      correctAnswer: 'with open("f.txt", "w") as f:\n    f.write("ok")',
      explanation: "Add colon : at the end of the with line.",
    },

    // 35-40: Write-the-code
    {
      id: "q11-35",
      levelId: 11,
      topic: "write_code",
      type: "write_code",
      prompt: "Import math and print the square root of 144 as an integer using int(math.sqrt(144)).",
      starterCode: '# Import math and print sqrt:\n',
      correctAnswer: 'import math\nprint(int(math.sqrt(144)))',
      explanation: "Prints 12.",
      testCases: [
        {
          expectedOutput: "12",
          description: "Outputs 12",
        },
      ],
    },
    {
      id: "q11-36",
      levelId: 11,
      topic: "write_code",
      type: "write_code",
      prompt: "Import math and print math.ceil(7.1).",
      starterCode: '# Import math and print ceil:\n',
      correctAnswer: 'import math\nprint(math.ceil(7.1))',
      explanation: "Prints 8.",
      testCases: [
        {
          expectedOutput: "8",
          description: "Outputs 8",
        },
      ],
    },
    {
      id: "q11-37",
      levelId: 11,
      topic: "write_code",
      type: "write_code",
      prompt: "Import random. Use random.choice on ['Dragon'] and print it.",
      starterCode: '# Pick from single item list:\n',
      correctAnswer: 'import random\nprint(random.choice(["Dragon"]))',
      explanation: "Prints Dragon.",
      testCases: [
        {
          expectedOutput: "Dragon",
          description: "Outputs Dragon",
        },
      ],
    },
    {
      id: "q11-38",
      levelId: 11,
      topic: "write_code",
      type: "write_code",
      prompt: "Write code: with open('test.txt', 'w') as f: write 'Success'. Then open and print f.read().",
      starterCode: '# Write and read test.txt:\n',
      correctAnswer: 'with open("test.txt", "w") as f:\n    f.write("Success")\nwith open("test.txt", "r") as f:\n    print(f.read())',
      explanation: "Prints Success.",
      testCases: [
        {
          expectedOutput: "Success",
          description: "Outputs Success",
        },
      ],
    },
    {
      id: "q11-39",
      levelId: 11,
      topic: "write_code",
      type: "write_code",
      prompt: "Import datetime. Create d = datetime.date(2026, 12, 25). Print d.day.",
      starterCode: '# Print day of datetime:\n',
      correctAnswer: 'import datetime\nd = datetime.date(2026, 12, 25)\nprint(d.day)',
      explanation: "Prints 25.",
      testCases: [
        {
          expectedOutput: "25",
          description: "Outputs 25",
        },
      ],
    },
    {
      id: "q11-40",
      levelId: 11,
      topic: "write_code",
      type: "write_code",
      prompt: "Import math and print math.floor(9.9).",
      starterCode: '# Import math and print floor:\n',
      correctAnswer: 'import math\nprint(math.floor(9.9))',
      explanation: "Prints 9.",
      testCases: [
        {
          expectedOutput: "9",
          description: "Outputs 9",
        },
      ],
    },
  ],
};
