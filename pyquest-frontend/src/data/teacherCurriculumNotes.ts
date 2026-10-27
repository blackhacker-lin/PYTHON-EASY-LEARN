// Detailed Teacher & Instructor Curriculum Dossier for PyQuest
// Provides rich, non-abbreviated pedagogical guides, line-by-line whiteboard examples,
// verified solution breakdowns, common student pitfalls, and verbal classroom prompts.

export interface WhiteboardStep {
  line: string;
  explanation: string;
}

export interface StudentPitfall {
  mistakeTitle: string;
  studentCodeSnippet: string;
  errorThrown: string;
  whyItHappens: string;
  teacherCoachingPrompt: string;
}

export interface DetailedLessonTeachingGuide {
  lessonId: string;
  lessonTitle: string;
  estimatedMinutes: number;
  pedagogicalObjective: string;
  conceptualDeepDive: string;
  realWorldAnalogy: {
    story: string;
    mentalModel: string;
    analogyLimit: string;
  };
  whiteboardDemonstration: {
    title: string;
    code: string;
    steps: WhiteboardStep[];
    expectedOutput: string;
  };
  studentMissionPrompt: string;
  solutionBreakdown: {
    solutionCode: string;
    lineByLineExplanation: WhiteboardStep[];
    validAlternativeVariations: string[];
    whyThisSolutionPasses: string;
  };
  tellStudentPrompt: {
    spokenPrompt: string;
    writtenDirective: string;
    expectedStudentOutcome: string;
  };
  studentPitfalls: StudentPitfall[];
  quickComprehensionCheck: {
    question: string;
    correctAnswer: string;
    explanation: string;
  };
}

export interface DetailedLevelTeachingPlan {
  levelId: number;
  levelTitle: string;
  theme: string;
  instructorOverview: string;
  curriculumMilestone: string;
  prerequisites: string[];
  teachingPacingTips: string;
  lessons: Record<string, DetailedLessonTeachingGuide>;
}

