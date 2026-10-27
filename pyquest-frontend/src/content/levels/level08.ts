import type { Level } from "../types";

export const level08: Level = {
  id: 8,
  title: "Dictionaries & Sets",
  slug: "dictionaries-and-sets",
  stage: "Intermediate",
  theme: "The Alien Pokédex 📖",
  mascotGreeting: "Welcome, Monster Trainer! In the Alien Pokédex, we don't look up creatures by numbers 0, 1, 2—we look them up by their unique names and stats!",
  description: "Learn key-value mapping with dictionaries, accessing and updating data, iterating keys/values, and using unique sets.",
  badge: {
    name: "Dict Champion",
    icon: "📖",
    color: "from-amber-500 to-orange-600",
    description: "Mastered dictionary lookups, key-value mappings, and sets!",
  },
  lessons: [
    {
      id: "8-1",
      title: "Labels and Secrets: Key-Value Thinking",
      estimatedMinutes: 4,
      conceptExplanation: `
### What is a Dictionary?
A **Dictionary** stores data as pairs of **Keys** and **Values**, wrapped in curly braces \`{ }\`:

\`\`\`python
pokemon = {
    "name": "Pikachu",
    "type": "Electric",
    "level": 25
}
\`\`\`
- The **Key** is the label (e.g. \`"name"\`).
- The **Value** is what's stored inside (e.g. \`"Pikachu"\`).
      `,
      relatableStory: "Like a real English dictionary: you look up a word (the Key) to find its definition (the Value)!",
      starterCode: 'hero = {"name": "Batman", "city": "Gotham"}\n# Print the hero dictionary\nprint(hero)\n',
      solutionCode: 'hero = {"name": "Batman", "city": "Gotham"}\nprint(hero)\n',
      hints: [
        "Curly braces { } define dictionaries.",
        "Keys and values are separated by colons :.",
        "Outputs {'name': 'Batman', 'city': 'Gotham'}.",
      ],
      testCases: [
        {
          expectedOutput: "{'name': 'Batman', 'city': 'Gotham'}",
          description: "Outputs hero dictionary",
        },
      ],
    },
    {
      id: "8-2",
      title: "Looking Up Powers: dict[key] & get()",
      estimatedMinutes: 4,
      conceptExplanation: `
### Fetching Values by Key
To look up a value, pass the key inside square brackets:
\`\`\`python
hero = {"name": "Spiderman", "suit": "Red/Blue"}
print(hero["name"])  # "Spiderman"
\`\`\`
**Pro Tip**: If a key might not exist, use \`.get()\` so your game never crashes!
\`\`\`python
print(hero.get("cape", "No Cape"))  # Returns "No Cape" without crashing!
\`\`\`
      `,
      relatableStory: "Typing a contact name into your smartphone to fetch their phone number instantly!",
      starterCode: 'pet = {"name": "Coco", "animal": "Dog"}\n# Print pet["name"]\nprint(pet["name"])\n',
      solutionCode: 'pet = {"name": "Coco", "animal": "Dog"}\nprint(pet["name"])\n',
      hints: [
        "pet['name'] looks up the value for key 'name'.",
        "Outputs Coco.",
      ],
      testCases: [
        {
          expectedOutput: "Coco",
          description: "Outputs Coco",
        },
      ],
    },
    {
      id: "8-3",
      title: "Leveling Up: Adding & Updating Stats",
      estimatedMinutes: 4,
      conceptExplanation: `
### Changing and Adding Data
Adding a new stat or updating an existing one uses assignment:

\`\`\`python
stats = {"hp": 100, "attack": 20}
# Update existing hp:
stats["hp"] = 120

# Add brand new stat:
stats["defense"] = 15

print(stats) # {'hp': 120, 'attack': 20, 'defense': 15}
\`\`\`
      `,
      relatableStory: "When your video game warrior drinks an energy potion, their HP goes up from 100 to 120!",
      starterCode: 'player = {"coins": 50}\n# Add 20 more coins so coins becomes 70\nplayer["coins"] = 70\nprint(player["coins"])\n',
      solutionCode: 'player = {"coins": 50}\nplayer["coins"] = 70\nprint(player["coins"])\n',
      hints: [
        "player['coins'] = 70 updates the value.",
        "Outputs 70.",
      ],
      testCases: [
        {
          expectedOutput: "70",
          description: "Outputs updated coins 70",
        },
      ],
    },
    {
      id: "8-4",
      title: "Iterating Over Pokédex: keys() & values()",
      estimatedMinutes: 5,
      conceptExplanation: `
### Looping Through Dictionaries
You can loop through all keys, values, or both:
- \`.keys()\`: gives all keys
- \`.values()\`: gives all values
- \`.items()\`: gives key-value pairs!

\`\`\`python
inventory = {"wood": 10, "stone": 5}
for item, count in inventory.items():
    print(f"{item}: {count}")
\`\`\`
      `,
      relatableStory: "Reading the ingredient list and quantities on the back of a cereal box!",
      starterCode: 'car = {"make": "Tesla", "model": "Model 3"}\n# Loop through keys and print each key\nfor k in car.keys():\n    print(k)\n',
      solutionCode: 'car = {"make": "Tesla", "model": "Model 3"}\nfor k in car.keys():\n    print(k)\n',
      hints: [
        "car.keys() gives 'make' and 'model'.",
        "Outputs make then model on separate lines.",
      ],
      testCases: [
        {
          expectedOutput: "make\nmodel",
          description: "Prints dictionary keys",
        },
      ],
    },
    {
      id: "8-5",
      title: "Unique Badge Collectors: Sets",
      estimatedMinutes: 5,
      conceptExplanation: `
### What is a Set?
A **Set** is an unordered collection that **NEVER allows duplicates**!
If you try to add the same item twice, the set simply ignores the duplicate:

\`\`\`python
badges = {"Boulder", "Cascade", "Boulder"}
print(badges)  # {'Boulder', 'Cascade'} (only unique items!)
\`\`\`
It is also great for removing duplicates from a list:
\`\`\`python
numbers = [1, 2, 2, 3, 3, 3]
unique_numbers = list(set(numbers))  # [1, 2, 3]!
\`\`\`
      `,
      relatableStory: "Collecting gym badges: having two Boulder Badges doesn't count as two, you only hold one unique badge!",
      starterCode: 'colors = set(["red", "blue", "red"])\n# Print length of unique colors\nprint(len(colors))\n',
      solutionCode: 'colors = set(["red", "blue", "red"])\nprint(len(colors))\n',
      hints: [
        "set() removes the duplicate 'red'.",
        "The unique colors are 'red' and 'blue' (length 2).",
        "Outputs 2.",
      ],
      testCases: [
        {
          expectedOutput: "2",
          description: "Outputs count of unique items 2",
        },
      ],
    },
  ],
  questionBank: [
    // 1-10: MCQ
    {
      id: "q8-01",
      levelId: 8,
      topic: "dictionaries",
      type: "mcq",
      prompt: "Which brackets are used to define a Python dictionary?",
      options: ["( )", "[ ]", "{ }", "< >"],
      correctAnswer: 2,
      explanation: "Curly braces { } define dictionaries.",
    },
    {
      id: "q8-02",
      levelId: 8,
      topic: "key_value",
      type: "mcq",
      prompt: "In {'name': 'Sonic', 'speed': 100}, what is 'name'?",
      options: ["The Value", "The Key", "The Index", "The Function"],
      correctAnswer: 1,
      explanation: "'name' is the Key.",
    },
    {
      id: "q8-03",
      levelId: 8,
      topic: "lookups",
      type: "mcq",
      prompt: "How do you look up the value for key 'age' in person = {'age': 12}?",
      options: ["person['age']", "person(age)", "person.age()", "person->age"],
      correctAnswer: 0,
      explanation: "person['age'] fetches the value 12.",
    },
    {
      id: "q8-04",
      levelId: 8,
      topic: "get_method",
      type: "mcq",
      prompt: "What is the benefit of dict.get('missing_key', default) over dict['missing_key']?",
      options: ["It runs faster", "It avoids a KeyError crash if the key doesn't exist", "It deletes the key", "It reverses the dict"],
      correctAnswer: 1,
      explanation: ".get() safely returns a default value without raising a KeyError.",
    },
    {
      id: "q8-05",
      levelId: 8,
      topic: "sets",
      type: "mcq",
      prompt: "What special property defines a Python Set?",
      options: ["It can only store numbers", "It never contains duplicate elements", "It is ordered in reverse", "It uses square brackets"],
      correctAnswer: 1,
      explanation: "Sets store unique elements and eliminate duplicates.",
    },
    {
      id: "q8-06",
      levelId: 8,
      topic: "keys_method",
      type: "mcq",
      prompt: "Which method retrieves all the keys in a dictionary?",
      options: [".all()", ".keys()", ".labels()", ".names()"],
      correctAnswer: 1,
      explanation: ".keys() returns a view of all keys.",
    },
    {
      id: "q8-07",
      levelId: 8,
      topic: "values_method",
      type: "mcq",
      prompt: "Which method retrieves all the values in a dictionary?",
      options: [".values()", ".data()", ".items()", ".get()"],
      correctAnswer: 0,
      explanation: ".values() returns all values.",
    },
    {
      id: "q8-08",
      levelId: 8,
      topic: "sets",
      type: "mcq",
      prompt: "What does set([1, 1, 2, 2, 3]) produce?",
      options: ["[1, 1, 2, 2, 3]", "{1, 2, 3}", "{1: 2, 3: 3}", "Error"],
      correctAnswer: 1,
      explanation: "Duplicates are removed: {1, 2, 3}.",
    },
    {
      id: "q8-09",
      levelId: 8,
      topic: "items_method",
      type: "mcq",
      prompt: "Which method returns (key, value) pairs as tuples for looping?",
      options: [".pairs()", ".items()", ".entries()", ".tuples()"],
      correctAnswer: 1,
      explanation: ".items() provides (key, value) pairs.",
    },
    {
      id: "q8-10",
      levelId: 8,
      topic: "dictionaries",
      type: "mcq",
      prompt: "Can dictionary keys be duplicates in the same dictionary?",
      options: ["Yes, duplicates are allowed", "No, keys must be unique", "Only if values are strings", "Only in Python 2"],
      correctAnswer: 1,
      explanation: "Dictionary keys must always be unique.",
    },

    // 11-20: Fill-in-the-blank
    {
      id: "q8-11",
      levelId: 8,
      topic: "methods",
      type: "fill_blank",
      prompt: "Fill in the safe lookup method: stats.____(\"hp\", 0)",
      correctAnswer: "get",
      explanation: ".get() safely retrieves a value.",
    },
    {
      id: "q8-12",
      levelId: 8,
      topic: "sets",
      type: "fill_blank",
      prompt: "What data type eliminates duplicates from collections?",
      correctAnswer: "set",
      explanation: "set eliminates duplicates.",
    },
    {
      id: "q8-13",
      levelId: 8,
      topic: "methods",
      type: "fill_blank",
      prompt: "Fill in method for dictionary keys: d.____()",
      correctAnswer: "keys",
      explanation: ".keys() returns the keys.",
    },
    {
      id: "q8-14",
      levelId: 8,
      topic: "methods",
      type: "fill_blank",
      prompt: "Fill in method for dictionary values: d.____()",
      correctAnswer: "values",
      explanation: ".values() returns the values.",
    },
    {
      id: "q8-15",
      levelId: 8,
      topic: "length",
      type: "fill_blank",
      prompt: "What function counts key-value pairs in a dict? ____(my_dict)",
      correctAnswer: "len",
      explanation: "len() counts pairs.",
    },
    {
      id: "q8-16",
      levelId: 8,
      topic: "sets",
      type: "fill_blank",
      prompt: "What is len(set([1, 1, 1, 1]))?",
      correctAnswer: "1",
      explanation: "The set has only 1 unique element: {1}.",
    },
    {
      id: "q8-17",
      levelId: 8,
      topic: "membership",
      type: "fill_blank",
      prompt: "Does 'key' in my_dict check keys or values?",
      correctAnswer: "keys",
      explanation: "The 'in' operator checks dictionary keys.",
    },
    {
      id: "q8-18",
      levelId: 8,
      topic: "syntax",
      type: "fill_blank",
      prompt: "What symbol separates a key from its value in a dictionary?",
      correctAnswer: ":",
      explanation: "Colons : separate key and value.",
    },
    {
      id: "q8-19",
      levelId: 8,
      topic: "syntax",
      type: "fill_blank",
      prompt: "What symbol separates different key-value pairs in a dictionary?",
      correctAnswer: ",",
      explanation: "Commas , separate pairs.",
    },
    {
      id: "q8-20",
      levelId: 8,
      topic: "methods",
      type: "fill_blank",
      prompt: "What method removes all pairs from a dictionary: d.____()",
      correctAnswer: "clear",
      explanation: ".clear() empties the dictionary.",
    },

    // 21-28: Predict-the-output
    {
      id: "q8-21",
      levelId: 8,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'd = {"a": 1, "b": 2}\nprint(d["b"])',
      correctAnswer: "2",
      explanation: "Key 'b' holds value 2.",
    },
    {
      id: "q8-22",
      levelId: 8,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'hero = {"hp": 50}\nhero["hp"] += 25\nprint(hero["hp"])',
      correctAnswer: "75",
      explanation: "50 + 25 = 75.",
    },
    {
      id: "q8-23",
      levelId: 8,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 's = set([2, 2, 4])\nprint(len(s))',
      correctAnswer: "2",
      explanation: "Unique elements are 2 and 4, length is 2.",
    },
    {
      id: "q8-24",
      levelId: 8,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'd = {"name": "Bot"}\nprint(d.get("score", 0))',
      correctAnswer: "0",
      explanation: "Returns fallback 0 because 'score' is missing.",
    },
    {
      id: "q8-25",
      levelId: 8,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'd = {"x": 10}\nprint("x" in d)',
      correctAnswer: "True",
      explanation: "'x' is in dictionary keys.",
    },
    {
      id: "q8-26",
      levelId: 8,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'd = {"a": 1, "b": 2}\nprint(len(d))',
      correctAnswer: "2",
      explanation: "2 key-value pairs.",
    },
    {
      id: "q8-27",
      levelId: 8,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'data = {"points": 100}\ndel data["points"]\nprint(len(data))',
      correctAnswer: "0",
      explanation: "Deleted the key, dictionary is now empty.",
    },
    {
      id: "q8-28",
      levelId: 8,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'v = {"k": "hello"}\nprint(v["k"].upper())',
      correctAnswer: "HELLO",
      explanation: "Transforms value to uppercase.",
    },

    // 29-34: Find-the-bug
    {
      id: "q8-29",
      levelId: 8,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the brackets for accessing key 'name':",
      starterCode: 'd = {"name": "Ash"}\nprint(d("name"))',
      correctAnswer: 'd = {"name": "Ash"}\nprint(d["name"])',
      explanation: "Key lookup uses square brackets d['name'].",
    },
    {
      id: "q8-30",
      levelId: 8,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the missing colon between key and value:",
      starterCode: 'hero = {"name" "Thor"}',
      correctAnswer: 'hero = {"name": "Thor"}',
      explanation: "Colons separate keys and values.",
    },
    {
      id: "q8-31",
      levelId: 8,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the set creation by passing an iterable to set():",
      starterCode: 's = set(1, 2, 3)',
      correctAnswer: 's = set([1, 2, 3])',
      explanation: "Pass a list to set(): set([1, 2, 3]).",
    },
    {
      id: "q8-32",
      levelId: 8,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the safe get lookup method call:",
      starterCode: 'd = {"score": 10}\nprint(d.gets("score"))',
      correctAnswer: 'd = {"score": 10}\nprint(d.get("score"))',
      explanation: "The method is .get(), not .gets().",
    },
    {
      id: "q8-33",
      levelId: 8,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the dictionary assignment on line 2:",
      starterCode: 'd = {}\nd["a"] == 10\nprint(d)',
      correctAnswer: 'd = {}\nd["a"] = 10\nprint(d)',
      explanation: "Use assignment operator = rather than equality check ==.",
    },
    {
      id: "q8-34",
      levelId: 8,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the curly brackets for dictionary definition:",
      starterCode: 'd = ["hp": 100]',
      correctAnswer: 'd = {"hp": 100}',
      explanation: "Dictionaries use curly braces { }.",
    },

    // 35-40: Write-the-code
    {
      id: "q8-35",
      levelId: 8,
      topic: "write_code",
      type: "write_code",
      prompt: "Create a dictionary called 'pet' with key 'name' set to 'Buddy'. Print pet['name'].",
      starterCode: '# Write code below:\n',
      correctAnswer: 'pet = {"name": "Buddy"}\nprint(pet["name"])',
      explanation: "Prints Buddy.",
      testCases: [
        {
          expectedOutput: "Buddy",
          description: "Outputs Buddy",
        },
      ],
    },
    {
      id: "q8-36",
      levelId: 8,
      topic: "write_code",
      type: "write_code",
      prompt: "Given d = {'gold': 10}, add 15 more gold so it equals 25 and print d['gold'].",
      starterCode: 'd = {"gold": 10}\n# Add 15 to gold and print:\n',
      correctAnswer: 'd = {"gold": 10}\nd["gold"] += 15\nprint(d["gold"])',
      explanation: "Prints 25.",
      testCases: [
        {
          expectedOutput: "25",
          description: "Outputs 25",
        },
      ],
    },
    {
      id: "q8-37",
      levelId: 8,
      topic: "write_code",
      type: "write_code",
      prompt: "Create a set from list [1, 2, 2, 3] and print its length using len().",
      starterCode: '# Create set and print length:\n',
      correctAnswer: 's = set([1, 2, 2, 3])\nprint(len(s))',
      explanation: "Prints 3.",
      testCases: [
        {
          expectedOutput: "3",
          description: "Outputs 3",
        },
      ],
    },
    {
      id: "q8-38",
      levelId: 8,
      topic: "write_code",
      type: "write_code",
      prompt: "Given hero = {'power': 'flying'}, use .get() to print key 'power'.",
      starterCode: 'hero = {"power": "flying"}\n# Use .get() and print:\n',
      correctAnswer: 'hero = {"power": "flying"}\nprint(hero.get("power"))',
      explanation: "Prints flying.",
      testCases: [
        {
          expectedOutput: "flying",
          description: "Outputs flying",
        },
      ],
    },
    {
      id: "q8-39",
      levelId: 8,
      topic: "write_code",
      type: "write_code",
      prompt: "Create d = {'a': 1, 'b': 2}. Print the keys using d.keys().",
      starterCode: 'd = {"a": 1, "b": 2}\n# Print keys list\n',
      correctAnswer: 'd = {"a": 1, "b": 2}\nfor k in d.keys():\n    print(k)',
      explanation: "Prints a then b.",
      testCases: [
        {
          expectedOutput: "a\nb",
          description: "Outputs keys a then b",
        },
      ],
    },
    {
      id: "q8-40",
      levelId: 8,
      topic: "write_code",
      type: "write_code",
      prompt: "Create dictionary stats = {'atk': 10}. Add key 'def' with value 5, and print stats['def'].",
      starterCode: 'stats = {"atk": 10}\n# Add def = 5 and print:\n',
      correctAnswer: 'stats = {"atk": 10}\nstats["def"] = 5\nprint(stats["def"])',
      explanation: "Prints 5.",
      testCases: [
        {
          expectedOutput: "5",
          description: "Outputs 5",
        },
      ],
    },
  ],
};
