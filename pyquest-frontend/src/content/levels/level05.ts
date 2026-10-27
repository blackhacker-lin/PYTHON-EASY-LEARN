import type { Level } from "../types";

export const level05: Level = {
  id: 5,
  title: "Loops & Repetition",
  slug: "loops-and-repetition",
  stage: "Beginner",
  theme: "Loop Land & The Rollercoaster 🎡",
  mascotGreeting: "All aboard the Repeat Rollercoaster! Why write the same line 100 times when a loop can do it in 2 seconds?",
  description: "Master for loops, while loops, the range() function, break, continue, and drawing awesome star patterns.",
  badge: {
    name: "Loop Captain",
    icon: "🎡",
    color: "from-purple-400 to-indigo-600",
    description: "Mastered for loops, while loops, and repetition patterns!",
  },
  lessons: [
    {
      id: "5-1",
      title: "Counting with for and range()",
      estimatedMinutes: 4,
      conceptExplanation: `
### Why Repeat Yourself?
If you want to print "Jump!" 5 times, you could write 5 print statements... OR you could write a **for loop**:

\`\`\`python
for i in range(5):
    print("Jump!")
\`\`\`
### How \`range()\` Works:
- \`range(5)\` starts at **0** and stops before 5: gives \`0, 1, 2, 3, 4\`.
- \`range(1, 6)\` starts at **1** and stops before 6: gives \`1, 2, 3, 4, 5\`.
- \`range(0, 10, 2)\` counts in steps of 2: gives \`0, 2, 4, 6, 8\`!
      `,
      relatableStory: "Imagine doing jumping jacks in gym class: the coach counts 1, 2, 3, 4, 5! A loop counts for you automatically.",
      starterCode: '# Print numbers 1, 2, 3 using range(1, 4)\nfor num in range(1, 4):\n    print(num)\n',
      solutionCode: 'for num in range(1, 4):\n    print(num)\n',
      hints: [
        "range(1, 4) produces 1, 2, 3.",
        "The loop variable num holds the current number.",
        "print(num) displays each number on a new line.",
      ],
      testCases: [
        {
          expectedOutput: "1\n2\n3",
          description: "Outputs numbers 1, 2, 3 line by line",
        },
      ],
    },
    {
      id: "5-2",
      title: "Looping over Words & Strings",
      estimatedMinutes: 4,
      conceptExplanation: `
### Stepping Letter by Letter
You can loop through anything that is a sequence! For example, a word (string) is just a sequence of letters:

\`\`\`python
word = "PYTHON"
for letter in word:
    print(letter)
\`\`\`
Each round of the loop, the variable \`letter\` grabs the next character.
      `,
      relatableStory: "Like cheerleaders spelling out a team cheer: P! Y! T! H! O! N!",
      starterCode: 'pet = "CAT"\n# Print each letter on a new line\nfor char in pet:\n    print(char)\n',
      solutionCode: 'pet = "CAT"\nfor char in pet:\n    print(char)\n',
      hints: [
        "pet is 'CAT'.",
        "The for loop visits 'C', then 'A', then 'T'.",
        "Output will be C, A, T on separate lines.",
      ],
      testCases: [
        {
          expectedOutput: "C\nA\nT",
          description: "Prints each letter of CAT on a new line",
        },
      ],
    },
    {
      id: "5-3",
      title: "The Endless Ride: while loops",
      estimatedMinutes: 5,
      conceptExplanation: `
### Repeating While a Condition is True
A **\`while\` loop** keeps running again and again **as long as its condition stays True**:

\`\`\`python
count = 3
while count > 0:
    print(count)
    count = count - 1  # Super important: decrease count!
print("Blast off!")
\`\`\`
**Watch out!** If you forget to decrease or change \`count\`, the condition will stay True forever, causing an **Infinite Loop**! (Don't worry, PyQuest has a watchdog to protect you!)
      `,
      relatableStory: "Like musical chairs: While the music is playing, keep walking around! When the music stops, sit down!",
      starterCode: 'energy = 3\nwhile energy > 0:\n    print(energy)\n    energy = energy - 1\nprint("Rest")\n',
      solutionCode: 'energy = 3\nwhile energy > 0:\n    print(energy)\n    energy = energy - 1\nprint("Rest")\n',
      hints: [
        "The loop runs for energy = 3, 2, 1.",
        "energy drops by 1 each time.",
        "When energy hits 0, it exits and prints Rest.",
      ],
      testCases: [
        {
          expectedOutput: "3\n2\n1\nRest",
          description: "Counts down from 3 to 1 and prints Rest",
        },
      ],
    },
    {
      id: "5-4",
      title: "Emergency Stop & Skip: break and continue",
      estimatedMinutes: 5,
      conceptExplanation: `
### Steering Your Loops
Python gives you two emergency pedals:
1. **\`break\`**: Slams the brakes and **exits the loop immediately**!
2. **\`continue\`**: Skips the rest of the current round and **jumps straight to the next round**!

\`\`\`python
for i in range(1, 6):
    if i == 3:
        continue  # Skips number 3!
    print(i)
# Outputs: 1, 2, 4, 5
\`\`\`
      `,
      relatableStory: "In a video game, if you find a secret shortcut (break), you exit the dungeon early! If an enemy is invulnerable (continue), skip them and fight the next one!",
      starterCode: '# Stop when num hits 4\nfor num in range(1, 10):\n    if num == 4:\n        break\n    print(num)\n',
      solutionCode: 'for num in range(1, 10):\n    if num == 4:\n        break\n    print(num)\n',
      hints: [
        "Prints 1, 2, 3.",
        "When num becomes 4, the break triggers.",
        "The loop terminates without printing 4 or higher.",
      ],
      testCases: [
        {
          expectedOutput: "1\n2\n3",
          description: "Prints 1, 2, 3 before breaking out",
        },
      ],
    },
    {
      id: "5-5",
      title: "Star Pattern Architect: Nested Loops",
      estimatedMinutes: 5,
      conceptExplanation: `
### Drawing with Code!
When you put a loop inside another loop, you can draw grids and pyramids of stars!

\`\`\`python
for row in range(1, 4):
    print("*" * row)
\`\`\`
Outputs:
\`\`\`
*
**
***
\`\`\`
You are now an ASCII Art Artist!
      `,
      relatableStory: "Think of Minecraft blocks: you lay down rows and columns of bricks to build an entire fortress wall!",
      starterCode: '# Build a star triangle with 3 rows\nfor i in range(1, 4):\n    print("*" * i)\n',
      solutionCode: 'for i in range(1, 4):\n    print("*" * i)\n',
      hints: [
        "Row 1 prints 1 star.",
        "Row 2 prints 2 stars.",
        "Row 3 prints 3 stars.",
      ],
      testCases: [
        {
          expectedOutput: "*\n**\n***",
          description: "Builds a 3-row star triangle",
        },
      ],
    },
  ],
  questionBank: [
    // 1-10: MCQ
    {
      id: "q5-01",
      levelId: 5,
      topic: "range",
      type: "mcq",
      prompt: "What numbers are generated by range(4)?",
      options: ["1, 2, 3, 4", "0, 1, 2, 3", "0, 1, 2, 3, 4", "4, 3, 2, 1"],
      correctAnswer: 1,
      explanation: "range(4) starts at 0 and stops before 4: 0, 1, 2, 3.",
    },
    {
      id: "q5-02",
      levelId: 5,
      topic: "range",
      type: "mcq",
      prompt: "What does range(2, 6) produce?",
      options: ["2, 3, 4, 5, 6", "2, 3, 4, 5", "3, 4, 5, 6", "2, 4, 6"],
      correctAnswer: 1,
      explanation: "range(start, stop) stops BEFORE the stop number: 2, 3, 4, 5.",
    },
    {
      id: "q5-03",
      levelId: 5,
      topic: "for_loop",
      type: "mcq",
      prompt: "Which keyword is used to iterate over a sequence in Python?",
      options: ["repeat", "loop", "for", "iterate"],
      correctAnswer: 2,
      explanation: "for is Python's iteration keyword.",
    },
    {
      id: "q5-04",
      levelId: 5,
      topic: "while_loop",
      type: "mcq",
      prompt: "When does a while loop stop running?",
      options: ["Never", "When its condition becomes False", "After exactly 10 rounds", "When the computer shuts down"],
      correctAnswer: 1,
      explanation: "A while loop stops as soon as its condition evaluates to False.",
    },
    {
      id: "q5-05",
      levelId: 5,
      topic: "break",
      type: "mcq",
      prompt: "What does the break statement do inside a loop?",
      options: ["Skips to the next round", "Exits the loop immediately", "Restarts the loop from 0", "Crashes the computer"],
      correctAnswer: 1,
      explanation: "break immediately exits out of the current loop.",
    },
    {
      id: "q5-06",
      levelId: 5,
      topic: "continue",
      type: "mcq",
      prompt: "What does the continue statement do?",
      options: ["Exits the loop", "Pauses for 1 second", "Skips the rest of the current iteration and starts the next", "Deletes variables"],
      correctAnswer: 2,
      explanation: "continue skips the current round and proceeds to the next iteration.",
    },
    {
      id: "q5-07",
      levelId: 5,
      topic: "infinite_loop",
      type: "mcq",
      prompt: "What will happen with: while True: print('Hi')?",
      options: ["Runs once", "Runs forever (infinite loop)", "Throws a SyntaxError", "Runs 100 times"],
      correctAnswer: 1,
      explanation: "Since True never changes, it runs forever unless broken or timed out.",
    },
    {
      id: "q5-08",
      levelId: 5,
      topic: "range_step",
      type: "mcq",
      prompt: "What does range(1, 10, 2) generate?",
      options: ["1, 2, 3, 4, 5", "1, 3, 5, 7, 9", "2, 4, 6, 8, 10", "1, 10, 2"],
      correctAnswer: 1,
      explanation: "Step 2 jumps by 2: 1, 3, 5, 7, 9.",
    },
    {
      id: "q5-09",
      levelId: 5,
      topic: "string_loop",
      type: "mcq",
      prompt: "How many times does: for c in 'GAME': print(c) loop?",
      options: ["1 time", "4 times", "5 times", "0 times"],
      correctAnswer: 1,
      explanation: "'GAME' has 4 letters, so it loops 4 times.",
    },
    {
      id: "q5-10",
      levelId: 5,
      topic: "loops",
      type: "mcq",
      prompt: "Can a loop be placed inside another loop?",
      options: ["Yes, called a nested loop", "No, illegal in Python", "Only in while loops", "Only up to 1 loop"],
      correctAnswer: 0,
      explanation: "Yes, this is known as a nested loop.",
    },

    // 11-20: Fill-in-the-blank
    {
      id: "q5-11",
      levelId: 5,
      topic: "keywords",
      type: "fill_blank",
      prompt: "Fill in the loop keyword: ____ i in range(5):",
      correctAnswer: "for",
      explanation: "The keyword is for.",
    },
    {
      id: "q5-12",
      levelId: 5,
      topic: "keywords",
      type: "fill_blank",
      prompt: "Fill in the keyword to exit a loop early:",
      correctAnswer: "break",
      explanation: "break exits a loop.",
    },
    {
      id: "q5-13",
      levelId: 5,
      topic: "keywords",
      type: "fill_blank",
      prompt: "Fill in the keyword to skip to the next iteration:",
      correctAnswer: "continue",
      explanation: "continue skips to the next round.",
    },
    {
      id: "q5-14",
      levelId: 5,
      topic: "range",
      type: "fill_blank",
      prompt: "How many items are in range(10)?",
      correctAnswer: "10",
      explanation: "0 through 9 contains 10 items.",
    },
    {
      id: "q5-15",
      levelId: 5,
      topic: "while",
      type: "fill_blank",
      prompt: "Complete the keyword: ____ count < 5:",
      correctAnswer: "while",
      explanation: "while is used for conditional looping.",
    },
    {
      id: "q5-16",
      levelId: 5,
      topic: "range",
      type: "fill_blank",
      prompt: "What is the first number in range(0, 10)?",
      correctAnswer: "0",
      explanation: "It starts at 0.",
    },
    {
      id: "q5-17",
      levelId: 5,
      topic: "range",
      type: "fill_blank",
      prompt: "What is the last number produced by range(1, 5)?",
      correctAnswer: "4",
      explanation: "range stops before the stop value (4).",
    },
    {
      id: "q5-18",
      levelId: 5,
      topic: "loops",
      type: "fill_blank",
      prompt: "What punctuation is needed at the end of 'for i in range(3)'?",
      correctAnswer: ":",
      explanation: "Header lines require a colon :.",
    },
    {
      id: "q5-19",
      levelId: 5,
      topic: "range",
      type: "fill_blank",
      prompt: "What step value in range(10, 0, -1) counts backwards?",
      correctAnswer: "-1",
      explanation: "-1 step counts downward.",
    },
    {
      id: "q5-20",
      levelId: 5,
      topic: "math",
      type: "fill_blank",
      prompt: "If a loop runs 5 times and adds 2 to total each time, what is total?",
      correctAnswer: "10",
      explanation: "5 * 2 = 10.",
    },

    // 21-28: Predict-the-output
    {
      id: "q5-21",
      levelId: 5,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'for i in range(2):\n    print("A")',
      correctAnswer: "A\nA",
      explanation: "Loops twice and prints A on each line.",
    },
    {
      id: "q5-22",
      levelId: 5,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'for i in range(3):\n    print(i)',
      correctAnswer: "0\n1\n2",
      explanation: "range(3) outputs 0, 1, 2.",
    },
    {
      id: "q5-23",
      levelId: 5,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'x = 1\nwhile x < 3:\n    print(x)\n    x += 1',
      correctAnswer: "1\n2",
      explanation: "Loops for x = 1 and 2.",
    },
    {
      id: "q5-24",
      levelId: 5,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'for i in range(5):\n    if i == 2:\n        break\n    print(i)',
      correctAnswer: "0\n1",
      explanation: "Breaks when i reaches 2, printing 0 and 1.",
    },
    {
      id: "q5-25",
      levelId: 5,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'for i in range(3):\n    if i == 1:\n        continue\n    print(i)',
      correctAnswer: "0\n2",
      explanation: "Skips 1 and prints 0 then 2.",
    },
    {
      id: "q5-26",
      levelId: 5,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'total = 0\nfor i in [1, 2, 3]:\n    total += i\nprint(total)',
      correctAnswer: "6",
      explanation: "1 + 2 + 3 = 6.",
    },
    {
      id: "q5-27",
      levelId: 5,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'for c in "HI":\n    print(c)',
      correctAnswer: "H\nI",
      explanation: "Prints H then I on separate lines.",
    },
    {
      id: "q5-28",
      levelId: 5,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'for i in range(1, 3):\n    print("*" * i)',
      correctAnswer: "*\n**",
      explanation: "Prints 1 star then 2 stars.",
    },

    // 29-34: Find-the-bug
    {
      id: "q5-29",
      levelId: 5,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the missing colon in the for statement:",
      starterCode: 'for i in range(3)\n    print(i)',
      correctAnswer: 'for i in range(3):\n    print(i)',
      explanation: "Add colon : at the end of the for line.",
    },
    {
      id: "q5-30",
      levelId: 5,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the indentation error inside the loop:",
      starterCode: 'for x in range(2):\nprint(x)',
      correctAnswer: 'for x in range(2):\n    print(x)',
      explanation: "Indent print(x) inside the for loop.",
    },
    {
      id: "q5-31",
      levelId: 5,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the missing keyword 'in':",
      starterCode: 'for i range(4):\n    print(i)',
      correctAnswer: 'for i in range(4):\n    print(i)',
      explanation: "The keyword in is required: for i in range(4):",
    },
    {
      id: "q5-32",
      levelId: 5,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the infinite loop by adding count += 1:",
      starterCode: 'count = 0\nwhile count < 3:\n    print(count)',
      correctAnswer: 'count = 0\nwhile count < 3:\n    print(count)\n    count += 1',
      explanation: "Increment count so the loop terminates.",
    },
    {
      id: "q5-33",
      levelId: 5,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the misspelled keyword 'continew':",
      starterCode: 'for i in range(3):\n    continew\n    print(i)',
      correctAnswer: 'for i in range(3):\n    continue\n    print(i)',
      explanation: "The keyword is spelled continue.",
    },
    {
      id: "q5-34",
      levelId: 5,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the misspelled function 'ranges':",
      starterCode: 'for i in ranges(3):\n    print(i)',
      correctAnswer: 'for i in range(3):\n    print(i)',
      explanation: "The built-in function is range(), not ranges().",
    },

    // 35-40: Write-the-code
    {
      id: "q5-35",
      levelId: 5,
      topic: "write_code",
      type: "write_code",
      prompt: "Write a for loop using range(1, 4) to print numbers 1, 2, 3.",
      starterCode: '# Write for loop below:\n',
      correctAnswer: 'for i in range(1, 4):\n    print(i)',
      explanation: "Prints 1, 2, 3.",
      testCases: [
        {
          expectedOutput: "1\n2\n3",
          description: "Outputs 1, 2, 3",
        },
      ],
    },
    {
      id: "q5-36",
      levelId: 5,
      topic: "write_code",
      type: "write_code",
      prompt: "Write a while loop: x = 1. While x <= 3, print x and increment x by 1.",
      starterCode: '# Write while loop below:\n',
      correctAnswer: 'x = 1\nwhile x <= 3:\n    print(x)\n    x += 1',
      explanation: "Prints 1, 2, 3 using while.",
      testCases: [
        {
          expectedOutput: "1\n2\n3",
          description: "Outputs 1, 2, 3",
        },
      ],
    },
    {
      id: "q5-37",
      levelId: 5,
      topic: "write_code",
      type: "write_code",
      prompt: "Loop over the string 'CAT' and print each letter.",
      starterCode: 'word = "CAT"\n# Loop through word:\n',
      correctAnswer: 'word = "CAT"\nfor c in word:\n    print(c)',
      explanation: "Prints C, A, T.",
      testCases: [
        {
          expectedOutput: "C\nA\nT",
          description: "Outputs C, A, T",
        },
      ],
    },
    {
      id: "q5-38",
      levelId: 5,
      topic: "write_code",
      type: "write_code",
      prompt: "Write a loop from range(1, 5). If i == 3 break, otherwise print i.",
      starterCode: '# Write loop with break:\n',
      correctAnswer: 'for i in range(1, 5):\n    if i == 3:\n        break\n    print(i)',
      explanation: "Outputs 1, 2.",
      testCases: [
        {
          expectedOutput: "1\n2",
          description: "Outputs 1, 2",
        },
      ],
    },
    {
      id: "q5-39",
      levelId: 5,
      topic: "write_code",
      type: "write_code",
      prompt: "Write a loop to calculate sum of numbers 1, 2, 3 and print total (should print 6).",
      starterCode: 'total = 0\n# Loop and add to total:\n',
      correctAnswer: 'total = 0\nfor i in range(1, 4):\n    total += i\nprint(total)',
      explanation: "Prints 6.",
      testCases: [
        {
          expectedOutput: "6",
          description: "Outputs 6",
        },
      ],
    },
    {
      id: "q5-40",
      levelId: 5,
      topic: "write_code",
      type: "write_code",
      prompt: "Write code to print 4 asterisks line by line ('*') using a for loop running 4 times.",
      starterCode: '# Print * 4 times:\n',
      correctAnswer: 'for i in range(4):\n    print("*")',
      explanation: "Prints * four times.",
      testCases: [
        {
          expectedOutput: "*\n*\n*\n*",
          description: "Outputs 4 asterisks",
        },
      ],
    },
  ],
};
