import type { Level } from "../types";

export const level15: Level = {
  id: 15,
  title: "The Final Boss: Capstone & Graduation",
  slug: "final-boss-capstone-graduation",
  stage: "Advanced",
  theme: "The Grand Tournament 👑",
  mascotGreeting: "Halt, Champion! You have journeyed across 14 lands, from Hello Python to Game Development. The Grand Boss awaits your ultimate capstone code!",
  description: "Synthesize all Python skills into a complete interactive RPG Game Capstone, pass the Grand Graduation Exam, and claim your Master Knight Certificate!",
  badge: {
    name: "Grand Python Knight",
    icon: "👑",
    color: "from-amber-400 via-yellow-500 to-amber-600",
    description: "Conquered all 15 levels and earned the Master Python Knight Certificate!",
  },
  lessons: [
    {
      id: "15-1",
      title: "Boss Stage 1: The Architecture",
      estimatedMinutes: 5,
      conceptExplanation: `
### The Capstone Blueprint
In our final project, we unite every skill:
1. Object-Oriented Player & Boss classes
2. Inventory management with Lists & Dictionaries
3. Battle calculations with Math & Randomness
4. Error handling with try/except
5. Saving high scores to a file!

Let's start by initializing the game world banner:
\`\`\`python
print("==============================")
print("   PYQUEST: THE FINAL BOSS    ")
print("==============================")
\`\`\`
      `,
      relatableStory: "The title screen of an epic game when you press Start!",
      starterCode: 'title = "PYQUEST GRAND FINALE"\nprint(f"=== {title} ===")\n',
      solutionCode: 'title = "PYQUEST GRAND FINALE"\nprint(f"=== {title} ===")\n',
      hints: [
        "Prints formatted title banner.",
        "Outputs === PYQUEST GRAND FINALE ===.",
      ],
      testCases: [
        {
          expectedOutput: "=== PYQUEST GRAND FINALE ===",
          description: "Prints title screen banner",
        },
      ],
    },
    {
      id: "15-2",
      title: "Boss Stage 2: Player & Boss Classes",
      estimatedMinutes: 5,
      conceptExplanation: `
### Crafting The Entities
Create classes for our \`Hero\` and the \`Boss\`:

\`\`\`python
class Entity:
    def __init__(self, name, hp, attack):
        self.name = name
        self.hp = hp
        self.attack = attack

    def is_alive(self):
        return self.hp > 0

hero = Entity("Aarav", 100, 25)
boss = Entity("Cyber Dragon", 150, 20)
\`\`\`
      `,
      relatableStory: "Loading 3D character models into your game engine!",
      starterCode: 'class Fighter:\n    def __init__(self, name, hp):\n        self.name = name\n        self.hp = hp\n\nf = Fighter("Knight", 100)\nprint(f"{f.name}: {f.hp} HP")\n',
      solutionCode: 'class Fighter:\n    def __init__(self, name, hp):\n        self.name = name\n        self.hp = hp\n\nf = Fighter("Knight", 100)\nprint(f"{f.name}: {f.hp} HP")\n',
      hints: [
        "Outputs Knight: 100 HP.",
      ],
      testCases: [
        {
          expectedOutput: "Knight: 100 HP",
          description: "Initializes fighter entity",
        },
      ],
    },
    {
      id: "15-3",
      title: "Boss Stage 3: Combat Logic",
      estimatedMinutes: 5,
      conceptExplanation: `
### The Battle Turn
Simulate a turn where the hero strikes the boss with a critical hit calculation:

\`\`\`python
hero_dmg = 35
boss_hp = 100
boss_hp -= hero_dmg
print(f"Boss HP: {boss_hp}")
\`\`\`
      `,
      relatableStory: "Turn-based battle combat in Pokémon or Final Fantasy!",
      starterCode: 'boss_hp = 100\nhero_hit = 40\nboss_hp -= hero_hit\nprint(f"Boss HP: {boss_hp}")\n',
      solutionCode: 'boss_hp = 100\nhero_hit = 40\nboss_hp -= hero_hit\nprint(f"Boss HP: {boss_hp}")\n',
      hints: [
        "100 - 40 = 60.",
        "Outputs Boss HP: 60.",
      ],
      testCases: [
        {
          expectedOutput: "Boss HP: 60",
          description: "Calculates combat turn damage",
        },
      ],
    },
    {
      id: "15-4",
      title: "Boss Stage 4: Victory & High Score File",
      estimatedMinutes: 5,
      conceptExplanation: `
### Saving To The Hall of Fame
When the boss is vanquished, we record our high score to disk:

\`\`\`python
high_score = 9500
with open("hall_of_fame.txt", "w") as f:
    f.write(f"Champion Score: {high_score}")

print("Victory Recorded in Hall of Fame!")
\`\`\`
      `,
      relatableStory: "Entering your initials on the arcade machine top score table: AAA - 9500!",
      starterCode: 'with open("hof.txt", "w") as f:\n    f.write("Score: 9999")\nwith open("hof.txt", "r") as f:\n    print(f.read())\n',
      solutionCode: 'with open("hof.txt", "w") as f:\n    f.write("Score: 9999")\nwith open("hof.txt", "r") as f:\n    print(f.read())\n',
      hints: [
        "Writes and reads back Score: 9999.",
      ],
      testCases: [
        {
          expectedOutput: "Score: 9999",
          description: "Records score in hall of fame file",
        },
      ],
    },
    {
      id: "15-5",
      title: "The Grand Knight Capstone",
      estimatedMinutes: 5,
      conceptExplanation: `
### You Have Graduated!
Run your complete synthesized Python Capstone program!

\`\`\`python
print("🎉 PyQuest Capstone Complete!")
print("Rank: Grand Python Knight 👑")
\`\`\`
Congratulations! You're ready for the Grand Graduation Exam!
      `,
      relatableStory: "The final credits roll and you walk up to receive your graduation trophy!",
      starterCode: 'print("PyQuest Champion!")\nprint("Status: Python Knight")\n',
      solutionCode: 'print("PyQuest Champion!")\nprint("Status: Python Knight")\n',
      hints: [
        "Prints Champion and Status lines.",
      ],
      testCases: [
        {
          expectedOutput: "PyQuest Champion!\nStatus: Python Knight",
          description: "Prints graduation proclamation",
        },
      ],
    },
  ],
  questionBank: [
    // 1-10: Comprehensive MCQ
    {
      id: "q15-01",
      levelId: 15,
      topic: "comprehensive",
      type: "mcq",
      prompt: "What will print(type(42.0).__name__) display?",
      options: ["int", "float", "str", "number"],
      correctAnswer: 1,
      explanation: "42.0 has a decimal point, making it a float.",
    },
    {
      id: "q15-02",
      levelId: 15,
      topic: "comprehensive",
      type: "mcq",
      prompt: "What does 17 % 5 evaluate to?",
      options: ["3", "2", "3.4", "0"],
      correctAnswer: 1,
      explanation: "17 divided by 5 leaves a remainder of 2.",
    },
    {
      id: "q15-03",
      levelId: 15,
      topic: "comprehensive",
      type: "mcq",
      prompt: "Which data structure uses key-value pairs in curly braces { }?",
      options: ["List", "Tuple", "Dictionary", "Set"],
      correctAnswer: 2,
      explanation: "Dictionaries store key-value pairs.",
    },
    {
      id: "q15-04",
      levelId: 15,
      topic: "comprehensive",
      type: "mcq",
      prompt: "How do you reverse a string 'HELLO' using slicing?",
      options: ["'HELLO'[::-1]", "'HELLO'[-1:0]", "reverse('HELLO')", "'HELLO'[end:start]"],
      correctAnswer: 0,
      explanation: "[::-1] reverses the string.",
    },
    {
      id: "q15-05",
      levelId: 15,
      topic: "comprehensive",
      type: "mcq",
      prompt: "What keyword is used to handle exceptions and catch errors safely?",
      options: ["catch", "except", "error", "rescue"],
      correctAnswer: 1,
      explanation: "Python uses except.",
    },
    {
      id: "q15-06",
      levelId: 15,
      topic: "comprehensive",
      type: "mcq",
      prompt: "What does [x * 2 for x in [1, 2, 3]] produce?",
      options: ["[2, 4, 6]", "[1, 2, 3, 2]", "[2, 2, 2]", "Error"],
      correctAnswer: 0,
      explanation: "List comprehension doubles each number: [2, 4, 6].",
    },
    {
      id: "q15-07",
      levelId: 15,
      topic: "comprehensive",
      type: "mcq",
      prompt: "In Object-Oriented Python, what does 'self' refer to?",
      options: ["The computer CPU", "The specific object instance", "The operating system", "A global variable"],
      correctAnswer: 1,
      explanation: "self represents the specific object instance.",
    },
    {
      id: "q15-08",
      levelId: 15,
      topic: "comprehensive",
      type: "mcq",
      prompt: "Which module gives access to square roots (math.sqrt) and pi?",
      options: ["calc", "math", "numbers", "science"],
      correctAnswer: 1,
      explanation: "The math module.",
    },
    {
      id: "q15-09",
      levelId: 15,
      topic: "comprehensive",
      type: "mcq",
      prompt: "What is the primary characteristic of a Set in Python?",
      options: ["It preserves insertion order only", "It never contains duplicates", "It only holds integers", "It uses square brackets"],
      correctAnswer: 1,
      explanation: "Sets store unique elements only.",
    },
    {
      id: "q15-10",
      levelId: 15,
      topic: "comprehensive",
      type: "mcq",
      prompt: "What does calling a function with parentheses (e.g. run()) do?",
      options: ["Defines the function", "Executes / invokes the function", "Deletes the function", "Prints the function code"],
      correctAnswer: 1,
      explanation: "Parentheses call and execute the function.",
    },

    // 11-20: Fill-in-the-blank
    {
      id: "q15-11",
      levelId: 15,
      topic: "comprehensive",
      type: "fill_blank",
      prompt: "What keyword defines a function?",
      correctAnswer: "def",
      explanation: "def defines functions.",
    },
    {
      id: "q15-12",
      levelId: 15,
      topic: "comprehensive",
      type: "fill_blank",
      prompt: "What keyword defines a class blueprint?",
      correctAnswer: "class",
      explanation: "class defines classes.",
    },
    {
      id: "q15-13",
      levelId: 15,
      topic: "comprehensive",
      type: "fill_blank",
      prompt: "What single character represents comments?",
      correctAnswer: "#",
      explanation: "# is used for comments.",
    },
    {
      id: "q15-14",
      levelId: 15,
      topic: "comprehensive",
      type: "fill_blank",
      prompt: "What is len([1, 2, 3, 4])?",
      correctAnswer: "4",
      explanation: "4 items.",
    },
    {
      id: "q15-15",
      levelId: 15,
      topic: "comprehensive",
      type: "fill_blank",
      prompt: "What boolean is the opposite of True?",
      correctAnswer: "False",
      explanation: "False.",
    },
    {
      id: "q15-16",
      levelId: 15,
      topic: "comprehensive",
      type: "fill_blank",
      prompt: "What operator checks equality: (a ____ b)",
      correctAnswer: "==",
      explanation: "== checks equality.",
    },
    {
      id: "q15-17",
      levelId: 15,
      topic: "comprehensive",
      type: "fill_blank",
      prompt: "What is 2 ** 3 in Python?",
      correctAnswer: "8",
      explanation: "2 cubed is 8.",
    },
    {
      id: "q15-18",
      levelId: 15,
      topic: "comprehensive",
      type: "fill_blank",
      prompt: "What does int(7.9) evaluate to?",
      correctAnswer: "7",
      explanation: "int truncates to 7.",
    },
    {
      id: "q15-19",
      levelId: 15,
      topic: "comprehensive",
      type: "fill_blank",
      prompt: "What prefix creates an f-string? msg = ____\"Hi {name}\"",
      correctAnswer: "f",
      explanation: "f prefix.",
    },
    {
      id: "q15-20",
      levelId: 15,
      topic: "comprehensive",
      type: "fill_blank",
      prompt: "What keyword exits a loop early?",
      correctAnswer: "break",
      explanation: "break.",
    },

    // 21-28: Predict-the-output
    {
      id: "q15-21",
      levelId: 15,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'print(f"Total: {10 + 20}")',
      correctAnswer: "Total: 30",
      explanation: "Evaluates 10 + 20 in f-string.",
    },
    {
      id: "q15-22",
      levelId: 15,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'd = {"score": 90}\nprint(d["score"])',
      correctAnswer: "90",
      explanation: "Key lookup returns 90.",
    },
    {
      id: "q15-23",
      levelId: 15,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'items = [1, 2]\nitems.append(3)\nprint(len(items))',
      correctAnswer: "3",
      explanation: "Length is 3.",
    },
    {
      id: "q15-24",
      levelId: 15,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'fn = lambda x: x * 5\nprint(fn(4))',
      correctAnswer: "20",
      explanation: "4 * 5 = 20.",
    },
    {
      id: "q15-25",
      levelId: 15,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 's = "PYTHON"\nprint(s[0:2])',
      correctAnswer: "PY",
      explanation: "Slices index 0 and 1: PY.",
    },
    {
      id: "q15-26",
      levelId: 15,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'try:\n    x = 1 / 0\nexcept:\n    print("Safe")',
      correctAnswer: "Safe",
      explanation: "Catches error safely.",
    },
    {
      id: "q15-27",
      levelId: 15,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'class A:\n    v = 10\nprint(A().v)',
      correctAnswer: "10",
      explanation: "Attribute v is 10.",
    },
    {
      id: "q15-28",
      levelId: 15,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'nums = [x for x in [1, 2, 3] if x > 1]\nprint(nums)',
      correctAnswer: "[2, 3]",
      explanation: "Filters to [2, 3].",
    },

    // 29-34: Find-the-bug
    {
      id: "q15-29",
      levelId: 15,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the indentation in the if statement:",
      starterCode: 'if True:\nprint("Champion")',
      correctAnswer: 'if True:\n    print("Champion")',
      explanation: "Indent statements inside if.",
    },
    {
      id: "q15-30",
      levelId: 15,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the missing colon in def statement:",
      starterCode: 'def victory()\n    print("Win")',
      correctAnswer: 'def victory():\n    print("Win")',
      explanation: "Add colon : to def line.",
    },
    {
      id: "q15-31",
      levelId: 15,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the string index brackets:",
      starterCode: 's = "Code"\nprint(s(0))',
      correctAnswer: 's = "Code"\nprint(s[0])',
      explanation: "Use square brackets s[0].",
    },
    {
      id: "q15-32",
      levelId: 15,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the comparison operator in the condition:",
      starterCode: 'score = 100\nif score = 100:\n    print("Perfect")',
      correctAnswer: 'score = 100\nif score == 100:\n    print("Perfect")',
      explanation: "Use == for comparison.",
    },
    {
      id: "q15-33",
      levelId: 15,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the misspelled keyword 'improt':",
      starterCode: 'improt math',
      correctAnswer: 'import math',
      explanation: "The keyword is import.",
    },
    {
      id: "q15-34",
      levelId: 15,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the missing self parameter in method:",
      starterCode: 'class Hero:\n    def attack():\n        print("Strike")',
      correctAnswer: 'class Hero:\n    def attack(self):\n        print("Strike")',
      explanation: "Add self parameter.",
    },

    // 35-40: Final Capstone Write-the-code
    {
      id: "q15-35",
      levelId: 15,
      topic: "write_code",
      type: "write_code",
      prompt: "Write code: print 'Grand Knight' using print().",
      starterCode: '# Print Grand Knight:\n',
      correctAnswer: 'print("Grand Knight")',
      explanation: "Prints Grand Knight.",
      testCases: [
        {
          expectedOutput: "Grand Knight",
          description: "Outputs Grand Knight",
        },
      ],
    },
    {
      id: "q15-36",
      levelId: 15,
      topic: "write_code",
      type: "write_code",
      prompt: "Write code: calculate and print 150 + 250.",
      starterCode: '# Print sum:\n',
      correctAnswer: 'print(150 + 250)',
      explanation: "Prints 400.",
      testCases: [
        {
          expectedOutput: "400",
          description: "Outputs 400",
        },
      ],
    },
    {
      id: "q15-37",
      levelId: 15,
      topic: "write_code",
      type: "write_code",
      prompt: "Define square(n) returning n * n. Print square(10).",
      starterCode: '# Define square and print:\n',
      correctAnswer: 'def square(n):\n    return n * n\nprint(square(10))',
      explanation: "Prints 100.",
      testCases: [
        {
          expectedOutput: "100",
          description: "Outputs 100",
        },
      ],
    },
    {
      id: "q15-38",
      levelId: 15,
      topic: "write_code",
      type: "write_code",
      prompt: "Create a list comprehension that multiplies numbers in [1, 2, 3] by 5 and prints it.",
      starterCode: '# Multiply by 5 in comprehension:\n',
      correctAnswer: 'print([x * 5 for x in [1, 2, 3]])',
      explanation: "Prints [5, 10, 15].",
      testCases: [
        {
          expectedOutput: "[5, 10, 15]",
          description: "Outputs [5, 10, 15]",
        },
      ],
    },
    {
      id: "q15-39",
      levelId: 15,
      topic: "write_code",
      type: "write_code",
      prompt: "Create dictionary game = {'level': 15}. Print game['level'].",
      starterCode: '# Dictionary lookup:\n',
      correctAnswer: 'game = {"level": 15}\nprint(game["level"])',
      explanation: "Prints 15.",
      testCases: [
        {
          expectedOutput: "15",
          description: "Outputs 15",
        },
      ],
    },
    {
      id: "q15-40",
      levelId: 15,
      topic: "write_code",
      type: "write_code",
      prompt: "Print the reverse of 'KNIGHT' using [::-1].",
      starterCode: 'k = "KNIGHT"\n# Reverse and print:\n',
      correctAnswer: 'k = "KNIGHT"\nprint(k[::-1])',
      explanation: "Prints THGINK.",
      testCases: [
        {
          expectedOutput: "THGINK",
          description: "Outputs THGINK",
        },
      ],
    },
  ],
};
