import { Level } from "../types";

export const level02: Level = {
  id: 2,
  title: "Variables & Data Types",
  slug: "variables-and-data-types",
  stage: "Beginner",
  theme: "The Magic Backpack 🎒",
  mascotGreeting: "Welcome to Level 2! Imagine having a magical backpack with labeled pockets. Put anything inside, and fetch it whenever you want!",
  description: "Learn how to store scores, names, and health points in variables, understand numbers vs text, and get inputs from the user.",
  badge: {
    name: "Data Scout",
    icon: "🎒",
    color: "from-blue-400 to-indigo-600",
    description: "Mastered variables, data types, and interactive input!",
  },
  lessons: [
    {
      id: "2-1",
      title: "Magic Labeled Boxes: Variables",
      estimatedMinutes: 4,
      conceptExplanation: `
### What is a Variable?
A **variable** is like a cardboard box with a name tag stuck on the front. You can store something inside the box, and whenever you need it, you just call out the box's name!

### Storing Something with \`=\`
In Python, the single equal sign \`=\` means **"store this value inside this box"**:
\`\`\`python
player_name = "Aarav"
score = 100
print(player_name)
print(score)
\`\`\`
Notice: we **don't** put quotes around \`player_name\` in \`print(player_name)\`, because it's a variable name, not literal text!
      `,
      relatableStory: "Think of your cricket jersey! Your name is printed on the back, and every time the score changes, the scoreboard updates your box.",
      starterCode: '# Create a variable named hero and set it to "Iron Man"\nhero = "Iron Man"\nprint(hero)\n',
      solutionCode: 'hero = "Iron Man"\nprint(hero)\n',
      hints: [
        "Write the variable name hero, followed by =, followed by \"Iron Man\".",
        "Print hero without quotes: print(hero).",
        "Run the code to see your hero printed!",
      ],
      testCases: [
        {
          expectedOutput: "Iron Man",
          description: "Stores Iron Man in hero and prints it",
        },
      ],
    },
    {
      id: "2-2",
      title: "Numbers vs Words: int, float, str",
      estimatedMinutes: 4,
      conceptExplanation: `
### Three Major Data Types
Python knows the difference between different kinds of treasures:

1. **\`int\` (Integer)**: Whole numbers with no decimal point (e.g. \`10\`, \`0\`, \`-5\`). Great for counting lives, gold coins, or cricket runs!
2. **\`float\` (Floating point)**: Numbers with a decimal point (e.g. \`9.5\`, \`3.14\`, \`0.75\`). Great for high jump heights or money!
3. **\`str\` (String)**: Any text wrapped in quotes (e.g. \`"Pikachu"\`, \`"Level 1"\`).

\`\`\`python
coins = 50       # int
speed = 4.5      # float
pet = "Bunny"    # str
\`\`\`
      `,
      relatableStory: "If you buy an ice cream for \$2.50, the price is a float! If you buy 3 scoops, the scoop count is an int!",
      starterCode: '# Store your age (int) and height in meters (float)\nage = 11\nheight = 1.45\nprint(age)\nprint(height)\n',
      solutionCode: 'age = 11\nheight = 1.45\nprint(age)\nprint(height)\n',
      hints: [
        "Integers don't have decimal points, like 11.",
        "Floats have decimals, like 1.45.",
        "Print both age and height on separate lines.",
      ],
      testCases: [
        {
          expectedOutput: "11\n1.45",
          description: "Outputs integer age and float height",
        },
      ],
    },
    {
      id: "2-3",
      title: "Yes or No? Booleans (bool)",
      estimatedMinutes: 3,
      conceptExplanation: `
### The Two Magic Truths
In video games, questions often have only two possible answers:
- Is the door unlocked?
- Does the player have game over?

In Python, we call this a **Boolean** (\`bool\`). A Boolean can only ever be:
\`\`\`python
is_game_over = False
has_shield = True
\`\`\`
**Important**: \`True\` and \`False\` must always start with a capital letter, with no quotes around them!
      `,
      relatableStory: "Like a light switch in your bedroom! It can only be ON (\`True\`) or OFF (\`False\`). No in-between!",
      starterCode: '# Create a boolean variable has_key and set it to True\nhas_key = True\nprint(has_key)\n',
      solutionCode: 'has_key = True\nprint(has_key)\n',
      hints: [
        "Set has_key = True.",
        "Make sure True has a capital T and no quotes.",
        "print(has_key) will output True.",
      ],
      testCases: [
        {
          expectedOutput: "True",
          description: "Prints boolean True",
        },
      ],
    },
    {
      id: "2-4",
      title: "Talking Back: input()",
      estimatedMinutes: 5,
      conceptExplanation: `
### Asking the User Questions
Want your program to be interactive? Use the \`input()\` function!

\`input()\` pauses the program and waits for the person playing to type something on their keyboard:
\`\`\`python
user_name = input("What is your name? ")
print("Hello,")
print(user_name)
\`\`\`

**Super Secret Rule**: Whatever comes out of \`input()\` is ALWAYS a **String** (text), even if the user types digits!
      `,
      relatableStory: "When you start a new role-playing game, it asks: 'What do you want to name your warrior?' That's `input()` at work!",
      starterCode: '# Ask for favorite color and print it\nfav_color = input("Favorite color: ")\nprint(fav_color)\n',
      solutionCode: 'fav_color = input("Favorite color: ")\nprint(fav_color)\n',
      hints: [
        "input() waits for typed text from the user.",
        "fav_color stores whatever the user typed.",
        "print(fav_color) prints that color back out.",
      ],
      testCases: [
        {
          input: "Blue",
          expectedOutput: "Favorite color: Blue",
          description: "Prompts and displays favorite color",
        },
      ],
    },
    {
      id: "2-5",
      title: "Shape Shifting: Type Casting",
      estimatedMinutes: 5,
      conceptExplanation: `
### Converting Types with int() and str()
Since \`input()\` always gives you a string, what if you want to do math with a typed number?

You have to **cast** (convert) it!
\`\`\`python
text_number = "50"
real_number = int(text_number)  # Now it's a real int!
print(real_number + 10)         # Gives 60!
\`\`\`

- \`int("25")\` -> \`25\` (number)
- \`float("3.14")\` -> \`3.14\`
- \`str(100)\` -> \`"100"\` (text)
      `,
      relatableStory: "Like Pokémon evolving! An Eevee changes into a Vaporeon: a string changes into a real integer ready for math battles!",
      starterCode: '# Convert string "15" into an int and add 5\ns = "15"\nnum = int(s)\nprint(num + 5)\n',
      solutionCode: 's = "15"\nnum = int(s)\nprint(num + 5)\n',
      hints: [
        "Use int(s) to convert the string to a number.",
        "Add 5 to num: num + 5.",
        "The output will be 20.",
      ],
      testCases: [
        {
          expectedOutput: "20",
          description: "Converts text to int and adds 5 to produce 20",
        },
      ],
    },
  ],
  questionBank: [
    // 1-10: MCQ
    {
      id: "q2-01",
      levelId: 2,
      topic: "variables",
      type: "mcq",
      prompt: "Which symbol is used to assign a value to a variable in Python?",
      options: ["==", "=", ":=", "->"],
      correctAnswer: 1,
      explanation: "A single equal sign = is the assignment operator in Python.",
    },
    {
      id: "q2-02",
      levelId: 2,
      topic: "data_types",
      type: "mcq",
      prompt: "What data type is the number 42?",
      options: ["float", "int", "str", "bool"],
      correctAnswer: 1,
      explanation: "42 is a whole number with no decimals, so it is an int (integer).",
    },
    {
      id: "q2-03",
      levelId: 2,
      topic: "data_types",
      type: "mcq",
      prompt: "What data type is 9.75?",
      options: ["int", "float", "bool", "str"],
      correctAnswer: 1,
      explanation: "Numbers with decimal points are float (floating point) numbers.",
    },
    {
      id: "q2-04",
      levelId: 2,
      topic: "data_types",
      type: "mcq",
      prompt: "What data type is \"False\" (with quotation marks around it)?",
      options: ["bool", "str", "int", "float"],
      correctAnswer: 1,
      explanation: "Because it has quotation marks, it is a str (string), not a boolean!",
    },
    {
      id: "q2-05",
      levelId: 2,
      topic: "booleans",
      type: "mcq",
      prompt: "Which of the following is a valid Python boolean value?",
      options: ["true", "True", "\"True\"", "TRUE"],
      correctAnswer: 1,
      explanation: "Python booleans are capitalized: True and False.",
    },
    {
      id: "q2-06",
      levelId: 2,
      topic: "naming_rules",
      type: "mcq",
      prompt: "Which variable name is ILLEGAL in Python?",
      options: ["player_score", "score2", "2nd_player", "_score"],
      correctAnswer: 2,
      explanation: "Variable names cannot start with a number (2nd_player is illegal).",
    },
    {
      id: "q2-07",
      levelId: 2,
      topic: "input",
      type: "mcq",
      prompt: "What data type does the input() function ALWAYS return?",
      options: ["int", "float", "str", "bool"],
      correctAnswer: 2,
      explanation: "input() always returns user input as a str (string).",
    },
    {
      id: "q2-08",
      levelId: 2,
      topic: "type_casting",
      type: "mcq",
      prompt: "Which function converts the string \"50\" into the number 50?",
      options: ["toInt()", "number()", "int()", "convert()"],
      correctAnswer: 2,
      explanation: "int(\"50\") converts the string into an integer.",
    },
    {
      id: "q2-09",
      levelId: 2,
      topic: "variables",
      type: "mcq",
      prompt: "What happens if you run: x = 10; x = 20; print(x)?",
      options: ["10", "20", "30", "Error"],
      correctAnswer: 1,
      explanation: "Variables can be reassigned! x was updated from 10 to 20.",
    },
    {
      id: "q2-10",
      levelId: 2,
      topic: "type_checking",
      type: "mcq",
      prompt: "Which built-in function tells you the data type of an object?",
      options: ["kind()", "type()", "datatype()", "check()"],
      correctAnswer: 1,
      explanation: "type(x) returns the data type of x.",
    },

    // 11-20: Fill-in-the-blank
    {
      id: "q2-11",
      levelId: 2,
      topic: "type_conversion",
      type: "fill_blank",
      prompt: "Fill in the function to turn a number into text: ____(42) -> \"42\"",
      correctAnswer: "str",
      explanation: "str(42) converts 42 to \"42\".",
    },
    {
      id: "q2-12",
      levelId: 2,
      topic: "type_conversion",
      type: "fill_blank",
      prompt: "Fill in the function to convert text with decimals into a decimal number: ____(\"3.14\")",
      correctAnswer: "float",
      explanation: "float(\"3.14\") produces 3.14.",
    },
    {
      id: "q2-13",
      levelId: 2,
      topic: "booleans",
      type: "fill_blank",
      prompt: "What is the opposite of True in Python?",
      correctAnswer: "False",
      explanation: "False is the opposite of True.",
    },
    {
      id: "q2-14",
      levelId: 2,
      topic: "variables",
      type: "fill_blank",
      prompt: "Complete the assignment: score ____ 100",
      correctAnswer: "=",
      explanation: "The assignment operator is =.",
    },
    {
      id: "q2-15",
      levelId: 2,
      topic: "input",
      type: "fill_blank",
      prompt: "What function waits for the user to type text from the keyboard?",
      correctAnswer: "input",
      explanation: "input() pauses and receives keyboard input.",
    },
    {
      id: "q2-16",
      levelId: 2,
      topic: "data_types",
      type: "fill_blank",
      prompt: "What is the short Python keyword for Integer?",
      correctAnswer: "int",
      explanation: "int stands for integer.",
    },
    {
      id: "q2-17",
      levelId: 2,
      topic: "data_types",
      type: "fill_blank",
      prompt: "What is the short Python keyword for String?",
      correctAnswer: "str",
      explanation: "str stands for string.",
    },
    {
      id: "q2-18",
      levelId: 2,
      topic: "data_types",
      type: "fill_blank",
      prompt: "What is the short Python keyword for Boolean?",
      correctAnswer: "bool",
      explanation: "bool stands for boolean.",
    },
    {
      id: "q2-19",
      levelId: 2,
      topic: "math",
      type: "fill_blank",
      prompt: "What does int(4.9) evaluate to? (Does it round or cut off decimals?)",
      correctAnswer: "4",
      explanation: "int() truncates (cuts off) the decimal part, leaving 4.",
    },
    {
      id: "q2-20",
      levelId: 2,
      topic: "naming_rules",
      type: "fill_blank",
      prompt: "Can variable names contain spaces? (yes or no)",
      correctAnswer: "no",
      explanation: "Variable names cannot have spaces; use underscores like player_score.",
    },

    // 21-28: Predict-the-output
    {
      id: "q2-21",
      levelId: 2,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'points = 10\npoints = points + 5\nprint(points)',
      correctAnswer: "15",
      explanation: "10 + 5 becomes 15.",
    },
    {
      id: "q2-22",
      levelId: 2,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'a = "10"\nb = "20"\nprint(a + b)',
      correctAnswer: "1020",
      explanation: "Adding two strings glues them together: \"10\" + \"20\" gives \"1020\"!",
    },
    {
      id: "q2-23",
      levelId: 2,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'x = 5\ny = x\nx = 10\nprint(y)',
      correctAnswer: "5",
      explanation: "y received the value of x when it was 5.",
    },
    {
      id: "q2-24",
      levelId: 2,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'flag = True\nprint(type(flag).__name__)',
      correctAnswer: "bool",
      explanation: "type(True) is bool.",
    },
    {
      id: "q2-25",
      levelId: 2,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'val = int("7") + 3\nprint(val)',
      correctAnswer: "10",
      explanation: "int(\"7\") is 7, and 7 + 3 is 10.",
    },
    {
      id: "q2-26",
      levelId: 2,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'name = "Ninja"\nprint("Hello " + name)',
      correctAnswer: "Hello Ninja",
      explanation: "String concatenation combines 'Hello ' and 'Ninja'.",
    },
    {
      id: "q2-27",
      levelId: 2,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'speed = 2.5 * 2\nprint(speed)',
      correctAnswer: "5.0",
      explanation: "2.5 * 2 results in the float 5.0.",
    },
    {
      id: "q2-28",
      levelId: 2,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'active = False\nprint(active)',
      correctAnswer: "False",
      explanation: "Prints the boolean value False.",
    },

    // 29-34: Find-the-bug
    {
      id: "q2-29",
      levelId: 2,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the illegal variable name on line 1 so the code runs:",
      starterCode: '1st_place = "Gold"\nprint(1st_place)',
      correctAnswer: 'first_place = "Gold"\nprint(first_place)',
      explanation: "Variable names cannot start with numbers.",
    },
    {
      id: "q2-30",
      levelId: 2,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the boolean capitalization bug:",
      starterCode: 'is_ready = true\nprint(is_ready)',
      correctAnswer: 'is_ready = True\nprint(is_ready)',
      explanation: "Booleans in Python must be capitalized: True.",
    },
    {
      id: "q2-31",
      levelId: 2,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the variable name space error:",
      starterCode: 'super hero = "Batman"\nprint(super hero)',
      correctAnswer: 'super_hero = "Batman"\nprint(super_hero)',
      explanation: "Use underscores instead of spaces in variable names.",
    },
    {
      id: "q2-32",
      levelId: 2,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the string-int addition error by converting 5 to a string:",
      starterCode: 'message = "Score: " + 5\nprint(message)',
      correctAnswer: 'message = "Score: " + str(5)\nprint(message)',
      explanation: "You must convert 5 to str(5) to concatenate with text.",
    },
    {
      id: "q2-33",
      levelId: 2,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the quote around variable in print:",
      starterCode: 'hero = "Sonic"\nprint("hero")',
      correctAnswer: 'hero = "Sonic"\nprint(hero)',
      explanation: "Remove quotes around hero to print the variable's value instead of the word 'hero'.",
    },
    {
      id: "q2-34",
      levelId: 2,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the conversion function name:",
      starterCode: 'num = integer("40")\nprint(num)',
      correctAnswer: 'num = int("40")\nprint(num)',
      explanation: "The Python function is int(), not integer().",
    },

    // 35-40: Write-the-code
    {
      id: "q2-35",
      levelId: 2,
      topic: "write_code",
      type: "write_code",
      prompt: "Create a variable called 'coins' with the value 50, then print it.",
      starterCode: '# Create coins and print it\n',
      correctAnswer: 'coins = 50\nprint(coins)',
      explanation: "Set coins = 50 and call print(coins).",
      testCases: [
        {
          expectedOutput: "50",
          description: "Prints 50",
        },
      ],
    },
    {
      id: "q2-36",
      levelId: 2,
      topic: "write_code",
      type: "write_code",
      prompt: "Create two variables: width = 5 and height = 10. Print their product (width * height).",
      starterCode: '# Set width, height, and print width * height\n',
      correctAnswer: 'width = 5\nheight = 10\nprint(width * height)',
      explanation: "Multiply width and height to print 50.",
      testCases: [
        {
          expectedOutput: "50",
          description: "Prints 50",
        },
      ],
    },
    {
      id: "q2-37",
      levelId: 2,
      topic: "write_code",
      type: "write_code",
      prompt: "Store 3.5 in a variable called 'rating' and print it.",
      starterCode: '# Store float rating\n',
      correctAnswer: 'rating = 3.5\nprint(rating)',
      explanation: "rating = 3.5; print(rating).",
      testCases: [
        {
          expectedOutput: "3.5",
          description: "Prints 3.5",
        },
      ],
    },
    {
      id: "q2-38",
      levelId: 2,
      topic: "write_code",
      type: "write_code",
      prompt: "Create a variable is_logged_in set to False, then print it.",
      starterCode: '# Set is_logged_in and print\n',
      correctAnswer: 'is_logged_in = False\nprint(is_logged_in)',
      explanation: "is_logged_in = False; print(is_logged_in).",
      testCases: [
        {
          expectedOutput: "False",
          description: "Prints False",
        },
      ],
    },
    {
      id: "q2-39",
      levelId: 2,
      topic: "write_code",
      type: "write_code",
      prompt: "Given string val = '25', convert it to an int and print it multiplied by 2.",
      starterCode: 'val = "25"\n# Convert and print val * 2\n',
      correctAnswer: 'val = "25"\nnum = int(val)\nprint(num * 2)',
      explanation: "int(val) * 2 evaluates to 50.",
      testCases: [
        {
          expectedOutput: "50",
          description: "Prints 50",
        },
      ],
    },
    {
      id: "q2-40",
      levelId: 2,
      topic: "write_code",
      type: "write_code",
      prompt: "Create first_name = 'Spider' and last_name = 'Man'. Print them combined with a space in between ('Spider Man').",
      starterCode: '# Combine two name variables\n',
      correctAnswer: 'first_name = "Spider"\nlast_name = "Man"\nprint(first_name + " " + last_name)',
      explanation: "Concatenates first_name + ' ' + last_name.",
      testCases: [
        {
          expectedOutput: "Spider Man",
          description: "Prints Spider Man",
        },
      ],
    },
  ],
};
