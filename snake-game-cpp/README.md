# 🐍 Snake Game in C++

[![C++17](https://img.shields.io/badge/C%2B%2B-17-blue.svg)](https://isocpp.org/std/the-standard)
[![OOP](https://img.shields.io/badge/Design-OOP-green.svg)](#-oop-design)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Platform](https://img.shields.io/badge/Platform-Windows%20%7C%20Linux-lightgrey.svg)](#-how-to-build)

> Classic Snake Game implemented in **C++17** with full Object-Oriented design, colourful ANSI rendering, and progressive difficulty.

---

## 🎮 Gameplay

```
  Level: 3   Score: 150   Best: 300

  ##########################################
  #                                        #
  #         *                              #
  #                                        #
  #            oooooO                      #
  #                                        #
  ##########################################

  [W/A/S/D] or [Arrow keys] Move  [P] Pause  [Q] Quit
```

- **`O`** = snake head (bright green)  
- **`o`** = snake body (green)  
- **`*`** = food pellet (bright red)  
- **`#`** = wall (white)

---

## ✨ Features

| Feature | Details |
|---|---|
| 🐍 OOP Design | Four clean classes: `Snake`, `Food`, `Board`, `Game` |
| 🎨 ANSI Colors | Colourful terminal output (works on Windows 10+ and Linux) |
| ⚡ Progressive Speed | Level increases every 50 points; frame delay drops from 200 ms → 50 ms |
| 🏆 Persistent High Score | Saved to `highscore.txt` between sessions |
| ⏸️ Pause / Resume | Press `P` at any time |
| 🖥️ Cross-Platform | Windows (`conio.h` / `Sleep`) and Linux (`termios` / `usleep`) |
| 🧱 Wall & Self Collision | Both detected and handled correctly |

---

## 🏗️ Project Structure

```
snake-game-cpp/
├── include/
│   ├── Snake.h        # Snake entity (body, direction, movement)
│   ├── Food.h         # Food placement (random, avoids snake)
│   ├── Board.h        # Terminal renderer (ANSI colours)
│   └── Game.h         # Master controller (loop, input, scoring)
├── src/
│   ├── Snake.cpp
│   ├── Food.cpp
│   ├── Board.cpp
│   ├── Game.cpp
│   └── main.cpp       # Entry point
├── CMakeLists.txt     # CMake build
├── Makefile           # GNU Make build
├── highscore.txt      # Created automatically at runtime
├── LICENSE
└── README.md
```

---

## 🔨 How to Build

### Option A — CMake (recommended)

```bash
cmake -B build -DCMAKE_BUILD_TYPE=Release
cmake --build build

# Run:
./build/SnakeGame          # Linux / macOS
build\SnakeGame.exe        # Windows
```

### Option B — GNU Make / MinGW

```bash
make

# Run:
./snake          # Linux
snake.exe        # Windows (MinGW)
```

> **Windows note**: Use [MinGW-w64](https://www.mingw-w64.org/) or [MSYS2](https://www.msys2.org/) to get `g++` and `make`.  
> Open a terminal that supports ANSI codes (Windows Terminal, VS Code integrated terminal, or Git Bash).

---

## 🎯 Controls

| Key | Action |
|---|---|
| `W` / `↑` | Move Up |
| `S` / `↓` | Move Down |
| `A` / `←` | Move Left |
| `D` / `→` | Move Right |
| `P` | Pause / Resume |
| `Q` | Quit to menu |

---

## 🧠 OOP Design

```
┌─────────────────────────────────────────────┐
│                  Game                        │
│  + run()   + gameLoop()   + handleInput()   │
│  + update()  + checkCollisions()            │
│  + saveHighScore()  + loadHighScore()       │
│                                             │
│   uses ──► Snake    uses ──► Board          │
│   uses ──► Food                             │
└─────────────────────────────────────────────┘

┌─────────────────┐    ┌─────────────────────┐
│     Snake       │    │       Food          │
│ body: vec<pair> │    │ position: pair<i,i> │
│ dir: Direction  │    │ generate(w,h,body)  │
│ move()          │    │ getPosition()       │
│ grow()          │    └─────────────────────┘
│ changeDirection │
│ checkCollision  │    ┌─────────────────────┐
└─────────────────┘    │       Board         │
                       │ width, height       │
                       │ render(snake,food,…)│
                       │ clearScreen()       │
                       └─────────────────────┘
```

### Key Design Decisions

- **`Snake::move()`** inserts a new head, then only removes the tail when `growing_ == false`. This makes growth a single flag flip.  
- **`Food::generate()`** builds a list of all free cells first — guarantees O(n) placement even when the board is nearly full.  
- **`Board::render()`** builds a complete output string then prints it in one `cout` call — minimises terminal flicker without requiring `ncurses`.  
- **`Game::readKey()`** is the only platform-specific function; the rest of the code is portable.

---

## 📚 What I Learned

- Applying **SOLID principles** to a real-time game loop.  
- Managing **cross-platform I/O** (Windows `conio.h` vs POSIX `termios`).  
- Avoiding flicker with **buffered rendering** instead of per-cell `cout` calls.  
- Handling **edge cases**: 180° direction reversal guard, full-board food placement, ANSI VT100 mode on Windows.  
- Using **C++17** structured bindings (`auto [x, y] = pair`) for cleaner code.

---

## 📄 License

MIT © 2025 Matheus Oliveira da Silva — see [LICENSE](LICENSE) for details.
