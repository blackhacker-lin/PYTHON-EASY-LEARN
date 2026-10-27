import type { Level } from "../types";

export const level13: Level = {
  id: 13,
  title: "Intermediate Toolkit",
  slug: "intermediate-toolkit",
  stage: "Advanced",
  theme: "The Ninja Powerup Dojo 🥋",
  mascotGreeting: "Hi-ya! Welcome to the Black Belt Dojo! Here we learn pythonic ninja techniques that turn 5 lines of code into 1 sleek, lightning-fast line!",
  description: "Master list comprehensions, quick lambda functions, map/filter pipelines, and the mind-bending mystery of recursion.",
  badge: {
    name: "Python Ninja",
    icon: "🥋",
    color: "from-red-500 to-rose-600",
    description: "Mastered list comprehensions, lambdas, map/filter, and recursion!",
  },
  lessons: [
    {
      id: "13-1",
      title: "High-Speed Lists: Comprehensions",
      estimatedMinutes: 4,
      conceptExplanation: `
### The 1-Line List Miracle
In normal code, doubling numbers in a list takes 4 lines:
\`\`\`python
doubles = []
for x in [1, 2, 3]:
    doubles.append(x * 2)
\`\`\`
A **List Comprehension** does this in ONE single line:
\`\`\`python
doubles = [x * 2 for x in [1, 2, 3]]
print(doubles)  # [2, 4, 6]!
\`\`\`
Formula: \`[what_to_do for item in list]\`.
      `,
      relatableStory: "Like having a super-fast conveyor belt at a chocolate factory: raw ingredients enter one end, wrapped treats shoot out the other!",
      starterCode: 'nums = [1, 2, 3]\n# Multiply each by 10 in a comprehension\nmultiplied = [x * 10 for x in nums]\nprint(multiplied)\n',
      solutionCode: 'nums = [1, 2, 3]\nmultiplied = [x * 10 for x in nums]\nprint(multiplied)\n',
      hints: [
        "[x * 10 for x in nums] multiplies each element by 10.",
        "Outputs [10, 20, 30].",
      ],
      testCases: [
        {
          expectedOutput: "[10, 20, 30]",
          description: "Generates multiplied list with comprehension",
        },
      ],
    },
    {
      id: "13-2",
      title: "Filtered Comprehensions: [x for x in list if ...]",
      estimatedMinutes: 5,
      conceptExplanation: `
### Adding an If Condition!
You can add a filter condition to the end of your comprehension:

\`\`\`python
scores = [45, 80, 95, 60, 88]
# Keep only passing scores (>= 70):
passing = [s for s in scores if s >= 70]
print(passing)  # [80, 95, 88]!
\`\`\`
Only items that satisfy the \`if\` condition make it into the new list!
      `,
      relatableStory: "Filtering your Pokémon collection: show ONLY Water-type Pokémon with combat power over 500!",
      starterCode: 'numbers = [1, 2, 3, 4, 5, 6]\n# Keep only even numbers\nevens = [x for x in numbers if x % 2 == 0]\nprint(evens)\n',
      solutionCode: 'numbers = [1, 2, 3, 4, 5, 6]\nevens = [x for x in numbers if x % 2 == 0]\nprint(evens)\n',
      hints: [
        "x % 2 == 0 checks if a number is even.",
        "Outputs [2, 4, 6].",
      ],
      testCases: [
        {
          expectedOutput: "[2, 4, 6]",
          description: "Filters evens using comprehension",
        },
      ],
    },
    {
      id: "13-3",
      title: "Pocket Ninja Functions: lambda",
      estimatedMinutes: 4,
      conceptExplanation: `
### Anonymous 1-Line Functions
Sometimes you only need a quick throwaway function for a tiny calculation.
Use a **\`lambda\`**:

\`\`\`python
# Normal function:
# def square(x): return x * x

# Ninja Lambda:
square = lambda x: x * x

print(square(5))  # 25!
\`\`\`
Formula: \`lambda arguments: expression\`.
      `,
      relatableStory: "Like a pocket Swiss Army knife: perfect for a quick, simple job without pulling out the entire heavy toolchest!",
      starterCode: '# Define a lambda that adds 10 to a number\nadd_ten = lambda x: x + 10\nprint(add_ten(5))\n',
      solutionCode: 'add_ten = lambda x: x + 10\nprint(add_ten(5))\n',
      hints: [
        "lambda x: x + 10 adds 10.",
        "add_ten(5) returns 15.",
        "Outputs 15.",
      ],
      testCases: [
        {
          expectedOutput: "15",
          description: "Calls lambda function to add 10",
        },
      ],
    },
    {
      id: "13-4",
      title: "The Assembly Line: map & filter",
      estimatedMinutes: 5,
      conceptExplanation: `
### Built-in Pipelines
- **\`map(func, list)\`**: Runs \`func\` on every item in the list.
- **\`filter(func, list)\`**: Keeps only items where \`func\` returns \`True\`.

\`\`\`python
nums = [1, 2, 3, 4]
doubled = list(map(lambda x: x * 2, nums))     # [2, 4, 6, 8]
big_nums = list(filter(lambda x: x > 2, nums)) # [3, 4]
\`\`\`
Remember to wrap them in \`list()\` to see the results!
      `,
      relatableStory: "An assembly line in a toy factory: map paints every toy red, filter inspects and removes defective toys!",
      starterCode: 'nums = [2, 4, 6]\n# Double each with map\nres = list(map(lambda x: x * 2, nums))\nprint(res)\n',
      solutionCode: 'nums = [2, 4, 6]\nres = list(map(lambda x: x * 2, nums))\nprint(res)\n',
      hints: [
        "map doubles each item: 4, 8, 12.",
        "Outputs [4, 8, 12].",
      ],
      testCases: [
        {
          expectedOutput: "[4, 8, 12]",
          description: "Doubles list with map",
        },
      ],
    },
    {
      id: "13-5",
      title: "Mirrors in Mirrors: Recursion Basics",
      estimatedMinutes: 5,
      conceptExplanation: `
### Functions That Call Themselves!
**Recursion** is when a function solves a problem by calling a smaller version of itself!

Every recursive function MUST have:
1. **Base Case**: The stopping condition so it doesn't run forever.
2. **Recursive Step**: Calling itself with a smaller input.

\`\`\`python
def countdown(n):
    if n == 0:
        print("Blast off!")
        return
    print(n)
    countdown(n - 1)  # Calls itself!

countdown(3)
# 3, 2, 1, Blast off!
\`\`\`
      `,
      relatableStory: "Russian nesting dolls (Matryoshka): you open a big doll to find a smaller doll, and keep opening until you find the tiny solid doll inside!",
      starterCode: 'def count(n):\n    if n == 1:\n        print(1)\n        return\n    print(n)\n    count(n - 1)\n\ncount(3)\n',
      solutionCode: 'def count(n):\n    if n == 1:\n        print(1)\n        return\n    print(n)\n    count(n - 1)\n\ncount(3)\n',
      hints: [
        "Prints 3, then calls count(2).",
        "Prints 2, then calls count(1).",
        "Prints 1 and stops.",
      ],
      testCases: [
        {
          expectedOutput: "3\n2\n1",
          description: "Executes recursive countdown",
        },
      ],
    },
  ],
  questionBank: [
    // 1-10: MCQ
    {
      id: "q13-01",
      levelId: 13,
      topic: "comprehensions",
      type: "mcq",
      prompt: "What does [x * 2 for x in [1, 2, 3]] produce?",
      options: ["[1, 2, 3]", "[2, 4, 6]", "[2, 2, 2]", "[1, 4, 9]"],
      correctAnswer: 1,
      explanation: "Each element is multiplied by 2: [2, 4, 6].",
    },
    {
      id: "q13-02",
      levelId: 13,
      topic: "lambda",
      type: "mcq",
      prompt: "What is a lambda in Python?",
      options: ["A greek letter only", "An anonymous single-line function", "A type of loop", "A dictionary key"],
      correctAnswer: 1,
      explanation: "lambda creates short anonymous functions.",
    },
    {
      id: "q13-03",
      levelId: 13,
      topic: "filter",
      type: "mcq",
      prompt: "What does [x for x in [1, 2, 3, 4] if x > 2] return?",
      options: ["[1, 2]", "[3, 4]", "[2, 3, 4]", "[1, 2, 3, 4]"],
      correctAnswer: 1,
      explanation: "Only elements greater than 2 are included: [3, 4].",
    },
    {
      id: "q13-04",
      levelId: 13,
      topic: "map",
      type: "mcq",
      prompt: "What does the map() function do?",
      options: ["Draws a road map", "Applies a function to all items in an iterable", "Finds the maximum", "Deletes duplicates"],
      correctAnswer: 1,
      explanation: "map() applies a given function across an iterable.",
    },
    {
      id: "q13-05",
      levelId: 13,
      topic: "recursion",
      type: "mcq",
      prompt: "What is recursion in computer programming?",
      options: ["A loop running backward", "A function calling itself", "A database query", "A syntax error"],
      correctAnswer: 1,
      explanation: "Recursion is when a function calls itself.",
    },
    {
      id: "q13-06",
      levelId: 13,
      topic: "recursion",
      type: "mcq",
      prompt: "Why must every recursive function have a 'Base Case'?",
      options: ["To make it faster", "To stop the function from calling itself forever (infinite recursion)", "To print results", "To return a float"],
      correctAnswer: 1,
      explanation: "The base case terminates recursion and prevents RecursionError.",
    },
    {
      id: "q13-07",
      levelId: 13,
      topic: "comprehensions",
      type: "mcq",
      prompt: "What brackets surround a list comprehension?",
      options: ["( )", "[ ]", "{ }", "< >"],
      correctAnswer: 1,
      explanation: "List comprehensions use square brackets [ ].",
    },
    {
      id: "q13-08",
      levelId: 13,
      topic: "lambda",
      type: "mcq",
      prompt: "What is the result of (lambda x, y: x + y)(3, 5)?",
      options: ["8", "15", "35", "Error"],
      correctAnswer: 0,
      explanation: "3 + 5 = 8.",
    },
    {
      id: "q13-09",
      levelId: 13,
      topic: "filter",
      type: "mcq",
      prompt: "What does filter(func, lst) do?",
      options: ["Removes all items", "Keeps only items for which func returns True", "Sorts items", "Doubles items"],
      correctAnswer: 1,
      explanation: "filter() retains items where the predicate returns True.",
    },
    {
      id: "q13-10",
      levelId: 13,
      topic: "recursion",
      type: "mcq",
      prompt: "What error is raised if a recursive function never hits a base case?",
      options: ["TimeoutError", "RecursionError", "IndexError", "MathError"],
      correctAnswer: 1,
      explanation: "Python raises a RecursionError when max recursion depth is exceeded.",
    },

    // 11-20: Fill-in-the-blank
    {
      id: "q13-11",
      levelId: 13,
      topic: "keywords",
      type: "fill_blank",
      prompt: "Fill in the keyword for anonymous functions: f = ____ x: x * 2",
      correctAnswer: "lambda",
      explanation: "lambda defines anonymous functions.",
    },
    {
      id: "q13-12",
      levelId: 13,
      topic: "comprehensions",
      type: "fill_blank",
      prompt: "What keyword comes before 'in' in [x for x ____ nums]:",
      correctAnswer: "in",
      explanation: "The 'in' keyword.",
    },
    {
      id: "q13-13",
      levelId: 13,
      topic: "recursion",
      type: "fill_blank",
      prompt: "What is the stopping condition in a recursive function called? The ____ case.",
      correctAnswer: "base",
      explanation: "The base case.",
    },
    {
      id: "q13-14",
      levelId: 13,
      topic: "pipelines",
      type: "fill_blank",
      prompt: "Fill in the function: list(____(lambda x: x+1, [1, 2])) -> [2, 3]",
      correctAnswer: "map",
      explanation: "map transforms elements.",
    },
    {
      id: "q13-15",
      levelId: 13,
      topic: "pipelines",
      type: "fill_blank",
      prompt: "Fill in the function: list(____(lambda x: x > 0, [-1, 2])) -> [2]",
      correctAnswer: "filter",
      explanation: "filter filters elements.",
    },
    {
      id: "q13-16",
      levelId: 13,
      topic: "math",
      type: "fill_blank",
      prompt: "What is the length of [x for x in range(5)]?",
      correctAnswer: "5",
      explanation: "0 through 4 is 5 elements.",
    },
    {
      id: "q13-17",
      levelId: 13,
      topic: "math",
      type: "fill_blank",
      prompt: "If f = lambda x: x ** 2, what is f(3)?",
      correctAnswer: "9",
      explanation: "3 ** 2 = 9.",
    },
    {
      id: "q13-18",
      levelId: 13,
      topic: "recursion",
      type: "fill_blank",
      prompt: "What is 3! (3 factorial: 3 * 2 * 1)?",
      correctAnswer: "6",
      explanation: "3 * 2 * 1 = 6.",
    },
    {
      id: "q13-19",
      levelId: 13,
      topic: "comprehensions",
      type: "fill_blank",
      prompt: "Can a list comprehension have an 'if' clause at the end? (yes or no)",
      correctAnswer: "yes",
      explanation: "Yes, comprehensions support conditional filtering.",
    },
    {
      id: "q13-20",
      levelId: 13,
      topic: "lambda",
      type: "fill_blank",
      prompt: "Can a lambda function contain multiple statements or a return keyword? (yes or no)",
      correctAnswer: "no",
      explanation: "Lambdas must be single expressions without explicit return keywords.",
    },

    // 21-28: Predict-the-output
    {
      id: "q13-21",
      levelId: 13,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'print([x + 1 for x in [10, 20]])',
      correctAnswer: "[11, 21]",
      explanation: "Adds 1 to each item.",
    },
    {
      id: "q13-22",
      levelId: 13,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'fn = lambda a, b: a * b\nprint(fn(3, 4))',
      correctAnswer: "12",
      explanation: "3 * 4 = 12.",
    },
    {
      id: "q13-23",
      levelId: 13,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'evens = [x for x in [1, 2, 3, 4] if x % 2 == 0]\nprint(evens)',
      correctAnswer: "[2, 4]",
      explanation: "Keeps 2 and 4.",
    },
    {
      id: "q13-24",
      levelId: 13,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'words = ["hi", "bye"]\nprint([w.upper() for w in words])',
      correctAnswer: "['HI', 'BYE']",
      explanation: "Uppercases strings.",
    },
    {
      id: "q13-25",
      levelId: 13,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'def fact(n):\n    if n <= 1:\n        return 1\n    return n * fact(n - 1)\nprint(fact(3))',
      correctAnswer: "6",
      explanation: "3 * 2 * 1 = 6.",
    },
    {
      id: "q13-26",
      levelId: 13,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'nums = [1, 2, 3]\nprint(list(map(lambda x: x + 5, nums)))',
      correctAnswer: "[6, 7, 8]",
      explanation: "Adds 5 to each element.",
    },
    {
      id: "q13-27",
      levelId: 13,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'nums = [10, 25, 5]\nprint(list(filter(lambda x: x > 15, nums)))',
      correctAnswer: "[25]",
      explanation: "Only 25 > 15.",
    },
    {
      id: "q13-28",
      levelId: 13,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'squares = [x * x for x in range(3)]\nprint(squares)',
      correctAnswer: "[0, 1, 4]",
      explanation: "0*0, 1*1, 2*2 is [0, 1, 4].",
    },

    // 29-34: Find-the-bug
    {
      id: "q13-29",
      levelId: 13,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the brackets for list comprehension (use square brackets):",
      starterCode: 'nums = (x * 2 for x in [1, 2])\nprint(list(nums))',
      correctAnswer: 'nums = [x * 2 for x in [1, 2]]\nprint(nums)',
      explanation: "Use square brackets for list comprehensions.",
    },
    {
      id: "q13-30",
      levelId: 13,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the lambda syntax (no return keyword in lambda):",
      starterCode: 'f = lambda x: return x * 2',
      correctAnswer: 'f = lambda x: x * 2',
      explanation: "Remove return from lambda.",
    },
    {
      id: "q13-31",
      levelId: 13,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the missing colon in the lambda definition:",
      starterCode: 'f = lambda x x + 1',
      correctAnswer: 'f = lambda x: x + 1',
      explanation: "Colon separates parameter and expression in lambda.",
    },
    {
      id: "q13-32",
      levelId: 13,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the missing base case in recursion:",
      starterCode: 'def dec(n):\n    print(n)\n    dec(n - 1)',
      correctAnswer: 'def dec(n):\n    if n <= 0:\n        return\n    print(n)\n    dec(n - 1)',
      explanation: "Add base case if n <= 0: return.",
    },
    {
      id: "q13-33",
      levelId: 13,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the filter lambda parameter:",
      starterCode: 'res = filter(lambda x > 5, [1, 6])',
      correctAnswer: 'res = filter(lambda x: x > 5, [1, 6])',
      explanation: "lambda x: x > 5.",
    },
    {
      id: "q13-34",
      levelId: 13,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the misspelled keyword 'lamda':",
      starterCode: 'f = lamda x: x * 2',
      correctAnswer: 'f = lambda x: x * 2',
      explanation: "The keyword is spelled lambda.",
    },

    // 35-40: Write-the-code
    {
      id: "q13-35",
      levelId: 13,
      topic: "write_code",
      type: "write_code",
      prompt: "Write a list comprehension that cubes numbers [1, 2, 3] (x ** 3) and prints the result.",
      starterCode: '# Write list comprehension:\n',
      correctAnswer: 'cubes = [x ** 3 for x in [1, 2, 3]]\nprint(cubes)',
      explanation: "Prints [1, 8, 27].",
      testCases: [
        {
          expectedOutput: "[1, 8, 27]",
          description: "Outputs [1, 8, 27]",
        },
      ],
    },
    {
      id: "q13-36",
      levelId: 13,
      topic: "write_code",
      type: "write_code",
      prompt: "Write a lambda called 'triple' that multiplies x by 3. Call and print triple(4).",
      starterCode: '# Define lambda and print:\n',
      correctAnswer: 'triple = lambda x: x * 3\nprint(triple(4))',
      explanation: "Prints 12.",
      testCases: [
        {
          expectedOutput: "12",
          description: "Outputs 12",
        },
      ],
    },
    {
      id: "q13-37",
      levelId: 13,
      topic: "write_code",
      type: "write_code",
      prompt: "Filter scores [40, 85, 90, 55] to keep only scores >= 70 using comprehension. Print result.",
      starterCode: 'scores = [40, 85, 90, 55]\n# Filter and print:\n',
      correctAnswer: 'scores = [40, 85, 90, 55]\nhigh = [s for s in scores if s >= 70]\nprint(high)',
      explanation: "Prints [85, 90].",
      testCases: [
        {
          expectedOutput: "[85, 90]",
          description: "Outputs [85, 90]",
        },
      ],
    },
    {
      id: "q13-38",
      levelId: 13,
      topic: "write_code",
      type: "write_code",
      prompt: "Use map and lambda to add 1 to each item in [1, 2, 3]. Print as list.",
      starterCode: '# Use map:\n',
      correctAnswer: 'print(list(map(lambda x: x + 1, [1, 2, 3])))',
      explanation: "Prints [2, 3, 4].",
      testCases: [
        {
          expectedOutput: "[2, 3, 4]",
          description: "Outputs [2, 3, 4]",
        },
      ],
    },
    {
      id: "q13-39",
      levelId: 13,
      topic: "write_code",
      type: "write_code",
      prompt: "Write a recursive function blast(n): if n == 1 print('1'), else print(n) and blast(n - 1). Call blast(2).",
      starterCode: '# Define blast and call blast(2):\n',
      correctAnswer: 'def blast(n):\n    if n == 1:\n        print(1)\n        return\n    print(n)\n    blast(n - 1)\nblast(2)',
      explanation: "Prints 2 then 1.",
      testCases: [
        {
          expectedOutput: "2\n1",
          description: "Outputs 2 then 1",
        },
      ],
    },
    {
      id: "q13-40",
      levelId: 13,
      topic: "write_code",
      type: "write_code",
      prompt: "Use filter and lambda to keep positive numbers from [-2, 5, -1, 8]. Print as list.",
      starterCode: '# Use filter:\n',
      correctAnswer: 'print(list(filter(lambda x: x > 0, [-2, 5, -1, 8])))',
      explanation: "Prints [5, 8].",
      testCases: [
        {
          expectedOutput: "[5, 8]",
          description: "Outputs [5, 8]",
        },
      ],
    },
  ],
};
