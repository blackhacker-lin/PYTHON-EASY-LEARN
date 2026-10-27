import type { Level } from "../types";

export const level06: Level = {
  id: 6,
  title: "Strings & Secret Codes",
  slug: "strings-and-secret-codes",
  stage: "Intermediate",
  theme: "Secret Code Agent 🕵️",
  mascotGreeting: "Agent Py reporting! Ready to decode secret spy ciphers, slice words with ninja precision, and transform text?",
  description: "Learn string indexing, slicing, methods like upper/lower/replace, calculating length, and reversing strings.",
  badge: {
    name: "Text Detective",
    icon: "🕵️",
    color: "from-cyan-400 to-blue-600",
    description: "Mastered string indexing, slicing, methods, and ciphers!",
  },
  lessons: [
    {
      id: "6-1",
      title: "Letter Pickpocket: Indexing",
      estimatedMinutes: 4,
      conceptExplanation: `
### Python Counts From Zero!
Every character in a string has an address called an **Index**.
In Python, counting **always begins at 0**:

\`\`\`python
code = "MAGIC"
# Index: 0 -> 'M'
# Index: 1 -> 'A'
# Index: 2 -> 'G'
# Index: 3 -> 'I'
# Index: 4 -> 'C'

print(code[0])   # 'M'
print(code[2])   # 'G'
\`\`\`
To grab the last letter, you can even use **negative indexing**: \`code[-1]\` gives \`'C'\`!
      `,
      relatableStory: "Think of apartment building floors: the Ground Floor is Floor 0! Then Floor 1, Floor 2...",
      starterCode: 'word = "PYTHON"\n# Grab the first letter and print it\nfirst_letter = word[0]\nprint(first_letter)\n',
      solutionCode: 'word = "PYTHON"\nfirst_letter = word[0]\nprint(first_letter)\n',
      hints: [
        "word[0] extracts the very first character 'P'.",
        "print(first_letter) outputs P.",
      ],
      testCases: [
        {
          expectedOutput: "P",
          description: "Outputs P from PYTHON",
        },
      ],
    },
    {
      id: "6-2",
      title: "The Ninja Slicer: Slicing",
      estimatedMinutes: 4,
      conceptExplanation: `
### Chopping A Piece of Text
What if you want a chunk of a word (a slice)?
Use \`[start:stop]\`:

\`\`\`python
mission = "SUPERHERO"
print(mission[0:5])   # "SUPER" (stops before index 5!)
print(mission[5:9])   # "HERO"
\`\`\`
If you leave out the start number, Python starts at 0: \`mission[:5]\` is also \`"SUPER"\`!
      `,
      relatableStory: "Like slicing a delicious pizza: you don't take individual crumbs, you take a whole juicy slice!",
      starterCode: 'hero = "SPIDERMAN"\n# Slice "SPIDER" (indexes 0 to 6)\nprint(hero[0:6])\n',
      solutionCode: 'hero = "SPIDERMAN"\nprint(hero[0:6])\n',
      hints: [
        "hero[0:6] takes characters from index 0 up to (not including) 6.",
        "That extracts 'SPIDER'.",
      ],
      testCases: [
        {
          expectedOutput: "SPIDER",
          description: "Slices SPIDER from SPIDERMAN",
        },
      ],
    },
    {
      id: "6-3",
      title: "Shouting & Whispering: upper() & lower()",
      estimatedMinutes: 4,
      conceptExplanation: `
### String Methods
Strings come with built-in superpowers called **methods**:
- \`.upper()\`: Turns everything to **UPPERCASE**
- \`.lower()\`: Turns everything to **lowercase**

\`\`\`python
agent = "james bond"
print(agent.upper())   # "JAMES BOND"
print(agent.title())   # "James Bond"
\`\`\`
Notice the dot \`.\` right after the string variable, followed by parentheses \`()\`!
      `,
      relatableStory: "Like turning the volume knob up to 10 for a battle cry, or whispering quietly in the library!",
      starterCode: 'code = "secret"\n# Make it shout in uppercase!\nprint(code.upper())\n',
      solutionCode: 'code = "secret"\nprint(code.upper())\n',
      hints: [
        "Use .upper() on the variable code.",
        "Outputs SECRET.",
      ],
      testCases: [
        {
          expectedOutput: "SECRET",
          description: "Converts secret to SECRET",
        },
      ],
    },
    {
      id: "6-4",
      title: "Word Swapper & Detective: replace() & len()",
      estimatedMinutes: 5,
      conceptExplanation: `
### Finding Length & Swapping Words
1. **\`len(text)\`**: Measures how many characters are in a string (including spaces!):
   \`\`\`python
   print(len("Hello!"))  # 6
   \`\`\`
2. **\`text.replace(old, new)\`**: Swaps words seamlessly:
   \`\`\`python
   msg = "I love dogs"
   new_msg = msg.replace("dogs", "robots")
   print(new_msg)  # "I love robots"
   \`\`\`
      `,
      relatableStory: "Like finding and replacing words in a spy dossier before the villain reads it!",
      starterCode: 'msg = "Bad Agent"\n# Replace "Bad" with "Top"\nprint(msg.replace("Bad", "Top"))\n',
      solutionCode: 'msg = "Bad Agent"\nprint(msg.replace("Bad", "Top"))\n',
      hints: [
        "msg.replace('Bad', 'Top') replaces Bad with Top.",
        "Outputs Top Agent.",
      ],
      testCases: [
        {
          expectedOutput: "Top Agent",
          description: "Outputs Top Agent",
        },
      ],
    },
    {
      id: "6-5",
      title: "Secret Cipher: Reversing Strings",
      estimatedMinutes: 5,
      conceptExplanation: `
### Reversing with Step \`[::-1]\`
In Python slicing, a third number controls the step.
A step of \`-1\` steps backward from end to start:
\`\`\`python
secret = "NOHTYP"
decoded = secret[::-1]
print(decoded)  # "PYTHON"!
\`\`\`
This is also how you check for a **Palindrome** (words that read the same backwards, like "RACECAR")!
\`\`\`python
word = "RACECAR"
print(word == word[::-1])  # True!
\`\`\`
      `,
      relatableStory: "Like reading secret messages in a mirror: backward letters suddenly turn into clear words!",
      starterCode: 'scrambled = "EDOC"\n# Reverse it to read CODE\nprint(scrambled[::-1])\n',
      solutionCode: 'scrambled = "EDOC"\nprint(scrambled[::-1])\n',
      hints: [
        "Use [::-1] on scrambled.",
        "Prints CODE.",
      ],
      testCases: [
        {
          expectedOutput: "CODE",
          description: "Reverses EDOC into CODE",
        },
      ],
    },
  ],
  questionBank: [
    // 1-10: MCQ
    {
      id: "q6-01",
      levelId: 6,
      topic: "indexing",
      type: "mcq",
      prompt: "What is the index of the first character in any Python string?",
      options: ["1", "0", "-1", "none"],
      correctAnswer: 1,
      explanation: "Python uses 0-based indexing.",
    },
    {
      id: "q6-02",
      levelId: 6,
      topic: "negative_indexing",
      type: "mcq",
      prompt: "What index retrieves the very last character of a string?",
      options: ["0", "last", "-1", "end"],
      correctAnswer: 2,
      explanation: "Index -1 accesses the last character.",
    },
    {
      id: "q6-03",
      levelId: 6,
      topic: "slicing",
      type: "mcq",
      prompt: "What does 'PYTHON'[0:2] produce?",
      options: ["'PYT'", "'PY'", "'P'", "'PYTHON'"],
      correctAnswer: 1,
      explanation: "0:2 takes index 0 and 1, stopping before 2: 'PY'.",
    },
    {
      id: "q6-04",
      levelId: 6,
      topic: "length",
      type: "mcq",
      prompt: "Which function calculates the number of characters in a string?",
      options: ["count()", "size()", "len()", "length()"],
      correctAnswer: 2,
      explanation: "len() returns the length of a string.",
    },
    {
      id: "q6-05",
      levelId: 6,
      topic: "methods",
      type: "mcq",
      prompt: "What does 'cat'.upper() return?",
      options: ["'CAT'", "'Cat'", "'cAT'", "Error"],
      correctAnswer: 0,
      explanation: ".upper() converts characters to uppercase: 'CAT'.",
    },
    {
      id: "q6-06",
      levelId: 6,
      topic: "methods",
      type: "mcq",
      prompt: "What does 'HELLO'.lower() return?",
      options: ["'HELLO'", "'hello'", "'Hello'", "None"],
      correctAnswer: 1,
      explanation: ".lower() converts characters to lowercase: 'hello'.",
    },
    {
      id: "q6-07",
      levelId: 6,
      topic: "replace",
      type: "mcq",
      prompt: "What does 'apple'.replace('p', 'b') return?",
      options: ["'abble'", "'apble'", "'bpble'", "'apple'"],
      correctAnswer: 0,
      explanation: "Replaces both 'p's with 'b's: 'abble'.",
    },
    {
      id: "q6-08",
      levelId: 6,
      topic: "reversing",
      type: "mcq",
      prompt: "Which slice reverses a string completely in Python?",
      options: ["[::-1]", "[reverse]", "[-1:0]", "[1:end]"],
      correctAnswer: 0,
      explanation: "[::-1] steps backwards to reverse a string.",
    },
    {
      id: "q6-09",
      levelId: 6,
      topic: "immutability",
      type: "mcq",
      prompt: "Can you change a single letter of a string in-place like s[0] = 'X'?",
      options: ["Yes, anytime", "No, strings are immutable", "Only in Python 3", "Only if it is uppercase"],
      correctAnswer: 1,
      explanation: "Python strings are immutable; you cannot change individual characters in-place.",
    },
    {
      id: "q6-10",
      levelId: 6,
      topic: "methods",
      type: "mcq",
      prompt: "What does 'banana'.count('a') return?",
      options: ["2", "3", "6", "1"],
      correctAnswer: 1,
      explanation: "'banana' contains 3 letter 'a's.",
    },

    // 11-20: Fill-in-the-blank
    {
      id: "q6-11",
      levelId: 6,
      topic: "length",
      type: "fill_blank",
      prompt: "Fill in the function name to get string length: ____(\"Code\")",
      correctAnswer: "len",
      explanation: "len() gives length.",
    },
    {
      id: "q6-12",
      levelId: 6,
      topic: "length",
      type: "fill_blank",
      prompt: "What is len(\"Py Quest\") including the space?",
      correctAnswer: "8",
      explanation: "'Py Quest' has 8 characters.",
    },
    {
      id: "q6-13",
      levelId: 6,
      topic: "indexing",
      type: "fill_blank",
      prompt: "What letter is at index 1 of \"ROBOT\"?",
      correctAnswer: "O",
      explanation: "Index 0 is R, index 1 is O.",
    },
    {
      id: "q6-14",
      levelId: 6,
      topic: "indexing",
      type: "fill_blank",
      prompt: "What is the negative index for the last character in any string?",
      correctAnswer: "-1",
      explanation: "-1 represents the last character.",
    },
    {
      id: "q6-15",
      levelId: 6,
      topic: "methods",
      type: "fill_blank",
      prompt: "Fill in method name to convert to all caps: text.____()",
      correctAnswer: "upper",
      explanation: ".upper() converts to uppercase.",
    },
    {
      id: "q6-16",
      levelId: 6,
      topic: "methods",
      type: "fill_blank",
      prompt: "Fill in method name to convert to all lowercase: text.____()",
      correctAnswer: "lower",
      explanation: ".lower() converts to lowercase.",
    },
    {
      id: "q6-17",
      levelId: 6,
      topic: "reversing",
      type: "fill_blank",
      prompt: "What step value in s[::____] reverses the string?",
      correctAnswer: "-1",
      explanation: "-1 reverses the string.",
    },
    {
      id: "q6-18",
      levelId: 6,
      topic: "methods",
      type: "fill_blank",
      prompt: "Fill in method name: text.____(\"old\", \"new\")",
      correctAnswer: "replace",
      explanation: ".replace() swaps substrings.",
    },
    {
      id: "q6-19",
      levelId: 6,
      topic: "membership",
      type: "fill_blank",
      prompt: "What keyword checks if a substring exists: 'cat' ____ 'scatter'?",
      correctAnswer: "in",
      explanation: "'in' checks membership.",
    },
    {
      id: "q6-20",
      levelId: 6,
      topic: "indexing",
      type: "fill_blank",
      prompt: "What does 'HELLO'[0] output?",
      correctAnswer: "H",
      explanation: "H is the first character.",
    },

    // 21-28: Predict-the-output
    {
      id: "q6-21",
      levelId: 6,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 's = "GAME"\nprint(s[0] + s[-1])',
      correctAnswer: "GE",
      explanation: "s[0] is 'G', s[-1] is 'E', combining to 'GE'.",
    },
    {
      id: "q6-22",
      levelId: 6,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'word = "Rocket"\nprint(word[:4])',
      correctAnswer: "Rock",
      explanation: "word[:4] extracts indexes 0, 1, 2, 3: 'Rock'.",
    },
    {
      id: "q6-23",
      levelId: 6,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'msg = "hello"\nprint(msg.upper())',
      correctAnswer: "HELLO",
      explanation: "Converts to uppercase.",
    },
    {
      id: "q6-24",
      levelId: 6,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'rev = "STAR"[::-1]\nprint(rev)',
      correctAnswer: "RATS",
      explanation: "'STAR' reversed is 'RATS'.",
    },
    {
      id: "q6-25",
      levelId: 6,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'text = "ha ha ha"\nprint(text.count("ha"))',
      correctAnswer: "3",
      explanation: "'ha' appears 3 times.",
    },
    {
      id: "q6-26",
      levelId: 6,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'print(len("12345"))',
      correctAnswer: "5",
      explanation: "Length is 5.",
    },
    {
      id: "q6-27",
      levelId: 6,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'print("py" in "python")',
      correctAnswer: "True",
      explanation: "'py' is a substring of 'python'.",
    },
    {
      id: "q6-28",
      levelId: 6,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 's = "Ice"\nprint(s.replace("I", "A"))',
      correctAnswer: "Ace",
      explanation: "'Ice' becomes 'Ace'.",
    },

    // 29-34: Find-the-bug
    {
      id: "q6-29",
      levelId: 6,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the brackets in string indexing (strings use square brackets [ ]):",
      starterCode: 's = "Code"\nprint(s(0))',
      correctAnswer: 's = "Code"\nprint(s[0])',
      explanation: "Indexing uses square brackets s[0].",
    },
    {
      id: "q6-30",
      levelId: 6,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the missing parentheses on the method call:",
      starterCode: 'name = "aarav"\nprint(name.upper)',
      correctAnswer: 'name = "aarav"\nprint(name.upper())',
      explanation: "Methods require parentheses to be called: .upper().",
    },
    {
      id: "q6-31",
      levelId: 6,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the out of bounds index error for a 3-letter word:",
      starterCode: 'word = "CAT"\nprint(word[3])',
      correctAnswer: 'word = "CAT"\nprint(word[2])',
      explanation: "Valid indexes for 'CAT' are 0, 1, 2. Index 3 is out of range.",
    },
    {
      id: "q6-32",
      levelId: 6,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the incorrect function name for string length:",
      starterCode: 'print(length("Hello"))',
      correctAnswer: 'print(len("Hello"))',
      explanation: "In Python, the function is len(), not length().",
    },
    {
      id: "q6-33",
      levelId: 6,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the slice syntax for reversing a string:",
      starterCode: 's = "TEST"\nprint(s[::1-])',
      correctAnswer: 's = "TEST"\nprint(s[::-1])',
      explanation: "The reverse step is -1, written [::-1].",
    },
    {
      id: "q6-34",
      levelId: 6,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the replace method call arguments:",
      starterCode: 's = "cat"\nprint(s.replace("c"))',
      correctAnswer: 's = "cat"\nprint(s.replace("c", "b"))',
      explanation: "replace() takes two arguments: old and new.",
    },

    // 35-40: Write-the-code
    {
      id: "q6-35",
      levelId: 6,
      topic: "write_code",
      type: "write_code",
      prompt: "Write code: word = 'MAGIC'. Print the first character using indexing [0].",
      starterCode: 'word = "MAGIC"\n# Print first character:\n',
      correctAnswer: 'word = "MAGIC"\nprint(word[0])',
      explanation: "Prints M.",
      testCases: [
        {
          expectedOutput: "M",
          description: "Outputs M",
        },
      ],
    },
    {
      id: "q6-36",
      levelId: 6,
      topic: "write_code",
      type: "write_code",
      prompt: "Write code: hero = 'SUPERMAN'. Slice and print the first 5 letters ('SUPER').",
      starterCode: 'hero = "SUPERMAN"\n# Slice first 5:\n',
      correctAnswer: 'hero = "SUPERMAN"\nprint(hero[0:5])',
      explanation: "Prints SUPER.",
      testCases: [
        {
          expectedOutput: "SUPER",
          description: "Outputs SUPER",
        },
      ],
    },
    {
      id: "q6-37",
      levelId: 6,
      topic: "write_code",
      type: "write_code",
      prompt: "Write code: name = 'python'. Print it in uppercase using .upper().",
      starterCode: 'name = "python"\n# Print uppercase:\n',
      correctAnswer: 'name = "python"\nprint(name.upper())',
      explanation: "Prints PYTHON.",
      testCases: [
        {
          expectedOutput: "PYTHON",
          description: "Outputs PYTHON",
        },
      ],
    },
    {
      id: "q6-38",
      levelId: 6,
      topic: "write_code",
      type: "write_code",
      prompt: "Write code: msg = 'NOHTYP'. Reverse it using [::-1] and print it.",
      starterCode: 'msg = "NOHTYP"\n# Reverse and print:\n',
      correctAnswer: 'msg = "NOHTYP"\nprint(msg[::-1])',
      explanation: "Prints PYTHON.",
      testCases: [
        {
          expectedOutput: "PYTHON",
          description: "Outputs PYTHON",
        },
      ],
    },
    {
      id: "q6-39",
      levelId: 6,
      topic: "write_code",
      type: "write_code",
      prompt: "Write code: Calculate and print the length of 'PYQUEST' using len().",
      starterCode: '# Print length of PYQUEST:\n',
      correctAnswer: 'print(len("PYQUEST"))',
      explanation: "Prints 7.",
      testCases: [
        {
          expectedOutput: "7",
          description: "Outputs 7",
        },
      ],
    },
    {
      id: "q6-40",
      levelId: 6,
      topic: "write_code",
      type: "write_code",
      prompt: "Write code: text = 'Bad Dog'. Replace 'Bad' with 'Good' and print.",
      starterCode: 'text = "Bad Dog"\n# Replace and print:\n',
      correctAnswer: 'text = "Bad Dog"\nprint(text.replace("Bad", "Good"))',
      explanation: "Prints Good Dog.",
      testCases: [
        {
          expectedOutput: "Good Dog",
          description: "Outputs Good Dog",
        },
      ],
    },
  ],
};
