import type { Level } from "../types";

export const level09: Level = {
  id: 9,
  title: "Functions & Superpowers",
  slug: "functions-and-superpowers",
  stage: "Intermediate",
  theme: "The Recipe Cookbook 🍳",
  mascotGreeting: "Chef Py at your service! Why write the same complex code over and over when you can wrap it into a reusable function recipe?",
  description: "Learn how to define custom functions with def, pass parameters, return values, understand variable scope, and use default arguments.",
  badge: {
    name: "Code Chef",
    icon: "🍳",
    color: "from-rose-400 to-red-600",
    description: "Mastered functions, parameters, return values, and scopes!",
  },
  lessons: [
    {
      id: "9-1",
      title: "Spells on Demand: def & Calling",
      estimatedMinutes: 4,
      conceptExplanation: `
### What is a Function?
A **Function** is a named block of code you can package up and reuse anytime!

To define a function, use the keyword **\`def\`**:
\`\`\`python
def shout_cheer():
    print("Go PyQuest Team!")
    print("Hooray!")

# Calling the function:
shout_cheer()
shout_cheer()
\`\`\`
Defining a function creates the recipe; calling it with \`()\` actually cooks the meal!
      `,
      relatableStory: "Like pressing a macro button on your gaming keyboard: one tap runs an entire combination of moves!",
      starterCode: 'def say_hello():\n    print("Hello, Adventurer!")\n\n# Call the function below:\nsay_hello()\n',
      solutionCode: 'def say_hello():\n    print("Hello, Adventurer!")\n\nsay_hello()\n',
      hints: [
        "def defines the function.",
        "Calling say_hello() executes the print line.",
        "Outputs Hello, Adventurer!",
      ],
      testCases: [
        {
          expectedOutput: "Hello, Adventurer!",
          description: "Calls say_hello and prints greeting",
        },
      ],
    },
    {
      id: "9-2",
      title: "Passing Ingredients: Parameters",
      estimatedMinutes: 4,
      conceptExplanation: `
### Customizing Your Functions
You can send data into your function! The inputs inside the parentheses are called **Parameters**:

\`\`\`python
def greet_player(name):
    print(f"Welcome, Player {name}!")

greet_player("Aarav")
greet_player("Rohan")
\`\`\`
Now the same function works for anyone in the classroom!
      `,
      relatableStory: "Like a toaster: you put in white bread or whole-wheat bread (parameters), and it toasts whatever you gave it!",
      starterCode: 'def level_up(player):\n    print(f"{player} leveled up!")\n\nlevel_up("Aarav")\n',
      solutionCode: 'def level_up(player):\n    print(f"{player} leveled up!")\n\nlevel_up("Aarav")\n',
      hints: [
        "player is the parameter.",
        "level_up('Aarav') passes 'Aarav' into the function.",
        "Outputs Aarav leveled up!",
      ],
      testCases: [
        {
          expectedOutput: "Aarav leveled up!",
          description: "Passes parameter Aarav into level_up",
        },
      ],
    },
    {
      id: "9-3",
      title: "Baking the Cake: return Values",
      estimatedMinutes: 5,
      conceptExplanation: `
### Getting an Answer Back
Instead of just printing inside the function, a function can compute a value and send it back to you using **\`return\`**:

\`\`\`python
def add_bonus(score):
    return score + 50

final_score = add_bonus(100)
print(final_score)  # 150!
\`\`\`
\`return\` hands the result back so you can store it in a variable or do more math with it!
      `,
      relatableStory: "Like an ATM: you type your withdrawal amount, and the ATM returns cash right into your hands!",
      starterCode: 'def double(n):\n    return n * 2\n\nresult = double(15)\nprint(result)\n',
      solutionCode: 'def double(n):\n    return n * 2\n\nresult = double(15)\nprint(result)\n',
      hints: [
        "double(15) returns 15 * 2 = 30.",
        "result stores 30.",
        "print(result) outputs 30.",
      ],
      testCases: [
        {
          expectedOutput: "30",
          description: "Returns doubled number 30",
        },
      ],
    },
    {
      id: "9-4",
      title: "Secret Kitchen Pantry: Variable Scope",
      estimatedMinutes: 5,
      conceptExplanation: `
### Local vs Global Variables
- **Local Scope**: Variables created inside a function belong **only inside that function**. When the function finishes, they disappear!
- **Global Scope**: Variables created in the main script are accessible everywhere.

\`\`\`python
global_gold = 100

def spend():
    local_cost = 20
    print(global_gold - local_cost)

spend()
# print(local_cost)  <- ERROR! local_cost doesn't exist outside!
\`\`\`
      `,
      relatableStory: "Like private items in your backpack (local) vs the whiteboard in your classroom (global) that everyone can read!",
      starterCode: 'team_name = "Dragons"\n\ndef show_team():\n    print(f"Team: {team_name}")\n\nshow_team()\n',
      solutionCode: 'team_name = "Dragons"\n\ndef show_team():\n    print(f"Team: {team_name}")\n\nshow_team()\n',
      hints: [
        "team_name is a global variable accessible inside show_team.",
        "Outputs Team: Dragons.",
      ],
      testCases: [
        {
          expectedOutput: "Team: Dragons",
          description: "Accesses global variable from inside function",
        },
      ],
    },
    {
      id: "9-5",
      title: "Default Spices: Default Arguments",
      estimatedMinutes: 5,
      conceptExplanation: `
### Optional Parameters
What if you want a parameter to have a fallback default value if the caller doesn't provide one?

\`\`\`python
def power_attack(name, damage=10):
    print(f"{name} strikes for {damage} damage!")

power_attack("Warrior")       # Uses default damage: 10!
power_attack("Mage", 50)      # Overrides with damage: 50!
\`\`\`
      `,
      relatableStory: "Ordering a burger: it comes with ketchup by default, unless you specifically ask for barbecue sauce!",
      starterCode: 'def greet(name="Friend"):\n    print(f"Hello, {name}!")\n\ngreet()\n',
      solutionCode: 'def greet(name="Friend"):\n    print(f"Hello, {name}!")\n\ngreet()\n',
      hints: [
        "When greet() is called without arguments, name defaults to 'Friend'.",
        "Outputs Hello, Friend!",
      ],
      testCases: [
        {
          expectedOutput: "Hello, Friend!",
          description: "Uses default argument Friend",
        },
      ],
    },
  ],
  questionBank: [
    // 1-10: MCQ
    {
      id: "q9-01",
      levelId: 9,
      topic: "def_keyword",
      type: "mcq",
      prompt: "Which keyword is used to define a new function in Python?",
      options: ["function", "def", "func", "create"],
      correctAnswer: 1,
      explanation: "def is the Python keyword for defining functions.",
    },
    {
      id: "q9-02",
      levelId: 9,
      topic: "calling",
      type: "mcq",
      prompt: "How do you call a function named 'start_game'?",
      options: ["call start_game", "start_game()", "start_game[]", "run(start_game)"],
      correctAnswer: 1,
      explanation: "Functions are called by appending parentheses: start_game().",
    },
    {
      id: "q9-03",
      levelId: 9,
      topic: "return_statement",
      type: "mcq",
      prompt: "What keyword is used to send a computed value back from a function?",
      options: ["send", "output", "return", "give"],
      correctAnswer: 2,
      explanation: "return sends a value back to the caller.",
    },
    {
      id: "q9-04",
      levelId: 9,
      topic: "parameters",
      type: "mcq",
      prompt: "What are the variables listed inside the parentheses of a function definition called?",
      options: ["Parameters", "Results", "Methods", "Loops"],
      correctAnswer: 0,
      explanation: "Variables declared in the function definition are parameters.",
    },
    {
      id: "q9-05",
      levelId: 9,
      topic: "scope",
      type: "mcq",
      prompt: "What happens to a local variable created inside a function when the function finishes running?",
      options: ["It becomes global", "It is destroyed / no longer accessible", "It is saved to disk", "It duplicates"],
      correctAnswer: 1,
      explanation: "Local variables cease to exist once the function execution completes.",
    },
    {
      id: "q9-06",
      levelId: 9,
      topic: "default_args",
      type: "mcq",
      prompt: "In def greet(name='User'): what is 'User'?",
      options: ["A constant", "A default parameter value", "A return value", "An error"],
      correctAnswer: 1,
      explanation: "'User' is the default value used if no argument is passed.",
    },
    {
      id: "q9-07",
      levelId: 9,
      topic: "return_statement",
      type: "mcq",
      prompt: "What does a function return if it has no return statement?",
      options: ["0", "False", "None", "'' (empty string)"],
      correctAnswer: 2,
      explanation: "Python functions return None by default.",
    },
    {
      id: "q9-08",
      levelId: 9,
      topic: "functions",
      type: "mcq",
      prompt: "Why do programmers create custom functions?",
      options: ["To avoid repeating code", "To make code organized and reusable", "Both A and B", "Neither"],
      correctAnswer: 2,
      explanation: "Functions keep code DRY (Don't Repeat Yourself) and well organized.",
    },
    {
      id: "q9-09",
      levelId: 9,
      topic: "syntax",
      type: "mcq",
      prompt: "What punctuation is required at the end of def calculate():?",
      options: [";", ":", ".", "->"],
      correctAnswer: 1,
      explanation: "def statements end with a colon :.",
    },
    {
      id: "q9-10",
      levelId: 9,
      topic: "multiple_return",
      type: "mcq",
      prompt: "Can a function return multiple values separated by commas in Python?",
      options: ["Yes, returned as a tuple", "No, maximum 1 value", "Only in Python 2", "Only numbers"],
      correctAnswer: 0,
      explanation: "Python allows returning multiple values packed as a tuple (e.g. return x, y).",
    },

    // 11-20: Fill-in-the-blank
    {
      id: "q9-11",
      levelId: 9,
      topic: "keywords",
      type: "fill_blank",
      prompt: "Fill in the keyword to define a function: ____ my_function():",
      correctAnswer: "def",
      explanation: "def defines a function.",
    },
    {
      id: "q9-12",
      levelId: 9,
      topic: "keywords",
      type: "fill_blank",
      prompt: "Fill in the keyword to send a result back: ____ result",
      correctAnswer: "return",
      explanation: "return outputs from a function.",
    },
    {
      id: "q9-13",
      levelId: 9,
      topic: "return",
      type: "fill_blank",
      prompt: "What does def f(): pass; return? (Spell the 4-letter keyword):",
      correctAnswer: "None",
      explanation: "None is returned by default.",
    },
    {
      id: "q9-14",
      levelId: 9,
      topic: "syntax",
      type: "fill_blank",
      prompt: "What brackets are used to call a function: run____",
      correctAnswer: "()",
      explanation: "Parentheses () call functions.",
    },
    {
      id: "q9-15",
      levelId: 9,
      topic: "scope",
      type: "fill_blank",
      prompt: "Are variables declared inside a function local or global?",
      correctAnswer: "local",
      explanation: "They have local scope.",
    },
    {
      id: "q9-16",
      levelId: 9,
      topic: "math",
      type: "fill_blank",
      prompt: "If def square(x): return x * x, what is square(4)?",
      correctAnswer: "16",
      explanation: "4 * 4 = 16.",
    },
    {
      id: "q9-17",
      levelId: 9,
      topic: "math",
      type: "fill_blank",
      prompt: "If def add(a, b): return a + b, what is add(10, 5)?",
      correctAnswer: "15",
      explanation: "10 + 5 = 15.",
    },
    {
      id: "q9-18",
      levelId: 9,
      topic: "syntax",
      type: "fill_blank",
      prompt: "What punctuation ends 'def greet(name)'?",
      correctAnswer: ":",
      explanation: "Colons end def header lines.",
    },
    {
      id: "q9-19",
      levelId: 9,
      topic: "scope",
      type: "fill_blank",
      prompt: "What keyword allows modifying a global variable inside a function?",
      correctAnswer: "global",
      explanation: "global declares a global reference.",
    },
    {
      id: "q9-20",
      levelId: 9,
      topic: "arguments",
      type: "fill_blank",
      prompt: "Can a function have 0 parameters? (yes or no)",
      correctAnswer: "yes",
      explanation: "Functions can take zero parameters.",
    },

    // 21-28: Predict-the-output
    {
      id: "q9-21",
      levelId: 9,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'def add(a, b):\n    return a + b\nprint(add(3, 4))',
      correctAnswer: "7",
      explanation: "3 + 4 = 7.",
    },
    {
      id: "q9-22",
      levelId: 9,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'def shout(msg="HELLO"):\n    print(msg)\nshout()',
      correctAnswer: "HELLO",
      explanation: "Uses default argument HELLO.",
    },
    {
      id: "q9-23",
      levelId: 9,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'def cube(x):\n    return x ** 3\nprint(cube(2))',
      correctAnswer: "8",
      explanation: "2 ** 3 = 8.",
    },
    {
      id: "q9-24",
      levelId: 9,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'def say():\n    return "Yes"\n    return "No"\nprint(say())',
      correctAnswer: "Yes",
      explanation: "Function exits immediately on the first return statement.",
    },
    {
      id: "q9-25",
      levelId: 9,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'def mul(a, b=2):\n    return a * b\nprint(mul(5))',
      correctAnswer: "10",
      explanation: "5 * 2 = 10.",
    },
    {
      id: "q9-26",
      levelId: 9,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'def greet(name):\n    print(f"Hi {name}")\ngreet("Sam")',
      correctAnswer: "Hi Sam",
      explanation: "Prints Hi Sam.",
    },
    {
      id: "q9-27",
      levelId: 9,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'def check(x):\n    return x > 0\nprint(check(-5))',
      correctAnswer: "False",
      explanation: "-5 > 0 is False.",
    },
    {
      id: "q9-28",
      levelId: 9,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'def pair():\n    return 1, 2\nprint(pair())',
      correctAnswer: "(1, 2)",
      explanation: "Returns multiple values as a tuple (1, 2).",
    },

    // 29-34: Find-the-bug
    {
      id: "q9-29",
      levelId: 9,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the function definition keyword (use def):",
      starterCode: 'function add(a, b):\n    return a + b',
      correctAnswer: 'def add(a, b):\n    return a + b',
      explanation: "Python uses def, not function.",
    },
    {
      id: "q9-30",
      levelId: 9,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the missing colon at the end of the def line:",
      starterCode: 'def cheer()\n    print("Go!")',
      correctAnswer: 'def cheer():\n    print("Go!")',
      explanation: "def lines require a colon :.",
    },
    {
      id: "q9-31",
      levelId: 9,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the calling syntax (functions require parentheses to execute):",
      starterCode: 'def play():\n    print("Game")\nplay',
      correctAnswer: 'def play():\n    print("Game")\nplay()',
      explanation: "Call play with parentheses play().",
    },
    {
      id: "q9-32",
      levelId: 9,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the misspelled return keyword:",
      starterCode: 'def calc(x):\n    retrun x * 2',
      correctAnswer: 'def calc(x):\n    return x * 2',
      explanation: "The keyword is spelled return.",
    },
    {
      id: "q9-33",
      levelId: 9,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the indentation error inside the function:",
      starterCode: 'def test():\nprint("Working")',
      correctAnswer: 'def test():\n    print("Working")',
      explanation: "Indent statements inside functions.",
    },
    {
      id: "q9-34",
      levelId: 9,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the default argument order (default arguments must come at the end):",
      starterCode: 'def f(a=1, b):\n    return a + b',
      correctAnswer: 'def f(b, a=1):\n    return a + b',
      explanation: "Non-default arguments must precede default arguments.",
    },

    // 35-40: Write-the-code
    {
      id: "q9-35",
      levelId: 9,
      topic: "write_code",
      type: "write_code",
      prompt: "Define a function 'greet()' that prints 'Hello!'. Then call greet().",
      starterCode: '# Define and call greet():\n',
      correctAnswer: 'def greet():\n    print("Hello!")\ngreet()',
      explanation: "Prints Hello!.",
      testCases: [
        {
          expectedOutput: "Hello!",
          description: "Outputs Hello!",
        },
      ],
    },
    {
      id: "q9-36",
      levelId: 9,
      topic: "write_code",
      type: "write_code",
      prompt: "Define a function add(a, b) that returns a + b. Call and print add(10, 20).",
      starterCode: '# Define add and print result:\n',
      correctAnswer: 'def add(a, b):\n    return a + b\nprint(add(10, 20))',
      explanation: "Prints 30.",
      testCases: [
        {
          expectedOutput: "30",
          description: "Outputs 30",
        },
      ],
    },
    {
      id: "q9-37",
      levelId: 9,
      topic: "write_code",
      type: "write_code",
      prompt: "Define square(n) that returns n * n. Call and print square(5).",
      starterCode: '# Define square and print result:\n',
      correctAnswer: 'def square(n):\n    return n * n\nprint(square(5))',
      explanation: "Prints 25.",
      testCases: [
        {
          expectedOutput: "25",
          description: "Outputs 25",
        },
      ],
    },
    {
      id: "q9-38",
      levelId: 9,
      topic: "write_code",
      type: "write_code",
      prompt: "Define a function welcome(name='Player') that prints f'Welcome {name}'. Call welcome() without arguments.",
      starterCode: '# Define and call welcome():\n',
      correctAnswer: 'def welcome(name="Player"):\n    print(f"Welcome {name}")\nwelcome()',
      explanation: "Outputs Welcome Player.",
      testCases: [
        {
          expectedOutput: "Welcome Player",
          description: "Outputs Welcome Player",
        },
      ],
    },
    {
      id: "q9-39",
      levelId: 9,
      topic: "write_code",
      type: "write_code",
      prompt: "Define is_even(num) that returns True if num % 2 == 0, else False. Call and print is_even(8).",
      starterCode: '# Define is_even and test:\n',
      correctAnswer: 'def is_even(num):\n    return num % 2 == 0\nprint(is_even(8))',
      explanation: "Prints True.",
      testCases: [
        {
          expectedOutput: "True",
          description: "Outputs True",
        },
      ],
    },
    {
      id: "q9-40",
      levelId: 9,
      topic: "write_code",
      type: "write_code",
      prompt: "Define double_all(a, b) that returns a * 2 + b * 2. Call and print double_all(2, 3).",
      starterCode: '# Define double_all and print:\n',
      correctAnswer: 'def double_all(a, b):\n    return a * 2 + b * 2\nprint(double_all(2, 3))',
      explanation: "2*2 + 3*2 = 4 + 6 = 10.",
      testCases: [
        {
          expectedOutput: "10",
          description: "Outputs 10",
        },
      ],
    },
  ],
};
