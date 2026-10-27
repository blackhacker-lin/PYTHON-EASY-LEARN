import type { Level } from "../types";

export const level14: Level = {
  id: 14,
  title: "Game Development",
  slug: "game-development",
  stage: "Advanced",
  theme: "The Arcade Workshop 🎮",
  mascotGreeting: "Welcome to Game Dev Central! Everything you've learned—variables, conditions, loops, functions, lists, and classes—now comes together to build REAL interactive games!",
  description: "Build game loops, state machines, text RPGs, Snake mechanics, and Space Shooter physics using PyGame-style game engines.",
  badge: {
    name: "Game Craftsman",
    icon: "🎮",
    color: "from-violet-500 to-purple-700",
    description: "Mastered game loops, collision math, entity systems, and game dev!",
  },
  lessons: [
    {
      id: "14-1",
      title: "The Game Heartbeat: Game Loops",
      estimatedMinutes: 5,
      conceptExplanation: `
### How Every Video Game Works
From Mario to Minecraft, every video game in history runs inside a loop that executes 60 times a second:

\`\`\`python
# The 3-Step Game Loop
is_running = True
player_x = 0

while is_running:
    # 1. Process Input
    action = "RIGHT"

    # 2. Update Game State
    if action == "RIGHT":
        player_x += 1

    # 3. Render / Draw
    print(f"Player Position: {player_x}")
    is_running = False  # End demo round
\`\`\`
      `,
      relatableStory: "Like the engine of a go-kart: pistons pump in a cycle over and over to propel you forward around the track!",
      starterCode: 'player_hp = 100\n# Take 15 damage in a game loop step\nplayer_hp -= 15\nprint(f"HP: {player_hp}")\n',
      solutionCode: 'player_hp = 100\nplayer_hp -= 15\nprint(f"HP: {player_hp}")\n',
      hints: [
        "100 - 15 = 85.",
        "Outputs HP: 85.",
      ],
      testCases: [
        {
          expectedOutput: "HP: 85",
          description: "Updates health in game loop step",
        },
      ],
    },
    {
      id: "14-2",
      title: "Number Guessing Duel",
      estimatedMinutes: 5,
      conceptExplanation: `
### Binary Search Guessing Game
The computer secretly picks a number from 1 to 100.
With each guess, you provide hints:
- *"Too High!"*
- *"Too Low!"*
- *"CORRECT! You Win!"*

\`\`\`python
secret = 42
guess = 42
if guess == secret:
    print("Victory! You cracked the safe!")
elif guess > secret:
    print("Too High!")
else:
    print("Too Low!")
\`\`\`
      `,
      relatableStory: "Like playing 20 Questions with your best friend: warmer or colder until you guess the prize!",
      starterCode: 'secret = 25\nguess = 25\nif guess == secret:\n    print("Bingo!")\n',
      solutionCode: 'secret = 25\nguess = 25\nif guess == secret:\n    print("Bingo!")\n',
      hints: [
        "guess matches secret.",
        "Outputs Bingo!",
      ],
      testCases: [
        {
          expectedOutput: "Bingo!",
          description: "Outputs Bingo! on correct guess",
        },
      ],
    },
    {
      id: "14-3",
      title: "RPG Text Dungeon Crawler",
      estimatedMinutes: 5,
      conceptExplanation: `
### Managing Multiple Rooms
In a dungeon crawler, players move between rooms, collect items, and battle monsters:

\`\`\`python
rooms = {
    "Hall": {"south": "Armory"},
    "Armory": {"north": "Hall"}
}
current_room = "Hall"
next_room = rooms[current_room]["south"]
print(f"Moved to {next_room}!")
\`\`\`
      `,
      relatableStory: "Classic Dungeons & Dragons or Pokémon cave exploration!",
      starterCode: 'dungeon = {"entry": "treasury"}\nprint(f"Entering {dungeon[\'entry\']}")\n',
      solutionCode: 'dungeon = {"entry": "treasury"}\nprint(f"Entering {dungeon[\'entry\']}")\n',
      hints: [
        "dungeon['entry'] is 'treasury'.",
        "Outputs Entering treasury.",
      ],
      testCases: [
        {
          expectedOutput: "Entering treasury",
          description: "Traverses text dungeon room",
        },
      ],
    },
    {
      id: "14-4",
      title: "Grid Physics & Snake Mechanics",
      estimatedMinutes: 5,
      conceptExplanation: `
### Moving on a 2D Grid
In Snake, your snake is a list of \`(x, y)\` coordinates:

\`\`\`python
# Head at (5, 5)
head_x, head_y = 5, 5
# Move right:
head_x += 1

print(f"Snake Head: ({head_x}, {head_y})") # (6, 5)!
\`\`\`
Collisions happen when the snake head reaches the wall or its own tail!
      `,
      relatableStory: "The classic Nokia Snake game: turning left, right, up, down on a pixel screen!",
      starterCode: 'snake_x = 10\nsnake_y = 10\n# Move up: decrease y by 1\nsnake_y -= 1\nprint(f"Pos: {snake_x},{snake_y}")\n',
      solutionCode: 'snake_x = 10\nsnake_y = 10\nsnake_y -= 1\nprint(f"Pos: {snake_x},{snake_y}")\n',
      hints: [
        "Moving up decreases y to 9.",
        "Outputs Pos: 10,9.",
      ],
      testCases: [
        {
          expectedOutput: "Pos: 10,9",
          description: "Calculates grid physics coordinate update",
        },
      ],
    },
    {
      id: "14-5",
      title: "Space Shooter Arcade Engine",
      estimatedMinutes: 5,
      conceptExplanation: `
### Bullet & Enemy Collisions!
In Space Invaders, lasers fly up, enemies fly down.
A hit happens when distance is close:

\`\`\`python
class Bullet:
    def __init__(self, x, y):
        self.x = x
        self.y = y
    def fly(self):
        self.y -= 5

b = Bullet(100, 200)
b.fly()
print(f"Laser at Y: {b.y}") # 195!
\`\`\`
      `,
      relatableStory: "Retro arcade space shooters: Galaga, Space Invaders, and Asteroids!",
      starterCode: 'laser_y = 100\nlaser_y -= 10\nprint(f"Laser: {laser_y}")\n',
      solutionCode: 'laser_y = 100\nlaser_y -= 10\nprint(f"Laser: {laser_y}")\n',
      hints: [
        "100 - 10 = 90.",
        "Outputs Laser: 90.",
      ],
      testCases: [
        {
          expectedOutput: "Laser: 90",
          description: "Simulates space shooter laser movement",
        },
      ],
    },
  ],
  questionBank: [
    // 1-10: MCQ
    {
      id: "q14-01",
      levelId: 14,
      topic: "game_loops",
      type: "mcq",
      prompt: "What are the 3 core steps inside every video game loop?",
      options: ["Input, Update, Render", "Sleep, Wake, Eat", "Compile, Run, Delete", "Print, Stop, Restart"],
      correctAnswer: 0,
      explanation: "Every game loop reads Input, Updates game state, and Renders/Draws the screen.",
    },
    {
      id: "q14-02",
      levelId: 14,
      topic: "fps",
      type: "mcq",
      prompt: "What does 'FPS' stand for in game development?",
      options: ["Fast Python Scripts", "Frames Per Second", "First Player System", "Function Per Second"],
      correctAnswer: 1,
      explanation: "Frames Per Second measures how many frames render each second.",
    },
    {
      id: "q14-03",
      levelId: 14,
      topic: "coordinates",
      type: "mcq",
      prompt: "In 2D computer screen coordinates, which direction is increasing Y (+Y)?",
      options: ["Upward", "Downward", "Left", "Right"],
      correctAnswer: 1,
      explanation: "In standard computer graphics, (0,0) is top-left, and +Y goes downward.",
    },
    {
      id: "q14-04",
      levelId: 14,
      topic: "collisions",
      type: "mcq",
      prompt: "What is 'collision detection'?",
      options: ["Checking when internet disconnects", "Checking when two game objects overlap/hit each other", "Finding syntax errors", "Restarting the level"],
      correctAnswer: 1,
      explanation: "Collision detection determines when game entities touch or intersect.",
    },
    {
      id: "q14-05",
      levelId: 14,
      topic: "state_machine",
      type: "mcq",
      prompt: "What is game state typically stored in?",
      options: ["Variables, dictionaries, and class objects", "Only comments", "In file names", "None"],
      correctAnswer: 0,
      explanation: "Game state is tracked using variables, dictionaries, and classes.",
    },
    {
      id: "q14-06",
      levelId: 14,
      topic: "randomness",
      type: "mcq",
      prompt: "Which module is essential for random enemy spawns and critical hits?",
      options: ["random", "math", "sys", "time"],
      correctAnswer: 0,
      explanation: "The random module handles procedural generation and randomness.",
    },
    {
      id: "q14-07",
      levelId: 14,
      topic: "grid_movement",
      type: "mcq",
      prompt: "If player is at x = 5 and moves RIGHT by 1 unit, what is the new x?",
      options: ["4", "6", "5", "0"],
      correctAnswer: 1,
      explanation: "5 + 1 = 6.",
    },
    {
      id: "q14-08",
      levelId: 14,
      topic: "snake_mechanics",
      type: "mcq",
      prompt: "In a Snake game, how does the snake grow when eating an apple?",
      options: ["By adding a new segment coordinate to its body list", "By increasing game speed only", "By deleting its tail", "By restarting"],
      correctAnswer: 0,
      explanation: "A new segment is appended to the snake body coordinate list.",
    },
    {
      id: "q14-09",
      levelId: 14,
      topic: "game_classes",
      type: "mcq",
      prompt: "Why are Classes ideal for creating enemies in a game?",
      options: ["Each enemy object can track its own HP, position, and speed independently", "Classes are required by Python", "To make enemies invisible", "Only to play sounds"],
      correctAnswer: 0,
      explanation: "Objects encapsulate state like HP, x/y coords, and behaviors.",
    },
    {
      id: "q14-10",
      levelId: 14,
      topic: "event_handling",
      type: "mcq",
      prompt: "What does event handling capture in game development?",
      options: ["Keyboard presses, mouse clicks, and joystick movements", "Only compiler warnings", "Battery level", "Operating system updates"],
      correctAnswer: 0,
      explanation: "Event handlers respond to user inputs.",
    },

    // 11-20: Fill-in-the-blank
    {
      id: "q14-11",
      levelId: 14,
      topic: "coordinates",
      type: "fill_blank",
      prompt: "In (x, y) coordinates, which axis represents horizontal movement? The ____ axis.",
      correctAnswer: "x",
      explanation: "The x axis.",
    },
    {
      id: "q14-12",
      levelId: 14,
      topic: "coordinates",
      type: "fill_blank",
      prompt: "In (x, y) coordinates, which axis represents vertical movement? The ____ axis.",
      correctAnswer: "y",
      explanation: "The y axis.",
    },
    {
      id: "q14-13",
      levelId: 14,
      topic: "game_state",
      type: "fill_blank",
      prompt: "What boolean variable typically controls whether the game loop continues: is_____ = True",
      correctAnswer: "running",
      explanation: "is_running.",
    },
    {
      id: "q14-14",
      levelId: 14,
      topic: "physics",
      type: "fill_blank",
      prompt: "If player_x = 10, what is player_x after player_x += 2?",
      correctAnswer: "12",
      explanation: "10 + 2 = 12.",
    },
    {
      id: "q14-15",
      levelId: 14,
      topic: "collisions",
      type: "fill_blank",
      prompt: "If player_x == enemy_x and player_y == enemy_y, did a collision occur? (yes or no)",
      correctAnswer: "yes",
      explanation: "Same coordinates mean collision.",
    },
    {
      id: "q14-16",
      levelId: 14,
      topic: "hp",
      type: "fill_blank",
      prompt: "If boss_hp starts at 100 and takes 30 damage, what is remaining HP?",
      correctAnswer: "70",
      explanation: "100 - 30 = 70.",
    },
    {
      id: "q14-17",
      levelId: 14,
      topic: "movement",
      type: "fill_blank",
      prompt: "To move LEFT, do you add or subtract from x?",
      correctAnswer: "subtract",
      explanation: "Left is negative x.",
    },
    {
      id: "q14-18",
      levelId: 14,
      topic: "movement",
      type: "fill_blank",
      prompt: "To move RIGHT, do you add or subtract from x?",
      correctAnswer: "add",
      explanation: "Right is positive x.",
    },
    {
      id: "q14-19",
      levelId: 14,
      topic: "loops",
      type: "fill_blank",
      prompt: "Which loop type is most standard for continuous game loops? (for or while)",
      correctAnswer: "while",
      explanation: "while loops run continuously until game over.",
    },
    {
      id: "q14-20",
      levelId: 14,
      topic: "score",
      type: "fill_blank",
      prompt: "What operator adds 10 to score in place? score ____ 10",
      correctAnswer: "+=",
      explanation: "+= increments.",
    },

    // 21-28: Predict-the-output
    {
      id: "q14-21",
      levelId: 14,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'hp = 100\nhp -= 25\nprint(f"Health: {hp}")',
      correctAnswer: "Health: 75",
      explanation: "100 - 25 = 75.",
    },
    {
      id: "q14-22",
      levelId: 14,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'score = 0\nfor coin in range(3):\n    score += 10\nprint(score)',
      correctAnswer: "30",
      explanation: "3 * 10 = 30.",
    },
    {
      id: "q14-23",
      levelId: 14,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'pos = [0, 0]\npos[0] += 5\nprint(pos)',
      correctAnswer: "[5, 0]",
      explanation: "x becomes 5.",
    },
    {
      id: "q14-24",
      levelId: 14,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'inv = ["sword"]\ninv.append("shield")\nprint(len(inv))',
      correctAnswer: "2",
      explanation: "2 items in inventory.",
    },
    {
      id: "q14-25",
      levelId: 14,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'is_alive = True\nif is_alive:\n    print("Playing")\nelse:\n    print("Game Over")',
      correctAnswer: "Playing",
      explanation: "is_alive is True.",
    },
    {
      id: "q14-26",
      levelId: 14,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'bullets = 3\nbullets -= 1\nprint(bullets)',
      correctAnswer: "2",
      explanation: "3 - 1 = 2.",
    },
    {
      id: "q14-27",
      levelId: 14,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'speed = 4\nprint(f"Speed: {speed * 2}")',
      correctAnswer: "Speed: 8",
      explanation: "4 * 2 = 8.",
    },
    {
      id: "q14-28",
      levelId: 14,
      topic: "predict_output",
      type: "predict_output",
      prompt: "Predict the output of this code snippet:",
      codeSnippet: 'x, y = 10, 20\nprint(f"{x},{y}")',
      correctAnswer: "10,20",
      explanation: "Outputs coordinates 10,20.",
    },

    // 29-34: Find-the-bug
    {
      id: "q14-29",
      levelId: 14,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the loop condition so it stops when health reaches 0:",
      starterCode: 'hp = 3\nwhile hp > 0\n    hp -= 1',
      correctAnswer: 'hp = 3\nwhile hp > 0:\n    hp -= 1',
      explanation: "Add colon : to while line.",
    },
    {
      id: "q14-30",
      levelId: 14,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the decrement syntax:",
      starterCode: 'lives = 3\nlives = - 1',
      correctAnswer: 'lives = 3\nlives -= 1',
      explanation: "Use -= to subtract 1 from lives.",
    },
    {
      id: "q14-31",
      levelId: 14,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the coordinate indexing on pos = (10, 20):",
      starterCode: 'pos = (10, 20)\nprint(pos[2])',
      correctAnswer: 'pos = (10, 20)\nprint(pos[1])',
      explanation: "Valid indexes for 2-element tuple are 0 and 1.",
    },
    {
      id: "q14-32",
      levelId: 14,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the collision comparison:",
      starterCode: 'px, ex = 5, 5\nif px = ex:\n    print("Hit")',
      correctAnswer: 'px, ex = 5, 5\nif px == ex:\n    print("Hit")',
      explanation: "Use == for comparison inside if.",
    },
    {
      id: "q14-33",
      levelId: 24,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the boolean assignment:",
      starterCode: 'game_over = false',
      correctAnswer: 'game_over = False',
      explanation: "False must be capitalized.",
    },
    {
      id: "q14-34",
      levelId: 14,
      topic: "find_bug",
      type: "find_bug",
      prompt: "Fix the missing quotes around string value:",
      starterCode: 'direction = RIGHT',
      correctAnswer: 'direction = "RIGHT"',
      explanation: "String literals must be enclosed in quotes.",
    },

    // 35-40: Write-the-code
    {
      id: "q14-35",
      levelId: 14,
      topic: "write_code",
      type: "write_code",
      prompt: "Create score = 0. Add 50 to score and print 'Score: 50'.",
      starterCode: '# Track score:\n',
      correctAnswer: 'score = 0\nscore += 50\nprint(f"Score: {score}")',
      explanation: "Prints Score: 50.",
      testCases: [
        {
          expectedOutput: "Score: 50",
          description: "Outputs Score: 50",
        },
      ],
    },
    {
      id: "q14-36",
      levelId: 14,
      topic: "write_code",
      type: "write_code",
      prompt: "Define a class Enemy with self.hp = 50 and method hit(self, dmg): self.hp -= dmg. Create e = Enemy(), call e.hit(15), print e.hp.",
      starterCode: '# Define Enemy:\n',
      correctAnswer: 'class Enemy:\n    def __init__(self):\n        self.hp = 50\n    def hit(self, dmg):\n        self.hp -= dmg\ne = Enemy()\ne.hit(15)\nprint(e.hp)',
      explanation: "Prints 35.",
      testCases: [
        {
          expectedOutput: "35",
          description: "Outputs 35",
        },
      ],
    },
    {
      id: "q14-37",
      levelId: 14,
      topic: "write_code",
      type: "write_code",
      prompt: "Check collision: px = 5, py = 5, ex = 5, ey = 5. If px == ex and py == ey, print 'Collision!'.",
      starterCode: '# Collision check:\n',
      correctAnswer: 'px, py, ex, ey = 5, 5, 5, 5\nif px == ex and py == ey:\n    print("Collision!")',
      explanation: "Prints Collision!.",
      testCases: [
        {
          expectedOutput: "Collision!",
          description: "Outputs Collision!",
        },
      ],
    },
    {
      id: "q14-38",
      levelId: 14,
      topic: "write_code",
      type: "write_code",
      prompt: "Create snake_body = [(0, 0), (1, 0)]. Append (2, 0) and print len(snake_body).",
      starterCode: '# Append to snake:\n',
      correctAnswer: 'snake_body = [(0, 0), (1, 0)]\nsnake_body.append((2, 0))\nprint(len(snake_body))',
      explanation: "Prints 3.",
      testCases: [
        {
          expectedOutput: "3",
          description: "Outputs 3",
        },
      ],
    },
    {
      id: "q14-39",
      levelId: 14,
      topic: "write_code",
      type: "write_code",
      prompt: "Write a mini game round: player_x = 0. Move player right 3 times by adding 1 in a for loop of 3 iterations. Print player_x.",
      starterCode: '# Move player:\n',
      correctAnswer: 'player_x = 0\nfor _ in range(3):\n    player_x += 1\nprint(player_x)',
      explanation: "Prints 3.",
      testCases: [
        {
          expectedOutput: "3",
          description: "Outputs 3",
        },
      ],
    },
    {
      id: "q14-40",
      levelId: 14,
      topic: "write_code",
      type: "write_code",
      prompt: "Check game over: lives = 0. If lives <= 0 print 'Game Over', else print 'Continue'.",
      starterCode: 'lives = 0\n# Check game over:\n',
      correctAnswer: 'lives = 0\nif lives <= 0:\n    print("Game Over")\nelse:\n    print("Continue")',
      explanation: "Prints Game Over.",
      testCases: [
        {
          expectedOutput: "Game Over",
          description: "Outputs Game Over",
        },
      ],
    },
  ],
};
