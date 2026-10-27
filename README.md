# 🧙‍♂️ PyQuest — Python Learning Adventure for Grade 6 (Age 11–12)

> **PyQuest** is a production-quality, web-based Python learning platform designed specifically for 6th-grade students (ages 11–12) taking their first steps from complete beginner to building real video games. It combines the bite-sized gamification of Duolingo, the visual playfulness of Scratch, and the in-browser coding freedom of Replit.

---

## 🌟 Highlights & Features

### 1. In-Browser Python Execution (Pyodide & WebAssembly)
- **Zero Installation Required**: Runs Python directly in the browser sandbox via Pyodide WebAssembly inside a Web Worker.
- **Infinite Loop Watchdog**: A 5-second execution watchdog automatically intercepts runaway `while True:` loops without freezing the student's browser tab.
- **Offline / Fallback Execution**: Includes an embedded micro-interpreter simulator so code runs instantly even before Pyodide finishes downloading or when completely offline.

### 2. Bite-Sized Split-Screen Lesson Experience
- **Left Column**: Lesson concept with colorful formatting, real-world kid stories (cricket run rates, robot pets, Minecraft, pocket money), and objective criteria.
- **Right Column**: CodeMirror 6 code editor with Python syntax highlighting, line numbers, and terminal output.
- **3-Level Progressive Hints**: Hints reveal step-by-step guidance without spoiling the solution immediately.
- **Step-by-Step Code Execution Visualizer**: A visual "Python Tutor" mode that highlights each executing line and displays "Memory Boxes" showing variables changing in real time.
- **Kid-Friendly Error Translator**: Replaces confusing tracebacks with reassuring explanations (*"Missing Magic Colon `:` 🪄 - Python was expecting a colon at the end of line 4!"*).

### 3. Testing, Scoring & Gamification
- **15 Complete Levels**: 75 total lessons (5 per level) and a 600-question seed question bank (40 questions per level).
- **Balanced 15-Question Randomizer**: Every level test pulls a fresh randomized mix across 5 question types:
  1. Multiple Choice (MCQ)
  2. Fill in the Blank
  3. Predict the Output
  4. Find and Fix the Bug
  5. Write the Code (auto-graded with automated test cases)
- **70% Pass Mark & Star Ratings**:
  - ⭐⭐⭐ 3 Stars: 90%+
  - ⭐⭐ 2 Stars: 80% – 89%
  - ⭐ 1 Star: 70% – 79%
  - Failed (<70%): Identifies weak topics, points the student back to review lessons, and allows retaking with a fresh question paper.
- **Healthy Personal Progress**: XP levels, study streak counter, audio chimes, confetti bursts, and no public anxiety-inducing leaderboards.
- **Printable PDF Certificates**: Official certificates with verification hashes for Beginner (Levels 1–5), Intermediate (Levels 6–10), Advanced (Levels 11–14), and Grand Knight (Level 15).

### 4. Parent / Teacher Dashboard (PIN Protected)
- **PIN Protected Access**: Default PIN: `1234`
- **Analytics & Diagnostics**: Level progress, scores, time spent practicing, test history, and weak topics frequency breakdown.
- **Level Controls**: Unlock/lock any level manually.
- **Test Reset**: Clear test scores to let students practice fresh.
- **Custom Question Creator**: Add custom test questions directly to the question bank.
- **Export PDF Report**: Download formal student progress reports.

---

## 🗺️ Curriculum (15 Levels)

| Level | Title | Theme | Key Concepts |
|---|---|---|---|
| **1** | **Hello Python** | *The Wizard's Talking Wand 🧙‍♂️* | `print()`, `#` comments, execution order |
| **2** | **Variables & Data Types** | *The Magic Backpack 🎒* | `int`, `float`, `str`, `bool`, `input()`, type casting |
| **3** | **Operators & Expressions** | *The Arcade Token Machine ⚡* | `+ - * / // % **`, comparisons (`== != > <`), `f-strings` |
| **4** | **Decisions & Conditions** | *The Castle Gatekeeper 🏰* | `if`, `elif`, `else`, indentation, `and`/`or`, nested conditions |
| **5** | **Loops & Repetition** | *Loop Land & The Rollercoaster 🎡* | `for`, `while`, `range()`, `break`, `continue`, patterns |
| **6** | **Strings & Secret Codes** | *Secret Code Agent 🕵️* | Indexing, slicing `[start:stop:step]`, `.upper()`, `.lower()`, `.replace()` |
| **7** | **Lists & Tuples** | *The Treasure Chest 💎* | Lists, indexing, `.append()`, `.pop()`, `.sort()`, tuples |
| **8** | **Dictionaries & Sets** | *The Alien Pokédex 📖* | Key-value pairs, `dict[key]`, `.get()`, `.keys()`, `.values()`, `set()` |
| **9** | **Functions & Superpowers** | *The Recipe Cookbook 🍳* | `def`, parameters, `return`, local vs global scope, default arguments |
| **10** | **Error Handling & Debugging** | *The Bug Catching Safari 🐞* | `try`, `except`, `ValueError`, `ZeroDivisionError`, `finally` |
| **11** | **Files & Magic Modules** | *The Secret Diary Vault 🗝️* | `open()` with files, `random`, `math`, `datetime` |
| **12** | **Object-Oriented Python (OOP)**| *The Pet Sanctuary 🐾* | `class`, `__init__`, `self`, methods, inheritance |
| **13** | **Intermediate Toolkit** | *The Ninja Powerup Dojo 🥋* | List comprehensions, `lambda`, `map()`, `filter()`, recursion |
| **14** | **Game Development** | *The Arcade Workshop 🎮* | Game loops, coordinate physics, collisions, entity systems |
| **15** | **The Final Boss** | *The Grand Tournament 👑* | Capstone project, Graduation Exam, Master Knight Certificate |