export const detailedTeacherCurriculum: Record<number, DetailedLevelTeachingPlan> = {
  1: {
    levelId: 1,
    levelTitle: "Hello Python",
    theme: "The Talking Robot 🤖",
    instructorOverview:
      "Level 1 introduces absolute beginners to the concept of code execution. Students have never seen a terminal or code editor before. Your primary teaching goal is demystifying the computer: it does not have a brain of its own; it follows exact, character-precise instructions in sequence from top to bottom.",
    curriculumMilestone:
      "Student can independently write print() statements with correct quotes and parentheses, understand that numbers don't require quotes, and use comments for developer notes.",
    prerequisites: ["None. Assumes zero programming experience."],
    teachingPacingTips:
      "Spend 10 minutes demonstrating the robot megaphone analogy. Type intentional typos (like Print with a capital P) on screen to show students that errors are not failures—they are just Python asking for clarification.",
    lessons: {
      "1-1": {
        lessonId: "1-1",
        lessonTitle: "The Talking Robot: print()",
        estimatedMinutes: 5,
        pedagogicalObjective:
          "Teach students what a function call looks like in Python, why parentheses () act as receivers for arguments, and why text must be wrapped in quotation marks to form a String.",
        conceptualDeepDive:
          "Computers read Python code from left to right. When Python encounters the keyword `print`, it looks up an internal system tool that outputs text to standard output (the terminal screen). The parentheses `()` act like hands cupped around the mouth: whatever you put inside the parentheses gets passed into the tool. Text inside quotes (`\"...\"` or `'...'`) is known as a String—a literal string of characters. If you omit the quotes, Python thinks you are referring to a variable or keyword and crashes with a NameError.",
        realWorldAnalogy: {
          story:
            "Imagine giving a pet robot named Optimus-Py a megaphone. Whenever you write `print(\"Hello!\")`, you whisper into the robot's microphone, and the megaphone blasts it out for everyone in the room to hear.",
          mentalModel:
            "Megaphone (print) + Cupped Hands (parentheses) + Speech Bubble (quotation marks).",
          analogyLimit:
            "A human can understand you if you forget quotes or say words imperfectly. Python cannot guess; it requires character-exact punctuation.",
        },
        whiteboardDemonstration: {
          title: "Your First Spoken Command",
          code: 'print("Optimus-Py is online!")\nprint(42)',
          steps: [
            {
              line: 'print("Optimus-Py is online!")',
              explanation:
                "Calls print() with a String literal wrapped in double quotes. Outputs the sentence and automatically advances the terminal to the next line.",
            },
            {
              line: "print(42)",
              explanation:
                "Calls print() with a numeric integer 42. Numbers do NOT use quotation marks. Python prints the number 42 on the second line.",
            },
          ],
          expectedOutput: "Optimus-Py is online!\n42",
        },
        studentMissionPrompt:
          "Write a Python program that makes Optimus-Py announce 'Hello, World!' to the console.",
        solutionBreakdown: {
          solutionCode: 'print("Hello, World!")\n',
          lineByLineExplanation: [
            {
              line: 'print("Hello, World!")',
              explanation:
                "Uses all-lowercase `print`, opens parentheses, wraps 'Hello, World!' with matching double quotes, and closes parentheses.",
            },
          ],
          validAlternativeVariations: [
            "print('Hello, World!') # Single quotes are 100% valid in Python",
            "print(\"Hello, World!\")",
          ],
          whyThisSolutionPasses:
            "The output matches the normalized string 'Hello, World!' exactly, satisfying the console check.",
        },
        tellStudentPrompt: {
          spokenPrompt:
            "Dev Mitran, on your student screen, click Level 1 - Lesson 1. Type print(\"Hello, World!\") in your code editor, and press the green 'Run & Test Code' button! Let's give your robot its first voice!",
          writtenDirective:
            "Log into your student account, open Level 1, Lesson 1: The Talking Robot, enter your print statement, and click Run.",
          expectedStudentOutcome:
            "Student sees 'Hello, World!' printed in the interactive terminal with a green success message.",
        },
        studentPitfalls: [
          {
            mistakeTitle: "Capitalized Function Name",
            studentCodeSnippet: 'Print("Hello, World!")',
            errorThrown: "NameError: name 'Print' is not defined",
            whyItHappens: "Students coming from word processors or auto-capitalization habit.",
            teacherCoachingPrompt:
              "Ask the student: 'Does Python consider uppercase P and lowercase p the same? Look at the first letter of print.'",
          },
          {
            mistakeTitle: "Mismatched Quotation Marks",
            studentCodeSnippet: 'print("Hello, World!\')',
            errorThrown: "SyntaxError: unterminated string literal",
            whyItHappens: "Opening with double quote and closing with single quote.",
            teacherCoachingPrompt:
              "Tell the student: 'Quotes are like twin shoes; both must be double quotes or both must be single quotes.'",
          },
          {
            mistakeTitle: "Missing Parentheses",
            studentCodeSnippet: 'print "Hello, World!"',
            errorThrown: "SyntaxError: Missing parentheses in call to 'print'",
            whyItHappens: "Old Python 2 syntax or misunderstanding function invocation.",
            teacherCoachingPrompt:
              "Remind the student: 'The robot needs cupped hands () to receive your message!'",
          },
        ],
        quickComprehensionCheck: {
          question: "Which of the following will cause a SyntaxError in Python?",
          correctAnswer: 'print("Hello)',
          explanation: "The closing quotation mark is missing, creating an unclosed string literal.",
        },
      },
      "1-2": {
        lessonId: "1-2",
        lessonTitle: "Multiple Spell Chants",
        estimatedMinutes: 5,
        pedagogicalObjective:
          "Demonstrate top-to-bottom sequential execution and how each print() call outputs on a fresh line.",
        conceptualDeepDive:
          "Python executes programs sequentially, line by line, from line 1 to the end. Every invocation of print() appends a newline character (\\n) by default, meaning each statement prints on its own separate line in the terminal.",
        realWorldAnalogy: {
          story: "Like baking a cake following a recipe checklist: Step 1 first, then Step 2, then Step 3. You cannot ice the cake before baking it!",
          mentalModel: "Conveyor belt carrying instructions to the processor one by one.",
          analogyLimit: "In future levels we introduce loops and conditionals that alter the sequential flow.",
        },
        whiteboardDemonstration: {
          title: "Multi-line Output Demonstration",
          code: 'print("3... 2... 1...")\nprint("Blast off! 🚀")',
          steps: [
            {
              line: 'print("3... 2... 1...")',
              explanation: "Prints the countdown on line 1 and drops the cursor down.",
            },
            {
              line: 'print("Blast off! 🚀")',
              explanation: "Prints the launch chant on line 2.",
            },
          ],
          expectedOutput: "3... 2... 1...\nBlast off! 🚀",
        },
        studentMissionPrompt: "Make Optimus-Py print 3 distinct cheer lines in order.",
        solutionBreakdown: {
          solutionCode: 'print("Ready")\nprint("Set")\nprint("Go!")\n',
          lineByLineExplanation: [
            { line: 'print("Ready")', explanation: "Line 1 output" },
            { line: 'print("Set")', explanation: "Line 2 output" },
            { line: 'print("Go!")', explanation: "Line 3 output" },
          ],
          validAlternativeVariations: [
            'print("Ready\\nSet\\nGo!") # Using newline character inside one string',
          ],
          whyThisSolutionPasses: "Each chant appears on its respective line.",
        },
        tellStudentPrompt: {
          spokenPrompt:
            "Dev Mitran, open Lesson 1-2. Write three separate print lines: Ready, Set, and Go! Watch how Python prints each word on a brand new line.",
          writtenDirective: "Write 3 print statements and run the code.",
          expectedStudentOutcome: "Three distinct output lines in the terminal.",
        },
        studentPitfalls: [
          {
            mistakeTitle: "Trying to put multiple prints on one line without separators",
            studentCodeSnippet: 'print("Ready") print("Set")',
            errorThrown: "SyntaxError: invalid syntax",
            whyItHappens: "Students trying to write horizontally instead of pressing Enter.",
            teacherCoachingPrompt:
              "Tell student: 'Every Python command loves having its own clean line. Press Enter after each command.'",
          },
        ],
        quickComprehensionCheck: {
          question: "If you run print('A') and print('B'), how will they appear?",
          correctAnswer: "A on line 1, and B on line 2",
          explanation: "print() adds an automatic line break after every execution.",
        },
      },
      "1-3": {
        lessonId: "1-3",
        lessonTitle: "Secret Scribbles: Comments (#)",
        estimatedMinutes: 4,
        pedagogicalObjective:
          "Explain what code comments are, how the # symbol instructs the Python interpreter to ignore text, and why professional developers write comments.",
        conceptualDeepDive:
          "The hash symbol `#` tells the Python interpreter: 'Everything from this symbol to the end of the line is a developer note—do NOT execute it.' Comments have zero impact on program speed or output. They are communication notes for humans.",
        realWorldAnalogy: {
          story: "Like writing sticky notes in the margin of your textbook or a secret diary note that only you can read.",
          mentalModel: "Invisibility cloak for code.",
          analogyLimit: "Comments cannot hide errors inside executable lines before the # symbol.",
        },
        whiteboardDemonstration: {
          title: "Visible Code vs Invisible Comments",
          code: '# This is a developer note - Python ignores this!\nprint("This line will run!")\n# print("This line is turned off!")',
          steps: [
            {
              line: "# This is a developer note...",
              explanation: "Ignored entirely by Python.",
            },
            {
              line: 'print("This line will run!")',
              explanation: "Executes normally and displays text on screen.",
            },
            {
              line: '# print("This line is turned off!")',
              explanation: "Known as 'commenting out' code for testing.",
            },
          ],
          expectedOutput: "This line will run!",
        },
        studentMissionPrompt: "Write a program with a helpful comment explaining what your code does, followed by a print statement.",
        solutionBreakdown: {
          solutionCode: '# Powering up Optimus-Py\nprint("Systems Online")\n',
          lineByLineExplanation: [
            { line: "# Powering up Optimus-Py", explanation: "Comment starting with #" },
            { line: 'print("Systems Online")', explanation: "Executable statement" },
          ],
          validAlternativeVariations: ['print("Systems Online") # Inline comment'],
          whyThisSolutionPasses: "The code contains at least one comment and outputs the target message.",
        },
        tellStudentPrompt: {
          spokenPrompt:
            "Dev Mitran, open Lesson 1-3. Write a secret developer note starting with the # symbol, then print 'Systems Online'. Notice how Python skips your secret note!",
          writtenDirective: "Write a comment line starting with # and print Systems Online.",
          expectedStudentOutcome: "Only 'Systems Online' appears in the output.",
        },
        studentPitfalls: [
          {
            mistakeTitle: "Forgetting the # symbol",
            studentCodeSnippet: 'This is my comment\nprint("Hello")',
            errorThrown: "SyntaxError: invalid syntax",
            whyItHappens: "Students typing plain English without prefixing with #.",
            teacherCoachingPrompt:
              "Ask student: 'How do we tell Python this is a human note and not a computer spell? Remember the hashtag #!'",
          },
        ],
        quickComprehensionCheck: {
          question: "Does a comment starting with # make your Python code slower?",
          correctAnswer: "No, Python completely ignores it before running.",
          explanation: "Comments are skipped during lexical parsing.",
        },
      },
      "1-4": {
        lessonId: "1-4",
        lessonTitle: "Cooking Up Instructions (Order of Execution)",
        estimatedMinutes: 5,
        pedagogicalObjective:
          "Teach execution order and show how swapping line order changes terminal output.",
        conceptualDeepDive:
          "Execution order is fundamental to algorithmic thinking. Python's program counter points to line 1, executes it, updates state, and advances sequentially. If step 2 relies on step 1, reversing them causes logic bugs.",
        realWorldAnalogy: {
          story: "Wearing socks and shoes! You must put on socks BEFORE shoes. Putting shoes on first creates a big mess!",
          mentalModel: "Step-by-step staircase.",
          analogyLimit: "Functions define blocks that don't execute until called.",
        },
        whiteboardDemonstration: {
          title: "Sequence Matters",
          code: 'print("Step 1: Put on socks")\nprint("Step 2: Put on shoes")',
          steps: [
            { line: 'print("Step 1: Put on socks")', explanation: "Must happen first." },
            { line: 'print("Step 2: Put on shoes")', explanation: "Must happen second." },
          ],
          expectedOutput: "Step 1: Put on socks\nStep 2: Put on shoes",
        },
        studentMissionPrompt: "Arrange 3 cooking steps in the correct order: Chop vegetables, Cook soup, Serve bowl.",
        solutionBreakdown: {
          solutionCode: 'print("Chop vegetables")\nprint("Cook soup")\nprint("Serve bowl")\n',
          lineByLineExplanation: [
            { line: 'print("Chop vegetables")', explanation: "Preparation step" },
            { line: 'print("Cook soup")', explanation: "Cooking step" },
            { line: 'print("Serve bowl")', explanation: "Presentation step" },
          ],
          validAlternativeVariations: [],
          whyThisSolutionPasses: "The terminal lines match the exact logical sequence.",
        },
        tellStudentPrompt: {
          spokenPrompt:
            "Dev Mitran, open Lesson 1-4. Arrange the cooking instructions in order: first chop, then cook, then serve. Run the code and see Python follow your steps sequentially!",
          writtenDirective: "Arrange the print commands in the logical order of cooking.",
          expectedStudentOutcome: "Three chronological steps printed to console.",
        },
        studentPitfalls: [
          {
            mistakeTitle: "Reversing step order",
            studentCodeSnippet: 'print("Serve bowl")\nprint("Chop vegetables")',
            errorThrown: "Behavioral test failure (Incorrect Output)",
            whyItHappens: "Students not reading the expected sequence carefully.",
            teacherCoachingPrompt: "Ask student: 'Can you eat the soup before you cook it? Check your line order.'",
          },
        ],
        quickComprehensionCheck: {
          question: "In what direction does standard Python code run?",
          correctAnswer: "From top to bottom, one line at a time",
          explanation: "Sequential execution starts at line 1 and proceeds downward.",
        },
      },
      "1-5": {
        lessonId: "1-5",
        lessonTitle: "Your First Robot Hero (Mini Project)",
        estimatedMinutes: 6,
        pedagogicalObjective:
          "Consolidate Level 1 skills by creating an ASCII art hero profile card with decorative borders, multiple print lines, and comments.",
        conceptualDeepDive:
          "Combines strings, multiple print statements, special characters, and formatting into a cohesive project that gives students creative pride.",
        realWorldAnalogy: {
          story: "Designing a Pokémon or trading card with a frame, stats, and power moves.",
          mentalModel: "Building a character ID card.",
          analogyLimit: "Static text cards do not yet hold interactive variables (introduced in Level 2).",
        },
        whiteboardDemonstration: {
          title: "Robot Hero Card Template",
          code: 'print("====================")\nprint("HERO: OPTIMUS-PY")\nprint("STATUS: ONLINE")\nprint("====================")',
          steps: [
            { line: 'print("====================")', explanation: "Top border frame" },
            { line: 'print("HERO: OPTIMUS-PY")', explanation: "Hero title" },
            { line: 'print("STATUS: ONLINE")', explanation: "Current status" },
            { line: 'print("====================")', explanation: "Bottom border frame" },
          ],
          expectedOutput: "====================\nHERO: OPTIMUS-PY\nSTATUS: ONLINE\n====================",
        },
        studentMissionPrompt: "Create your personal Robot Hero Profile with a name, power rating, and border.",
        solutionBreakdown: {
          solutionCode: 'print("--------------------")\nprint("Hero: Dev Mitran")\nprint("Power: 9000")\nprint("--------------------")\n',
          lineByLineExplanation: [
            { line: "Top border", explanation: "Frame element" },
            { line: "Hero name", explanation: "Identity attribute" },
            { line: "Power rating", explanation: "Numeric display" },
            { line: "Bottom border", explanation: "Frame closure" },
          ],
          validAlternativeVariations: ["Any decorative borders with matching names"],
          whyThisSolutionPasses: "Meets multiline profile structure criteria.",
        },
        tellStudentPrompt: {
          spokenPrompt:
            "Dev Mitran, open Lesson 1-5 Mini Project! Design your own Hero Card with a name, power level, and cool border. When you finish, you earn your first badge: Robot Coder!",
          writtenDirective: "Build your Robot Hero Card using multiline print statements and submit.",
          expectedStudentOutcome: "Completed card with 100% test pass and Level 1 badge unlocked.",
        },
        studentPitfalls: [
          {
            mistakeTitle: "Unclosed quotes on multiline text",
            studentCodeSnippet: 'print("Line 1\nLine 2")',
            errorThrown: "SyntaxError: EOL while scanning string literal",
            whyItHappens: "Pressing Enter inside quotation marks without triple quotes.",
            teacherCoachingPrompt:
              "Tell student: 'Close your quote and parentheses on each print line before pressing Enter.'",
          },
        ],
        quickComprehensionCheck: {
          question: "How do you print multiple lines in Python 3?",
          correctAnswer: "Using multiple print() statements or \\n inside a string",
          explanation: "Both techniques are valid and produce multiline output.",
        },
      },
    },
  },
  2: {
    levelId: 2,
    levelTitle: "Variables & Data Types",
    theme: "The Magic Backpack 🎒",
    instructorOverview:
      "Level 2 is the most crucial milestone in programming fundamentals. Students transition from static programs to dynamic data storage. Focus heavily on the assignment operator '=' meaning 'STORE INTO', distinct from mathematical equality.",
    curriculumMilestone:
      "Student can declare variables, distinguish integers, floats, and strings, take user input with input(), and cast types with int() and str().",
    prerequisites: ["Level 1 completion: print() and basic string syntax."],
    teachingPacingTips:
      "Use real physical boxes with sticky labels in class. Put a numbered tennis ball in a box labeled 'score' to illustrate state storage.",
    lessons: {
      "2-1": {
        lessonId: "2-1",
        lessonTitle: "Magic Labeled Boxes: Variables",
        estimatedMinutes: 5,
        pedagogicalObjective: "Explain variable assignment with '=' and accessing variable values without quotes in print().",
        conceptualDeepDive:
          "In Python, a variable is a named reference bound to an object in memory. The single '=' sign is the assignment operator. The expression on the right is evaluated first, then bound to the name on the left. In print(score), score is an identifier, not a string literal, so no quotes are used.",
        realWorldAnalogy: {
          story: "A shoe box with a sticky note labeled 'player_score'. Inside you put the number 50. Whenever anyone asks for 'player_score', you look in the box.",
          mentalModel: "Sticky note attached to a memory locker.",
          analogyLimit: "Variables hold references in Python, not duplicate physical clones.",
        },
        whiteboardDemonstration: {
          title: "Assigning and Printing Variables",
          code: 'hero = "Dev Mitran"\nscore = 100\nprint(hero)\nprint(score)',
          steps: [
            { line: 'hero = "Dev Mitran"', explanation: "Creates variable 'hero' holding string 'Dev Mitran'." },
            { line: "score = 100", explanation: "Creates variable 'score' holding integer 100." },
            { line: "print(hero)", explanation: "Notice NO quotes around hero. Prints Dev Mitran." },
            { line: "print(score)", explanation: "Prints 100." },
          ],
          expectedOutput: "Dev Mitran\n100",
        },
        studentMissionPrompt: "Create a variable called hero with your name or hero name and print it without quotes.",
        solutionBreakdown: {
          solutionCode: 'hero = "Dev Mitran"\nprint(hero)\n',
          lineByLineExplanation: [
            { line: 'hero = "Dev Mitran"', explanation: "Assigns string to hero" },
            { line: "print(hero)", explanation: "Prints variable value" },
          ],
          validAlternativeVariations: ['hero = "Iron Man"\nprint(hero)'],
          whyThisSolutionPasses: "Assigns value and prints without quotes.",
        },
        tellStudentPrompt: {
          spokenPrompt:
            "Dev Mitran, open Level 2 Lesson 1. Create a variable named hero, store your hero's name inside, and print it out. Remember: no quotes when calling a variable name!",
          writtenDirective: "Create variable hero and print it.",
          expectedStudentOutcome: "Prints hero name stored in variable.",
        },
        studentPitfalls: [
          {
            mistakeTitle: "Quoting the variable name in print",
            studentCodeSnippet: 'hero = "Iron Man"\nprint("hero")',
            errorThrown: "Prints 'hero' literally instead of 'Iron Man'",
            whyItHappens: "Student forgets that quotes turn names into literal strings.",
            teacherCoachingPrompt:
              "Ask student: 'Do you want to print the word h-e-r-o, or what is inside the box? Take off the quotes to peek inside the box!'",
          },
        ],
        quickComprehensionCheck: {
          question: "What does x = 5 mean in Python?",
          correctAnswer: "Store the value 5 inside the variable named x",
          explanation: "Single '=' is assignment, not equality comparison.",
        },
      },
      "2-2": {
        lessonId: "2-2",
        lessonTitle: "Numbers vs Words: int, float, str",
        estimatedMinutes: 5,
        pedagogicalObjective: "Differentiate whole numbers (int), decimals (float), and text (str).",
        conceptualDeepDive:
          "Python is dynamically typed. '10' is a string of characters (cannot do math directly), whereas 10 is an integer. 10.5 is a float.",
        realWorldAnalogy: {
          story: "Digits on a clock vs words in a storybook.",
          mentalModel: "Different drawers in a toolbox.",
          analogyLimit: "Python allows converting between types via casting functions.",
        },
        whiteboardDemonstration: {
          title: "The Three Core Data Types",
          code: 'age = 12          # int (whole number)\nheight = 145.5    # float (decimal)\nname = "Dev"      # str (text)\nprint(type(age))\nprint(type(height))\nprint(type(name))',
          steps: [
            { line: "age = 12", explanation: "Integer type" },
            { line: "height = 145.5", explanation: "Floating point type" },
            { line: 'name = "Dev"', explanation: "String type" },
          ],
          expectedOutput: "<class 'int'>\n<class 'float'>\n<class 'str'>",
        },
        studentMissionPrompt: "Define an integer for gold_coins and a float for health_pct and print both.",
        solutionBreakdown: {
          solutionCode: "gold_coins = 50\nhealth_pct = 98.5\nprint(gold_coins)\nprint(health_pct)\n",
          lineByLineExplanation: [
            { line: "gold_coins = 50", explanation: "Integer assignment" },
            { line: "health_pct = 98.5", explanation: "Float assignment" },
          ],
          validAlternativeVariations: [],
          whyThisSolutionPasses: "Creates distinct numeric variables and prints them cleanly.",
        },
        tellStudentPrompt: {
          spokenPrompt:
            "Dev Mitran, open Lesson 2-2. Define gold_coins with a whole number and health_pct with a decimal. Let's see Python handle integers and floats!",
          writtenDirective: "Define integer gold_coins and float health_pct and print them.",
          expectedStudentOutcome: "Both values displayed correctly.",
        },
        studentPitfalls: [
          {
            mistakeTitle: "Putting quotes around numbers",
            studentCodeSnippet: 'gold = "50"',
            errorThrown: "Logic error (gold is a str, not an int)",
            whyItHappens: "Overusing quotes on everything.",
            teacherCoachingPrompt: "Remind student: 'Numbers never need quotes in Python!'",
          },
        ],
        quickComprehensionCheck: {
          question: "What type is the value 3.14?",
          correctAnswer: "float",
          explanation: "Numbers with a decimal point are floating-point numbers.",
        },
      },
      "2-3": {
        lessonId: "2-3",
        lessonTitle: "Yes or No? Booleans (bool)",
        estimatedMinutes: 4,
        pedagogicalObjective: "Introduce True and False boolean states and their capitalisation in Python.",
        conceptualDeepDive:
          "Booleans have only two possible values: True and False. In Python, both must start with a capital letter (True, False). They are the foundation of decision making.",
        realWorldAnalogy: {
          story: "A light switch: either the light is ON (True) or OFF (False). No in-between!",
          mentalModel: "Binary toggle.",
          analogyLimit: "In Python, 1 evaluates to truthy and 0 evaluates to falsy, but bool is a distinct type.",
        },
        whiteboardDemonstration: {
          title: "Boolean States",
          code: 'is_game_over = False\nhas_key = True\nprint(is_game_over)\nprint(has_key)',
          steps: [
            { line: "is_game_over = False", explanation: "Capital F required" },
            { line: "has_key = True", explanation: "Capital T required" },
          ],
          expectedOutput: "False\nTrue",
        },
        studentMissionPrompt: "Create two boolean variables: has_shield set to True and is_poisoned set to False. Print both.",
        solutionBreakdown: {
          solutionCode: "has_shield = True\nis_poisoned = False\nprint(has_shield)\nprint(is_poisoned)\n",
          lineByLineExplanation: [
            { line: "has_shield = True", explanation: "True boolean" },
            { line: "is_poisoned = False", explanation: "False boolean" },
          ],
          validAlternativeVariations: [],
          whyThisSolutionPasses: "Correctly formatted booleans printed.",
        },
        tellStudentPrompt: {
          spokenPrompt:
            "Dev Mitran, open Lesson 2-3. Create your first Boolean flags: has_shield = True and is_poisoned = False. Don't forget the capital T and F!",
          writtenDirective: "Define booleans has_shield and is_poisoned and print them.",
          expectedStudentOutcome: "Terminal prints True and False.",
        },
        studentPitfalls: [
          {
            mistakeTitle: "Lowercase true/false",
            studentCodeSnippet: "has_shield = true",
            errorThrown: "NameError: name 'true' is not defined",
            whyItHappens: "Habit from JavaScript or English.",
            teacherCoachingPrompt: "Tell student: 'Python booleans are polite; they always wear a capital hat: True and False.'",
          },
        ],
        quickComprehensionCheck: {
          question: "How do you write a valid boolean in Python?",
          correctAnswer: "True or False (capitalized)",
          explanation: "Python is case-sensitive; true and false are not built-in keywords.",
        },
      },
      "2-4": {
        lessonId: "2-4",
        lessonTitle: "Talking Back: input()",
        estimatedMinutes: 5,
        pedagogicalObjective: "Explain how input() prompts the user and always returns a string.",
        conceptualDeepDive:
          "The input(prompt) function pauses program execution, displays the prompt, and waits for the user to press Enter. CRITICAL POINT: input() ALWAYS returns a string, even if the user types a number.",
        realWorldAnalogy: {
          story: "A reporter holding a microphone asking 'What is your name?' and recording whatever you say on tape.",
          mentalModel: "Receiving mail from the user.",
          analogyLimit: "input() pauses execution synchronously until the user submits text.",
        },
        whiteboardDemonstration: {
          title: "Capturing User Input",
          code: 'name = input("What is your name? ")\nprint("Welcome, " + name + "!")',
          steps: [
            { line: "name = input(...)", explanation: "Waits for input and stores string in 'name'." },
            { line: "print(...)", explanation: "Combines text and variable." },
          ],
          expectedOutput: "Welcome, Dev!",
        },
        studentMissionPrompt: "Ask the user for their favorite color and print 'Your favorite color is ' followed by their color.",
        solutionBreakdown: {
          solutionCode: 'color = input("Color: ")\nprint("Your favorite color is " + color)\n',
          lineByLineExplanation: [
            { line: "color = input(...)", explanation: "Captures user string" },
            { line: "print(...)", explanation: "Outputs personalized sentence" },
          ],
          validAlternativeVariations: ['color = input()\nprint(f"Your favorite color is {color}")'],
          whyThisSolutionPasses: "Takes input and produces expected output string.",
        },
        tellStudentPrompt: {
          spokenPrompt:
            "Dev Mitran, open Lesson 2-4. Let's make your program interactive! Use input() to ask for your favorite color, then print it out.",
          writtenDirective: "Use input() to get color and print the response.",
          expectedStudentOutcome: "Program takes input and prints the greeting.",
        },
        studentPitfalls: [
          {
            mistakeTitle: "Expecting input() to return an integer",
            studentCodeSnippet: 'age = input("Age: ")\nnext_age = age + 1',
            errorThrown: "TypeError: can only concatenate str (not 'int') to str",
            whyItHappens: "input() always returns text, not a number.",
            teacherCoachingPrompt:
              "Ask student: 'When you write numbers on paper, are they letters or math values? input() gives you letters; we must cast it to int()!'",
          },
        ],
        quickComprehensionCheck: {
          question: "If a user enters 25 into input(), what type does Python receive?",
          correctAnswer: "str (String)",
          explanation: "input() always returns text data wrapped as a string.",
        },
      },
      "2-5": {
        lessonId: "2-5",
        lessonTitle: "Shape Shifting: Type Casting",
        estimatedMinutes: 5,
        pedagogicalObjective: "Teach explicit type conversion using int(), float(), and str().",
        conceptualDeepDive:
          "Type casting transforms data from one type to another. int('42') -> 42, str(100) -> '100', float('3.5') -> 3.5. Required when performing arithmetic on user input.",
        realWorldAnalogy: {
          story: "Transformers or pottery clay: reshape raw clay into a cup, plate, or bowl.",
          mentalModel: "Conversion machine.",
          analogyLimit: "Casting fails with ValueError if the text contains non-numeric characters (e.g. int('hello')).",
        },
        whiteboardDemonstration: {
          title: "Converting String to Integer for Math",
          code: 'num_str = "10"\nnum_int = int(num_str)\nresult = num_int * 5\nprint(result)',
          steps: [
            { line: 'num_str = "10"', explanation: "Text representation of 10" },
            { line: "num_int = int(num_str)", explanation: "Converts text to numeric integer" },
            { line: "result = num_int * 5", explanation: "Performs multiplication: 10 * 5 = 50" },
          ],
          expectedOutput: "50",
        },
        studentMissionPrompt: "Take a number as input, convert it to an integer with int(), double it, and print the result.",
        solutionBreakdown: {
          solutionCode: 'num = int(input("Enter number: "))\nprint(num * 2)\n',
          lineByLineExplanation: [
            { line: "int(input(...))", explanation: "Takes input and immediately casts to int" },
            { line: "print(num * 2)", explanation: "Multiplies and prints" },
          ],
          validAlternativeVariations: ['raw = input()\nnum = int(raw)\nprint(num * 2)'],
          whyThisSolutionPasses: "Successfully converts string to int and doubles the value.",
        },
        tellStudentPrompt: {
          spokenPrompt:
            "Dev Mitran, open Lesson 2-5. Convert an input string into a real number with int() and double it! Watch the math work like magic.",
          writtenDirective: "Cast input to int, double it, and print.",
          expectedStudentOutcome: "Prints double the entered number.",
        },
        studentPitfalls: [
          {
            mistakeTitle: "Casting letters with int()",
            studentCodeSnippet: 'int("apple")',
            errorThrown: "ValueError: invalid literal for int() with base 10",
            whyItHappens: "Attempting to convert non-numeric characters.",
            teacherCoachingPrompt: "Remind student: 'int() can only convert digit characters like '123'.' ",
          },
        ],
        quickComprehensionCheck: {
          question: "What happens if you do '5' * 2 vs 5 * 2?",
          correctAnswer: "'5' * 2 produces '55' (string repetition), whereas 5 * 2 produces 10",
          explanation: "Multiplying a string repeats it; multiplying an int does math.",
        },
      },
    },
  },
};

