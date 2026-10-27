import type { Level } from "../types";

export const level07: Level = {
  id: 7,
  title: "Lists & Tuples",
  slug: "lists-and-tuples",
  stage: "Intermediate",
  theme: "The Treasure Chest 💎",
  mascotGreeting: "Ahoy, adventurer! Welcome to the Treasure Vault. Time to pack your video game inventory backpack with weapons, potions, and shiny gems!",
  description: "Learn how to store multiple items in lists, add/remove items with append and pop, sort treasures, and use immutable tuples.",
  badge: {
    name: "List Pioneer",
    icon: "💎",
    color: "from-blue-500 to-indigo-600",
    description: "Mastered lists, list methods, and tuples!",
  },
  lessons: [
    {
      id: "7-1",
      title: "The Inventory Backpack: Lists",
      estimatedMinutes: 4,
      conceptExplanation: `
### What is a List?
Instead of creating 10 different variables for 10 items, you can bundle them all into a single **List** using square brackets \`[ ]\`:

\`\`\`python
inventory = ["sword", "shield", "potion"]
print(inventory[0])   # "sword"
print(inventory[1])   # "shield"
print(len(inventory)) # 3 items!
\`\`\`
Lists can hold numbers, strings, or even a mix of both!
      `,
      relatableStory: "Your Minecraft hotbar has 9 slots: slot 0 holds your pickaxe, slot 1 holds your torches!",
      starterCode: 'backpack = ["compass", "apple", "torch"]\n# Print the first item\nprint(backpack[0])\n',
      solutionCode: 'backpack = ["compass", "apple", "torch"]\nprint(backpack[0])\n',
      hints: [
        "Use square brackets [0] to access the first item.",
        "backpack[0] is 'compass'.",
        "print(backpack[0]) outputs compass.",
      ],
      testCases: [
        {
          expectedOutput: "compass",
          description: "Outputs compass from backpack",
        },
      ],
    },
    {
      id: "7-2",
      title: "Looting & Stashing: append()",
      estimatedMinutes: 4,
      conceptExplanation: `
### Adding New Items
When you find new loot in a dungeon, you add it to your backpack using **\`.append()\`**:

\`\`\`python
loot = ["gold", "ruby"]
loot.append("diamond")
print(loot)  # ['gold', 'ruby', 'diamond']
\`\`\`
\`.append()\` always puts the new treasure at the **very end** of the list.
      `,
      relatableStory: "Picking up coins in Super Mario: every new coin gets added to your coin stash!",
      starterCode: 'pets = ["dog", "cat"]\n# Add "parrot" to the list\npets.append("parrot")\nprint(pets)\n',
      solutionCode: 'pets = ["dog", "cat"]\npets.append("parrot")\nprint(pets)\n',
      hints: [
        "Use pets.append('parrot').",
        "Print pets to see all 3 pets.",
        "Outputs ['dog', 'cat', 'parrot'].",
      ],
      testCases: [
        {
          expectedOutput: "['dog', 'cat', 'parrot']",
          description: "Appends parrot and prints list",
        },
      ],
    },
    {
      id: "7-3",
      title: "Using Items: pop() & remove()",
      estimatedMinutes: 5,
      conceptExplanation: `
### Removing Items from a List
- **\`.pop()\`**: Removes and returns the **last item** (like taking something off the top of a stack).
- **\`.remove(item)\`**: Searches for and deletes a specific item by name.

\`\`\`python
spells = ["freeze", "fireball", "heal"]
last_spell = spells.pop()  # Removes 'heal'
print(last_spell)          # 'heal'
print(spells)              # ['freeze', 'fireball']
\`\`\`
      `,
      relatableStory: "When you drink a health potion in a battle, it disappears from your backpack!",
      starterCode: 'items = ["key", "map", "coin"]\n# Pop the last item\ntaken = items.pop()\nprint(taken)\n',
      solutionCode: 'items = ["key", "map", "coin"]\ntaken = items.pop()\nprint(taken)\n',
      hints: [
        "items.pop() removes and returns 'coin'.",
        "print(taken) displays coin.",
        "Outputs coin.",
      ],
      testCases: [
        {
          expectedOutput: "coin",
          description: "Pops and prints the last item coin",
        },
      ],
    },
    {
      id: "7-4",
      title: "Inspecting Your Stash: Looping Lists",
      estimatedMinutes: 4,
      conceptExplanation: `
### Visiting Every Item
Use a \`for\` loop to visit each item in your list one by one:

\`\`\`python
scores = [10, 20, 30]
for s in scores:
    print(f"Score: {s}")
\`\`\`
You can also sort them neatly:
\`\`\`python
scores.sort() # Orders them smallest to largest!
\`\`\`
      `,
      relatableStory: "Reading the high-score leaderboard at the arcade from top to bottom!",
      starterCode: 'fruits = ["Apple", "Mango"]\n# Loop and print each fruit\nfor f in fruits:\n    print(f)\n',
      solutionCode: 'fruits = ["Apple", "Mango"]\nfor f in fruits:\n    print(f)\n',
      hints: [
        "for f in fruits: loops over the list.",
        "print(f) prints each fruit on a new line.",
        "Outputs Apple then Mango.",
      ],
      testCases: [
        {
          expectedOutput: "Apple\nMango",
          description: "Prints each fruit line by line",
        },
      ],
    },
    {
      id: "7-5",
      title: "Locked Jewels: Tuples ()",
      estimatedMinutes: 4,
      conceptExplanation: `
### What is a Tuple?
A **Tuple** looks like a list, but uses round parentheses \`( )\` instead of square brackets:

\`\`\`python
screen_size = (1920, 1080)
gps_coordinates = (28.6139, 77.2090)
print(screen_size[0])  # 1920
\`\`\`
**The Big Difference**: Tuples are **Immutable** (frozen in stone!). Once created, you **cannot** add, remove, or change items. Great for coordinates, screen sizes, and RGB colors!
      `,
      relatableStory: "Like engraving your birth date on a metal plaque: once stamped, it can never be changed!",
      starterCode: 'rgb_color = (255, 0, 0)\n# Print the red component (index 0)\nprint(rgb_color[0])\n',
      solutionCode: 'rgb_color = (255, 0, 0)\nprint(rgb_color[0])\n',
      hints: [
        "Access tuple items with square brackets [0].",
        "rgb_color[0] is 255.",
        "Outputs 255.",
      ],
      testCases: [
        {
          expectedOutput: "255",
          description: "Outputs 255 from tuple",
        },
      ],
    },
  ],
  questionBank: [
    // 1-10: MCQ
    {
      id: "q7-01",
      levelId: 7,
      topic: "lists",
      type: "mcq",
      prompt: "Which brackets are used to create a Python list?",
      options: ["( )", "{ }", "[ ]", "< >"],
      correctAnswer: 2,
      explanation: "Square brackets [ ] are used to define lists.",
    },
    {
      id: "q7-02",
      levelId: 7,
      topic: "indexing",
      type: "mcq",
      prompt: "What is nums[1] if nums = [10, 20, 30]?",
      options: ["10", "20", "30", "1"],
      correctAnswer: 1,
      explanation: "Index 0 is 10, index 1 is 20.",
    },
    {
      id: "q7-03",
      levelId: 7,
      topic: "append",
      type: "mcq",
      prompt: "Where does .append() add a new item to a list?",
      options: ["At the beginning", "At the very end", "At a random position", "In the middle"],
      correctAnswer: 1,
      explanation: "append() adds items to the end of the list.",
    },
    {
      id: "q7-04",
      levelId: 7,
      topic: "pop",
      type: "mcq",
      prompt: "What does list.pop() do when called without arguments?",
      options: ["Removes the first item", "Removes and returns the last item", "Clears the entire list", "Duplicates the list"],
      correctAnswer: 1,
      explanation: "pop() removes and returns the last item.",
    },
    {
      id: "q7-05",
      levelId: 7,
      topic: "tuples",
      type: "mcq",
      prompt: "What is the primary difference between a list and a tuple?",
      options: ["Tuples cannot be changed (immutable)", "Lists can only hold numbers", "Tuples are faster for math only", "Lists use round brackets"],
      correctAnswer: 0,
      explanation: "Tuples are immutable; their contents cannot be altered once created.",
    },
    {
      id: "q7-06",
      levelId: 7,
      topic: "tuples",
      type: "mcq",
      prompt: "Which brackets define a tuple?",
      options: ["[ ]", "( )", "{ }", "| |"],
      correctAnswer: 1,
      explanation: "Round parentheses ( ) define tuples.",
    },
    {
      id: "q7-07",
      levelId: 7,
      topic: "len",
      type: "mcq",
      prompt: "What does len([1, 2, 3, 4, 5]) return?",
      options: ["4", "5", "15", "6"],
      correctAnswer: 1,
      explanation: "There are 5 elements in the list.",
    },
    {
      id: "q7-08",
      levelId: 7,
      topic: "membership",
      type: "mcq",
      prompt: "What does ('gold' in ['silver', 'gold', 'bronze']) evaluate to?",
      options: ["True", "False", "gold", "1"],
      correctAnswer: 0,
      explanation: "'gold' is an element in the list, so True.",
    },
    {
      id: "q7-09",
      levelId: 7,
      topic: "sort",
      type: "mcq",
      prompt: "What does nums.sort() do to nums = [3, 1, 2]?",
      options: ["Reverses it", "Sorts in ascending order [1, 2, 3]", "Deletes all elements", "Shuffles randomly"],
      correctAnswer: 1,
      explanation: "sort() sorts elements in ascending order in-place.",
    },
    {
      id: "q7-10",
      levelId: 7,
      topic: "negative_indexing",
      type: "mcq",
      prompt: "What is items[-1] for items = ['A', 'B', 'C']?",
      options: ["'A'", "'B'", "'C'", "None"],
      correctAnswer: 2,
      explanation: "Index -1 accesses the last item ('C').",
    },

    // 11-20: Fill-in-the-blank
    {
      id: "q7-11",
      levelId: 7,
      topic: "append",
      type: "fill_blank",
      prompt: "Fill in the method to add an item to a list: items.____(\"coin\")",
      correctAnswer: "append",
      explanation: ".append() adds to a list.",
    },
    {
      id: "q7-12",
      levelId: 7,
      topic: "pop",
      type: "fill_blank",
      prompt: "Fill in the method to remove the last item: items.____()",
      correctAnswer: "pop",
      explanation: ".pop() removes the last element.",
    },
    {
      id: "q7-13",
      levelId: 7,
      topic: "length",
      type: "fill_blank",
      prompt: "What function counts the number of elements in a list? ____(my_list)",
      correctAnswer: "len",
      explanation: "len() returns the length.",
    },
    {
      id: "q7-14",
      levelId: 7,
      topic: "indexing",
      type: "fill_blank",
      prompt: "What index refers to the first item in any list?",
      correctAnswer: "0",
      explanation: "Index 0 is the first item.",
    },
    {
      id: "q7-15",
      levelId: 7,
      topic: "methods",
      type: "fill_blank",
      prompt: "What method sorts a list: my_list.____()",
      correctAnswer: "sort",
      explanation: ".sort() sorts the list.",
    },
    {
      id: "q7-16",
      levelId: 7,
      topic: "math",
      type: "fill_blank",
      prompt: "What function calculates the sum of numbers in a list? ____([1, 2, 3])",
      correctAnswer: "sum",
      explanation: "sum() calculates the total.",
    },
    {
      id: "q7-17",
      levelId: 7,
      topic: "math",
      type: "fill_blank",
      prompt: "What function finds the biggest number in a list? ____([4, 9, 2])",
      correctAnswer: "max",
      explanation: "max() returns the maximum.",
    },
    {
      id: "q7-18",
      levelId: 7,
      topic: "math",
      type: "fill_blank",
      prompt: "What function finds the smallest number in a list? ____([4, 9, 2])",
      correctAnswer: "min",
      explanation: "min() returns the minimum.",
    },
    {
      id: "q7-19",
      levelId: 7,
      topic: "tuples",
      type: "fill_blank",
      prompt: "Can you change elements of a tuple after creation? (yes or no)",
      correctAnswer: "no",
      explanation: "Tuples are immutable.",
    },
    {
      id: "q7-20",
      levelId: 7,
      topic: "lists",
      type: "fill_blank",
      prompt: "Can a list hold items of different data types? (yes or no)",
      correctAnswer: "yes",
      explanation: "Python lists can hold mixed data types.",
    },

    // 21-28: Predict-the-output
    {
      id: "q7-21",
      levelId: 7,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'items = [1, 2]\nitems.append(3)\nprint(items)',
      correctAnswer: "[1, 2, 3]",
      explanation: "Appends 3 to the list.",
    },
    {
      id: "q7-22",
      levelId: 7,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'nums = [10, 20, 30]\nprint(nums[1])',
      correctAnswer: "20",
      explanation: "Index 1 is 20.",
    },
    {
      id: "q7-23",
      levelId: 7,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'colors = ["red", "blue"]\nprint(len(colors))',
      correctAnswer: "2",
      explanation: "Length is 2.",
    },
    {
      id: "q7-24",
      levelId: 7,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'lst = ["a", "b", "c"]\nprint(lst.pop())',
      correctAnswer: "c",
      explanation: "pop() returns the removed item 'c'.",
    },
    {
      id: "q7-25",
      levelId: 7,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'pair = (100, 200)\nprint(pair[0])',
      correctAnswer: "100",
      explanation: "Index 0 of tuple is 100.",
    },
    {
      id: "q7-26",
      levelId: 7,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'vals = [5, 10]\nprint(sum(vals))',
      correctAnswer: "15",
      explanation: "5 + 10 = 15.",
    },
    {
      id: "q7-27",
      levelId: 7,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'items = [3, 1, 2]\nitems.sort()\nprint(items)',
      correctAnswer: "[1, 2, 3]",
      explanation: "Sorted list is [1, 2, 3].",
    },
    {
      id: "q7-28",
      levelId: 7,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'a = [1]\nb = [2]\nprint(a + b)',
      correctAnswer: "[1, 2]",
      explanation: "Concatenates lists to [1, 2].",
    },

    // 29-34: Find-the-bug
    {
      id: "q7-29",
      levelId: 7,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the brackets for accessing list index (use square brackets):",
      starterCode: 'lst = ["apple", "banana"]\nprint(lst(0))',
      correctAnswer: 'lst = ["apple", "banana"]\nprint(lst[0])',
      explanation: "Indexing uses square brackets: lst[0].",
    },
    {
      id: "q7-30",
      levelId: 7,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the method name to add an element:",
      starterCode: 'loot = [1, 2]\nloot.add(3)',
      correctAnswer: 'loot = [1, 2]\nloot.append(3)',
      explanation: "Lists use .append() to add elements.",
    },
    {
      id: "q7-31",
      levelId: 7,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the out-of-range index for a list of 2 elements:",
      starterCode: 'items = ["sword", "shield"]\nprint(items[2])',
      correctAnswer: 'items = ["sword", "shield"]\nprint(items[1])',
      explanation: "Valid indexes are 0 and 1.",
    },
    {
      id: "q7-32",
      levelId: 7,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the missing comma separating list items:",
      starterCode: 'nums = [10 20 30]\nprint(nums)',
      correctAnswer: 'nums = [10, 20, 30]\nprint(nums)',
      explanation: "List items must be separated with commas.",
    },
    {
      id: "q7-33",
      levelId: 7,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the tuple assignment error (tuples are immutable):",
      starterCode: 't = (1, 2)\nt[0] = 5\nprint(t)',
      correctAnswer: 't = [1, 2]\nt[0] = 5\nprint(t)',
      explanation: "Use a list if you want to modify elements.",
    },
    {
      id: "q7-34",
      levelId: 7,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the misspelled method name 'poped':",
      starterCode: 'nums = [1, 2]\nnums.poped()',
      correctAnswer: 'nums = [1, 2]\nnums.pop()',
      explanation: "The method is .pop().",
    },

    // 35-40: Write-the-code
    {
      id: "q7-35",
      levelId: 7,
      topic: "write_code",
      type: "write_code",
      prompt: "Create a list called 'hero' with ['Thor', 'Hulk']. Append 'Ironman' and print the list.",
      starterCode: '# Write code below:\n',
      correctAnswer: "hero = ['Thor', 'Hulk']\nhero.append('Ironman')\nprint(hero)",
      explanation: "Prints ['Thor', 'Hulk', 'Ironman'].",
      testCases: [
        {
          expectedOutput: "['Thor', 'Hulk', 'Ironman']",
          description: "Outputs updated list",
        },
      ],
    },
    {
      id: "q7-36",
      levelId: 7,
      topic: "write_code",
      type: "write_code",
      prompt: "Write code: nums = [10, 20, 30]. Print the sum of the list using sum().",
      starterCode: 'nums = [10, 20, 30]\n# Print sum:\n',
      correctAnswer: 'nums = [10, 20, 30]\nprint(sum(nums))',
      explanation: "Prints 60.",
      testCases: [
        {
          expectedOutput: "60",
          description: "Outputs 60",
        },
      ],
    },
    {
      id: "q7-37",
      levelId: 7,
      topic: "write_code",
      type: "write_code",
      prompt: "Create a list scores = [50, 90, 75]. Print the highest score using max().",
      starterCode: 'scores = [50, 90, 75]\n# Print max:\n',
      correctAnswer: 'scores = [50, 90, 75]\nprint(max(scores))',
      explanation: "Prints 90.",
      testCases: [
        {
          expectedOutput: "90",
          description: "Outputs 90",
        },
      ],
    },
    {
      id: "q7-38",
      levelId: 7,
      topic: "write_code",
      type: "write_code",
      prompt: "Create a tuple point = (5, 12). Print the first element (index 0).",
      starterCode: '# Create tuple and print index 0:\n',
      correctAnswer: 'point = (5, 12)\nprint(point[0])',
      explanation: "Prints 5.",
      testCases: [
        {
          expectedOutput: "5",
          description: "Outputs 5",
        },
      ],
    },
    {
      id: "q7-39",
      levelId: 7,
      topic: "write_code",
      type: "write_code",
      prompt: "Write code: colors = ['blue', 'red']. Loop through colors and print each one.",
      starterCode: 'colors = ["blue", "red"]\n# Loop and print:\n',
      correctAnswer: 'colors = ["blue", "red"]\nfor c in colors:\n    print(c)',
      explanation: "Prints blue then red.",
      testCases: [
        {
          expectedOutput: "blue\nred",
          description: "Outputs blue then red",
        },
      ],
    },
    {
      id: "q7-40",
      levelId: 7,
      topic: "write_code",
      type: "write_code",
      prompt: "Create list vals = [4, 2, 9]. Sort it using .sort() and print it.",
      starterCode: 'vals = [4, 2, 9]\n# Sort and print:\n',
      correctAnswer: 'vals = [4, 2, 9]\nvals.sort()\nprint(vals)',
      explanation: "Prints [2, 4, 9].",
      testCases: [
        {
          expectedOutput: "[2, 4, 9]",
          description: "Outputs [2, 4, 9]",
        },
      ],
    },
  ],
};