---

## 🚀 How to Run Locally

### Prerequisites
- Node.js (v18+)
- Python (3.10+)

### 1. Start the Backend API (FastAPI)
```powershell
cd "d:\python class\pyquest-backend"
# Run FastAPI server on port 8000
python -m uvicorn app.main:app --port 8000 --reload
```
- API Health Check: `http://localhost:8000/api/health`
- Interactive API Docs: `http://localhost:8000/docs`
- Default student credentials: Username: `student` | Password: `python123`
- Default Parent/Teacher PIN: `1234`

### 2. Start the Frontend (Vite + React)
```powershell
cd "d:\python class\pyquest-frontend"
npm run dev
```
Open your browser at: **`http://localhost:5173`**

---

## 🧪 Running Automated Tests

### Backend Unit Tests
```powershell
cd "d:\python class\pyquest-backend"
python tests/test_engine.py
```
*Tests authentication hashing, JWT tokens, SQLite database lifecycle, and score/star calculation.*

### Frontend Production Build & Type Check
```powershell
cd "d:\python class\pyquest-frontend"
npm run build
```
*Verifies complete TypeScript type-checking and bundling across all 15 levels and components.*

---

## 🛠️ How to Add New Lessons and Questions

Content in PyQuest is structured as clean TypeScript data files under `pyquest-frontend/src/content/levels/`.

### To Add a New Lesson:
Open the target level file (e.g. `level01.ts`) and add an entry to the `lessons` array:
```typescript
{
  id: "1-6",
  title: "Lesson Title",
  estimatedMinutes: 4,
  conceptExplanation: "Markdown explanation with code blocks",
  relatableStory: "Relatable kid connection (e.g. sports or games)",
  starterCode: "# Starter code\n",
  solutionCode: "print('Expected')\n",
  hints: ["Hint 1", "Hint 2", "Hint 3"],
  testCases: [
    {
      expectedOutput: "Expected",
      description: "Must print Expected"
    }
  ]
}
```

### To Add a New Question to the Question Bank:
Add an entry to the level's `questionBank` array:
```typescript
{
  id: "q1-41",
  levelId: 1,
  topic: "print",
  type: "mcq", // 'mcq' | 'fill_blank' | 'predict_output' | 'find_bug' | 'write_code'
  prompt: "Question prompt text?",
  options: ["Option A", "Option B", "Option C", "Option D"],
  correctAnswer: 1, // index for MCQ or string for fill_blank
  explanation: "Explanation of why Option B is correct"
}
```
Teachers can also add custom questions in real time directly through the **Parent / Teacher Dashboard** without editing any files!

---

## 🚀 Deployment to Railway (1-Click Hosting)

PyQuest includes a production-ready, multi-stage `Dockerfile` and `railway.json` for seamless 1-click deployment on [Railway](https://railway.app):

1. **Push your code to GitHub** (or connect your repo: `https://github.com/blackhacker-lin/PYTHON-EASY-LEARN.git`).
2. In Railway, click **"+ New Project"** $\rightarrow$ **"Deploy from GitHub repo"**.
3. Select `PYTHON-EASY-LEARN`.
4. Railway will automatically detect the `Dockerfile` and `railway.json`:
   - Builds the React / Vite frontend with Node.js 20.
   - Sets up Python 3.11 with FastAPI and Uvicorn.
   - Automatically binds to Railway's assigned dynamic `$PORT`.
5. Under service settings, click **"Generate Domain"** to get your public URL (e.g. `https://python-easy-learn.up.railway.app`).

### Default Logins:
- **Student Profile:** `Dev Mitran` (or username `student` / `python123`)
- **Teacher Dashboard:** Username `teacher` / `teach123` (75 dedicated lesson manuals)
- **Parent/Teacher Settings PIN:** `1234`