// Generic synthesizer function to ensure ANY level from 1 to 15 has full rich notes
export function getDetailedTeacherGuide(levelId: number, lessonId: string, baseLesson?: any): DetailedLessonTeachingGuide {
  // If we have an exact bespoke guide in detailedTeacherCurriculum, return it
  if (detailedTeacherCurriculum[levelId]?.lessons?.[lessonId]) {
    return detailedTeacherCurriculum[levelId].lessons[lessonId];
  }

  // Synthesize rich, high-depth guide using baseLesson data
  const title = baseLesson?.title || `Lesson ${lessonId}`;
  const starter = baseLesson?.starterCode || `# Practice code\n`;
  const solution = baseLesson?.solutionCode || starter;
  const concept = baseLesson?.conceptExplanation || `Detailed breakdown of ${title}.`;
  const story = baseLesson?.relatableStory || `Think of how this concept applies in daily life.`;
  const expected = baseLesson?.testCases?.[0]?.expectedOutput || "Output";

  return {
    lessonId,
    lessonTitle: title,
    estimatedMinutes: baseLesson?.estimatedMinutes || 5,
    pedagogicalObjective: `Master the fundamental mechanics and syntax of ${title}. Ensure the student can write, explain, and debug this pattern independently.`,
    conceptualDeepDive: concept,
    realWorldAnalogy: {
      story: story,
      mentalModel: `Conceptual framework for ${title}`,
      analogyLimit: `Remember that computers require strict syntax and follow exact character rules.`,
    },
    whiteboardDemonstration: {
      title: `Blackboard Demonstration: ${title}`,
      code: solution,
      steps: [
        {
          line: solution.split("\n")[0] || `# ${title}`,
          explanation: "Core initialization and setup of this coding pattern.",
        },
        {
          line: solution.split("\n")[1] || `print(...)`,
          explanation: "Main execution logic and output transformation.",
        },
      ],
      expectedOutput: expected,
    },
    studentMissionPrompt: baseLesson?.guidedSteps?.join(" ") || `Solve the challenge for ${title} on your student screen.`,
    solutionBreakdown: {
      solutionCode: solution,
      lineByLineExplanation: solution.split("\n").filter((l: string) => l.trim()).map((line: string) => ({
        line,
        explanation: `Executes the required logic for: ${line.trim()}`,
      })),
      validAlternativeVariations: [
        `Valid formatting variations using single or double quotes, or alternative variable naming.`,
      ],
      whyThisSolutionPasses: `Produces the verified output: ${expected.replace(/\n/g, " ")}.`,
    },
    tellStudentPrompt: {
      spokenPrompt: `Dev Mitran, on your student screen, open Level ${levelId} - ${title}. Write your solution in the code editor, and press the green 'Run & Test Code' button! Let's see your program succeed!`,
      writtenDirective: `Open your student account, navigate to Level ${levelId}, select ${title}, enter your code, and click Run.`,
      expectedStudentOutcome: `Successful automated verification with green checkmarks.`,
    },
    studentPitfalls: [
      {
        mistakeTitle: `Syntax or Indentation Error in ${title}`,
        studentCodeSnippet: solution.replace(/:/g, "").slice(0, 30),
        errorThrown: `SyntaxError or IndentationError`,
        whyItHappens: `Common beginner mistake of missing punctuation or improper spacing.`,
        teacherCoachingPrompt: `Guide the student: 'Check your line endings and colons or matching quotes carefully.'`,
      },
      {
        mistakeTitle: `Naming or Spelling Typos`,
        studentCodeSnippet: `prnt(...) or misspelled variable`,
        errorThrown: `NameError`,
        whyItHappens: `Typing too quickly without reviewing letter-by-letter.`,
        teacherCoachingPrompt: `Ask the student: 'Does the name you wrote match exactly what Python expects?'`,
      },
    ],
    quickComprehensionCheck: {
      question: `What is the key takeaway of ${title}?`,
      correctAnswer: `Understanding the exact syntax rules and practical use case.`,
      explanation: `Mastery comes from recognizing when and how to apply this technique in real programs.`,
    },
  };
}
