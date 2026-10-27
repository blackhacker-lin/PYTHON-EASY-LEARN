import type { Level } from "../types";

export const level04: Level = {
  id: 4,
  title: "Decisions & Conditions",
  slug: "decisions-and-conditions",
  stage: "Beginner",
  theme: "The Castle Gatekeeper 🏰",
  mascotGreeting: "Halt! Who goes there? Welcome to Castle Logic, where your code learns to make choices based on conditions!",
  description: "Teach your programs how to make smart choices using if, elif, and else statements, plus nested conditions.",
  badge: {
    name: "Choice Master",
    icon: "🏰",
    color: "from-emerald-400 to-teal-600",
    description: "Mastered if, elif, else decisions and conditional logic!",
  },
  lessons: [
    {
      id: "4-1",
      title: "The Castle Gatekeeper: if",
      estimatedMinutes: 4,
      conceptExplanation: `
### Making Decisions with \`if\`
What if you only want code to run **when a condition is True**? We use the \`if\` statement!

\`\`\`python
score = 95
if score > 90:
    print("Gold Medal Winner!")
\`\`\`
Notice two critical rules:
1. **The Colon \`:\`**: Always put a colon at the end of the \`if\` line.
2. **Indentation (Tab / 4 Spaces)**: Any lines pushed to the right run ONLY if the condition was True!
      `,
      relatableStory: "Like a game checkpoint: If your health is above 0, keep playing! Otherwise, game over.",
      starterCode: 'score = 85\n# If score is greater than 70, print "You passed!"\nif score > 70:\n    print("You passed!")\n',
      solutionCode: 'score = 85\nif score > 70:\n    print("You passed!")\n',
      hints: [
        "Use the > operator inside the if condition.",
        "Remember the colon : after score > 70.",
        "Indent the print statement with 4 spaces or a Tab.",
      ],
      testCases: [
        {
          expectedOutput: "You passed!",
          description: "Prints You passed! when score > 70",
        },
      ],
    },
    {
      id: "4-2",
      title: "The Fork in the Road: if / else",
      estimatedMinutes: 4,
      conceptExplanation: `
### What If the Condition is False?
Use \`else\` to tell Python what to do when the \`if\` condition doesn't match!

\`\`\`python
battery = 15
if battery > 20:
    print("Battery good!")
else:
    print("Low battery! Plug in charger.")
\`\`\`
\`else\` never needs a condition—it catches everything that wasn't caught by \`if\`.
      `,
      relatableStory: "Like checking the weather: If it is raining, take an umbrella. Else, wear your sunglasses!",
      starterCode: 'temperature = 12\nif temperature > 25:\n    print("Warm day")\nelse:\n    print("Chilly day")\n',
      solutionCode: 'temperature = 12\nif temperature > 25:\n    print("Warm day")\nelse:\n    print("Chilly day")\n',
      hints: [
        "When temperature is 12, temperature > 25 is False.",
        "The else block will execute and print 'Chilly day'.",
        "Make sure else: has a colon and lines underneath are indented.",
      ],
      testCases: [
        {
          expectedOutput: "Chilly day",
          description: "Executes else block and prints Chilly day",
        },
      ],
    },
    {
      id: "4-3",
      title: "Multiple Gates: elif",
      estimatedMinutes: 5,
      conceptExplanation: `
### More Than Two Choices
What if you have three or four possible paths? Python gives us \`elif\`, which is short for **else if**!

\`\`\`python
marks = 85
if marks >= 90:
    print("Grade: A*")
elif marks >= 80:
    print("Grade: A")
elif marks >= 70:
    print("Grade: B")
else:
    print("Keep practicing!")
\`\`\`
Python checks them in order, from top to bottom, and stops as soon as one is True!
      `,
      relatableStory: "Traffic light system: If red -> stop. Elif yellow -> get ready. Else -> green, GO!",
      starterCode: 'traffic_light = "yellow"\nif traffic_light == "red":\n    print("Stop")\nelif traffic_light == "yellow":\n    print("Caution")\nelse:\n    print("Go")\n',
      solutionCode: 'traffic_light = "yellow"\nif traffic_light == "red":\n    print("Stop")\nelif traffic_light == "yellow":\n    print("Caution")\nelse:\n    print("Go")\n',
      hints: [
        "traffic_light is set to 'yellow'.",
        "The elif block matches.",
        "It will print 'Caution'.",
      ],
      testCases: [
        {
          expectedOutput: "Caution",
          description: "Prints Caution for yellow light",
        },
      ],
    },
    {
      id: "4-4",
      title: "Secret Double Passwords: and & or",
      estimatedMinutes: 5,
      conceptExplanation: `
### Combining Conditions
You can combine multiple checks in one line:
- \`and\`: **BOTH** conditions must be True.
- \`or\`: **AT LEAST ONE** condition must be True.

\`\`\`python
has_ticket = True
has_snack = False

# Both required:
if has_ticket and has_snack:
    print("VIP Cinema Pass!")

# Either one works:
if has_ticket or has_snack:
    print("Welcome inside!")
\`\`\`
      `,
      relatableStory: "Theme park ride: You must be taller than 120cm AND at least 10 years old to ride the Mega Coaster!",
      starterCode: 'height = 135\nage = 11\nif height >= 120 and age >= 10:\n    print("Allowed on Mega Coaster!")\n',
      solutionCode: 'height = 135\nage = 11\nif height >= 120 and age >= 10:\n    print("Allowed on Mega Coaster!")\n',
      hints: [
        "Check both conditions with the 'and' keyword.",
        "Both 135 >= 120 and 11 >= 10 evaluate to True.",
        "It prints Allowed on Mega Coaster!",
      ],
      testCases: [
        {
          expectedOutput: "Allowed on Mega Coaster!",
          description: "Prints approval when both conditions meet",
        },
      ],
    },
    {
      id: "4-5",
      title: "Dungeon Mazes: Nested Conditions",
      estimatedMinutes: 5,
      conceptExplanation: `
### An If Inside Another If
Sometimes you need to check something only after another condition was already met. This is called a **Nested If**:

\`\`\`python
is_weekend = True
is_sunny = True

if is_weekend:
    if is_sunny:
        print("Go to water park!")
    else:
        print("Play video games inside!")
\`\`\`
The second \`if\` is indented further inside the first \`if\`!
      `,
      relatableStory: "In a treasure hunt: First check if you unlocked the treasure room door. Then check if you have the key for the golden chest inside!",
      starterCode: 'has_door_key = True\nhas_chest_key = True\nif has_door_key:\n    if has_chest_key:\n        print("Treasure Unlocked!")\n',
      solutionCode: 'has_door_key = True\nhas_chest_key = True\nif has_door_key:\n    if has_chest_key:\n        print("Treasure Unlocked!")\n',
      hints: [
        "Notice the double indentation for the inner print.",
        "Both keys are True, so the treasure opens.",
        "Prints Treasure Unlocked!",
      ],
      testCases: [
        {
          expectedOutput: "Treasure Unlocked!",
          description: "Executes nested conditional code",
        },
      ],
    },
  ],
  questionBank: [
    // 1-10: MCQ
    {
      id: "q4-01",
      levelId: 4,
      topic: "if_statement",
      type: "mcq",
      prompt: "What symbol must be placed at the end of an if statement line in Python?",
      options: [";", "{", ":", "."],
      correctAnswer: 2,
      explanation: "Every if statement ends with a colon :.",
    },
    {
      id: "q4-02",
      levelId: 4,
      topic: "indentation",
      type: "mcq",
      prompt: "How does Python know which lines belong inside an if block?",
      options: ["Curly brackets { }", "Indentation (spaces/tabs)", "Parentheses ( )", "Quotes \" \""],
      correctAnswer: 1,
      explanation: "Python uses indentation (typically 4 spaces) to define code blocks.",
    },
    {
      id: "q4-03",
      levelId: 4,
      topic: "else_statement",
      type: "mcq",
      prompt: "When does an else block execute?",
      options: ["Always", "Never", "Only when the preceding if/elif condition was False", "Only when error occurs"],
      correctAnswer: 2,
      explanation: "else runs when all preceding if and elif conditions were False.",
    },
    {
      id: "q4-04",
      levelId: 4,
      topic: "elif_statement",
      type: "mcq",
      prompt: "What is 'elif' short for?",
      options: ["else life", "else if", "every line if", "extra line if"],
      correctAnswer: 1,
      explanation: "elif is short for 'else if'.",
    },
    {
      id: "q4-05",
      levelId: 4,
      topic: "logical_and",
      type: "mcq",
      prompt: "For (A and B) to be True, which of the following must be True?",
      options: ["Only A", "Only B", "Both A and B", "Neither"],
      correctAnswer: 2,
      explanation: "'and' requires both conditions to be True.",
    },
    {
      id: "q4-06",
      levelId: 4,
      topic: "logical_or",
      type: "mcq",
      prompt: "For (A or B) to be True, how many conditions need to be True?",
      options: ["At least one", "Both must be True", "Neither", "Exactly two"],
      correctAnswer: 0,
      explanation: "'or' is True if at least one side is True.",
    },
    {
      id: "q4-07",
      levelId: 4,
      topic: "comparison",
      type: "mcq",
      prompt: "Which comparison means 'greater than or equal to'?",
      options: ["=>", ">=", "==", "!="],
      correctAnswer: 1,
      explanation: ">= means greater than or equal to.",
    },
    {
      id: "q4-08",
      levelId: 4,
      topic: "nested_conditions",
      type: "mcq",
      prompt: "What is it called when an if statement is written inside another if statement?",
      options: ["Double if", "Nested if", "Stacked condition", "Cloned if"],
      correctAnswer: 1,
      explanation: "An if inside an if is called a nested if.",
    },
    {
      id: "q4-09",
      levelId: 4,
      topic: "if_statement",
      type: "mcq",
      prompt: "Can you have an if statement without an else statement?",
      options: ["Yes, absolutely", "No, else is mandatory", "Only in Python 2", "Only with numbers"],
      correctAnswer: 0,
      explanation: "Yes, else is completely optional.",
    },
    {
      id: "q4-10",
      levelId: 4,
      topic: "elif_statement",
      type: "mcq",
      prompt: "How many elif statements can you attach to one if block?",
      options: ["Only 1", "Only 2", "As many as you need", "Maximum 5"],
      correctAnswer: 2,
      explanation: "You can chain as many elif statements as your program needs.",
    },

    // 11-20: Fill-in-the-blank
    {
      id: "q4-11",
      levelId: 4,
      topic: "keywords",
      type: "fill_blank",
      prompt: "Complete the keyword: ____ x > 5: print(\"Big\")",
      correctAnswer: "if",
      explanation: "The keyword is if.",
    },
    {
      id: "q4-12",
      levelId: 4,
      topic: "keywords",
      type: "fill_blank",
      prompt: "Fill in the catch-all keyword: if a: ... ____: ...",
      correctAnswer: "else",
      explanation: "else catches when the condition is False.",
    },
    {
      id: "q4-13",
      levelId: 4,
      topic: "keywords",
      type: "fill_blank",
      prompt: "Fill in the keyword for 'else if' in Python:",
      correctAnswer: "elif",
      explanation: "Python uses elif.",
    },
    {
      id: "q4-14",
      levelId: 4,
      topic: "logical",
      type: "fill_blank",
      prompt: "Which keyword requires both sides to be True: (A ____ B)",
      correctAnswer: "and",
      explanation: "The and keyword requires both to be True.",
    },
    {
      id: "q4-15",
      levelId: 4,
      topic: "logical",
      type: "fill_blank",
      prompt: "Which keyword requires only one side to be True: (A ____ B)",
      correctAnswer: "or",
      explanation: "The or keyword requires at least one.",
    },
    {
      id: "q4-16",
      levelId: 4,
      topic: "syntax",
      type: "fill_blank",
      prompt: "What punctuation mark is missing: if score == 100____",
      correctAnswer: ":",
      explanation: "A colon : is required.",
    },
    {
      id: "q4-17",
      levelId: 4,
      topic: "logical",
      type: "fill_blank",
      prompt: "What does not False evaluate to?",
      correctAnswer: "True",
      explanation: "not False is True.",
    },
    {
      id: "q4-18",
      levelId: 4,
      topic: "indentation",
      type: "fill_blank",
      prompt: "How many spaces are standard in Python for one level of indentation?",
      correctAnswer: "4",
      explanation: "4 spaces is the standard PEP8 indentation.",
    },
    {
      id: "q4-19",
      levelId: 4,
      topic: "comparison",
      type: "fill_blank",
      prompt: "What comparison checks if x is less than y?",
      correctAnswer: "<",
      explanation: "< is less than.",
    },
    {
      id: "q4-20",
      levelId: 4,
      topic: "comparison",
      type: "fill_blank",
      prompt: "What comparison checks if x is equal to y?",
      correctAnswer: "==",
      explanation: "== checks equality.",
    },

    // 21-28: Predict-the-output
    {
      id: "q4-21",
      levelId: 4,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'x = 10\nif x > 5:\n    print("Yes")\nelse:\n    print("No")',
      correctAnswer: "Yes",
      explanation: "10 > 5 is True, so Yes prints.",
    },
    {
      id: "q4-22",
      levelId: 4,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'coins = 3\nif coins >= 5:\n    print("Can buy")\nelse:\n    print("Need more")',
      correctAnswer: "Need more",
      explanation: "3 >= 5 is False, so else block prints 'Need more'.",
    },
    {
      id: "q4-23",
      levelId: 4,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'speed = 75\nif speed > 100:\n    print("Fast")\nelif speed > 60:\n    print("Normal")\nelse:\n    print("Slow")',
      correctAnswer: "Normal",
      explanation: "speed > 100 is False, but speed > 60 is True, so 'Normal' prints.",
    },
    {
      id: "q4-24",
      levelId: 4,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'has_key = True\nhas_map = False\nif has_key or has_map:\n    print("Enter")\nelse:\n    print("Stop")',
      correctAnswer: "Enter",
      explanation: "has_key is True, so 'or' evaluates to True.",
    },
    {
      id: "q4-25",
      levelId: 4,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'score = 40\nif score >= 50:\n    print("Pass")\nprint("Done")',
      correctAnswer: "Done",
      explanation: "score >= 50 is False, so Pass is skipped, but Done is outside if so it prints.",
    },
    {
      id: "q4-26",
      levelId: 4,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'val = 0\nif val:\n    print("True")\nelse:\n    print("False")',
      correctAnswer: "False",
      explanation: "In Python, 0 is considered falsy, so else prints 'False'.",
    },
    {
      id: "q4-27",
      levelId: 4,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'a = 5\nb = 10\nif a < b and b < 20:\n    print("In range")',
      correctAnswer: "In range",
      explanation: "Both 5 < 10 and 10 < 20 are True.",
    },
    {
      id: "q4-28",
      levelId: 4,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'x = 15\nif x % 2 == 0:\n    print("Even")\nelse:\n    print("Odd")',
      correctAnswer: "Odd",
      explanation: "15 % 2 is 1, so 15 is Odd.",
    },

    // 29-34: Find-the-bug
    {
      id: "q4-29",
      levelId: 4,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the missing colon on line 1:",
      starterCode: 'if 5 > 2\n    print("Bigger")',
      correctAnswer: 'if 5 > 2:\n    print("Bigger")',
      explanation: "Add colon : at the end of the if statement.",
    },
    {
      id: "q4-30",
      levelId: 4,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the indentation bug on line 2:",
      starterCode: 'if True:\nprint("Working")',
      correctAnswer: 'if True:\n    print("Working")',
      explanation: "Indent the print line inside the if block.",
    },
    {
      id: "q4-31",
      levelId: 4,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the single equal sign bug in the condition:",
      starterCode: 'x = 10\nif x = 10:\n    print("Matches")',
      correctAnswer: 'x = 10\nif x == 10:\n    print("Matches")',
      explanation: "Use == for comparison inside if.",
    },
    {
      id: "q4-32",
      levelId: 4,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the misspelled elif keyword:",
      starterCode: 'x = 5\nelseif x == 5:\n    print("Found")',
      correctAnswer: 'x = 5\nelif x == 5:\n    print("Found")',
      explanation: "In Python, the keyword is elif, not elseif.",
    },
    {
      id: "q4-33",
      levelId: 4,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the else statement that incorrectly has a condition:",
      starterCode: 'x = 4\nif x > 5:\n    print("Hi")\nelse x <= 5:\n    print("Bye")',
      correctAnswer: 'x = 4\nif x > 5:\n    print("Hi")\nelse:\n    print("Bye")',
      explanation: "else cannot take a condition; use plain else: or elif.",
    },
    {
      id: "q4-34",
      levelId: 4,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the missing colon on the else line:",
      starterCode: 'if False:\n    print("A")\nelse\n    print("B")',
      correctAnswer: 'if False:\n    print("A")\nelse:\n    print("B")',
      explanation: "else requires a colon : after it.",
    },

    // 35-40: Write-the-code
    {
      id: "q4-35",
      levelId: 4,
      topic: "write_code",
      type: "write_code",
      prompt: "Write code: if score is 90 or more, print 'A Grade'. (score = 95)",
      starterCode: 'score = 95\n# Write your if statement below:\n',
      correctAnswer: 'score = 95\nif score >= 90:\n    print("A Grade")',
      explanation: "if score >= 90: print('A Grade').",
      testCases: [
        {
          expectedOutput: "A Grade",
          description: "Outputs A Grade",
        },
      ],
    },
    {
      id: "q4-36",
      levelId: 4,
      topic: "write_code",
      type: "write_code",
      prompt: "Write code: num = 8. If num % 2 == 0 print 'Even', else print 'Odd'.",
      starterCode: 'num = 8\n# Write if / else below:\n',
      correctAnswer: 'num = 8\nif num % 2 == 0:\n    print("Even")\nelse:\n    print("Odd")',
      explanation: "Checks even/odd and prints Even.",
      testCases: [
        {
          expectedOutput: "Even",
          description: "Outputs Even",
        },
      ],
    },
    {
      id: "q4-37",
      levelId: 4,
      topic: "write_code",
      type: "write_code",
      prompt: "Write code: lives = 0. If lives > 0 print 'Keep Playing', else print 'Game Over'.",
      starterCode: 'lives = 0\n# Write if / else below:\n',
      correctAnswer: 'lives = 0\nif lives > 0:\n    print("Keep Playing")\nelse:\n    print("Game Over")',
      explanation: "Prints Game Over.",
      testCases: [
        {
          expectedOutput: "Game Over",
          description: "Outputs Game Over",
        },
      ],
    },
    {
      id: "q4-38",
      levelId: 4,
      topic: "write_code",
      type: "write_code",
      prompt: "Write code: points = 75. If points >= 80 print 'Great', elif points >= 70 print 'Good', else print 'Try Again'.",
      starterCode: 'points = 75\n# Write if / elif / else below:\n',
      correctAnswer: 'points = 75\nif points >= 80:\n    print("Great")\nelif points >= 70:\n    print("Good")\nelse:\n    print("Try Again")',
      explanation: "Prints Good.",
      testCases: [
        {
          expectedOutput: "Good",
          description: "Outputs Good",
        },
      ],
    },
    {
      id: "q4-39",
      levelId: 4,
      topic: "write_code",
      type: "write_code",
      prompt: "Write code: is_admin = True, has_token = True. If both are True using 'and', print 'Access Granted'.",
      starterCode: 'is_admin = True\nhas_token = True\n# Check both:\n',
      correctAnswer: 'is_admin = True\nhas_token = True\nif is_admin and has_token:\n    print("Access Granted")',
      explanation: "Prints Access Granted.",
      testCases: [
        {
          expectedOutput: "Access Granted",
          description: "Outputs Access Granted",
        },
      ],
    },
    {
      id: "q4-40",
      levelId: 4,
      topic: "write_code",
      type: "write_code",
      prompt: "Write code: temperature = 35. If temperature > 30 print 'Hot', otherwise print 'Cold'.",
      starterCode: 'temperature = 35\n# Check temperature\n',
      correctAnswer: 'temperature = 35\nif temperature > 30:\n    print("Hot")\nelse:\n    print("Cold")',
      explanation: "Prints Hot.",
      testCases: [
        {
          expectedOutput: "Hot",
          description: "Outputs Hot",
        },
      ],
    },
  ],
};
