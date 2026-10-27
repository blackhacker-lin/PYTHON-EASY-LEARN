import { Level } from "../types";

export const level03: Level = {
  id: 3,
  title: "Operators & Expressions",
  slug: "operators-and-expressions",
  stage: "Beginner",
  theme: "The Arcade Token Machine ⚡",
  mascotGreeting: "Ding ding! Welcome to the Arcade! Here we calculate high scores, divide prize tokens fairly among your friends, and make Python speak smoothly with f-strings!",
  description: "Master arithmetic operators, integer floor division, modulo remainders, comparisons, and formatted f-strings.",
  badge: {
    name: "Math Spark",
    icon: "⚡",
    color: "from-amber-400 to-yellow-500",
    description: "Mastered all Python math operators, comparisons, and f-strings!",
  },
  lessons: [
    {
      id: "3-1",
      title: "Math Wizards: +, -, *, /",
      estimatedMinutes: 4,
      conceptExplanation: `
### Basic Arithmetic
Python is faster than any pocket calculator in the galaxy!
- \`+\` : Addition (\`5 + 3\` -> \`8\`)
- \`-\` : Subtraction (\`10 - 4\` -> \`6\`)
- \`*\` : Multiplication (\`6 * 7\` -> \`42\`)
- \`/\` : Division (\`15 / 3\` -> \`5.0\`)

Notice that regular division with \`/\` **always produces a float** with a decimal, even if the division is clean!
      `,
      relatableStory: "At an arcade, each token costs \$2. If you buy 6 tokens and find a \$5 discount coupon, how much do you pay?",
      starterCode: '# Calculate 12 * 4 and print it\nresult = 12 * 4\nprint(result)\n',
      solutionCode: 'result = 12 * 4\nprint(result)\n',
      hints: [
        "Multiply 12 by 4 using the * operator.",
        "Store the result in the variable.",
        "Print result to see 48.",
      ],
      testCases: [
        {
          expectedOutput: "48",
          description: "Calculates and outputs 48",
        },
      ],
    },
    {
      id: "3-2",
      title: "Floor Division & Leftovers: // and %",
      estimatedMinutes: 5,
      conceptExplanation: `
### Two Secret Math Superpowers
1. **Floor Division \`//\`**: Divides and throws away any decimal leftovers!
   \`\`\`python
   print(14 // 4)   # 3 (because 4 goes into 14 three whole times)
   \`\`\`
2. **Modulo Remainder \`%\`**: Gives you JUST the remainder leftover!
   \`\`\`python
   print(14 % 4)    # 2 (because 4 * 3 = 12, leaving 2 remaining!)
   \`\`\`
This is incredible for checking if a number is **even or odd**: if \`number % 2 == 0\`, it's even!
      `,
      relatableStory: "Imagine sharing 14 slices of pizza equally among 4 friends. Each friend gets 3 whole slices (`14 // 4`), and 2 slices are left in the box for your dog (`14 % 4`)!",
      starterCode: '# Find the leftover when 17 is divided by 5\nremainder = 17 % 5\nprint(remainder)\n',
      solutionCode: 'remainder = 17 % 5\nprint(remainder)\n',
      hints: [
        "Use the % operator to find the remainder.",
        "17 divided by 5 is 3 with 2 left over.",
        "print(remainder) should show 2.",
      ],
      testCases: [
        {
          expectedOutput: "2",
          description: "Finds the remainder 2",
        },
      ],
    },
    {
      id: "3-3",
      title: "Powering Up: ** (Exponents)",
      estimatedMinutes: 3,
      conceptExplanation: `
### Exponential Powers
In video games, characters level up exponentially!
To raise a number to a power (like $2^3 = 2 \\times 2 \\times 2 = 8$), Python uses two stars: \`**\`.

\`\`\`python
print(2 ** 3)   # 8
print(10 ** 2)  # 100
\`\`\`
Do not confuse this with \`^\` (in Python, \`^\` is bitwise XOR, not power!).
      `,
      relatableStory: "A Minecraft creeper blast starts at radius 2, and double-powers to $2^4 = 16$ blocks!",
      starterCode: '# Calculate 3 to the power of 3 (3 ** 3)\npower = 3 ** 3\nprint(power)\n',
      solutionCode: 'power = 3 ** 3\nprint(power)\n',
      hints: [
        "Use ** for exponentiation.",
        "3 ** 3 means 3 * 3 * 3.",
        "The output will be 27.",
      ],
      testCases: [
        {
          expectedOutput: "27",
          description: "Computes 3 ** 3 which equals 27",
        },
      ],
    },
    {
      id: "3-4",
      title: "True or False Face-off: Comparisons",
      estimatedMinutes: 4,
      conceptExplanation: `
### Comparing Two Numbers
Comparisons ask Python a question that always evaluates to \`True\` or \`False\`:
- \`==\` : Is it equal to? (Notice: two equal signs!)
- \`!=\` : Is it NOT equal to?
- \`>\`  : Greater than?
- \`<\`  : Less than?
- \`>=\` : Greater than or equal to?
- \`<=\` : Less than or equal to?

\`\`\`python
score = 85
print(score >= 70)   # True! Passed!
print(score == 100)  # False! Not perfect yet.
\`\`\`
      `,
      relatableStory: "Like the height sign at a theme park rollercoaster: 'You must be at least 120cm tall to ride!' -> `height >= 120`.",
      starterCode: '# Check if 15 is greater than 10\nis_greater = 15 > 10\nprint(is_greater)\n',
      solutionCode: 'is_greater = 15 > 10\nprint(is_greater)\n',
      hints: [
        "Use the > operator.",
        "15 is indeed greater than 10.",
        "It will print True.",
      ],
      testCases: [
        {
          expectedOutput: "True",
          description: "Prints True",
        },
      ],
    },
    {
      id: "3-5",
      title: "Cool Talking with f-strings",
      estimatedMinutes: 5,
      conceptExplanation: `
### Formatted Strings (f-strings)
Earlier we learned that gluing text and numbers with \`+\` can be clumsy.
Python gives you a superpower called **f-strings**!

Put a little \`f\` right before your quotation marks, and you can put variables right inside curly braces \`{ }\`:
\`\`\`python
player = "Rohan"
level = 5
print(f"Player {player} reached Level {level}!")
\`\`\`
You can even do math right inside the braces:
\`\`\`python
runs = 45
print(f"Total runs with 6 bonus: {runs + 6}")
\`\`\`
      `,
      relatableStory: "Like filling out a comic book speech bubble: you write the story and plug in your character's name right in the middle!",
      starterCode: 'hero = "Pikachu"\npower = 90\n# Use an f-string to print: "Pikachu has power 90"\nprint(f"{hero} has power {power}")\n',
      solutionCode: 'hero = "Pikachu"\npower = 90\nprint(f"{hero} has power {power}")\n',
      hints: [
        "Start your string with f before the quote: f\"...\".",
        "Put {hero} and {power} inside the curly brackets.",
        "Run the code to see the formatted sentence!",
      ],
      testCases: [
        {
          expectedOutput: "Pikachu has power 90",
          description: "Outputs Pikachu has power 90 using f-string",
        },
      ],
    },
  ],
  questionBank: [
    // 1-10: MCQ
    {
      id: "q3-01",
      levelId: 3,
      topic: "operators",
      type: "mcq",
      prompt: "What is the result of 10 / 2 in Python?",
      options: ["5", "5.0", "5.2", "Error"],
      correctAnswer: 1,
      explanation: "Single slash / division always returns a float (5.0).",
    },
    {
      id: "q3-02",
      levelId: 3,
      topic: "floor_division",
      type: "mcq",
      prompt: "Which operator performs floor (integer) division?",
      options: ["/", "//", "%", "\\"],
      correctAnswer: 1,
      explanation: "// is the floor division operator.",
    },
    {
      id: "q3-03",
      levelId: 3,
      topic: "modulo",
      type: "mcq",
      prompt: "What does the modulo operator % calculate?",
      options: ["Percentage", "The remainder after division", "The quotient", "Multiplication"],
      correctAnswer: 1,
      explanation: "% returns the remainder after division.",
    },
    {
      id: "q3-04",
      levelId: 3,
      topic: "power",
      type: "mcq",
      prompt: "Which operator is used for exponentiation (raising to a power)?",
      options: ["^", "**", "pow", "^^"],
      correctAnswer: 1,
      explanation: "** is Python's exponentiation operator (e.g. 2 ** 3 = 8).",
    },
    {
      id: "q3-05",
      levelId: 3,
      topic: "comparison",
      type: "mcq",
      prompt: "Which operator checks if two values are equal?",
      options: ["=", "==", "===", "equals"],
      correctAnswer: 1,
      explanation: "== checks for equality, while single = is for assignment.",
    },
    {
      id: "q3-06",
      levelId: 3,
      topic: "comparison",
      type: "mcq",
      prompt: "Which operator checks if two values are NOT equal?",
      options: ["<>", "!=", "not=", "=="],
      correctAnswer: 1,
      explanation: "!= represents 'not equal to'.",
    },
    {
      id: "q3-07",
      levelId: 3,
      topic: "logical_operators",
      type: "mcq",
      prompt: "What is the result of (5 > 2) and (10 > 20)?",
      options: ["True", "False", "None", "Error"],
      correctAnswer: 1,
      explanation: "With 'and', both conditions must be True. Since 10 > 20 is False, the result is False.",
    },
    {
      id: "q3-08",
      levelId: 3,
      topic: "f_strings",
      type: "mcq",
      prompt: "What letter is placed in front of quotes to create an f-string?",
      options: ["s", "f", "p", "format"],
      correctAnswer: 1,
      explanation: "Prefixing a string with f (e.g. f\"Hi {name}\") creates an f-string.",
    },
    {
      id: "q3-09",
      levelId: 3,
      topic: "f_strings",
      type: "mcq",
      prompt: "Which brackets are used to inject variables inside an f-string?",
      options: ["( )", "[ ]", "{ }", "< >"],
      correctAnswer: 2,
      explanation: "Curly braces { } enclose variables or expressions inside f-strings.",
    },
    {
      id: "q3-10",
      levelId: 3,
      topic: "order_of_operations",
      type: "mcq",
      prompt: "What is the result of 2 + 3 * 4 according to Python's order of operations?",
      options: ["20", "14", "24", "10"],
      correctAnswer: 1,
      explanation: "Multiplication happens before addition (BODMAS/PEMDAS): 3 * 4 is 12, plus 2 is 14.",
    },

    // 11-20: Fill-in-the-blank
    {
      id: "q3-11",
      levelId: 3,
      topic: "modulo",
      type: "fill_blank",
      prompt: "What is the remainder of 10 % 3?",
      correctAnswer: "1",
      explanation: "10 divided by 3 is 3 with remainder 1.",
    },
    {
      id: "q3-12",
      levelId: 3,
      topic: "floor_division",
      type: "fill_blank",
      prompt: "What does 9 // 2 evaluate to?",
      correctAnswer: "4",
      explanation: "9 // 2 gives 4.",
    },
    {
      id: "q3-13",
      levelId: 3,
      topic: "power",
      type: "fill_blank",
      prompt: "What is the value of 2 ** 4?",
      correctAnswer: "16",
      explanation: "2 * 2 * 2 * 2 = 16.",
    },
    {
      id: "q3-14",
      levelId: 3,
      topic: "comparison",
      type: "fill_blank",
      prompt: "What boolean value does 100 == 100 evaluate to?",
      correctAnswer: "True",
      explanation: "100 equals 100, which is True.",
    },
    {
      id: "q3-15",
      levelId: 3,
      topic: "comparison",
      type: "fill_blank",
      prompt: "What boolean value does 15 != 15 evaluate to?",
      correctAnswer: "False",
      explanation: "15 is equal to 15, so 15 != 15 is False.",
    },
    {
      id: "q3-16",
      levelId: 3,
      topic: "operators",
      type: "fill_blank",
      prompt: "Type the operator that multiplies two numbers:",
      correctAnswer: "*",
      explanation: "* is used for multiplication.",
    },
    {
      id: "q3-17",
      levelId: 3,
      topic: "modulo",
      type: "fill_blank",
      prompt: "What is 8 % 2?",
      correctAnswer: "0",
      explanation: "8 divides evenly by 2, leaving 0 remainder.",
    },
    {
      id: "q3-18",
      levelId: 3,
      topic: "logical",
      type: "fill_blank",
      prompt: "What does not True evaluate to in Python?",
      correctAnswer: "False",
      explanation: "not True evaluates to False.",
    },
    {
      id: "q3-19",
      levelId: 3,
      topic: "logical",
      type: "fill_blank",
      prompt: "What does not False evaluate to in Python?",
      correctAnswer: "True",
      explanation: "not False evaluates to True.",
    },
    {
      id: "q3-20",
      levelId: 3,
      topic: "f_strings",
      type: "fill_blank",
      prompt: "Fill in the prefix: msg = ____\"Score: {score}\"",
      correctAnswer: "f",
      explanation: "f prefix creates an f-string.",
    },

    // 21-28: Predict-the-output
    {
      id: "q3-21",
      levelId: 3,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'print(7 // 2)',
      correctAnswer: "3",
      explanation: "Floor division 7 // 2 produces 3.",
    },
    {
      id: "q3-22",
      levelId: 3,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'print(7 % 2)',
      correctAnswer: "1",
      explanation: "7 % 2 leaves remainder 1.",
    },
    {
      id: "q3-23",
      levelId: 3,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'name = "Alex"\nprint(f"Hi {name}!")',
      correctAnswer: "Hi Alex!",
      explanation: "Injects Alex into the f-string.",
    },
    {
      id: "q3-24",
      levelId: 3,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'print(4 ** 2)',
      correctAnswer: "16",
      explanation: "4 squared is 16.",
    },
    {
      id: "q3-25",
      levelId: 3,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'print(10 >= 10)',
      correctAnswer: "True",
      explanation: "10 is greater than or equal to 10.",
    },
    {
      id: "q3-26",
      levelId: 3,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'a = 3\nb = 4\nprint(f"Total: {a + b}")',
      correctAnswer: "Total: 7",
      explanation: "Computes 3 + 4 inside the f-string braces.",
    },
    {
      id: "q3-27",
      levelId: 3,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'print(True or False)',
      correctAnswer: "True",
      explanation: "With 'or', if at least one side is True, the result is True.",
    },
    {
      id: "q3-28",
      levelId: 3,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'print((5 + 5) * 2)',
      correctAnswer: "20",
      explanation: "Parentheses go first: 10 * 2 = 20.",
    },

    // 29-34: Find-the-bug
    {
      id: "q3-29",
      levelId: 3,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the comparison operator on line 2 (it should check if x equals 10, not reassign):",
      starterCode: 'x = 10\nprint(x = 10)',
      correctAnswer: 'x = 10\nprint(x == 10)',
      explanation: "Use == for comparison, not single =.",
    },
    {
      id: "q3-30",
      levelId: 3,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the f-string by adding the missing prefix:",
      starterCode: 'score = 99\nprint("Score is {score}")',
      correctAnswer: 'score = 99\nprint(f"Score is {score}")',
      explanation: "Add f in front of the string quotes.",
    },
    {
      id: "q3-31",
      levelId: 3,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the exponentiation syntax (it should be 2 cubed):",
      starterCode: 'print(2 ^ 3)',
      correctAnswer: 'print(2 ** 3)',
      explanation: "In Python, ** is exponentiation, not ^.",
    },
    {
      id: "q3-32",
      levelId: 3,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the brackets in the f-string:",
      starterCode: 'hero = "Thor"\nprint(f"Hero: [hero]")',
      correctAnswer: 'hero = "Thor"\nprint(f"Hero: {hero}")',
      explanation: "f-strings use curly braces { }, not square brackets [ ].",
    },
    {
      id: "q3-33",
      levelId: 3,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the not-equals operator symbol:",
      starterCode: 'print(5 =! 6)',
      correctAnswer: 'print(5 != 6)',
      explanation: "The not-equals symbol is !=, with exclamation first.",
    },
    {
      id: "q3-34",
      levelId: 3,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the division operator so it performs integer floor division:",
      starterCode: 'print(15 \\ 4)',
      correctAnswer: 'print(15 // 4)',
      explanation: "Floor division uses forward slashes //.",
    },

    // 35-40: Write-the-code
    {
      id: "q3-35",
      levelId: 3,
      topic: "write_code",
      type: "write_code",
      prompt: "Write a program that prints the remainder when 29 is divided by 6.",
      starterCode: '# Print remainder of 29 % 6\n',
      correctAnswer: 'print(29 % 6)',
      explanation: "29 % 6 evaluates to 5.",
      testCases: [
        {
          expectedOutput: "5",
          description: "Outputs remainder 5",
        },
      ],
    },
    {
      id: "q3-36",
      levelId: 3,
      topic: "write_code",
      type: "write_code",
      prompt: "Write code to calculate 5 to the 3rd power (5 cubed) and print it.",
      starterCode: '# Calculate 5 ** 3 and print\n',
      correctAnswer: 'print(5 ** 3)',
      explanation: "5 ** 3 is 125.",
      testCases: [
        {
          expectedOutput: "125",
          description: "Outputs 125",
        },
      ],
    },
    {
      id: "q3-37",
      levelId: 3,
      topic: "write_code",
      type: "write_code",
      prompt: "Create score = 42. Using an f-string, print 'Score: 42'.",
      starterCode: 'score = 42\n# Print using f-string\n',
      correctAnswer: 'score = 42\nprint(f"Score: {score}")',
      explanation: "print(f\"Score: {score}\").",
      testCases: [
        {
          expectedOutput: "Score: 42",
          description: "Outputs Score: 42",
        },
      ],
    },
    {
      id: "q3-38",
      levelId: 3,
      topic: "write_code",
      type: "write_code",
      prompt: "Print the boolean result of checking whether 50 is greater than or equal to 30.",
      starterCode: '# Print 50 >= 30\n',
      correctAnswer: 'print(50 >= 30)',
      explanation: "print(50 >= 30) outputs True.",
      testCases: [
        {
          expectedOutput: "True",
          description: "Outputs True",
        },
      ],
    },
    {
      id: "q3-39",
      levelId: 3,
      topic: "write_code",
      type: "write_code",
      prompt: "Print the result of whole integer division for 35 // 4.",
      starterCode: '# Print 35 // 4\n',
      correctAnswer: 'print(35 // 4)',
      explanation: "35 // 4 outputs 8.",
      testCases: [
        {
          expectedOutput: "8",
          description: "Outputs 8",
        },
      ],
    },
    {
      id: "q3-40",
      levelId: 3,
      topic: "write_code",
      type: "write_code",
      prompt: "Create a = 10 and b = 20. Print f'Sum: {a + b}'.",
      starterCode: 'a = 10\nb = 20\n# Print sum with f-string\n',
      correctAnswer: 'a = 10\nb = 20\nprint(f"Sum: {a + b}")',
      explanation: "print(f\"Sum: {a + b}\") outputs Sum: 30.",
      testCases: [
        {
          expectedOutput: "Sum: 30",
          description: "Outputs Sum: 30",
        },
      ],
    },
  ],
};
