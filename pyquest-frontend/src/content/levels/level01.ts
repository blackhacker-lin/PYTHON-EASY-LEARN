import { Level } from "../types";

export const level01: Level = {
  id: 1,
  title: "Hello Python",
  slug: "hello-python",
  stage: "Beginner",
  theme: "The Talking Robot 🤖",
  mascotGreeting: "Greetings Dev Mitran! I am Optimus-Py, your AI robot tutor 🤖. Ready to activate your first Python command?",
  description: "Learn how computers follow instructions step by step, print fun messages, and write secret comments.",
  badge: {
    name: "Robot Coder",
    icon: "🤖",
    color: "from-cyan-500 to-blue-600",
    description: "Mastered the art of giving Python its first voice!",
  },
  lessons: [
    {
      id: "1-1",
      title: "The Talking Robot: print()",
      estimatedMinutes: 3,
      conceptExplanation: `
### What is Python?
Python is a super friendly language you can use to talk to your computer! Just like you speak English with your friends, you use Python to tell the computer what games, animations, and math to do.

### The Magic Spell: \`print()\`
To make the computer say something on screen, we use the magic word:
\`\`\`python
print("Hello, World!")
\`\`\`
Notice two important things:
1. **Parentheses \`()\`**: Like hands cupped around the mouth, holding the message.
2. **Quotation marks \`""\`**: Text inside quotes is called a **String** (words tied together like a string of beads).
      `,
      prerequisites: ["No prior programming knowledge required — starts from ground zero!"],
      learningObjectives: [
        "Explain what the print() function does in Python.",
        "Recognize the role of parentheses () and quotation marks \"\".",
        "Successfully write and run a program that outputs text to the screen.",
      ],
      relatableStory: "Imagine giving your pet robot a megaphone! Whenever you whisper `print(\"Bark!\")`, the robot barks loudly for everyone to hear.",
      analogyBoundary: "Unlike a real megaphone that amplifies your voice automatically, Python requires exact spelling and quotes. If you forget the quotes, Python looks for a variable instead of reading the words!",
      workedExample: {
        title: "Your First Announcement",
        code: 'print("Optimus-Py is online!")\nprint(42)',
        expectedOutput: "Optimus-Py is online!\n42",
        explanation: "Notice the string uses quotation marks, while the number 42 does not need quotes. Both display cleanly on screen.",
      },
      predictChallenge: {
        codeSnippet: 'print("Python Champion")\nprint(100)',
        options: [
          "Python Champion 100 on one line",
          "Python Champion on line 1, and 100 on line 2",
          "An error because 100 has no quotes",
          "Nothing, because there is no megaphone",
        ],
        correctAnswer: 1,
        explanation: "Each print() statement automatically prints its content on a fresh new line! Numbers don't require quotes.",
      },
      guidedSteps: [
        "Step 1: Type the word print in lowercase letters.",
        "Step 2: Add opening and closing parentheses: print().",
        "Step 3: Put double quotes inside: print(\"\").",
        "Step 4: Type your message between the quotes: print(\"Hello, World!\").",
      ],
      starterCode: '# Cast your first spell!\nprint("Hello, World!")\n',
      solutionCode: 'print("Hello, World!")\n',
      hints: [
        "Use the magic word print followed by round brackets ().",
        "Put your message inside double quotes \" \" or single quotes ' '.",
        "Make sure the spelling is print in all lowercase letters!",
      ],
      testCases: [
        {
          expectedOutput: "Hello, World!",
          description: "Must print Hello, World! to the console",
          strategy: "normalized_output",
        },
      ],
      recap: {
        keyRules: [
          "print() outputs words or numbers to the terminal screen.",
          "Text strings must be wrapped in matching quotation marks: \"...\" or '...'.",
          "Python is case-sensitive: Print() with a capital P will cause a NameError!",
        ],
        commonMistakes: [
          "Forgetting the closing parenthesis: print(\"Hello\"",
          "Mismatched quotes: print(\"Hello')",
          "Capitalizing Print: Print(\"Hi\")",
        ],
      },
      masteryCriteria: {
        criteria: [
          "Can output a string without syntax errors",
          "Understands the difference between string text and command names",
          "Successfully passes behavioral output check without manual assistance",
        ],
        minimumScorePercent: 100,
      },
    },
    {
      id: "1-2",
      title: "Multiple Spell Chants",
      estimatedMinutes: 4,
      prerequisites: ["Lesson 1-1: What print() is and how quotes enclose strings"],
      learningObjectives: [
        "Call print() multiple times sequentially.",
        "Understand that each print() automatically begins on a new line.",
        "Print multiple types of messages including strings and empty lines.",
      ],
      conceptExplanation: `
### Speaking in Full Sentences
You don't have to stop at just one line! You can call \`print()\` as many times as you like.

Each \`print()\` naturally starts on a brand-new line:
\`\`\`python
print("Level 1 Started!")
print("Welcome to Python Island!")
\`\`\`

You can also print empty lines just by typing \`print()\`.
      `,
      relatableStory: "Like cheerleaders chanting line by line at a cricket match: first shout the team name, then shout 'Four!', then 'Six!'",
      analogyBoundary: "Unlike human voices shouting together at once, Python executes prints one at a time from top to bottom.",
      workedExample: {
        title: "Multi-line Stadium Chants",
        code: 'print("Go Tigers!")\nprint("Score the Goal!")',
        expectedOutput: "Go Tigers!\nScore the Goal!",
        explanation: "The first line displays, then Python automatically moves the cursor down to the next line for the second call.",
      },
      predictChallenge: {
        codeSnippet: 'print("Apple")\nprint("Banana")\nprint("Cherry")',
        options: [
          "Apple Banana Cherry on 1 line",
          "3 lines: Apple, then Banana, then Cherry",
          "Cherry Banana Apple (backwards)",
          "Error because of 3 prints",
        ],
        correctAnswer: 1,
        explanation: "Python runs line 1, then line 2, then line 3, giving 3 separate lines of text.",
      },
      guidedSteps: [
        "Step 1: Write your first print statement with your favorite game: print(\"Minecraft\").",
        "Step 2: Press Enter to move to line 2.",
        "Step 3: Write your second print statement with your favorite snack: print(\"Pizza\").",
      ],
      starterCode: '# Print two lines: your favorite game, then your favorite snack!\nprint("Minecraft")\n',
      solutionCode: 'print("Minecraft")\nprint("Pizza")\n',
      hints: [
        "Add a second print() statement directly underneath the first one.",
        "Make sure each print() is on its own separate line.",
        "Wrap the snack name inside quotes like \"Pizza\" or \"Samosa\".",
      ],
      testCases: [
        {
          expectedOutput: "Minecraft\nPizza",
          description: "Prints the game on line 1 and the snack on line 2",
          strategy: "normalized_output",
        },
      ],
      recap: {
        keyRules: [
          "Each print() outputs to a new line automatically.",
          "Code is processed strictly one statement at a time.",
        ],
        commonMistakes: [
          "Trying to put two prints on the same line without a newline.",
          "Forgetting to wrap second-line text in quotes.",
        ],
      },
      masteryCriteria: {
        criteria: [
          "Can output multi-line text across distinct lines",
          "Uses proper string syntax for every line",
        ],
        minimumScorePercent: 100,
      },
    },
    {
      id: "1-3",
      title: "Secret Scribbles: Comments (#)",
      estimatedMinutes: 3,
      prerequisites: ["Lesson 1-1 and 1-2: Basic print() syntax"],
      learningObjectives: [
        "Define what a code comment is in Python.",
        "Use the # symbol to write human-readable notes.",
        "Differentiate between code executed by Python and comments ignored by Python.",
      ],
      conceptExplanation: `
### Notes for Humans, Invisible to Computers!
Sometimes programmers want to write notes to remind themselves how their code works, or to leave funny secret messages.

In Python, any line starting with a hash symbol \`#\` is a **Comment**:
\`\`\`python
# This is a secret message! Python ignores this completely.
print("Only this shows up!")
\`\`\`

Computers skip right past comments, but your human friends will thank you for explaining your clever ideas!
      `,
      relatableStory: "Think of `#` like writing in invisible ink that only human detectives with special glasses can see, while the robot computer walks right past it.",
      analogyBoundary: "Comments do not affect runtime execution or speed, but too many messy comments can clutter code for humans.",
      workedExample: {
        title: "Developer Notes",
        code: '# Setup character\nprint("Player ready!") # status check',
        expectedOutput: "Player ready!",
        explanation: "Everything after '#' on any line is ignored by Python during execution.",
      },
      predictChallenge: {
        codeSnippet: '# print("Hero")\nprint("Sidekick")',
        options: [
          "Hero\\nSidekick",
          "Hero",
          "Sidekick",
          "Nothing prints",
        ],
        correctAnswer: 2,
        explanation: "Because Hero is prefixed with #, it is treated as a comment and ignored! Only Sidekick prints.",
      },
      guidedSteps: [
        "Step 1: On line 1, write a comment starting with # explaining your name.",
        "Step 2: On line 2, ensure print(\"PyQuest Explorer\") is kept intact.",
      ],
      starterCode: '# Write a comment explaining who you are below\n# My name is ...\nprint("PyQuest Explorer")\n',
      solutionCode: '# My name is Aarav\nprint("PyQuest Explorer")\n',
      hints: [
        "Start your comment line with the # symbol.",
        "Python will completely ignore whatever comes after # on that line.",
        "The print statement should print 'PyQuest Explorer'.",
      ],
      testCases: [
        {
          expectedOutput: "PyQuest Explorer",
          description: "Prints PyQuest Explorer while leaving comments ignored",
          strategy: "normalized_output",
        },
      ],
      recap: {
        keyRules: [
          "# designates a single-line comment.",
          "Comments are for programmers, documentation, and debugging.",
        ],
        commonMistakes: [
          "Forgetting the # symbol, which leads to SyntaxError.",
          "Accidentally commenting out important code with #.",
        ],
      },
      masteryCriteria: {
        criteria: [
          "Correctly places comments without causing syntax errors",
          "Verifies that comments do not produce printed output",
        ],
        minimumScorePercent: 100,
      },
    },
    {
      id: "1-4",
      title: "Cooking Up Instructions (Order of Execution)",
      estimatedMinutes: 4,
      prerequisites: ["Lesson 1-1, 1-2, and 1-3"],
      learningObjectives: [
        "Explain sequential execution in Python.",
        "Predict output order based on top-to-bottom line sequencing.",
        "Construct a sequenced countdown program.",
      ],
      conceptExplanation: `
### Step by Step, Like a Recipe
Computers are very obedient: they follow your instructions strictly **from top to bottom**, one line after the other.

Just like baking a cake:
1. Crack the eggs
2. Mix the batter
3. Bake in oven

If you change the order of your \`print()\` statements, the output changes too!
\`\`\`python
print("3... Ready!")
print("2... Set!")
print("1... GO!")
\`\`\`
      `,
      relatableStory: "If you put your shoes on before your socks, funny things happen! Python always follows order 1, 2, 3.",
      analogyBoundary: "Unlike human chefs who can multi-task, basic Python scripts strictly execute line 1, then line 2, without skipping ahead.",
      workedExample: {
        title: "Traffic Light Sequence",
        code: 'print("Red - Stop")\nprint("Yellow - Get Ready")\nprint("Green - Go")',
        expectedOutput: "Red - Stop\nYellow - Get Ready\nGreen - Go",
        explanation: "Python guarantees sequential execution: Red first, then Yellow, then Green.",
      },
      predictChallenge: {
        codeSnippet: 'print("Finish")\nprint("Middle")\nprint("Start")',
        options: [
          "Start\\nMiddle\\nFinish",
          "Finish\\nMiddle\\nStart",
          "Random order",
          "Start Finish Middle",
        ],
        correctAnswer: 1,
        explanation: "Python runs exactly top-to-bottom. The line written first is executed first!",
      },
      guidedSteps: [
        "Step 1: Check lines 1 and 2: print(\"3\") and print(\"2\").",
        "Step 2: Add line 3: print(\"1\").",
        "Step 3: Add line 4: print(\"Blast off!\").",
      ],
      starterCode: '# Create a rocket countdown: 3, 2, 1, Blast off!\nprint("3")\nprint("2")\n',
      solutionCode: 'print("3")\nprint("2")\nprint("1")\nprint("Blast off!")\n',
      hints: [
        "Add print(\"1\") on the third line.",
        "Add print(\"Blast off!\") on the fourth line.",
        "Check that each print is on its own line in the exact order.",
      ],
      testCases: [
        {
          expectedOutput: "3\n2\n1\nBlast off!",
          description: "Must print the countdown 3, 2, 1, Blast off! in sequence",
          strategy: "normalized_output",
        },
      ],
      recap: {
        keyRules: [
          "Execution flows strictly from line 1 downward.",
          "Reordering lines directly changes program outcome.",
        ],
        commonMistakes: [
          "Writing steps out of order.",
          "Mixing up number strings vs calculated values.",
        ],
      },
      masteryCriteria: {
        criteria: [
          "Accurately constructs multi-step sequences",
          "Demonstrates understanding of sequential top-to-bottom flow",
        ],
        minimumScorePercent: 100,
      },
    },
    {
      id: "1-5",
      title: "Your First Robot Hero (Mini Project)",
      estimatedMinutes: 5,
      prerequisites: ["Lessons 1-1 through 1-4: print(), comments, sequencing"],
      learningObjectives: [
        "Synthesize print(), comments, and sequence into a complete project.",
        "Create an organized robot character card.",
        "Pass multi-line behavioral verification.",
      ],
      conceptExplanation: `
### Put It All Together!
Now let's build your very first interactive pet robot introduction card!

Use comments to organize your code into sections:
1. Robot Name
2. Robot Superpower
3. A ready for action signal!

Example:
\`\`\`python
# Robot Bio
print("Name: Robo-Buddy")
print("Power: Laser Eyes")
print("Ready for action!")
\`\`\`
      `,
      relatableStory: "You're coding the greeting screen of your arcade machine before players put in their coin!",
      analogyBoundary: "A real robot needs electrical power and actuators; our software robot lives in code statements on the terminal.",
      workedExample: {
        title: "Arcade Champion Profile",
        code: '# Player Card\nprint("Player: Optimus-Py")\nprint("Skill: Python Master")',
        expectedOutput: "Player: Optimus-Py\nSkill: Python Master",
        explanation: "Combines clear organizational comments with formatted printed output.",
      },
      predictChallenge: {
        codeSnippet: '# Character Profile\nprint("Hero: Jet")\n# Secret Weapon\nprint("Weapon: Code Beam")',
        options: [
          "Prints 4 lines including comments",
          "Prints 2 lines: Hero: Jet, then Weapon: Code Beam",
          "Prints 1 line: Hero: Jet Weapon: Code Beam",
          "Syntax Error",
        ],
        correctAnswer: 1,
        explanation: "The two comments are ignored, and the two print statements produce two lines.",
      },
      guidedSteps: [
        "Step 1: Keep line 3: print(\"Name: Robo-Dog\").",
        "Step 2: Keep line 5: print(\"Power: Jetpack\").",
        "Step 3: Add a third print statement: print(\"Ready for action!\").",
      ],
      starterCode: '# Robot Character Card\n# Section 1: Name\nprint("Name: Robo-Dog")\n# Section 2: Power\nprint("Power: Jetpack")\n',
      solutionCode: '# Robot Character Card\n# Section 1: Name\nprint("Name: Robo-Dog")\n# Section 2: Power\nprint("Power: Jetpack")\nprint("Ready for action!")\n',
      hints: [
        "Keep the existing robot name and power lines.",
        "Add a third print statement at the end saying 'Ready for action!'.",
        "Run the code to see your robot report for duty!",
      ],
      testCases: [
        {
          expectedOutput: "Name: Robo-Dog\nPower: Jetpack\nReady for action!",
          description: "Prints the full 3-line robot profile",
          strategy: "normalized_output",
        },
      ],
      recap: {
        keyRules: [
          "Mini-projects combine all lessons in a level.",
          "Comments keep code structured and readable for other programmers.",
        ],
        commonMistakes: [
          "Deleting the starter code lines instead of adding to them.",
          "Typing 'ready for action' with mismatched capitalization.",
        ],
      },
      masteryCriteria: {
        criteria: [
          "Constructs a complete 3-line robot character profile",
          "Maintains comments without syntax errors",
          "Passes behavioral test suite with 100% accuracy",
        ],
        minimumScorePercent: 100,
      },
    },
  ],
  questionBank: [
    // 1-10: MCQ
    {
      id: "q1-01",
      levelId: 1,
      topic: "print",
      type: "mcq",
      prompt: "Which magic Python function displays text onto the screen?",
      options: ["display()", "show()", "print()", "shout()"],
      correctAnswer: 2,
      explanation: "print() is Python's built-in function to output messages to the screen.",
    },
    {
      id: "q1-02",
      levelId: 1,
      topic: "comments",
      type: "mcq",
      prompt: "Which symbol do you use to write a comment in Python?",
      options: ["//", "#", "/* */", "--"],
      correctAnswer: 1,
      explanation: "In Python, the hash symbol (#) creates a comment that the computer ignores.",
    },
    {
      id: "q1-03",
      levelId: 1,
      topic: "strings",
      type: "mcq",
      prompt: "What must you put around text so Python knows it is a String?",
      options: ["Quotes like \" \" or ' '", "Curly brackets { }", "Square brackets [ ]", "Dollar signs $ $"],
      correctAnswer: 0,
      explanation: "Text must be enclosed in quotes like \"Hello\" or 'Hello' to become a valid string.",
    },
    {
      id: "q1-04",
      levelId: 1,
      topic: "execution_order",
      type: "mcq",
      prompt: "How does Python execute lines in a script?",
      options: ["Bottom to top", "Random order", "Top to bottom", "All lines at the exact same millisecond"],
      correctAnswer: 2,
      explanation: "Python reads and executes your script sequentially from top to bottom.",
    },
    {
      id: "q1-05",
      levelId: 1,
      topic: "case_sensitivity",
      type: "mcq",
      prompt: "What happens if you type Print(\"Hello\") with a capital P?",
      options: ["It works normally", "It prints in ALL CAPS", "Python throws a NameError", "The computer restarts"],
      correctAnswer: 2,
      explanation: "Python is case-sensitive! print must always be lowercase.",
    },
    {
      id: "q1-06",
      levelId: 1,
      topic: "print",
      type: "mcq",
      prompt: "What will print(\"3 + 5\") show on screen?",
      options: ["8", "3 + 5", "Error", "35"],
      correctAnswer: 1,
      explanation: "Because \"3 + 5\" is wrapped in quotes, Python treats it as literal text, not math!",
    },
    {
      id: "q1-07",
      levelId: 1,
      topic: "print",
      type: "mcq",
      prompt: "What does print(3 + 5) without quotes show?",
      options: ["3 + 5", "8", "\"8\"", "Error"],
      correctAnswer: 1,
      explanation: "Without quotes, Python calculates the math expression: 3 + 5 equals 8!",
    },
    {
      id: "q1-08",
      levelId: 1,
      topic: "comments",
      type: "mcq",
      prompt: "Why do programmers write comments?",
      options: ["To slow down the computer", "To make the file look colorful", "To leave notes explaining how the code works", "To translate code to French"],
      correctAnswer: 2,
      explanation: "Comments help human programmers (and your future self) understand what the code is doing.",
    },
    {
      id: "q1-09",
      levelId: 1,
      topic: "newlines",
      type: "mcq",
      prompt: "What does calling print() with nothing inside do?",
      options: ["Crashes the program", "Prints a blank empty line", "Prints the word 'nothing'", "Clears the screen"],
      correctAnswer: 1,
      explanation: "Calling print() outputs a clean blank newline.",
    },
    {
      id: "q1-10",
      levelId: 1,
      topic: "syntax",
      type: "mcq",
      prompt: "Which of the following is written correctly?",
      options: ["print(Hello)", "print \"Hello\"", "print(\"Hello\")", "PRINT(Hello)"],
      correctAnswer: 2,
      explanation: "print(\"Hello\") has lowercase print, parentheses, and matching quotes.",
    },

    // 11-20: Fill-in-the-blank
    {
      id: "q1-11",
      levelId: 1,
      topic: "print",
      type: "fill_blank",
      prompt: "Complete the keyword to output to screen: ____(\"Game Over\")",
      correctAnswer: "print",
      explanation: "The keyword is print.",
    },
    {
      id: "q1-12",
      levelId: 1,
      topic: "comments",
      type: "fill_blank",
      prompt: "Type the single character used for comments in Python:",
      correctAnswer: "#",
      explanation: "# is used for single-line comments in Python.",
    },
    {
      id: "q1-13",
      levelId: 1,
      topic: "syntax",
      type: "fill_blank",
      prompt: "What closing bracket is missing here: print(\"Ready\"____",
      correctAnswer: ")",
      explanation: "Every opening round bracket ( requires a closing bracket ).",
    },
    {
      id: "q1-14",
      levelId: 1,
      topic: "strings",
      type: "fill_blank",
      prompt: "What symbol is missing around the word: print(____PyQuest\")",
      correctAnswer: "\"",
      explanation: "Strings require matching opening and closing quotes.",
    },
    {
      id: "q1-15",
      levelId: 1,
      topic: "math",
      type: "fill_blank",
      prompt: "What number will print(10 + 20) display?",
      correctAnswer: "30",
      explanation: "10 + 20 evaluates to 30.",
    },
    {
      id: "q1-16",
      levelId: 1,
      topic: "math",
      type: "fill_blank",
      prompt: "What number will print(5 * 4) display?",
      correctAnswer: "20",
      explanation: "5 * 4 evaluates to 20.",
    },
    {
      id: "q1-17",
      levelId: 1,
      topic: "case_sensitivity",
      type: "fill_blank",
      prompt: "Should the function name 'print' be written in lowercase or uppercase?",
      correctAnswer: "lowercase",
      explanation: "Python functions like print are case-sensitive and must be in lowercase.",
    },
    {
      id: "q1-18",
      levelId: 1,
      topic: "file_extension",
      type: "fill_blank",
      prompt: "What file extension is used for Python files (e.g. game.____)?",
      correctAnswer: "py",
      explanation: "Python scripts end with the .py extension.",
    },
    {
      id: "q1-19",
      levelId: 1,
      topic: "comments",
      type: "fill_blank",
      prompt: "Will the computer execute code written after a # symbol? (yes or no)",
      correctAnswer: "no",
      explanation: "Python ignores everything following a # comment.",
    },
    {
      id: "q1-20",
      levelId: 1,
      topic: "print",
      type: "fill_blank",
      prompt: "How many lines of output does print(\"A\"); print(\"B\") produce?",
      correctAnswer: "2",
      explanation: "Two print statements output across 2 lines.",
    },

    // 21-28: Predict-the-output
    {
      id: "q1-21",
      levelId: 1,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'print("Go!")\nprint("Team!")',
      correctAnswer: "Go!\nTeam!",
      explanation: "Each print statement displays on a separate line.",
    },
    {
      id: "q1-22",
      levelId: 1,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: '# print("Apple")\nprint("Banana")',
      correctAnswer: "Banana",
      explanation: "Apple is commented out, so only Banana gets printed.",
    },
    {
      id: "q1-23",
      levelId: 1,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'print(2 + 2)\nprint("2 + 2")',
      correctAnswer: "4\n2 + 2",
      explanation: "The first line calculates 4, while the second line prints the literal text '2 + 2'.",
    },
    {
      id: "q1-24",
      levelId: 1,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'print("Level", 1)',
      correctAnswer: "Level 1",
      explanation: "Separating items with a comma in print() puts a friendly space between them.",
    },
    {
      id: "q1-25",
      levelId: 1,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'print("Ha" * 3)',
      correctAnswer: "HaHaHa",
      explanation: "Multiplying text by 3 repeats the text 3 times: HaHaHa!",
    },
    {
      id: "q1-26",
      levelId: 1,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'print(100 - 25)',
      correctAnswer: "75",
      explanation: "100 minus 25 is 75.",
    },
    {
      id: "q1-27",
      levelId: 1,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: '# Secret note\n# Another note\nprint("Found it!")',
      correctAnswer: "Found it!",
      explanation: "Comments produce zero output, so only 'Found it!' prints.",
    },
    {
      id: "q1-28",
      levelId: 1,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'print("Start")\n# print("Skip")\nprint("Finish")',
      correctAnswer: "Start\nFinish",
      explanation: "Skip is commented out, leaving Start and Finish.",
    },

    // 29-34: Find-the-bug
    {
      id: "q1-29",
      levelId: 1,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Find and fix the bug in this code so it prints 'Hello Explorer!' without crashing.",
      starterCode: 'print("Hello Explorer!\n',
      correctAnswer: 'print("Hello Explorer!")',
      explanation: "The closing quotation mark and parenthesis were missing at the end.",
    },
    {
      id: "q1-30",
      levelId: 1,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the capitalization error in this print statement:",
      starterCode: 'Print("Champion")',
      correctAnswer: 'print("Champion")',
      explanation: "print must be all lowercase.",
    },
    {
      id: "q1-31",
      levelId: 1,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the quote mismatch bug:",
      starterCode: 'print("Cricket Match\')',
      correctAnswer: 'print("Cricket Match")',
      explanation: "Quotes must match: either both double quotes \" \" or both single quotes ' '.",
    },
    {
      id: "q1-32",
      levelId: 1,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Turn the comment on line 1 into a valid Python comment so the script runs:",
      starterCode: '// This is a note\nprint("Welcome")',
      correctAnswer: '# This is a note\nprint("Welcome")',
      explanation: "Python uses # for comments, not //.",
    },
    {
      id: "q1-33",
      levelId: 1,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the missing brackets in this code:",
      starterCode: 'print "High Score"',
      correctAnswer: 'print("High Score")',
      explanation: "In Python 3, print is a function and requires round brackets ().",
    },
    {
      id: "q1-34",
      levelId: 1,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the missing opening bracket:",
      starterCode: 'print"Game Ready")',
      correctAnswer: 'print("Game Ready")',
      explanation: "An opening bracket ( was missing right after print.",
    },

    // 35-40: Write-the-code
    {
      id: "q1-35",
      levelId: 1,
      topic: "write_code",
      type: "write_code",
      prompt: "Write a line of Python code to print 'Victory Royale' to the screen.",
      starterCode: '# Type your code below:\n',
      correctAnswer: 'print("Victory Royale")',
      explanation: "Use print(\"Victory Royale\").",
      testCases: [
        {
          expectedOutput: "Victory Royale",
          description: "Must output Victory Royale exactly",
        },
      ],
    },
    {
      id: "q1-36",
      levelId: 1,
      topic: "write_code",
      type: "write_code",
      prompt: "Write code to print 100 on line 1, and 200 on line 2.",
      starterCode: '# Print 100 then 200 on separate lines\n',
      correctAnswer: 'print(100)\nprint(200)',
      explanation: "Call print(100) followed by print(200).",
      testCases: [
        {
          expectedOutput: "100\n200",
          description: "Prints 100 on line 1 and 200 on line 2",
        },
      ],
    },
    {
      id: "q1-37",
      levelId: 1,
      topic: "write_code",
      type: "write_code",
      prompt: "Write code that prints 'Hello' and includes a comment '# My Greeting' above it.",
      starterCode: '# Write your comment and print below\n',
      correctAnswer: '# My Greeting\nprint("Hello")',
      explanation: "Add the comment on line 1 and print(\"Hello\") on line 2.",
      testCases: [
        {
          expectedOutput: "Hello",
          description: "Prints Hello to the console",
        },
      ],
    },
    {
      id: "q1-38",
      levelId: 1,
      topic: "write_code",
      type: "write_code",
      prompt: "Write code that calculates and prints the result of 15 * 3.",
      starterCode: '# Print the product of 15 and 3\n',
      correctAnswer: 'print(15 * 3)',
      explanation: "Use print(15 * 3) which computes 45.",
      testCases: [
        {
          expectedOutput: "45",
          description: "Calculates and prints 45",
        },
      ],
    },
    {
      id: "q1-39",
      levelId: 1,
      topic: "write_code",
      type: "write_code",
      prompt: "Write code that prints three lines: 'Red', 'Yellow', 'Green' (like a traffic light).",
      starterCode: '# Traffic light lines\n',
      correctAnswer: 'print("Red")\nprint("Yellow")\nprint("Green")',
      explanation: "Three separate print statements output each traffic color.",
      testCases: [
        {
          expectedOutput: "Red\nYellow\nGreen",
          description: "Prints Red, Yellow, Green line by line",
        },
      ],
    },
    {
      id: "q1-40",
      levelId: 1,
      topic: "write_code",
      type: "write_code",
      prompt: "Write a program that prints 'Power: 9000' using a single print statement with commas: print(\"Power:\", 9000)",
      starterCode: '# Single print with comma\n',
      correctAnswer: 'print("Power:", 9000)',
      explanation: "Comma in print separates words with a space.",
      testCases: [
        {
          expectedOutput: "Power: 9000",
          description: "Outputs Power: 9000",
        },
      ],
    },
  ],
};
