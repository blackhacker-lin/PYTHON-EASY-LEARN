import type { Level } from "../types";

export const level12: Level = {
  id: 12,
  title: "Object-Oriented Python (OOP)",
  slug: "object-oriented-python",
  stage: "Advanced",
  theme: "The Pet Sanctuary 🐾",
  mascotGreeting: "Welcome to the Pet Sanctuary! Here we build blueprints (Classes) to bring cute digital creatures (Objects) to life with custom powers and behaviors!",
  description: "Master classes, object instances, the __init__ constructor, the self keyword, instance methods, and class inheritance.",
  badge: {
    name: "Creature Architect",
    icon: "🐾",
    color: "from-fuchsia-500 to-purple-600",
    description: "Mastered Object-Oriented Programming: classes, objects, and inheritance!",
  },
  lessons: [
    {
      id: "12-1",
      title: "The Toy Blueprint: Classes & Objects",
      estimatedMinutes: 4,
      conceptExplanation: `
### What is a Class?
A **Class** is an architectural blueprint (like a cookie cutter).
An **Object** is an actual cookie baked from that blueprint!

\`\`\`python
class Robot:
    pass

# Creating an Object (Instance):
bot1 = Robot()
bot2 = Robot()
\`\`\`
From one blueprint, you can build hundreds of unique robot objects!
      `,
      relatableStory: "Like a blueprint for an LEGO spaceship: the paper plan is the Class; the physical spaceship you snap together is the Object!",
      starterCode: 'class Hero:\n    pass\n\n# Create a hero object named player1\nplayer1 = Hero()\nprint(type(player1).__name__)\n',
      solutionCode: 'class Hero:\n    pass\n\nplayer1 = Hero()\nprint(type(player1).__name__)\n',
      hints: [
        "player1 = Hero() creates an instance of Hero.",
        "type(player1).__name__ returns 'Hero'.",
        "Outputs Hero.",
      ],
      testCases: [
        {
          expectedOutput: "Hero",
          description: "Creates Hero object instance",
        },
      ],
    },
    {
      id: "12-2",
      title: "The Birth Certificate: __init__ & self",
      estimatedMinutes: 5,
      conceptExplanation: `
### Setting Up Your Object's Stats
When a new creature is born, Python calls a special method named **\`__init__\`** (the Constructor):

\`\`\`python
class Dog:
    def __init__(self, name, age):
        self.name = name  # self means "this specific dog"!
        self.age = age

my_dog = Dog("Buddy", 3)
print(my_dog.name)  # "Buddy"
print(my_dog.age)   # 3
\`\`\`
Notice \`self\`: it connects the stats directly to the individual object!
      `,
      relatableStory: "Filling out your character's name and class in a new RPG: as soon as you press 'Start Game', `__init__` sets up your avatar!",
      starterCode: 'class Cat:\n    def __init__(self, name):\n        self.name = name\n\nmy_cat = Cat("Mochi")\nprint(my_cat.name)\n',
      solutionCode: 'class Cat:\n    def __init__(self, name):\n        self.name = name\n\nmy_cat = Cat("Mochi")\nprint(my_cat.name)\n',
      hints: [
        "self.name stores the pet name.",
        "my_cat.name is 'Mochi'.",
        "Outputs Mochi.",
      ],
      testCases: [
        {
          expectedOutput: "Mochi",
          description: "Initializes object with name Mochi",
        },
      ],
    },
    {
      id: "12-3",
      title: "Pet Actions: Methods",
      estimatedMinutes: 5,
      conceptExplanation: `
### Teaching Objects How To Act
Functions that live inside a class are called **Methods**.
Always make \`self\` the first parameter so the method knows which creature is doing the action!

\`\`\`python
class Dog:
    def __init__(self, name):
        self.name = name

    def bark(self):
        print(f"{self.name} says: Woof woof!")

puppy = Dog("Pip")
puppy.bark() # "Pip says: Woof woof!"
\`\`\`
      `,
      relatableStory: "In Minecraft, a Wolf object can sit(), bark(), and attack()! Those are all methods.",
      starterCode: 'class Robot:\n    def __init__(self, name):\n        self.name = name\n    def beep(self):\n        print(f"{self.name} beeps!")\n\nbot = Robot("R2")\nbot.beep()\n',
      solutionCode: 'class Robot:\n    def __init__(self, name):\n        self.name = name\n    def beep(self):\n        print(f"{self.name} beeps!")\n\nbot = Robot("R2")\nbot.beep()\n',
      hints: [
        "bot.beep() calls the method.",
        "Outputs R2 beeps!",
      ],
      testCases: [
        {
          expectedOutput: "R2 beeps!",
          description: "Calls object method beep",
        },
      ],
    },
    {
      id: "12-4",
      title: "Family Heritage: Inheritance",
      estimatedMinutes: 5,
      conceptExplanation: `
### Passing Down Powers
Why rewrite all the dog code to make a SuperDog?
We can **inherit** from the parent class!

\`\`\`python
class Animal:
    def sleep(self):
        print("Zzz...")

# Puppy inherits from Animal:
class Puppy(Animal):
    def play(self):
        print("Chasing tail!")

pup = Puppy()
pup.sleep()  # Inherited from Animal!
pup.play()   # Its own superpower!
\`\`\`
Put the parent class name in parentheses: \`class Child(Parent):\`.
      `,
      relatableStory: "Like inheriting your family traits: you have your parents' eye color, plus your own cool unique superpowers!",
      starterCode: 'class Vehicle:\n    def move(self):\n        print("Moving")\n\nclass Car(Vehicle):\n    def honk(self):\n        print("Beep beep")\n\nc = Car()\nc.move()\nc.honk()\n',
      solutionCode: 'class Vehicle:\n    def move(self):\n        print("Moving")\n\nclass Car(Vehicle):\n    def honk(self):\n        print("Beep beep")\n\nc = Car()\nc.move()\nc.honk()\n',
      hints: [
        "Car inherits move() from Vehicle.",
        "Prints Moving then Beep beep.",
      ],
      testCases: [
        {
          expectedOutput: "Moving\nBeep beep",
          description: "Demonstrates inheritance",
        },
      ],
    },
    {
      id: "12-5",
      title: "Creature Arena Mini Project",
      estimatedMinutes: 5,
      conceptExplanation: `
### Battle Simulator!
Create a \`Monster\` class with health and an attack method that reduces another monster's health:

\`\`\`python
class Monster:
    def __init__(self, name, hp):
        self.name = name
        self.hp = hp

    def take_damage(self, dmg):
        self.hp -= dmg
        print(f"{self.name} has {self.hp} HP remaining!")

goblin = Monster("Goblin", 30)
goblin.take_damage(10) # 20 HP!
\`\`\`
      `,
      relatableStory: "You're coding the battle mechanics of Pokémon or World of Warcraft!",
      starterCode: 'class Creature:\n    def __init__(self, name, hp):\n        self.name = name\n        self.hp = hp\n    def hit(self, dmg):\n        self.hp -= dmg\n        print(f"{self.name} HP: {self.hp}")\n\nc = Creature("Dragon", 100)\nc.hit(20)\n',
      solutionCode: 'class Creature:\n    def __init__(self, name, hp):\n        self.name = name\n        self.hp = hp\n    def hit(self, dmg):\n        self.hp -= dmg\n        print(f"{self.name} HP: {self.hp}")\n\nc = Creature("Dragon", 100)\nc.hit(20)\n',
      hints: [
        "Dragon starts at 100 HP.",
        "hit(20) reduces HP to 80.",
        "Outputs Dragon HP: 80.",
      ],
      testCases: [
        {
          expectedOutput: "Dragon HP: 80",
          description: "Simulates creature damage battle",
        },
      ],
    },
  ],
  questionBank: [
    // 1-10: MCQ
    {
      id: "q12-01",
      levelId: 12,
      topic: "classes",
      type: "mcq",
      prompt: "Which keyword defines a blueprint class in Python?",
      options: ["object", "class", "blueprint", "struct"],
      correctAnswer: 1,
      explanation: "class is the keyword used to define classes.",
    },
    {
      id: "q12-02",
      levelId: 12,
      topic: "constructor",
      type: "mcq",
      prompt: "What is the special name of the initializer/constructor method in Python?",
      options: ["__start__", "__init__", "__new__", "__create__"],
      correctAnswer: 1,
      explanation: "__init__ is the initializer method.",
    },
    {
      id: "q12-03",
      levelId: 12,
      topic: "self",
      type: "mcq",
      prompt: "What does the 'self' keyword represent inside a class method?",
      options: ["The computer itself", "The specific instance/object calling the method", "The entire Python language", "A global variable"],
      correctAnswer: 1,
      explanation: "self refers to the current instance of the object.",
    },
    {
      id: "q12-04",
      levelId: 12,
      topic: "instantiation",
      type: "mcq",
      prompt: "How do you create an object from class Hero?",
      options: ["Hero.create()", "new Hero()", "Hero()", "build Hero"],
      correctAnswer: 2,
      explanation: "Calling the class with parentheses Hero() instantiates an object.",
    },
    {
      id: "q12-05",
      levelId: 12,
      topic: "inheritance",
      type: "mcq",
      prompt: "How do you make Dog inherit from Animal?",
      options: ["class Dog extends Animal:", "class Dog(Animal):", "class Dog from Animal:", "class Dog: Animal"],
      correctAnswer: 1,
      explanation: "Inheritance is written as class Child(Parent):.",
    },
    {
      id: "q12-06",
      levelId: 12,
      topic: "methods",
      type: "mcq",
      prompt: "What must be the first parameter of any regular instance method in a class?",
      options: ["this", "self", "me", "obj"],
      correctAnswer: 1,
      explanation: "self must be the first parameter of instance methods.",
    },
    {
      id: "q12-07",
      levelId: 12,
      topic: "attributes",
      type: "mcq",
      prompt: "In player.score = 50, what is 'score' called?",
      options: ["An attribute / property", "A function", "A keyword", "A parameter"],
      correctAnswer: 0,
      explanation: "Variables attached to objects are attributes.",
    },
    {
      id: "q12-08",
      levelId: 12,
      topic: "oop_concepts",
      type: "mcq",
      prompt: "What does OOP stand for?",
      options: ["Open Operating Protocol", "Object-Oriented Programming", "Only Output Python", "Online Online Processing"],
      correctAnswer: 1,
      explanation: "Object-Oriented Programming.",
    },
    {
      id: "q12-09",
      levelId: 12,
      topic: "inheritance",
      type: "mcq",
      prompt: "Can a child class add new methods that the parent class did not have?",
      options: ["Yes, absolutely", "No, illegal", "Only if named 'new'", "Only in Python 2"],
      correctAnswer: 0,
      explanation: "Child classes can define their own additional methods.",
    },
    {
      id: "q12-10",
      levelId: 12,
      topic: "str_method",
      type: "mcq",
      prompt: "Which magic method controls what is printed when you print(my_object)?",
      options: ["__print__", "__str__", "__show__", "__repr__"],
      correctAnswer: 1,
      explanation: "__str__ defines the human-readable string representation of an object.",
    },

    // 11-20: Fill-in-the-blank
    {
      id: "q12-11",
      levelId: 12,
      topic: "keywords",
      type: "fill_blank",
      prompt: "Fill in the keyword to declare a class: ____ Player:",
      correctAnswer: "class",
      explanation: "class defines classes.",
    },
    {
      id: "q12-12",
      levelId: 12,
      topic: "methods",
      type: "fill_blank",
      prompt: "Fill in the constructor name: def ____(self):",
      correctAnswer: "__init__",
      explanation: "__init__ is the constructor.",
    },
    {
      id: "q12-13",
      levelId: 12,
      topic: "self",
      type: "fill_blank",
      prompt: "What word is the first parameter of instance methods: def speak(____):",
      correctAnswer: "self",
      explanation: "self is required.",
    },
    {
      id: "q12-14",
      levelId: 12,
      topic: "inheritance",
      type: "fill_blank",
      prompt: "Fill in child class syntax: class Puppy(____):",
      correctAnswer: "Dog",
      explanation: "Parent class goes inside parentheses.",
    },
    {
      id: "q12-15",
      levelId: 12,
      topic: "syntax",
      type: "fill_blank",
      prompt: "What punctuation ends 'class Robot'?",
      correctAnswer: ":",
      explanation: "A colon : ends the header line.",
    },
    {
      id: "q12-16",
      levelId: 12,
      topic: "objects",
      type: "fill_blank",
      prompt: "If class Car:, what creates an object? c = Car____",
      correctAnswer: "()",
      explanation: "Car() instantiates an object.",
    },
    {
      id: "q12-17",
      levelId: 12,
      topic: "attributes",
      type: "fill_blank",
      prompt: "How do you access attribute 'hp' on object 'hero'? hero.____",
      correctAnswer: "hp",
      explanation: "hero.hp.",
    },
    {
      id: "q12-18",
      levelId: 12,
      topic: "inheritance",
      type: "fill_blank",
      prompt: "What built-in function calls a parent class method? ____().method()",
      correctAnswer: "super",
      explanation: "super() accesses parent methods.",
    },
    {
      id: "q12-19",
      levelId: 12,
      topic: "naming",
      type: "fill_blank",
      prompt: "By Python convention, do Class names start with uppercase or lowercase letters?",
      correctAnswer: "uppercase",
      explanation: "Classes conventionally use PascalCase with uppercase start.",
    },
    {
      id: "q12-20",
      levelId: 12,
      topic: "objects",
      type: "fill_blank",
      prompt: "Can you create multiple objects from the same class? (yes or no)",
      correctAnswer: "yes",
      explanation: "You can instantiate as many objects as needed.",
    },

    // 21-28: Predict-the-output
    {
      id: "q12-21",
      levelId: 12,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'class Box:\n    pass\nb = Box()\nprint(type(b).__name__)',
      correctAnswer: "Box",
      explanation: "Object type is Box.",
    },
    {
      id: "q12-22",
      levelId: 12,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'class Pet:\n    def __init__(self, name):\n        self.name = name\np = Pet("Leo")\nprint(p.name)',
      correctAnswer: "Leo",
      explanation: "p.name is Leo.",
    },
    {
      id: "q12-23",
      levelId: 12,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'class Hero:\n    def __init__(self):\n        self.hp = 100\nh = Hero()\nprint(h.hp)',
      correctAnswer: "100",
      explanation: "hp is initialized to 100.",
    },
    {
      id: "q12-24",
      levelId: 12,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'class Bot:\n    def say(self):\n        print("Beep")\nb = Bot()\nb.say()',
      correctAnswer: "Beep",
      explanation: "Calls say method.",
    },
    {
      id: "q12-25",
      levelId: 12,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'class A:\n    def hi(self):\n        print("A")\nclass B(A):\n    pass\nb = B()\nb.hi()',
      correctAnswer: "A",
      explanation: "Inherits hi method from A.",
    },
    {
      id: "q12-26",
      levelId: 12,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'class Counter:\n    def __init__(self):\n        self.count = 0\n    def inc(self):\n        self.count += 1\nc = Counter()\nc.inc()\nprint(c.count)',
      correctAnswer: "1",
      explanation: "0 + 1 = 1.",
    },
    {
      id: "q12-27",
      levelId: 12,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'class Item:\n    def __init__(self, cost):\n        self.cost = cost\ni = Item(50)\ni.cost = 60\nprint(i.cost)',
      correctAnswer: "60",
      explanation: "Updated attribute to 60.",
    },
    {
      id: "q12-28",
      levelId: 12,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'class Dog:\n    species = "Canine"\nd = Dog()\nprint(d.species)',
      correctAnswer: "Canine",
      explanation: "Class attribute species is Canine.",
    },

    // 29-34: Find-the-bug
    {
      id: "q12-29",
      levelId: 12,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the missing self parameter in method definition:",
      starterCode: 'class Cat:\n    def meow():\n        print("Meow")',
      correctAnswer: 'class Cat:\n    def meow(self):\n        print("Meow")',
      explanation: "Methods require self as the first parameter.",
    },
    {
      id: "q12-30",
      levelId: 12,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the misspelled constructor name (use __init__):",
      starterCode: 'class Robot:\n    def __int__(self):\n        self.name = "Bot"',
      correctAnswer: 'class Robot:\n    def __init__(self):\n        self.name = "Bot"',
      explanation: "The constructor is __init__, not __int__.",
    },
    {
      id: "q12-31",
      levelId: 12,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the missing colon after class definition:",
      starterCode: 'class Hero\n    pass',
      correctAnswer: 'class Hero:\n    pass',
      explanation: "Class header requires a colon :.",
    },
    {
      id: "q12-32",
      levelId: 12,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the object instantiation syntax (append parentheses):",
      starterCode: 'class Dog:\n    pass\nd = Dog',
      correctAnswer: 'class Dog:\n    pass\nd = Dog()',
      explanation: "Call with parentheses Dog() to instantiate.",
    },
    {
      id: "q12-33",
      levelId: 12,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the inheritance syntax: use round brackets (Parent):",
      starterCode: 'class Child[Parent]:\n    pass',
      correctAnswer: 'class Child(Parent):\n    pass',
      explanation: "Use round parentheses for inheritance.",
    },
    {
      id: "q12-34",
      levelId: 12,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix self attribute reference inside the method:",
      starterCode: 'class User:\n    def __init__(self, name):\n        name = name',
      correctAnswer: 'class User:\n    def __init__(self, name):\n        self.name = name',
      explanation: "Store on instance with self.name = name.",
    },

    // 35-40: Write-the-code
    {
      id: "q12-35",
      levelId: 12,
      topic: "write_code",
      type: "write_code",
      prompt: "Define a class 'Player' with pass. Create p = Player() and print type(p).__name__.",
      starterCode: '# Define Player and print name:\n',
      correctAnswer: 'class Player:\n    pass\np = Player()\nprint(type(p).__name__)',
      explanation: "Prints Player.",
      testCases: [
        {
          expectedOutput: "Player",
          description: "Outputs Player",
        },
      ],
    },
    {
      id: "q12-36",
      levelId: 12,
      topic: "write_code",
      type: "write_code",
      prompt: "Define class Pet with __init__(self, name): self.name = name. Create p = Pet('Luna') and print p.name.",
      starterCode: '# Define Pet and print name:\n',
      correctAnswer: 'class Pet:\n    def __init__(self, name):\n        self.name = name\np = Pet("Luna")\nprint(p.name)',
      explanation: "Prints Luna.",
      testCases: [
        {
          expectedOutput: "Luna",
          description: "Outputs Luna",
        },
      ],
    },
    {
      id: "q12-37",
      levelId: 12,
      topic: "write_code",
      type: "write_code",
      prompt: "Define class Hero with __init__(self): self.hp = 100. Create h = Hero() and print h.hp.",
      starterCode: '# Define Hero and print hp:\n',
      correctAnswer: 'class Hero:\n    def __init__(self):\n        self.hp = 100\nh = Hero()\nprint(h.hp)',
      explanation: "Prints 100.",
      testCases: [
        {
          expectedOutput: "100",
          description: "Outputs 100",
        },
      ],
    },
    {
      id: "q12-38",
      levelId: 12,
      topic: "write_code",
      type: "write_code",
      prompt: "Define class Bot with method beep(self): print('Beep!'). Create b = Bot() and call b.beep().",
      starterCode: '# Define Bot and beep:\n',
      correctAnswer: 'class Bot:\n    def beep(self):\n        print("Beep!")\nb = Bot()\nb.beep()',
      explanation: "Prints Beep!.",
      testCases: [
        {
          expectedOutput: "Beep!",
          description: "Outputs Beep!",
        },
      ],
    },
    {
      id: "q12-39",
      levelId: 12,
      topic: "write_code",
      type: "write_code",
      prompt: "Define class A with method m(self): print('A'). Define class B(A): pass. Create b = B() and call b.m().",
      starterCode: '# Inheritance test:\n',
      correctAnswer: 'class A:\n    def m(self):\n        print("A")\nclass B(A):\n    pass\nb = B()\nb.m()',
      explanation: "Prints A.",
      testCases: [
        {
          expectedOutput: "A",
          description: "Outputs A",
        },
      ],
    },
    {
      id: "q12-40",
      levelId: 12,
      topic: "write_code",
      type: "write_code",
      prompt: "Define class Score with self.points = 0 and method add(self, p): self.points += p. Create s = Score(), call s.add(10), print s.points.",
      starterCode: '# Define Score and add:\n',
      correctAnswer: 'class Score:\n    def __init__(self):\n        self.points = 0\n    def add(self, p):\n        self.points += p\ns = Score()\ns.add(10)\nprint(s.points)',
      explanation: "Prints 10.",
      testCases: [
        {
          expectedOutput: "10",
          description: "Outputs 10",
        },
      ],
    },
  ],
};
